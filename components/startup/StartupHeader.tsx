'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Startup } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StartupLensScore } from '@/components/ui/StartupLensScore';
import { ShareModal } from '@/components/engagement/ShareModal';
import { MapPin, Globe, ExternalLink, ThumbsUp, Bookmark, Share2, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface StartupHeaderProps {
  startup: Startup;
}

export const StartupHeader: React.FC<StartupHeaderProps> = ({ startup }) => {
  const [upvotes, setUpvotes] = useState(startup.upvotesCount);
  const [upvoted, setUpvoted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const handleUpvote = async () => {
    const nextState = !upvoted;
    setUpvoted(nextState);
    setUpvotes((prev) => (nextState ? prev + 1 : prev - 1));

    try {
      await fetch('/api/actions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionType: 'upvote_startup', targetId: startup.slug }),
      });
    } catch (e) {
      console.error('Failed to persist upvote action', e);
    }
  };

  const handleSave = async () => {
    const nextState = !saved;
    setSaved(nextState);

    try {
      await fetch('/api/actions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionType: 'save_startup', targetId: startup.slug }),
      });
    } catch (e) {
      console.error('Failed to persist save action', e);
    }
  };

  return (
    <div className="relative rounded-3xl p-6 sm:p-10 bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 shadow-xl space-y-6 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-0 right-0 w-96 h-48 bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 blur-3xl -z-0 pointer-events-none rounded-full" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-zinc-800 bg-[#F5F5F7] dark:bg-zinc-800 shrink-0 shadow-md">
            <Image src={startup.logo} alt={startup.name} fill className="object-cover" />
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] dark:text-white font-mono tracking-tight">
                {startup.name}
              </h1>
              <Badge variant="stage" size="md">
                {startup.stage}
              </Badge>
              <StartupLensScore score={startup.lensScore} size="md" />
            </div>

            <p className="text-sm font-semibold text-slate-700 dark:text-zinc-300 font-mono">{startup.tagline}</p>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-zinc-400 pt-1">
              <div className="flex items-center gap-1">
                <MapPin size={14} className="text-[#0071E3] dark:text-[#00D4FF]" />
                <span>{startup.location.city}, {startup.location.country}</span>
              </div>
              {startup.website && (
                <a
                  href={startup.website}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-[#0071E3] dark:text-[#00D4FF] font-semibold hover:underline"
                >
                  <Globe size={13} />
                  <span>{startup.website.replace('https://', '')}</span>
                  <ExternalLink size={11} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto font-mono">
          <Button
            variant={upvoted ? 'sea' : 'outline'}
            size="md"
            onClick={handleUpvote}
            leftIcon={<ThumbsUp size={16} />}
          >
            {upvoted ? 'Upvoted' : 'Upvote Startup'} ({upvotes})
          </Button>

          <Button
            variant={saved ? 'secondary' : 'outline'}
            size="md"
            onClick={handleSave}
            leftIcon={<Bookmark size={16} className={saved ? 'text-[#0071E3] dark:text-[#00D4FF] fill-[#0071E3] dark:fill-[#00D4FF]' : ''} />}
          >
            {saved ? 'Saved' : 'Save'}
          </Button>

          <Button variant="ghost" size="md" onClick={() => setShareOpen(true)}>
            <Share2 size={18} />
          </Button>
        </div>
      </div>

      {/* Description & Overview Grid */}
      <div className="relative z-10 space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800">
        <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed max-w-4xl font-sans">
          {startup.description}
        </p>

        {/* AI Insight Summary Banner */}
        {startup.aiFeedbackSummary && (
          <div className="p-4 bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 border border-[#0071E3]/30 dark:border-[#00D4FF]/30 rounded-2xl flex items-start gap-3">
            <Sparkles size={18} className="text-[#0071E3] dark:text-[#00D4FF] shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-xs font-sans">
              <span className="font-mono font-bold text-[#0071E3] dark:text-[#00D4FF] uppercase">AI Ecosystem Feedback:</span>
              <p className="text-slate-800 dark:text-zinc-200">{startup.aiFeedbackSummary}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 bg-[#F5F5F7] dark:bg-zinc-900/90 rounded-2xl border border-slate-200 dark:border-zinc-800 space-y-1.5">
            <span className="font-mono text-xs font-bold text-rose-500 uppercase flex items-center gap-1.5">
              <AlertTriangle size={14} />
              The Problem
            </span>
            <p className="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed font-sans">{startup.problem}</p>
          </div>
          <div className="p-4 bg-[#F5F5F7] dark:bg-zinc-900/90 rounded-2xl border border-slate-200 dark:border-zinc-800 space-y-1.5">
            <span className="font-mono text-xs font-bold text-emerald-500 uppercase flex items-center gap-1.5">
              <CheckCircle2 size={14} />
              The Solution
            </span>
            <p className="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed font-sans">{startup.solution}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 font-mono">
          <span className="text-xs font-mono text-slate-500 dark:text-zinc-400 font-semibold mr-1">Tech Stack:</span>
          {startup.techStack.map((tech) => (
            <Badge key={tech} variant="sea" size="sm">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title={`${startup.name} on TSL`}
        url={typeof window !== 'undefined' ? window.location.href : `https://tsl.africa/startups/${startup.slug}`}
      />
    </div>
  );
};
