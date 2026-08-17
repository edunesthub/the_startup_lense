import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArticleStory } from '@/types';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { ReactionButton } from '@/components/engagement/ReactionButton';
import { Clock, ArrowUpRight } from 'lucide-react';

interface StoryCardProps {
  story: ArticleStory;
  featured?: boolean;
}

export const StoryCard: React.FC<StoryCardProps> = ({ story, featured = false }) => {
  if (featured) {
    return (
      <Card hoverEffect glass className="group grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8 bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800">
        <div className="md:col-span-7 relative aspect-video md:aspect-auto rounded-2xl overflow-hidden min-h-[240px]">
          <Image src={story.coverImage} alt={story.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute top-4 left-4">
            <Badge variant="sea" size="md">
              {story.category}
            </Badge>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400">
              <Clock size={13} />
              <span>{story.readTime}</span>
              <span>•</span>
              <span>{story.publishedAt}</span>
            </div>

            <Link href={`/stories/${story.slug}`}>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1D1D1F] dark:text-white font-mono group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors leading-tight">
                {story.title}
              </h2>
            </Link>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 line-clamp-3 leading-relaxed">
              {story.subtitle}
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <Avatar src={story.authorAvatar} alt={story.authorName} size="sm" />
              <div>
                <div className="font-semibold text-xs text-[#1D1D1F] dark:text-white">{story.authorName}</div>
                <div className="text-[11px] text-slate-500 dark:text-zinc-400 font-mono">{story.authorRole}</div>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono">
              <ReactionButton initialCount={story.reactionsCount} />
              <Link
                href={`/stories/${story.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] hover:underline"
              >
                <span>Read Full Story</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card hoverEffect glass className="group flex flex-col justify-between h-full bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800">
      <div className="space-y-4">
        <div className="relative aspect-video rounded-xl overflow-hidden">
          <Image src={story.coverImage} alt={story.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute top-3 left-3">
            <Badge variant="sea" size="sm">
              {story.category}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-zinc-400">
            <Clock size={12} />
            <span>{story.readTime}</span>
          </div>

          <Link href={`/stories/${story.slug}`}>
            <h3 className="text-base font-bold text-[#1D1D1F] dark:text-white font-mono group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors leading-snug line-clamp-2">
              {story.title}
            </h3>
          </Link>

          <p className="text-xs text-slate-600 dark:text-zinc-300 line-clamp-2 leading-relaxed">
            {story.subtitle}
          </p>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Avatar src={story.authorAvatar} alt={story.authorName} size="sm" />
          <span className="font-semibold text-xs text-[#1D1D1F] dark:text-white line-clamp-1">{story.authorName}</span>
        </div>
        <ReactionButton initialCount={story.reactionsCount} />
      </div>
    </Card>
  );
};
