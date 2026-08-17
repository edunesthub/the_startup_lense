'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export const LensNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md border-b border-[#F5F5F7]' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-12 h-20 flex items-center justify-between">
        {/* Minimal Logo */}
        <Link href="/" className="font-bold text-xl tracking-tighter text-[#1D1D1F] font-mono">
          LENS<span className="text-[#0071E3]">.</span>
        </Link>

        {/* 4 Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-[#1D1D1F]">
          <a href="#collections" className="hover:text-[#0071E3] transition-colors">
            Collections
          </a>
          <a href="#optics" className="hover:text-[#0071E3] transition-colors">
            Optics
          </a>
          <a href="#story" className="hover:text-[#0071E3] transition-colors">
            Story
          </a>
          <a href="#contact" className="hover:text-[#0071E3] transition-colors">
            Contact
          </a>
        </nav>

        {/* Primary CTA */}
        <div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold bg-[#0071E3] text-white hover:bg-[#0077ED] transition-all shadow-sm"
          >
            Reserve Lens
          </a>
        </div>
      </div>
    </header>
  );
};
