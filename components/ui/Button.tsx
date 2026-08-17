'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'sea';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  let baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:ring-offset-2 rounded-xl active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  let sizeStyles = 'px-4 py-2 text-sm gap-2';
  if (size === 'sm') sizeStyles = 'px-3 py-1.5 text-xs gap-1.5 rounded-lg';
  if (size === 'lg') sizeStyles = 'px-6 py-3 text-base gap-2.5 rounded-2xl font-semibold';

  let variantStyles = '';
  switch (variant) {
    case 'primary':
      variantStyles = 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 shadow-sm';
      break;
    case 'sea':
      variantStyles = 'bg-[#00D4FF] text-slate-950 font-semibold hover:bg-[#00BBE6] shadow-md shadow-[#00D4FF]/20';
      break;
    case 'secondary':
      variantStyles = 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700';
      break;
    case 'outline':
      variantStyles = 'border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 hover:border-[#00D4FF] hover:text-[#00D4FF] dark:hover:border-[#00D4FF] dark:hover:text-[#00D4FF]';
      break;
    case 'ghost':
      variantStyles = 'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white';
      break;
  }

  return (
    <button
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  );
};
