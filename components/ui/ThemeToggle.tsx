'use client';

import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle Light and Dark Mode"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`p-2 rounded-full border border-slate-200 dark:border-zinc-800 bg-[#F5F5F7] dark:bg-zinc-900 text-slate-700 dark:text-zinc-200 hover:text-[#0071E3] dark:hover:text-[#00D4FF] hover:border-[#0071E3]/40 dark:hover:border-[#00D4FF]/40 transition-all duration-200 focus:outline-none cursor-pointer ${className}`}
    >
      {theme === 'dark' ? (
        <Sun size={17} className="text-[#00D4FF] transition-transform duration-300 rotate-0 hover:rotate-45" />
      ) : (
        <Moon size={17} className="text-slate-700 hover:text-[#0071E3] transition-transform duration-300 -rotate-12 hover:rotate-0" />
      )}
    </button>
  );
};
