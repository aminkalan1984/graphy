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
