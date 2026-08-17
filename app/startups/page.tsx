'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { startupService } from '@/services/startupService';
import { Startup } from '@/types';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { StartupLensScore } from '@/components/ui/StartupLensScore';
import { Search, ArrowUpRight, ThumbsUp, MapPin, Building2 } from 'lucide-react';

export default function StartupsDirectoryPage() {
  const [startups, setStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStage, setSelectedStage] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const stages = ['All', 'Idea', 'MVP', 'Launched'];

  useEffect(() => {
    async function fetchStartups() {
      setLoading(true);
      const data = await startupService.getAllStartups({
        stage: selectedStage,
        query: searchQuery
      });
      setStartups(data);
      setLoading(false);
    }
    fetchStartups();
  }, [selectedStage, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-8 sm:py-12 space-y-8 transition-colors font-mono">
      
      {/* Clean Minimal Header */}
      <div className="space-y-2 border-b border-slate-200/80 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-widest">
          <Building2 size={15} />
          <span>Tracked Venture Catalog ({startups.length})</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight">
          Startup Catalog<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-2xl font-sans leading-relaxed">
          Discover early-stage African tech ventures building in public across logistics, fintech, agritech, healthcare, and AI.
        </p>
      </div>

      {/* Search & Stage Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            type="text"
            placeholder="Search startup catalog by name, problem, industry, or tech stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 focus:border-[#0071E3] dark:focus:border-[#00D4FF] rounded-2xl text-xs text-[#1D1D1F] dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {stages.map((stage) => (
            <button
              key={stage}
              onClick={() => setSelectedStage(stage)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                selectedStage === stage
                  ? 'bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black shadow-xs'
                  : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3] dark:hover:border-[#00D4FF]'
              }`}
            >
              {stage === 'All' ? 'All Venture Stages' : `${stage} Stage`}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Venture Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-60 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
          <Skeleton className="h-60 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
          <Skeleton className="h-60 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
        </div>
      ) : startups.length === 0 ? (
        <div className="text-center py-16 p-8 bg-[#F5F5F7] dark:bg-zinc-900/60 rounded-3xl border border-dashed border-slate-200 dark:border-zinc-800 space-y-2">
          <Building2 size={32} className="mx-auto text-slate-400 dark:text-zinc-500 mb-2" />
          <h3 className="text-sm font-bold text-[#1D1D1F] dark:text-white">No Startups Found</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-sans">Try modifying your search keywords or stage filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {startups.map((s) => (
            <div
              key={s.id}
              className="group p-6 rounded-3xl bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3]/50 dark:hover:border-[#00D4FF]/50 transition-all shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F5F5F7] dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700">
                    <Image src={s.logo} alt={s.name} fill className="object-cover" />
                  </div>
                  <StartupLensScore score={s.lensScore} size="sm" />
                </div>

                <div>
                  <Link href={`/startups/${s.slug}`} className="group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors">
                    <h3 className="font-extrabold text-lg text-[#1D1D1F] dark:text-white flex items-center justify-between">
                      <span>{s.name}</span>
                      <ArrowUpRight size={16} className="text-[#0071E3] dark:text-[#00D4FF]" />
                    </h3>
                  </Link>
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">{s.location.city}, {s.location.country}</div>
                </div>

                <p className="text-xs font-bold text-slate-800 dark:text-zinc-200">{s.tagline}</p>
                <p className="text-xs text-slate-600 dark:text-zinc-400 font-sans leading-relaxed line-clamp-3">{s.description}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-zinc-800/80">
                <div className="flex flex-wrap gap-1">
                  {s.industry.slice(0, 2).map((ind) => (
                    <Badge key={ind} variant="sea" size="sm">
                      {ind}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] flex items-center gap-1">
                    <ThumbsUp size={12} />
                    <span>{s.upvotesCount} upvotes</span>
                  </span>

                  <Badge variant="stage" size="sm">
                    {s.stage}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
