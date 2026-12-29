import { PersistedState, TRYOUT_TOTAL_SECONDS } from '../types/exam';

const STORAGE_KEY = 'gacor_mister_jonas_2_literasi_state_v1';

export function createDefaultState(): PersistedState {
  return {
    version: 1,
    practiceAnswers: {},
    practiceRevealed: [],
    practicePassageIndex: 0,
    tryoutAnswers: {},
    tryoutFlagged: [],
    tryoutPassageIndex: 0,
    tryoutSecondsLeft: TRYOUT_TOTAL_SECONDS,
    tryoutStarted: false,
    latestAttempt: null,
    history: [],
    readingTheme: 'dark',
    fontScale: 'normal',
  };
}

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') {
    return createDefaultState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = createDefaultState();
    return {
      ...defaults,
      ...parsed,
      practiceAnswers:
        parsed.practiceAnswers && typeof parsed.practiceAnswers === 'object'
          ? parsed.practiceAnswers
          : {},
      practiceRevealed: Array.isArray(parsed.practiceRevealed) ? parsed.practiceRevealed : [],
      tryoutAnswers:
        parsed.tryoutAnswers && typeof parsed.tryoutAnswers === 'object'
          ? parsed.tryoutAnswers
          : {},
      tryoutFlagged: Array.isArray(parsed.tryoutFlagged) ? parsed.tryoutFlagged : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      tryoutSecondsLeft:
        typeof parsed.tryoutSecondsLeft === 'number' && parsed.tryoutSecondsLeft >= 0
          ? parsed.tryoutSecondsLeft
          : TRYOUT_TOTAL_SECONDS,
      readingTheme: parsed.readingTheme === 'light' ? 'light' : 'dark',
      fontScale: parsed.fontScale === 'large' ? 'large' : 'normal',
    };
  } catch {
    return createDefaultState();
  }
}

export function savePersistedState(state: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode failures gracefully
  }
}

export function clearPersistedState(): PersistedState {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore failures gracefully
    }
  }
  return createDefaultState();
}

export function formatSecondsMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
