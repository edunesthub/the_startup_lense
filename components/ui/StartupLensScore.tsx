'use client';

import React, { useState } from 'react';
import { Sparkles, Info } from 'lucide-react';
import { StartupLensScoreBreakdown } from '@/types';

interface StartupLensScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  breakdown?: StartupLensScoreBreakdown;
}

export const StartupLensScore: React.FC<StartupLensScoreProps> = ({
  score,
  size = 'md',
  showLabel = true,
  breakdown
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  // Color mapping based on score
  let scoreColorClass = 'text-[#00D4FF] border-[#00D4FF]/30 bg-[#00D4FF]/10';
  if (score >= 95) {
    scoreColorClass = 'text-cyan-400 border-cyan-400/40 bg-cyan-400/10 dark:text-[#00D4FF] dark:border-[#00D4FF]/40 dark:bg-[#00D4FF]/15';
  } else if (score >= 90) {
    scoreColorClass = 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10 dark:text-emerald-400';
  }

  let sizeClasses = 'text-xs px-2.5 py-1 gap-1.5';
  let iconSize = 13;

  if (size === 'sm') {
    sizeClasses = 'text-[11px] px-2 py-0.5 gap-1';
    iconSize = 11;
  } else if (size === 'lg') {
    sizeClasses = 'text-sm px-3.5 py-1.5 gap-2 font-semibold';
    iconSize = 16;
  }

  const defaultBreakdown = breakdown || {
    overall: score,
    consistency: Math.min(99, score + 2),
    ideaClarity: Math.max(85, score - 1),
    updateVelocity: Math.min(98, score + 1),
    communityEngagement: score
  };

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`inline-flex items-center rounded-full font-mono font-medium border transition-all cursor-pointer ${scoreColorClass} ${sizeClasses}`}
      >
        <Sparkles size={iconSize} className="text-[#00D4FF] animate-pulse" />
        <span>{score}</span>
        {showLabel && <span className="font-sans font-normal opacity-80">Lens Score</span>}
        <Info size={11} className="opacity-60 ml-0.5" />
      </div>

      {showTooltip && (
        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl text-xs space-y-2 text-slate-800 dark:text-slate-200 animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5 font-semibold text-slate-900 dark:text-white">
            <span className="flex items-center gap-1">
              <Sparkles size={12} className="text-[#00D4FF]" />
              Startup Lens Score
            </span>
            <span className="font-mono text-[#00D4FF] font-bold">{score}/100</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Automated health & momentum index calculated from builder consistency, update velocity, and traction signals.
          </p>
          <div className="space-y-1 pt-1 font-mono text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Update Velocity:</span>
              <span className="font-medium">{defaultBreakdown.updateVelocity}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Idea Clarity:</span>
              <span className="font-medium">{defaultBreakdown.ideaClarity}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Consistency Signal:</span>
              <span className="font-medium">{defaultBreakdown.consistency}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
