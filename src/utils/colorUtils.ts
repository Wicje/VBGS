import { ColorSwatch } from '../types';

export interface ColorVariations {
  hex: string;
  tints: string[];
  shades: string[];
  rgb: string;
  hsl: string;
  contrastWhite: number;
  contrastBlack: number;
  isAccessibleOnDark: boolean;
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  let cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split('').map(c => c + c).join('');
  }
  const num = parseInt(cleanHex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (c: number) => Math.max(0, Math.min(255, c)).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function getLuminance(r: number, g: number, b: number): number {
  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return Number(((brightest + 0.05) / (darkest + 0.05)).toFixed(2));
}

export function getColorDetails(hex: string): ColorVariations {
  const { r, g, b } = hexToRgb(hex);

  // Generate tints (lighten)
  const tints = [0.2, 0.4, 0.6, 0.8].map(factor => {
    const nr = Math.round(r + (255 - r) * factor);
    const ng = Math.round(g + (255 - g) * factor);
    const nb = Math.round(b + (255 - b) * factor);
    return rgbToHex(nr, ng, nb);
  });

  // Generate shades (darken)
  const shades = [0.2, 0.4, 0.6, 0.8].map(factor => {
    const nr = Math.round(r * (1 - factor));
    const ng = Math.round(g * (1 - factor));
    const nb = Math.round(b * (1 - factor));
    return rgbToHex(nr, ng, nb);
  });

  // HSL
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;
  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
      case gNorm: h = (bNorm - rNorm) / d + 2; break;
      case bNorm: h = (rNorm - gNorm) / d + 4; break;
    }
    h /= 6;
  }

  const contrastWhite = getContrastRatio(hex, '#FFFFFF');
  const contrastBlack = getContrastRatio(hex, '#000000');

  return {
    hex: hex.toUpperCase(),
    tints,
    shades,
    rgb: `rgb(${r}, ${g}, ${b})`,
    hsl: `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`,
    contrastWhite,
    contrastBlack,
    isAccessibleOnDark: contrastWhite >= 4.5,
  };
}

export function exportPaletteAsCSS(palette: ColorSwatch[]): string {
  let css = `:root {\n`;
  palette.forEach(swatch => {
    const varName = `--brand-${swatch.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    css += `  ${varName}: ${swatch.hex}; /* ${swatch.role}: ${swatch.usage} */\n`;
  });
  css += `}\n`;
  return css;
}

export function exportPaletteAsTailwind(palette: ColorSwatch[]): string {
  const colorObj: Record<string, string> = {};
  palette.forEach(swatch => {
    const key = swatch.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    colorObj[key] = swatch.hex;
  });
  return `// add to tailwind.config.js under theme.extend.colors\ncolors: ${JSON.stringify({ brand: colorObj }, null, 2)}`;
}

export function exportPaletteAsJSON(palette: ColorSwatch[], brandName: string): string {
  return JSON.stringify({
    brandName,
    createdWith: 'ATELIER V - Visual Brand Asset Generator',
    exportedAt: new Date().toISOString(),
    palette
  }, null, 2);
}
