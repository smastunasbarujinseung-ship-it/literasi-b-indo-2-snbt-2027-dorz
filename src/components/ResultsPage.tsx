import React from 'react';
import { RotateCcw, BookOpen, Home, Award, TrendingUp, Info } from 'lucide-react';
import { QuestionItem, TryOutAttempt } from '../types/exam';
import { ALL_QUESTIONS } from '../data/questions';
import { getCompetencyEvaluation } from '../utils/irt';
import { formatSecondsMMSS } from '../utils/storage';
import { NeonCard } from './NeonCard';

interface ResultsPageProps {
  attempt: TryOutAttempt;
  history: TryOutAttempt[];
  onRetryTryOut: () => void;
  onGoDashboard: () => void;
  onOpenQuestionExplanation: (question: QuestionItem) => void;
}

export function ResultsPage({
  attempt,
  history,
  onRetryTryOut,
  onGoDashboard,
  onOpenQuestionExplanation,
}: ResultsPageProps) {
  const evalText = getCompetencyEvaluation(attempt.category);
  const scoreRatio = Math.max(0, Math.min(1, (attempt.irtScore - 200) / 600));
  const ringRadius = 64;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - scoreRatio);

  const historyRecent = history.slice(-8);

  return (
    <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 dark:border-sky-500/15 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-amber-600 dark:text-amber-300 uppercase">
            Hasil Evaluasi Try Out SNBT 2027
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Laporan Estimasi Skor IRT
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Waktu pengerjaan: {formatSecondsMMSS(attempt.durationUsedSeconds)} · Model simulasi 2PL
            EAP (rentang 200–800)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onGoDashboard}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dashboard</span>
          </button>
          <button
            type="button"
            onClick={onRetryTryOut}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ULANGI TRY OUT</span>
          </button>
        </div>
      </div>

      {/* Top Score & Evaluation Split */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <NeonCard variant="gold" innerClassName="flex flex-col items-center p-6 sm:p-8 text-center">
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              Estimasi Skor IRT (Simulasi)
            </p>

            {/* Radial Gauge SVG */}
            <div className="relative mt-4 h-44 w-44">
              <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="80"
                  cy="80"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-slate-200 dark:text-slate-800"
                />
                <circle
                  cx="80"
                  cy="80"
                  r={ringRadius}
                  fill="none"
                  stroke="url(#irtGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringOffset}
                />
                <defs>
                  <linearGradient id="irtGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  data-testid="irt-score-value"
                  className="font-mono-num text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                >
                  {attempt.irtScore}
                </span>
                <span className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Skala 200 – 800
                </span>
              </div>
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 dark:text-amber-300">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Kategori: {attempt.category}</span>
            </div>
            <p className="mt-1 font-mono-num text-xs text-slate-500 dark:text-slate-400">
              Estimasi kemampuan θ = {attempt.theta.toFixed(2)} (SE ±{attempt.standardError.toFixed(2)})
            </p>
          </NeonCard>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-7">
          {/* Quantitative Summary */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-[#0b1629] p-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Benar</p>
              <p className="mt-1 font-mono-num text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                {attempt.correct}
              </p>
            </div>
            <div className="rounded-2xl border border-rose-200 dark:border-rose-500/30 bg-white dark:bg-[#0b1629] p-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Salah</p>
              <p className="mt-1 font-mono-num text-2xl font-bold text-rose-700 dark:text-rose-400">
                {attempt.wrong}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1629] p-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Kosong</p>
              <p className="mt-1 font-mono-num text-2xl font-bold text-slate-700 dark:text-slate-200">
                {attempt.unanswered}
              </p>
            </div>
            <div className="rounded-2xl border border-sky-200 dark:border-cyan-500/30 bg-white dark:bg-[#0b1629] p-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Akurasi</p>
              <p className="mt-1 font-mono-num text-2xl font-bold text-sky-700 dark:text-cyan-300">
                {attempt.accuracy}%
              </p>
            </div>
          </div>

          {/* Qualitative Evaluation & Recommendation */}
          <NeonCard innerClassName="p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Evaluasi Kemampuan Literasi
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {evalText.summary}
              </p>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
              <h2 className="text-sm font-bold text-sky-700 dark:text-cyan-300">
                Rekomendasi Peningkatan Belajar
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {evalText.recommendation}
              </p>
            </div>

            <p className="flex items-start gap-2 rounded-xl bg-slate-100 dark:bg-slate-900/70 p-3 text-xs text-slate-600 dark:text-slate-400">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
              <span>
                Catatan transparansi: skor dihitung secara deterministik menggunakan simulasi model
                IRT 2PL EAP (bukan skor resmi panitia UTBK-SNBT). Parameter daya beda dan tingkat
                kesulitan didefinisikan konsisten pada bank 30 soal.
              </span>
            </p>
          </NeonCard>
        </div>
      </section>

      {/* Per-Passage Performance Chart & History Trend */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 dark:border-sky-500/20 bg-white dark:bg-[#0b1629] p-6 lg:col-span-7">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Performa per Kelompok Teks Stimulus
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Jumlah jawaban benar dari 5 soal pada masing-masing teks bacaan.
          </p>

          <div className="mt-5 space-y-3.5">
            {attempt.passageScores.map((ps) => {
              const pct = Math.round((ps.correct / ps.total) * 100);
              return (
                <div key={ps.passageId}>
                  <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="truncate font-semibold text-slate-800 dark:text-slate-200">
                      {ps.label} · {ps.topic}
                    </span>
                    <span className="font-mono-num text-xs font-bold text-slate-700 dark:text-cyan-300 shrink-0">
                      {ps.correct}/{ps.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-amber-400 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-sky-500/20 bg-white dark:bg-[#0b1629] p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Grafik Perkembangan Skor IRT
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Riwayat percobaan Try Out yang tersimpan di perangkat ini ({history.length} sesi).
          </p>

          {historyRecent.length >= 2 ? (
            <div className="mt-5">
              <svg
                viewBox="0 0 360 180"
                className="w-full h-44"
                role="img"
                aria-label="Grafik tren perkembangan skor IRT"
              >
                {[200, 400, 600, 800].map((val) => {
                  const y = 150 - ((val - 200) / 600) * 125;
                  return (
                    <g key={val}>
                      <line
                        x1="36"
                        y1={y}
                        x2="345"
                        y2={y}
                        stroke="currentColor"
                        className="text-slate-200 dark:text-slate-800"
                        strokeDasharray="3 3"
                      />
                      <text
                        x="28"
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono-num"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
                <polyline
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={historyRecent
                    .map((h, i) => {
                      const x = 48 + (i * (285 / Math.max(1, historyRecent.length - 1)));
                      const y = 150 - ((h.irtScore - 200) / 600) * 125;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
                {historyRecent.map((h, i) => {
                  const x = 48 + (i * (285 / Math.max(1, historyRecent.length - 1)));
                  const y = 150 - ((h.irtScore - 200) / 600) * 125;
                  return (
                    <g key={h.id}>
                      <circle cx={x} cy={y} r="4.5" fill="#f59e0b" />
                      <text
                        x={x}
                        y={y - 10}
                        textAnchor="middle"
                        className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold font-mono-num"
                      >
                        {h.irtScore}
                      </text>
                      <text
                        x={x}
                        y="170"
                        textAnchor="middle"
                        className="fill-slate-500 dark:fill-slate-400 text-[10px]"
                      >
                        #{history.length - historyRecent.length + i + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          ) : (
            <div className="mt-5 flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4 text-center text-xs text-slate-500 dark:text-slate-400">
              <p className="font-semibold text-slate-700 dark:text-slate-200">
                Baru tersedia 1 riwayat pengerjaan ({attempt.irtScore}).
              </p>
              <p className="mt-1">
                Selesaikan satu percobaan Try Out lagi untuk melihat grafik perbandingan kenaikan
                skor IRT Anda.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Complete 30-Question Review Matrix */}
      <section className="rounded-2xl border border-slate-200 dark:border-sky-500/20 bg-white dark:bg-[#0b1629] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Tinjauan Kunci &amp; Pembahasan Lengkap (Soal 1–30)
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Klik nomor soal mana saja untuk membuka pembahasan formal, cara cepat, dan narator.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_QUESTIONS.map((q) => {
            const userAns = attempt.answers[q.number];
            const isCorrect = userAns === q.correctOption;
            const isEmpty = !userAns;
            return (
              <button
                key={q.number}
                type="button"
                onClick={() => onOpenQuestionExplanation(q)}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 px-3.5 py-2.5 text-left transition-colors hover:border-sky-400 dark:hover:border-cyan-400/60"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono-num text-xs font-bold text-white ${
                      isEmpty
                        ? 'bg-slate-500'
                        : isCorrect
                          ? 'bg-emerald-600'
                          : 'bg-rose-600'
                    }`}
                  >
                    {q.number}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {q.competency}
                    </p>
                    <p className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">
                      Anda: {userAns ?? '-'} · Kunci: {q.correctOption}
                    </p>
                  </div>
                </div>
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
