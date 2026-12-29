import {
  CompetencyCategory,
  IrtParameters,
  OptionKey,
  PassageGroup,
  QuestionItem,
  TryOutAttempt,
} from '../types/exam';

/**
 * 2-Parameter Logistic (2PL) Item Characteristic Curve probability:
 * P(correct | theta) = 1 / (1 + exp(-D * a * (theta - b)))
 * D = 1.702 scales the logistic curve to approximate the normal ogive.
 * In 2PL, the discrimination-weighted sum sum(a_i * u_i) is a sufficient statistic,
 * guaranteeing that correctly answering higher-discrimination/harder items yields
 * strictly higher ability estimates than lower-discrimination items.
 */
export function probability2PL(theta: number, params: Pick<IrtParameters, 'a' | 'b'>): number {
  const D = 1.702;
  const exponent = -D * params.a * (theta - params.b);
  const clampedExp = Math.max(-35, Math.min(35, exponent));
  return 1 / (1 + Math.exp(clampedExp));
}

export function probability3PL(theta: number, params: IrtParameters): number {
  const p2 = probability2PL(theta, params);
  return params.c + (1 - params.c) * p2;
}

function normalPriorPdf(theta: number): number {
  return Math.exp(-0.5 * theta * theta) / Math.sqrt(2 * Math.PI);
}

/**
 * Deterministic EAP (Expected A Posteriori) estimator using numerical quadrature.
 * Never diverges for all-correct or all-wrong responses and produces identical
 * results for identical answer vectors.
 */
export function estimateThetaEAP(
  questions: QuestionItem[],
  answers: Record<number, OptionKey>
): { theta: number; standardError: number } {
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const steps = 120;
  const stepSize = (maxTheta - minTheta) / steps;

  const logWeights: number[] = [];
  const grid: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const theta = minTheta + i * stepSize;
    grid.push(theta);

    let logLikelihood = Math.log(normalPriorPdf(theta));

    for (const q of questions) {
      const userChoice = answers[q.number];
      // Treat unanswered items strictly as incorrect (0) in try-out ability estimation
      const isCorrect = userChoice !== undefined && userChoice === q.correctOption;
      const pRaw = probability2PL(theta, q.irt);
      const p = Math.max(1e-6, Math.min(1 - 1e-6, pRaw));
      logLikelihood += isCorrect ? Math.log(p) : Math.log(1 - p);
    }

    logWeights.push(logLikelihood);
  }

  // Log-sum-exp stabilization
  const maxLog = Math.max(...logWeights);
  let totalWeight = 0;
  const weights = logWeights.map((lw) => {
    const w = Math.exp(lw - maxLog);
    totalWeight += w;
    return w;
  });

  if (totalWeight <= 0 || !Number.isFinite(totalWeight)) {
    return { theta: 0, standardError: 1 };
  }

  let mean = 0;
  for (let i = 0; i <= steps; i++) {
    mean += (weights[i] / totalWeight) * grid[i];
  }

  let variance = 0;
  for (let i = 0; i <= steps; i++) {
    const diff = grid[i] - mean;
    variance += (weights[i] / totalWeight) * diff * diff;
  }

  return {
    theta: Number(mean.toFixed(4)),
    standardError: Number(Math.sqrt(Math.max(0.01, variance)).toFixed(4)),
  };
}

/**
 * Maps latent ability theta to the 200-800 simulation scale.
 * Calibrated empirically so all-wrong anchors at 200 and all-correct reaches 800
 * for the 30-item 3PL parameter bank.
 */
export function thetaToScore200to800(
  theta: number,
  questions: QuestionItem[]
): number {
  const allWrongTheta = estimateThetaEAP(questions, {}).theta;
  const allCorrectAnswers: Record<number, OptionKey> = {};
  for (const q of questions) {
    allCorrectAnswers[q.number] = q.correctOption;
  }
  const allCorrectTheta = estimateThetaEAP(questions, allCorrectAnswers).theta;

  if (allCorrectTheta <= allWrongTheta) {
    return 500;
  }

  const normalized = (theta - allWrongTheta) / (allCorrectTheta - allWrongTheta);
  const rawScore = 200 + normalized * 600;
  return Math.max(200, Math.min(800, Math.round(rawScore)));
}

export function classifyCompetency(score: number): CompetencyCategory {
  if (score >= 700) return 'Unggul';
  if (score >= 600) return 'Sangat Baik';
  if (score >= 500) return 'Baik';
  if (score >= 400) return 'Berkembang';
  return 'Perlu Peningkatan';
}

export function getCompetencyEvaluation(category: CompetencyCategory): {
  summary: string;
  recommendation: string;
} {
  switch (category) {
    case 'Unggul':
      return {
        summary:
          'Kemampuan literasi membaca dan penalaran kritis Anda berada pada tingkat sangat kuat, termasuk pada soal evaluasi kepaduan paragraf dan analisis argumen berlevel tinggi.',
        recommendation:
          'Pertahankan ketelitian membaca detail angka/kronologi serta latih kecepatan waktu agar selalu menyisakan minimal 5 menit untuk meninjau soal bertanda ragu.',
      };
    case 'Sangat Baik':
      return {
        summary:
          'Anda telah menguasai sebagian besar kompetensi utama seperti ide pokok, fakta tersurat, makna kata dalam konteks, dan inferensi sebab-akibat.',
        recommendation:
          'Fokuskan latihan pada soal dengan parameter kesulitan tinggi (seperti penempatan kalimat bercetak tebal, urutan alur kompleks, dan perbandingan antarobjek).',
      };
    case 'Baik':
      return {
        summary:
          'Pemahaman dasar dan menengah Anda sudah solid. Beberapa jebakan distraktor dengan kata absolut atau pembalikan kronologi masih perlu diwaspadai.',
        recommendation:
          'Gunakan Pembahasan Cara Cepat pada setiap teks yang akurasinya di bawah 80%, lalu ulangi sesi membaca tanpa terburu-buru.',
      };
    case 'Berkembang':
      return {
        summary:
          'Anda sudah mampu menangkap topik umum bacaan, namun masih memerlukan latihan lebih konsisten dalam memverifikasi informasi tersurat dan makna rujukan.',
        recommendation:
          'Biasakan menandai kalimat kunci di setiap paragraf sebelum melihat opsi jawaban. Dengarkan fitur Narator sambil mengikuti teks untuk meningkatkan fokus.',
      };
    case 'Perlu Peningkatan':
      return {
        summary:
          'Hasil ini menunjukkan fondasi penalaran teks masih perlu dibangun secara bertahap. Jangan berkecil hati karena literasi sangat bisa dilatih.',
        recommendation:
          'Mulai dari Mode Latihan satu teks per hari (Teks 1 s.d. Teks 6), baca Pembahasan Formal dan Analisis Opsi dengan tenang, lalu coba ulang Try Out.',
      };
  }
}

export function evaluateTryOut(
  questions: QuestionItem[],
  passages: PassageGroup[],
  answers: Record<number, OptionKey>,
  durationUsedSeconds: number,
  completedAt: string = new Date().toISOString()
): TryOutAttempt {
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;

  for (const q of questions) {
    const choice = answers[q.number];
    if (!choice) {
      unanswered += 1;
    } else if (choice === q.correctOption) {
      correct += 1;
    } else {
      wrong += 1;
    }
  }

  const { theta, standardError } = estimateThetaEAP(questions, answers);
  const irtScore = thetaToScore200to800(theta, questions);
  const category = classifyCompetency(irtScore);
  const accuracy = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;

  const passageScores = passages.map((p) => {
    const pCorrect = p.questions.reduce(
      (acc, q) => (answers[q.number] === q.correctOption ? acc + 1 : acc),
      0
    );
    return {
      passageId: p.id,
      label: p.label,
      topic: p.topic,
      correct: pCorrect,
      total: p.questions.length,
    };
  });

  return {
    id: `to-${Date.now()}-${irtScore}-${correct}`,
    completedAt,
    irtScore,
    theta,
    standardError,
    correct,
    wrong,
    unanswered,
    accuracy,
    category,
    durationUsedSeconds: Math.max(0, Math.round(durationUsedSeconds)),
    passageScores,
    answers: { ...answers },
  };
}
