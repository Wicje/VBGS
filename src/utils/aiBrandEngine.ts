import { BrandSystem, ColorSwatch, MoodboardImage, PhotoshootShot } from '../types';
import { PRESET_ARCHETYPES } from '../data/presetArchetypes';

export interface CustomBrandParams {
  brandName: string;
  brandVoiceText: string;
  industry: string;
  targetAudience: string;
  formality: number; // 0 (Playful/Casual) to 100 (Formal/Aristocratic)
  heritageVsFuture: number; // 0 (Old Money Heritage) to 100 (Futuristic Cyber)
  boldness: number; // 0 (Subdued Minimalist) to 100 (Avant-Garde Dramatic)
}

export function synthesizeBrandSystem(params: CustomBrandParams): BrandSystem {
  const { brandName, brandVoiceText, industry, targetAudience, formality, heritageVsFuture, boldness } = params;

  // Determine closest base archetype mix
  let baseArchetypeId = 'old-money-heritage';
  if (heritageVsFuture > 70) {
    baseArchetypeId = 'cyber-luxe';
  } else if (boldness > 70) {
    baseArchetypeId = 'high-fashion-editorial';
  } else if (formality < 40 && heritageVsFuture < 40) {
    baseArchetypeId = 'neo-riviera';
  } else if (boldness < 40 && formality > 50) {
    baseArchetypeId = 'luxury-minimalism';
  } else if (formality < 50 && boldness < 50) {
    baseArchetypeId = 'organic-sanctuary';
  }

  const base = PRESET_ARCHETYPES[baseArchetypeId] || PRESET_ARCHETYPES['old-money-heritage'];

  // Dynamically tailor keywords
  const keywords = Array.from(new Set([
    ...base.aestheticKeywords,
    industry ? `${industry} Mastery` : 'Bespoke Quality',
    formality > 60 ? 'Aristocratic Refinement' : 'Relaxed Sophistication',
    heritageVsFuture > 50 ? 'Next-Gen Innovation' : 'Archival Provenance',
    boldness > 60 ? 'High Tension Dynamics' : 'Quiet Luxury Restraint'
  ]));

  // Dynamically synthesize tailored color palette
  let customPalette: ColorSwatch[] = [...base.colorPalette];
  if (boldness > 75) {
    customPalette[1] = { hex: '#E63946', name: 'Imperial Crimson', role: 'Accent', usage: 'High-visibility callouts and editorial tags' };
  } else if (heritageVsFuture > 75) {
    customPalette[0] = { hex: '#0F172A', name: 'Quantum Obsidian Slate', role: 'Primary', usage: 'Dominant dark UI canvas and premium packaging' };
    customPalette[2] = { hex: '#38BDF8', name: 'Electric Azure', role: 'Accent', usage: 'Cyber-luxe status indicator accents' };
  }

  // Synthesize customized Moodboard with prompt tailored to user's brand name & voice
  const customMoodboard: MoodboardImage[] = base.moodboard.map((item, idx) => ({
    ...item,
    id: `custom-mb-${idx}`,
    title: `${item.category}: ${brandName || 'Custom Brand'} Spec ${idx + 1}`,
    prompt: `${item.prompt} -- custom concept for ${brandName || 'Luxury Brand'} targeting ${targetAudience || 'discerning clientele'}`
  }));

  // Synthesize Photoshoot Shots
  const customShots: PhotoshootShot[] = base.photoshootShots.map((shot, idx) => ({
    ...shot,
    id: `custom-ps-${idx}`,
    title: `${shot.title} for ${brandName || 'Brand'}`,
    description: `${shot.description} Tailored specifically for ${targetAudience || 'high net worth patrons'}.`,
    aiPrompt: `${shot.aiPrompt}, concept photoshoot for luxury brand ${brandName || 'Atelier'}, ${industry || 'lifestyle'} photoshoot`
  }));

  return {
    id: 'custom',
    name: brandName || 'Synthesized Bespoke Brand',
    tagline: `Bespoke Visual Asset System for ${brandName || 'Your Brand'}`,
    description: brandVoiceText || `A custom luxury brand identity system blending ${keywords.slice(0, 3).join(', ')}.`,
    aestheticKeywords: keywords,
    brandVoiceSummary: `Tailored for ${targetAudience || 'discerning clients'}. Formality: ${formality}%, Heritage: ${100 - heritageVsFuture}%, Boldness: ${boldness}%.`,
    moodboard: customMoodboard,
    colorPalette: customPalette,
    photoshootShots: customShots,
    brandVoice: {
      ...base.brandVoice,
      personalityTraits: keywords.slice(0, 5),
      taglineIdeas: [
        `${brandName || 'The Brand'}: Redefining Excellence.`,
        `The Art of ${industry || 'Bespoke Luxury'}.`,
        `Where ${keywords[0]} Meets ${keywords[1]}.`,
        `Crafted for ${targetAudience || 'the Discerning Few'}.`
      ],
      sampleCopy: {
        heroTitle: `${(brandName || 'ATELIER').toUpperCase()} — ARCHIVAL REFINEMENT`,
        subheading: `Designed for ${targetAudience || 'those who value uncompromised quality and timeless distinction'}.`,
        brandManifesto: `At ${brandName || 'our house'}, we believe that ${brandVoiceText || 'true luxury is an exercise in absolute mastery. Every detail is calculated to evoke quiet confidence and permanent value.'}`
      }
    }
  };
}
