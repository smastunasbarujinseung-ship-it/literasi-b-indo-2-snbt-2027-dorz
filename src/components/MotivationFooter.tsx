import React from 'react';

interface MotivationFooterProps {
  quote: string;
  slideLabel?: string;
}

export function MotivationFooter({ quote, slideLabel }: MotivationFooterProps) {
  return (
    <footer className="mt-auto border-t border-slate-200/80 dark:border-sky-500/15 bg-slate-50/90 dark:bg-[#050c1a]/95">
      <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-2 px-4 py-3.5 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-sky-100/90">
          “{quote}”
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
          {slideLabel ? `${slideLabel} · ` : ''}Gacor Mister Jonas 2 · SNBT 2027
        </p>
      </div>
    </footer>
  );
}
