import React, { useState } from 'react';
import { X, Copy, Check, Sparkles, Sliders, ExternalLink, Download } from 'lucide-react';
import { MoodboardImage } from '../types';

interface ImageDetailModalProps {
  image: MoodboardImage | null;
  onClose: () => void;
}

export const ImageDetailModal: React.FC<ImageDetailModalProps> = ({ image, onClose }) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  if (!image) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(image.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-luxury-charcoal border border-gold-500/30 rounded-2xl max-w-4xl w-full p-6 sm:p-8 shadow-luxury relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-100 p-2 rounded-lg hover:bg-luxury-card transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Image Display (7 cols) */}
          <div className="md:col-span-7 rounded-xl overflow-hidden border border-luxury-border bg-luxury-black relative shadow-inner">
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-auto max-h-[60vh] object-contain mx-auto"
            />
          </div>

          {/* Details & Prompt (5 cols) */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold tracking-wider bg-gold-500/10 text-gold-400 border border-gold-500/30 uppercase">
                {image.category} Asset
              </span>
              <h3 className="font-serif text-2xl font-bold text-slate-100 mt-2">
                {image.title}
              </h3>
            </div>

            {/* AI Prompt Box */}
            <div className="bg-luxury-black p-4 rounded-xl border border-luxury-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-gold-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Midjourney / DALL-E Prompt</span>
                </span>
              </div>
              <p className="text-xs font-mono text-slate-300 leading-relaxed select-all">
                {image.prompt}
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 text-black text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-glow"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Prompt Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Prompt String</span>
                  </>
                )}
              </button>

              <a
                href={image.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-luxury-black hover:bg-luxury-card border border-luxury-border text-slate-300 text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open High-Res Source</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
