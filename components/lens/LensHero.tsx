'use client';

import React from 'react';
import Image from 'next/image';

export const LensHero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center bg-white overflow-hidden py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Typography & Hero Text */}
        <div className="lg:col-span-6 space-y-8 animate-fade-in z-10">
          <div className="space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#86868B]">
              Optical Systems & Innovation
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#1D1D1F] tracking-tight leading-[1.08]">
              Precision Beyond Sight<span className="text-[#0071E3]">.</span>
            </h1>
          </div>

          <p className="text-lg sm:text-xl text-[#86868B] font-normal leading-relaxed max-w-xl">
            Engineered with razor-sharp clarity and relentless optical perfection for uncompromising creators.
          </p>

          <div className="pt-2">
            <a
              href="#collections"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold bg-[#0071E3] text-white hover:bg-[#0077ED] transition-all shadow-sm"
            >
              Explore Collections
            </a>
          </div>
        </div>

        {/* Right Full-Bleed Macro Lens Visual */}
        <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden bg-[#F5F5F7]">
          <Image
            src="https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=1200&q=80"
            alt="Precision Optical Lens Macro Shot"
            fill
            priority
            className="object-cover img-zoom"
          />
        </div>
      </div>
    </section>
  );
};
