import React from 'react';

interface NeonCardProps {
  variant?: 'default' | 'gold' | 'subtle';
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}

export function NeonCard({
  variant = 'default',
  className = '',
  innerClassName = '',
  children,
}: NeonCardProps) {
  const frameClass =
    variant === 'gold'
      ? 'neon-frame-gold'
      : variant === 'subtle'
        ? 'neon-frame-subtle'
        : 'neon-frame';

  return (
    <div className={`${frameClass} ${className}`}>
      <div
        className={`relative rounded-[calc(1rem-1.5px)] bg-white dark:bg-[#0b1629] text-slate-900 dark:text-slate-100 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
