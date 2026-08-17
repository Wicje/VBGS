import React, { useState } from 'react';
import { X, Link2, Plus, Sparkles, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { MoodboardImage } from '../types';
import { ImageSourceService } from '../services/imageSourceService';

interface ImportPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportPin: (image: MoodboardImage) => void;
}

export const ImportPinModal: React.FC<ImportPinModalProps> = ({
  isOpen,
  onClose,
  onImportPin,
}) => {
  const [pinUrl, setPinUrl] = useState('');
  const [pinTitle, setPinTitle] = useState('');
  const [pinCategory, setPinCategory] = useState<MoodboardImage['category']>('Atmosphere');
  const [provider, setProvider] = useState<'pinterest' | 'shotdeck' | 'custom'>('pinterest');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinUrl.trim()) return;

    const imported = ImageSourceService.parseCustomPinUrl(pinUrl, pinTitle);
    imported.category = pinCategory;
    onImportPin(imported);
    setPinUrl('');
    setPinTitle('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-slide-up">
      <div className="bg-[#101216] border border-gold-500/30 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-100 p-2 rounded-xl hover:bg-white/5 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <Link2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-bold text-slate-100">
              Import Pinterest or Shotdeck Pin
            </h3>
            <p className="text-xs text-slate-400 font-sans">
              Paste a link from Pinterest (pin.it), Shotdeck, or any web reference.
            </p>
          </div>
        </div>

        {/* Provider Source Pills */}
        <div className="flex space-x-2 bg-[#08090C] p-1.5 rounded-2xl border border-white/10">
          {(['pinterest', 'shotdeck', 'custom'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProvider(p)}
              className={`flex-1 py-2 text-xs font-mono uppercase rounded-xl transition-colors ${
                provider === p ? 'bg-gold-500 text-black font-bold' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
              Pinterest Pin / Shotdeck / Image URL
            </label>
            <input
              type="url"
              value={pinUrl}
              onChange={(e) => setPinUrl(e.target.value)}
              placeholder="e.g. https://pin.it/20WFvHesY or https://shotdeck.com/still/..."
              className="w-full bg-[#08090C] border border-white/15 focus:border-gold-500 rounded-xl px-4 py-3 text-xs font-mono text-slate-100 placeholder-slate-500 outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
              Asset Title / Reference Label
            </label>
            <input
              type="text"
              value={pinTitle}
              onChange={(e) => setPinTitle(e.target.value)}
              placeholder="e.g. Editorial Runway Spec #47"
              className="w-full bg-[#08090C] border border-white/15 focus:border-gold-500 rounded-xl px-4 py-3 text-xs font-mono text-slate-100 placeholder-slate-500 outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
              Asset Category
            </label>
            <select
              value={pinCategory}
              onChange={(e) => setPinCategory(e.target.value as MoodboardImage['category'])}
              className="w-full bg-[#08090C] border border-white/15 focus:border-gold-500 rounded-xl px-4 py-3 text-xs font-mono text-slate-100 outline-none cursor-pointer"
            >
              <option value="Atmosphere">Atmosphere</option>
              <option value="Texture">Texture</option>
              <option value="Architecture">Architecture</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Detail">Detail</option>
              <option value="Typography">Typography</option>
            </select>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-400 text-xs font-mono uppercase tracking-wider hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-2.5 bg-gold-500 text-black text-xs font-mono font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-glow rounded-xl"
            >
              <Plus className="w-4 h-4" />
              <span>Import to Moodboard</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
