import React from 'react';
import { BookOpen, Clock, ArrowRight, Maximize2, Minimize2 } from 'lucide-react';
import { TOTAL_QUESTIONS, TRYOUT_TOTAL_SECONDS } from '../types/exam';
import { VIEW_MOTIVATIONS } from '../data/questions';
import { NeonCard } from './NeonCard';
import { MotivationFooter } from './MotivationFooter';

interface CoverPageProps {
  answeredCount: number;
  isFullscreen: boolean;
  onStartLearn: () => void;
  onStartTryOut: () => void;
  onToggleFullscreen: () => void;
}

export function CoverPage({
  answeredCount,
  isFullscreen,
  onStartLearn,
  onStartTryOut,
  onToggleFullscreen,
}: CoverPageProps) {
  const durationMinutes = (TRYOUT_TOTAL_SECONDS / 60).toFixed(1).replace('.', ',');

  return (
    <div className="flex min-h-screen flex-col bg-[#060d1c] bg-grid-navy text-slate-100">
      {/* Subtle minimal cover header */}
      <header className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 overflow-hidden rounded-xl border border-amber-400/45 bg-[#0b172c] shrink-0">
            <img
              src="/src/assets/images/brand_literacy_emblem_1798540508293.jpg"
              alt="Logo Gacor Mister Jonas"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="truncate text-xs sm:text-sm font-bold tracking-[0.12em] text-amber-300">
            GACOR MISTER JONAS
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-2 rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-100 hover:bg-sky-500/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
          aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh'}
        >
          {isFullscreen ? (
            <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{isFullscreen ? 'Keluar' : 'Layar Penuh'}</span>
        </button>
      </header>

      {/* Hero Split */}
      <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-5 py-6 sm:px-8 lg:py-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="animate-cover-in text-xs sm:text-sm font-semibold tracking-[0.16em] text-cyan-300 uppercase">
              Program Latihan dan Try Out SNBT 2027
            </p>

            <h1 className="animate-cover-in-delay-1 mt-4 text-[clamp(2.15rem,4.1vw,3.65rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              LITERASI DALAM BAHASA INDONESIA
              <span className="mt-2 block bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 bg-clip-text text-transparent">
                GACOR MISTER JONAS 2
              </span>
            </h1>

            <p className="animate-cover-in-delay-1 mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              Platform persiapan literasi membaca berbasis penalaran mendalam: 30 soal baru
              terstruktur dalam 6 teks stimulus bersama, pembahasan formal dan cara cepat, narator
              suara dwibahasa, serta simulasi skor IRT 200–800.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="animate-cover-in-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartLearn}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-sky-900/40 hover:from-sky-400 hover:to-blue-500 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>MULAI BELAJAR</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onStartTryOut}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-amber-400/50 bg-amber-400/10 px-6 py-3 text-sm font-bold tracking-wide text-amber-200 hover:bg-amber-400/20 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>MULAI TRY OUT</span>
              </button>
            </div>

            {/* Clean Unboxed Specs Row (Zero-Pill, zero orphan dot) */}
            <div className="animate-cover-in-delay-2 mt-8 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-slate-800/90 pt-5 text-xs sm:text-[13px] text-slate-300 sm:flex sm:flex-nowrap sm:items-center sm:gap-x-3 whitespace-nowrap">
              <span className="tabular-nums">
                <strong className="text-white">{TOTAL_QUESTIONS}</strong> Soal PG
              </span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">
                <strong className="text-white">6</strong> Teks Stimulus
              </span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">
                <strong className="text-white">{durationMinutes}</strong> Menit Try Out
              </span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">
                Skor <strong className="text-amber-300">200–800 IRT</strong>
              </span>
            </div>
            {answeredCount > 0 && (
              <p className="mt-2.5 text-xs tabular-nums text-cyan-300">
                Progres latihan tersimpan: {answeredCount}/{TOTAL_QUESTIONS} soal terjawab
              </p>
            )}
          </div>

          {/* Visual Illustration Column */}
          <div className="flex items-center lg:col-span-6">
            <NeonCard
              variant="gold"
              className="w-full animate-float"
              innerClassName="overflow-hidden bg-[#081224] dark:bg-[#081224] p-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/src/assets/images/cover_literacy_hero_1798540510136.jpg"
                  alt="Ilustrasi buku terbuka dengan konstelasi garis emas bertema literasi, bahasa, penalaran, dan kecerdasan"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d1c]/85 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                      Edisi Penalaran Kritis
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-bold text-white">
                      Baca · Pahami · Analisis · Taklukkan SNBT 2027
                    </p>
                  </div>
                </div>
              </div>
            </NeonCard>
          </div>
        </div>
      </main>

      <div className="dark">
        <MotivationFooter quote={VIEW_MOTIVATIONS.cover} slideLabel="Sampul Utama" />
      </div>
    </div>
  );
}
