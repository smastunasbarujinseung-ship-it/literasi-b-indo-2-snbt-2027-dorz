import React from 'react';
import { Maximize2, Minimize2, RotateCcw, Sun, Moon, Home } from 'lucide-react';
import { AppView } from '../types/exam';

interface BrandHeaderProps {
  activeView: AppView;
  isFullscreen: boolean;
  readingTheme: 'dark' | 'light';
  onGoHome: () => void;
  onGoDashboard: () => void;
  onToggleTheme: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

export function BrandHeader({
  activeView,
  isFullscreen,
  readingTheme,
  onGoHome,
  onGoDashboard,
  onToggleTheme,
  onToggleFullscreen,
  onRequestReset,
}: BrandHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-sky-500/20 bg-white/95 dark:bg-[#071122]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 shrink-0"
          aria-label="Kembali ke halaman sampul"
        >
          <div className="h-9 w-9 overflow-hidden rounded-lg border border-amber-400/40 bg-[#0b172c] shrink-0">
            <img
              src="/src/assets/images/brand_literacy_emblem_1798540508293.jpg"
              alt="Emblem Gacor Mister Jonas"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </div>
          <span className="flex flex-wrap items-center gap-x-2 text-xs sm:text-sm font-bold tracking-wide text-slate-900 dark:text-white whitespace-nowrap">
            <span className="text-amber-600 dark:text-amber-400">GACOR MISTER JONAS</span>
            <span className="hidden md:inline text-slate-400 dark:text-slate-600" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline text-slate-700 dark:text-sky-200">
              LITERASI BAHASA INDONESIA
            </span>
            <span className="hidden lg:inline text-slate-400 dark:text-slate-600" aria-hidden="true">
              |
            </span>
            <span className="hidden lg:inline text-sky-700 dark:text-cyan-400">SNBT 2027</span>
          </span>
        </button>

        <nav className="flex items-center gap-1.5 sm:gap-2 shrink-0" aria-label="Navigasi utama">
          {activeView !== 'dashboard' && (
            <button
              type="button"
              onClick={onGoDashboard}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-sky-500/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
              aria-label="Buka dashboard utama"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-sky-400/20 p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-sky-500/15 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
            aria-label={
              readingTheme === 'dark'
                ? 'Ganti ke tampilan baca terang'
                : 'Ganti ke tampilan baca gelap'
            }
            title={readingTheme === 'dark' ? 'Mode Baca Terang' : 'Mode Baca Gelap'}
          >
            {readingTheme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-sky-700" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-sky-400/20 p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-sky-500/15 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh'}
            title={isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300/60 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-500/10 px-2.5 sm:px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-400"
            aria-label="Reset progres latihan"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">RESET PROGRES</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
