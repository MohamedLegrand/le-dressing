/** Mélange une couleur hex (#RRGGBB) avec du blanc ; ratio = part de blanc (0 → couleur, 1 → blanc) */
export function tint(hex: string, ratio: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * (1 - ratio) + 255 * ratio);
  return `rgb(${ch(16)} ${ch(8)} ${ch(0)})`;
}
