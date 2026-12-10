import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  ArrowUpLeft,
  MousePointerClick,
  Magnet,
  SlidersHorizontal,
  Download,
  Contrast,
  Activity,
} from 'lucide-react';
import { EDITIONS_SECTIONS, EditionSection } from '../data/editionsData';
import {
  buildGraphTopology,
  GraphHubNode,
  GraphLeafNode,
  projectGraphPoint,
} from '../utils/graphLayout';
import {
  clampZoom,
  computeAdaptiveQuality,
  computeZoomAtPoint,
  createAmbientParticles,
  createStreamPackets,
  distanceToSegment,
  MAX_GRAPH_ZOOM,
  MIN_GRAPH_ZOOM,
  SpringNodeState,
  stepSpringRelaxation,
  stepStreamProgress,
} from '../utils/graphParticles';
import { ROLE_SECTION_PRIORITY, UserRole } from '../utils/urlState';

export type MotionLevel = 'full' | 'reduced' | 'off';

interface ExponentialGraphProps {
  highlightedSectionId: string | null;
  focusedArticleId?: string | null;
  growthMode: boolean;
  activeRole?: UserRole;
  motionLevel: MotionLevel;
  highContrast: boolean;
  onToggleGrowthMode: () => void;
  onChangeMotionLevel: (level: MotionLevel) => void;
  onToggleHighContrast: () => void;
  onSelectSection: (sectionId: string, articleId?: string) => void;
  onHoverSection?: (sectionId: string | null) => void;
}

interface PositionedHub extends GraphHubNode {
  x: number;
  y: number;
}

interface PositionedLeaf extends GraphLeafNode {
  x: number;
  y: number;
}

interface ProjectedCrossEdge {
  fromSectionId: string;
  toSectionId: string;
  fromTitle: string;
  toTitle: string;
  label: string;
  ax: number;
  ay: number;
  bx: number;
  by: number;
}

export const ExponentialGraph: React.FC<ExponentialGraphProps> = ({
  highlightedSectionId,
  focusedArticleId = null,
  growthMode,
  activeRole = 'all',
  motionLevel,
  highContrast,
  onToggleGrowthMode,
  onChangeMotionLevel,
  onToggleHighContrast,
  onSelectSection,
  onHoverSection,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 1000, height: 820 });
  const sizeRef = useRef({ width: 1000, height: 820 });

  // Animated physics refs (60fps without tearing down rAF on interaction)
  const zoomRef = useRef(1);
  const targetZoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const targetPanRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const growthBlendRef = useRef<number>(growthMode ? 1 : 0);

  const [zoomPercent, setZoomPercent] = useState(100);
  const [isPanned, setIsPanned] = useState(false);
  const [wheelZoomEnabled, setWheelZoomEnabled] = useState(false);
  const [forceMode, setForceMode] = useState(false);
  const forceModeRef = useRef(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [qualityLabel, setQualityLabel] = useState('بالا (۶۰fps)');
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);
  const pointerStartedOnCanvasRef = useRef(false);

  // Multi-touch pinch state
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStateRef = useRef<{ dist: number; midX: number; midY: number } | null>(null);

  // Force-directed hub spring state
  const springNodesRef = useRef<Record<string, SpringNodeState>>({});
  const draggedHubIdRef = useRef<string | null>(null);
  const hubDragStartRef = useRef<{
    x: number;
    y: number;
    baseOx: number;
    baseOy: number;
  } | null>(null);

  const dragStartRef = useRef<{
    x: number;
    y: number;
    panX: number;
    panY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
  } | null>(null);

  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const [hoveredHub, setHoveredHub] = useState<PositionedHub | null>(null);
  const [hoveredLeaf, setHoveredLeaf] = useState<PositionedLeaf | null>(null);
  const [hoveredEdge, setHoveredEdge] = useState<{
    edge: ProjectedCrossEdge;
    x: number;
    y: number;
  } | null>(null);
  const hoveredHubRef = useRef<PositionedHub | null>(null);
  const hoveredLeafRef = useRef<PositionedLeaf | null>(null);
  const hoveredEdgeRef = useRef<{ edge: ProjectedCrossEdge; x: number; y: number } | null>(null);

  const [filterSectionId, setFilterSectionId] = useState<string | null>(null);
  const filterSectionRef = useRef<string | null>(null);
  const highlightedSectionRef = useRef<string | null>(highlightedSectionId);
  const focusedArticleRef = useRef<string | null>(focusedArticleId);
  const growthModeRef = useRef<boolean>(growthMode);
  const activeRoleRef = useRef<UserRole>(activeRole);
  const motionLevelRef = useRef<MotionLevel>(motionLevel);
  const highContrastRef = useRef<boolean>(highContrast);
  const emaFrameMsRef = useRef<number>(4);

  useEffect(() => {
    highlightedSectionRef.current = highlightedSectionId;
  }, [highlightedSectionId]);

  useEffect(() => {
    focusedArticleRef.current = focusedArticleId;
  }, [focusedArticleId]);

  useEffect(() => {
    growthModeRef.current = growthMode;
  }, [growthMode]);

  useEffect(() => {
    activeRoleRef.current = activeRole;
  }, [activeRole]);

  useEffect(() => {
    motionLevelRef.current = motionLevel;
  }, [motionLevel]);

  useEffect(() => {
    highContrastRef.current = highContrast;
  }, [highContrast]);

  useEffect(() => {
    filterSectionRef.current = filterSectionId;
  }, [filterSectionId]);

  useEffect(() => {
    forceModeRef.current = forceMode;
  }, [forceMode]);

  const topology = useMemo(
    () =>
      buildGraphTopology(
        EDITIONS_SECTIONS.map((s: EditionSection) => ({
          id: s.id,
          number: s.number,
          title: s.title,
          color: s.color,
          articleCount: s.articles.length,
          articles: s.articles.map((a) => ({
            id: a.id,
            title: a.title,
            summary: a.summary,
            featured: a.featured,
            subsection: a.subsection,
            visualKind: a.visualKind,
          })),
        }))
      ),
    []
  );

  // Initialize spring node states once
  useEffect(() => {
    const initial: Record<string, SpringNodeState> = {};
    for (const h of topology.hubs) {
      initial[h.sectionId] = { ox: 0, oy: 0, vx: 0, vy: 0 };
    }
    springNodesRef.current = initial;
  }, [topology]);

  const springNeighbors = useMemo(
    () =>
      topology.crossEdges.map((e) => ({
        from: e.fromSectionId,
        to: e.toSectionId,
      })),
    [topology]
  );

  const sectionTitleById = useMemo(() => {
    const map = new Map<string, string>();
    EDITIONS_SECTIONS.forEach((s) => map.set(s.id, s.title));
    return map;
  }, []);

  // Persistent particle streams
  const ambientParticlesRef = useRef(createAmbientParticles(80));
  const streamPacketsRef = useRef(
    createStreamPackets(56, topology.hubs.length + topology.crossEdges.length)
  );

  // Measure container dynamically across desktop and mobile
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(300, Math.round(entry.contentRect.width));
        const h = Math.max(460, Math.round(entry.contentRect.height));
        sizeRef.current = { width: w, height: h };
        setSize({ width: w, height: h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const sectionIndexById = useMemo(() => {
    const map = new Map<string, number>();
    EDITIONS_SECTIONS.forEach((s, idx) => map.set(s.id, idx));
    return map;
  }, []);

  const projectedDataRef = useRef<{
    center: { x: number; y: number };
    hubs: PositionedHub[];
    leaves: PositionedLeaf[];
    crossEdges: ProjectedCrossEdge[];
  }>({ center: { x: 500, y: 410 }, hubs: [], leaves: [], crossEdges: [] });

  const hubLabelRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const thumbRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const staticHubs = useMemo(() => topology.hubs, [topology]);
  const staticFeaturedThumbs = useMemo(
    () => topology.leaves.filter((l) => l.featured).slice(0, 22),
    [topology]
  );

  const applyZoomTarget = useCallback(
    (nextZoom: number, cursorX?: number, cursorY?: number) => {
      const { width, height } = sizeRef.current;
      const cx = cursorX ?? width * 0.5;
      const cy = cursorY ?? height * 0.5;
      const res = computeZoomAtPoint({
        currentZoom: targetZoomRef.current,
        nextZoom,
        cursorX: cx,
        cursorY: cy,
        width,
        height,
        panX: targetPanRef.current.x,
        panY: targetPanRef.current.y,
      });
      targetZoomRef.current = res.zoom;
      targetPanRef.current = { x: res.panX, y: res.panY };
      velocityRef.current = { x: 0, y: 0 };
      setZoomPercent(Math.round(res.zoom * 100));
      setIsPanned(Math.abs(res.panX) > 4 || Math.abs(res.panY) > 4);
    },
    []
  );

  const handleResetView = useCallback(() => {
    targetZoomRef.current = 1;
    targetPanRef.current = { x: 0, y: 0 };
    velocityRef.current = { x: 0, y: 0 };
    for (const key of Object.keys(springNodesRef.current)) {
      springNodesRef.current[key] = { ox: 0, oy: 0, vx: 0, vy: 0 };
    }
    setZoomPercent(100);
    setIsPanned(false);
    setFilterSectionId(null);
  }, []);

  const handleExportPng = useCallback(() => {
    const srcCanvas = canvasRef.current;
    if (!srcCanvas) return;
    const { width: w, height: h } = sizeRef.current;
    const exportCanvas = document.createElement('canvas');
    const scale = 2;
    exportCanvas.width = w * scale;
    exportCanvas.height = h * scale;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(scale, scale);
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.7);
    bg.addColorStop(0, growthModeRef.current ? '#09183e' : '#070b24');
    bg.addColorStop(1, '#02040e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.drawImage(srcCanvas, 0, 0, w, h);

    // Stamp crisp Persian hub labels into PNG
    ctx.font = '600 12px Vazirmatn, sans-serif';
    ctx.textBaseline = 'middle';
    for (const hub of projectedDataRef.current.hubs) {
      ctx.fillStyle = 'rgba(4, 8, 28, 0.78)';
      const text = `${hub.label} (${hub.count})`;
      const metrics = ctx.measureText(text);
      const bx = hub.x + 10;
      const by = hub.y - 28;
      ctx.fillRect(bx, by, metrics.width + 12, 20);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, bx + 6, by + 10);
    }

    // Watermark header
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = '500 11px Vazirmatn, sans-serif';
    ctx.fillText('بازارنما ایران · اطلس پژوهش بازار و اینستاگرام (پاییز ۱۴۰۵)', 16, 22);

    const link = document.createElement('a');
    link.download = 'iran-ecommerce-market-graph.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  }, []);

  // Native non-passive wheel listener for smooth cursor-anchored zoom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const shouldZoom = wheelZoomEnabled || e.ctrlKey || e.metaKey;
      if (!shouldZoom) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const factor = Math.exp(-e.deltaY * 0.0022);
      const nextZ = clampZoom(targetZoomRef.current * factor);
      applyZoomTarget(nextZ, cx, cy);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [wheelZoomEnabled, applyZoomTarget]);

  // Continuous 60fps canvas animation loop with semantic zoom, edge labels, spring physics & adaptive quality
  useEffect(() => {
    let rafId = 0;
    let timerId = 0;
    let isVisible = true;
    let disposed = false;
    const startTime = performance.now();
    let lastFrameTime = startTime;
    let qualitySampleTick = 0;
    const lastPosCache = new Map<string, string>();
    const systemReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) io.observe(containerRef.current);

    const scheduleFrame = (delayMs = 0) => {
      if (disposed) return;
      if (delayMs > 0) {
        timerId = window.setTimeout(() => {
          if (!disposed) rafId = requestAnimationFrame(renderFrame);
        }, delayMs);
      } else {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const renderFrame = (now: number) => {
      if (disposed) return;
      const frameStart = performance.now();

      const rawDt = (now - lastFrameTime) * 0.001;
      lastFrameTime = now;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));

      if (!isVisible) {
        scheduleFrame(120);
        return;
      }

      const effectiveMotion: MotionLevel =
        motionLevelRef.current === 'off' || (systemReduced && motionLevelRef.current === 'full')
          ? 'off'
          : motionLevelRef.current;

      const quality = computeAdaptiveQuality(emaFrameMsRef.current, effectiveMotion);
      qualitySampleTick++;
      if (qualitySampleTick % 45 === 0) {
        setQualityLabel((prev) => (prev === quality.labelFa ? prev : quality.labelFa));
      }

      const { width: w, height: h } = sizeRef.current;
      const isOff = effectiveMotion === 'off';
      const hc = highContrastRef.current;

      // 1. Pan inertia + Zoom damping + Growth Mode interpolation
      if (!draggingRef.current && !draggedHubIdRef.current) {
        if (Math.abs(velocityRef.current.x) > 0.05 || Math.abs(velocityRef.current.y) > 0.05) {
          targetPanRef.current.x += velocityRef.current.x * (dt * 60);
          targetPanRef.current.y += velocityRef.current.y * (dt * 60);
          const friction = Math.exp(-6.5 * dt);
          velocityRef.current.x *= friction;
          velocityRef.current.y *= friction;
        }
      }

      const lerpAlpha = isOff ? 1 : 1 - Math.exp(-15 * dt);
      zoomRef.current += (targetZoomRef.current - zoomRef.current) * lerpAlpha;
      panRef.current.x += (targetPanRef.current.x - panRef.current.x) * lerpAlpha;
      panRef.current.y += (targetPanRef.current.y - panRef.current.y) * lerpAlpha;

      const targetBlend = growthModeRef.current ? 1 : 0;
      if (isOff) {
        growthBlendRef.current = targetBlend;
      } else {
        growthBlendRef.current += (targetBlend - growthBlendRef.current) * (1 - Math.exp(-10 * dt));
        if (Math.abs(targetBlend - growthBlendRef.current) < 0.002) {
          growthBlendRef.current = targetBlend;
        }
      }

      // 2. Step Force-Directed Spring Relaxation across hubs
      stepSpringRelaxation(
        springNodesRef.current,
        draggedHubIdRef.current,
        springNeighbors,
        dt
      );

      const currentZoom = zoomRef.current;
      const currentPanX = panRef.current.x;
      const currentPanY = panRef.current.y;
      const blend = growthBlendRef.current;
      const elapsed = isOff ? 0 : (now - startTime) * 0.001;

      const canvas = canvasRef.current;
      if (!canvas) {
        scheduleFrame(16);
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, quality.dprCap);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        scheduleFrame(16);
        return;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const scalePx = Math.min(w, h) * 0.44 * currentZoom;
      const cxPx = w * 0.5 + currentPanX;
      const cyPx = h * 0.5 + currentPanY;

      // 3. Ambient Space Particle Stream (adaptive density + cursor wake)
      const ptr = pointerRef.current;
      const maxAmbient = Math.floor(ambientParticlesRef.current.length * quality.ambientRatio);
      for (let i = 0; i < maxAmbient; i++) {
        const p = ambientParticlesRef.current[i];
        p.nx += p.vx * dt;
        p.ny += p.vy * dt;
        if (p.ny < -1.12) p.ny = 1.12;
        if (p.nx < -1.2) p.nx = 1.2;
        if (p.nx > 1.2) p.nx = -1.2;

        let px = cxPx + p.nx * scalePx * 1.1;
        let py = cyPx + p.ny * scalePx * 1.1;
        let alpha = p.alpha * (0.72 + 0.28 * Math.sin(elapsed * 1.6 + p.phase));
        if (hc) alpha = Math.min(0.95, alpha * 1.35);

        if (ptr.active) {
          const dx = px - ptr.x;
          const dy = py - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145 && dist > 0.5) {
            const push = (1 - dist / 145) * 16;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
            alpha = Math.min(0.95, alpha + (1 - dist / 145) * 0.45);
          }
        }

        if (px < -10 || px > w + 10 || py < -10 || py > h + 10) continue;
        ctx.beginPath();
        ctx.arc(px, py, p.size * (0.8 + currentZoom * 0.16), 0, Math.PI * 2);
        ctx.fillStyle = p.isCyan
          ? `rgba(48, 224, 208, ${alpha.toFixed(3)})`
          : `rgba(110, 155, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (ptr.active && !isOff) {
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, 118, 0, Math.PI * 2);
        ctx.fillStyle = hc ? 'rgba(72, 130, 255, 0.08)' : 'rgba(72, 118, 255, 0.045)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, 54, 0, Math.PI * 2);
        ctx.fillStyle = hc ? 'rgba(48, 232, 220, 0.12)' : 'rgba(48, 218, 210, 0.075)';
        ctx.fill();
      }

      // 4. Growth Mode Architectural Grid & y = e^x Baseline
      if (blend > 0.015) {
        ctx.strokeStyle = `rgba(80, 150, 255, ${((hc ? 0.16 : 0.085) * blend).toFixed(3)})`;
        ctx.lineWidth = 1;
        const step = Math.max(28, 64 * currentZoom);
        const startGx = ((cxPx % step) + step) % step;
        const startGy = ((cyPx % step) + step) % step;
        for (let gx = startGx; gx < w; gx += step) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        for (let gy = startGy; gy < h; gy += step) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        ctx.beginPath();
        for (let px = 0; px <= w; px += 8) {
          const t = px / w;
          const expNorm = (Math.exp(t * 3.1) - 1) / (Math.exp(3.1) - 1);
          const py = h * 0.86 - expNorm * h * 0.72;
          if (px === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(40, 215, 200, ${((hc ? 0.72 : 0.48) * blend).toFixed(3)})`;
        ctx.lineWidth = hc ? 2 : 1.65;
        ctx.stroke();
      }

      const getGrowthHubAnchor = (sIdx: number): { x: number; y: number } => {
        const t = Math.max(0, Math.min(1, sIdx / 10));
        const expX = -0.8 + t * 1.6;
        const expNorm = (Math.exp(t * 2.4) - 1) / (Math.exp(2.4) - 1);
        const expY = 0.62 - expNorm * 1.24 + (sIdx % 2 === 0 ? -0.17 : 0.17);
        return {
          x: cxPx + expX * scalePx,
          y: cyPx + expY * scalePx,
        };
      };

      const center = projectGraphPoint(0, 0, w, h, currentZoom, currentPanX, currentPanY, false, 0);

      const hHub = hoveredHubRef.current;
      const hLeaf = hoveredLeafRef.current;
      const hEdge = hoveredEdgeRef.current?.edge;
      const activeRoleSections =
        activeRoleRef.current === 'all'
          ? null
          : ROLE_SECTION_PRIORITY[activeRoleRef.current];

      const activeSection =
        hHub?.sectionId ??
        hLeaf?.sectionId ??
        filterSectionRef.current ??
        highlightedSectionRef.current;

      const isSectionEmphasized = (secId: string) => {
        if (activeSection) return activeSection === secId;
        if (hEdge) return hEdge.fromSectionId === secId || hEdge.toSectionId === secId;
        if (activeRoleSections) return activeRoleSections.includes(secId);
        return true;
      };

      const growthHubMap = new Map<string, { x: number; y: number }>();

      const positionedHubs: PositionedHub[] = topology.hubs.map((hub) => {
        const sIdx = sectionIndexById.get(hub.sectionId) ?? 0;
        const p0 = projectGraphPoint(
          hub.nx,
          hub.ny,
          w,
          h,
          currentZoom,
          currentPanX,
          currentPanY,
          false,
          sIdx
        );
        const p1 = getGrowthHubAnchor(sIdx);
        growthHubMap.set(hub.sectionId, p1);
        const sp = springNodesRef.current[hub.sectionId] ?? { ox: 0, oy: 0 };
        let hx = p0.x + (p1.x - p0.x) * blend + sp.ox;
        let hy = p0.y + (p1.y - p0.y) * blend + sp.oy;

        if (ptr.active && !draggingRef.current && !draggedHubIdRef.current && !isOff) {
          const mdx = ptr.x - hx;
          const mdy = ptr.y - hy;
          const dist = Math.hypot(mdx, mdy);
          if (dist < 110 && dist > 1) {
            const pull = (1 - dist / 110) * 4;
            hx += (mdx / dist) * pull;
            hy += (mdy / dist) * pull;
          }
        }

        return { ...hub, x: hx, y: hy };
      });

      const hubBySection = new Map<string, PositionedHub>();
      positionedHubs.forEach((hub) => {
        hubBySection.set(hub.sectionId, hub);
        const btn = hubLabelRefs.current.get(hub.id);
        if (btn) {
          const next = `translate3d(${Math.round(hub.x + 12)}px, ${Math.round(hub.y - 24)}px, 0)`;
          if (lastPosCache.get(hub.id) !== next) {
            lastPosCache.set(hub.id, next);
            btn.style.transform = next;
          }
        }
      });

      const positionedLeaves: PositionedLeaf[] = topology.leaves.map((leaf) => {
        const sIdx = sectionIndexById.get(leaf.sectionId) ?? 0;
        const speed = growthModeRef.current ? 0.9 : 0.48;
        const amp = leaf.featured || isOff ? 0 : growthModeRef.current ? 0.0085 : 0.005;
        const ox = amp === 0 ? 0 : Math.sin(elapsed * speed + leaf.phase) * amp;
        const oy = amp === 0 ? 0 : Math.cos(elapsed * speed * 0.85 + leaf.phase) * amp;
        const p0 = projectGraphPoint(
          leaf.nx + ox,
          leaf.ny + oy,
          w,
          h,
          currentZoom,
          currentPanX,
          currentPanY,
          false,
          sIdx
        );
        const hubAnchor = growthHubMap.get(leaf.sectionId) ?? center;
        const p1 = {
          x: hubAnchor.x + (leaf.dx + ox) * scalePx * 0.4,
          y: hubAnchor.y + (leaf.dy + oy) * scalePx * 0.4,
        };
        const sp = springNodesRef.current[leaf.sectionId] ?? { ox: 0, oy: 0 };
        let lx = p0.x + (p1.x - p0.x) * blend + sp.ox * 0.72;
        let ly = p0.y + (p1.y - p0.y) * blend + sp.oy * 0.72;

        if (ptr.active && !draggingRef.current && !draggedHubIdRef.current && !isOff) {
          const mdx = ptr.x - lx;
          const mdy = ptr.y - ly;
          const dist = Math.hypot(mdx, mdy);
          if (dist < 85 && dist > 1) {
            const pull = (1 - dist / 85) * 3.2;
            lx += (mdx / dist) * pull;
            ly += (mdy / dist) * pull;
          }
        }

        if (leaf.featured) {
          const tBtn = thumbRefs.current.get(leaf.id);
          if (tBtn) {
            const offset = currentZoom >= 1.8 ? -26 : -18;
            const next = `translate3d(${Math.round(lx + offset)}px, ${Math.round(ly - 14)}px, 0)`;
            if (lastPosCache.get(leaf.id) !== next) {
              lastPosCache.set(leaf.id, next);
              tBtn.style.transform = next;
            }
          }
        }
        return { ...leaf, x: lx, y: ly };
      });

      // 5. Cross-section edges with directional chevrons & hover labels
      const projectedEdges: ProjectedCrossEdge[] = [];
      const streamLanes: {
        ax: number;
        ay: number;
        bx: number;
        by: number;
        active: boolean;
      }[] = [];

      for (const edge of topology.crossEdges) {
        const a = hubBySection.get(edge.fromSectionId);
        const b = hubBySection.get(edge.toSectionId);
        if (!a || !b) continue;

        const isThisEdgeHovered =
          hEdge &&
          hEdge.fromSectionId === edge.fromSectionId &&
          hEdge.toSectionId === edge.toSectionId;

        const isHighlighted = Boolean(
          isThisEdgeHovered ||
            (activeSection &&
              (activeSection === a.sectionId || activeSection === b.sectionId))
        );

        projectedEdges.push({
          fromSectionId: edge.fromSectionId,
          toSectionId: edge.toSectionId,
          fromTitle: sectionTitleById.get(edge.fromSectionId) ?? edge.fromSectionId,
          toTitle: sectionTitleById.get(edge.toSectionId) ?? edge.toSectionId,
          label: edge.label,
          ax: a.x,
          ay: a.y,
          bx: b.x,
          by: b.y,
        });

        ctx.strokeStyle = isThisEdgeHovered
          ? '#38e8d6'
          : isHighlighted
            ? `rgba(130, 195, 255, ${hc ? 0.72 : 0.46})`
            : `rgba(255, 255, 255, ${hc ? 0.19 : 0.08})`;
        ctx.lineWidth = isThisEdgeHovered ? 2.1 : isHighlighted ? 1.25 : 0.75;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        // Directional chevron arrow along cross-section edge
        if (isHighlighted || currentZoom >= 1.45) {
          const midX = (a.x + b.x) * 0.5;
          const midY = (a.y + b.y) * 0.5;
          const ang = Math.atan2(b.y - a.y, b.x - a.x);
          const arm = isThisEdgeHovered ? 7 : 5;
          ctx.strokeStyle = isThisEdgeHovered
            ? '#ffffff'
            : isHighlighted
              ? 'rgba(56, 232, 214, 0.85)'
              : 'rgba(148, 188, 255, 0.45)';
          ctx.lineWidth = isThisEdgeHovered ? 1.8 : 1.1;
          ctx.beginPath();
          ctx.moveTo(midX - Math.cos(ang - 0.5) * arm, midY - Math.sin(ang - 0.5) * arm);
          ctx.lineTo(midX, midY);
          ctx.lineTo(midX - Math.cos(ang + 0.5) * arm, midY - Math.sin(ang + 0.5) * arm);
          ctx.stroke();
        }

        streamLanes.push({
          ax: a.x,
          ay: a.y,
          bx: b.x,
          by: b.y,
          active: isHighlighted,
        });
      }

      // 6. Center ring -> 11 Section hubs spokes
      for (const hub of positionedHubs) {
        const isFocus = isSectionEmphasized(hub.sectionId);
        ctx.strokeStyle = isFocus
          ? `rgba(84, 134, 255, ${hc ? 0.72 : 0.46})`
          : 'rgba(84, 128, 255, 0.12)';
        ctx.lineWidth = activeSection === hub.sectionId ? 1.5 : 0.9;
        ctx.beginPath();
        ctx.moveTo(center.x, center.y);
        ctx.lineTo(hub.x, hub.y);
        ctx.stroke();

        streamLanes.push({
          ax: center.x,
          ay: center.y,
          bx: hub.x,
          by: hub.y,
          active: activeSection === hub.sectionId || Boolean(activeRoleSections && isFocus),
        });
      }

      // 7. Edge Energy Particle Streams (adaptive packet count)
      const maxPackets = Math.floor(streamPacketsRef.current.length * quality.packetRatio);
      if (maxPackets > 0 && streamLanes.length > 0) {
        ctx.lineCap = 'round';
        for (let i = 0; i < maxPackets; i++) {
          const pkt = streamPacketsRef.current[i];
          const lane = streamLanes[pkt.laneIndex % streamLanes.length];
          const boost = lane.active ? 1.9 : growthModeRef.current ? 1.35 : 1;
          pkt.progress = stepStreamProgress(pkt.progress, pkt.speed, dt, boost);

          const tHead = pkt.progress;
          const tailSpan = pkt.tailLength * (lane.active ? 1.45 : 1);
          const tMid = Math.max(0, tHead - tailSpan * 0.45);
          const tTail = Math.max(0, tHead - tailSpan);
          const hx = lane.ax + (lane.bx - lane.ax) * tHead;
          const hy = lane.ay + (lane.by - lane.ay) * tHead;
          const mx = lane.ax + (lane.bx - lane.ax) * tMid;
          const my = lane.ay + (lane.by - lane.ay) * tMid;
          const tx = lane.ax + (lane.bx - lane.ax) * tTail;
          const ty = lane.ay + (lane.by - lane.ay) * tTail;

          const baseAlpha = activeSection && !lane.active ? 0.2 : lane.active ? 0.96 : 0.68;

          ctx.strokeStyle = pkt.isCyan
            ? `rgba(56, 232, 214, ${(baseAlpha * 0.35).toFixed(2)})`
            : `rgba(116, 162, 255, ${(baseAlpha * 0.35).toFixed(2)})`;
          ctx.lineWidth = pkt.size * (lane.active ? 1.25 : 0.95);
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(mx, my);
          ctx.stroke();

          ctx.strokeStyle = pkt.isCyan
            ? `rgba(80, 244, 224, ${(baseAlpha * 0.88).toFixed(2)})`
            : `rgba(148, 188, 255, ${(baseAlpha * 0.88).toFixed(2)})`;
          ctx.lineWidth = pkt.size * (lane.active ? 1.55 : 1.15);
          ctx.beginPath();
          ctx.moveTo(mx, my);
          ctx.lineTo(hx, hy);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(hx, hy, pkt.size * 0.78, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(240, 252, 255, ${(baseAlpha * 0.95).toFixed(2)})`;
          ctx.fill();
        }
      }

      // 8. Hub -> Leaf lines, dots, guided tour highlight & Semantic Zoom leaf titles (>= 180%)
      const showSemanticLabels = currentZoom >= 1.8;
      const occupiedBuckets = showSemanticLabels ? new Set<string>() : null;
      if (showSemanticLabels) {
        ctx.font = '500 10.5px Vazirmatn, sans-serif';
        ctx.textBaseline = 'middle';
      }

      for (const leaf of positionedLeaves) {
        const parentHub = hubBySection.get(leaf.sectionId);
        if (!parentHub) continue;
        const isSectionActive = isSectionEmphasized(leaf.sectionId);
        const isHovered = hLeaf?.id === leaf.id;
        const isTourFocused = focusedArticleRef.current === leaf.articleId;

        if (leaf.isCyanAccent) {
          ctx.strokeStyle = isSectionActive
            ? `rgba(38, 210, 195, ${hc ? 0.72 : 0.42})`
            : 'rgba(38, 210, 195, 0.08)';
        } else {
          ctx.strokeStyle = isSectionActive
            ? `rgba(72, 114, 255, ${hc ? 0.74 : 0.45})`
            : 'rgba(72, 114, 255, 0.09)';
        }
        ctx.lineWidth = isHovered || isTourFocused ? 1.8 : 0.85;
        ctx.beginPath();
        ctx.moveTo(parentHub.x, parentHub.y);
        ctx.lineTo(leaf.x, leaf.y);
        ctx.stroke();

        if (!isOff && isSectionActive && leaf.featured) {
          const pulseT = (((elapsed * 0.55 + leaf.phase) % 1) + 1) % 1;
          const px = parentHub.x + (leaf.x - parentHub.x) * pulseT;
          const py = parentHub.y + (leaf.y - parentHub.y) * pulseT;
          ctx.beginPath();
          ctx.arc(px, py, 1.45, 0, Math.PI * 2);
          ctx.fillStyle = leaf.isCyanAccent
            ? 'rgba(130, 255, 240, 0.85)'
            : 'rgba(175, 205, 255, 0.85)';
          ctx.fill();
        }

        const proximityScale =
          ptr.active && !draggingRef.current && !isOff
            ? Math.max(0, 1 - Math.hypot(ptr.x - leaf.x, ptr.y - leaf.y) / 70) * 1.4
            : 0;
        const r =
          (isHovered || isTourFocused ? leaf.radius + 2.8 : leaf.radius + proximityScale) *
          (0.85 + Math.min(0.45, (currentZoom - 1) * 0.25));

        ctx.beginPath();
        ctx.arc(leaf.x, leaf.y, Math.max(1.8, r), 0, Math.PI * 2);
        if (isHovered || isTourFocused) {
          ctx.fillStyle = '#ffffff';
        } else if (leaf.isCyanAccent) {
          ctx.fillStyle = isSectionActive ? '#26d4c3' : 'rgba(38, 212, 195, 0.25)';
        } else {
          ctx.fillStyle = isSectionActive ? '#466eff' : 'rgba(70, 110, 255, 0.22)';
        }
        ctx.fill();

        if (isHovered || isTourFocused) {
          const pulseR = r + 5 + (isOff ? 0 : Math.sin(elapsed * 5) * 1.6);
          ctx.beginPath();
          ctx.arc(leaf.x, leaf.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = isTourFocused ? '#38e8d6' : 'rgba(255, 255, 255, 0.72)';
          ctx.lineWidth = isTourFocused ? 1.8 : 1.2;
          ctx.stroke();
        }

        // Semantic Zoom: draw short labels on leaf nodes at >= 180% zoom without collisions
        if (
          showSemanticLabels &&
          occupiedBuckets &&
          isSectionActive &&
          leaf.x > 40 &&
          leaf.x < w - 120 &&
          leaf.y > 24 &&
          leaf.y < h - 48
        ) {
          const gx = Math.floor(leaf.x / 128);
          const gy = Math.floor(leaf.y / 24);
          const key = `${gx}:${gy}`;
          if (!occupiedBuckets.has(key)) {
            occupiedBuckets.add(key);
            const shortTitle =
              leaf.title.length > 22 ? `${leaf.title.slice(0, 21)}…` : leaf.title;
            const tw = ctx.measureText(shortTitle).width;
            ctx.fillStyle = hc ? 'rgba(0, 0, 0, 0.88)' : 'rgba(4, 8, 28, 0.78)';
            ctx.fillRect(leaf.x + r + 5, leaf.y - 9, tw + 10, 18);
            ctx.fillStyle = isHovered || isTourFocused ? '#38e8d6' : 'rgba(255, 255, 255, 0.9)';
            ctx.fillText(shortTitle, leaf.x + r + 10, leaf.y);
          }
        }
      }

      // 9. Center ring node
      const corePulse = isOff ? 0 : Math.sin(elapsed * 2.4) * 1.6;
      ctx.beginPath();
      ctx.arc(center.x, center.y, 12 + corePulse, 0, Math.PI * 2);
      ctx.strokeStyle = growthModeRef.current
        ? 'rgba(38, 212, 195, 0.25)'
        : 'rgba(74, 114, 255, 0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(center.x, center.y, 7, 0, Math.PI * 2);
      ctx.strokeStyle = growthModeRef.current ? '#26d4c3' : '#4a72ff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(center.x, center.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // 10. Section hub squares
      for (const hub of positionedHubs) {
        const isActive =
          activeSection === hub.sectionId ||
          Boolean(hEdge && (hEdge.fromSectionId === hub.sectionId || hEdge.toSectionId === hub.sectionId));
        const dimmed = !isSectionEmphasized(hub.sectionId);
        const sq = isActive ? 13 : 10;

        if (isActive) {
          ctx.fillStyle = 'rgba(110, 155, 255, 0.3)';
          ctx.fillRect(hub.x - sq, hub.y - sq, sq * 2, sq * 2);
        }

        ctx.fillStyle = dimmed ? 'rgba(92, 122, 255, 0.26)' : hub.accent;
        ctx.fillRect(hub.x - sq / 2, hub.y - sq / 2, sq, sq);
        ctx.strokeStyle = isActive || hc ? '#ffffff' : 'rgba(255, 255, 255, 0.42)';
        ctx.lineWidth = isActive ? 1.5 : 0.85;
        ctx.strokeRect(hub.x - sq / 2, hub.y - sq / 2, sq, sq);
      }

      ctx.restore();

      projectedDataRef.current = {
        center,
        hubs: positionedHubs,
        leaves: positionedLeaves,
        crossEdges: projectedEdges,
      };

      const frameCostMs = performance.now() - frameStart;
      emaFrameMsRef.current = emaFrameMsRef.current * 0.88 + frameCostMs * 0.12;

      if (isOff) {
        scheduleFrame(90);
      } else {
        scheduleFrame(frameCostMs > 5 ? 18 : 0);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => {
      disposed = true;
      clearTimeout(timerId);
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [topology, sectionIndexById, springNeighbors, sectionTitleById]);

  const findHit = (clientX: number, clientY: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { hub: null, leaf: null, edgeHit: null };
    const mx = clientX - rect.left;
    const my = clientY - rect.top;

    for (const hub of projectedDataRef.current.hubs) {
      if (Math.hypot(hub.x - mx, hub.y - my) < 22) {
        return { hub, leaf: null, edgeHit: null };
      }
    }
    let bestLeaf: PositionedLeaf | null = null;
    let bestDist = 19;
    for (const leaf of projectedDataRef.current.leaves) {
      const d = Math.hypot(leaf.x - mx, leaf.y - my);
      if (d < bestDist) {
        bestDist = d;
        bestLeaf = leaf;
      }
    }
    if (bestLeaf) {
      return { hub: null, leaf: bestLeaf, edgeHit: null };
    }

    let bestEdge: { edge: ProjectedCrossEdge; x: number; y: number } | null = null;
    let bestEdgeDist = 11;
    for (const edge of projectedDataRef.current.crossEdges) {
      const seg = distanceToSegment(mx, my, edge.ax, edge.ay, edge.bx, edge.by);
      if (seg.dist < bestEdgeDist && seg.t > 0.1 && seg.t < 0.9) {
        bestEdgeDist = seg.dist;
        bestEdge = { edge, x: seg.closestX, y: seg.closestY };
      }
    }

    return { hub: null, leaf: null, edgeHit: bestEdge };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      pointerRef.current = { x: px, y: py, active: true };

      if (activePointersRef.current.has(e.pointerId)) {
        activePointersRef.current.set(e.pointerId, { x: px, y: py });
      }
    }

    // Two-finger touch pinch-to-zoom & pan
    if (activePointersRef.current.size === 2) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) * 0.5;
      const midY = (pts[0].y + pts[1].y) * 0.5;
      if (pinchStateRef.current && pinchStateRef.current.dist > 5) {
        const scaleRatio = dist / pinchStateRef.current.dist;
        const panDx = midX - pinchStateRef.current.midX;
        const panDy = midY - pinchStateRef.current.midY;
        targetPanRef.current.x += panDx;
        targetPanRef.current.y += panDy;
        applyZoomTarget(targetZoomRef.current * scaleRatio, midX, midY);
      }
      pinchStateRef.current = { dist, midX, midY };
      return;
    }

    // Force-directed single hub drag
    if (draggedHubIdRef.current && hubDragStartRef.current) {
      const dx = e.clientX - hubDragStartRef.current.x;
      const dy = e.clientY - hubDragStartRef.current.y;
      const node = springNodesRef.current[draggedHubIdRef.current];
      if (node) {
        node.ox = hubDragStartRef.current.baseOx + dx;
        node.oy = hubDragStartRef.current.baseOy + dy;
      }
      return;
    }

    // Canvas pan drag
    if (draggingRef.current && dragStartRef.current) {
      const now = performance.now();
      const dtMs = Math.max(8, now - dragStartRef.current.lastTime);
      const stepDx = e.clientX - dragStartRef.current.lastX;
      const stepDy = e.clientY - dragStartRef.current.lastY;

      velocityRef.current = {
        x: (stepDx / dtMs) * 14,
        y: (stepDy / dtMs) * 14,
      };

      const totalDx = e.clientX - dragStartRef.current.x;
      const totalDy = e.clientY - dragStartRef.current.y;
      targetPanRef.current = {
        x: dragStartRef.current.panX + totalDx,
        y: dragStartRef.current.panY + totalDy,
      };

      dragStartRef.current.lastX = e.clientX;
      dragStartRef.current.lastY = e.clientY;
      dragStartRef.current.lastTime = now;
      return;
    }

    const hit = findHit(e.clientX, e.clientY);
    if (hit.hub?.id !== hoveredHubRef.current?.id) {
      hoveredHubRef.current = hit.hub;
      setHoveredHub(hit.hub);
    }
    if (hit.leaf?.id !== hoveredLeafRef.current?.id) {
      hoveredLeafRef.current = hit.leaf;
      setHoveredLeaf(hit.leaf);
    }
    const prevEdgeKey = hoveredEdgeRef.current
      ? `${hoveredEdgeRef.current.edge.fromSectionId}-${hoveredEdgeRef.current.edge.toSectionId}`
      : null;
    const nextEdgeKey = hit.edgeHit
      ? `${hit.edgeHit.edge.fromSectionId}-${hit.edgeHit.edge.toSectionId}`
      : null;
    if (prevEdgeKey !== nextEdgeKey || (hit.edgeHit && hoveredEdgeRef.current)) {
      hoveredEdgeRef.current = hit.edgeHit;
      setHoveredEdge(hit.edgeHit);
    }
    if (onHoverSection) {
      onHoverSection(hit.hub?.sectionId ?? hit.leaf?.sectionId ?? null);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartedOnCanvasRef.current = true;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      activePointersRef.current.set(e.pointerId, {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }

    if (activePointersRef.current.size === 2) {
      const pts = Array.from(activePointersRef.current.values());
      pinchStateRef.current = {
        dist: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y),
        midX: (pts[0].x + pts[1].x) * 0.5,
        midY: (pts[0].y + pts[1].y) * 0.5,
      };
      draggingRef.current = false;
      setDragging(false);
      return;
    }

    // Check if user grabbed a Hub node in Force Mode (or with Shift held)
    if (forceModeRef.current || e.shiftKey) {
      const hit = findHit(e.clientX, e.clientY);
      if (hit.hub) {
        draggedHubIdRef.current = hit.hub.sectionId;
        const cur = springNodesRef.current[hit.hub.sectionId] ?? { ox: 0, oy: 0, vx: 0, vy: 0 };
        hubDragStartRef.current = {
          x: e.clientX,
          y: e.clientY,
          baseOx: cur.ox,
          baseOy: cur.oy,
        };
        setDragging(true);
        return;
      }
    }

    const now = performance.now();
    velocityRef.current = { x: 0, y: 0 };
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: targetPanRef.current.x,
      panY: targetPanRef.current.y,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: now,
    };
    draggingRef.current = true;
    setDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchStateRef.current = null;
    }
    if (!pointerStartedOnCanvasRef.current) {
      return;
    }
    pointerStartedOnCanvasRef.current = false;

    if (draggedHubIdRef.current) {
      const movedHub =
        hubDragStartRef.current &&
        Math.hypot(e.clientX - hubDragStartRef.current.x, e.clientY - hubDragStartRef.current.y) > 5;
      const releasedSectionId = draggedHubIdRef.current;
      draggedHubIdRef.current = null;
      hubDragStartRef.current = null;
      setDragging(false);
      if (!movedHub) {
        onSelectSection(releasedSectionId);
      }
      return;
    }

    const moved =
      dragStartRef.current &&
      Math.hypot(e.clientX - dragStartRef.current.x, e.clientY - dragStartRef.current.y) > 5;
    draggingRef.current = false;
    setDragging(false);
    dragStartRef.current = null;
    if (moved) {
      setIsPanned(
        Math.abs(targetPanRef.current.x) > 4 || Math.abs(targetPanRef.current.y) > 4
      );
      return;
    }
    velocityRef.current = { x: 0, y: 0 };

    const hit = findHit(e.clientX, e.clientY);
    if (hit.hub) {
      onSelectSection(hit.hub.sectionId);
    } else if (hit.leaf) {
      onSelectSection(hit.leaf.sectionId, hit.leaf.articleId);
    } else if (hit.edgeHit) {
      onSelectSection(hit.edgeHit.edge.toSectionId);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    if (targetZoomRef.current >= 2.2) {
      handleResetView();
    } else {
      applyZoomTarget(targetZoomRef.current * 1.45, cx, cy);
    }
  };

  const activeInspection = hoveredLeaf
    ? {
        sectionId: hoveredLeaf.sectionId,
        title: hoveredLeaf.title,
        subtitle: hoveredLeaf.summary,
        badge: hoveredLeaf.subsection || 'شاخص پژوهش بازار ۱۴۰۵',
        x: hoveredLeaf.x,
        y: hoveredLeaf.y,
      }
    : hoveredHub
      ? {
          sectionId: hoveredHub.sectionId,
          title: `${hoveredHub.number} ${hoveredHub.label}`,
          subtitle: forceMode
            ? `${hoveredHub.count} شاخص و ابزار · برای بازآرایی نیرو بکشید یا کلیک کنید.`
            : `${hoveredHub.count} شاخص و ابزار پژوهش بازار ایران. برای مشاهده کلیک کنید.`,
          badge: forceMode ? 'خوشه قابل کشیدن (نیرو-محور)' : 'خوشه مطالعاتی بازار',
          x: hoveredHub.x,
          y: hoveredHub.y,
        }
      : hoveredEdge
        ? {
            sectionId: hoveredEdge.edge.toSectionId,
            title: hoveredEdge.edge.label,
            subtitle: `جریان داده و ارتباط بین «${hoveredEdge.edge.fromTitle}» و «${hoveredEdge.edge.toTitle}»`,
            badge: 'ارتباط بین‌بخشی',
            x: hoveredEdge.x,
            y: hoveredEdge.y,
          }
        : null;

  const isHighDetailZoom = zoomPercent >= 180;
  const activeRoleSections =
    activeRole === 'all' ? null : ROLE_SECTION_PRIORITY[activeRole];

  return (
    <div
      ref={containerRef}
      data-component-name="graph"
      dir="ltr"
      role="group"
      aria-label="گراف تعاملی ۲۲۲ شاخص بازار دیجیتال و اینستاگرام ایران"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      onPointerLeave={() => {
        activePointersRef.current.clear();
        pinchStateRef.current = null;
        pointerStartedOnCanvasRef.current = false;
        pointerRef.current.active = false;
        draggingRef.current = false;
        draggedHubIdRef.current = null;
        setDragging(false);
        hoveredHubRef.current = null;
        hoveredLeafRef.current = null;
        hoveredEdgeRef.current = null;
        setHoveredHub(null);
        setHoveredLeaf(null);
        setHoveredEdge(null);
        if (onHoverSection) onHoverSection(null);
      }}
      style={{
        background: highContrast
          ? '#020410'
          : growthMode
            ? 'radial-gradient(circle at 50% 50%, #09183e 0%, #02040e 78%)'
            : 'radial-gradient(circle at 50% 50%, #070b24 0%, #030512 78%)',
      }}
      className={`relative h-[540px] w-full overflow-hidden border select-none lg:h-[820px] ${
        highContrast ? 'border-white/55' : 'border-white/20'
      } ${wheelZoomEnabled || forceMode || zoomPercent > 102 ? 'touch-none' : 'touch-pan-y'} ${
        dragging
          ? 'cursor-grabbing'
          : hoveredHub || hoveredLeaf || hoveredEdge
            ? 'cursor-pointer'
            : 'cursor-grab'
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block h-full w-full"
      />

      {/* Miniature floating UI preview cards (expand with richer Persian details at >= 180% Semantic Zoom) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {staticFeaturedThumbs.map((leaf, idx) => {
          const activeSec =
            hoveredHub?.sectionId ??
            hoveredLeaf?.sectionId ??
            filterSectionId ??
            highlightedSectionId;
          const roleDimmed =
            activeRoleSections && !activeRoleSections.includes(leaf.sectionId);
          const isDimmed = Boolean(
            (activeSec && activeSec !== leaf.sectionId) || (!activeSec && roleDimmed)
          );
          const sIdx = sectionIndexById.get(leaf.sectionId) ?? 0;
          const initP = projectGraphPoint(
            leaf.nx,
            leaf.ny,
            size.width,
            size.height,
            1,
            0,
            0,
            growthMode,
            sIdx
          );
          const variant = idx % 5;
          return (
            <button
              key={leaf.id}
              ref={(el) => {
                if (el) thumbRefs.current.set(leaf.id, el);
                else thumbRefs.current.delete(leaf.id);
              }}
              type="button"
              dir="rtl"
              onPointerDown={(e) => e.stopPropagation()}
              onPointerUp={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSection(leaf.sectionId, leaf.articleId);
              }}
              aria-label={`مشاهده ${leaf.title}`}
              style={{
                transform: `translate3d(${Math.round(initP.x - (isHighDetailZoom ? 26 : 18))}px, ${Math.round(initP.y - 14)}px, 0)`,
                opacity: isDimmed ? 0.16 : 0.96,
              }}
              className={`pointer-events-auto absolute top-0 left-0 flex cursor-pointer flex-col justify-between border shadow-lg transition-[width,height,opacity] duration-200 hover:z-20 ${
                isHighDetailZoom
                  ? 'h-[48px] w-[124px] p-1.5 text-right hover:scale-105'
                  : 'h-[26px] w-[36px] p-1 hover:scale-125'
              } ${
                variant === 0
                  ? 'border-white/55 bg-[#f6f7fb] text-slate-900'
                  : variant === 1
                    ? 'border-cyan-300/50 bg-[#0b132b] text-white'
                    : variant === 2
                      ? 'border-emerald-300/50 bg-[#062819] text-white'
                      : variant === 3
                        ? 'border-pink-300/50 bg-[#2d0a24] text-white'
                        : 'border-white/45 bg-[#141b3a] text-white'
              }`}
            >
              {isHighDetailZoom ? (
                <>
                  <span className="truncate text-[10px] leading-tight font-semibold">
                    {leaf.title}
                  </span>
                  <span className="flex items-center justify-between text-[9px] opacity-75">
                    <span className="truncate">
                      {sectionTitleById.get(leaf.sectionId)}
                    </span>
                    <ArrowUpLeft className="h-2.5 w-2.5 shrink-0" />
                  </span>
                </>
              ) : variant === 0 ? (
                <>
                  <span className="block h-[2px] w-4 bg-slate-800/75" />
                  <span className="flex items-center gap-0.5">
                    <span className="h-[8px] w-[11px] bg-indigo-600/85" />
                    <span className="h-[8px] w-[11px] bg-slate-300" />
                  </span>
                </>
              ) : variant === 1 ? (
                <>
                  <span className="block h-[2px] w-5 bg-cyan-300/80" />
                  <span className="block h-[2px] w-3 bg-white/40" />
                  <span className="block h-[2px] w-4 bg-emerald-400/75" />
                </>
              ) : variant === 2 ? (
                <>
                  <span className="block h-[2px] w-4 bg-emerald-300/85" />
                  <span className="flex items-end gap-[2px]">
                    <span className="h-[5px] w-[3px] bg-emerald-400" />
                    <span className="h-[9px] w-[3px] bg-emerald-300" />
                    <span className="h-[7px] w-[3px] bg-amber-300" />
                    <span className="h-[10px] w-[3px] bg-emerald-400" />
                  </span>
                </>
              ) : variant === 3 ? (
                <>
                  <span className="block h-[2px] w-3 bg-pink-200/80" />
                  <span className="h-[9px] w-full bg-gradient-to-r from-pink-500/70 to-purple-500/70" />
                </>
              ) : (
                <>
                  <span className="block h-[2px] w-4 bg-white/80" />
                  <span className="flex items-center gap-0.5">
                    <span className="h-[7px] w-[11px] bg-blue-400/80" />
                    <span className="h-[7px] w-[11px] bg-cyan-300/65" />
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {/* Section Hub Labels */}
      <div className="pointer-events-none absolute inset-0 text-white">
        {staticHubs.map((hub) => {
          const activeSec =
            hoveredHub?.sectionId ??
            hoveredLeaf?.sectionId ??
            filterSectionId ??
            highlightedSectionId;
          const roleDimmed =
            activeRoleSections && !activeRoleSections.includes(hub.sectionId);
          const isFocus = activeSec
            ? activeSec === hub.sectionId
            : !roleDimmed;
          const sIdx = sectionIndexById.get(hub.sectionId) ?? 0;
          const initP = projectGraphPoint(
            hub.nx,
            hub.ny,
            size.width,
            size.height,
            1,
            0,
            0,
            growthMode,
            sIdx
          );
          return (
            <button
              key={hub.id}
              ref={(el) => {
                if (el) hubLabelRefs.current.set(hub.id, el);
                else hubLabelRefs.current.delete(hub.id);
              }}
              type="button"
              dir="rtl"
              onPointerDown={(e) => e.stopPropagation()}
              onPointerUp={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSection(hub.sectionId);
              }}
              style={{
                transform: `translate3d(${Math.round(initP.x + 12)}px, ${Math.round(initP.y - 24)}px, 0)`,
                opacity: isFocus ? 1 : 0.25,
              }}
              className="pointer-events-auto absolute top-0 left-0 cursor-pointer text-right text-[12px] leading-none font-medium tracking-tight whitespace-nowrap text-white transition-opacity duration-200 hover:text-cyan-200"
            >
              <span>{hub.label}</span>
              <sup className="mr-1 font-mono text-[10px] text-white/65 tabular-nums">
                {hub.count}
              </sup>
            </button>
          );
        })}
      </div>

      {/* Top status badges (Semantic Zoom / Zoom Reset / Force Mode / Filter) */}
      <div
        dir="rtl"
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2"
      >
        {isHighDetailZoom && (
          <span className="border border-emerald-300/40 bg-[#042419]/90 px-2.5 py-1 text-[11px] text-emerald-200 backdrop-blur">
            بزرگ‌نمایی معنایی فعال
          </span>
        )}
        {(zoomPercent !== 100 || isPanned) && (
          <button
            type="button"
            onClick={handleResetView}
            className="flex cursor-pointer items-center gap-1.5 border border-cyan-300/35 bg-[#050819]/90 px-2.5 py-1 text-xs text-cyan-200 backdrop-blur transition hover:border-cyan-300 hover:text-white"
          >
            <span className="font-mono tabular-nums" dir="ltr">
              {zoomPercent}%
            </span>
            <span>· بازنشانی نما</span>
          </button>
        )}
      </div>

      {filterSectionId && (
        <div
          dir="rtl"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 z-20 flex items-center gap-2 border border-white/25 bg-[#050819]/90 px-2.5 py-1 text-xs text-white backdrop-blur"
        >
          <span>
            فیلتر:{' '}
            {EDITIONS_SECTIONS.find((s) => s.id === filterSectionId)?.title ?? filterSectionId}
          </span>
          <button
            type="button"
            onClick={() => setFilterSectionId(null)}
            className="cursor-pointer text-cyan-300 hover:underline"
          >
            پاک کردن
          </button>
        </div>
      )}

      {/* Display / Motion / Contrast / Export Popover */}
      {settingsOpen && (
        <div
          dir="rtl"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
          className="absolute bottom-14 left-3 z-40 w-64 border border-white/25 bg-[#04081e]/95 p-3 text-right text-xs text-white shadow-2xl backdrop-blur-xl"
        >
          <div className="mb-2 flex items-center justify-between border-b border-white/15 pb-1.5">
            <span className="font-medium text-white">تنظیمات گراف و نمایش</span>
            <span className="text-[10px] text-cyan-300">کیفیت: {qualityLabel}</span>
          </div>

          <div className="space-y-2.5">
            <div>
              <div className="mb-1 flex items-center gap-1 text-[11px] text-white/70">
                <Activity className="h-3 w-3" />
                <span>شدت ذرات و حرکت</span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    { id: 'full', label: 'کامل' },
                    { id: 'reduced', label: 'ملایم' },
                    { id: 'off', label: 'بدون حرکت' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChangeMotionLevel(m.id)}
                    className={`cursor-pointer border px-1.5 py-1 text-[11px] transition ${
                      motionLevel === m.id
                        ? 'border-cyan-300 bg-cyan-400/20 text-cyan-200'
                        : 'border-white/15 text-white/75 hover:border-white/35'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleHighContrast}
              aria-pressed={highContrast}
              className={`flex w-full cursor-pointer items-center justify-between border px-2.5 py-1.5 text-[11px] transition ${
                highContrast
                  ? 'border-cyan-300 bg-cyan-400/20 text-cyan-200'
                  : 'border-white/15 text-white/85 hover:border-white/40'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Contrast className="h-3.5 w-3.5" />
                <span>حالت کنتراست بالا</span>
              </span>
              <span>{highContrast ? 'روشن' : 'خاموش'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                handleExportPng();
                setSettingsOpen(false);
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 bg-white px-3 py-1.5 text-[11px] font-medium text-[#051daa] transition hover:bg-white/90"
            >
              <Download className="h-3.5 w-3.5" />
              <span>دانلود تصویر گراف (PNG)</span>
            </button>
          </div>
        </div>
      )}

      {/* Interactive Zoom, Force Physics, Scroll-Zoom & Settings Toolbar */}
      <div
        dir="rtl"
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        className="absolute bottom-3 left-3 z-30 flex flex-wrap items-center gap-1 border border-white/20 bg-[#050819]/92 p-1 text-xs backdrop-blur-md"
      >
        <button
          type="button"
          onClick={onToggleGrowthMode}
          className={`flex cursor-pointer items-center gap-1 px-2 py-1 font-mono transition ${
            growthMode
              ? 'bg-cyan-400/25 text-cyan-200'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
          }`}
          title="Shift + ~ برای تغییر حالت رشد"
        >
          <Sparkles className="h-3 w-3" />
          <span dir="ltr">y = e^x</span>
        </button>

        <button
          type="button"
          aria-pressed={forceMode}
          onClick={() => setForceMode((v) => !v)}
          title="کشیدن خوشه‌ها با فنریت نیرو-محور (یا نگه داشتن Shift)"
          className={`flex cursor-pointer items-center gap-1 px-2 py-1 text-[11px] transition ${
            forceMode
              ? 'bg-cyan-400/25 text-cyan-200'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Magnet className="h-3 w-3" />
          <span className="hidden sm:inline">فیزیک نیرو</span>
        </button>

        <span className="h-4 w-px bg-white/15" />

        <button
          type="button"
          aria-label="کوچک‌نمایی گراف"
          onClick={() => applyZoomTarget(targetZoomRef.current - 0.25)}
          className="cursor-pointer p-1 text-white/75 hover:bg-white/10 hover:text-white"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>

        <input
          type="range"
          min={Math.round(MIN_GRAPH_ZOOM * 100)}
          max={Math.round(MAX_GRAPH_ZOOM * 100)}
          step={5}
          value={zoomPercent}
          aria-label="تنظیم بزرگ‌نمایی گراف"
          onChange={(e) => applyZoomTarget(Number(e.target.value) / 100)}
          className="h-1 w-16 cursor-pointer accent-cyan-400 sm:w-22"
        />

        <span
          dir="ltr"
          className="min-w-[38px] text-center font-mono text-[11px] text-white/85 tabular-nums"
        >
          {zoomPercent}%
        </span>

        <button
          type="button"
          aria-label="بزرگ‌نمایی گراف"
          onClick={() => applyZoomTarget(targetZoomRef.current + 0.25)}
          className="cursor-pointer p-1 text-white/75 hover:bg-white/10 hover:text-white"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>

        <span className="h-4 w-px bg-white/15" />

        <button
          type="button"
          aria-pressed={wheelZoomEnabled}
          onClick={() => setWheelZoomEnabled((v) => !v)}
          title="فعال‌سازی زوم مستقیم با چرخ ماوس روی گراف"
          className={`flex cursor-pointer items-center gap-1 px-2 py-1 text-[11px] transition ${
            wheelZoomEnabled
              ? 'bg-cyan-400/25 text-cyan-200'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <MousePointerClick className="h-3 w-3" />
          <span className="hidden md:inline">زوم اسکرول</span>
        </button>

        <button
          type="button"
          aria-label="تنظیمات گراف و خروجی تصویر"
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen((v) => !v)}
          className={`cursor-pointer p-1 transition ${
            settingsOpen
              ? 'bg-cyan-400/25 text-cyan-200'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          aria-label="بازنشانی نمای گراف"
          onClick={handleResetView}
          className="cursor-pointer p-1 text-white/75 hover:bg-white/10 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Bottom-right Graph Hint */}
      <div
        dir="rtl"
        className="pointer-events-none absolute right-3 bottom-3 z-10 hidden text-[11px] text-white/55 2xl:block"
      >
        بکشید · Shift+کشیدن خوشه برای بازآرایی · دوبار کلیک زوم
      </div>

      {/* Hover Tooltip Inspection Card */}
      {activeInspection && (
        <div
          dir="rtl"
          style={{
            left: Math.min(Math.max(16, activeInspection.x + 16), size.width - 304),
            top: Math.min(Math.max(48, activeInspection.y - 16), Math.max(48, size.height - 204)),
          }}
          className="pointer-events-none absolute z-40 w-72 border border-white/30 bg-[#040717]/95 p-3 text-right shadow-2xl backdrop-blur-md"
        >
          <div className="mb-1 flex items-center justify-between text-[11px] text-cyan-300">
            <span>{activeInspection.badge}</span>
            <ArrowUpLeft className="h-3 w-3" />
          </div>
          <div className="text-sm font-medium text-white">{activeInspection.title}</div>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/75">
            {activeInspection.subtitle}
          </p>
        </div>
      )}
    </div>
  );
};
