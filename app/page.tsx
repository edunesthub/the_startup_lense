'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { builderService } from '@/services/builderService';
import { feedService } from '@/services/feedService';
import { Builder, ArticleStory, FounderDrop, EcosystemReport } from '@/types';
import { DiscoveryDashboard } from '@/components/lens/DiscoveryDashboard';
import { Skeleton } from '@/components/ui/Skeleton';
import { BarChart3, ArrowUpRight, Sparkles, CheckCircle2, Search, Compass, Users, Building2, MapPin, TrendingUp, ShieldCheck, Activity, Flame, Terminal, Radio, Cpu, Layers } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { StartupLensScore } from '@/components/ui/StartupLensScore';

export default function HomePage() {
  const [builders, setBuilders] = useState<Builder[]>([]);
  const [stories, setStories] = useState<ArticleStory[]>([]);
  const [drops, setDrops] = useState<FounderDrop[]>([]);
  const [reports, setReports] = useState<EcosystemReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [bData, stData, dData, rData] = await Promise.all([
        builderService.getUnderratedBuilders(),
        feedService.getFeaturedStories(),
        feedService.getFounderDrops(),
        feedService.getEcosystemReports()
      ]);
      setBuilders(bData);
      setStories(stData);
      setDrops(dData);
      setReports(rData);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black p-8 sm:p-16 max-w-7xl mx-auto space-y-12">
        <Skeleton className="h-44 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
        <Skeleton className="h-80 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
        <Skeleton className="h-64 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
      </div>
    );
  }

  const featuredReport = reports.find((r) => r.featured) || reports[0];

  return (
    <div className="space-y-16">
      
      {/* 1. HIGHLY VISUAL GRAPHICAL DEALROOM HERO SECTION */}
      <section className="border-b border-slate-200/80 dark:border-zinc-900 bg-white dark:bg-black pt-6 sm:pt-12 pb-16 transition-colors overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full space-y-12">
          
          {/* Punchy Visual Hero Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column (6 Cols) — Punchy Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-mono font-bold text-[#0071E3] dark:text-[#00D4FF]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>REAL-TIME TELEMETRY ENGINE</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-mono text-[#1D1D1F] dark:text-white leading-[1.08]">
                Map early-stage African tech before outcome PR noise<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-600 dark:text-zinc-300 font-sans leading-relaxed font-light">
                Empirical data stream tracking 1,420+ verified builders and 310 startups across Lagos, Nairobi, Accra, Kigali, and Cairo.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2 font-mono">
                <Link
                  href="/builders"
                  className="px-7 py-3.5 rounded-full text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <span>Explore Builders</span>
                  <ArrowUpRight size={16} />
                </Link>

                <Link
                  href="/startups"
                  className="px-6 py-3.5 rounded-full text-xs font-bold bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[#1D1D1F] dark:text-white hover:border-[#0071E3] dark:hover:border-[#00D4FF] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Building2 size={15} className="text-[#0071E3] dark:text-[#00D4FF]" />
                  <span>Startup Catalog</span>
                </Link>
              </div>
            </div>

            {/* Right Column (6 Cols) — Highly Visual Interactive Live Telemetry Terminal & Dashboard Mockup */}
            <div className="lg:col-span-6 relative">
              <div className="absolute -top-12 -right-12 w-80 h-80 bg-[#0071E3]/15 dark:bg-[#00D4FF]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative rounded-3xl p-6 bg-white dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-[#1D1D1F] dark:text-white shadow-xl dark:shadow-2xl space-y-4 font-mono transition-colors">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Radio size={14} className="text-[#0071E3] dark:text-[#00D4FF] animate-pulse" />
                    <span className="font-bold text-[#1D1D1F] dark:text-white">TSL RADAR TERMINAL</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
                    LIVE FEED
                  </span>
                </div>

                {/* Visual Telemetry Metric Tiles Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200/80 dark:border-zinc-800/80 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-zinc-400">
                      <span>LENS SCORE</span>
                      <TrendingUp size={12} className="text-[#0071E3] dark:text-[#00D4FF]" />
                    </div>
                    <div className="text-xl font-extrabold text-[#1D1D1F] dark:text-white">98.4 // TOP 1%</div>
                    <div className="text-[10px] text-[#0071E3] dark:text-[#00D4FF] font-bold">+42% Update Velocity</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200/80 dark:border-zinc-800/80 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-zinc-400">
                      <span>CAPITAL SIGNAL</span>
                      <Activity size={12} className="text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="text-xl font-extrabold text-[#1D1D1F] dark:text-white">$1.24B</div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">82 Regional Hubs</div>
                  </div>
                </div>

                {/* Featured Builder Stream Tile */}
                <div className="p-4 rounded-2xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200/80 dark:border-zinc-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400" alt="Kofi Ansah" size="md" isVerified />
                      <div>
                        <div className="font-bold text-sm text-[#1D1D1F] dark:text-white">Kofi Ansah 🇬🇭</div>
                        <div className="text-[11px] text-slate-500 dark:text-zinc-400">Founder @ FreightPulse</div>
                      </div>
                    </div>
                    <StartupLensScore score={94} size="sm" />
                  </div>

                  <div className="p-3 rounded-xl bg-white dark:bg-black/80 border border-slate-200 dark:border-zinc-800 text-xs font-sans text-slate-700 dark:text-zinc-300 leading-relaxed shadow-xs dark:shadow-none">
                    <span className="font-mono text-[#0071E3] dark:text-[#00D4FF] font-bold text-[10px] uppercase block mb-1">
                      Raw Progress Log // Tema Port Pilot
                    </span>
                    "Slashed truck vessel loading wait times from 14 hours to 42 minutes across pilot fleet."
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Ecosystem Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-8 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 font-mono shadow-xs">
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-white">1,420+</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Verified Builders</div>
              <div className="text-[10px] text-[#0071E3] dark:text-[#00D4FF] font-bold mt-0.5">+42% QoQ Growth</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0071E3] dark:text-[#00D4FF]">310</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Tracked Startups</div>
              <div className="text-[10px] text-emerald-500 font-bold mt-0.5">Pre-Seed to Series A</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-white">$1.24B</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Signal Capital Flow</div>
              <div className="text-[10px] text-[#0071E3] dark:text-[#00D4FF] font-bold mt-0.5">82 Regional Hubs</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-500">94.8%</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Update Consistency</div>
              <div className="text-[10px] text-slate-400 dark:text-zinc-500 font-bold mt-0.5">Verified Progress Logs</div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. DISCOVERY DASHBOARD SECTION */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-6">
        <DiscoveryDashboard builders={builders} stories={stories} drops={drops} />
      </section>

      {/* 3. FEATURED ECOSYSTEM REPORT SHOWCASE BANNER */}
      {featuredReport && (
        <section className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xs font-mono">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-widest">
                <BarChart3 size={15} />
                <span>Featured Ecosystem Intelligence Report</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight">
                {featuredReport.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 font-sans leading-relaxed">
                {featuredReport.summary}
              </p>
            </div>

            <Link
              href={`/reports/${featuredReport.slug}`}
              className="px-8 py-4 rounded-full text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all flex items-center gap-2 shadow-xs shrink-0 cursor-pointer"
            >
              <span>Download Intelligence Briefing</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      )}

    </div>
  );
}
