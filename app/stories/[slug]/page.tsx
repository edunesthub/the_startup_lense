'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { feedService } from '@/services/feedService';
import { ArticleStory } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { ReactionButton } from '@/components/engagement/ReactionButton';
import { CommentThread } from '@/components/engagement/CommentThread';
import { ShareModal } from '@/components/engagement/ShareModal';
import { Skeleton } from '@/components/ui/Skeleton';
import { MOCK_COMMENTS } from '@/data/mockData';
import { Clock, Calendar, Sparkles, Share2, ArrowLeft, Headphones } from 'lucide-react';

export default function StoryReaderPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [story, setStory] = useState<ArticleStory | null>(null);
  const [loading, setLoading] = useState(true);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    async function loadStory() {
      if (!slug) return;
      setLoading(true);
      const res = await feedService.getStoryBySlug(slug);
      setStory(res);
      setLoading(false);
    }
    loadStory();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-6">
        <Skeleton className="h-12 w-3/4 rounded-2xl bg-[#F5F5F7] dark:bg-zinc-900" />
        <Skeleton className="h-64 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900" />
        <Skeleton className="h-96 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900" />
      </div>
    );
  }

  if (!story) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-20 text-center space-y-4 font-mono">
        <h2 className="text-xl font-bold text-[#1D1D1F] dark:text-white">Story Not Found</h2>
        <Link href="/stories" className="text-xs text-[#0071E3] dark:text-[#00D4FF] underline mt-2 inline-block">
          ← Back to all stories
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-10 transition-colors">
      {/* Back Link */}
      <Link href="/stories" className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-zinc-500 hover:text-[#1D1D1F] dark:hover:text-white transition-colors">
        <ArrowLeft size={14} />
        <span>Back to Stories</span>
      </Link>

      {/* Header Info */}
      <div className="space-y-4 max-w-4xl font-mono">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="sea" size="md">
            {story.category}
          </Badge>
          <span className="text-xs text-slate-400 dark:text-zinc-500">• {story.publishedAt}</span>
          <span className="text-xs text-slate-400 dark:text-zinc-500">• {story.readTime}</span>
          {story.audioDuration && (
            <span className="inline-flex items-center gap-1 text-xs text-[#0071E3] dark:text-[#00D4FF] bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 px-2.5 py-0.5 rounded-full border border-[#0071E3]/30 dark:border-[#00D4FF]/30 font-bold">
              <Headphones size={12} />
              <span>{story.audioDuration}</span>
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight leading-tight">
          {story.title}
        </h1>

        <p className="text-base sm:text-xl text-slate-600 dark:text-zinc-300 leading-relaxed font-sans font-light">
          {story.subtitle}
        </p>

        {/* Author bar */}
        <div className="flex items-center justify-between pt-4 border-t border-b border-slate-200 dark:border-zinc-800 py-4">
          <Link href={`/builders/kofi_ansah`} className="flex items-center gap-3 group">
            <Avatar src={story.authorAvatar} alt={story.authorName} size="md" />
            <div>
              <div className="font-bold text-sm text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors">
                {story.authorName}
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-400">{story.authorRole}</div>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <ReactionButton storyId={story.id} initialCount={story.reactionsCount} />
            <button
              onClick={() => setShareOpen(true)}
              className="p-2 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors cursor-pointer"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Cover Image */}
      <div className="relative aspect-video max-w-5xl rounded-3xl overflow-hidden border border-slate-200 dark:border-zinc-800 shadow-md">
        <Image src={story.coverImage} alt={story.title} fill className="object-cover" priority />
      </div>

      {/* TL;DR Executive Summary Box */}
      <div className="p-6 max-w-4xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-3xl space-y-3 shadow-xs">
        <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-wider">
          <Sparkles size={15} />
          <span>TL;DR Executive Summary</span>
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-zinc-300 list-disc list-inside leading-relaxed font-sans">
          {story.tldr.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Main Story Body Text */}
      <div className="max-w-4xl text-[#1D1D1F] dark:text-zinc-200 text-base sm:text-lg leading-relaxed whitespace-pre-line font-sans font-light">
        {story.content}
      </div>

      {/* Topic Tags */}
      <div className="flex flex-wrap gap-2 max-w-4xl pt-6 border-t border-slate-200 dark:border-zinc-800 font-mono">
        <span className="text-xs text-slate-400 dark:text-zinc-500 font-semibold mr-1">Topic Tags:</span>
        {story.tags.map((tag) => (
          <Badge key={tag} variant="neutral" size="sm">
            #{tag}
          </Badge>
        ))}
      </div>

      {/* Comment Discussion Section */}
      <div className="max-w-4xl pt-8 border-t border-slate-200 dark:border-zinc-800">
        <CommentThread comments={MOCK_COMMENTS} entityId={story.id} />
      </div>

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title={story.title}
        url={typeof window !== 'undefined' ? window.location.href : `https://tsl.africa/stories/${story.slug}`}
      />
    </article>
  );
}
