export type AestheticPresetId = 
  | 'old-money-heritage'
  | 'luxury-minimalism'
  | 'neo-riviera'
  | 'high-fashion-editorial'
  | 'organic-sanctuary'
  | 'cyber-luxe'
  | 'custom';

export interface MoodboardImage {
  id: string;
  url: string;
  title: string;
  category: 'Atmosphere' | 'Texture' | 'Architecture' | 'Lifestyle' | 'Detail' | 'Typography';
  prompt: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square' | 'tall';
}

export interface ColorSwatch {
  hex: string;
  name: string;
  role: 'Primary' | 'Secondary' | 'Accent' | 'Neutral Light' | 'Neutral Dark' | 'Metallic';
  usage: string;
}

export interface PhotoshootShot {
  id: string;
  title: string;
  type: 'Hero Shot' | 'Macro Detail' | 'In-Situ Lifestyle' | 'Model Portrait' | 'Architectural Flatlay';
  description: string;
  lighting: string;
  cameraLens: string;
  propsLocation: string;
  wardrobeStyling: string;
  aiPrompt: string;
  sampleImageUrl: string;
}

export interface TypographyPairing {
  headingFont: string;
  headingStyle: string;
  bodyFont: string;
  bodyStyle: string;
  accentFont: string;
  accentStyle: string;
  sampleHeadline: string;
  sampleBody: string;
}

export interface BrandVoiceGuideline {
  personalityTraits: string[];
  toneDescription: string;
  dos: string[];
  donts: string[];
  taglineIdeas: string[];
  sampleCopy: {
    heroTitle: string;
    subheading: string;
    brandManifesto: string;
  };
  typography: TypographyPairing;
}

export interface BrandSystem {
  id: AestheticPresetId;
  name: string;
  tagline: string;
  description: string;
  aestheticKeywords: string[];
  brandVoiceSummary: string;
  moodboard: MoodboardImage[];
  colorPalette: ColorSwatch[];
  photoshootShots: PhotoshootShot[];
  brandVoice: BrandVoiceGuideline;
}

export type MoodboardLayout = 'editorial' | 'masonry' | 'grid3x3' | 'minimal2x2';
export type TextureOverlay = 'none' | 'film-grain' | 'linen' | 'glass-glare' | 'vignette';
