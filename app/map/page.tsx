'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Building2, Users, Compass, Globe } from 'lucide-react';

interface HubLocation {
  id: string;
  city: string;
  country: string;
  flag: string;
  lat: number;
  lng: number;
  builderCount: number;
  startupCount: number;
  topSectors: string[];
  featuredStartups: string[];
}

const HUBS: HubLocation[] = [
  {
    id: 'h1',
    city: 'Accra',
    country: 'Ghana',
    flag: '🇬🇭',
    lat: 5.6037,
    lng: -0.187,
    builderCount: 284,
    startupCount: 96,
    topSectors: ['Logistics', 'Fintech', 'AgriTech'],
    featuredStartups: ['FreightPulse', 'EcoHarvest']
  },
  {
    id: 'h2',
    city: 'Lagos',
    country: 'Nigeria',
    flag: '🇳🇬',
    lat: 6.5244,
    lng: 3.3792,
    builderCount: 612,
    startupCount: 210,
    topSectors: ['HealthTech', 'Fintech', 'CleanEnergy'],
    featuredStartups: ['MediReach Africa', 'NairaFlow']
  },
  {
    id: 'h3',
    city: 'Nairobi',
    country: 'Kenya',
    flag: '🇰🇪',
    lat: -1.2921,
    lng: 36.8219,
    builderCount: 420,
    startupCount: 145,
    topSectors: ['Solar Tech', 'Mobility', 'EdTech'],
    featuredStartups: ['SolarFrost', 'KiberaPay']
  },
  {
    id: 'h4',
    city: 'Johannesburg',
    country: 'South Africa',
    flag: '🇿🇦',
    lat: -26.2041,
    lng: 28.0473,
    builderCount: 310,
    startupCount: 108,
    topSectors: ['B2B SaaS', 'InsurTech', 'Crypto'],
    featuredStartups: ['PayVeda', 'KasiExpress']
  },
  {
    id: 'h5',
    city: 'Kigali',
    country: 'Rwanda',
    flag: '🇷🇼',
    lat: -1.9441,
    lng: 30.0619,
    builderCount: 140,
    startupCount: 48,
    topSectors: ['Drone Tech', 'GovTech', 'AI'],
    featuredStartups: ['KigaliGrid', 'HillsideAI']
  },
  {
    id: 'h6',
    city: 'Cairo',
    country: 'Egypt',
    flag: '🇪🇬',
    lat: 30.0444,
    lng: 31.2357,
    builderCount: 380,
    startupCount: 124,
    topSectors: ['E-commerce', 'Fintech', 'SupplyChain'],
    featuredStartups: ['NileCargo', 'PharaohPay']
  }
];

export default function AfricaBuilderMapPage() {
  const [selectedHub, setSelectedHub] = useState<HubLocation>(HUBS[0]);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-12 space-y-16 transition-colors">
      {/* Header */}
      <div className="space-y-4 border-b border-[#F5F5F7] dark:border-zinc-900 pb-12">
        <span className="font-mono text-xs text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-widest flex items-center gap-1.5 font-semibold">
          <Globe size={14} />
          Ecosystem Density Map
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold font-mono text-[#1D1D1F] dark:text-white tracking-tight">
          Africa Builder Map<span className="text-[#0071E3] dark:text-[#00D4FF]">.</span>
        </h1>
        <p className="text-base text-slate-500 dark:text-zinc-400 max-w-2xl font-sans">
          Interactive mapping of tech hubs, startup density, and builder communities across the African continent.
        </p>
      </div>

      {/* Grid Layout: Hub Cards + Selected Hub Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Hub Selector Cards Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="font-mono text-xs text-slate-500 dark:text-zinc-500 uppercase tracking-wider pb-2">
            Select Tech Hub ({HUBS.length} Primary Nodes)
          </div>
          <div className="space-y-3">
            {HUBS.map((hub) => {
              const isSelected = selectedHub.id === hub.id;
              return (
                <button
                  key={hub.id}
                  onClick={() => setSelectedHub(hub)}
                  className={`w-full p-5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between font-mono ${
                    isSelected
                      ? 'bg-[#0071E3] dark:bg-[#00D4FF] border-transparent text-white dark:text-black shadow-xs font-bold'
                      : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-[#1D1D1F] dark:text-zinc-300 hover:border-[#0071E3] dark:hover:border-[#00D4FF]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{hub.flag}</span>
                    <div>
                      <div className="font-bold text-sm">{hub.city}, {hub.country}</div>
                      <div className={`text-xs ${isSelected ? 'text-white/80 dark:text-black/80' : 'text-slate-500 dark:text-zinc-400'}`}>
                        {hub.builderCount} Builders • {hub.startupCount} Startups
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-bold ${isSelected ? 'text-white dark:text-black' : 'text-slate-400 dark:text-zinc-500'}`}>
                    {isSelected ? 'Active' : 'Inspect →'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Hub Detail View */}
        <div className="lg:col-span-7 p-8 sm:p-12 rounded-3xl bg-[#F5F5F7] dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-6 font-mono">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{selectedHub.flag}</span>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] dark:text-white">
                  {selectedHub.city}, {selectedHub.country}
                </h2>
                <div className="text-xs text-slate-500 dark:text-zinc-400">
                  Coordinates: {selectedHub.lat}° N, {selectedHub.lng}° E
                </div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#0071E3]/10 dark:bg-[#00D4FF]/10 text-[#0071E3] dark:text-[#00D4FF] text-xs font-bold">
              Hub Density Rank #1
            </span>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-4 font-mono">
            <div className="p-4 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800">
              <div className="text-xs text-slate-500 dark:text-zinc-400">Active Builders</div>
              <div className="text-2xl font-extrabold text-[#1D1D1F] dark:text-white mt-1">
                {selectedHub.builderCount}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800">
              <div className="text-xs text-slate-500 dark:text-zinc-400">Tracked Startups</div>
              <div className="text-2xl font-extrabold text-[#0071E3] dark:text-[#00D4FF] mt-1">
                {selectedHub.startupCount}
              </div>
            </div>
          </div>

          {/* Top Sectors */}
          <div className="space-y-3 font-mono">
            <div className="text-xs text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
              Dominant Tech Sectors
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedHub.topSectors.map((sector) => (
                <span key={sector} className="px-3 py-1.5 rounded-full bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 text-xs text-[#1D1D1F] dark:text-white font-bold">
                  {sector}
                </span>
              ))}
            </div>
          </div>

          {/* Featured Startups */}
          <div className="space-y-3 font-mono">
            <div className="text-xs text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
              Featured Regional Ventures
            </div>
            <div className="space-y-2">
              {selectedHub.featuredStartups.map((st) => (
                <div key={st} className="p-3.5 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1D1D1F] dark:text-white">{st}</span>
                  <Link href="/startups" className="text-[#0071E3] dark:text-[#00D4FF] hover:underline font-bold">
                    View Venture →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Hub Action */}
          <div className="pt-4 border-t border-slate-200 dark:border-zinc-800 flex justify-end">
            <Link
              href={`/builders?country=${selectedHub.country}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono font-bold bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black hover:opacity-90 transition-all cursor-pointer"
            >
              <span>Browse All {selectedHub.city} Builders</span>
              <Compass size={14} />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
