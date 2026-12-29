import React, { useCallback, useEffect, useState } from 'react';
import {
  AppView,
  OptionKey,
  PersistedState,
  QuestionItem,
  TRYOUT_TOTAL_SECONDS,
} from './types/exam';
import { ALL_QUESTIONS, PASSAGES, VIEW_MOTIVATIONS, getQuestionByNumber } from './data/questions';
import { evaluateTryOut } from './utils/irt';
import {
  clearPersistedState,
  loadPersistedState,
  savePersistedState,
} from './utils/storage';
import { narrator } from './utils/narrator';
import { BrandHeader } from './components/BrandHeader';
import { MotivationFooter } from './components/MotivationFooter';
import { CoverPage } from './components/CoverPage';
import { DashboardPage } from './components/DashboardPage';
import { ExamWorkspace } from './components/ExamWorkspace';
import { ExplanationModal } from './components/ExplanationModal';
import { ResultsPage } from './components/ResultsPage';
import { ConfirmDialog } from './components/ConfirmDialog';

function getInitialView(): AppView {
  if (typeof window === 'undefined') return 'cover';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return 'dashboard';
  return 'cover';
}

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadPersistedState());
  const [view, setView] = useState<AppView>(() => getInitialView());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeExplanation, setActiveExplanation] = useState<QuestionItem | null>(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [finishDialogOpen, setFinishDialogOpen] = useState(false);

  // Sync Tailwind v4 class-based dark mode on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.readingTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.readingTheme]);

  // Persist every meaningful state change to localStorage
  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  // Track Fullscreen API state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Stop speech when leaving a view or unloading
  useEffect(() => {
    return () => {
      narrator.stop();
    };
  }, [view]);

  const completeTryOut = useCallback((currentState: PersistedState) => {
    narrator.stop();
    const usedSeconds = Math.max(0, TRYOUT_TOTAL_SECONDS - currentState.tryoutSecondsLeft);
    const attempt = evaluateTryOut(
      ALL_QUESTIONS,
      PASSAGES,
      currentState.tryoutAnswers,
      usedSeconds
    );
    setState((prev) => ({
      ...prev,
      tryoutStarted: false,
      tryoutSecondsLeft: TRYOUT_TOTAL_SECONDS,
      latestAttempt: attempt,
      history: [...prev.history, attempt],
    }));
    setFinishDialogOpen(false);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Countdown timer active only during Try Out mode
  useEffect(() => {
    if (view !== 'tryout' || !state.tryoutStarted) return;
    const interval = window.setInterval(() => {
      setState((prev) => {
        if (!prev.tryoutStarted) return prev;
        if (prev.tryoutSecondsLeft <= 1) {
          const usedSeconds = TRYOUT_TOTAL_SECONDS;
          const attempt = evaluateTryOut(
            ALL_QUESTIONS,
            PASSAGES,
            prev.tryoutAnswers,
            usedSeconds
          );
          setView('results');
          return {
            ...prev,
            tryoutStarted: false,
            tryoutSecondsLeft: 0,
            latestAttempt: attempt,
            history: [...prev.history, attempt],
          };
        }
        return {
          ...prev,
          tryoutSecondsLeft: prev.tryoutSecondsLeft - 1,
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [view, state.tryoutStarted]);

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Ignore if sandboxed iframe blocks fullscreen
      });
    } else {
      document.exitFullscreen?.().catch(() => {
        // Ignore
      });
    }
  };

  const handleStartPractice = (passageIdx?: number) => {
    narrator.stop();
    setState((prev) => ({
      ...prev,
      practicePassageIndex:
        typeof passageIdx === 'number' ? passageIdx : prev.practicePassageIndex,
    }));
    setView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTryOut = (resume: boolean = false) => {
    narrator.stop();
    setState((prev) =>
      resume && prev.tryoutStarted && prev.tryoutSecondsLeft > 0
        ? prev
        : {
            ...prev,
            tryoutAnswers: {},
            tryoutFlagged: [],
            tryoutPassageIndex: 0,
            tryoutSecondsLeft: TRYOUT_TOTAL_SECONDS,
            tryoutStarted: true,
          }
    );
    setView('tryout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = (questionNumber: number, option: OptionKey) => {
    if (view === 'practice') {
      setState((prev) => ({
        ...prev,
        practiceAnswers: { ...prev.practiceAnswers, [questionNumber]: option },
      }));
    } else if (view === 'tryout') {
      setState((prev) => ({
        ...prev,
        tryoutAnswers: { ...prev.tryoutAnswers, [questionNumber]: option },
      }));
    }
  };

  const handleClearAnswer = (questionNumber: number) => {
    setState((prev) => {
      const nextAns = { ...prev.practiceAnswers };
      delete nextAns[questionNumber];
      return {
        ...prev,
        practiceAnswers: nextAns,
        practiceRevealed: prev.practiceRevealed.filter((n) => n !== questionNumber),
      };
    });
  };

  const handleToggleFlag = (questionNumber: number) => {
    setState((prev) => {
      const exists = prev.tryoutFlagged.includes(questionNumber);
      return {
        ...prev,
        tryoutFlagged: exists
          ? prev.tryoutFlagged.filter((n) => n !== questionNumber)
          : [...prev.tryoutFlagged, questionNumber],
      };
    });
  };

  const handleOpenExplanation = (question: QuestionItem) => {
    if (view === 'practice') {
      setState((prev) =>
        prev.practiceRevealed.includes(question.number)
          ? prev
          : { ...prev, practiceRevealed: [...prev.practiceRevealed, question.number] }
      );
    }
    setActiveExplanation(question);
  };

  const handleConfirmReset = () => {
    narrator.stop();
    const fresh = clearPersistedState();
    setState(fresh);
    setResetDialogOpen(false);
    setActiveExplanation(null);
    setFinishDialogOpen(false);
    setView('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setState((prev) => ({
      ...prev,
      readingTheme: prev.readingTheme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleToggleFontScale = () => {
    setState((prev) => ({
      ...prev,
      fontScale: prev.fontScale === 'normal' ? 'large' : 'normal',
    }));
  };

  const currentMotivation =
    view === 'practice'
      ? PASSAGES[state.practicePassageIndex]?.motivation ?? VIEW_MOTIVATIONS.dashboard
      : view === 'tryout'
        ? PASSAGES[state.tryoutPassageIndex]?.motivation ?? VIEW_MOTIVATIONS.dashboard
        : view === 'results'
          ? VIEW_MOTIVATIONS.results
          : VIEW_MOTIVATIONS.dashboard;

  const currentSlideLabel =
    view === 'practice'
      ? `${PASSAGES[state.practicePassageIndex]?.label} · Latihan`
      : view === 'tryout'
        ? `${PASSAGES[state.tryoutPassageIndex]?.label} · Try Out`
        : view === 'results'
          ? 'Hasil Try Out'
          : 'Dashboard';

  const explanationAnswer = activeExplanation
    ? view === 'results' && state.latestAttempt
      ? state.latestAttempt.answers[activeExplanation.number]
      : state.practiceAnswers[activeExplanation.number]
    : undefined;

  const unansweredTryOutCount =
    ALL_QUESTIONS.length - Object.keys(state.tryoutAnswers).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-[#060d1c] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {view === 'cover' ? (
        <CoverPage
          answeredCount={Object.keys(state.practiceAnswers).length}
          isFullscreen={isFullscreen}
          onStartLearn={() => {
            narrator.stop();
            setView('dashboard');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onStartTryOut={() => handleStartTryOut(state.tryoutStarted && state.tryoutSecondsLeft > 0)}
          onToggleFullscreen={handleToggleFullscreen}
        />
      ) : (
        <>
          <BrandHeader
            activeView={view}
            isFullscreen={isFullscreen}
            readingTheme={state.readingTheme}
            onGoHome={() => {
              narrator.stop();
              setView('cover');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoDashboard={() => {
              narrator.stop();
              setView('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onToggleTheme={handleToggleTheme}
            onToggleFullscreen={handleToggleFullscreen}
            onRequestReset={() => setResetDialogOpen(true)}
          />

          {view === 'dashboard' && (
            <DashboardPage
              passages={PASSAGES}
              state={state}
              onStartPractice={handleStartPractice}
              onStartTryOut={handleStartTryOut}
              onViewResults={() => {
                if (state.latestAttempt) {
                  setView('results');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              onRequestReset={() => setResetDialogOpen(true)}
            />
          )}

          {(view === 'practice' || view === 'tryout') && (
            <ExamWorkspace
              mode={view}
              passages={PASSAGES}
              passageIndex={
                view === 'practice' ? state.practicePassageIndex : state.tryoutPassageIndex
              }
              answers={view === 'practice' ? state.practiceAnswers : state.tryoutAnswers}
              flagged={state.tryoutFlagged}
              revealed={state.practiceRevealed}
              secondsLeft={state.tryoutSecondsLeft}
              fontScale={state.fontScale}
              onChangePassage={(nextIdx) =>
                setState((prev) =>
                  view === 'practice'
                    ? { ...prev, practicePassageIndex: nextIdx }
                    : { ...prev, tryoutPassageIndex: nextIdx }
                )
              }
              onSelectAnswer={handleSelectAnswer}
              onClearAnswer={handleClearAnswer}
              onToggleFlag={handleToggleFlag}
              onOpenExplanation={handleOpenExplanation}
              onToggleFontScale={handleToggleFontScale}
              onFinishTryOut={() => setFinishDialogOpen(true)}
            />
          )}

          {view === 'results' && state.latestAttempt && (
            <ResultsPage
              attempt={state.latestAttempt}
              history={state.history}
              onRetryTryOut={() => handleStartTryOut(false)}
              onGoDashboard={() => {
                setView('dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenQuestionExplanation={(q) => setActiveExplanation(q)}
            />
          )}

          <MotivationFooter quote={currentMotivation} slideLabel={currentSlideLabel} />
        </>
      )}

      {/* Explanation Panel / Modal (Halaman 4) */}
      <ExplanationModal
        question={activeExplanation}
        userAnswer={explanationAnswer}
        onClose={() => setActiveExplanation(null)}
        canPrev={activeExplanation ? activeExplanation.number > 1 : false}
        canNext={activeExplanation ? activeExplanation.number < ALL_QUESTIONS.length : false}
        onNavigateQuestion={(dir) => {
          if (!activeExplanation) return;
          const nextNum =
            dir === 'prev' ? activeExplanation.number - 1 : activeExplanation.number + 1;
          const target = getQuestionByNumber(nextNum);
          if (target) {
            handleOpenExplanation(target);
          }
        }}
      />

      {/* Reset Progress Confirmation Dialog */}
      <ConfirmDialog
        open={resetDialogOpen}
        title="Konfirmasi Reset Progres"
        message="Apakah Anda yakin ingin menghapus seluruh progres latihan dan memulai kembali dari awal?"
        cancelLabel="BATAL"
        confirmLabel="YA, RESET SEKARANG"
        tone="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetDialogOpen(false)}
      />

      {/* Finish Try Out Confirmation Dialog */}
      <ConfirmDialog
        open={finishDialogOpen}
        title="Konfirmasi Selesai Try Out"
        message={
          unansweredTryOutCount > 0
            ? `Masih ada ${unansweredTryOutCount} soal yang belum dijawab. Apakah Anda yakin ingin mengakhiri Try Out dan melihat estimasi skor IRT sekarang?`
            : 'Seluruh 30 soal telah Anda jawab. Apakah Anda yakin ingin mengakhiri Try Out dan melihat estimasi skor IRT sekarang?'
        }
        cancelLabel="KEMBALI KE SOAL"
        confirmLabel="YA, SELESAI SEKARANG"
        tone="primary"
        onConfirm={() => completeTryOut(state)}
        onCancel={() => setFinishDialogOpen(false)}
      />
    </div>
  );
}
