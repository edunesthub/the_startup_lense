'use client';

import React, { useState } from 'react';
import { TimelineEntry } from '@/types';
import { TimelineItem } from '@/components/builder/TimelineItem';
import { Sparkles, Calendar } from 'lucide-react';

interface BuilderTimelineProps {
  entries: TimelineEntry[];
  builderName: string;
}

export const BuilderTimeline: React.FC<BuilderTimelineProps> = ({ entries, builderName }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Idea', 'Prototype', 'MVP', 'User Growth', 'Milestone'];

  const filteredEntries =
    selectedCategory === 'All'
      ? entries
      : entries.filter((e) => e.category && e.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-[#1D1D1F] dark:text-white font-mono flex items-center gap-2">
            <Sparkles size={18} className="text-[#0071E3] dark:text-[#00D4FF]" />
            <span>Builder Journey Timeline</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5 font-sans">
            Tracking {builderName}’s progress milestones in real time.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar font-mono">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs rounded-full transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black font-bold shadow-xs'
                  : 'bg-[#F5F5F7] dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Stream */}
      {filteredEntries.length === 0 ? (
        <div className="text-center py-12 p-6 bg-[#F5F5F7] dark:bg-zinc-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-zinc-800 font-mono">
          <Calendar size={32} className="mx-auto text-slate-400 dark:text-zinc-500 mb-2" />
          <p className="text-sm font-semibold text-[#1D1D1F] dark:text-white">No milestone entries found</p>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-sans mt-1">Try selecting a different filter category above.</p>
        </div>
      ) : (
        <div className="relative pt-2">
          {filteredEntries.map((entry, idx) => (
            <TimelineItem key={entry.id} entry={entry} isLast={idx === filteredEntries.length - 1} />
          ))}
        </div>
      )}
    </div>
  );
};
