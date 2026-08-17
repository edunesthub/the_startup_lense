'use client';

import React from 'react';
import Image from 'next/image';
import { TimelineEntry } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { ReactionButton } from '@/components/engagement/ReactionButton';
import { Calendar, Building2, TrendingUp, Sparkles, MessageSquare, CheckCircle2 } from 'lucide-react';

interface TimelineItemProps {
  entry: TimelineEntry;
  isLast?: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({ entry, isLast = false }) => {
  return (
    <div className="relative pl-7 sm:pl-12 pb-10 group">
      {/* Vertical Connecting Timeline Spine Line */}
      {!isLast && (
        <div className="absolute left-[13px] sm:left-[21px] top-7 bottom-0 w-0.5 bg-gradient-to-b from-[#00D4FF] to-slate-200 dark:to-slate-800 group-hover:from-[#00D4FF] group-hover:to-[#00D4FF] transition-colors" />
      )}

      {/* Node Dot / Marker with Pulse */}
      <div className="absolute left-0 sm:left-2 top-1.5 w-7 h-7 rounded-full bg-white dark:bg-[#07090E] border-2 border-[#00D4FF] flex items-center justify-center pulse-node shadow-md z-10">
        <div className="w-2.5 h-2.5 rounded-full bg-[#00D4FF]" />
      </div>

      {/* Content Box */}
      <div className="space-y-4 p-5 sm:p-7 bg-white dark:bg-[#0F1420] border border-slate-200/90 dark:border-slate-800/90 rounded-2xl shadow-sm hover:border-[#00D4FF]/60 hover:shadow-xl transition-all duration-300">
        {/* Date & Category header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-lg border border-[#00D4FF]/30">
              {entry.date}
            </span>
            <Badge variant="stage" size="sm">
              {entry.category}
            </Badge>
          </div>
          <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
            <Calendar size={12} />
            <span>{entry.timestamp}</span>
          </span>
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h3 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white font-mono leading-snug tracking-tight">
            {entry.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
            {entry.description}
          </p>
        </div>

        {/* Media Preview if attached */}
        {entry.mediaUrl && (
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 my-2 aspect-video max-h-64 shadow-md">
            <Image
              src={entry.mediaUrl}
              alt={entry.title}
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}

        {/* Metrics Grid if available */}
        {entry.metrics && entry.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            {entry.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-50 dark:bg-slate-900/80 rounded-xl border border-slate-200/70 dark:border-slate-800/70 space-y-0.5"
              >
                <div className="text-[10px] uppercase font-mono font-medium text-slate-400">{metric.label}</div>
                <div className="font-mono text-sm font-extrabold text-[#00D4FF]">{metric.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Reaction & Discussion triggers */}
        <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 font-mono">
          <ReactionButton initialCount={entry.reactionsCount} />
          <div className="flex items-center gap-1.5 hover:text-[#00D4FF] cursor-pointer">
            <MessageSquare size={13} />
            <span>{entry.commentsCount} comments</span>
          </div>
        </div>
      </div>
    </div>
  );
};
