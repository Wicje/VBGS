import React, { useState } from 'react';
import { Copy, Check, Code, Edit3, Plus, Trash2, RefreshCw } from 'lucide-react';
import { BrandSystem, ColorSwatch } from '../types';
import { getColorDetails, exportPaletteAsCSS, exportPaletteAsTailwind, exportPaletteAsJSON } from '../utils/colorUtils';
import { CustomImageUploader } from './CustomImageUploader';

interface ColorPaletteSectionProps {
  brand: BrandSystem;
  currency?: string;
  onUpdatePalette?: (updatedPalette: ColorSwatch[]) => void;
}

export const ColorPaletteSection: React.FC<ColorPaletteSectionProps> = ({
  brand,
  currency = 'USD',
  onUpdatePalette,
}) => {
  const [selectedSwatch, setSelectedSwatch] = useState<ColorSwatch>(brand.colorPalette[0]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [exportFormat, setExportFormat] = useState<'css' | 'tailwind' | 'json'>('css');
  const [showExportModal, setShowExportModal] = useState(false);
  const [editingSwatchIdx, setEditingSwatchIdx] = useState<number | null>(null);

  const swatchDetails = getColorDetails(selectedSwatch.hex);

  const currencySymbolMap: Record<string, string> = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    CHF: '₣',
  };
  const symbol = currencySymbolMap[currency] || '$';

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const getExportCode = () => {
    switch (exportFormat) {
      case 'css':
        return exportPaletteAsCSS(brand.colorPalette);
      case 'tailwind':
        return exportPaletteAsTailwind(brand.colorPalette);
      case 'json':
        return exportPaletteAsJSON(brand.colorPalette, brand.name);
      default:
        return '';
    }
  };

  const handleExtractedColors = (swatches: ColorSwatch[]) => {
    if (onUpdatePalette) {
      onUpdatePalette(swatches);
      if (swatches.length > 0) {
        setSelectedSwatch(swatches[0]);
      }
    }
  };

  const handleColorHexChange = (idx: number, newHex: string) => {
    const updated = [...brand.colorPalette];
    updated[idx] = { ...updated[idx], hex: newHex };
    if (onUpdatePalette) onUpdatePalette(updated);
  };

  return (
    <div className="space-y-8 pb-24 animate-slide-up">
      
      {/* Header Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="font-mono text-xs text-gold-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-gold-500/10 border border-gold-500/30">
              02 / Chromatic Architecture
            </span>
            <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
              Live Editable Swatches
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 uppercase">
            Color Palette System
          </h2>

          <p className="text-sm text-slate-300 font-sans mt-1">
            Editable color swatches with contrast accessibility ratings and direct image color extraction.
          </p>
        </div>

        <button
          onClick={() => setShowExportModal(true)}
          className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-gold-500 to-amber-600 text-black rounded-2xl text-xs font-mono font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-glow"
        >
          <Code className="w-4 h-4" />
          <span>Export Tokens</span>
        </button>
      </div>

      {/* Image Upload Extractor Bar */}
      <CustomImageUploader onColorsExtracted={handleExtractedColors} />

      {/* Swatches Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        {brand.colorPalette.map((swatch, idx) => {
          const isSelected = selectedSwatch.hex === swatch.hex;
          return (
            <div
              key={`${swatch.name}-${idx}`}
              onClick={() => setSelectedSwatch(swatch)}
              className={`group cursor-pointer rounded-2xl border p-4 bg-[#101216] transition-all duration-300 ${
                isSelected
                  ? 'border-gold-400 ring-2 ring-gold-400/20 shadow-2xl scale-[1.02]'
                  : 'border-white/10 hover:border-slate-500'
              }`}
            >
              {/* Color Block with Color Picker */}
              <div
                className="w-full h-32 rounded-xl relative overflow-hidden shadow-inner flex items-end justify-between p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                style={{ backgroundColor: swatch.hex }}
              >
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-black/80 text-white backdrop-blur-md">
                  {swatch.hex}
                </span>

                {/* Live Color Picker Trigger */}
                <input
                  type="color"
                  value={swatch.hex}
                  onChange={(e) => handleColorHexChange(idx, e.target.value)}
                  className="w-6 h-6 rounded-full cursor-pointer border border-white/40 overflow-hidden p-0 bg-transparent"
                  title="Change color value"
                />
              </div>

              {/* Swatch Meta */}
              <div className="mt-4 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-serif font-bold text-slate-100 line-clamp-1">
                    {swatch.name}
                  </span>
                  <span className="text-[9px] font-mono font-semibold uppercase px-2 py-0.5 rounded bg-white/5 text-gold-400 border border-white/10">
                    {swatch.role}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {swatch.usage}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Swatch Inspector & 60-30-10 Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Inspector (5 cols) */}
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block">
                Color Inspector
              </span>
              <h3 className="font-serif text-2xl font-bold text-slate-100">
                {selectedSwatch.name}
              </h3>
            </div>

            <button
              onClick={() => handleCopyHex(selectedSwatch.hex)}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-mono transition-colors"
            >
              {copiedHex === selectedSwatch.hex ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-green-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gold-400" />
                  <span>{selectedSwatch.hex}</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between p-3 rounded-xl bg-[#0D0E12] border border-white/10">
              <span className="text-slate-400">RGB Value:</span>
              <span className="text-slate-100 font-bold">{swatchDetails.rgb}</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-[#0D0E12] border border-white/10">
              <span className="text-slate-400">HSL Value:</span>
              <span className="text-slate-100 font-bold">{swatchDetails.hsl}</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-[#0D0E12] border border-white/10">
              <span className="text-slate-400">WCAG (White):</span>
              <span className={`font-bold ${swatchDetails.contrastWhite >= 4.5 ? 'text-green-400' : 'text-amber-400'}`}>
                {swatchDetails.contrastWhite}:1 {swatchDetails.contrastWhite >= 4.5 ? '(AAA Pass)' : '(Large Text)'}
              </span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-[#0D0E12] border border-white/10">
              <span className="text-slate-400">WCAG (Black):</span>
              <span className={`font-bold ${swatchDetails.contrastBlack >= 4.5 ? 'text-green-400' : 'text-amber-400'}`}>
                {swatchDetails.contrastBlack}:1 {swatchDetails.contrastBlack >= 4.5 ? '(AAA Pass)' : '(Large Text)'}
              </span>
            </div>
          </div>

          {/* Spectrum */}
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
              Generated Tints & Shades
            </span>
            <div className="flex rounded-xl overflow-hidden h-9 border border-white/10">
              {swatchDetails.shades.reverse().map((shade, i) => (
                <div
                  key={`shade-${i}`}
                  className="flex-1 cursor-pointer transition-transform hover:scale-110"
                  style={{ backgroundColor: shade }}
                  title={`Shade: ${shade}`}
                  onClick={() => handleCopyHex(shade)}
                />
              ))}
              <div className="flex-1 bg-gold-400" style={{ backgroundColor: selectedSwatch.hex }} title="Base" />
              {swatchDetails.tints.map((tint, i) => (
                <div
                  key={`tint-${i}`}
                  className="flex-1 cursor-pointer transition-transform hover:scale-110"
                  style={{ backgroundColor: tint }}
                  title={`Tint: ${tint}`}
                  onClick={() => handleCopyHex(tint)}
                />
              ))}
            </div>
          </div>

        </div>

        {/* Live UI Simulator (7 cols) */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block">
                  Global UI Simulator
                </span>
                <h3 className="font-serif text-2xl font-bold text-slate-100">
                  60 - 30 - 10 UI Rule Simulator ({currency})
                </h3>
              </div>
              <span className="text-[10px] font-mono px-3 py-1 bg-white/5 rounded-lg text-slate-300 border border-white/10">
                Target Currency: {symbol}
              </span>
            </div>

            {/* Styled live digital card */}
            <div
              className="p-8 rounded-2xl shadow-2xl border border-white/10 space-y-6 transition-all duration-300"
              style={{ backgroundColor: brand.colorPalette[5]?.hex || '#0A0A0C' }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full"
                  style={{
                    backgroundColor: brand.colorPalette[2]?.hex || '#C5A028',
                    color: '#000000',
                  }}
                >
                  {brand.name} Special Edition
                </span>
                <span
                  className="text-xs font-mono font-bold"
                  style={{ color: brand.colorPalette[4]?.hex || '#F4F0E8' }}
                >
                  {symbol} 18,900
                </span>
              </div>

              <div
                className="p-6 rounded-2xl border space-y-3"
                style={{
                  backgroundColor: brand.colorPalette[0]?.hex || '#121418',
                  borderColor: brand.colorPalette[2]?.hex || '#C5A028',
                }}
              >
                <h4
                  className="font-serif text-2xl font-bold tracking-wide"
                  style={{ color: brand.colorPalette[4]?.hex || '#FFFFFF' }}
                >
                  {brand.brandVoice.sampleCopy.heroTitle}
                </h4>
                <p
                  className="text-xs leading-relaxed opacity-90"
                  style={{ color: brand.colorPalette[4]?.hex || '#E2E8F0' }}
                >
                  {brand.brandVoice.sampleCopy.subheading}
                </p>
              </div>

              <div className="flex items-center space-x-4 pt-2">
                <button
                  className="flex-1 py-3 px-5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-opacity hover:opacity-90 shadow-md"
                  style={{
                    backgroundColor: brand.colorPalette[2]?.hex || '#C5A028',
                    color: '#000000',
                  }}
                >
                  Acquire Asset ({symbol})
                </button>
                <button
                  className="px-5 py-3 rounded-xl text-xs font-mono font-medium border transition-colors"
                  style={{
                    borderColor: brand.colorPalette[2]?.hex || '#C5A028',
                    color: brand.colorPalette[4]?.hex || '#FFFFFF',
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs font-mono text-slate-400 mt-6">
            Demonstrates real-time visual weight across canvas, card containers, and accent action triggers.
          </p>
        </div>

      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#101216] border border-gold-500/30 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-bold text-slate-100">
                Export Color Tokens
              </h3>
              <button
                onClick={() => setShowExportModal(false)}
                className="text-slate-400 hover:text-slate-100"
              >
                Close
              </button>
            </div>

            <div className="flex space-x-2 border-b border-white/10 pb-3">
              {(['css', 'tailwind', 'json'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setExportFormat(fmt)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-mono uppercase transition-colors ${
                    exportFormat === fmt ? 'bg-gold-500 text-black font-bold' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <pre className="bg-[#0A0A0C] p-5 rounded-2xl border border-white/10 text-xs font-mono text-gold-400 overflow-x-auto max-h-64 select-all">
              {getExportCode()}
            </pre>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(getExportCode());
                  setShowExportModal(false);
                }}
                className="px-6 py-2.5 bg-gold-500 text-black rounded-xl text-xs font-mono font-bold uppercase tracking-wider hover:brightness-110"
              >
                Copy Tokens
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
