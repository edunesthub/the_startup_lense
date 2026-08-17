import React from 'react';
import { StartupUpdate as IStartupUpdate } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { ReactionButton } from '@/components/engagement/ReactionButton';

interface StartupUpdateProps {
  update: IStartupUpdate;
}

export const StartupUpdate: React.FC<StartupUpdateProps> = ({ update }) => {
  return (
    <div className="p-5 sm:p-6 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-xs space-y-4 font-mono">
      {/* Header author & category */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar src={update.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400'} alt={update.authorName || 'Founder'} size="sm" />
          <div>
            <div className="text-xs font-bold text-[#1D1D1F] dark:text-white">{update.authorName || 'Founder'}</div>
            <div className="text-[11px] text-slate-400 dark:text-zinc-500 font-mono">{update.publishedAt || update.date || 'Recently'}</div>
          </div>
        </div>
        {update.category && (
          <Badge variant="stage" size="sm">
            {update.category}
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="space-y-1.5 font-sans">
        <h3 className="text-base font-bold text-[#1D1D1F] dark:text-white font-mono">{update.title}</h3>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">{update.content}</p>
      </div>

      {/* Metrics Delta */}
      {update.metricsDelta && (
        <div className="p-3 bg-[#F5F5F7] dark:bg-black/60 rounded-xl font-mono text-xs flex items-center justify-between border border-slate-200 dark:border-zinc-800">
          <span className="text-slate-500 dark:text-zinc-400">{update.metricsDelta.label}</span>
          <span className="font-extrabold text-[#0071E3] dark:text-[#00D4FF]">{update.metricsDelta.value}</span>
        </div>
      )}

      {/* Reactions Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between">
        <ReactionButton initialCount={update.reactionsCount || 0} />
      </div>
    </div>
  );
};
