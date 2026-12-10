import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  ArrowUpLeft,
  MousePointerClick,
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
  computeZoomAtPoint,
  createAmbientParticles,
  createStreamPackets,
  MAX_GRAPH_ZOOM,
  MIN_GRAPH_ZOOM,
  stepStreamProgress,
} from '../utils/graphParticles';

interface ExponentialGraphProps {
  highlightedSectionId: string | null;
  growthMode: boolean;
  onToggleGrowthMode: () => void;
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

export const ExponentialGraph: React.FC<ExponentialGraphProps> = ({
  highlightedSectionId,
  growthMode,
  onToggleGrowthMode,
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
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);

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
  const hoveredHubRef = useRef<PositionedHub | null>(null);
  const hoveredLeafRef = useRef<PositionedLeaf | null>(null);

  const [filterSectionId, setFilterSectionId] = useState<string | null>(null);
  const filterSectionRef = useRef<string | null>(null);
  const highlightedSectionRef = useRef<string | null>(highlightedSectionId);
  const growthModeRef = useRef<boolean>(growthMode);

  useEffect(() => {
    highlightedSectionRef.current = highlightedSectionId;
  }, [highlightedSectionId]);

  useEffect(() => {
    growthModeRef.current = growthMode;
  }, [growthMode]);

  useEffect(() => {
    filterSectionRef.current = filterSectionId;
  }, [filterSectionId]);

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

  // Persistent particle streams
  const ambientParticlesRef = useRef(createAmbientParticles(76));
  const streamPacketsRef = useRef(
    createStreamPackets(52, topology.hubs.length + topology.crossEdges.length)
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
  }>({ center: { x: 500, y: 410 }, hubs: [], leaves: [] });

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
    setZoomPercent(100);
    setIsPanned(false);
    setFilterSectionId(null);
  }, []);

  // Native non-passive wheel listener for smooth cursor-anchored zoom (pinch / Ctrl+scroll / wheel-zoom mode)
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

  // Continuous 60fps canvas animation loop with adaptive pacing, particle streams & smooth damping
  useEffect(() => {
    let rafId = 0;
    let timerId = 0;
    let isVisible = true;
    let disposed = false;
    const startTime = performance.now();
    let lastFrameTime = startTime;
    const lastPosCache = new Map<string, string>();
    const prefersReduced =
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

      const { width: w, height: h } = sizeRef.current;

      // 1. Frame-rate-independent inertia + spring damping for pan, zoom, and Growth Mode
      if (!draggingRef.current) {
        if (Math.abs(velocityRef.current.x) > 0.05 || Math.abs(velocityRef.current.y) > 0.05) {
          targetPanRef.current.x += velocityRef.current.x * (dt * 60);
          targetPanRef.current.y += velocityRef.current.y * (dt * 60);
          const friction = Math.exp(-6.5 * dt);
          velocityRef.current.x *= friction;
          velocityRef.current.y *= friction;
        }
      }

      const lerpAlpha = prefersReduced ? 1 : 1 - Math.exp(-15 * dt);
      zoomRef.current += (targetZoomRef.current - zoomRef.current) * lerpAlpha;
      panRef.current.x += (targetPanRef.current.x - panRef.current.x) * lerpAlpha;
      panRef.current.y += (targetPanRef.current.y - panRef.current.y) * lerpAlpha;

      const targetBlend = growthModeRef.current ? 1 : 0;
      if (prefersReduced) {
        growthBlendRef.current = targetBlend;
      } else {
        growthBlendRef.current += (targetBlend - growthBlendRef.current) * (1 - Math.exp(-10 * dt));
        if (Math.abs(targetBlend - growthBlendRef.current) < 0.002) {
          growthBlendRef.current = targetBlend;
        }
      }

      const currentZoom = zoomRef.current;
      const currentPanX = panRef.current.x;
      const currentPanY = panRef.current.y;
      const blend = growthBlendRef.current;
      const elapsed = prefersReduced ? 0 : (now - startTime) * 0.001;

      const canvas = canvasRef.current;
      if (!canvas) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const scalePx = Math.min(w, h) * 0.44 * currentZoom;
      const cxPx = w * 0.5 + currentPanX;
      const cyPx = h * 0.5 + currentPanY;

      // 2. Ambient Space Particle Stream (drifts upward + reacts softly to pointer proximity)
      const ptr = pointerRef.current;
      if (!prefersReduced) {
        for (const p of ambientParticlesRef.current) {
          p.nx += p.vx * dt;
          p.ny += p.vy * dt;
          if (p.ny < -1.12) p.ny = 1.12;
          if (p.nx < -1.2) p.nx = 1.2;
          if (p.nx > 1.2) p.nx = -1.2;

          let px = cxPx + p.nx * scalePx * 1.1;
          let py = cyPx + p.ny * scalePx * 1.1;
          let alpha = p.alpha * (0.72 + 0.28 * Math.sin(elapsed * 1.6 + p.phase));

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
      }

      // Soft cursor light halo when hovering the graph (zero-allocation layered circles)
      if (ptr.active) {
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, 120, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(72, 118, 255, 0.045)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, 58, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(48, 218, 210, 0.075)';
        ctx.fill();
      }

      // 3. Architectural grid & exponential y = e^x baseline in Growth Mode
      if (blend > 0.015) {
        ctx.strokeStyle = `rgba(80, 150, 255, ${(0.085 * blend).toFixed(3)})`;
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
        ctx.strokeStyle = `rgba(40, 215, 200, ${(0.48 * blend).toFixed(3)})`;
        ctx.lineWidth = 1.65;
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

      const center = projectGraphPoint(
        0,
        0,
        w,
        h,
        currentZoom,
        currentPanX,
        currentPanY,
        false,
        0
      );

      const hHub = hoveredHubRef.current;
      const hLeaf = hoveredLeafRef.current;
      const activeSection =
        hHub?.sectionId ??
        hLeaf?.sectionId ??
        filterSectionRef.current ??
        highlightedSectionRef.current;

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
        let hx = p0.x + (p1.x - p0.x) * blend;
        let hy = p0.y + (p1.y - p0.y) * blend;

        if (ptr.active && !draggingRef.current) {
          const mdx = ptr.x - hx;
          const mdy = ptr.y - hy;
          const dist = Math.hypot(mdx, mdy);
          if (dist < 110 && dist > 1) {
            const pull = (1 - dist / 110) * 4.5;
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
        const amp = leaf.featured ? 0 : growthModeRef.current ? 0.0085 : 0.005;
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
        let lx = p0.x + (p1.x - p0.x) * blend;
        let ly = p0.y + (p1.y - p0.y) * blend;

        if (ptr.active && !draggingRef.current) {
          const mdx = ptr.x - lx;
          const mdy = ptr.y - ly;
          const dist = Math.hypot(mdx, mdy);
          if (dist < 85 && dist > 1) {
            const pull = (1 - dist / 85) * 3.5;
            lx += (mdx / dist) * pull;
            ly += (mdy / dist) * pull;
          }
        }

        if (leaf.featured) {
          const tBtn = thumbRefs.current.get(leaf.id);
          if (tBtn) {
            const next = `translate3d(${Math.round(lx - 18)}px, ${Math.round(ly - 12)}px, 0)`;
            if (lastPosCache.get(leaf.id) !== next) {
              lastPosCache.set(leaf.id, next);
              tBtn.style.transform = next;
            }
          }
        }
        return { ...leaf, x: lx, y: ly };
      });

      // 4. Cross-section structural lines
      const streamLanes: {
        ax: number;
        ay: number;
        bx: number;
        by: number;
        active: boolean;
      }[] = [];

      ctx.lineWidth = 0.75;
      for (const edge of topology.crossEdges) {
        const a = hubBySection.get(edge.fromSectionId);
        const b = hubBySection.get(edge.toSectionId);
        if (!a || !b) continue;
        const isHighlighted = Boolean(
          activeSection &&
            (activeSection === a.sectionId || activeSection === b.sectionId)
        );
        ctx.strokeStyle = isHighlighted
          ? 'rgba(130, 185, 255, 0.42)'
          : 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        streamLanes.push({
          ax: a.x,
          ay: a.y,
          bx: b.x,
          by: b.y,
          active: isHighlighted,
        });
      }

      // 5. Center ring -> 11 Section hubs spokes
      for (const hub of positionedHubs) {
        const isFocus = !activeSection || activeSection === hub.sectionId;
        ctx.strokeStyle = isFocus
          ? 'rgba(84, 128, 255, 0.46)'
          : 'rgba(84, 128, 255, 0.13)';
        ctx.lineWidth = activeSection === hub.sectionId ? 1.4 : 0.9;
        ctx.beginPath();
        ctx.moveTo(center.x, center.y);
        ctx.lineTo(hub.x, hub.y);
        ctx.stroke();

        streamLanes.push({
          ax: center.x,
          ay: center.y,
          bx: hub.x,
          by: hub.y,
          active: activeSection === hub.sectionId,
        });
      }

      // 6. Edge Energy Particle Streams (luminescent comet packets flowing along graph highways)
      if (!prefersReduced && streamLanes.length > 0) {
        for (const pkt of streamPacketsRef.current) {
          const lane = streamLanes[pkt.laneIndex % streamLanes.length];
          const boost = lane.active ? 1.85 : growthModeRef.current ? 1.35 : 1;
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

          const baseAlpha = activeSection && !lane.active ? 0.2 : lane.active ? 0.95 : 0.68;
          ctx.lineCap = 'round';

          ctx.strokeStyle = pkt.isCyan
            ? `rgba(56, 232, 214, ${(baseAlpha * 0.35).toFixed(2)})`
            : `rgba(116, 162, 255, ${(baseAlpha * 0.35).toFixed(2)})`;
          ctx.lineWidth = pkt.size * (lane.active ? 1.25 : 0.95);
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(mx, my);
          ctx.stroke();

          ctx.strokeStyle = pkt.isCyan
            ? `rgba(80, 244, 224, ${(baseAlpha * 0.85).toFixed(2)})`
            : `rgba(148, 188, 255, ${(baseAlpha * 0.85).toFixed(2)})`;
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

      // 7. Hub -> Leaf node lines, glow halos & dots
      for (const leaf of positionedLeaves) {
        const parentHub = hubBySection.get(leaf.sectionId);
        if (!parentHub) continue;
        const isSectionActive = !activeSection || activeSection === leaf.sectionId;
        const isHovered = hLeaf?.id === leaf.id;

        if (leaf.isCyanAccent) {
          ctx.strokeStyle = isSectionActive
            ? 'rgba(38, 210, 195, 0.42)'
            : 'rgba(38, 210, 195, 0.08)';
        } else {
          ctx.strokeStyle = isSectionActive
            ? 'rgba(72, 114, 255, 0.45)'
            : 'rgba(72, 114, 255, 0.09)';
        }
        ctx.lineWidth = isHovered ? 1.75 : 0.85;
        ctx.beginPath();
        ctx.moveTo(parentHub.x, parentHub.y);
        ctx.lineTo(leaf.x, leaf.y);
        ctx.stroke();

        // Subtle leaf-pulse along featured active nodes
        if (!prefersReduced && isSectionActive && leaf.featured) {
          const pulseT = ((elapsed * 0.55 + leaf.phase) % 1 + 1) % 1;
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
          ptr.active && !draggingRef.current
            ? Math.max(0, 1 - Math.hypot(ptr.x - leaf.x, ptr.y - leaf.y) / 70) * 1.4
            : 0;
        const r =
          (isHovered ? leaf.radius + 2.8 : leaf.radius + proximityScale) *
          (0.85 + Math.min(0.45, (currentZoom - 1) * 0.25));

        ctx.beginPath();
        ctx.arc(leaf.x, leaf.y, Math.max(1.8, r), 0, Math.PI * 2);
        if (isHovered) {
          ctx.fillStyle = '#ffffff';
        } else if (leaf.isCyanAccent) {
          ctx.fillStyle = isSectionActive ? '#26d4c3' : 'rgba(38, 212, 195, 0.28)';
        } else {
          ctx.fillStyle = isSectionActive ? '#466eff' : 'rgba(70, 110, 255, 0.25)';
        }
        ctx.fill();

        if (isHovered) {
          const pulseR = r + 5 + Math.sin(elapsed * 5) * 1.5;
          ctx.beginPath();
          ctx.arc(leaf.x, leaf.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // 8. Center ring node with subtle pulse
      const corePulse = prefersReduced ? 0 : Math.sin(elapsed * 2.4) * 1.6;
      ctx.beginPath();
      ctx.arc(center.x, center.y, 12 + corePulse, 0, Math.PI * 2);
      ctx.strokeStyle = growthModeRef.current
        ? 'rgba(38, 212, 195, 0.22)'
        : 'rgba(74, 114, 255, 0.22)';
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

      // 9. Section hub squares
      for (const hub of positionedHubs) {
        const isActive = activeSection === hub.sectionId;
        const dimmed = Boolean(activeSection && !isActive);
        const sq = isActive ? 13 : 10;

        if (isActive) {
          ctx.fillStyle = 'rgba(110, 155, 255, 0.28)';
          ctx.fillRect(hub.x - sq, hub.y - sq, sq * 2, sq * 2);
        }

        ctx.fillStyle = dimmed ? 'rgba(92, 122, 255, 0.32)' : hub.accent;
        ctx.fillRect(hub.x - sq / 2, hub.y - sq / 2, sq, sq);
        ctx.strokeStyle = isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.38)';
        ctx.lineWidth = isActive ? 1.5 : 0.75;
        ctx.strokeRect(hub.x - sq / 2, hub.y - sq / 2, sq, sq);
      }

      ctx.restore();

      projectedDataRef.current = {
        center,
        hubs: positionedHubs,
        leaves: positionedLeaves,
      };

      const frameCostMs = performance.now() - frameStart;
      if (prefersReduced) {
        scheduleFrame(80);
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
  }, [topology, sectionIndexById]);

  const findHit = (clientX: number, clientY: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { hub: null, leaf: null };
    const mx = clientX - rect.left;
    const my = clientY - rect.top;

    for (const hub of projectedDataRef.current.hubs) {
      if (Math.hypot(hub.x - mx, hub.y - my) < 22) {
        return { hub, leaf: null };
      }
    }
    let bestLeaf: PositionedLeaf | null = null;
    let bestDist = 20;
    for (const leaf of projectedDataRef.current.leaves) {
      const d = Math.hypot(leaf.x - mx, leaf.y - my);
      if (d < bestDist) {
        bestDist = d;
        bestLeaf = leaf;
      }
    }
    return { hub: null, leaf: bestLeaf };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    }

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
      const nextPanX = dragStartRef.current.panX + totalDx;
      const nextPanY = dragStartRef.current.panY + totalDy;
      targetPanRef.current = { x: nextPanX, y: nextPanY };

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
    if (onHoverSection) {
      onHoverSection(hit.hub?.sectionId ?? hit.leaf?.sectionId ?? null);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
        badge: hoveredLeaf.subsection || 'به‌روزرسانی پاییز ۲۰۲۶',
        x: hoveredLeaf.x,
        y: hoveredLeaf.y,
        articleId: hoveredLeaf.articleId,
      }
    : hoveredHub
      ? {
          sectionId: hoveredHub.sectionId,
          title: `${hoveredHub.number} ${hoveredHub.label}`,
          subtitle: `${hoveredHub.count} قابلیت و ابزار جدید در پاییز ۲۰۲۶. برای مشاهده کلیک کنید.`,
          badge: 'خوشه بخش',
          x: hoveredHub.x,
          y: hoveredHub.y,
          articleId: undefined,
        }
      : null;

  return (
    <div
      ref={containerRef}
      data-component-name="graph"
      dir="ltr"
      role="group"
      aria-label="گراف تعاملی ۲۲۲ قابلیت پاییز ۲۰۲۶"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      onPointerLeave={() => {
        pointerRef.current.active = false;
        draggingRef.current = false;
        setDragging(false);
        hoveredHubRef.current = null;
        hoveredLeafRef.current = null;
        setHoveredHub(null);
        setHoveredLeaf(null);
        if (onHoverSection) onHoverSection(null);
      }}
      style={{
        background: growthMode
          ? 'radial-gradient(circle at 50% 50%, #09183e 0%, #02040e 78%)'
          : 'radial-gradient(circle at 50% 50%, #070b24 0%, #030512 78%)',
      }}
      className={`relative h-[540px] w-full overflow-hidden border border-white/20 select-none lg:h-[820px] ${
        dragging
          ? 'cursor-grabbing'
          : hoveredHub || hoveredLeaf
            ? 'cursor-pointer'
            : 'cursor-grab'
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full touch-none"
      />

      {/* Miniature floating UI preview cards attached to featured leaf nodes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {staticFeaturedThumbs.map((leaf, idx) => {
          const activeSec =
            hoveredHub?.sectionId ??
            hoveredLeaf?.sectionId ??
            filterSectionId ??
            highlightedSectionId;
          const isDimmed = Boolean(activeSec && activeSec !== leaf.sectionId);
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
              onClick={(e) => {
                e.stopPropagation();
                onSelectSection(leaf.sectionId, leaf.articleId);
              }}
              aria-label={`مشاهده ${leaf.title}`}
              style={{
                transform: `translate3d(${Math.round(initP.x - 18)}px, ${Math.round(initP.y - 12)}px, 0)`,
                opacity: isDimmed ? 0.16 : 0.94,
              }}
              className={`pointer-events-auto absolute top-0 left-0 flex h-[26px] w-[36px] cursor-pointer flex-col justify-between border p-1 shadow-lg transition-opacity duration-200 hover:z-20 hover:scale-125 ${
                variant === 0
                  ? 'border-white/50 bg-[#f6f7fb]'
                  : variant === 1
                    ? 'border-cyan-300/40 bg-[#0b132b]'
                    : variant === 2
                      ? 'border-emerald-300/40 bg-[#062819]'
                      : variant === 3
                        ? 'border-pink-300/45 bg-[#2d0a24]'
                        : 'border-white/40 bg-[#141b3a]'
              }`}
            >
              {variant === 0 ? (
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

      {/* Section Hub Labels (Persian + tabular counts) */}
      <div className="pointer-events-none absolute inset-0 text-white">
        {staticHubs.map((hub) => {
          const activeSec =
            hoveredHub?.sectionId ??
            hoveredLeaf?.sectionId ??
            filterSectionId ??
            highlightedSectionId;
          const isFocus = !activeSec || activeSec === hub.sectionId;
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

      {/* Top status badges (Zoom Reset or Active Filter) */}
      <div
        dir="rtl"
        onPointerDown={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2"
      >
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

      {/* Interactive Zoom Slider, Wheel-Zoom Lock & Growth Mode Controls */}
      <div
        dir="rtl"
        onPointerDown={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        className="absolute bottom-3 left-3 z-20 flex flex-wrap items-center gap-1.5 border border-white/20 bg-[#050819]/92 p-1 text-xs backdrop-blur-md"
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
          className="h-1 w-20 cursor-pointer accent-cyan-400 sm:w-24"
        />

        <span
          dir="ltr"
          className="min-w-[40px] text-center font-mono text-[11px] text-white/85 tabular-nums"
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
          <span>زوم اسکرول</span>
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
        className="pointer-events-none absolute right-3 bottom-3 z-10 hidden text-[11px] text-white/55 xl:block"
      >
        برای جابه‌جایی بکشید · دوبار کلیک یا Ctrl+اسکرول برای زوم · Shift + ~ حالت رشد
      </div>

      {/* Hover Tooltip Inspection Card */}
      {activeInspection && (
        <div
          dir="rtl"
          style={{
            left: Math.min(Math.max(16, activeInspection.x + 16), size.width - 304),
            top: Math.min(Math.max(48, activeInspection.y - 16), size.height - 140),
          }}
          className="pointer-events-none absolute z-30 w-72 border border-white/30 bg-[#040717]/95 p-3 text-right shadow-2xl backdrop-blur-md"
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
