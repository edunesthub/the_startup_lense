'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { builderService } from '@/services/builderService';
import { startupService } from '@/services/startupService';
import { Builder, TimelineEntry, Startup } from '@/types';
import { BuilderJourneyView } from '@/components/lens/BuilderJourneyView';
import { Skeleton } from '@/components/ui/Skeleton';
import { ArrowLeft } from 'lucide-react';

export default function BuilderProfilePage() {
  const params = useParams();
  const username = params?.username as string;

  const [builder, setBuilder] = useState<Builder | null>(null);
  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);
  const [startup, setStartup] = useState<Startup | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      if (!username) return;
      setLoading(true);
      const b = await builderService.getBuilderByUsername(username);
      if (b) {
        setBuilder(b);
        const targetSlug = b.currentStartupSlug || (b.currentStartupName ? b.currentStartupName.toLowerCase().replace(/[^a-z0-9]/g, '') : 'freightpulse');
        const [tData, sData] = await Promise.all([
          builderService.getBuilderTimeline(b.id),
          startupService.getStartupBySlug(targetSlug)
        ]);
        setTimeline(tData);
        setStartup(sData);
      }
      setLoading(false);
    }
    loadProfile();
  }, [username]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-12">
        <Skeleton className="h-40 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
        <Skeleton className="h-96 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
      </div>
    );
  }

  if (!builder) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-20 text-center space-y-4 font-mono">
        <h2 className="text-xl font-bold text-[#1D1D1F] dark:text-white">Builder @{username} Not Found</h2>
        <p className="text-xs text-slate-500">We couldn't locate a profile vector for @{username}.</p>
        <Link href="/builders" className="text-[#0071E3] dark:text-[#00D4FF] underline text-sm inline-block pt-2">
          ← Return to Builders Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-8">
      <Link href="/builders" className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-500 hover:text-[#1D1D1F] dark:hover:text-white transition-colors">
        <ArrowLeft size={14} />
        <span>Back to Builders Directory</span>
      </Link>
      <BuilderJourneyView builder={builder} timeline={timeline} startup={startup} />
    </div>
  );
}
