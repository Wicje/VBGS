import { MoodboardImage } from '../types';

export type ImageSourceProvider = 'pinterest' | 'shotdeck' | 'unsplash' | 'custom-link';

export interface ImageCollection {
  provider: ImageSourceProvider;
  name: string;
  description: string;
  images: MoodboardImage[];
}

export const SHOTDECK_COLLECTION: MoodboardImage[] = [
  {
    id: 'sd-1',
    url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=85',
    title: 'Cinematic Anamorphic Framing (Shotdeck Spec)',
    category: 'Atmosphere',
    prompt: 'Cinematic film still, Dune 2021 aesthetic, Arri Alexa LF 65mm lens, tungsten low-key lighting, desert atmospheric haze --ar 2.39:1',
    aspectRatio: 'landscape'
  },
  {
    id: 'sd-2',
    url: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=85',
    title: '35mm Film Noir Lighting (Shotdeck Spec)',
    category: 'Lifestyle',
    prompt: 'Blade Runner 2049 film still, anamorphic lens flare, cyan and magenta neon illumination, wet asphalt reflection --ar 2.39:1',
    aspectRatio: 'landscape'
  },
  {
    id: 'sd-3',
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
    title: 'High-Contrast Architectural Symmetry (Shotdeck Spec)',
    category: 'Architecture',
    prompt: 'The Crown series cinematography, Panavision C-Series anamorphic, vintage warm interior lighting, high tension framing --ar 16:9',
    aspectRatio: 'landscape'
  }
];

export const PINTEREST_COLLECTION: MoodboardImage[] = [
  {
    id: 'pin-1',
    url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
    title: 'Atum Editorial Pin #26740810',
    category: 'Architecture',
    prompt: 'Russian graphic studio Pinterest editorial pin, minimalist black and cream layout, sharp serif typography, high-end identity --ar 4:5',
    aspectRatio: 'portrait'
  },
  {
    id: 'pin-2',
    url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85',
    title: 'Vogue Atelier Editorial Pin',
    category: 'Lifestyle',
    prompt: 'High fashion editorial Pinterest board, model in black architectural dress, high contrast flash photography --ar 3:4',
    aspectRatio: 'portrait'
  },
  {
    id: 'pin-3',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
    title: 'Travertine Villa Architecture Pin',
    category: 'Architecture',
    prompt: 'Minimalist Pinterest villa architecture board, travertine marble wall, geometric sunlight shadows --ar 4:5',
    aspectRatio: 'portrait'
  }
];

export class ImageSourceService {
  /**
   * Import custom image from Pinterest Pin URL or direct link
   */
  static parseCustomPinUrl(url: string, title?: string): MoodboardImage {
    // If user inputs a direct image URL or Pinterest link
    const cleanUrl = url.trim();
    return {
      id: `imported-pin-${Date.now()}`,
      url: cleanUrl.startsWith('http') ? cleanUrl : 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
      title: title || 'Imported Reference Pin',
      category: 'Atmosphere',
      prompt: `Imported reference asset from ${cleanUrl}`,
      aspectRatio: 'portrait'
    };
  }

  /**
   * Get visual assets for selected provider
   */
  static getProviderAssets(provider: ImageSourceProvider): MoodboardImage[] {
    switch (provider) {
      case 'shotdeck':
        return SHOTDECK_COLLECTION;
      case 'pinterest':
        return PINTEREST_COLLECTION;
      default:
        return PINTEREST_COLLECTION;
    }
  }
}
