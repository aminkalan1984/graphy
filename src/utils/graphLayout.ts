export interface SectionMetaInput {
  id: string;
  number: string;
  title: string;
  color: string;
  articleCount: number;
  articles: {
    id: string;
    title: string;
    summary: string;
    featured?: boolean;
    subsection?: string;
    visualKind?: string;
  }[];
}

export interface GraphHubNode {
  id: string;
  sectionId: string;
  number: string;
  label: string;
  count: number;
  /** Normalized coordinates [-1, 1] in graph space */
  nx: number;
  ny: number;
  color: string;
  accent: string;
}

export interface GraphLeafNode {
  id: string;
  sectionId: string;
  articleId: string;
  title: string;
  summary: string;
  subsection?: string;
  featured: boolean;
  visualKind?: string;
  /** Normalized coordinates [-1, 1] */
  nx: number;
  ny: number;
  /** Base offset from hub in normalized space */
  dx: number;
  dy: number;
  phase: number;
  radius: number;
  isCyanAccent: boolean;
}

export interface GraphCrossEdge {
  fromSectionId: string;
  toSectionId: string;
  label: string;
}

export interface GraphTopology {
  hubs: GraphHubNode[];
  leaves: GraphLeafNode[];
  crossEdges: GraphCrossEdge[];
}

/**
 * Spatial coordinates modeled directly on the live Shopify Editions Fall '26 graph constellation
 * (Agentic top-left-center, Payments top-right, Merchandising far-right, Developer dense center-right,
 * Marketing lower-right, Sidekick bottom-right, Operations bottom, Retail bottom-left, Online left, Fulfillment mid-left, Shop upper-left).
 */
const HUB_POSITIONS: Record<string, { nx: number; ny: number; accent: string }> = {
  agentic: { nx: -0.17, ny: -0.68, accent: '#5680ff' },
  payments: { nx: 0.27, ny: -0.46, accent: '#4f78ff' },
  merchandising: { nx: 0.72, ny: -0.22, accent: '#557eff' },
  developer: { nx: 0.44, ny: -0.10, accent: '#28c7b7' },
  marketing: { nx: 0.65, ny: 0.25, accent: '#4d76ff' },
  sidekick: { nx: 0.29, ny: 0.42, accent: '#28c7b7' },
  operations: { nx: 0.25, ny: 0.74, accent: '#4f78ff' },
  retail: { nx: -0.45, ny: 0.57, accent: '#28c7b7' },
  online: { nx: -0.32, ny: 0.22, accent: '#5c84ff' },
  fulfillment: { nx: -0.60, ny: -0.05, accent: '#5c84ff' },
  shop: { nx: -0.26, ny: -0.25, accent: '#5c84ff' },
};

export const CROSS_SECTION_EDGES: GraphCrossEdge[] = [
  { fromSectionId: 'agentic', toSectionId: 'developer', label: 'API رصد ترند و کاتالوگ بازار' },
  { fromSectionId: 'agentic', toSectionId: 'shop', label: 'تبدیل جستجوی AI به سبد اینستاگرام' },
  { fromSectionId: 'sidekick', toSectionId: 'online', label: 'تست A/B لندینگ بایو و نرخ تبدیل' },
  { fromSectionId: 'sidekick', toSectionId: 'operations', label: 'هشدار افت فروش و حاشیه سود' },
  { fromSectionId: 'retail', toSectionId: 'shop', label: 'باشگاه مشتریان دایرکت و شوروم' },
  { fromSectionId: 'retail', toSectionId: 'fulfillment', label: 'همگام‌سازی موجودی انبار و شعبه' },
  { fromSectionId: 'payments', toSectionId: 'fulfillment', label: 'تایید واریز و تاییدیه ارسال پست' },
  { fromSectionId: 'developer', toSectionId: 'merchandising', label: 'پایش لحظه‌ای قیمت ترب و رقبا' },
  { fromSectionId: 'marketing', toSectionId: 'shop', label: 'انتساب فروش کمپین اینفلوئنسر' },
];

/** Deterministic pseudo-random in [0, 1) from string seed */
export function seededUnit(seed: string, salt = 0): number {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
}

export function buildGraphTopology(sections: SectionMetaInput[]): GraphTopology {
  const hubs: GraphHubNode[] = [];
  const leaves: GraphLeafNode[] = [];

  for (const sec of sections) {
    const pos = HUB_POSITIONS[sec.id] ?? { nx: 0, ny: 0, accent: '#5680ff' };
    hubs.push({
      id: `hub-${sec.id}`,
      sectionId: sec.id,
      number: sec.number,
      label: sec.title,
      count: sec.articles.length,
      nx: pos.nx,
      ny: pos.ny,
      color: sec.color,
      accent: pos.accent,
    });

    const total = sec.articles.length;
    sec.articles.forEach((article, idx) => {
      // Outward radial angle pointing primarily away from graph center (0,0)
      const baseAngle = Math.atan2(pos.ny, pos.nx);
      const spread = total > 25 ? Math.PI * 1.65 : Math.PI * 1.4;
      const frac = total <= 1 ? 0.5 : idx / (total - 1);
      const jitterA = (seededUnit(article.id, 1) - 0.5) * 0.34;
      const angle = baseAngle - spread / 2 + frac * spread + jitterA;

      const isFeatured = Boolean(article.featured);
      const minR = total > 35 ? 0.11 : 0.09;
      const maxR = total > 35 ? 0.34 : 0.27;
      const dist =
        minR +
        seededUnit(article.id, 2) * (maxR - minR) +
        (isFeatured ? 0.035 : 0);

      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;

      leaves.push({
        id: `leaf-${article.id}`,
        sectionId: sec.id,
        articleId: article.id,
        title: article.title,
        summary: article.summary,
        subsection: article.subsection,
        featured: isFeatured,
        visualKind: article.visualKind,
        nx: Math.max(-0.92, Math.min(0.92, pos.nx + dx)),
        ny: Math.max(-0.90, Math.min(0.90, pos.ny + dy)),
        dx,
        dy,
        phase: seededUnit(article.id, 3) * Math.PI * 2,
        radius: isFeatured ? 4.5 : 2.3 + seededUnit(article.id, 4) * 1.8,
        isCyanAccent:
          sec.id === 'developer' ||
          sec.id === 'sidekick' ||
          sec.id === 'retail' ||
          seededUnit(article.id, 5) > 0.72,
      });
    });
  }

  return {
    hubs,
    leaves,
    crossEdges: CROSS_SECTION_EDGES,
  };
}

/**
 * Projects normalized coordinates [-1, 1] into pixel space given viewport width/height,
 * pan offset, zoom scale, and optional Growth Mode exponential warp.
 */
export function projectGraphPoint(
  nx: number,
  ny: number,
  width: number,
  height: number,
  zoom = 1,
  panX = 0,
  panY = 0,
  growthMode = false,
  sectionIndex = 0
): { x: number; y: number } {
  const cx = width * 0.5 + panX;
  const cy = height * 0.5 + panY;
  const scale = Math.min(width, height) * 0.44 * zoom;

  if (!growthMode) {
    return {
      x: cx + nx * scale,
      y: cy + ny * scale,
    };
  }

  // Growth Mode maps hubs cleanly along an ascending y = e^x exponential trajectory
  const t = Math.max(0, Math.min(1, sectionIndex / 10));
  const expX = -0.82 + t * 1.64;
  const expNormalized = (Math.exp(t * 2.4) - 1) / (Math.exp(2.4) - 1);
  const expY = 0.64 - expNormalized * 1.28;
  const staggerY = sectionIndex % 2 === 0 ? -0.17 : 0.17;
  const blend = 0.84;
  const gx = nx * (1 - blend) + expX * blend;
  const gy = ny * (1 - blend) + (expY + staggerY) * blend;

  return {
    x: cx + gx * scale,
    y: cy + gy * scale,
  };
}
