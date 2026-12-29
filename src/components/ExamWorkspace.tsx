import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  CheckCircle2,
  XCircle,
  BookOpen,
  RotateCcw,
  Type,
  Grid2x2,
  Send,
} from 'lucide-react';
import { OptionKey, PassageGroup, QuestionItem, TOTAL_QUESTIONS } from '../types/exam';
import { ALL_QUESTIONS } from '../data/questions';
import { buildPassageSpeechChunks, buildQuestionSpeechChunks, narrator } from '../utils/narrator';
import { formatSecondsMMSS } from '../utils/storage';
import { NeonCard } from './NeonCard';
import { NarratorBar } from './NarratorBar';

interface ExamWorkspaceProps {
  mode: 'practice' | 'tryout';
  passages: PassageGroup[];
  passageIndex: number;
  answers: Record<number, OptionKey>;
  flagged: number[];
  revealed: number[];
  secondsLeft: number;
  fontScale: 'normal' | 'large';
  onChangePassage: (nextIndex: number) => void;
  onSelectAnswer: (questionNumber: number, option: OptionKey) => void;
  onClearAnswer: (questionNumber: number) => void;
  onToggleFlag: (questionNumber: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
  onToggleFontScale: () => void;
  onFinishTryOut: () => void;
}

export function ExamWorkspace({
  mode,
  passages,
  passageIndex,
  answers,
  flagged,
  revealed,
  secondsLeft,
  fontScale,
  onChangePassage,
  onSelectAnswer,
  onClearAnswer,
  onToggleFlag,
  onOpenExplanation,
  onToggleFontScale,
  onFinishTryOut,
}: ExamWorkspaceProps) {
  const [navOpen, setNavOpen] = useState(false);

  const passage = passages[passageIndex];
  const answeredCount = Object.keys(answers).length;
  const isTryOut = mode === 'tryout';
  const isTimeLow = isTryOut && secondsLeft <= 300;

  const handlePassageChange = (targetIdx: number) => {
    narrator.stop();
    const bounded = Math.max(0, Math.min(passages.length - 1, targetIdx));
    onChangePassage(bounded);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (questionNumber: number) => {
    const pIdx = passages.findIndex((p) => p.questions.some((q) => q.number === questionNumber));
    if (pIdx >= 0 && pIdx !== passageIndex) {
      handlePassageChange(pIdx);
      setTimeout(() => {
        const el = document.getElementById(`soal-${questionNumber}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    } else {
      const el = document.getElementById(`soal-${questionNumber}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setNavOpen(false);
  };

  const readingTextSize =
    fontScale === 'large'
      ? 'text-[17px] sm:text-[18.5px] leading-[1.9]'
      : 'text-[15.5px] sm:text-[16.5px] leading-[1.82]';

  return (
    <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-5 sm:px-6 lg:px-8">
      {/* Compact Workspace Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-sky-500/20 bg-white dark:bg-[#0a1529] px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
          <span className="font-bold text-slate-900 dark:text-white">
            {isTryOut ? 'MODE TRY OUT SNBT 2027' : 'MODE LATIHAN'}
          </span>
          <span className="text-slate-400" aria-hidden="true">
            ·
          </span>
          <span className="font-semibold text-sky-700 dark:text-cyan-300">
            {passage.label} ({passage.questionRangeLabel})
          </span>
          <span className="hidden sm:inline text-slate-400" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-600 dark:text-slate-300 tabular-nums">
            Terjawab {answeredCount}/{TOTAL_QUESTIONS}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isTryOut && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-num text-xs sm:text-sm font-bold ${
                isTimeLow
                  ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200'
                  : 'border-amber-400/50 bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300'
              }`}
              aria-live="polite"
              aria-label={`Sisa waktu ${formatSecondsMMSS(secondsLeft)}`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span data-testid="tryout-timer">{formatSecondsMMSS(secondsLeft)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleFontScale}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            title="Ubah ukuran teks bacaan"
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{fontScale === 'large' ? 'A-' : 'A+'}</span>
          </button>

          <button
            type="button"
            onClick={() => setNavOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-sky-400/25 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-sky-100 hover:bg-slate-100 dark:hover:bg-sky-500/15 transition-colors whitespace-nowrap"
            aria-expanded={navOpen}
          >
            <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Nomor Soal</span>
          </button>

          {isTryOut && (
            <button
              type="button"
              onClick={onFinishTryOut}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SELESAI TRY OUT</span>
            </button>
          )}
        </div>
      </div>

      {/* Expandable 1-30 Question Number Grid */}
      {navOpen && (
        <section
          className="mb-5 rounded-2xl border border-slate-200 dark:border-sky-500/25 bg-white dark:bg-[#0a1529] p-4"
          aria-label="Navigasi nomor soal 1 sampai 30"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="font-bold text-slate-900 dark:text-white">
              Navigasi Cepat (Soal 1–30)
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <span>■ Terjawab: {answeredCount}</span>
              <span>■ Belum: {TOTAL_QUESTIONS - answeredCount}</span>
              {isTryOut && <span>▲ Ditandai: {flagged.length}</span>}
            </div>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:grid-cols-10 lg:grid-cols-15">
            {ALL_QUESTIONS.map((q) => {
              const isInCurrent = passage.questions.some((pq) => pq.number === q.number);
              const isAns = answers[q.number] !== undefined;
              const isFlag = isTryOut && flagged.includes(q.number);
              const isCorrectPractice = !isTryOut && isAns && answers[q.number] === q.correctOption;
              const isWrongPractice = !isTryOut && isAns && answers[q.number] !== q.correctOption;

              let btnStyle =
                'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300';
              if (isFlag) {
                btnStyle =
                  'border-amber-400 bg-amber-100 text-amber-900 dark:bg-amber-500/25 dark:text-amber-200';
              } else if (isTryOut && isAns) {
                btnStyle =
                  'border-sky-500 bg-sky-600 text-white dark:border-cyan-400 dark:bg-sky-600';
              } else if (isCorrectPractice && revealed.includes(q.number)) {
                btnStyle =
                  'border-emerald-500 bg-emerald-600 text-white';
              } else if (isWrongPractice && revealed.includes(q.number)) {
                btnStyle =
                  'border-rose-500 bg-rose-600 text-white';
              } else if (isAns) {
                btnStyle =
                  'border-sky-500 bg-sky-600 text-white';
              }

              return (
                <button
                  key={q.number}
                  type="button"
                  onClick={() => handleJumpToQuestion(q.number)}
                  className={`relative flex h-9 items-center justify-center rounded-lg border font-mono-num text-xs font-bold transition-transform hover:scale-105 ${btnStyle} ${
                    isInCurrent ? 'ring-2 ring-cyan-400/70 ring-offset-1 ring-offset-white dark:ring-offset-[#0a1529]' : ''
                  }`}
                  aria-label={`Lompat ke soal nomor ${q.number}${isAns ? ', sudah dijawab' : ', belum dijawab'}${isFlag ? ', ditandai' : ''}`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Passage Tabs (Slide 1..6) */}
      <div className="mb-5 flex items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Pilih kelompok teks">
        {passages.map((p, idx) => {
          const active = idx === passageIndex;
          const groupDone = p.questions.filter((q) => answers[q.number] !== undefined).length;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handlePassageChange(idx)}
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                active
                  ? 'border-sky-500 bg-sky-600 text-white shadow-sm dark:border-cyan-400 dark:bg-sky-600/90'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1629] text-slate-600 dark:text-slate-300 hover:border-sky-400/60'
              }`}
            >
              <span>{p.label}</span>
              <span
                className={`font-mono-num text-[11px] ${
                  active ? 'text-sky-100' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {groupDone}/5
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace: Left Sticky Shared Stimulus, Right 5 Grouped Questions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Shared Stimulus Column */}
        <section className="lg:sticky lg:top-[84px] lg:col-span-6" aria-label={`Stimulus ${passage.label}`}>
          <NeonCard innerClassName="overflow-hidden">
            <div className="border-b border-slate-200 dark:border-sky-500/20 bg-slate-50/90 dark:bg-[#091427] px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold tracking-wider text-sky-700 dark:text-amber-300 uppercase">
                  {passage.label} · {passage.questionRangeLabel}
                </p>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {passage.topic}
                </span>
              </div>
              <h1 className="mt-1.5 text-lg sm:text-xl font-bold leading-snug text-slate-900 dark:text-white">
                {passage.title}
              </h1>
              <p className="mt-1 text-xs italic text-slate-500 dark:text-slate-400">
                {passage.introInstruction}
              </p>

              <div className="mt-3">
                <NarratorBar
                  narratorId={`passage-${passage.id}`}
                  label={passage.label}
                  getChunks={() => buildPassageSpeechChunks(passage)}
                />
              </div>
            </div>

            <div className="scroll-pane max-h-[68vh] overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <div className={`font-reading space-y-4 text-slate-800 dark:text-slate-100/95 ${readingTextSize}`}>
                {passage.paragraphs.map((para) => (
                  <p key={para.id} className="indent-6 sm:indent-7 text-left sm:text-justify">
                    {para.segments.map((seg, si) => {
                      const cls = [
                        seg.bold
                          ? 'font-bold text-slate-950 dark:text-amber-200 bg-amber-100/70 dark:bg-amber-400/15 px-1 rounded'
                          : '',
                        seg.italic ? 'italic' : '',
                      ]
                        .filter(Boolean)
                        .join(' ');
                      return (
                        <span key={si} className={cls} lang={seg.lang}>
                          {seg.text}
                        </span>
                      );
                    })}
                  </p>
                ))}
              </div>
              <p className="mt-5 border-t border-slate-100 dark:border-slate-800 pt-3 text-right text-xs italic text-slate-500 dark:text-slate-400">
                ({passage.sourceLabel})
              </p>
            </div>
          </NeonCard>
        </section>

        {/* Questions Column (All 5 grouped questions for this shared stimulus) */}
        <section className="space-y-5 lg:col-span-6" aria-label={`Daftar soal ${passage.questionRangeLabel}`}>
          {passage.questions.map((question) => {
            const selected = answers[question.number];
            const isFlagged = isTryOut && flagged.includes(question.number);
            const showPracticeFeedback = !isTryOut && selected !== undefined;
            const isCorrect = selected === question.correctOption;

            return (
              <div key={question.number} id={`soal-${question.number}`}>
                <NeonCard
                  variant={isFlagged ? 'gold' : 'subtle'}
                  innerClassName="p-5 sm:p-6"
                >
                  {/* Question Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-600 font-mono-num text-sm font-bold text-white">
                        {question.number}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {question.competency}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {isTryOut && (
                        <button
                          type="button"
                          onClick={() => onToggleFlag(question.number)}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isFlagged
                              ? 'border-amber-400 bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <Flag className="h-3 w-3" aria-hidden="true" />
                          <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
                        </button>
                      )}

                      {!isTryOut && selected !== undefined && (
                        <button
                          type="button"
                          onClick={() => onClearAnswer(question.number)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                          aria-label={`Ulangi soal nomor ${question.number}`}
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Ulangi</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Prompt */}
                  <p className="mt-4 text-[15px] sm:text-base font-medium leading-relaxed text-slate-900 dark:text-white">
                    {question.prompt}
                  </p>

                  {/* Question Narrator */}
                  <div className="mt-3">
                    <NarratorBar
                      compact
                      narratorId={`q-${question.number}`}
                      label={`soal nomor ${question.number}`}
                      getChunks={() => buildQuestionSpeechChunks(question)}
                    />
                  </div>

                  {/* 5 Multiple Choice Options (A-E) */}
                  <div className="mt-4 space-y-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal ${question.number}`}>
                    {question.options.map((opt) => {
                      const isChosen = selected === opt.key;
                      const isKeyOption = opt.key === question.correctOption;

                      let optionClasses =
                        'border-slate-200 dark:border-slate-700/90 bg-slate-50/70 dark:bg-[#0e1c36]/80 text-slate-800 dark:text-slate-200 hover:border-sky-400 dark:hover:border-cyan-400/70 hover:bg-sky-50/50 dark:hover:bg-sky-500/10';

                      if (isTryOut && isChosen) {
                        optionClasses =
                          'border-sky-600 bg-sky-50 dark:border-cyan-400 dark:bg-sky-500/20 text-slate-950 dark:text-white ring-1 ring-sky-500/40 dark:ring-cyan-400/40';
                      } else if (showPracticeFeedback && isChosen && isKeyOption) {
                        optionClasses =
                          'border-emerald-500 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-500/15 text-emerald-950 dark:text-emerald-100';
                      } else if (showPracticeFeedback && isChosen && !isKeyOption) {
                        optionClasses =
                          'border-rose-500 bg-rose-50 dark:border-rose-400 dark:bg-rose-500/15 text-rose-950 dark:text-rose-100';
                      } else if (showPracticeFeedback && isKeyOption && revealed.includes(question.number)) {
                        optionClasses =
                          'border-emerald-500/70 bg-emerald-50/60 dark:border-emerald-400/60 dark:bg-emerald-500/10 text-emerald-950 dark:text-emerald-100';
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          role="radio"
                          aria-checked={isChosen}
                          onClick={() => onSelectAnswer(question.number, opt.key)}
                          className={`flex min-h-[44px] w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm leading-snug transition-all focus-visible:outline-2 focus-visible:outline-cyan-400 ${optionClasses}`}
                        >
                          <span
                            className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono-num text-xs font-bold ${
                              isChosen
                                ? isTryOut
                                  ? 'bg-sky-600 text-white'
                                  : isKeyOption
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-rose-600 text-white'
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="flex-1">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Practice Mode Feedback & Pembahasan Trigger */}
                  {!isTryOut && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-3.5">
                      <div className="text-xs font-semibold">
                        {showPracticeFeedback ? (
                          isCorrect ? (
                            <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              Benar! Jawaban tepat adalah {question.correctOption}.
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-300">
                              <XCircle className="h-4 w-4" aria-hidden="true" />
                              Belum tepat. Cek pembahasan untuk melihat analisisnya.
                            </span>
                          )
                        ) : (
                          <span className="text-slate-500 dark:text-slate-400">
                            Pilih satu jawaban (A–E) untuk melihat evaluasi langsung.
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenExplanation(question)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/45 bg-sky-50 dark:bg-sky-500/15 px-3.5 py-2 text-xs font-bold tracking-wide text-sky-800 dark:text-cyan-200 hover:bg-sky-100 dark:hover:bg-sky-500/25 transition-colors whitespace-nowrap shrink-0"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>BUKA PEMBAHASAN</span>
                      </button>
                    </div>
                  )}
                </NeonCard>
              </div>
            );
          })}

          {/* Bottom Slide Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-sky-500/20 bg-white dark:bg-[#0a1529] px-4 py-3.5">
            <button
              type="button"
              disabled={passageIndex === 0}
              onClick={() => handlePassageChange(passageIndex - 1)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Teks Sebelumnya</span>
            </button>

            <span className="font-mono-num text-xs font-semibold text-slate-500 dark:text-slate-400">
              Slide {passageIndex + 1} / {passages.length}
            </span>

            {passageIndex < passages.length - 1 ? (
              <button
                type="button"
                onClick={() => handlePassageChange(passageIndex + 1)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500 transition-colors whitespace-nowrap"
              >
                <span>Teks Berikutnya</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : isTryOut ? (
              <button
                type="button"
                onClick={onFinishTryOut}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>SELESAI TRY OUT</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handlePassageChange(0)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500 transition-colors whitespace-nowrap"
              >
                <span>Kembali ke Teks 1</span>
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
