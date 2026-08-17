'use client';

import React from 'react';
import Link from 'next/link';
import { Builder, TimelineEntry, Startup } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { StartupLensScore } from '@/components/ui/StartupLensScore';
import { ArrowUpRight, ArrowLeft, MapPin, Building2, Globe, ExternalLink } from 'lucide-react';

interface BuilderJourneyViewProps {
  builder: Builder;
  timeline: TimelineEntry[];
  startup?: Startup | null;
}

export const BuilderJourneyView: React.FC<BuilderJourneyViewProps> = ({ builder, timeline, startup }) => {
  const startupSlug = builder.currentStartupSlug || startup?.slug || (builder.currentStartupName ? builder.currentStartupName.toLowerCase().replace(/[^a-z0-9]/g, '') : 'freightpulse');

  return (
    <div className="space-y-12 font-mono transition-colors">
      
      {/* 1. Rich Builder Profile Header */}
      <header className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-md space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-48 bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 blur-3xl pointer-events-none rounded-full" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <Avatar src={builder.avatar} alt={builder.name} size="xl" isVerified={builder.isVerified} />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight">
                  {builder.name}
                </h1>
                <Badge variant="stage" size="md">
                  {builder.stage}
                </Badge>
                <StartupLensScore score={builder.lensScore} size="md" />
              </div>

              <p className="text-sm font-semibold text-slate-700 dark:text-zinc-300 font-mono">{builder.headline}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-zinc-400 pt-1">
                <div className="flex items-center gap-1">
                  <MapPin size={14} className="text-[#0071E3] dark:text-[#00D4FF]" />
                  <span>{builder.location.city}, {builder.location.country}</span>
                </div>
                {builder.currentStartupName && (
                  <Link href={`/startups/${startupSlug}`} className="flex items-center gap-1 font-bold text-[#0071E3] dark:text-[#00D4FF] hover:underline">
                    <Building2 size={14} />
                    <span>Building {builder.currentStartupName} ({builder.currentStartupRole})</span>
                    <ArrowUpRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bio & Skills */}
        <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800 relative z-10">
          <p className="text-sm sm:text-base text-slate-700 dark:text-zinc-300 leading-relaxed font-sans font-light max-w-3xl">
            {builder.bio}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1 font-mono">
            <div className="flex flex-wrap gap-1.5">
              {builder.skills.map((skill) => (
                <Badge key={skill} size="sm" variant="neutral">
                  {skill}
                </Badge>
              ))}
            </div>

            {builder.socials?.website && (
              <a
                href={builder.socials.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#0071E3] dark:text-[#00D4FF] font-bold hover:underline"
              >
                <Globe size={14} />
                <span>Portfolio Vector</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* 2. Timeline Progress Vector */}
      <section className="space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-4">
          <span className="text-sm font-bold text-[#1D1D1F] dark:text-white uppercase tracking-widest">Builder Journey Timeline</span>
          <span className="text-xs text-slate-500 dark:text-zinc-400">{timeline.length} Milestones</span>
        </div>

        <div className="relative pl-6 sm:pl-10 space-y-12">
          <div className="absolute left-[3px] sm:left-[7px] top-3 bottom-3 w-[1px] bg-slate-200 dark:bg-zinc-800 pointer-events-none" />

          {timeline.map((node) => (
            <div key={node.id} className="relative group space-y-2">
              <div className="absolute -left-[27px] sm:-left-[43px] top-2.5 w-3 h-3 rounded-full bg-[#0071E3] dark:bg-[#00D4FF] border-2 border-white dark:border-black z-10" />

              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-zinc-400">
                <span className="text-[#0071E3] dark:text-[#00D4FF] font-bold uppercase">{node.date || 'Jan 2025'}</span>
                <span>•</span>
                <span className="px-2.5 py-0.5 rounded bg-[#F5F5F7] dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 text-[10px] uppercase font-bold">
                  {node.category || 'Milestone'}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors">
                {node.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 font-sans leading-relaxed max-w-3xl">
                {node.description || node.content}
              </p>

              {node.metrics && node.metrics.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-2 text-xs">
                  {node.metrics.map((m, idx) => (
                    <div key={idx} className="px-3 py-1.5 rounded-xl bg-[#F5F5F7] dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300">
                      <span className="text-slate-400 dark:text-zinc-500 text-[10px] uppercase mr-2">{m.label}:</span>
                      <span className="text-[#0071E3] dark:text-[#00D4FF] font-bold">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
