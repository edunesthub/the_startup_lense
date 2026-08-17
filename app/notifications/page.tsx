'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MOCK_NOTIFICATIONS } from '@/data/mockData';
import { NotificationItem } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Bell, Check, Trash2 } from 'lucide-react';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearNotification = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filteredNotifications = notifications.filter((n) => (filter === 'unread' ? !n.read : true));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-12 w-full py-8 sm:py-12 space-y-6 font-mono transition-colors">
      
      {/* Ultra-Minimal Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800/80 pb-5">
        <div className="flex items-center gap-2.5">
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight">
            Notifications
          </h1>
          {unreadCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black text-[11px] font-bold">
              {unreadCount}
            </span>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <Check size={14} />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* Minimal Filter Pills */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
            filter === 'all'
              ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black'
              : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white'
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
            filter === 'unread'
              ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black'
              : 'bg-[#F5F5F7] dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white'
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Lightweight Minimal Notification Stream */}
      {filteredNotifications.length === 0 ? (
        <div className="text-center py-16 p-6 bg-[#F5F5F7]/60 dark:bg-zinc-900/40 rounded-2xl border border-dashed border-slate-200 dark:border-zinc-800 space-y-2">
          <Bell size={28} className="mx-auto text-slate-400 dark:text-zinc-500 mb-1" />
          <div className="text-xs font-bold text-[#1D1D1F] dark:text-white">All clear</div>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-sans">No unread activity notifications.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredNotifications.map((notif) => (
            <Link
              key={notif.id}
              href={notif.actionUrl || '#'}
              className={`group block p-3.5 sm:p-4 rounded-2xl border transition-all ${
                notif.read
                  ? 'bg-white dark:bg-zinc-900/60 border-slate-200/70 dark:border-zinc-800/70 hover:border-[#0071E3]/40 dark:hover:border-[#00D4FF]/40'
                  : 'bg-[#F5F5F7] dark:bg-zinc-900 border-[#0071E3]/30 dark:border-[#00D4FF]/30 shadow-xs'
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Avatar */}
                {notif.actorAvatar ? (
                  <Avatar src={notif.actorAvatar} alt="Actor" size="sm" className="shrink-0 mt-0.5" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 flex items-center justify-center text-[#0071E3] dark:text-[#00D4FF] shrink-0 mt-0.5">
                    <Bell size={14} />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-xs sm:text-sm text-[#1D1D1F] dark:text-white truncate group-hover:text-[#0071E3] dark:group-hover:text-[#00D4FF] transition-colors">
                      {notif.title}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono shrink-0">
                      {notif.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-zinc-300 font-sans leading-relaxed line-clamp-2">
                    {notif.message}
                  </p>
                </div>

                {/* Right Status Actions */}
                <div className="flex items-center gap-2 shrink-0 pt-0.5">
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-[#0071E3] dark:bg-[#00D4FF]" />
                  )}
                  <button
                    onClick={(e) => clearNotification(notif.id, e)}
                    className="text-slate-300 dark:text-zinc-700 hover:text-rose-500 transition-colors p-1 cursor-pointer"
                    title="Dismiss"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
