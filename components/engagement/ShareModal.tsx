'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Copy, Check, Share2, Globe } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, title, url }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share Builder Profile / Story" maxWidth="sm">
      <div className="space-y-4">
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Share <span className="font-semibold text-slate-900 dark:text-white">"{title}"</span> with your builder network:
        </p>

        <div className="flex items-center gap-2 p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
          <input
            type="text"
            readOnly
            value={url}
            className="w-full bg-transparent text-xs font-mono text-slate-700 dark:text-slate-300 focus:outline-none"
          />
          <Button variant="sea" size="sm" onClick={handleCopy} leftIcon={copied ? <Check size={13} /> : <Copy size={13} />}>
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#00D4FF] hover:text-[#00D4FF] transition-all text-xs font-medium"
          >
            <Globe size={15} />
            <span>X (Twitter)</span>
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#00D4FF] hover:text-[#00D4FF] transition-all text-xs font-medium"
          >
            <Share2 size={15} />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </Modal>
  );
};
