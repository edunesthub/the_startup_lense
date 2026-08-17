'use client';

import React, { useState } from 'react';

export const LensContactFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
    }
  };

  return (
    <footer id="contact" className="w-full bg-white pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-6 sm:px-12 space-y-20">
        {/* Contact Form Section */}
        <div className="space-y-8">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#86868B]">
              Inquiries
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1D1D1F] tracking-tight">
              Connect with Optics Lab<span className="text-[#0071E3]">.</span>
            </h2>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-[#F5F5F7] text-center space-y-3">
              <h3 className="text-lg font-bold text-[#1D1D1F]">Inquiry Submitted</h3>
              <p className="text-xs text-[#86868B]">
                Thank you, {name}. Our optical engineers will respond within 24 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#1D1D1F]">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-4 text-sm bg-[#F5F5F7] border border-transparent rounded-xl text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:bg-white focus:border-[#0071E3] transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-[#1D1D1F]">Email</label>
                <input
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 text-sm bg-[#F5F5F7] border border-transparent rounded-xl text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:bg-white focus:border-[#0071E3] transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-[#1D1D1F]">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your optics requirement or production inquiry..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-4 text-sm bg-[#F5F5F7] border border-transparent rounded-xl text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:bg-white focus:border-[#0071E3] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl text-sm font-semibold bg-[#0071E3] text-white hover:bg-[#0077ED] transition-all cursor-pointer shadow-sm"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>

        {/* Minimal Footer Divider & Links */}
        <div className="pt-12 border-t border-[#F5F5F7] space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#86868B] lowercase">
            {/* Minimal Links */}
            <div className="flex items-center gap-6">
              <a href="#collections" className="hover:text-[#1D1D1F] transition-colors">collections</a>
              <a href="#optics" className="hover:text-[#1D1D1F] transition-colors">craft</a>
              <a href="#story" className="hover:text-[#1D1D1F] transition-colors">support</a>
              <a href="#contact" className="hover:text-[#1D1D1F] transition-colors">privacy</a>
            </div>

            {/* Lowercase Social Handles */}
            <div className="flex items-center gap-6">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#0071E3] transition-colors">
                @lens.optics
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#0071E3] transition-colors">
                x.com/lens
              </a>
            </div>
          </div>

          <div className="text-center sm:text-left text-[11px] text-[#86868B] font-mono">
            © {new Date().getFullYear()} lens optical systems inc. all rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
