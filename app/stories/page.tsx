'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { feedService } from '@/services/feedService';
import { ArticleStory } from '@/types';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { ArrowUpRight, BookOpen, Headphones, Sparkles, MessageSquare, Flame } from 'lucide-react';

export default function StoriesPage() {
  const [stories, setStories] = useState<ArticleStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Case Study', 'Founder Story', 'Ecosystem Deep Dive'];

  useEffect(() => {
    async function fetchStories() {
      setLoading(true);
      const data = await feedService.getFeaturedStories();
      setStories(data);
      setLoading(false);
    }
    fetchStories();
  }, []);

  const filteredStories = stories.filter((s) => (selectedCategory === 'All' ? true : s.category === selectedCategory));

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-10 sm:py-16 space-y-12 transition-colors font-mono">
      
      {/* Editorial Header */}
      <div className="space-y-4 border-b border-slate-200/80 dark:border-zinc-800/80 pb-10">
        <span className="font-mono text-xs text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-widest flex items-center gap-2 font-bold">
          <BookOpen size={15} />
          Editorial & Unpolished Media
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight">
          Raw Founder Stories<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-2xl font-sans leading-relaxed">
          Deep dives, unpolished technical field breakdowns, and architecture lessons straight from African builders.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 font-mono">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black shadow-xs'
                : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3] dark:hover:border-[#00D4FF]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stories Feed Stream */}
      {loading ? (
        <div className="space-y-8">
          <Skeleton className="h-96 bg-[#F5F5F7] dark:bg-zinc-900 rounded-3xl" />
        </div>
      ) : (
        <div className="space-y-12">
          {filteredStories.map((story) => (
            <article
              key={story.id}
              className="group p-6 sm:p-10 rounded-3xl bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 space-y-6 hover:border-[#0071E3]/50 dark:hover:border-[#00D4FF]/50 transition-all shadow-xs"
            >
              {/* Category & Time */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3">
                  <Badge variant="sea" size="sm">
                    {story.category}
                  </Badge>
                  <span className="text-slate-400 dark:text-zinc-500">• {story.publishedAt}</span>
                  <span className="text-slate-400 dark:text-zinc-500">• {story.readTime}</span>
                </div>
                {story.audioDuration && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#0071E3] dark:text-[#00D4FF] bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 px-2.5 py-0.5 rounded-full font-bold border border-[#0071E3]/20 dark:border-[#00D4FF]/20">
                    <Headphones size={12} />
                    <span>Listen ({story.audioDuration})</span>
                  </span>
                )}
              </div>

              {/* Headline & Subtitle */}
              <div className="space-y-2">
                <Link href={`/stories/${story.slug}`}>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors leading-tight">
                    {story.title}
                  </h2>
                </Link>
                <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 font-sans leading-relaxed font-light">
                  {story.subtitle}
                </p>
              </div>

              {/* Cover Image */}
              <Link href={`/stories/${story.slug}`} className="block relative aspect-[21/9] rounded-2xl overflow-hidden bg-black border border-slate-200 dark:border-zinc-800">
                <Image
                  src={story.coverImage}
                  alt={story.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </Link>

              {/* Author & Footer Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <Avatar src={story.authorAvatar} alt={story.authorName} size="sm" />
                  <div>
                    <div className="font-bold text-xs text-[#1D1D1F] dark:text-white">{story.authorName}</div>
                    <div className="text-[11px] text-slate-500 dark:text-zinc-400 font-mono">{story.authorRole}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                    <Flame size={14} className="text-[#0071E3] dark:text-[#00D4FF]" />
                    <span className="font-bold text-[#1D1D1F] dark:text-white">{story.reactionsCount} reactions</span>
                  </div>
                  <Link
                    href={`/stories/${story.slug}`}
                    className="px-5 py-2 rounded-2xl text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black flex items-center gap-1 shrink-0 cursor-pointer shadow-xs"
                  >
                    <span>Read Full Story</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
