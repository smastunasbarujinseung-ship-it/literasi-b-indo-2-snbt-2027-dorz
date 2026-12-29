import React, { useEffect, useState } from 'react';
import { Play, Pause, Square, RotateCcw, Volume2 } from 'lucide-react';
import { narrator, NarratorStatus, SpeechChunk } from '../utils/narrator';

interface NarratorBarProps {
  narratorId: string;
  label: string;
  getChunks: () => SpeechChunk[];
  compact?: boolean;
}

export function NarratorBar({ narratorId, label, getChunks, compact = false }: NarratorBarProps) {
  const [state, setState] = useState<{ status: NarratorStatus; activeId: string | null }>({
    status: narrator.isSupported() ? 'idle' : 'unsupported',
    activeId: null,
  });
  const [rate, setRate] = useState<number>(0.96);

  useEffect(() => {
    return narrator.subscribe(setState);
  }, []);

  const isThisActive = state.activeId === narratorId;
  const isPlaying = isThisActive && state.status === 'playing';
  const isPaused = isThisActive && state.status === 'paused';

  const handlePlay = () => {
    narrator.setRate(rate);
    narrator.play(narratorId, getChunks());
  };

  const handleCycleRate = () => {
    const next = rate === 0.96 ? 1.12 : rate === 1.12 ? 0.84 : 0.96;
    setRate(next);
    narrator.setRate(next);
  };

  if (state.status === 'unsupported') {
    return (
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Fitur narator suara tidak tersedia pada browser ini, namun seluruh teks dapat dibaca normal.
      </p>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${compact ? 'text-xs' : 'text-xs'}`}
      role="group"
      aria-label={`Kontrol narator ${label}`}
    >
      {!isPlaying && !isPaused && (
        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-50 dark:bg-sky-500/15 px-2.5 py-1.5 font-semibold text-sky-800 dark:text-cyan-200 hover:bg-sky-100 dark:hover:bg-sky-500/25 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>PUTAR NARASI</span>
        </button>
      )}

      {isPlaying && (
        <button
          type="button"
          onClick={() => narrator.pause()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-500/15 px-2.5 py-1.5 font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-500/25 transition-colors whitespace-nowrap shrink-0"
        >
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          <span>PAUSE</span>
        </button>
      )}

      {isPaused && (
        <button
          type="button"
          onClick={() => narrator.resume()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-1.5 font-semibold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 transition-colors whitespace-nowrap shrink-0"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>LANJUTKAN</span>
        </button>
      )}

      {(isPlaying || isPaused) && (
        <>
          <button
            type="button"
            onClick={() => narrator.stop()}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-600 px-2.5 py-1.5 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors whitespace-nowrap shrink-0"
          >
            <Square className="h-3 w-3" aria-hidden="true" />
            <span>BERHENTI</span>
          </button>
          <button
            type="button"
            onClick={() => narrator.replay()}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-600 px-2.5 py-1.5 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>ULANGI</span>
          </button>
        </>
      )}

      <button
        type="button"
        onClick={handleCycleRate}
        className="rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-1.5 font-mono-num text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
        title="Ubah kecepatan narasi"
        aria-label={`Kecepatan narasi ${rate === 0.96 ? '1x' : rate === 1.12 ? '1.15x' : '0.85x'}`}
      >
        {rate === 0.96 ? '1.0x' : rate === 1.12 ? '1.15x' : '0.85x'}
      </button>
    </div>
  );
}
