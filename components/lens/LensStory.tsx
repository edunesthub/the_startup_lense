'use client';

import React from 'react';

export const LensStory: React.FC = () => {
  return (
    <section id="story" className="w-full py-28 sm:py-40 bg-[#F5F5F7]">
      <div className="max-w-3xl mx-auto px-6 sm:px-12 text-center space-y-8">
        <span className="text-xs font-semibold tracking-widest uppercase text-[#86868B]">
          Our Craft & Philosophy
        </span>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D1D1F] tracking-tight leading-tight">
          Crafted for those who demand absolute light truth<span className="text-[#0071E3]">.</span>
        </h2>

        <div className="space-y-6 text-base sm:text-lg text-[#86868B] font-normal leading-relaxed text-justify sm:text-center">
          <p>
            At LENS, we believe optical design is an exact science executed with artistic reverence. Every element is ground from ultra-pure fluorite crystals, hand-polished to sub-nanometer tolerance, and multi-coated with anti-reflective vacuum deposits.
          </p>
          <p>
            We do not manufacture mass-market glass. We engineer limited optical instruments for cinematographers, photographers, and visionaries who understand that true image clarity cannot be synthesized in software — it must pass pure through glass.
          </p>
        </div>
      </div>
    </section>
  );
};
