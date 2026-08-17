import React from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isVerified?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'md',
  isVerified = false,
  className = ''
}) => {
  let sizePx = 40;
  let checkSize = 14;

  if (size === 'sm') {
    sizePx = 32;
    checkSize = 12;
  } else if (size === 'md') {
    sizePx = 44;
    checkSize = 15;
  } else if (size === 'lg') {
    sizePx = 64;
    checkSize = 18;
  } else if (size === 'xl') {
    sizePx = 96;
    checkSize = 22;
  }

  return (
    <div className={`relative inline-block shrink-0 ${className}`} style={{ width: sizePx, height: sizePx }}>
      <Image
        src={src}
        alt={alt}
        width={sizePx}
        height={sizePx}
        className="rounded-full object-cover border-2 border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800"
      />
      {isVerified && (
        <div className="absolute -bottom-0.5 -right-0.5 bg-white dark:bg-slate-900 rounded-full text-[#00D4FF] p-0.5 shadow-sm">
          <CheckCircle2 size={checkSize} className="fill-[#00D4FF] text-slate-900 dark:text-slate-950" />
        </div>
      )}
    </div>
  );
};
