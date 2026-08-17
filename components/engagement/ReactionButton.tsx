'use client';

import React, { useState } from 'react';
import { Flame } from 'lucide-react';

interface ReactionButtonProps {
  storyId?: string;
  initialCount?: number;
  initialReacted?: boolean;
  onReact?: (reacted: boolean) => void;
}

export const ReactionButton: React.FC<ReactionButtonProps> = ({
  storyId = 'st_1',
  initialCount = 0,
  initialReacted = false,
  onReact
}) => {
  const [count, setCount] = useState(initialCount);
  const [reacted, setReacted] = useState(initialReacted);

  const handleClick = async () => {
    const nextReacted = !reacted;
    setReacted(nextReacted);
    setCount((prev) => (nextReacted ? prev + 1 : prev - 1));
    if (onReact) onReact(nextReacted);

    try {
      await fetch('/api/actions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionType: 'react_story', targetId: storyId }),
      });
    } catch (e) {
      console.error('Failed to persist story reaction', e);
    }
  };

  return (
    <div className="inline-flex items-center gap-1 font-mono">
      <button
        onClick={handleClick}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
          reacted
            ? 'bg-[#0071E3]/15 dark:bg-[#00D4FF]/15 text-[#0071E3] dark:text-[#00D4FF] border border-[#0071E3]/40 dark:border-[#00D4FF]/40 shadow-xs'
            : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3] dark:hover:border-[#00D4FF] hover:text-[#0071E3] dark:hover:text-[#00D4FF]'
        }`}
      >
        <Flame
          size={14}
          className={`transition-transform ${reacted ? 'text-[#0071E3] dark:text-[#00D4FF] scale-110' : 'text-slate-400 dark:text-zinc-500'}`}
        />
        <span>{count}</span>
      </button>
    </div>
  );
};
