export type Language = 'en' | 'fr' | 'de' | 'ja' | 'ar';

export interface Translations {
  studioTitle: string;
  studioSubtitle: string;
  synthesizeVoice: string;
  exportStylebook: string;
  tabMoodboard: string;
  tabColors: string;
  tabPhotoshoot: string;
  tabVoice: string;
  aestheticDirection: string;
  colorArchitecture: string;
  artDirection: string;
  brandVoiceType: string;
  uploadAsset: string;
  extractColors: string;
  regionMarket: string;
  currency: string;
  wcagPassed: string;
  inspectDetails: string;
  copyPrompt: string;
  exportPng: string;
  themeDark: string;
  themeLight: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    studioTitle: 'Atelier V',
    studioSubtitle: 'Visual Brand Asset & Aesthetic Intelligence Engine',
    synthesizeVoice: 'Synthesize Voice',
    exportStylebook: 'Export Stylebook',
    tabMoodboard: '01. Moodboard',
    tabColors: '02. Palette',
    tabPhotoshoot: '03. Photoshoot',
    tabVoice: '04. Voice & Type',
    aestheticDirection: '01 / Aesthetic Direction',
    colorArchitecture: '02 / Color Architecture',
    artDirection: '03 / Art Direction',
    brandVoiceType: '04 / Brand Voice & Type',
    uploadAsset: 'Upload Brand Asset',
    extractColors: 'Extract Palette',
    regionMarket: 'Regional Market',
    currency: 'Currency',
    wcagPassed: 'WCAG AAA Compliant',
    inspectDetails: 'Inspect',
    copyPrompt: 'Copy Prompt',
    exportPng: 'Export PNG',
    themeDark: 'Obsidian Dark',
    themeLight: 'Parchment Light',
  },
  fr: {
    studioTitle: 'Atelier V',
    studioSubtitle: 'Moteur d\'Intelligence d\'Identité Visuelle & d\'Esthétique',
    synthesizeVoice: 'Synthétiser la Voix',
    exportStylebook: 'Exporter le Stylebook',
    tabMoodboard: '01. Moodboard',
    tabColors: '02. Palette',
    tabPhotoshoot: '03. Direction Photo',
    tabVoice: '04. Voix & Typographie',
    aestheticDirection: '01 / Direction Esthétique',
    colorArchitecture: '02 / Architecture Chromatique',
    artDirection: '03 / Direction Artistique',
    brandVoiceType: '04 / Voix & Typographie',
    uploadAsset: 'Importer un Actif',
    extractColors: 'Extraire la Palette',
    regionMarket: 'Marché Régional',
    currency: 'Devise',
    wcagPassed: 'Conforme WCAG AAA',
    inspectDetails: 'Inspecter',
    copyPrompt: 'Copier le Prompt',
    exportPng: 'Exporter PNG',
    themeDark: 'Obsidienne Sombre',
    themeLight: 'Parchemin Clair',
  },
  de: {
    studioTitle: 'Atelier V',
    studioSubtitle: 'Visuelle Marken-Asset & Ästhetik-Engine',
    synthesizeVoice: 'Stimme Synthetisieren',
    exportStylebook: 'Stylebook Exportieren',
    tabMoodboard: '01. Moodboard',
    tabColors: '02. Palette',
    tabPhotoshoot: '03. Fotoshooting',
    tabVoice: '04. Marke & Schrift',
    aestheticDirection: '01 / Ästhetische Richtung',
    colorArchitecture: '02 / Farbarchitektur',
    artDirection: '03 / Art Direction',
    brandVoiceType: '04 / Markenstimme & Typografie',
    uploadAsset: 'Asset Hochladen',
    extractColors: 'Palette Extrahieren',
    regionMarket: 'Regionaler Markt',
    currency: 'Währung',
    wcagPassed: 'WCAG AAA Konform',
    inspectDetails: 'Inspektion',
    copyPrompt: 'Prompt Kopieren',
    exportPng: 'PNG Exportieren',
    themeDark: 'Obsidian Dunkel',
    themeLight: 'Pergament Hell',
  },
  ja: {
    studioTitle: 'アトリエ V',
    studioSubtitle: 'ビジュアルブランドアセット＆美学インテリジェンスエンジン',
    synthesizeVoice: 'ブランドボイス合成',
    exportStylebook: 'スタイルブック出力',
    tabMoodboard: '01. ムードボード',
    tabColors: '02. パレット',
    tabPhotoshoot: '03. 撮影ディレクション',
    tabVoice: '04. ボイス＆フォント',
    aestheticDirection: '01 / デザイン方向性',
    colorArchitecture: '02 / カラーシステム',
    artDirection: '03 / アートディレクション',
    brandVoiceType: '04 / ブランドボイス＆タイポグラフィ',
    uploadAsset: '画像アセットをアップロード',
    extractColors: 'カラー抽出',
    regionMarket: 'ターゲット地域',
    currency: '通貨設定',
    wcagPassed: 'WCAG AAA 適合',
    inspectDetails: '詳細を見る',
    copyPrompt: 'プロンプト複製',
    exportPng: 'PNG書き出し',
    themeDark: 'オブシディアンダーク',
    themeLight: 'パーチメントライト',
  },
  ar: {
    studioTitle: 'أتيليه V',
    studioSubtitle: 'محرك هوية العلامة التجارية والجماليات البصرية',
    synthesizeVoice: 'توليد نبرة الصوت',
    exportStylebook: 'تصدير دليل الهوية',
    tabMoodboard: '01. لوحة الإلهام',
    tabColors: '02. لوحة الألوان',
    tabPhotoshoot: '03. الإخراج والتصوير',
    tabVoice: '04. النبرة والخطوط',
    aestheticDirection: '01 / الاتجاه الجمالي',
    colorArchitecture: '02 / هندسة الألوان',
    artDirection: '03 / الإخراج الفني',
    brandVoiceType: '04 / نبرة الصوت والخطوط',
    uploadAsset: 'رفع صورة الهوية',
    extractColors: 'استخراج الألوان',
    regionMarket: 'السوق الإقليمي',
    currency: 'العملة',
    wcagPassed: 'متوافق مع WCAG AAA',
    inspectDetails: 'معاينة التفاصيل',
    copyPrompt: 'نسخ الأمر',
    exportPng: 'تصدير PNG',
    themeDark: 'داكن أوبسيديان',
    themeLight: 'فاتح ورقي',
  },
};
