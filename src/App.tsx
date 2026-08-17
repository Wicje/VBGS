import React, { useState, useEffect } from 'react';
import { AestheticPresetId, BrandSystem, ColorSwatch, MoodboardImage } from './types';
import { PRESET_ARCHETYPES } from './data/presetArchetypes';
import { CustomBrandParams } from './utils/aiBrandEngine';
import { BrandApiService } from './services/brandApiService';
import { Language } from './utils/i18n';
import { Navbar } from './components/Navbar';
import { MoodboardSection } from './components/MoodboardSection';
import { ColorPaletteSection } from './components/ColorPaletteSection';
import { PhotoshootConceptSection } from './components/PhotoshootConceptSection';
import { BrandVoiceSection } from './components/BrandVoiceSection';
import { BrandInputWizard } from './components/BrandInputWizard';
import { ImageDetailModal } from './components/ImageDetailModal';
import { BrandBookExportModal } from './components/BrandBookExportModal';

export function App() {
  const [currentPresetId, setCurrentPresetId] = useState<AestheticPresetId>('old-money-heritage');
  const [customBrandSystem, setCustomBrandSystem] = useState<BrandSystem | null>(null);
  const [activeTab, setActiveTab] = useState<'moodboard' | 'color-palette' | 'photoshoot' | 'brand-voice'>('moodboard');
  const [isLoading, setIsLoading] = useState(false);

  // Global i18n, Currency, and Theme states
  const [language, setLanguage] = useState<Language>('en');
  const [currency, setCurrency] = useState<string>('USD');
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');

  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [selectedImageForInspection, setSelectedImageForInspection] = useState<MoodboardImage | null>(null);

  // Restore saved brand systems from localStorage on initial render
  useEffect(() => {
    const saved = BrandApiService.getLocallySavedBrands();
    if (saved['custom']) {
      setCustomBrandSystem(saved['custom']);
    }
  }, []);

  // Compute active brand system
  const baseBrand: BrandSystem = customBrandSystem && currentPresetId === 'custom'
    ? customBrandSystem
    : PRESET_ARCHETYPES[currentPresetId] || PRESET_ARCHETYPES['old-money-heritage'];

  const [activeBrand, setActiveBrand] = useState<BrandSystem>(baseBrand);

  useEffect(() => {
    setActiveBrand(baseBrand);
  }, [currentPresetId, customBrandSystem]);

  const handleSelectPreset = (presetId: AestheticPresetId) => {
    setCurrentPresetId(presetId);
  };

  const handleSynthesizeCustom = async (params: CustomBrandParams) => {
    setIsLoading(true);
    try {
      const synthesized = await BrandApiService.generateBespokeBrand(params);
      setCustomBrandSystem(synthesized);
      setCurrentPresetId('custom');
    } catch (err) {
      console.error('Synthesis error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdatePalette = (updatedPalette: ColorSwatch[]) => {
    setActiveBrand((prev) => ({
      ...prev,
      colorPalette: updatedPalette,
    }));
  };

  const handleAddMoodboardImage = (newImage: MoodboardImage) => {
    setActiveBrand((prev) => ({
      ...prev,
      moodboard: [newImage, ...prev.moodboard],
    }));
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col font-sans selection:bg-gold-500 selection:text-black ${
        themeMode === 'dark' ? 'bg-[#050507] text-slate-100' : 'bg-[#FAF8F5] text-slate-900'
      }`}
    >
      
      {/* Navigation Header & Floating Dock */}
      <Navbar
        currentPresetId={currentPresetId}
        activeBrand={activeBrand}
        onSelectPreset={handleSelectPreset}
        onOpenWizard={() => setIsWizardOpen(true)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        language={language}
        onSelectLanguage={setLanguage}
        currency={currency}
        onSelectCurrency={setCurrency}
        themeMode={themeMode}
        onToggleTheme={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        
        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex items-center justify-center rounded-3xl">
            <div className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-[#0D0E12] border border-gold-500/40 shadow-2xl">
              <div className="w-8 h-8 rounded-full border-2 border-gold-400 border-t-transparent animate-spin" />
              <span className="text-xs font-mono text-gold-400 font-bold uppercase tracking-widest">
                Synthesizing Brand System...
              </span>
            </div>
          </div>
        )}

        {/* Tab Switcher Content */}
        {activeTab === 'moodboard' && (
          <MoodboardSection
            brand={activeBrand}
            onInspectImage={(img) => setSelectedImageForInspection(img)}
            onAddMoodboardImage={handleAddMoodboardImage}
          />
        )}

        {activeTab === 'color-palette' && (
          <ColorPaletteSection
            brand={activeBrand}
            currency={currency}
            onUpdatePalette={handleUpdatePalette}
          />
        )}

        {activeTab === 'photoshoot' && (
          <PhotoshootConceptSection brand={activeBrand} />
        )}

        {activeTab === 'brand-voice' && (
          <BrandVoiceSection brand={activeBrand} />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 bg-[#050507] text-slate-500 text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-slate-200 font-bold uppercase tracking-widest">ATELIER V</span>
            <span className="text-slate-500">— PINTEREST & SHOTDECK INTEGRATED ENGINE</span>
          </div>

          <div className="text-slate-400 text-center sm:text-right">
            <span>Pinterest & Shotdeck Synced</span>
            <span className="mx-2">•</span>
            <span>WCAG AAA Compliant</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <BrandInputWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onSynthesize={handleSynthesizeCustom}
      />

      <ImageDetailModal
        image={selectedImageForInspection}
        onClose={() => setSelectedImageForInspection(null)}
      />

      <BrandBookExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        brand={activeBrand}
      />

    </div>
  );
}

export default App;
