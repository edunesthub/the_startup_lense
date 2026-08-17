import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Startup } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { StartupLensScore } from '@/components/ui/StartupLensScore';
import { MapPin, ThumbsUp, ArrowUpRight } from 'lucide-react';

interface StartupCardProps {
  startup: Startup;
}

export const StartupCard: React.FC<StartupCardProps> = ({ startup }) => {
  return (
    <Card hoverEffect glass className="group flex flex-col justify-between h-full bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3]/60 dark:hover:border-[#00D4FF]/60 transition-all duration-300">
      <div className="space-y-4">
        {/* Top Header Logo & Stage/Score */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-[#F5F5F7] dark:bg-zinc-800 shrink-0">
              <Image src={startup.logo} alt={startup.name} fill className="object-cover" />
            </div>
            <div>
              <Link href={`/startups/${startup.slug}`} className="group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors">
                <h3 className="font-bold text-base text-[#1D1D1F] dark:text-white leading-snug font-mono">{startup.name}</h3>
              </Link>
              <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-400 font-mono">
                <MapPin size={12} className="text-[#0071E3] dark:text-[#00D4FF]" />
                <span>{startup.location.city}, {startup.location.country}</span>
              </div>
            </div>
          </div>
          <StartupLensScore score={startup.lensScore} size="sm" />
        </div>

        {/* Tagline */}
        <p className="text-xs text-slate-600 dark:text-zinc-300 font-medium line-clamp-2 leading-relaxed">
          {startup.tagline}
        </p>

        {/* Tech stack & industry tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <Badge variant="stage" size="sm">
            {startup.stage}
          </Badge>
          {startup.industry.slice(0, 2).map((ind) => (
            <Badge key={ind} variant="neutral" size="sm">
              {ind}
            </Badge>
          ))}
        </div>
      </div>

      {/* Footer Upvotes & Link */}
      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-400">
          <ThumbsUp size={13} className="text-[#0071E3] dark:text-[#00D4FF]" />
          <span>{startup.upvotesCount} upvotes</span>
        </div>
        <Link
          href={`/startups/${startup.slug}`}
          className="inline-flex items-center gap-1 text-[#0071E3] dark:text-[#00D4FF] font-semibold hover:underline"
        >
          <span>View Profile</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </Card>
  );
};
