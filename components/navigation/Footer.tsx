'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="w-full border-t border-slate-200/90 dark:border-zinc-800/90 bg-white/80 dark:bg-black/80 backdrop-blur-xl text-[#1D1D1F] dark:text-white mt-32 pt-16 pb-16 transition-colors relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full space-y-16">
        
        {/* Sleek Top Briefing Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900/90 border border-slate-200/80 dark:border-zinc-800/80 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xs">
          <div className="space-y-2 max-w-xl">
            <span className="font-mono text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles size={14} />
              Ecosystem Intelligence Briefing
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white">
              Stay ahead of early-stage African tech<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-sans">
              Weekly empirical data drops on emerging builders, funding signals, and tech hub updates delivered straight to your inbox.
            </p>
          </div>

          <div className="w-full lg:w-auto shrink-0">
            {subscribed ? (
              <div className="flex items-center gap-2 font-mono text-xs text-[#0071E3] dark:text-[#00D4FF] font-bold bg-white dark:bg-black p-4 rounded-2xl border border-slate-200 dark:border-zinc-800">
                <CheckCircle2 size={16} />
                <span>Subscribed! You will receive the next ecosystem briefing.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-96">
                <input
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 text-xs font-mono bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 rounded-full text-[#1D1D1F] dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0071E3] dark:focus:border-[#00D4FF] transition-all"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-mono font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all shrink-0 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span>Subscribe</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4-Column Structured Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pt-4">
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <BrandLogo variant="auto" size="lg" />
            <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed font-sans">
              "The Bloomberg + YouTube + LinkedIn for early-stage African builders." Mapping and documenting the builder ecosystem in real time.
            </p>
          </div>

          {/* Col 2: Platform Links */}
          <div className="space-y-3 font-mono">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] dark:text-white">
              Platform
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-zinc-400">
              <li>
                <Link href="/" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Discovery Vector</Link>
              </li>
              <li>
                <Link href="/builders" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Builders Directory</Link>
              </li>
              <li>
                <Link href="/startups" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Startups Directory</Link>
              </li>
              <li>
                <Link href="/stories" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Raw Stories</Link>
              </li>
              <li>
                <Link href="/map" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Africa Builder Map</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Ecosystem Intelligence */}
          <div className="space-y-3 font-mono">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] dark:text-white">
              Intelligence
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-zinc-400">
              <li>
                <Link href="/reports" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Ecosystem Reports Hub</Link>
              </li>
              <li>
                <Link href="/builders" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Startup Lens Score</Link>
              </li>
              <li>
                <Link href="/builders" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Underrated Gems</Link>
              </li>
              <li>
                <Link href="/co-found" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Collaboration Board</Link>
              </li>
              <li>
                <Link href="/submit" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">Submit Venture</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Regional Hub Density */}
          <div className="space-y-3 font-mono">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F] dark:text-white">
              Regional Hubs
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-600 dark:text-zinc-400">
              <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">Accra 🇬🇭</span>
              <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">Lagos 🇳🇬</span>
              <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">Nairobi 🇰🇪</span>
              <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">Jo'burg 🇿🇦</span>
              <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">Kigali 🇷🇼</span>
              <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">Cairo 🇪🇬</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="pt-8 border-t border-slate-200/90 dark:border-zinc-800/90 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-zinc-500 gap-4 font-mono">
          <div>© {new Date().getFullYear()} tsl platform inc. mapping African builders in real time.</div>
          <div className="flex items-center gap-6 lowercase">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">@tsl.africa</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">linkedin.com/tsl</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors">github.com/tsl</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
