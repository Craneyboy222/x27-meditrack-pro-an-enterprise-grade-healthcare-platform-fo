/* Color utilities */

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  if (!/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) return null;
  let c = hex.substring(1).split('');
  if (c.length === 3) {
    c = [c[0], c[0], c[1], c[1], c[2], c[2]];
  }
  const cHex = parseInt(c.join(''), 16);
  return { r: (cHex >> 16) & 255, g: (cHex >> 8) & 255, b: cHex & 255 };
}

export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
}
