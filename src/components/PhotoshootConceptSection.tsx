import React, { useState } from 'react';
import { Camera, Copy, Check, Sliders, Aperture, Sun, Sparkles, Compass, UserCheck } from 'lucide-react';
import { BrandSystem, PhotoshootShot } from '../types';

interface PhotoshootConceptSectionProps {
  brand: BrandSystem;
}

export const PhotoshootConceptSection: React.FC<PhotoshootConceptSectionProps> = ({ brand }) => {
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const handleCopyPrompt = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPromptId(id);
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  return (
    <div className="space-y-8 pb-24 animate-slide-up">
      
      {/* Header Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="font-mono text-xs text-gold-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-gold-500/10 border border-gold-500/30">
              03 / Art Direction
            </span>
            <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
              Production Shot List
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 uppercase">
            Photoshoot Directives
          </h2>

          <p className="text-sm text-slate-300 font-sans mt-1">
            Complete photography specs, lighting setups, optics parameters, and copyable AI prompts.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-slate-300 bg-[#121418] px-4 py-3 rounded-2xl border border-white/10">
          <Compass className="w-4 h-4 text-gold-400" />
          <span>Camera Setup: Medium Format Digital & Studio Strobes</span>
        </div>
      </div>

      {/* Shots List Cards */}
      <div className="space-y-6">
        {brand.photoshootShots.map((shot, idx) => (
          <div
            key={shot.id}
            className="glass-card border border-white/10 hover:border-gold-500/50 rounded-3xl p-6 sm:p-8 space-y-6 transition-all duration-300 shadow-2xl"
          >
            
            {/* Shot Title Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-5 gap-3">
              <div className="flex items-center space-x-4">
                <span className="w-10 h-10 rounded-2xl bg-gold-500/10 text-gold-400 border border-gold-500/30 flex items-center justify-center font-mono font-bold text-sm">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-100">
                    {shot.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-sans mt-0.5">
                    {shot.description}
                  </p>
                </div>
              </div>

              <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold bg-[#14161B] text-gold-400 border border-white/10 uppercase">
                {shot.type}
              </span>
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              <div className="bg-[#0C0D10] p-5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-gold-400 text-xs font-mono uppercase font-bold">
                  <Sun className="w-4 h-4" />
                  <span>Lighting Specs</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1">
                  {shot.lighting}
                </p>
              </div>

              <div className="bg-[#0C0D10] p-5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-gold-400 text-xs font-mono uppercase font-bold">
                  <Aperture className="w-4 h-4" />
                  <span>Camera & Lens</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-mono pt-1">
                  {shot.cameraLens}
                </p>
              </div>

              <div className="bg-[#0C0D10] p-5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-gold-400 text-xs font-mono uppercase font-bold">
                  <Compass className="w-4 h-4" />
                  <span>Location & Props</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1">
                  {shot.propsLocation}
                </p>
              </div>

              <div className="bg-[#0C0D10] p-5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-gold-400 text-xs font-mono uppercase font-bold">
                  <UserCheck className="w-4 h-4" />
                  <span>Styling & Wardrobe</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1">
                  {shot.wardrobeStyling}
                </p>
              </div>

            </div>

            {/* AI Midjourney Prompt Box */}
            <div className="bg-[#0A0A0C] p-5 rounded-2xl border border-gold-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gold-400 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Generative Prompt (Midjourney v6 / DALL-E 3)</span>
                </span>

                <button
                  onClick={() => handleCopyPrompt(shot.aiPrompt, shot.id)}
                  className="flex items-center space-x-1.5 px-4 py-1.5 rounded-xl bg-gold-500 text-black text-xs font-mono font-bold uppercase tracking-wider hover:brightness-110 transition-all"
                >
                  {copiedPromptId === shot.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs font-mono text-slate-300 bg-[#121418] p-4 rounded-xl border border-white/10 select-all leading-relaxed">
                {shot.aiPrompt}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
