import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'stage' | 'category' | 'country' | 'sea' | 'neutral';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  className = ''
}) => {
  let sizeClasses = 'text-xs px-2.5 py-0.5 rounded-full font-medium';
  if (size === 'sm') sizeClasses = 'text-[11px] px-2 py-0.5 rounded-md font-medium';

  let variantClasses = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60';

  if (variant === 'sea') {
    variantClasses = 'bg-[#00D4FF]/10 text-[#00D4FF] border border-[#00D4FF]/30 font-semibold';
  } else if (variant === 'stage') {
    variantClasses = 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-semibold';
  } else if (variant === 'country') {
    variantClasses = 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30';
  } else if (variant === 'category') {
    variantClasses = 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30';
  }

  return <span className={`inline-flex items-center gap-1 font-mono tracking-tight ${sizeClasses} ${variantClasses} ${className}`}>{children}</span>;
};
