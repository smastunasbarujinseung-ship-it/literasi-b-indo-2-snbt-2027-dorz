import { PassageGroup, QuestionItem } from '../types/exam';

export interface SpeechChunk {
  text: string;
  lang: 'id-ID' | 'en-US';
}

export type NarratorStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

/** Clean distracting symbols so Web Speech API reads naturally */
export function cleanForSpeech(input: string): string {
  return input
    .replace(/\.{3,}/g, ', ')
    .replace(/—/g, ', ')
    .replace(/["“”]/g, '')
    .replace(/→/g, ' kemudian ')
    .replace(/\s*\(\s*/g, ', ')
    .replace(/\s*\)\s*/g, ', ')
    .replace(/\s*\/\s*/g, ' atau ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildPassageSpeechChunks(passage: PassageGroup): SpeechChunk[] {
  const chunks: SpeechChunk[] = [
    {
      text: cleanForSpeech(`${passage.label}. ${passage.title}. ${passage.introInstruction}`),
      lang: 'id-ID',
    },
  ];

  for (const para of passage.paragraphs) {
    for (const seg of para.segments) {
      const cleaned = cleanForSpeech(seg.text);
      if (cleaned.length > 0) {
        chunks.push({
          text: cleaned,
          lang: seg.lang === 'en-US' ? 'en-US' : 'id-ID',
        });
      }
    }
  }
  return chunks;
}

export function buildQuestionSpeechChunks(question: QuestionItem): SpeechChunk[] {
  const chunks: SpeechChunk[] = [
    {
      text: cleanForSpeech(`Soal nomor ${question.number}. ${question.prompt}`),
      lang: 'id-ID',
    },
  ];

  for (const opt of question.options) {
    chunks.push({
      text: cleanForSpeech(`Pilihan ${opt.key}. ${opt.text}`),
      lang: 'id-ID',
    });
  }
  return chunks;
}

export function buildExplanationSpeechChunks(
  question: QuestionItem,
  mode: 'formal' | 'fast'
): SpeechChunk[] {
  if (mode === 'formal') {
    return [
      {
        text: cleanForSpeech(
          `Pembahasan formal soal nomor ${question.number}. Kunci jawaban yang benar adalah pilihan ${question.correctOption}.`
        ),
        lang: 'id-ID',
      },
      {
        text: cleanForSpeech(`Analisis stimulus. ${question.explanation.stimulusAnalysis}`),
        lang: 'id-ID',
      },
      {
        text: cleanForSpeech(`Penalaran. ${question.explanation.reasoning}`),
        lang: 'id-ID',
      },
      {
        text: cleanForSpeech(question.explanation.formal),
        lang: 'id-ID',
      },
      {
        text: cleanForSpeech(
          `Alasan jawaban benar. ${question.explanation.whyCorrect}`
        ),
        lang: 'id-ID',
      },
    ];
  }

  return [
    {
      text: cleanForSpeech(
        `Pembahasan cara cepat soal nomor ${question.number}. Kunci jawaban benar adalah pilihan ${question.correctOption}.`
      ),
      lang: 'id-ID',
    },
    {
      text: cleanForSpeech(question.explanation.fastStrategy),
      lang: 'id-ID',
    },
    {
      text: cleanForSpeech(`Tips SNBT. ${question.explanation.snbtTip}`),
      lang: 'id-ID',
    },
  ];
}

function pickBestVoice(lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const prefix = lang === 'id-ID' ? 'id' : 'en';
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;

  const natural = voices.find(
    (v) =>
      v.lang.toLowerCase().startsWith(prefix) &&
      /google|natural|neural|microsoft/i.test(v.name)
  );
  if (natural) return natural;

  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ?? null;
}

export class BilingualNarrator {
  private chunks: SpeechChunk[] = [];
  private index = 0;
  private rate = 0.96;
  private activeId: string | null = null;
  private status: NarratorStatus = 'idle';
  private listeners = new Set<(state: { status: NarratorStatus; activeId: string | null }) => void>();

  constructor() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.status = 'unsupported';
    }
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public subscribe(
    listener: (state: { status: NarratorStatus; activeId: string | null }) => void
  ): () => void {
    this.listeners.add(listener);
    listener({ status: this.status, activeId: this.activeId });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snapshot = { status: this.status, activeId: this.activeId };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public setRate(rate: number): void {
    this.rate = Math.max(0.75, Math.min(1.4, rate));
  }

  public play(id: string, chunks: SpeechChunk[]): void {
    if (!this.isSupported()) {
      this.status = 'unsupported';
      this.activeId = id;
      this.emit();
      return;
    }

    window.speechSynthesis.cancel();
    this.chunks = chunks.filter((c) => c.text.trim().length > 0);
    this.index = 0;
    this.activeId = id;

    if (this.chunks.length === 0) {
      this.status = 'idle';
      this.emit();
      return;
    }

    this.status = 'playing';
    this.emit();
    this.speakCurrent();
  }

  private speakCurrent(): void {
    if (!this.isSupported()) return;
    if (this.index >= this.chunks.length) {
      this.status = 'idle';
      this.activeId = null;
      this.emit();
      return;
    }

    const chunk = this.chunks[this.index];
    const utterance = new SpeechSynthesisUtterance(chunk.text);
    utterance.lang = chunk.lang;
    utterance.rate = chunk.lang === 'en-US' ? Math.max(0.85, this.rate - 0.05) : this.rate;
    utterance.pitch = 1.0;

    const voice = pickBestVoice(chunk.lang);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (this.status === 'playing') {
        this.index += 1;
        this.speakCurrent();
      }
    };

    utterance.onerror = () => {
      if (this.status === 'playing') {
        this.status = 'idle';
        this.activeId = null;
        this.emit();
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  public pause(): void {
    if (!this.isSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.emit();
  }

  public resume(): void {
    if (!this.isSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.emit();
  }

  public stop(): void {
    if (!this.isSupported()) return;
    this.status = 'idle';
    this.activeId = null;
    this.index = 0;
    window.speechSynthesis.cancel();
    this.emit();
  }

  public replay(): void {
    if (this.chunks.length === 0 || !this.activeId) return;
    this.play(this.activeId, this.chunks);
  }
}

export const narrator = new BilingualNarrator();
