// A product's brand colour can be too dark to read as text on the dark theme, so
// text in that colour is nudged toward the page's foreground (lighter on dark,
// slightly deeper on light). Fills, glows and borders use the raw colour.
export function accentText(accent: string): string {
  return `color-mix(in srgb, ${accent} 62%, var(--foreground))`;
}

export function accentGlow(accent: string, strength = 22): string {
  return `color-mix(in srgb, ${accent} ${strength}%, transparent)`;
}
