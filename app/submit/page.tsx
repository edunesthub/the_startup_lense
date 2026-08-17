'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { PlusCircle, CheckCircle2, Upload, Sparkles } from 'lucide-react';

export default function SubmitPage() {
  const [submissionType, setSubmissionType] = useState<'story' | 'startup' | 'update'>('story');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [details, setDetails] = useState('');
  const [category, setCategory] = useState('Founder Story');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !details || !email) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full py-10 sm:py-16 space-y-8 transition-colors">
      {/* Header */}
      <div className="space-y-2 border-b border-[#F5F5F7] dark:border-zinc-900 pb-6">
        <span className="font-mono text-xs font-bold text-[#0071E3] dark:text-[#00D4FF] uppercase tracking-widest flex items-center gap-1.5">
          <Sparkles size={14} />
          Ecosystem Submission
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-mono text-[#1D1D1F] dark:text-white flex items-center gap-3 tracking-tight">
          <span>Submit Story or Startup</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 font-sans max-w-xl">
          Document your progress while you are still building. Submitted stories and startups appear on the TSL discovery feed.
        </p>
      </div>

      {/* Form Container */}
      <div className="max-w-2xl">
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl space-y-6 shadow-md font-mono">
          {/* Type Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-slate-500 dark:text-zinc-400">What are you submitting?</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'story', label: 'Raw Story' },
                { id: 'startup', label: 'Startup Profile' },
                { id: 'update', label: 'Progress Update' }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSubmissionType(t.id as any)}
                  className={`py-2.5 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    submissionType === t.id
                      ? 'bg-[#0071E3] dark:bg-[#00D4FF] text-white dark:text-black border-transparent font-bold'
                      : 'bg-[#F5F5F7] dark:bg-zinc-800/60 border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-[#1D1D1F] dark:text-white">Submitter Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Kofi Ansah"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1.5 p-3 text-xs bg-[#F5F5F7] dark:bg-black/60 border border-slate-200 dark:border-zinc-800 rounded-xl text-[#1D1D1F] dark:text-white focus:outline-none focus:border-[#0071E3] dark:focus:border-[#00D4FF]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#1D1D1F] dark:text-white">Email Address</label>
              <input
                type="email"
                required
                placeholder="kofi@freightpulse.africa"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1.5 p-3 text-xs bg-[#F5F5F7] dark:bg-black/60 border border-slate-200 dark:border-zinc-800 rounded-xl text-[#1D1D1F] dark:text-white focus:outline-none focus:border-[#0071E3] dark:focus:border-[#00D4FF]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#1D1D1F] dark:text-white">Title / Headline</label>
              <input
                type="text"
                required
                placeholder="e.g. How we closed our first 45 cargo pilots in Tema Port"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full mt-1.5 p-3 text-xs bg-[#F5F5F7] dark:bg-black/60 border border-slate-200 dark:border-zinc-800 rounded-xl text-[#1D1D1F] dark:text-white focus:outline-none focus:border-[#0071E3] dark:focus:border-[#00D4FF]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#1D1D1F] dark:text-white">One-Line Summary</label>
              <input
                type="text"
                placeholder="Brief summary for discovery card preview"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full mt-1.5 p-3 text-xs bg-[#F5F5F7] dark:bg-black/60 border border-slate-200 dark:border-zinc-800 rounded-xl text-[#1D1D1F] dark:text-white focus:outline-none focus:border-[#0071E3] dark:focus:border-[#00D4FF]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#1D1D1F] dark:text-white">Detailed Story / Progress Log</label>
              <textarea
                required
                rows={6}
                placeholder="Share your raw experiences, challenges, lessons learned, and progress metrics..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full mt-1.5 p-3.5 text-xs bg-[#F5F5F7] dark:bg-black/60 border border-slate-200 dark:border-zinc-800 rounded-xl text-[#1D1D1F] dark:text-white focus:outline-none focus:border-[#0071E3] dark:focus:border-[#00D4FF] font-sans"
              />
            </div>

            {/* Media placeholder */}
            <div className="p-4 border-2 border-dashed border-slate-200 dark:border-zinc-800 rounded-2xl text-center space-y-1">
              <Upload size={20} className="mx-auto text-[#0071E3] dark:text-[#00D4FF]" />
              <div className="text-xs font-semibold text-[#1D1D1F] dark:text-white">Attach cover image or product screenshot</div>
              <div className="text-[10px] text-slate-400 font-mono">PNG, JPG or WebP up to 10MB</div>
            </div>
          </div>

          <Button variant="sea" size="lg" type="submit" className="w-full">
            Submit to TSL Discovery Feed
          </Button>
        </form>
      </div>

      {/* Success Modal */}
      <Modal isOpen={submitted} onClose={() => setSubmitted(false)} title="Submission Received" maxWidth="sm">
        <div className="text-center space-y-4 py-2 font-mono">
          <CheckCircle2 size={48} className="mx-auto text-[#0071E3] dark:text-[#00D4FF]" />
          <h3 className="text-lg font-bold text-[#1D1D1F] dark:text-white">Story Submitted!</h3>
          <p className="text-xs text-slate-600 dark:text-zinc-400 font-sans leading-relaxed">
            Thank you <span className="font-semibold">{name}</span>. Your submission has been received and will be reviewed for publication on the TSL discovery feed.
          </p>
          <Button variant="sea" size="sm" onClick={() => setSubmitted(false)} className="w-full">
            Done
          </Button>
        </div>
      </Modal>
    </div>
  );
}
