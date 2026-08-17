declare module 'jspdf' {
  export class jsPDF {
    constructor(options?: any);
    setFillColor(r: number, g?: number, b?: number, a?: number): void;
    rect(x: number, y: number, w: number, h: number, style?: string): void;
    setTextColor(r: number, g?: number, b?: number): void;
    setFont(fontName: string, fontStyle?: string): void;
    setFontSize(size: number): void;
    text(text: string | string[], x: number, y: number): void;
    setDrawColor(r: number, g?: number, b?: number): void;
    setLineWidth(width: number): void;
    line(x1: number, y1: number, x2: number, y2: number): void;
    splitTextToSize(text: string, maxW: number): string[];
    save(filename: string): void;
  }
  export default jsPDF;
}
