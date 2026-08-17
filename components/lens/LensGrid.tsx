'use client';

import React from 'react';
import Image from 'next/image';

interface LensProduct {
  id: string;
  name: string;
  category: string;
  image: string;
  specs: {
    focalLength: string;
    aperture: string;
    elements: string;
    weight: string;
  };
  description: string;
}

const PRODUCTS: LensProduct[] = [
  {
    id: 'l1',
    name: 'Apex 50mm f/1.2 Prime',
    category: 'Standard Prime Optics',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    specs: {
      focalLength: '50mm',
      aperture: 'f/1.2 - f/16',
      elements: '14 Elements in 10 Groups',
      weight: '680g'
    },
    description: 'Razor-sharp edge-to-edge optical clarity with zero chromatic aberration at full aperture.'
  },
  {
    id: 'l2',
    name: 'Nocturne 35mm f/0.95',
    category: 'Ultra-Fast Cine Series',
    image: 'https://images.unsplash.com/photo-1607462109225-6b64ae2dd3cb?auto=format&fit=crop&w=800&q=80',
    specs: {
      focalLength: '35mm',
      aperture: 'f/0.95 - f/16',
      elements: '16 Elements in 11 Groups',
      weight: '840g'
    },
    description: 'Crafted with fluorite glass elements for extraordinary low-light performance and creamy falloff.'
  },
  {
    id: 'l3',
    name: 'Spectrum 85mm f/1.4 Portrait',
    category: 'Telephoto Prime',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
    specs: {
      focalLength: '85mm',
      aperture: 'f/1.4 - f/22',
      elements: '12 Elements in 9 Groups',
      weight: '720g'
    },
    description: 'Designed specifically for portraiture with silky smooth bokeh rendering and high micro-contrast.'
  }
];

export const LensGrid: React.FC = () => {
  return (
    <section id="collections" className="w-full py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 space-y-16">
        {/* Section Title */}
        <div className="space-y-3">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#86868B]">
            Optics Lineup
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D1D1F] tracking-tight">
            Engineered Collections<span className="text-[#0071E3]">.</span>
          </h2>
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16">
          {PRODUCTS.map((lens) => (
            <div key={lens.id} className="group space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Large Product Photo */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F5F5F7]">
                  <Image
                    src={lens.image}
                    alt={lens.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover img-zoom"
                  />
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-medium text-[#86868B] uppercase tracking-wider">
                    {lens.category}
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight group-hover:text-[#0071E3] transition-colors">
                    {lens.name}
                  </h3>
                  <p className="text-xs text-[#86868B] leading-relaxed">
                    {lens.description}
                  </p>
                </div>

                {/* Tech Specs */}
                <div className="py-3 border-t border-b border-[#F5F5F7] grid grid-cols-2 gap-3 text-xs font-mono text-[#1D1D1F]">
                  <div>
                    <span className="text-[#86868B] block text-[10px] uppercase">Focal Length</span>
                    <span className="font-semibold">{lens.specs.focalLength}</span>
                  </div>
                  <div>
                    <span className="text-[#86868B] block text-[10px] uppercase">Aperture</span>
                    <span className="font-semibold">{lens.specs.aperture}</span>
                  </div>
                </div>
              </div>

              {/* Flat Learn More Link */}
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
                >
                  <span>Learn More</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
