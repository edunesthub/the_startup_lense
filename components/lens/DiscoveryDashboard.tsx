'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Builder, ArticleStory, FounderDrop } from '@/types';
import { RawLogDrawer } from '@/components/lens/RawLogDrawer';
import { ArrowUpRight, Flame, Rocket, Brain, Plus } from 'lucide-react';

interface DiscoveryDashboardProps {
  builders: Builder[];
  stories: ArticleStory[];
  drops: FounderDrop[];
}

export const DiscoveryDashboard: React.FC<DiscoveryDashboardProps> = ({ builders, stories, drops }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-[#1D1D1F] dark:text-white transition-colors relative">
      {/* Main Stream Area - Standard max-w-7xl Layout */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-10 sm:py-16 space-y-20">
        
        {/* Top Minimal Editorial Header */}
        <header className="space-y-4 pt-2 border-b border-[#F5F5F7] dark:border-zinc-900 pb-10">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-widest text-[#0071E3] dark:text-[#00D4FF] uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] dark:bg-[#00D4FF] animate-ping" />
              Real-time Ecosystem Vector
            </span>
            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400 hover:text-[#0071E3] dark:hover:text-white transition-colors cursor-pointer"
            >
              <Plus size={14} />
              <span>Log Progress</span>
            </button>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-mono text-[#1D1D1F] dark:text-white leading-tight">
            Underrated Builders<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-500 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl">
            Surfacing high-consistency African founders before outcome PR noise. Ranked by update velocity and signal depth.
          </p>
        </header>

        {/* Stream Item 1: Large Typography Block + Desaturated Portrait */}
        {builders.slice(0, 4).map((builder) => (
          <article key={builder.id} className="space-y-6 group border-b border-[#F5F5F7] dark:border-zinc-900 pb-16">
            {/* Header Identity Row with Naked Lens Score */}
            <div className="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-zinc-500">
              <div className="flex items-center gap-3">
                <span className="text-[#1D1D1F] dark:text-white font-bold">{builder.location.city} // {builder.location.country}</span>
                <span>•</span>
                <span>{builder.stage}</span>
              </div>
              {/* Naked Typography Lens Score Element */}
              <div className="font-mono text-sm font-extrabold text-[#0071E3] dark:text-[#00D4FF] tracking-wider">
                SL_{builder.lensScore}
              </div>
            </div>

            {/* Main Founder Portrait Image & Typography */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
              {/* Premium Desaturated Portrait Photo */}
              <div className="sm:col-span-5 relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#F5F5F7] dark:bg-zinc-900">
                <Image
                  src={builder.avatar}
                  alt={builder.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>

              {/* Typography Content */}
              <div className="sm:col-span-7 space-y-3">
                <Link href={`/builders/${builder.username}`}>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors leading-tight">
                    {builder.name}
                  </h2>
                </Link>

                <p className="text-xs sm:text-sm font-mono text-slate-700 dark:text-zinc-300 font-semibold">
                  {builder.headline}
                </p>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-sans line-clamp-3">
                  {builder.bio}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/builders/${builder.username}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors"
                  >
                    <span>Inspect Builder Timeline</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Custom Natural Micro-Interaction Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-6 font-mono text-xs text-slate-500 dark:text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span>🔥</span>
                <span className="text-[#1D1D1F] dark:text-white font-bold">{builder.velocityScore || 94}</span>
                <span className="text-[10px] text-slate-400 dark:text-zinc-600">Momentum Vector</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span>🚀</span>
                <span className="text-[#1D1D1F] dark:text-white font-bold">{builder.currentStartupName || 'MVP'}</span>
                <span className="text-[10px] text-slate-400 dark:text-zinc-600">Launch State</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span>🧠</span>
                <span className="text-[#1D1D1F] dark:text-white font-bold">{builder.endorsementsCount}</span>
                <span className="text-[10px] text-slate-400 dark:text-zinc-600">Peer Insights</span>
              </span>
            </div>
          </article>
        ))}

        {/* Stream Item 2: Large Raw Founder Drop Quote Stream */}
        <section className="space-y-10 pt-4">
          <div className="space-y-2 border-b border-[#F5F5F7] dark:border-zinc-900 pb-6">
            <span className="font-mono text-xs text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-widest">
              Build In Public Logs
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-[#1D1D1F] dark:text-white tracking-tight">
              Raw Unfiltered Drops<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
            </h2>
          </div>

          <div className="space-y-12">
            {drops.map((drop) => (
              <div key={drop.id} className="space-y-3 border-b border-[#F5F5F7] dark:border-zinc-900/60 pb-10">
                <div className="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-zinc-500">
                  <Link href={`/builders/${drop.builderUsername}`} className="text-[#1D1D1F] dark:text-white font-bold hover:text-[#0071E3] dark:hover:text-[#00D4FF]">
                    {drop.builderName} // {drop.builderRole}
                  </Link>
                  <span>{drop.date}</span>
                </div>

                <p className="text-base sm:text-xl font-sans font-light text-slate-800 dark:text-zinc-200 leading-relaxed italic">
                  "{drop.content}"
                </p>

                <div className="flex items-center gap-6 font-mono text-xs text-slate-500 dark:text-zinc-500 pt-1">
                  <span className="flex items-center gap-1 text-slate-700 dark:text-zinc-400">
                    <span>🔥</span>
                    <span className="text-[#1D1D1F] dark:text-white font-bold">{drop.reactionsCount}</span>
                  </span>
                  <span className="text-slate-400 dark:text-zinc-600">Category: {drop.category}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Build In Public Drawer */}
      <RawLogDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
};
