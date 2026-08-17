'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';

interface BrandLogoProps {
  variant?: 'black' | 'white' | 'auto';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'auto',
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const { theme } = useTheme();

  const isDark = variant === 'white' || (variant === 'auto' && theme === 'dark');
  const logoSrc = isDark
    ? '/assets/brand/tsl-logo-white.png'
    : '/assets/brand/tsl-logo-black.png';

  // Bold Prominent Logo Heights filling the navbar container height
  const sizeClasses = {
    sm: 'h-10 sm:h-12',  // 40px mobile / 48px desktop
    md: 'h-12 sm:h-14',  // 48px mobile / 56px desktop (Fills 56px/64px navbar prominently)
    lg: 'h-14 sm:h-16',  // 56px mobile / 64px desktop (Footer)
  }[size];

  return (
    <Link
      href="/"
      className={`inline-flex items-center transition-transform hover:opacity-90 active:scale-98 shrink-0 ${className}`}
      title="TSL Platform — The Startup Lense"
    >
      <img
        src={logoSrc}
        alt="TSL — The Startup Lense Logo"
        className={`${sizeClasses} w-auto object-contain object-left block py-0.5`}
      />
    </Link>
  );
};
