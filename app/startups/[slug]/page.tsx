'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { startupService } from '@/services/startupService';
import { builderService } from '@/services/builderService';
import { Startup, Builder } from '@/types';
import { StartupHeader } from '@/components/startup/StartupHeader';
import { StartupUpdate } from '@/components/startup/StartupUpdate';
import { BuilderCard } from '@/components/builder/BuilderCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { Rocket, Users, ArrowLeft } from 'lucide-react';

export default function StartupDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [startup, setStartup] = useState<Startup | null>(null);
  const [founders, setFounders] = useState<Builder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStartup() {
      if (!slug) return;
      setLoading(true);
      const s = await startupService.getStartupBySlug(slug);
      if (s) {
        setStartup(s);
        // Load founder builder profiles
        const allBuilders = await builderService.getAllBuilders();
        const fList = allBuilders.filter((b) => s.founderIds.includes(b.id));
        setFounders(fList);
      }
      setLoading(false);
    }
    loadStartup();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-6">
        <Skeleton className="h-96 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900" />
        <Skeleton className="h-64 rounded-2xl bg-[#F5F5F7] dark:bg-zinc-900" />
      </div>
    );
  }

  if (!startup) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-20 text-center space-y-4">
        <h2 className="text-xl font-bold font-mono text-[#1D1D1F] dark:text-white">Startup Not Found</h2>
        <p className="text-xs text-slate-500 font-mono">We couldn't locate a company page for /{slug}.</p>
        <Link href="/startups" className="text-[#0071E3] dark:text-[#00D4FF] underline font-mono text-sm inline-block pt-2">
          ← Return to Startups Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-12">
      {/* Top Back Link */}
      <Link href="/startups" className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-500 hover:text-[#1D1D1F] dark:hover:text-white transition-colors">
        <ArrowLeft size={14} />
        <span>Back to Tracked Ventures</span>
      </Link>

      {/* Header Banner */}
      <StartupHeader startup={startup} />

      {/* Grid Layout: Founders & Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Col: Changelog / Updates */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between font-mono">
            <h2 className="text-xl font-bold text-[#1D1D1F] dark:text-white flex items-center gap-2">
              <Rocket size={20} className="text-[#0071E3] dark:text-[#00D4FF]" />
              <span>Startup Progress & Changelog</span>
            </h2>
            <span className="text-xs text-slate-500">{startup.updates?.length || 0} updates posted</span>
          </div>

          {!startup.updates || startup.updates.length === 0 ? (
            <div className="text-center py-12 p-6 bg-[#F5F5F7] dark:bg-zinc-900/60 rounded-2xl text-xs text-slate-500 dark:text-zinc-400 font-mono">
              No recent updates posted yet for this startup.
            </div>
          ) : (
            <div className="space-y-6">
              {startup.updates.map((update) => (
                <StartupUpdate key={update.id} update={update} />
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Col: Founder Profile Cards */}
        <div className="lg:col-span-4 space-y-6 font-mono">
          <h2 className="text-lg font-bold text-[#1D1D1F] dark:text-white flex items-center gap-2">
            <Users size={18} className="text-[#0071E3] dark:text-[#00D4FF]" />
            <span>Founders & Builders</span>
          </h2>

          <div className="space-y-4">
            {founders.map((founder) => (
              <BuilderCard key={founder.id} builder={founder} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
