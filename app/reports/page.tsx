'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { feedService } from '@/services/feedService';
import { EcosystemReport } from '@/types';
import { Skeleton } from '@/components/ui/Skeleton';
import { BarChart3, Download, ArrowUpRight, TrendingUp, Sparkles, FileText, CheckCircle2 } from 'lucide-react';

export default function ReportsPage() {
  const [reports, setReports] = useState<EcosystemReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'State of Tech', 'Fintech & USSD', 'Logistics', 'AI & Deep Tech', 'Climate Tech'];

  useEffect(() => {
    async function fetchReports() {
      setLoading(true);
      const data = await feedService.getEcosystemReports(activeCategory);
      setReports(data);
      setLoading(false);
    }
    fetchReports();
  }, [activeCategory]);

  const featuredReport = reports.find((r) => r.featured) || reports[0];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 py-12 space-y-16">
      {/* Header */}
      <div className="space-y-6 border-b border-[#F5F5F7] dark:border-zinc-900 pb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-mono font-semibold text-[#0071E3] dark:text-[#00D4FF]">
          <BarChart3 size={14} />
          <span>Ecosystem Intelligence & Research Hub</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold font-mono text-[#1D1D1F] dark:text-white tracking-tight">
          Ecosystem Reports<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-500 dark:text-zinc-400 max-w-3xl font-sans leading-relaxed">
          Empirical market intelligence, builder density research, and quarterly capital flow analytics across African tech hubs. Inspired by Dealroom research data.
        </p>

        {/* Intelligence Live Counter Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 font-mono border-t border-[#F5F5F7] dark:border-zinc-900">
          <div>
            <div className="text-2xl font-extrabold text-[#1D1D1F] dark:text-white">48</div>
            <div className="text-xs text-slate-400 dark:text-zinc-500">Quarterly Reports</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-[#0071E3] dark:text-[#00D4FF]">14</div>
            <div className="text-xs text-slate-400 dark:text-zinc-500">Tech Sectors</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-[#1D1D1F] dark:text-white">1,420+</div>
            <div className="text-xs text-slate-400 dark:text-zinc-500">Builder Data Signals</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-emerald-500">82</div>
            <div className="text-xs text-slate-400 dark:text-zinc-500">Regional Tech Hubs</div>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 font-mono border-b border-[#F5F5F7] dark:border-zinc-900 pb-4">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer whitespace-nowrap ${
              activeCategory === c
                ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black font-bold shadow-xs'
                : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Featured Quarterly Report Hero Box */}
      {loading ? (
        <Skeleton className="h-96 bg-[#F5F5F7] dark:bg-zinc-900" />
      ) : (
        featuredReport && (
          <section className="p-8 sm:p-12 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 space-y-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-slate-200 dark:border-zinc-800 pb-6">
              <div className="space-y-1 font-mono">
                <span className="px-3 py-1 rounded-full bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 text-[#0071E3] dark:text-[#00D4FF] text-xs font-bold">
                  Featured Report // {featuredReport.quarter}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight pt-2">
                  {featuredReport.title}
                </h2>
              </div>
              <Link
                href={`/reports/${featuredReport.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-mono text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all shrink-0"
              >
                <span>Read Full Intelligence Report</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden bg-black">
                <Image
                  src={featuredReport.coverImage}
                  alt={featuredReport.title}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>

              <div className="lg:col-span-6 space-y-6">
                <p className="text-sm text-slate-600 dark:text-zinc-300 font-sans leading-relaxed">
                  {featuredReport.summary}
                </p>

                {/* Key Takeaways */}
                <div className="space-y-3 font-mono">
                  <span className="text-xs font-bold uppercase text-[#0071E3] dark:text-[#00D4FF] tracking-wider">
                    Executive Key Takeaways:
                  </span>
                  <ul className="space-y-2 text-xs text-slate-700 dark:text-zinc-300">
                    {featuredReport.keyTakeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-[#0071E3] dark:text-[#00D4FF] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-zinc-800 font-mono text-xs">
                  {featuredReport.dataPoints.slice(0, 2).map((dp, idx) => (
                    <div key={idx}>
                      <span className="text-slate-400 dark:text-zinc-500 block text-[10px] uppercase">{dp.label}</span>
                      <span className="font-extrabold text-[#1D1D1F] dark:text-white text-base">{dp.value}</span>
                      <span className="text-[#0071E3] dark:text-[#00D4FF] font-bold block text-[10px]">{dp.growth}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )
      )}

      {/* Reports Grid */}
      <section className="space-y-8">
        <div className="flex items-center justify-between font-mono">
          <h3 className="text-2xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight">
            All Ecosystem Research<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
          </h3>
          <span className="text-xs text-slate-500 dark:text-zinc-500">{reports.length} Reports Available</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reports.map((report) => (
            <div key={report.id} className="group space-y-4 p-6 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3]/50 dark:hover:border-[#00D4FF]/50 transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black">
                  <Image
                    src={report.coverImage}
                    alt={report.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>

                <div className="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-zinc-500">
                  <span className="text-[#0071E3] dark:text-[#00D4FF] font-bold">{report.quarter}</span>
                  <span>{report.readTime} read</span>
                </div>

                <Link href={`/reports/${report.slug}`}>
                  <h4 className="font-extrabold font-mono text-lg text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors leading-snug">
                    {report.title}
                  </h4>
                </Link>

                <p className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                  {report.subtitle}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between font-mono text-xs">
                <span className="text-slate-400 dark:text-zinc-500">{report.downloadsCount.toLocaleString()} reads</span>
                <Link href={`/reports/${report.slug}`} className="text-[#0071E3] dark:text-[#00D4FF] font-bold hover:underline">
                  Read Report →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
