'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Search, Home, Users, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-16 sm:py-24 space-y-10 text-center font-mono transition-colors">
      
      {/* 404 Header Badge & Illustration */}
      <div className="space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-bold text-rose-500">
          <AlertTriangle size={14} />
          <span>404 // Ecosystem Signal Lost</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight leading-none">
          Page Not Found<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 font-sans leading-relaxed">
          The requested builder profile, startup vector, or ecosystem report could not be found or has been relocated.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 font-mono">
        <Link
          href="/"
          className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-xs"
        >
          <Home size={15} />
          <span>Return to Discovery Feed</span>
        </Link>

        <Link
          href="/search"
          className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-bold bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[#1D1D1F] dark:text-white hover:border-[#0071E3] dark:hover:border-[#00D4FF] transition-all flex items-center justify-center gap-2"
        >
          <Search size={15} className="text-[#0071E3] dark:text-[#00D4FF]" />
          <span>Search Ecosystem Data</span>
        </Link>

        <Link
          href="/builders"
          className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-bold bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[#1D1D1F] dark:text-white hover:border-[#0071E3] dark:hover:border-[#00D4FF] transition-all flex items-center justify-center gap-2"
        >
          <Users size={15} className="text-[#0071E3] dark:text-[#00D4FF]" />
          <span>Browse Builders</span>
        </Link>
      </div>

    </div>
  );
}
