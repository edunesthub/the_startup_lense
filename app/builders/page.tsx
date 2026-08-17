'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { builderService } from '@/services/builderService';
import { Builder } from '@/types';
import { Skeleton } from '@/components/ui/Skeleton';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { StartupLensScore } from '@/components/ui/StartupLensScore';
import { Search, ArrowUpRight, MapPin, Building2, Users } from 'lucide-react';

export default function BuildersDirectoryPage() {
  const [builders, setBuilders] = useState<Builder[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const countries = [
    { label: 'All Africa', value: 'All', flag: '🌍' },
    { label: 'Ghana', value: 'Ghana', flag: '🇬🇭' },
    { label: 'Nigeria', value: 'Nigeria', flag: '🇳🇬' },
    { label: 'Kenya', value: 'Kenya', flag: '🇰🇪' },
    { label: 'S. Africa', value: 'South Africa', flag: '🇿🇦' },
    { label: 'Rwanda', value: 'Rwanda', flag: '🇷🇼' },
    { label: 'Egypt', value: 'Egypt', flag: '🇪🇬' },
  ];

  useEffect(() => {
    async function fetchBuilders() {
      setLoading(true);
      const data = await builderService.getAllBuilders({
        country: selectedCountry,
        query: searchQuery
      });
      setBuilders(data);
      setLoading(false);
    }
    fetchBuilders();
  }, [selectedCountry, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-8 sm:py-12 space-y-8 transition-colors font-mono">
      
      {/* Clean Minimal Header */}
      <div className="space-y-2 border-b border-slate-200/80 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-widest">
          <Users size={15} />
          <span>Active Builder Directory ({builders.length})</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight">
          African Builders<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-2xl font-sans leading-relaxed">
          Discover early-stage African founders building software, logistics, hardware, and fintech infrastructure in public.
        </p>
      </div>

      {/* Search & Country Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            type="text"
            placeholder="Search builders by name, headline, tech stack, or startup..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 focus:border-[#0071E3] dark:focus:border-[#00D4FF] rounded-2xl text-xs text-[#1D1D1F] dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {countries.map((c) => (
            <button
              key={c.value}
              onClick={() => setSelectedCountry(c.value)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                selectedCountry === c.value
                  ? 'bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black shadow-xs'
                  : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3] dark:hover:border-[#00D4FF]'
              }`}
            >
              <span>{c.flag}</span>
              <span>{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Builder Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-48 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
          <Skeleton className="h-48 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
        </div>
      ) : builders.length === 0 ? (
        <div className="text-center py-16 p-8 bg-[#F5F5F7] dark:bg-zinc-900/60 rounded-3xl border border-dashed border-slate-200 dark:border-zinc-800 space-y-2">
          <Users size={32} className="mx-auto text-slate-400 dark:text-zinc-500 mb-2" />
          <h3 className="text-sm font-bold text-[#1D1D1F] dark:text-white">No Builders Found</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-sans">Try loosening your search query or country filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {builders.map((b) => (
            <div
              key={b.id}
              className="group p-6 rounded-3xl bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3]/50 dark:hover:border-[#00D4FF]/50 transition-all shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar src={b.avatar} alt={b.name} size="md" isVerified={b.isVerified} />
                    <div>
                      <Link href={`/builders/${b.username}`} className="group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors">
                        <h3 className="font-extrabold text-base text-[#1D1D1F] dark:text-white">{b.name}</h3>
                      </Link>
                      <div className="text-[11px] text-slate-500 dark:text-zinc-400 flex items-center gap-1">
                        <MapPin size={11} className="text-[#0071E3] dark:text-[#00D4FF]" />
                        <span>{b.location.city}, {b.location.country}</span>
                      </div>
                    </div>
                  </div>
                  <StartupLensScore score={b.lensScore} size="sm" />
                </div>

                <p className="text-xs font-bold text-slate-800 dark:text-zinc-200">{b.headline}</p>
                <p className="text-xs text-slate-600 dark:text-zinc-400 font-sans leading-relaxed line-clamp-2">{b.bio}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-zinc-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {b.skills.slice(0, 3).map((s) => (
                    <Badge key={s} variant="neutral" size="sm">
                      {s}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  {b.currentStartupName ? (
                    <span className="text-[11px] font-bold text-[#0071E3] dark:text-[#00D4FF] flex items-center gap-1">
                      <Building2 size={12} />
                      <span>{b.currentStartupName}</span>
                    </span>
                  ) : (
                    <span className="text-[11px] text-emerald-500 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span>Active</span>
                    </span>
                  )}

                  <Link
                    href={`/builders/${b.username}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] hover:underline"
                  >
                    <span>View Profile</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
