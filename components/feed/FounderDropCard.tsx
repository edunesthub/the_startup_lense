import React from 'react';
import Link from 'next/link';
import { FounderDrop } from '@/types';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { ReactionButton } from '@/components/engagement/ReactionButton';
import { Quote, MessageSquare } from 'lucide-react';

interface FounderDropCardProps {
  drop: FounderDrop;
}

export const FounderDropCard: React.FC<FounderDropCardProps> = ({ drop }) => {
  return (
    <Card hoverEffect glass className="space-y-4 border-l-4 border-l-[#00D4FF]">
      {/* Header author */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href={`/builders/${drop.builderUsername}`}>
            <Avatar src={drop.builderAvatar} alt={drop.builderName} size="md" />
          </Link>
          <div>
            <Link href={`/builders/${drop.builderUsername}`} className="hover:text-[#00D4FF] transition-colors">
              <div className="font-bold text-xs text-slate-900 dark:text-white">{drop.builderName}</div>
            </Link>
            <div className="text-[11px] text-slate-500 font-mono">
              {drop.builderRole} {drop.startupName ? `@ ${drop.startupName}` : ''} • {drop.date}
            </div>
          </div>
        </div>

        <Badge variant="sea" size="sm">
          {drop.category}
        </Badge>
      </div>

      {/* Raw Quote Content */}
      <div className="relative pl-3">
        <Quote size={20} className="absolute -top-1 -left-1 text-[#00D4FF]/20 -z-0" />
        <p className="relative z-10 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-sans italic">
          "{drop.content}"
        </p>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
        <ReactionButton initialCount={drop.reactionsCount} initialReacted={drop.userReacted} />
        <div className="flex items-center gap-1 hover:text-[#00D4FF] cursor-pointer">
          <MessageSquare size={13} />
          <span>{drop.commentsCount} replies</span>
        </div>
      </div>
    </Card>
  );
};
