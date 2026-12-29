import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, XCircle, Zap, BookOpenText, Lightbulb, ChevronLeft, ChevronRight } from 'lucide-react';
import { ExplanationTab, OptionKey, QuestionItem } from '../types/exam';
import { buildExplanationSpeechChunks, narrator } from '../utils/narrator';
import { NarratorBar } from './NarratorBar';

interface ExplanationModalProps {
  question: QuestionItem | null;
  userAnswer?: OptionKey;
  onClose: () => void;
  onNavigateQuestion?: (direction: 'prev' | 'next') => void;
  canPrev?: boolean;
  canNext?: boolean;
}

export function ExplanationModal({
  question,
  userAnswer,
  onClose,
  onNavigateQuestion,
  canPrev = false,
  canNext = false,
}: ExplanationModalProps) {
  const [tab, setTab] = useState<ExplanationTab>('formal');

  useEffect(() => {
    setTab('formal');
  }, [question?.number]);

  useEffect(() => {
    if (!question) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        narrator.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, [question, onClose]);

  if (!question) return null;

  const isAnswered = userAnswer !== undefined;
  const isCorrect = userAnswer === question.correctOption;

  const handleClose = () => {
    narrator.stop();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pembahasan-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-sky-400/35 bg-white dark:bg-[#0a1529] shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-sky-500/20 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-sky-700 dark:text-cyan-400 uppercase">
              Pembahasan Soal Nomor {question.number} · {question.competency}
            </p>
            <h2
              id="pembahasan-title"
              className="mt-1 text-base sm:text-lg font-bold text-slate-900 dark:text-white"
            >
              Kunci Jawaban:{' '}
              <span className="text-emerald-600 dark:text-emerald-400">
                Pilihan {question.correctOption}
              </span>
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
              {isAnswered ? (
                isCorrect ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Jawaban Anda benar ({userAnswer})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-300">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Jawaban Anda ({userAnswer}) kurang tepat
                  </span>
                )
              ) : (
                <span className="text-slate-500 dark:text-slate-400">
                  Anda belum memilih jawaban pada soal ini.
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Tutup pembahasan"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Segmented Tabs + Narrator */}
        <div className="flex flex-col gap-3 border-b border-slate-200 dark:border-sky-500/15 bg-slate-50 dark:bg-[#071020] px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="inline-flex items-center gap-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 p-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'formal'}
              onClick={() => setTab('formal')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                tab === 'formal'
                  ? 'bg-white dark:bg-sky-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Formal</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'fast'}
              onClick={() => setTab('fast')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                tab === 'fast'
                  ? 'bg-white dark:bg-amber-500 text-slate-900 dark:text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cara Cepat</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'options'}
              onClick={() => setTab('options')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                tab === 'options'
                  ? 'bg-white dark:bg-cyan-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Analisis Opsi</span>
            </button>
          </div>

          <NarratorBar
            compact
            narratorId={`exp-${question.number}-${tab}`}
            label={`pembahasan soal ${question.number}`}
            getChunks={() =>
              buildExplanationSpeechChunks(question, tab === 'fast' ? 'fast' : 'formal')
            }
          />
        </div>

        {/* Scrollable Content */}
        <div className="scroll-pane flex-1 overflow-y-auto px-5 py-5 sm:px-6 space-y-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {/* Prompt Recap */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/60 p-4">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Pertanyaan
            </p>
            <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
              {question.prompt}
            </p>
            <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              Kunci {question.correctOption}:{' '}
              {question.options.find((o) => o.key === question.correctOption)?.text}
            </p>
          </div>

          {tab === 'formal' && (
            <div className="space-y-4">
              <section>
                <h3 className="text-xs font-bold tracking-wider text-sky-700 dark:text-cyan-300 uppercase">
                  1. Analisis Stimulus
                </h3>
                <p className="mt-1.5">{question.explanation.stimulusAnalysis}</p>
              </section>

              <section>
                <h3 className="text-xs font-bold tracking-wider text-sky-700 dark:text-cyan-300 uppercase">
                  2. Penalaran Menuju Jawaban
                </h3>
                <p className="mt-1.5">{question.explanation.reasoning}</p>
              </section>

              <section className="rounded-xl border border-sky-200 dark:border-sky-500/25 bg-sky-50/60 dark:bg-sky-500/10 p-4">
                <h3 className="text-xs font-bold tracking-wider text-sky-800 dark:text-cyan-200 uppercase">
                  3. Pembahasan Formal
                </h3>
                <p className="mt-1.5 text-slate-800 dark:text-slate-100">
                  {question.explanation.formal}
                </p>
              </section>

              <section>
                <h3 className="text-xs font-bold tracking-wider text-emerald-700 dark:text-emerald-300 uppercase">
                  4. Mengapa Jawaban Benar
                </h3>
                <p className="mt-1.5">{question.explanation.whyCorrect}</p>
              </section>
            </div>
          )}

          {tab === 'fast' && (
            <div className="space-y-4">
              <section className="rounded-xl border border-amber-300/70 dark:border-amber-400/30 bg-amber-50/80 dark:bg-amber-500/10 p-5">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  <h3 className="text-xs font-bold tracking-wider uppercase">
                    Strategi Cara Cepat Menjawab
                  </h3>
                </div>
                <p className="mt-2.5 text-sm sm:text-[15px] font-medium leading-relaxed text-slate-900 dark:text-amber-50">
                  {question.explanation.fastStrategy}
                </p>
              </section>

              <section className="rounded-xl border border-sky-200 dark:border-cyan-500/25 bg-sky-50/60 dark:bg-sky-900/20 p-5">
                <div className="flex items-center gap-2 text-sky-800 dark:text-cyan-300">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  <h3 className="text-xs font-bold tracking-wider uppercase">
                    Tips &amp; Trik SNBT 2027
                  </h3>
                </div>
                <p className="mt-2 text-slate-800 dark:text-slate-100">
                  {question.explanation.snbtTip}
                </p>
              </section>

              <section>
                <h3 className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                  Ringkasan Parameter Soal (Simulasi IRT)
                </h3>
                <p className="mt-1.5 text-xs font-mono-num text-slate-600 dark:text-slate-300">
                  Model 2PL IRT · Daya beda (a) = {question.irt.a.toFixed(2)} · Tingkat kesulitan (b) ={' '}
                  {question.irt.b.toFixed(2)}
                </p>
              </section>
            </div>
          )}

          {tab === 'options' && (
            <div className="space-y-2.5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Evaluasi ketepatan masing-masing opsi jawaban (A–E) berdasarkan teks stimulus:
              </p>
              {question.options.map((opt) => {
                const isOptCorrect = opt.key === question.correctOption;
                const isOptUser = opt.key === userAnswer;
                return (
                  <div
                    key={opt.key}
                    className={`rounded-xl border p-3.5 ${
                      isOptCorrect
                        ? 'border-emerald-400/70 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/10'
                        : isOptUser
                          ? 'border-rose-400/60 bg-rose-50/70 dark:border-rose-500/40 dark:bg-rose-500/10'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {opt.key}. {opt.text}
                      </p>
                      <span
                        className={`text-[11px] font-bold whitespace-nowrap shrink-0 ${
                          isOptCorrect
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : isOptUser
                              ? 'text-rose-700 dark:text-rose-300'
                              : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {isOptCorrect ? 'Kunci Benar' : isOptUser ? 'Pilihan Anda' : 'Pengecoh'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {question.explanation.distractors[opt.key]}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 dark:border-sky-500/15 bg-slate-50 dark:bg-[#071020] px-5 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            {onNavigateQuestion && (
              <>
                <button
                  type="button"
                  disabled={!canPrev}
                  onClick={() => {
                    narrator.stop();
                    onNavigateQuestion('prev');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  disabled={!canNext}
                  onClick={() => {
                    narrator.stop();
                    onNavigateQuestion('next');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg bg-slate-900 dark:bg-sky-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-slate-700 dark:hover:bg-sky-500 transition-colors"
          >
            TUTUP
          </button>
        </div>
      </div>
    </div>
  );
}
