'use client';

import React, { useState } from 'react';
import useRouter from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Sparkles, ArrowRight, Check, Building2, User, Rocket } from 'lucide-react';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [country, setCountry] = useState('Ghana');
  const [city, setCity] = useState('Accra');
  const [startupName, setStartupName] = useState('');
  const [tagline, setTagline] = useState('');
  const [stage, setStage] = useState<'Idea' | 'MVP' | 'Launched'>('MVP');
  const [milestone, setMilestone] = useState('');
  const [completed, setCompleted] = useState(false);

  const countries = ['Ghana', 'Nigeria', 'Kenya', 'South Africa', 'Rwanda', 'Egypt', 'Uganda'];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setCompleted(true);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-8 py-4">
      {/* Brand Header */}
      <div className="text-center space-y-3">
        <BrandLogo variant="auto" size="lg" />
        <h1 className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
          Join the African Builder Network
        </h1>
        <p className="text-xs text-slate-500">
          Step {step} of 3 — Document your build journey in real time.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-[#00D4FF] h-full transition-all duration-300"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {!completed ? (
        <form onSubmit={handleNext} className="p-6 sm:p-8 bg-white dark:bg-[#121826] border border-slate-200/80 dark:border-slate-800/80 rounded-3xl space-y-6 shadow-md">
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-sm font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
                <User size={18} className="text-[#00D4FF]" />
                <span>1. Builder Identity</span>
              </div>

              <div>
                <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kwame Mensah"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full mt-1.5 p-3 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]"
                />
              </div>

              <div>
                <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">Username</label>
                <div className="flex items-center mt-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 text-xs font-mono text-slate-400">
                  <span>tsl.africa/builders/</span>
                  <input
                    type="text"
                    required
                    placeholder="kwame_mensah"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, '_'))}
                    className="w-full p-3 bg-transparent text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">Country</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full mt-1.5 p-3 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]"
                  >
                    {countries.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">City Hub</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Accra"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full mt-1.5 p-3 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-sm font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
                <Building2 size={18} className="text-[#00D4FF]" />
                <span>2. What are you building?</span>
              </div>

              <div>
                <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">Startup / Project Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SolarGrid Africa"
                  value={startupName}
                  onChange={(e) => setStartupName(e.target.value)}
                  className="w-full mt-1.5 p-3 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]"
                />
              </div>

              <div>
                <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">What stage are you at?</label>
                <div className="grid grid-cols-3 gap-2 mt-1.5">
                  {(['Idea', 'MVP', 'Launched'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStage(st)}
                      className={`py-2.5 px-3 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer ${
                        stage === st
                          ? 'bg-[#00D4FF] text-slate-950 border-[#00D4FF]'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">One-Line Pitch / Tagline</label>
                <input
                  type="text"
                  required
                  placeholder="Decentralized micro-grids for rural businesses."
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full mt-1.5 p-3 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-sm font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
                <Rocket size={18} className="text-[#00D4FF]" />
                <span>3. First Journey Milestone</span>
              </div>

              <p className="text-xs text-slate-500">
                What milestone did you achieve recently or are actively working on?
              </p>

              <div>
                <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">Recent Milestone Update</label>
                <textarea
                  required
                  rows={4}
                  placeholder="e.g. Shipped our initial prototype to 10 beta testers in Kumasi."
                  value={milestone}
                  onChange={(e) => setMilestone(e.target.value)}
                  className="w-full mt-1.5 p-3 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]"
                />
              </div>
            </div>
          )}

          <div className="flex justify-between items-center pt-2">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                Back
              </button>
            ) : <span />}
            <Button variant="sea" size="md" type="submit" rightIcon={<ArrowRight size={16} />}>
              {step === 3 ? 'Complete Setup' : 'Continue'}
            </Button>
          </div>
        </form>
      ) : (
        <div className="p-8 bg-white dark:bg-[#121826] border border-slate-200/80 dark:border-slate-800/80 rounded-3xl text-center space-y-6 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] flex items-center justify-center mx-auto">
            <Check size={32} />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-mono text-slate-900 dark:text-white">Profile Created!</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Welcome to TSL, <span className="font-semibold text-slate-900 dark:text-white">{name}</span>! Your builder profile and startup page for <span className="font-semibold text-[#00D4FF]">{startupName}</span> are now live.
            </p>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <Link href={`/builders/kofi_ansah`}>
              <Button variant="sea" size="lg" className="w-full">
                View Your Profile & Journey
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="md" className="w-full">
                Explore Discovery Feed
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
