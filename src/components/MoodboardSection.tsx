import React, { useState, useRef } from 'react';
import { LayoutGrid, Grid, Copy, Check, Eye, Download, RefreshCw, Link2, Plus, Film, Compass } from 'lucide-react';
import { BrandSystem, MoodboardImage, MoodboardLayout, TextureOverlay } from '../types';
import { ImageSourceProvider, ImageSourceService } from '../services/imageSourceService';
import { ImportPinModal } from './ImportPinModal';
import html2canvas from 'html2canvas';

interface MoodboardSectionProps {
  brand: BrandSystem;
  onInspectImage: (img: MoodboardImage) => void;
  onAddMoodboardImage?: (img: MoodboardImage) => void;
}

export const MoodboardSection: React.FC<MoodboardSectionProps> = ({
  brand,
  onInspectImage,
  onAddMoodboardImage,
}) => {
  const [layout, setLayout] = useState<MoodboardLayout>('editorial');
  const [texture, setTexture] = useState<TextureOverlay>('film-grain');
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [activeSource, setActiveSource] = useState<ImageSourceProvider>('pinterest');

  const moodboardRef = useRef<HTMLDivElement>(null);

  const handleCopyPrompt = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPromptId(id);
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  const handleExportPNG = async () => {
    if (!moodboardRef.current) return;
    try {
      setIsExporting(true);
      const canvas = await html2canvas(moodboardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#050507',
        logging: false,
      });
      const link = document.createElement('a');
      link.download = `${brand.name.toLowerCase().replace(/\s+/g, '-')}-moodboard.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Export error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportPin = (newImage: MoodboardImage) => {
    if (onAddMoodboardImage) {
      onAddMoodboardImage(newImage);
    }
  };

  const getTextureClass = () => {
    switch (texture) {
      case 'film-grain':
        return 'before:absolute before:inset-0 before:bg-[radial-gradient(#fff_1px,transparent_1px)] before:[background-size:20px_20px] before:opacity-5 before:pointer-events-none';
      case 'linen':
        return 'before:absolute before:inset-0 before:bg-amber-100/5 before:mix-blend-overlay before:pointer-events-none';
      case 'glass-glare':
        return 'before:absolute before:inset-0 before:bg-gradient-to-tr before:from-transparent before:via-white/5 before:to-transparent before:pointer-events-none';
      case 'vignette':
        return 'before:absolute before:inset-0 before:shadow-[inset_0_0_120px_rgba(0,0,0,0.95)] before:pointer-events-none';
      default:
        return '';
    }
  };

  const getLayoutClass = () => {
    switch (layout) {
      case 'editorial':
        return 'grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5';
      case 'masonry':
        return 'columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5';
      case 'grid3x3':
        return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';
      case 'minimal2x2':
        return 'grid grid-cols-1 md:grid-cols-2 gap-8';
      default:
        return 'grid grid-cols-1 md:grid-cols-3 gap-5';
    }
  };

  return (
    <div className="space-y-8 pb-24 animate-slide-up">
      
      {/* Header Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="font-mono text-xs text-gold-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-gold-500/10 border border-gold-500/30">
              01 / Aesthetic Direction
            </span>
            <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
              Pinterest & Shotdeck Powered
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-slate-100 uppercase">
            {brand.name}
          </h2>

          <p className="text-sm text-slate-300 font-sans mt-2 max-w-3xl leading-relaxed">
            {brand.description}
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Import Pin Button */}
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2.5 bg-gold-500 hover:brightness-110 text-black rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-glow"
          >
            <Plus className="w-4 h-4" />
            <span>Import Pin / Shotdeck</span>
          </button>

          {/* Texture selector */}
          <div className="flex items-center space-x-1 bg-[#121418] p-1.5 rounded-2xl border border-white/10">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider px-2">Texture:</span>
            {(['none', 'film-grain', 'linen', 'glass-glare', 'vignette'] as TextureOverlay[]).map((t) => (
              <button
                key={t}
                onClick={() => setTexture(t)}
                className={`px-2.5 py-1 text-[11px] font-mono capitalize rounded-xl transition-all ${
                  texture === t
                    ? 'bg-gold-500 text-black font-bold'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {t.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Layout buttons */}
          <div className="flex items-center space-x-1 bg-[#121418] p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setLayout('editorial')}
              title="Editorial Masonry"
              className={`p-2 rounded-xl text-xs transition-all ${
                layout === 'editorial' ? 'bg-gold-500 text-black' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayout('grid3x3')}
              title="3x3 Grid"
              className={`p-2 rounded-xl text-xs transition-all ${
                layout === 'grid3x3' ? 'bg-gold-500 text-black' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleExportPNG}
            disabled={isExporting}
            className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-gold-500/40 text-gold-400 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-sm"
          >
            {isExporting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            <span>{isExporting ? 'Rendering...' : 'Export PNG'}</span>
          </button>

        </div>

      </div>

      {/* Aesthetic Tokens */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500 uppercase tracking-widest font-mono mr-2">
          Design Attributes:
        </span>
        {brand.aestheticKeywords.map((kw, i) => (
          <span
            key={i}
            className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium bg-[#14161B] text-slate-300 border border-white/10 hover:border-gold-500/50 transition-colors"
          >
            #{kw}
          </span>
        ))}
      </div>

      {/* Main Moodboard Canvas Container */}
      <div
        ref={moodboardRef}
        className={`relative p-6 sm:p-10 rounded-3xl bg-[#0B0C0E] border border-white/10 overflow-hidden shadow-2xl ${getTextureClass()}`}
      >
        
        {/* Header Banner */}
        <div className="flex justify-between items-end pb-8 mb-8 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block mb-1">
              Atelier V Reference Dossier
            </span>
            <h3 className="font-serif text-3xl font-bold tracking-widest text-slate-100 uppercase">
              {brand.name}
            </h3>
          </div>
          <div className="text-right hidden sm:block font-mono text-xs text-slate-400">
            <div>REF: {brand.id.toUpperCase()}</div>
            <div className="text-[10px] text-slate-500">PINTEREST & SHOTDECK SYNCED</div>
          </div>
        </div>

        {/* Moodboard Grid */}
        <div className={getLayoutClass()}>
          {brand.moodboard.map((img, idx) => {
            const isFeatured = layout === 'editorial' && (idx === 0 || idx === 3);

            return (
              <div
                key={img.id}
                className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-[#121418] transition-all duration-500 hover:border-gold-500/70 hover:shadow-2xl ${
                  isFeatured ? 'md:col-span-2 md:row-span-2' : ''
                } ${layout === 'masonry' ? 'mb-5 inline-block w-full' : ''}`}
              >
                
                {/* Image */}
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                </div>

                {/* Category Pill Tag */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider bg-black/80 text-gold-400 border border-gold-500/30 backdrop-blur-md uppercase">
                    {img.category}
                  </span>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-10 flex flex-col justify-end">
                  <h4 className="font-serif text-lg font-bold text-slate-100 tracking-wide line-clamp-1">
                    {img.title}
                  </h4>
                  
                  <p className="text-xs text-slate-300 font-mono line-clamp-2 mt-1 opacity-80 group-hover:opacity-100 transition-opacity">
                    {img.prompt}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center space-x-2 mt-4 pt-3 border-t border-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => onInspectImage(img)}
                      className="flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-white/10 hover:bg-gold-500 hover:text-black text-slate-100 text-xs font-mono font-bold transition-all"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>
                    
                    <button
                      onClick={() => handleCopyPrompt(img.prompt, img.id)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-100 text-xs transition-colors"
                      title="Copy Prompt"
                    >
                      {copiedPromptId === img.id ? (
                        <Check className="w-3.5 h-3.5 text-green-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Footer stamp */}
        <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-500">
          <span>ATELIER V — PINTEREST & SHOTDECK INTEGRATION</span>
          <span>CURATED LUXURY MOODBOARD</span>
        </div>

      </div>

      {/* Import Pin Modal */}
      <ImportPinModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportPin={handleImportPin}
      />

    </div>
  );
};
