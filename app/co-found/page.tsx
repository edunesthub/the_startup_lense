import React from 'react';
import Link from 'next/link';
import { Users, Sparkles, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function CollaborationBoardPage() {
  const posts = [
    {
      id: 'cb1',
      type: 'Looking for Co-founder',
      title: 'Technical Co-founder (Rust / Next.js) for PayVeda in Jo’burg',
      startup: 'PayVeda',
      author: 'Thabo Molefe',
      location: 'Johannesburg, South Africa 🇿🇦',
      description: 'Building tap-to-pay mobile rails for township SMEs. Looking for a strong systems engineer with Rust or fintech payout experience.',
      tags: ['Rust', 'Fintech', 'Equity']
    },
    {
      id: 'cb2',
      type: 'Hiring / Internship',
      title: 'Embedded Firmware Engineering Intern for SolarFrost Naivasha',
      startup: 'SolarFrost',
      author: 'David Omondi',
      location: 'Nairobi, Kenya 🇰🇪',
      description: 'Work directly on ESP32 micro-controller software for solar-powered cold storage telemetry.',
      tags: ['C++', 'IoT', 'Hardware']
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00D4FF]/10 text-xs font-mono font-bold text-[#00D4FF]">
            <Sparkles size={13} />
            <span>Builder Collaboration Engine</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono flex items-center gap-3">
            <Users size={28} className="text-[#00D4FF]" />
            <span>Collaboration Board</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Connect with early-stage African founders seeking technical co-founders, advisors, and core team members.
          </p>
        </div>

        <Link href="/submit">
          <Button variant="sea" size="md" leftIcon={<PlusCircle size={16} />}>
            Post Opportunity
          </Button>
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-6 bg-white dark:bg-[#121826] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl space-y-4 hover:border-[#00D4FF]/50 transition-all"
          >
            <div className="flex items-center justify-between">
              <Badge variant="sea" size="sm">
                {post.type}
              </Badge>
              <span className="text-xs font-mono text-slate-400">{post.location}</span>
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-mono">{post.title}</h3>
              <p className="text-xs text-[#00D4FF] font-semibold font-mono">{post.startup} • Posted by {post.author}</p>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{post.description}</p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {post.tags.map((t) => (
                <Badge key={t} variant="neutral" size="sm">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
