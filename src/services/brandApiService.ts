import { BrandSystem, ColorSwatch, MoodboardImage, PhotoshootShot } from '../types';
import { PRESET_ARCHETYPES } from '../data/presetArchetypes';
import { synthesizeBrandSystem, CustomBrandParams } from '../utils/aiBrandEngine';

const STORAGE_KEY = 'vbag_saved_brands';

export class BrandApiService {
  /**
   * Fetch all available preset brand systems
   */
  static async getPresetArchetypes(): Promise<Record<string, BrandSystem>> {
    // Simulating API network delay if fetching from remote CDN/database
    return new Promise((resolve) => {
      setTimeout(() => resolve(PRESET_ARCHETYPES), 100);
    });
  }

  /**
   * Generate a custom brand system via AI synthesis engine
   */
  static async generateBespokeBrand(params: CustomBrandParams): Promise<BrandSystem> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const brand = synthesizeBrandSystem(params);
        this.saveCustomBrandLocally(brand);
        resolve(brand);
      }, 400);
    });
  }

  /**
   * Save custom brand system to LocalStorage persistence
   */
  static saveCustomBrandLocally(brand: BrandSystem): void {
    try {
      const saved = this.getLocallySavedBrands();
      saved[brand.id] = brand;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }

  /**
   * Retrieve all locally saved custom brand systems
   */
  static getLocallySavedBrands(): Record<string, BrandSystem> {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  }

  /**
   * Dynamically extract dominant color swatches from an image URL using HTML5 Canvas API
   */
  static async extractPaletteFromImageUrl(imageUrl: string): Promise<ColorSwatch[]> {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(PRESET_ARCHETYPES['old-money-heritage'].colorPalette);
          return;
        }

        canvas.width = 100;
        canvas.height = 100;
        ctx.drawImage(img, 0, 0, 100, 100);

        const imageData = ctx.getImageData(0, 0, 100, 100).data;
        const colorCounts: Record<string, number> = {};

        // Sample every 4th pixel for speed
        for (let i = 0; i < imageData.length; i += 16) {
          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];
          // Round to nearest 16 for color grouping
          const roundR = Math.round(r / 16) * 16;
          const roundG = Math.round(g / 16) * 16;
          const roundB = Math.round(b / 16) * 16;
          const hex = `#${((1 << 24) + (roundR << 16) + (roundG << 8) + roundB).toString(16).slice(1).toUpperCase()}`;
          colorCounts[hex] = (colorCounts[hex] || 0) + 1;
        }

        const sortedHexes = Object.keys(colorCounts).sort((a, b) => colorCounts[b] - colorCounts[a]);
        const topHexes = sortedHexes.slice(0, 6);

        const roles: ColorSwatch['role'][] = ['Primary', 'Secondary', 'Accent', 'Neutral Light', 'Neutral Dark', 'Metallic'];
        const extracted: ColorSwatch[] = topHexes.map((hex, idx) => ({
          hex,
          name: `Extracted Tone ${idx + 1}`,
          role: roles[idx] || 'Accent',
          usage: `Sampled directly from uploaded image asset ${idx + 1}`
        }));

        resolve(extracted.length >= 4 ? extracted : PRESET_ARCHETYPES['old-money-heritage'].colorPalette);
      };

      img.onerror = () => {
        // Fallback on error (CORS or network)
        resolve(PRESET_ARCHETYPES['old-money-heritage'].colorPalette);
      };

      img.src = imageUrl;
    });
  }
}
