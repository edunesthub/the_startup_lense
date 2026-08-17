import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glass?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  glass = false,
  onClick
}) => {
  const hoverClasses = hoverEffect
    ? 'hover:-translate-y-1 hover:shadow-xl hover:border-[#00D4FF]/50 transition-all duration-300'
    : '';

  const glassClasses = glass
    ? 'glass-card-light dark:glass-card-dark'
    : 'bg-white dark:bg-[#121826] border border-slate-200/80 dark:border-slate-800/80 shadow-sm';

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-5 overflow-hidden ${glassClasses} ${hoverClasses} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
