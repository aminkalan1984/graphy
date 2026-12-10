import { seededUnit } from './graphLayout.ts';

export const MIN_GRAPH_ZOOM = 0.55;
export const MAX_GRAPH_ZOOM = 3.2;

export interface AmbientParticle {
  id: number;
  /** Normalized world space [-1.15, 1.15] */
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  isCyan: boolean;
}

export interface StreamPacket {
  id: number;
  laneIndex: number;
  progress: number;
  speed: number;
  size: number;
  tailLength: number;
  isCyan: boolean;
}

export function clampZoom(zoom: number, min = MIN_GRAPH_ZOOM, max = MAX_GRAPH_ZOOM): number {
  return Math.max(min, Math.min(max, Number(zoom.toFixed(3))));
}

/**
 * Computes the next zoom and pan offsets so the world point directly beneath
 * (cursorX, cursorY) remains anchored during wheel, pinch, or button zoom.
 */
export function computeZoomAtPoint(params: {
  currentZoom: number;
  nextZoom: number;
  cursorX: number;
  cursorY: number;
  width: number;
  height: number;
  panX: number;
  panY: number;
}): { zoom: number; panX: number; panY: number } {
  const clampedNext = clampZoom(params.nextZoom);
  const safeCurrent = Math.max(0.01, params.currentZoom);
  const ratio = clampedNext / safeCurrent;

  const centerX = params.width * 0.5;
  const centerY = params.height * 0.5;

  const relX = params.cursorX - (centerX + params.panX);
  const relY = params.cursorY - (centerY + params.panY);

  return {
    zoom: clampedNext,
    panX: params.panX + relX * (1 - ratio),
    panY: params.panY + relY * (1 - ratio),
  };
}

export function createAmbientParticles(count = 72): AmbientParticle[] {
  const list: AmbientParticle[] = [];
  for (let i = 0; i < count; i++) {
    const key = `amb-${i}`;
    list.push({
      id: i,
      nx: (seededUnit(key, 11) - 0.5) * 2.25,
      ny: (seededUnit(key, 12) - 0.5) * 2.05,
      vx: (seededUnit(key, 13) - 0.5) * 0.032,
      vy: -0.012 - seededUnit(key, 14) * 0.026,
      size: 0.9 + seededUnit(key, 15) * 1.9,
      alpha: 0.16 + seededUnit(key, 16) * 0.42,
      phase: seededUnit(key, 17) * Math.PI * 2,
      isCyan: seededUnit(key, 18) > 0.48,
    });
  }
  return list;
}

export function createStreamPackets(count = 44, laneCount = 20): StreamPacket[] {
  const safeLanes = Math.max(1, laneCount);
  const packets: StreamPacket[] = [];
  for (let i = 0; i < count; i++) {
    const key = `pkt-${i}`;
    packets.push({
      id: i,
      laneIndex: i % safeLanes,
      progress: seededUnit(key, 21),
      speed: 0.16 + seededUnit(key, 22) * 0.24,
      size: 1.4 + seededUnit(key, 23) * 1.4,
      tailLength: 0.045 + seededUnit(key, 24) * 0.055,
      isCyan: seededUnit(key, 25) > 0.42,
    });
  }
  return packets;
}

export function stepStreamProgress(
  progress: number,
  speed: number,
  dtSeconds: number,
  boostMultiplier = 1
): number {
  const next = progress + speed * boostMultiplier * dtSeconds;
  return ((next % 1) + 1) % 1;
}

/**
 * Shortest Euclidean distance from point (px, py) to segment (ax, ay) -> (bx, by)
 * plus normalized projection parameter t in [0, 1].
 */
export function distanceToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): { dist: number; t: number; closestX: number; closestY: number } {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  if (lenSq <= 0.0001) {
    return {
      dist: Math.hypot(px - ax, py - ay),
      t: 0,
      closestX: ax,
      closestY: ay,
    };
  }
  const t = Math.max(0, Math.min(1, ((px - ax) * abx + (py - ay) * aby) / lenSq));
  const closestX = ax + abx * t;
  const closestY = ay + aby * t;
  return {
    dist: Math.hypot(px - closestX, py - closestY),
    t,
    closestX,
    closestY,
  };
}

export interface SpringNodeState {
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

/**
 * Integrates spring-damper forces so dragged hubs pull connected neighbors softly
 * and smoothly relax back to equilibrium when released.
 */
export function stepSpringRelaxation(
  nodes: Record<string, SpringNodeState>,
  pinnedId: string | null,
  neighbors: ReadonlyArray<{ from: string; to: string }>,
  dtSeconds: number,
  stiffness = 28,
  damping = 7.2,
  coupling = 14
): void {
  const dt = Math.min(0.035, Math.max(0.001, dtSeconds));
  const keys = Object.keys(nodes);
  const fx: Record<string, number> = {};
  const fy: Record<string, number> = {};

  for (const id of keys) {
    const n = nodes[id];
    fx[id] = -stiffness * n.ox - damping * n.vx;
    fy[id] = -stiffness * n.oy - damping * n.vy;
  }

  for (const edge of neighbors) {
    const a = nodes[edge.from];
    const b = nodes[edge.to];
    if (!a || !b) continue;
    const dx = b.ox - a.ox;
    const dy = b.oy - a.oy;
    fx[edge.from] += coupling * dx;
    fy[edge.from] += coupling * dy;
    fx[edge.to] -= coupling * dx;
    fy[edge.to] -= coupling * dy;
  }

  for (const id of keys) {
    if (id === pinnedId) {
      nodes[id].vx = 0;
      nodes[id].vy = 0;
      continue;
    }
    const n = nodes[id];
    n.vx += fx[id] * dt;
    n.vy += fy[id] * dt;
    n.ox += n.vx * dt;
    n.oy += n.vy * dt;
    if (Math.abs(n.ox) < 0.05 && Math.abs(n.oy) < 0.05 && Math.abs(n.vx) < 0.1 && Math.abs(n.vy) < 0.1) {
      n.ox = 0;
      n.oy = 0;
      n.vx = 0;
      n.vy = 0;
    }
  }
}

export type CanvasQualityTier = 'high' | 'balanced' | 'eco';

export interface AdaptiveQualityConfig {
  tier: CanvasQualityTier;
  labelFa: string;
  dprCap: number;
  ambientRatio: number;
  packetRatio: number;
}

export function computeAdaptiveQuality(
  emaFrameMs: number,
  motionLevel: 'full' | 'reduced' | 'off' = 'full'
): AdaptiveQualityConfig {
  if (motionLevel === 'off') {
    return {
      tier: 'eco',
      labelFa: 'ثابت (بدون حرکت)',
      dprCap: 1.5,
      ambientRatio: 0,
      packetRatio: 0,
    };
  }
  if (motionLevel === 'reduced' || emaFrameMs > 18) {
    return {
      tier: 'eco',
      labelFa: 'بهینه',
      dprCap: 1.25,
      ambientRatio: 0.4,
      packetRatio: 0.45,
    };
  }
  if (emaFrameMs > 9.5) {
    return {
      tier: 'balanced',
      labelFa: 'متعادل',
      dprCap: 1.5,
      ambientRatio: 0.68,
      packetRatio: 0.72,
    };
  }
  return {
    tier: 'high',
    labelFa: 'بالا (۶۰fps)',
    dprCap: 2,
    ambientRatio: 1,
    packetRatio: 1,
  };
}

