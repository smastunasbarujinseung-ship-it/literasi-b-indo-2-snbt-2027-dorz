import React from 'react';
import { BookOpen, Clock, ArrowRight, BarChart3, RotateCcw } from 'lucide-react';
import {
  PassageGroup,
  PersistedState,
  TOTAL_QUESTIONS,
  TRYOUT_TOTAL_SECONDS,
} from '../types/exam';
import { formatSecondsMMSS } from '../utils/storage';
import { NeonCard } from './NeonCard';

interface DashboardPageProps {
  passages: PassageGroup[];
  state: PersistedState;
  onStartPractice: (passageIndex?: number) => void;
  onStartTryOut: (resume?: boolean) => void;
  onViewResults: () => void;
  onRequestReset: () => void;
}

export function DashboardPage({
  passages,
  state,
  onStartPractice,
  onStartTryOut,
  onViewResults,
  onRequestReset,
}: DashboardPageProps) {
  const practiceDoneCount = Object.keys(state.practiceAnswers).length;
  const practicePercent = Math.round((practiceDoneCount / TOTAL_QUESTIONS) * 100);
  const tryoutAnsweredCount = Object.keys(state.tryoutAnswers).length;
  const hasActiveTryOut = state.tryoutStarted && state.tryoutSecondsLeft > 0;
  const bestScore =
    state.history.length > 0
      ? Math.max(...state.history.map((h) => h.irtScore))
      : null;

  return (
    <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
      {/* Intro & Summary Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 dark:border-sky-500/15 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-sky-700 dark:text-cyan-400 uppercase">
            Dashboard Utama · SNBT 2027
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
            Literasi dalam Bahasa Indonesia — Gacor Mister Jonas 2
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Seluruh 30 soal disusun mengikuti struktur asli 6 teks stimulus bersama. Pilih Mode
            Latihan untuk belajar santai lengkap dengan pembahasan, atau Mode Try Out dengan batas
            waktu 42,5 menit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm tabular-nums text-slate-700 dark:text-slate-200 shrink-0">
          <div>
            <span className="block text-xs text-slate-500 dark:text-slate-400">Jumlah Soal</span>
            <strong className="font-mono-num text-lg text-slate-900 dark:text-white">
              {TOTAL_QUESTIONS}
            </strong>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
          <div>
            <span className="block text-xs text-slate-500 dark:text-slate-400">Progres Latihan</span>
            <strong className="font-mono-num text-lg text-sky-700 dark:text-cyan-300">
              {practiceDoneCount}/{TOTAL_QUESTIONS}
            </strong>
          </div>
          {bestScore !== null && (
            <>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">Skor IRT Terbaik</span>
                <strong className="font-mono-num text-lg text-amber-600 dark:text-amber-300">
                  {bestScore}
                </strong>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mode Selection Cards */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2" aria-label="Pilih mode belajar">
        <NeonCard innerClassName="p-6 sm:p-7 h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-wider text-sky-700 dark:text-cyan-300 uppercase">
                Tanpa Tekanan Waktu
              </p>
              <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                {practicePercent}% selesai
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
              Mode Latihan Terbimbing
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Kerjakan per teks stimulus secara bertahap, cek benar atau salah secara langsung, buka
              pembahasan formal dan cara cepat kapan saja, serta dengarkan narasi suara setiap teks.
            </p>

            {/* Progress bar */}
            <div className="mt-5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${practicePercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {practiceDoneCount} dari {TOTAL_QUESTIONS} soal sudah dijawab · {state.practiceRevealed.length} pembahasan dibuka
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartPractice(state.practicePassageIndex)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{practiceDoneCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </NeonCard>

        <NeonCard variant="gold" innerClassName="p-6 sm:p-7 h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-wider text-amber-700 dark:text-amber-300 uppercase">
                Simulasi Ujian · {formatSecondsMMSS(TRYOUT_TOTAL_SECONDS)}
              </p>
              <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                Skor 200–800 IRT
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
              Mode Try Out SNBT 2027
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Kerjakan seluruh 30 soal sesuai urutan dengan penghitung waktu 42 menit 30 detik, fitur
              penanda ragu-ragu, tanpa kunci jawaban sebelum ujian diselesaikan.
            </p>

            <div className="mt-5 rounded-xl border border-amber-200/80 dark:border-amber-400/20 bg-amber-50/70 dark:bg-amber-500/10 px-4 py-3 text-xs text-amber-900 dark:text-amber-100 tabular-nums">
              {hasActiveTryOut ? (
                <span>
                  Sesi Try Out aktif: <strong>{tryoutAnsweredCount}/{TOTAL_QUESTIONS}</strong> soal
                  terjawab · sisa waktu{' '}
                  <strong className="font-mono-num">
                    {formatSecondsMMSS(state.tryoutSecondsLeft)}
                  </strong>
                </span>
              ) : (
                <span>
                  Siap memulai simulasi penuh 30 soal dengan estimasi kemampuan model 2PL IRT.
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {hasActiveTryOut ? (
              <>
                <button
                  type="button"
                  onClick={() => onStartTryOut(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>LANJUTKAN TRY OUT</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStartTryOut(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mulai Baru</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onStartTryOut(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>MULAI TRY OUT</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {state.latestAttempt && (
              <button
                type="button"
                onClick={onViewResults}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-sky-300 dark:border-cyan-400/35 px-4 py-2.5 text-xs font-bold text-sky-800 dark:text-cyan-200 hover:bg-sky-50 dark:hover:bg-sky-500/15 transition-colors whitespace-nowrap shrink-0"
              >
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lihat Hasil Terakhir</span>
              </button>
            )}
          </div>
        </NeonCard>
      </section>

      {/* 6 Shared-Stimulus Passage Modules */}
      <section className="mt-10" aria-labelledby="daftar-teks-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="daftar-teks-heading"
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              Peta 6 Kelompok Teks Stimulus
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Setiap teks menaungi 5 soal berurutan dalam satu tampilan slide bersama.
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestReset}
            className="text-xs font-semibold text-rose-700 dark:text-rose-300 hover:underline"
          >
            Reset seluruh progres tersimpan
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {passages.map((passage, idx) => {
            const answeredInGroup = passage.questions.filter(
              (q) => state.practiceAnswers[q.number] !== undefined
            ).length;
            const correctInGroup = passage.questions.filter(
              (q) => state.practiceAnswers[q.number] === q.correctOption
            ).length;

            return (
              <button
                key={passage.id}
                type="button"
                onClick={() => onStartPractice(idx)}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-sky-500/20 bg-white dark:bg-[#0b1629] text-left transition-all hover:border-sky-400 dark:hover:border-cyan-400/60 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                {passage.bannerImage ? (
                  <div className="relative h-28 w-full overflow-hidden bg-slate-900">
                    <img
                      src={passage.bannerImage}
                      alt={passage.bannerAlt ?? passage.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1629]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-4 text-xs font-bold tracking-wide text-amber-300">
                      {passage.label} · {passage.questionRangeLabel}
                    </span>
                  </div>
                ) : (
                  <div className="relative h-28 w-full overflow-hidden bg-gradient-to-br from-[#0c1d3d] via-[#0a2342] to-[#081326]">
                    {passage.id === 'teks-3' && (
                      <svg
                        viewBox="0 0 360 112"
                        className="h-full w-full opacity-75 transition-transform duration-300 group-hover:scale-105"
                        aria-hidden="true"
                      >
                        <defs>
                          <radialGradient id="bioGlow" cx="72%" cy="42%" r="55%">
                            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#081326" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <rect width="360" height="112" fill="url(#bioGlow)" />
                        <path
                          d="M0 84 Q70 52 140 78 T280 56 T360 70"
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth="1.5"
                          opacity="0.55"
                        />
                        <path
                          d="M0 96 Q90 66 180 88 T360 60"
                          fill="none"
                          stroke="#0ea5e9"
                          strokeWidth="1"
                          opacity="0.35"
                        />
                        <circle cx="258" cy="44" r="24" fill="none" stroke="#67e8f9" strokeWidth="1" opacity="0.4" />
                        <circle cx="258" cy="44" r="10" fill="#22d3ee" opacity="0.28" />
                        <circle cx="294" cy="28" r="3" fill="#67e8f9" opacity="0.65" />
                        <circle cx="222" cy="64" r="2.5" fill="#fbbf24" opacity="0.6" />
                      </svg>
                    )}
                    {passage.id === 'teks-4' && (
                      <svg
                        viewBox="0 0 360 112"
                        className="h-full w-full opacity-75 transition-transform duration-300 group-hover:scale-105"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="stageGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.32" />
                            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.18" />
                          </linearGradient>
                        </defs>
                        <rect width="360" height="112" fill="url(#stageGlow)" />
                        {[40, 88, 136, 184, 232, 280, 328].map((x) => (
                          <line key={x} x1={x} y1="0" x2={x} y2="112" stroke="#38bdf8" strokeOpacity="0.14" />
                        ))}
                        <polygon points="180,14 236,92 124,92" fill="none" stroke="#fbbf24" strokeWidth="1.5" opacity="0.55" />
                        <circle cx="180" cy="58" r="18" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.65" />
                        <circle cx="180" cy="58" r="6" fill="#fbbf24" opacity="0.6" />
                      </svg>
                    )}
                    {passage.id === 'teks-5' && (
                      <svg
                        viewBox="0 0 360 112"
                        className="h-full w-full opacity-75 transition-transform duration-300 group-hover:scale-105"
                        aria-hidden="true"
                      >
                        <path
                          d="M20 56 H110 L132 34 H210 L236 60 H340 M40 82 H160 L184 58 H270 L292 80 H345 M90 26 H180 L204 48 H310"
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth="1.5"
                          opacity="0.5"
                        />
                        <rect x="218" y="32" width="38" height="38" rx="6" fill="#0b1629" stroke="#fbbf24" strokeWidth="1.5" opacity="0.85" />
                        <rect x="228" y="42" width="18" height="18" rx="2" fill="#38bdf8" opacity="0.35" />
                        <circle cx="110" cy="56" r="3.5" fill="#fbbf24" opacity="0.8" />
                        <circle cx="160" cy="82" r="3" fill="#38bdf8" opacity="0.8" />
                      </svg>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1629]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-4 text-xs font-bold tracking-wide text-amber-300">
                      {passage.label} · {passage.questionRangeLabel}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold leading-snug text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-cyan-300 transition-colors">
                      {passage.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                      {passage.topic} · {passage.paragraphs.length} paragraf
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs tabular-nums">
                    <span className="font-medium text-slate-600 dark:text-slate-300">
                      Terjawab {answeredInGroup}/5
                      {answeredInGroup > 0 && ` · Benar ${correctInGroup}`}
                    </span>
                    <span className="font-semibold text-sky-700 dark:text-cyan-300">
                      Buka →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
