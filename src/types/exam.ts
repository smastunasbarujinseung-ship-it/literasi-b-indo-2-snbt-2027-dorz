export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type AppView = 'cover' | 'dashboard' | 'practice' | 'tryout' | 'results';

export type ExplanationTab = 'formal' | 'fast' | 'options';

export type CompetencyCategory =
  | 'Perlu Peningkatan'
  | 'Berkembang'
  | 'Baik'
  | 'Sangat Baik'
  | 'Unggul';

export interface ParagraphSegment {
  text: string;
  bold?: boolean;
  italic?: boolean;
  /** Optional language tag for smart bilingual narration */
  lang?: 'id-ID' | 'en-US';
}

export interface PassageParagraph {
  id: number;
  segments: ParagraphSegment[];
}

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface IrtParameters {
  /** Discrimination parameter (a) */
  a: number;
  /** Difficulty parameter (b) */
  b: number;
  /** Pseudo-guessing parameter (c) */
  c: number;
}

export interface QuestionItem {
  number: number; // 1..30 matching exact PDF order
  passageId: string;
  competency: string;
  prompt: string;
  options: QuestionOption[];
  correctOption: OptionKey;
  irt: IrtParameters;
  explanation: {
    stimulusAnalysis: string;
    reasoning: string;
    formal: string;
    fastStrategy: string;
    whyCorrect: string;
    distractors: Record<OptionKey, string>;
    snbtTip: string;
  };
}

export interface PassageGroup {
  id: string;
  label: string; // e.g. "Teks 1"
  title: string;
  topic: string;
  sourceLabel: string;
  questionRangeLabel: string; // e.g. "Soal 1 s.d. 5"
  introInstruction: string; // e.g. "Teks berikut digunakan untuk menjawab soal nomor 1 s.d. 5."
  bannerImage?: string;
  bannerAlt?: string;
  motivation: string;
  paragraphs: PassageParagraph[];
  questions: QuestionItem[];
}

export interface TryOutAttempt {
  id: string;
  completedAt: string;
  irtScore: number;
  theta: number;
  standardError: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
  category: CompetencyCategory;
  durationUsedSeconds: number;
  passageScores: Array<{
    passageId: string;
    label: string;
    topic: string;
    correct: number;
    total: number;
  }>;
  answers: Record<number, OptionKey>;
}

export interface PersistedState {
  version: number;
  practiceAnswers: Record<number, OptionKey>;
  practiceRevealed: number[];
  practicePassageIndex: number;
  tryoutAnswers: Record<number, OptionKey>;
  tryoutFlagged: number[];
  tryoutPassageIndex: number;
  tryoutSecondsLeft: number;
  tryoutStarted: boolean;
  latestAttempt: TryOutAttempt | null;
  history: TryOutAttempt[];
  readingTheme: 'dark' | 'light';
  fontScale: 'normal' | 'large';
}

export const TRYOUT_TOTAL_SECONDS = 42 * 60 + 30; // 42,5 menit = 2550 detik (sesuai PDF)
export const TOTAL_QUESTIONS = 30;
