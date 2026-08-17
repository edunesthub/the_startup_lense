'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { RawLogDrawer } from '@/components/lens/RawLogDrawer';
import { Search, Bell, Plus, Menu, X } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '@/data/mockData';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [logDrawerOpen, setLogDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

  const navLinks = [
    { href: '/', label: 'Discover' },
    { href: '/builders', label: 'Builders' },
    { href: '/startups', label: 'Startups' },
    { href: '/stories', label: 'Stories' },
    { href: '/reports', label: 'Reports' },
    { href: '/map', label: 'Map' }
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 border-b border-slate-200/90 dark:border-zinc-800/90 bg-white/95 dark:bg-black/95 backdrop-blur-xl ${
          scrolled ? 'shadow-xs' : ''
        }`}
      >
        {/* Standard Navbar Height (56px mobile / 64px desktop: h-14 sm:h-16) */}
        <div className="max-w-7xl mx-auto px-6 sm:px-12 h-14 sm:h-16 flex items-center justify-between gap-4">
          
          {/* Left Column: Bold Prominent Brand Logo */}
          <div className="flex items-center shrink-0">
            <BrandLogo variant="auto" size="md" />
          </div>

          {/* Center Column: Perfectly Centered Desktop Nav Links */}
          <nav className="hidden md:flex items-center justify-center gap-1 font-mono flex-1 mx-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-xl text-xs transition-all relative ${
                    isActive
                      ? 'text-[#0071E3] dark:text-[#00D4FF] bg-[#F5F5F7] dark:bg-zinc-900 font-bold'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white font-medium hover:bg-slate-100/60 dark:hover:bg-zinc-900/50'
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Column: Desktop Action Controls */}
          <div className="hidden md:flex items-center gap-2.5 font-mono shrink-0">
            {/* Search Trigger */}
            <Link
              href="/search"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 dark:border-zinc-800 text-xs text-slate-500 dark:text-zinc-400 hover:border-[#0071E3] dark:hover:border-[#00D4FF] transition-all bg-[#F5F5F7] dark:bg-zinc-900/80"
            >
              <Search size={14} />
              <span>Search...</span>
              <kbd className="hidden lg:inline-block text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700">
                ⌘K
              </kbd>
            </Link>

            {/* Notifications Popover Dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-1.5 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-[#0071E3] dark:hover:text-[#00D4FF] transition-colors relative cursor-pointer"
                aria-label="Notifications"
              >
                <Bell size={15} />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 w-2 h-2 bg-[#0071E3] dark:bg-[#00D4FF] rounded-full ring-2 ring-white dark:ring-black animate-ping" />
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 p-4 bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl z-50 animate-in fade-in zoom-in-95 font-mono">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-2 mb-3 text-xs font-bold">
                    <span>Notifications</span>
                    <Link href="/notifications" onClick={() => setNotificationsOpen(false)} className="text-[#0071E3] dark:text-[#00D4FF] hover:underline">
                      View All
                    </Link>
                  </div>
                  <div className="space-y-2">
                    {MOCK_NOTIFICATIONS.slice(0, 3).map((notif) => (
                      <Link
                        key={notif.id}
                        href={notif.actionUrl || '/notifications'}
                        onClick={() => setNotificationsOpen(false)}
                        className="block p-2.5 rounded-xl hover:bg-[#F5F5F7] dark:hover:bg-zinc-900 text-xs transition-colors"
                      >
                        <div className="font-bold text-[#1D1D1F] dark:text-white">{notif.title}</div>
                        <div className="text-slate-500 dark:text-zinc-400 mt-0.5 line-clamp-1">{notif.message}</div>
                        <div className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono mt-1">{notif.timestamp}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Persistent Light/Dark Theme Switcher */}
            <ThemeToggle />

            {/* Build In Public Log Drawer CTA Button */}
            <button
              onClick={() => setLogDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all shadow-xs cursor-pointer"
            >
              <Plus size={14} />
              <span>Log Progress</span>
            </button>
          </div>

          {/* Mobile Top Actions */}
          <div className="flex md:hidden items-center gap-2 font-mono">
            <Link
              href="/search"
              className="p-1.5 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 bg-[#F5F5F7] dark:bg-zinc-900"
              aria-label="Search"
            >
              <Search size={15} />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-full border border-slate-200 dark:border-zinc-800 text-[#1D1D1F] dark:text-white bg-[#F5F5F7] dark:bg-zinc-900 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-black px-6 py-6 space-y-4 font-mono animate-in slide-in-from-top duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
              <span className="text-xs text-slate-500 font-semibold uppercase">Appearance</span>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Link
                  href="/notifications"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-full border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 relative bg-[#F5F5F7] dark:bg-zinc-900"
                  aria-label="Notifications"
                >
                  <Bell size={15} />
                  {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 w-2 h-2 bg-[#0071E3] dark:bg-[#00D4FF] rounded-full ring-2 ring-white dark:ring-black animate-ping" />
                  )}
                </Link>
              </div>
            </div>

            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-sm font-semibold text-[#1D1D1F] dark:text-white hover:bg-[#F5F5F7] dark:hover:bg-zinc-900"
                >
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLogDrawerOpen(true);
                }}
                className="w-full py-3.5 rounded-2xl text-xs font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <Plus size={16} />
                <span>Log Build Progress</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Slide-out Raw Log Drawer */}
      <RawLogDrawer isOpen={logDrawerOpen} onClose={() => setLogDrawerOpen(false)} />
    </>
  );
};
