import { PASSAGES_PART_1 } from './passagesPart1';
import { PASSAGES_PART_2 } from './passagesPart2';
import { PassageGroup, QuestionItem } from '../types/exam';

export const PASSAGES: PassageGroup[] = [...PASSAGES_PART_1, ...PASSAGES_PART_2];

export const ALL_QUESTIONS: QuestionItem[] = PASSAGES.flatMap((passage) => passage.questions).sort(
  (a, b) => a.number - b.number
);

export const VIEW_MOTIVATIONS: Record<'cover' | 'dashboard' | 'results', string> = {
  cover: 'Kalau bisa dianalisis dengan jernih, mengapa harus ditebak dengan cemas?',
  dashboard: 'Santai boleh, menunda jangan — konsistensi kecil mengalahkan bakat yang malas!',
  results: 'Skor hari ini adalah peta jalan, bukan vonis akhir perjuanganmu menuju PTN impian!',
};

export function getPassageByIndex(index: number): PassageGroup {
  const clamped = Math.max(0, Math.min(PASSAGES.length - 1, index));
  return PASSAGES[clamped];
}

export function getPassageIndexForQuestion(questionNumber: number): number {
  return PASSAGES.findIndex((p) => p.questions.some((q) => q.number === questionNumber));
}

export function getQuestionByNumber(questionNumber: number): QuestionItem | undefined {
  return ALL_QUESTIONS.find((q) => q.number === questionNumber);
}

export function getPlainParagraphText(passage: PassageGroup): string {
  return passage.paragraphs
    .map((p) => p.segments.map((s) => s.text).join(''))
    .join('\n\n');
}
