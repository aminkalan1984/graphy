export interface SectionColorStop {
  id: string;
  color: string;
}

export const SECTION_COLOR_STOPS: SectionColorStop[] = [
  { id: 'hero', color: '#051daa' },
  { id: 'agentic', color: '#051daa' },
  { id: 'sidekick', color: '#7000a9' },
  { id: 'online', color: '#b2005b' },
  { id: 'merchandising', color: '#b03400' },
  { id: 'retail', color: '#051daa' },
  { id: 'payments', color: '#00632e' },
  { id: 'operations', color: '#b2005b' },
  { id: 'shop', color: '#7000a9' },
  { id: 'marketing', color: '#b03400' },
  { id: 'fulfillment', color: '#00632e' },
  { id: 'developer', color: '#0f0f0f' },
];

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

export function lerpColor(hexA: string, hexB: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex({
    r: a.r + (b.r - a.r) * clamped,
    g: a.g + (b.g - a.g) * clamped,
    b: a.b + (b.b - a.b) * clamped,
  });
}

export interface SectionPosition {
  id: string;
  top: number;
  color: string;
}

/**
 * Computes the blended page background color for a given viewport anchor Y
 * across ordered section top offsets, matching Shopify's scroll color-mix behavior.
 */
export function computeBlendedBackground(
  anchorY: number,
  sections: SectionPosition[]
): string {
  if (sections.length === 0) return '#051daa';
  if (anchorY <= sections[0].top) return sections[0].color;
  const last = sections[sections.length - 1];
  if (anchorY >= last.top) return last.color;

  for (let i = 0; i < sections.length - 1; i++) {
    const curr = sections[i];
    const next = sections[i + 1];
    if (anchorY >= curr.top && anchorY <= next.top) {
      const span = Math.max(1, next.top - curr.top);
      // Smoothstep easing across section transition zone (last 45% of section or full span)
      const rawT = (anchorY - curr.top) / span;
      const transitionStart = 0.55;
      if (rawT <= transitionStart) return curr.color;
      const localT = (rawT - transitionStart) / (1 - transitionStart);
      const smoothT = localT * localT * (3 - 2 * localT);
      return lerpColor(curr.color, next.color, smoothT);
    }
  }
  return sections[0].color;
}
