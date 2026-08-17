import React from 'react';
import Link from 'next/link';
import { Builder } from '@/types';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { StartupLensScore } from '@/components/ui/StartupLensScore';
import { MapPin, Building2, Users } from 'lucide-react';

interface BuilderCardProps {
  builder: Builder;
}

export const BuilderCard: React.FC<BuilderCardProps> = ({ builder }) => {
  return (
    <Card hoverEffect glass className="group flex flex-col justify-between h-full bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 hover:border-[#0071E3]/60 dark:hover:border-[#00D4FF]/60 transition-all duration-300">
      <div className="space-y-4">
        {/* Header avatar & Lens Score */}
        <div className="flex items-start justify-between gap-3">
          <div className="relative">
            <Link href={`/builders/${builder.username}`}>
              <Avatar
                src={builder.avatar}
                alt={builder.name}
                size="lg"
                isVerified={builder.isVerified}
                className="group-hover:ring-2 group-hover:ring-[#0071E3] dark:group-hover:ring-[#00D4FF] transition-all"
              />
            </Link>
            {builder.buildInPublicActive && (
              <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0071E3] dark:bg-[#00D4FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#0071E3] dark:bg-[#00D4FF]" title="Build In Public Active"></span>
              </span>
            )}
          </div>
          <StartupLensScore score={builder.lensScore} size="sm" />
        </div>

        {/* Info */}
        <div className="space-y-1">
          <Link href={`/builders/${builder.username}`} className="group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors">
            <h3 className="font-bold text-base text-[#1D1D1F] dark:text-white font-mono leading-snug tracking-tight">
              {builder.name}
            </h3>
          </Link>
          <p className="text-xs text-slate-600 dark:text-zinc-300 font-semibold line-clamp-1">{builder.headline}</p>
        </div>

        {/* Location & Startup */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400 pt-1">
          <div className="flex items-center gap-1">
            <MapPin size={13} className="text-[#0071E3] dark:text-[#00D4FF]" />
            <span>{builder.location.city}, {builder.location.country}</span>
          </div>
          {builder.currentStartupName && (
            <div className="flex items-center gap-1 font-bold text-[#1D1D1F] dark:text-white">
              <Building2 size={13} className="text-[#0071E3] dark:text-[#00D4FF]" />
              <span>{builder.currentStartupName}</span>
            </div>
          )}
        </div>

        {/* Bio snippet */}
        <p className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-2 leading-relaxed font-sans">
          {builder.bio}
        </p>

        {/* Skills Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {builder.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} size="sm" variant="neutral">
              {skill}
            </Badge>
          ))}
          {builder.skills.length > 3 && (
            <Badge size="sm" variant="neutral">
              +{builder.skills.length - 3}
            </Badge>
          )}
        </div>
      </div>

      {/* Card Footer stats & action */}
      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-1 text-slate-500 dark:text-zinc-500">
          <Users size={13} />
          <span>{builder.followersCount.toLocaleString()} followers</span>
        </div>
        <Badge variant="stage" size="sm">
          {builder.stage}
        </Badge>
      </div>
    </Card>
  );
};
