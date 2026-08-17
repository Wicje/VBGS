import React, { useState } from 'react';
import { Type, CheckCircle2, XCircle, Copy, Check, MessageSquare, Quote, FileText } from 'lucide-react';
import { BrandSystem } from '../types';

interface BrandVoiceSectionProps {
  brand: BrandSystem;
}

export const BrandVoiceSection: React.FC<BrandVoiceSectionProps> = ({ brand }) => {
  const [copiedTagline, setCopiedTagline] = useState<string | null>(null);

  const handleCopyTagline = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTagline(text);
    setTimeout(() => setCopiedTagline(null), 2000);
  };

  const { brandVoice } = brand;

  return (
    <div className="space-y-8 pb-24 animate-slide-up">
      
      {/* Header Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="font-mono text-xs text-gold-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-gold-500/10 border border-gold-500/30">
              04 / Brand Voice & Type
            </span>
            <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
              Editorial Guidelines
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 uppercase">
            Identity & Typography
          </h2>

          <p className="text-sm text-slate-300 font-sans mt-1">
            Brand personality DNA, copywriting manifestos, typography pairing rules, and taglines.
          </p>
        </div>
      </div>

      {/* Personality Pillars & Manifesto */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Personality Traits */}
        <div className="md:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-5 shadow-2xl">
          <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block">
            Brand Identity Pillars
          </span>
          <h3 className="font-serif text-2xl font-bold text-slate-100">
            Personality Matrix
          </h3>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {brandVoice.personalityTraits.map((trait, i) => (
              <span
                key={i}
                className="px-3.5 py-2 rounded-xl text-xs font-mono font-bold bg-[#14161B] text-gold-400 border border-gold-500/30 uppercase tracking-wider"
              >
                ✦ {trait}
              </span>
            ))}
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-sans pt-4 border-t border-white/10">
            {brandVoice.toneDescription}
          </p>
        </div>

        {/* Brand Manifesto */}
        <div className="md:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center space-x-2 text-gold-400 mb-4">
              <Quote className="w-6 h-6" />
              <span className="text-xs font-mono uppercase tracking-widest font-bold">
                Editorial Brand Manifesto
              </span>
            </div>

            <blockquote className="font-serif text-xl italic text-slate-200 leading-relaxed pl-5 border-l-2 border-gold-400">
              "{brandVoice.sampleCopy.brandManifesto}"
            </blockquote>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Primary Tagline:</span>
            <span className="text-gold-400 font-bold">
              {brandVoice.taglineIdeas[0]}
            </span>
          </div>
        </div>

      </div>

      {/* Do's and Don'ts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* DO's */}
        <div className="bg-[#0C0E12] p-6 sm:p-8 rounded-3xl border border-emerald-500/30 space-y-4 shadow-2xl">
          <div className="flex items-center space-x-3 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
            <h3 className="font-serif text-xl font-bold uppercase tracking-wider text-slate-100">
              Visual & Copy DO'S
            </h3>
          </div>
          <ul className="space-y-3.5">
            {brandVoice.dos.map((item, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-xs text-slate-300">
                <span className="text-emerald-400 font-mono font-bold">•</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* DON'TS */}
        <div className="bg-[#0C0E12] p-6 sm:p-8 rounded-3xl border border-rose-500/30 space-y-4 shadow-2xl">
          <div className="flex items-center space-x-3 text-rose-400">
            <XCircle className="w-6 h-6" />
            <h3 className="font-serif text-xl font-bold uppercase tracking-wider text-slate-100">
              Visual & Copy DON'TS
            </h3>
          </div>
          <ul className="space-y-3.5">
            {brandVoice.donts.map((item, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-xs text-slate-300">
                <span className="text-rose-400 font-mono font-bold">•</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Typography Hierarchy Playground */}
      <div className="glass-card p-6 sm:p-10 rounded-3xl border border-white/10 space-y-6 shadow-2xl">
        <div className="flex items-center space-x-3 border-b border-white/10 pb-5">
          <Type className="w-6 h-6 text-gold-400" />
          <div>
            <h3 className="font-serif text-2xl font-bold text-slate-100">
              Typography Pairings & Hierarchy
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Live Google Fonts pairing hierarchy specs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Primary Display */}
          <div className="bg-[#0A0A0C] p-6 rounded-2xl border border-white/10 space-y-3">
            <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block">
              Primary Display Heading
            </span>
            <div className="font-mono text-xs text-slate-200 font-bold">
              {brandVoice.typography.headingFont}
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              {brandVoice.typography.headingStyle}
            </p>

            <div className="pt-4 border-t border-white/10">
              <span className="font-serif text-3xl font-bold text-slate-100 block">
                {brandVoice.typography.sampleHeadline}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="bg-[#0A0A0C] p-6 rounded-2xl border border-white/10 space-y-3">
            <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block">
              Body & Interface Copy
            </span>
            <div className="font-mono text-xs text-slate-200 font-bold">
              {brandVoice.typography.bodyFont}
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              {brandVoice.typography.bodyStyle}
            </p>

            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {brandVoice.typography.sampleBody}
              </p>
            </div>
          </div>

          {/* Accent */}
          <div className="bg-[#0A0A0C] p-6 rounded-2xl border border-white/10 space-y-3">
            <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block">
              Accent Quotation Font
            </span>
            <div className="font-mono text-xs text-slate-200 font-bold">
              {brandVoice.typography.accentFont}
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              {brandVoice.typography.accentStyle}
            </p>

            <div className="pt-4 border-t border-white/10">
              <span className="font-serif italic text-xl text-gold-400 block">
                "{brandVoice.taglineIdeas[1] || brandVoice.taglineIdeas[0]}"
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Taglines Box */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
        <h3 className="font-serif text-xl font-bold text-slate-100 uppercase tracking-wider">
          Curated Taglines
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {brandVoice.taglineIdeas.map((tagline, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-4 rounded-2xl bg-[#0A0A0C] border border-white/10 hover:border-gold-500/50 transition-colors"
            >
              <span className="text-xs font-serif font-semibold text-slate-200">
                "{tagline}"
              </span>
              <button
                onClick={() => handleCopyTagline(tagline)}
                className="p-2 rounded-xl bg-white/5 hover:bg-gold-500 hover:text-black text-slate-300 text-xs transition-colors"
                title="Copy Tagline"
              >
                {copiedTagline === tagline ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
