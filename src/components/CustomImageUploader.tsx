import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Check, RefreshCw } from 'lucide-react';
import { ColorSwatch } from '../types';
import { BrandApiService } from '../services/brandApiService';

interface CustomImageUploaderProps {
  onColorsExtracted: (swatches: ColorSwatch[]) => void;
  onImageUploaded?: (imageUrl: string) => void;
}

export const CustomImageUploader: React.FC<CustomImageUploaderProps> = ({
  onColorsExtracted,
  onImageUploaded,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = async (evt) => {
        const dataUrl = evt.target?.result as string;
        setPreviewUrl(dataUrl);

        if (onImageUploaded) {
          onImageUploaded(dataUrl);
        }

        // Extract palette dynamically using HTML5 Canvas API
        const swatches = await BrandApiService.extractPaletteFromImageUrl(dataUrl);
        onColorsExtracted(swatches);
        setIsProcessing(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('File upload error:', err);
      setIsProcessing(false);
    }
  };

  return (
    <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Upload className="w-4 h-4 text-gold-400" />
          <h4 className="font-serif font-bold text-slate-100 text-sm">
            Live Image Asset & Color Extractor
          </h4>
        </div>
        <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/30">
          Canvas API Engine
        </span>
      </div>

      <p className="text-xs text-slate-400 font-sans">
        Upload a brand logo, product photo, or architectural render to extract live color tokens.
      </p>

      {/* Drag & Drop Area */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="cursor-pointer border-2 border-dashed border-white/20 hover:border-gold-500/60 p-6 rounded-2xl bg-[#08090C] flex flex-col items-center justify-center space-y-3 transition-all duration-300 group"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {previewUrl ? (
          <div className="flex items-center space-x-4">
            <img
              src={previewUrl}
              alt="Uploaded Asset"
              className="w-16 h-16 object-cover rounded-xl border border-gold-400 shadow-md"
            />
            <div>
              <span className="text-xs font-mono font-bold text-green-400 flex items-center space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>Colors Extracted & Applied!</span>
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5">Click to upload another asset</p>
            </div>
          </div>
        ) : (
          <>
            <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              {isProcessing ? (
                <RefreshCw className="w-5 h-5 text-gold-400 animate-spin" />
              ) : (
                <ImageIcon className="w-5 h-5 text-gold-400" />
              )}
            </div>
            <div className="text-center">
              <span className="text-xs font-mono font-bold text-slate-200 block">
                {isProcessing ? 'Analyzing Pixel Data...' : 'Drop image here or click to browse'}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">PNG, JPG, WEBP up to 20MB</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
