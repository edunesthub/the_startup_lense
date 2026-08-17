'use client';

import React, { useState, useEffect } from 'react';
import { X, Video, Send, Sparkles } from 'lucide-react';

interface RawLogDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onPostLog?: (logContent: string) => void;
}

export const RawLogDrawer: React.FC<RawLogDrawerProps> = ({ isOpen, onClose, onPostLog }) => {
  const [logText, setLogText] = useState('');
  const [category, setCategory] = useState<'Lesson' | 'Progress' | 'Challenge' | 'Insight'>('Progress');
  const [videoAttached, setVideoAttached] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logText.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      if (onPostLog) onPostLog(logText);
      setIsSubmitting(false);
      setLogText('');
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-md animate-in fade-in duration-200 font-mono">
      {/* Right Slide-out Panel - Strict Light & Dark Mode Compliance */}
      <div className="w-full max-w-xl h-full bg-white dark:bg-zinc-950 border-l border-slate-200 dark:border-zinc-800 p-8 sm:p-12 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300 shadow-2xl">
        
        {/* Header */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs tracking-widest text-[#0071E3] dark:text-[#00D4FF] font-bold uppercase flex items-center gap-1.5">
              <Sparkles size={13} />
              Build In Public // Raw Log
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 dark:text-zinc-500 hover:text-[#1D1D1F] dark:hover:text-white hover:bg-[#F5F5F7] dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white">
            Document Your Progress<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 font-sans leading-relaxed">
            No polish. No PR noise. Just raw updates, decisions, and lessons learned in the trenches.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 my-8 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            {/* Category Selector */}
            <div className="flex flex-wrap gap-2">
              {(['Progress', 'Lesson', 'Challenge', 'Insight'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 text-xs rounded-full transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black font-bold'
                      : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white border border-slate-200 dark:border-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Textarea */}
            <textarea
              autoFocus
              required
              rows={8}
              value={logText}
              onChange={(e) => setLogText(e.target.value)}
              placeholder="What did you build, break, or learn today? (e.g. Scrapped our legacy API routes. Rebuilding with 4KB payload targets...)"
              className="w-full bg-transparent text-sm sm:text-base text-[#1D1D1F] dark:text-white placeholder-slate-400 dark:placeholder-zinc-600 focus:outline-none resize-none font-sans leading-relaxed border-none p-0"
            />
          </div>

          {/* Bottom Video Upload Placeholder & Submit Button */}
          <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-zinc-800">
            {/* Founder Diaries Video Upload Indicator */}
            <button
              type="button"
              onClick={() => setVideoAttached(!videoAttached)}
              className={`w-full p-4 rounded-2xl border text-xs transition-all flex items-center justify-between cursor-pointer ${
                videoAttached
                  ? 'bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 border-[#0071E3]/40 dark:border-[#00D4FF]/40 text-[#0071E3] dark:text-[#00D4FF]'
                  : 'bg-[#F5F5F7] dark:bg-zinc-900/60 border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Video size={16} className={videoAttached ? 'text-[#0071E3] dark:text-[#00D4FF]' : 'text-slate-400 dark:text-zinc-500'} />
                <span>{videoAttached ? 'Founder Diary Video Attached (0:45)' : 'Attach Short Video ("Founder Diaries")'}</span>
              </div>
              <span className="text-[10px] opacity-60">MP4 / MOV</span>
            </button>

            {/* Submit Action Button */}
            <button
              type="submit"
              disabled={isSubmitting || !logText.trim()}
              className="w-full py-4 rounded-2xl font-mono text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>{isSubmitting ? 'Publishing Log...' : 'Publish Raw Log'}</span>
              <Send size={15} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
