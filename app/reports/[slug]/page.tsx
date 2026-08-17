'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { feedService } from '@/services/feedService';
import { EcosystemReport } from '@/types';
import { Skeleton } from '@/components/ui/Skeleton';
import { ArrowLeft, Download, CheckCircle2, Share2, BarChart3 } from 'lucide-react';

export default function ReportDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [report, setReport] = useState<EcosystemReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    async function fetchReport() {
      if (!slug) return;
      setLoading(true);
      const data = await feedService.getReportBySlug(slug);
      setReport(data);
      setLoading(false);
    }
    fetchReport();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-8">
        <Skeleton className="h-40 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
        <Skeleton className="h-96 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-20 text-center space-y-4 font-mono">
        <h1 className="text-2xl font-bold text-[#1D1D1F] dark:text-white">Report Not Found</h1>
        <Link href="/reports" className="text-[#0071E3] dark:text-[#00D4FF] underline text-sm">
          ← Return to Ecosystem Reports Hub
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-16 transition-colors">
      {/* Top Back Link */}
      <Link href="/reports" className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-500 hover:text-[#1D1D1F] dark:hover:text-white transition-colors">
        <ArrowLeft size={14} />
        <span>Back to All Reports</span>
      </Link>

      {/* Header */}
      <header className="space-y-6 border-b border-[#F5F5F7] dark:border-zinc-900 pb-12 font-mono max-w-4xl">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-500">
          <span className="text-[#0071E3] dark:text-[#00D4FF] font-bold">{report.quarter} // {report.category}</span>
          <span>{report.publishedAt} • {report.readTime} Read</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight leading-tight">
          {report.title}
        </h1>

        <p className="text-base sm:text-xl text-slate-600 dark:text-zinc-300 font-sans font-light leading-relaxed">
          {report.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <div className="text-xs text-slate-400 dark:text-zinc-500">
            TSL Ecosystem Intelligence Unit • {report.downloadsCount.toLocaleString()} Total Reads
          </div>

          <button
            onClick={() => setDownloaded(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all cursor-pointer"
          >
            <Download size={15} />
            <span>{downloaded ? 'PDF Intelligence Report Saved' : 'Download Full PDF Report'}</span>
          </button>
        </div>
      </header>

      {/* Cover Visual */}
      <div className="relative aspect-[16/9] max-w-5xl rounded-3xl overflow-hidden bg-black border border-slate-200 dark:border-zinc-800">
        <Image src={report.coverImage} alt={report.title} fill className="object-cover" />
      </div>

      {/* Key Findings Box */}
      <section className="p-8 max-w-4xl rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 space-y-6">
        <h2 className="text-xs font-mono font-bold uppercase text-[#0071E3] dark:text-[#00D4FF] tracking-wider">
          Executive Findings & Data Signals:
        </h2>
        <ul className="space-y-3 text-sm text-slate-700 dark:text-zinc-300 font-sans">
          {report.keyTakeaways.map((point, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-[#0071E3] dark:text-[#00D4FF] shrink-0 mt-0.5" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Data Points Grid */}
      <section className="space-y-4 font-mono max-w-4xl">
        <h3 className="text-xs font-bold uppercase text-[#0071E3] dark:text-[#00D4FF] tracking-wider">
          Ecosystem Benchmarks:
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {report.dataPoints.map((dp, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#F5F5F7] dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800">
              <div className="text-[10px] text-slate-400 dark:text-zinc-500 uppercase">{dp.label}</div>
              <div className="text-xl font-extrabold text-[#1D1D1F] dark:text-white mt-1">{dp.value}</div>
              <div className="text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] mt-0.5">{dp.growth}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Report Body */}
      <article className="max-w-4xl space-y-6 text-base text-slate-700 dark:text-zinc-300 font-sans leading-relaxed border-t border-[#F5F5F7] dark:border-zinc-900 pt-8">
        <p>{report.summary}</p>
        <p>
          African startup ecosystems are undergoing a structural shift toward high update velocity, capital discipline, and regional hub expansion. Builders who maintain consistent public progress logs demonstrate 3.4x higher investor conversion than unverified stealth operations.
        </p>
      </article>
    </div>
  );
}
