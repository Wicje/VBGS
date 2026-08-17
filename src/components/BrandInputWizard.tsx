import React, { useState } from 'react';
import { X, Sparkles, Sliders, Wand2, ArrowRight } from 'lucide-react';
import { CustomBrandParams } from '../utils/aiBrandEngine';

interface BrandInputWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onSynthesize: (params: CustomBrandParams) => void;
}

export const BrandInputWizard: React.FC<BrandInputWizardProps> = ({
  isOpen,
  onClose,
  onSynthesize,
}) => {
  const [brandName, setBrandName] = useState('Vanderbilt Atelier');
  const [brandVoiceText, setBrandVoiceText] = useState(
    'A heritage luxury horology house blending vintage Swiss mechanical mastery with quiet old-money aesthetic. Designed for ultra-high-net-worth connoisseurs.'
  );
  const [industry, setIndustry] = useState('Luxury Horology & Timepieces');
  const [targetAudience, setTargetAudience] = useState('Discerning Collectors & Estate Heirloom Patrons');
  
  const [formality, setFormality] = useState(85);
  const [heritageVsFuture, setHeritageVsFuture] = useState(20);
  const [boldness, setBoldness] = useState(35);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSynthesize({
      brandName,
      brandVoiceText,
      industry,
      targetAudience,
      formality,
      heritageVsFuture,
      boldness,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-luxury-charcoal border border-gold-500/30 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-luxury max-h-[90vh] overflow-y-auto relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-100 p-2 rounded-lg hover:bg-luxury-card transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
            <Wand2 className="w-5 h-5 text-gold-400" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-100">
              Brand Voice Synthesizer
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              Feed your brand parameters to synthesize a bespoke aesthetic, moodboard & color system.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Brand Name & Industry */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Brand / House Name
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Atelier Valois"
                className="w-full bg-luxury-black border border-luxury-border focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Industry / Category
              </label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Fine Jewelry, Resortwear, High Hospitality"
                className="w-full bg-luxury-black border border-luxury-border focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors"
              />
            </div>
          </div>

          {/* Brand Voice Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Brand Voice & Aesthetic Vision
            </label>
            <textarea
              rows={3}
              value={brandVoiceText}
              onChange={(e) => setBrandVoiceText(e.target.value)}
              placeholder="Describe your brand tone, values, visual references, and emotional impression..."
              className="w-full bg-luxury-black border border-luxury-border focus:border-gold-500 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors resize-none"
              required
            />
          </div>

          {/* Target Audience */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Target Clientele / Audience Profile
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. Next-gen tech founders, art collectors, equestrian luxury enthusiasts"
              className="w-full bg-luxury-black border border-luxury-border focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors"
            />
          </div>

          {/* Sliders for Fine-Tuning */}
          <div className="bg-luxury-black p-5 rounded-xl border border-luxury-border space-y-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider flex items-center space-x-1.5">
                <Sliders className="w-4 h-4" />
                <span>Aesthetic Spectrum Controls</span>
              </span>
            </div>

            {/* Slider 1: Formality */}
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Playful / Casual</span>
                <span className="font-mono text-gold-400 font-semibold">{formality}% Formality</span>
                <span>Aristocratic / Formal</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={formality}
                onChange={(e) => setFormality(Number(e.target.value))}
                className="w-full accent-gold-500 cursor-pointer"
              />
            </div>

            {/* Slider 2: Heritage vs Future */}
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Old Money Heritage</span>
                <span className="font-mono text-gold-400 font-semibold">{heritageVsFuture}% Future Tech</span>
                <span>Futuristic Cyber-Luxe</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={heritageVsFuture}
                onChange={(e) => setHeritageVsFuture(Number(e.target.value))}
                className="w-full accent-gold-500 cursor-pointer"
              />
            </div>

            {/* Slider 3: Boldness */}
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Subdued Minimalist</span>
                <span className="font-mono text-gold-400 font-semibold">{boldness}% Intensity</span>
                <span>Avant-Garde Dramatic</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={boldness}
                onChange={(e) => setBoldness(Number(e.target.value))}
                className="w-full accent-gold-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-luxury-border text-slate-400 text-xs font-semibold uppercase tracking-wider hover:bg-luxury-card transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-black text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-glow"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Custom Brand System</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
