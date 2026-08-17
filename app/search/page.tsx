'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { searchService, SearchResults } from '@/services/searchService';
import { builderService } from '@/services/builderService';
import { startupService } from '@/services/startupService';
import { Builder, Startup } from '@/types';
import { BuilderCard } from '@/components/builder/BuilderCard';
import { StartupCard } from '@/components/startup/StartupCard';
import { StoryCard } from '@/components/feed/StoryCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { Search, Sparkles, X, ArrowUpRight, Filter, Flame, Building2, Users } from 'lucide-react';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'builders' | 'startups' | 'stories'>('all');
  const [results, setResults] = useState<SearchResults>({ builders: [], startups: [], stories: [] });
  const [recommendedBuilders, setRecommendedBuilders] = useState<Builder[]>([]);
  const [featuredStartups, setFeaturedStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(false);

  const suggestedQueries = [
    { label: 'Lagos', flag: '🇳🇬' },
    { label: 'Accra', flag: '🇬🇭' },
    { label: 'Nairobi', flag: '🇰🇪' },
    { label: 'Logistics', flag: '🚚' },
    { label: 'Fintech', flag: '💳' },
    { label: 'USSD', flag: '📱' },
    { label: 'AI', flag: '🧠' }
  ];

  // Fetch initial recommended builders & startups for discovery state
  useEffect(() => {
    async function loadDefaults() {
      const [bData, sData] = await Promise.all([
        builderService.getUnderratedBuilders(),
        startupService.getFeaturedStartups()
      ]);
      setRecommendedBuilders(bData.slice(0, 4));
      setFeaturedStartups(sData.slice(0, 4));
    }
    loadDefaults();
  }, []);

  useEffect(() => {
    async function performSearch() {
      if (!query.trim()) {
        setResults({ builders: [], startups: [], stories: [] });
        return;
      }
      setLoading(true);
      const res = await searchService.searchEcosystem(query);
      setResults(res);
      setLoading(false);
    }
    const timer = setTimeout(performSearch, 150);
    return () => clearTimeout(timer);
  }, [query]);

  const totalResults = results.builders.length + results.startups.length + results.stories.length;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-10 sm:py-16 space-y-12 transition-colors">
      
      {/* Editorial Search Header */}
      <div className="space-y-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-mono font-semibold text-[#0071E3] dark:text-[#00D4FF]">
          <Sparkles size={14} />
          <span>Ecosystem Intelligence Search Engine</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1D1D1F] dark:text-white font-mono tracking-tight leading-tight">
          Search Ecosystem Data<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-500 dark:text-zinc-400 font-sans leading-relaxed">
          Instant empirical search across 1,420+ African builders, pre-seed ventures, raw field stories, and tech hubs.
        </p>

        {/* Search Input Bar */}
        <div className="relative max-w-2xl mx-auto pt-2 font-mono">
          <Search size={20} className="absolute left-4.5 top-1/2 -translate-y-1/2 text-[#0071E3] dark:text-[#00D4FF]" />
          <input
            type="text"
            autoFocus
            placeholder="Search by founder, startup name, country, or technology..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-13 pr-24 py-4 bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-2xl text-sm sm:text-base text-[#1D1D1F] dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0071E3] dark:focus:border-[#00D4FF] shadow-xs transition-all"
          />

          {query ? (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-400 dark:text-zinc-500 cursor-pointer"
            >
              <X size={16} />
            </button>
          ) : (
            <span className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 items-center gap-1 text-[11px] px-2 py-1 rounded-md bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-400 dark:text-zinc-500">
              ESC
            </span>
          )}
        </div>

        {/* Popular / Trending Filter Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 font-mono text-xs">
          <span className="text-slate-400 dark:text-zinc-500 text-[11px] uppercase tracking-wider">Trending:</span>
          {suggestedQueries.map((term) => (
            <button
              key={term.label}
              onClick={() => setQuery(term.label)}
              className="px-3 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:text-[#0071E3] dark:hover:text-[#00D4FF] hover:border-[#0071E3]/40 dark:hover:border-[#00D4FF]/40 border border-slate-200/80 dark:border-zinc-800 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>{term.flag}</span>
              <span>#{term.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Category Tabs (When Query Exists) */}
      {query.trim() && (
        <div className="flex items-center justify-between border-b border-[#F5F5F7] dark:border-zinc-900 pb-4 font-mono">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black'
                  : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400'
              }`}
            >
              All Results ({totalResults})
            </button>
            <button
              onClick={() => setActiveTab('builders')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                activeTab === 'builders'
                  ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black'
                  : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400'
              }`}
            >
              Builders ({results.builders.length})
            </button>
            <button
              onClick={() => setActiveTab('startups')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                activeTab === 'startups'
                  ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black'
                  : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400'
              }`}
            >
              Startups ({results.startups.length})
            </button>
            <button
              onClick={() => setActiveTab('stories')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                activeTab === 'stories'
                  ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black'
                  : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400'
              }`}
            >
              Stories ({results.stories.length})
            </button>
          </div>

          <span className="text-xs text-slate-400 dark:text-zinc-500 hidden sm:inline">
            Showing {totalResults} signals
          </span>
        </div>
      )}

      {/* Main Results or Discovery State */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-64 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
          <Skeleton className="h-64 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
        </div>
      ) : !query.trim() ? (
        /* Discovery Default State: Recommended Builders & Ventures */
        <div className="space-y-16 pt-4">
          
          {/* Section 1: Recommended African Builders */}
          <section className="space-y-6">
            <div className="flex items-center justify-between font-mono">
              <div className="flex items-center gap-2">
                <Users size={18} className="text-[#0071E3] dark:text-[#00D4FF]" />
                <h2 className="text-xl font-extrabold text-[#1D1D1F] dark:text-white">
                  High-Velocity African Founders
                </h2>
              </div>
              <Link href="/builders" className="text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] hover:underline">
                View All Builders →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendedBuilders.map((b) => (
                <BuilderCard key={b.id} builder={b} />
              ))}
            </div>
          </section>

          {/* Section 2: Featured Startups */}
          <section className="space-y-6">
            <div className="flex items-center justify-between font-mono">
              <div className="flex items-center gap-2">
                <Building2 size={18} className="text-[#0071E3] dark:text-[#00D4FF]" />
                <h2 className="text-xl font-extrabold text-[#1D1D1F] dark:text-white">
                  Featured Tracked Startups
                </h2>
              </div>
              <Link href="/startups" className="text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] hover:underline">
                Browse Startup Catalog →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredStartups.map((s) => (
                <StartupCard key={s.id} startup={s} />
              ))}
            </div>
          </section>

        </div>
      ) : totalResults === 0 ? (
        /* No Results Empty State */
        <div className="text-center py-20 p-8 bg-[#F5F5F7] dark:bg-zinc-900/60 rounded-3xl border border-dashed border-slate-200 dark:border-zinc-800 space-y-3">
          <Search size={40} className="mx-auto text-slate-400 dark:text-zinc-600 mb-2" />
          <h3 className="text-lg font-bold font-mono text-[#1D1D1F] dark:text-white">No matching ecosystem signals for "{query}"</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-sans max-w-md mx-auto">
            Try searching for keywords like "Accra", "Lagos", "Kofi", "MediReach", "FreightPulse", or "USSD".
          </p>
        </div>
      ) : (
        /* Active Search Results Grid */
        <div className="space-y-12">
          {/* Builders Results */}
          {(activeTab === 'all' || activeTab === 'builders') && results.builders.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between font-mono border-b border-[#F5F5F7] dark:border-zinc-900 pb-2">
                <h2 className="text-lg font-bold text-[#1D1D1F] dark:text-white">
                  Founders & Builders ({results.builders.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.builders.map((b) => (
                  <BuilderCard key={b.id} builder={b} />
                ))}
              </div>
            </div>
          )}

          {/* Startups Results */}
          {(activeTab === 'all' || activeTab === 'startups') && results.startups.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between font-mono border-b border-[#F5F5F7] dark:border-zinc-900 pb-2">
                <h2 className="text-lg font-bold text-[#1D1D1F] dark:text-white">
                  Tracked Ventures ({results.startups.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.startups.map((s) => (
                  <StartupCard key={s.id} startup={s} />
                ))}
              </div>
            </div>
          )}

          {/* Stories Results */}
          {(activeTab === 'all' || activeTab === 'stories') && results.stories.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between font-mono border-b border-[#F5F5F7] dark:border-zinc-900 pb-2">
                <h2 className="text-lg font-bold text-[#1D1D1F] dark:text-white">
                  Field Media & Stories ({results.stories.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.stories.map((st) => (
                  <StoryCard key={st.id} story={st} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
