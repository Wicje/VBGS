import React from 'react';
import { Sliders, Download, Layers, Palette, Camera, FileText, Check, Globe, Sun, Moon, DollarSign } from 'lucide-react';
import { AestheticPresetId, BrandSystem } from '../types';
import { PRESET_ARCHETYPES } from '../data/presetArchetypes';
import { Language, TRANSLATIONS } from '../utils/i18n';

interface NavbarProps {
  currentPresetId: AestheticPresetId;
  activeBrand: BrandSystem;
  onSelectPreset: (presetId: AestheticPresetId) => void;
  onOpenWizard: () => void;
  onOpenExportModal: () => void;
  activeTab: 'moodboard' | 'color-palette' | 'photoshoot' | 'brand-voice';
  onSelectTab: (tab: 'moodboard' | 'color-palette' | 'photoshoot' | 'brand-voice') => void;
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  currency: string;
  onSelectCurrency: (curr: string) => void;
  themeMode: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPresetId,
  activeBrand,
  onSelectPreset,
  onOpenWizard,
  onOpenExportModal,
  activeTab,
  onSelectTab,
  language,
  onSelectLanguage,
  currency,
  onSelectCurrency,
  themeMode,
  onToggleTheme,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <>
      {/* Top Header */}
      <header className="glass-header sticky top-0 z-40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Studio Brand Crest */}
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-400 via-amber-500 to-amber-700 p-0.5 shadow-glow flex items-center justify-center">
                <div className="w-full h-full bg-[#08080A] rounded-[14px] flex items-center justify-center">
                  <span className="font-serif font-bold text-gold-400 text-xl tracking-tighter">V</span>
                </div>
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="font-serif text-xl font-bold tracking-widest text-slate-100 uppercase">
                    {t.studioTitle}
                  </h1>
                  <span className="text-[9px] font-mono tracking-widest px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/30 uppercase">
                    Global Engine
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono tracking-wide">
                  {t.studioSubtitle}
                </p>
              </div>
            </div>

            {/* Quick Archetype Preset Switcher */}
            <div className="hidden xl:flex items-center space-x-1.5 bg-[#121419] p-1.5 rounded-2xl border border-white/10">
              {Object.values(PRESET_ARCHETYPES).map((preset) => {
                const isActive = currentPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => onSelectPreset(preset.id as AestheticPresetId)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-mono tracking-wider transition-all duration-300 flex items-center space-x-1.5 ${
                      isActive
                        ? 'bg-gradient-to-r from-gold-500 to-amber-600 text-black font-bold shadow-md'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                    }`}
                  >
                    <span>{preset.name}</span>
                    {isActive && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                  </button>
                );
              })}
            </div>

            {/* Global Options Bar (i18n, Currency, Theme) */}
            <div className="flex items-center space-x-2.5">
              
              {/* Language Selector */}
              <div className="flex items-center space-x-1 bg-[#121419] p-1 rounded-xl border border-white/10">
                <Globe className="w-3.5 h-3.5 text-gold-400 ml-1.5" />
                <select
                  value={language}
                  onChange={(e) => onSelectLanguage(e.target.value as Language)}
                  className="bg-transparent text-xs font-mono font-bold text-slate-200 outline-none cursor-pointer pr-1"
                >
                  <option value="en" className="bg-[#121419]">EN</option>
                  <option value="fr" className="bg-[#121419]">FR</option>
                  <option value="de" className="bg-[#121419]">DE</option>
                  <option value="ja" className="bg-[#121419]">JA</option>
                  <option value="ar" className="bg-[#121419]">AR (RTL)</option>
                </select>
              </div>

              {/* Currency Selector */}
              <div className="hidden sm:flex items-center space-x-1 bg-[#121419] p-1 rounded-xl border border-white/10">
                <span className="text-xs font-mono font-bold text-gold-400 ml-1.5">$</span>
                <select
                  value={currency}
                  onChange={(e) => onSelectCurrency(e.target.value)}
                  className="bg-transparent text-xs font-mono font-bold text-slate-200 outline-none cursor-pointer pr-1"
                >
                  <option value="USD" className="bg-[#121419]">USD ($)</option>
                  <option value="EUR" className="bg-[#121419]">EUR (€)</option>
                  <option value="GBP" className="bg-[#121419]">GBP (£)</option>
                  <option value="JPY" className="bg-[#121419]">JPY (¥)</option>
                  <option value="CHF" className="bg-[#121419]">CHF (₣)</option>
                </select>
              </div>

              {/* Action Buttons */}
              <button
                onClick={onOpenWizard}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-gold-500/30 text-gold-400 text-xs font-mono tracking-wider transition-all shadow-sm"
              >
                <Sliders className="w-3.5 h-3.5 text-gold-400" />
                <span className="hidden sm:inline">{t.synthesizeVoice}</span>
              </button>

              <button
                onClick={onOpenExportModal}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-gold-600 text-black text-xs font-mono font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-glow"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.exportStylebook}</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Floating Dock */}
      <div className="fixed bottom-6 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
        <nav className="pointer-events-auto glass-dock px-3 py-2 rounded-2xl flex items-center space-x-2 border border-white/15">
          
          <button
            onClick={() => onSelectTab('moodboard')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'moodboard'
                ? 'bg-gold-500 text-black font-bold shadow-glow'
                : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{t.tabMoodboard}</span>
          </button>

          <button
            onClick={() => onSelectTab('color-palette')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'color-palette'
                ? 'bg-gold-500 text-black font-bold shadow-glow'
                : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>{t.tabColors}</span>
          </button>

          <button
            onClick={() => onSelectTab('photoshoot')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'photoshoot'
                ? 'bg-gold-500 text-black font-bold shadow-glow'
                : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>{t.tabPhotoshoot}</span>
          </button>

          <button
            onClick={() => onSelectTab('brand-voice')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'brand-voice'
                ? 'bg-gold-500 text-black font-bold shadow-glow'
                : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{t.tabVoice}</span>
          </button>

        </nav>
      </div>
    </>
  );
};
