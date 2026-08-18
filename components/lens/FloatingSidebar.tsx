'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Users, Building2, Radio, Plus, Search } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';

interface FloatingSidebarProps {
  onOpenRawLog?: () => void;
}

export const FloatingSidebar: React.FC<FloatingSidebarProps> = ({ onOpenRawLog }) => {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Discover', icon: <Compass size={18} /> },
    { href: '/builders', label: 'Builders', icon: <Users size={18} /> },
    { href: '/startups', label: 'Startups', icon: <Building2 size={18} /> },
    { href: '/search', label: 'Search', icon: <Search size={18} /> },
  ];

  return (
    <aside className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-8 p-3 rounded-full bg-white/90 dark:bg-[#09090B]/90 backdrop-blur-xl border border-slate-200/90 dark:border-zinc-800/60 shadow-xl dark:shadow-2xl transition-colors">
      {/* Top Logo Mark */}
      <Link href="/" className="p-2 hover:opacity-80 transition-opacity">
        <BrandLogo variant="auto" size="sm" showWordmark={false} />
      </Link>

      {/* Nav Icons */}
      <div className="flex flex-col gap-5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={`p-2.5 rounded-full transition-all relative group ${
                isActive
                  ? 'text-[#0071E3] dark:text-[#00D4FF] bg-[#F5F5F7] dark:bg-zinc-800/80 shadow-xs font-bold'
                  : 'text-slate-400 dark:text-zinc-500 hover:text-[#1D1D1F] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-900'
              }`}
            >
              {item.icon}
              {/* Tooltip on hover */}
              <span className="absolute left-14 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded bg-[#1D1D1F] dark:bg-zinc-900 text-white font-mono text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-800 dark:border-zinc-800 shadow-md">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Build In Public Log Trigger Button */}
      {onOpenRawLog && (
        <button
          onClick={onOpenRawLog}
          title="Build In Public Log"
          className="p-2.5 rounded-full bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black font-bold hover:bg-[#0077ED] dark:hover:bg-[#00BBE6] transition-transform active:scale-95 shadow-md shadow-[#0071E3]/20 dark:shadow-[#00D4FF]/20 cursor-pointer"
        >
          <Plus size={18} />
        </button>
      )}
    </aside>
  );
};
