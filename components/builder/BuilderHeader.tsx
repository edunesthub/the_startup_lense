'use client';

import React, { useState } from 'react';
import { Builder } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StartupLensScore } from '@/components/ui/StartupLensScore';
import { ShareModal } from '@/components/engagement/ShareModal';
import { MapPin, Building2, UserPlus, Check, Share2, Globe, ExternalLink } from 'lucide-react';

interface BuilderHeaderProps {
  builder: Builder;
}

export const BuilderHeader: React.FC<BuilderHeaderProps> = ({ builder }) => {
  const [following, setFollowing] = useState(false);
  const [followers, setFollowers] = useState(builder.followersCount);
  const [shareOpen, setShareOpen] = useState(false);

  const handleFollow = async () => {
    const nextFollowing = !following;
    setFollowing(nextFollowing);
    setFollowers((prev) => (nextFollowing ? prev + 1 : prev - 1));

    try {
      await fetch('/api/actions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionType: 'follow_builder', targetId: builder.username }),
      });
    } catch (e) {
      console.error('Failed to persist follow action', e);
    }
  };

  return (
    <div className="relative rounded-3xl p-6 sm:p-8 bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 shadow-md space-y-6 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-0 right-0 w-96 h-48 bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 blur-3xl -z-0 pointer-events-none rounded-full" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <Avatar src={builder.avatar} alt={builder.name} size="xl" isVerified={builder.isVerified} />

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] dark:text-white font-mono tracking-tight">
                {builder.name}
              </h1>
              <Badge variant="stage" size="md">
                {builder.stage}
              </Badge>
              <StartupLensScore score={builder.lensScore} size="md" />
            </div>

            <p className="text-sm font-semibold text-slate-700 dark:text-zinc-300 font-mono">{builder.headline}</p>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-zinc-400 pt-1">
              <div className="flex items-center gap-1">
                <MapPin size={14} className="text-[#0071E3] dark:text-[#00D4FF]" />
                <span>{builder.location.city}, {builder.location.country}</span>
              </div>
              {builder.currentStartupName && (
                <div className="flex items-center gap-1 font-bold text-[#1D1D1F] dark:text-white">
                  <Building2 size={14} className="text-[#0071E3] dark:text-[#00D4FF]" />
                  <span>Building {builder.currentStartupName}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 w-full md:w-auto font-mono">
          <Button
            variant={following ? 'secondary' : 'sea'}
            size="md"
            onClick={handleFollow}
            leftIcon={following ? <Check size={16} /> : <UserPlus size={16} />}
            className="flex-1 md:flex-initial cursor-pointer"
          >
            {following ? 'Following' : 'Follow Builder'} ({followers.toLocaleString()})
          </Button>

          <Button variant="ghost" size="md" onClick={() => setShareOpen(true)}>
            <Share2 size={18} />
          </Button>
        </div>
      </div>

      {/* Bio & Skills */}
      <div className="relative z-10 space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800">
        <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed max-w-3xl font-sans">
          {builder.bio}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 font-mono">
          <div className="flex flex-wrap gap-1.5">
            {builder.skills.map((skill) => (
              <Badge key={skill} size="sm" variant="neutral">
                {skill}
              </Badge>
            ))}
          </div>

          {/* Social / Portfolio Link */}
          {builder.socials?.website && (
            <a
              href={builder.socials.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#0071E3] dark:text-[#00D4FF] font-bold hover:underline"
            >
              <Globe size={14} />
              <span>Portfolio</span>
              <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title={`${builder.name} on TSL`}
        url={typeof window !== 'undefined' ? window.location.href : `https://tsl.africa/builders/${builder.username}`}
      />
    </div>
  );
};
