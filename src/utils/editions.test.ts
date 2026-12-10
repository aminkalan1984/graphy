import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBlendedBackground,
  lerpColor,
  SECTION_COLOR_STOPS,
} from './scrollColor.ts';
import {
  buildGraphTopology,
  projectGraphPoint,
} from './graphLayout.ts';
import { filterEditionsArticles } from './searchFilter.ts';

test('lerpColor interpolates cleanly at endpoints and midpoint', () => {
  assert.equal(lerpColor('#051daa', '#7000a9', 0), '#051daa');
  assert.equal(lerpColor('#051daa', '#7000a9', 1), '#7000a9');
  const mid = lerpColor('#000000', '#ffffff', 0.5);
  assert.equal(mid, '#808080');
});

test('computeBlendedBackground tracks sections across scroll range', () => {
  const stops = SECTION_COLOR_STOPS.map((s, idx) => ({
    id: s.id,
    top: idx * 1000,
    color: s.color,
  }));
  assert.equal(computeBlendedBackground(0, stops), '#051daa');
  assert.equal(computeBlendedBackground(2000, stops), '#7000a9');
  assert.equal(computeBlendedBackground(11500, stops), '#0f0f0f');
  const blending = computeBlendedBackground(2900, stops);
  assert.notEqual(blending, '#7000a9');
  assert.notEqual(blending, '#b2005b');
});

test('buildGraphTopology creates hubs, leaves, and deterministic positions', () => {
  const sampleSections = [
    {
      id: 'agentic',
      number: '۰۱',
      title: 'تجارت هوشمند',
      color: '#051daa',
      articleCount: 2,
      articles: [
        { id: 'a1', title: 'مهارت Shop برای هر عامل هوشمند', summary: 'اتصال به shop.md', featured: true },
        { id: 'a2', title: 'کیف‌پول Shop Pay همگانی', summary: 'پرداخت سریع در دستیارها' },
      ],
    },
    {
      id: 'developer',
      number: '۱۱',
      title: 'توسعه‌دهندگان',
      color: '#0f0f0f',
      articleCount: 1,
      articles: [
        { id: 'd1', title: 'سرور یکپارچه One MCP', summary: 'ساخت تجربه خرید هوشمند', featured: true, subsection: 'تجربه‌های هوشمند' },
      ],
    },
  ];
  const topology = buildGraphTopology(sampleSections);
  assert.equal(topology.hubs.length, 2);
  assert.equal(topology.leaves.length, 3);
  assert.ok(topology.crossEdges.length >= 5);

  const pNormal = projectGraphPoint(0.5, -0.5, 1000, 800, 1, 0, 0, false, 10);
  const pGrowth = projectGraphPoint(0.5, -0.5, 1000, 800, 1, 0, 0, true, 10);
  assert.notEqual(pNormal.y, pGrowth.y);
});

test('filterEditionsArticles supports bilingual queries, section filters, and empty browsing', () => {
  const items = [
    {
      id: '1',
      sectionId: 'payments',
      sectionNumber: '۰۶',
      sectionTitle: 'درگاه پرداخت و امنیت تراکنش',
      title: 'پالایش فیش‌های جعلی کارت‌به‌کارت و سفارش‌های مشکوک',
      summary: 'تشخیص اسکرین‌شات‌های جعلی فیش بانکی و تطبیق شاپرک.',
      keywords: 'فیش جعلی کارت‌به‌کارت تقلب شاپرک پرداخت زرین‌پال fraud',
      featured: true,
    },
    {
      id: '2',
      sectionId: 'agentic',
      sectionNumber: '۰۱',
      sectionTitle: 'کشف بازار و هوش مصنوعی',
      title: 'پروتکل shop.md برای خزشگرهای هوشمند و سوشال‌کامرس ایران',
      summary: 'آماده‌سازی کاتالوگ فروشگاه برای موتورهای جستجو و مقایسه قیمت.',
      keywords: 'shop.md تورب اینستاگرام سوشال کامرس AI',
      featured: true,
    },
    {
      id: '3',
      sectionId: 'developer',
      sectionNumber: '۱۱',
      sectionTitle: 'APIها و مهندسی داده بازار',
      title: 'استاندارد ابزارهای WebMCP برای جستجو و تکمیل خرید از دایرکت تا درگاه',
      summary: 'ابزارهای ساختاریافته فروشگاه و استعلام تیپاکس.',
      subsection: 'تجربه‌های هوشمند',
      keywords: 'WebMCP developer',
      featured: false,
    },
  ];

  const fraudResults = filterEditionsArticles(items, 'فیش جعلی');
  assert.equal(fraudResults.length, 1);
  assert.equal(fraudResults[0].id, '1');

  const persianResults = filterEditionsArticles(items, 'شاپرک');
  assert.equal(persianResults.length, 1);
  assert.equal(persianResults[0].id, '1');

  const sectionOnly = filterEditionsArticles(items, '', 40, {
    sectionId: 'developer',
    allowEmptyQuery: true,
  });
  assert.equal(sectionOnly.length, 1);
  assert.equal(sectionOnly[0].id, '3');

  const featuredOnly = filterEditionsArticles(items, '', 40, {
    featuredOnly: true,
    allowEmptyQuery: true,
  });
  assert.equal(featuredOnly.length, 2);
});

import {
  clampZoom,
  computeZoomAtPoint,
  createAmbientParticles,
  createStreamPackets,
  stepStreamProgress,
} from './graphParticles.ts';

test('computeZoomAtPoint keeps cursor world coordinate anchored across zoom', () => {
  assert.equal(clampZoom(10), 3.2);
  assert.equal(clampZoom(0.1), 0.55);

  const width = 1000;
  const height = 800;
  const cursorX = 700;
  const cursorY = 250;
  const initialPanX = 20;
  const initialPanY = -10;
  const currentZoom = 1;
  const nextZoom = 2;

  const worldXBefore = (cursorX - (width * 0.5 + initialPanX)) / currentZoom;
  const worldYBefore = (cursorY - (height * 0.5 + initialPanY)) / currentZoom;

  const res = computeZoomAtPoint({
    currentZoom,
    nextZoom,
    cursorX,
    cursorY,
    width,
    height,
    panX: initialPanX,
    panY: initialPanY,
  });

  const worldXAfter = (cursorX - (width * 0.5 + res.panX)) / res.zoom;
  const worldYAfter = (cursorY - (height * 0.5 + res.panY)) / res.zoom;

  assert.ok(Math.abs(worldXBefore - worldXAfter) < 1e-6);
  assert.ok(Math.abs(worldYBefore - worldYAfter) < 1e-6);
});

test('particle stream generators create deterministic packets and wrap cleanly', () => {
  const ambient = createAmbientParticles(60);
  const packets = createStreamPackets(36, 18);
  assert.equal(ambient.length, 60);
  assert.equal(packets.length, 36);
  assert.ok(packets.every((p) => p.laneIndex >= 0 && p.laneIndex < 18));

  const wrapped = stepStreamProgress(0.95, 0.25, 0.5, 1);
  assert.ok(wrapped >= 0 && wrapped < 1);
  assert.ok(Math.abs(wrapped - 0.075) < 1e-6);
});

import {
  computeAdaptiveQuality,
  distanceToSegment,
  stepSpringRelaxation,
  SpringNodeState,
} from './graphParticles.ts';
import {
  buildMarkdownReport,
  buildUrlSearch,
  GUIDED_TOUR_STOPS,
  matchesUserRole,
  parseUrlState,
} from './urlState.ts';
import { EDITIONS_SECTIONS } from '../data/editionsData.ts';

test('distanceToSegment computes closest point and edge hit distance', () => {
  const hit = distanceToSegment(50, 10, 0, 0, 100, 0);
  assert.equal(hit.dist, 10);
  assert.equal(hit.t, 0.5);
  assert.equal(hit.closestX, 50);
  assert.equal(hit.closestY, 0);
});

test('stepSpringRelaxation pulls connected neighbor and relaxes back toward zero', () => {
  const nodes: Record<string, SpringNodeState> = {
    a: { ox: 60, oy: 0, vx: 0, vy: 0 },
    b: { ox: 0, oy: 0, vx: 0, vy: 0 },
  };
  const edges = [{ from: 'a', to: 'b' }];
  for (let i = 0; i < 12; i++) {
    stepSpringRelaxation(nodes, 'a', edges, 0.016);
  }
  assert.ok(nodes.b.ox > 0, 'neighbor should be pulled toward dragged node');
  const pullPeak = nodes.a.ox;
  for (let i = 0; i < 120; i++) {
    stepSpringRelaxation(nodes, null, edges, 0.02);
  }
  assert.ok(Math.abs(nodes.a.ox) < pullPeak * 0.2, 'node should relax smoothly toward equilibrium');
});

test('computeAdaptiveQuality scales ratios dynamically by frame cost and motion level', () => {
  assert.equal(computeAdaptiveQuality(4, 'full').tier, 'high');
  assert.equal(computeAdaptiveQuality(14, 'full').tier, 'balanced');
  assert.equal(computeAdaptiveQuality(25, 'full').tier, 'eco');
  assert.equal(computeAdaptiveQuality(2, 'off').ambientRatio, 0);
});

test('URL state sync, role matcher, guided tour, and markdown report work cleanly for Iran market suite', () => {
  const qs = buildUrlSearch({
    section: 'payments',
    feature: 'stopping-fraud-shopify-protect',
    role: 'developer',
    growth: true,
    tourStep: 3,
  });
  const parsed = parseUrlState(qs, '#payments');
  assert.equal(parsed.section, 'payments');
  assert.equal(parsed.feature, 'stopping-fraud-shopify-protect');
  assert.equal(parsed.role, 'developer');
  assert.equal(parsed.growth, true);
  assert.equal(parsed.tourStep, 3);

  assert.equal(GUIDED_TOUR_STOPS.length, 10);
  assert.equal(matchesUserRole('developer', { title: 'خزشگر داده و API', summary: 'پایش ترب' }, 'developer'), true);
  assert.equal(matchesUserRole('fulfillment', { title: 'برچسب تیپاکس', summary: 'پست پیشتاز' }, 'developer'), false);
  assert.equal(matchesUserRole('payments', { title: 'فیش جعلی', summary: 'پرداخت اقساطی اسنپ‌پی' }, 'merchant'), true);

  const md = buildMarkdownReport(
    [{ sectionNumber: '۰۶', sectionTitle: 'درگاه پرداخت و امنیت تراکنش', title: 'پالایش فیش جعلی', summary: 'تطبیق شاپرک' }],
    'فروشنده اینستاگرامی و مدیر'
  );
  assert.ok(md.includes('پالایش فیش جعلی'));
  assert.ok(md.includes('فروشنده اینستاگرامی و مدیر'));
  assert.ok(md.includes('گزارش استراتژیک پژوهش بازار دیجیتال'));
});

test('EDITIONS_SECTIONS preserves all 11 sections, 222 items, and valid tour stops', () => {
  assert.equal(EDITIONS_SECTIONS.length, 11);
  const totalArticles = EDITIONS_SECTIONS.reduce((acc, s) => acc + s.articles.length, 0);
  assert.equal(totalArticles, 222);

  const allArticleIds = new Set(EDITIONS_SECTIONS.flatMap((s) => s.articles.map((a) => a.id)));
  for (const stop of GUIDED_TOUR_STOPS) {
    if (stop.articleId) {
      assert.ok(allArticleIds.has(stop.articleId), `Missing tour stop article: ${stop.articleId}`);
    }
  }
});


