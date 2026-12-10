import React, { useState } from 'react';
import { VisualKind } from '../data/editionsData';
import {
  Check,
  ShieldCheck,
  Terminal,
  Sparkles,
  Plus,
  Minus,
  ShoppingBag,
  MapPin,
  CreditCard,
  Truck,
  Layers,
  MessageSquare,
  FileText,
  Sliders,
  BarChart3,
  Play,
} from 'lucide-react';
import engineerGearImg from '../assets/images/engineer_gear_toy_1796912611197.jpg';

interface ShowcaseVisualProps {
  kind?: VisualKind;
  title: string;
}

export const ShowcaseVisual: React.FC<ShowcaseVisualProps> = ({ kind, title }) => {
  const [mapZoom, setMapZoom] = useState(1);
  const [mapCategory, setMapCategory] = useState<'all' | 'apparel' | 'beauty' | 'home'>('all');
  const [selectedCity, setSelectedCity] = useState<string>('نیویورک · ۲۴۸٬۴۰۰ دلار');
  const [fraudRange, setFraudRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [hoveredBarIdx, setHoveredBarIdx] = useState<number | null>(null);
  const [socksAdded, setSocksAdded] = useState(false);
  const [simStep, setSimStep] = useState<1 | 2 | 3>(1);
  const [simScenario, setSimScenario] = useState<'express' | 'shipping' | 'onepage'>('express');
  const [simRunCount, setSimRunCount] = useState(0);
  const [trafficSplit, setTrafficSplit] = useState<25 | 50 | 75>(75);

  // 1. Shopify Protect Shield + Interactive Fraud Analytics Chart with Bar Tooltip (Section 06 Payments)
  if (kind === 'shopify-protect-shield') {
    const datasets: Record<
      '7d' | '30d' | '90d',
      { total: string; delta: string; bars: { pct: number; label: string; blockedUsd: string; orders: number; tds: number }[] }
    > = {
      '7d': {
        total: '۹۴۲.۱۰ دلار',
        delta: '+۲.۸٪',
        bars: [
          { pct: 45, label: 'شنبه', blockedUsd: '۹۸ دلار', orders: 4, tds: 2 },
          { pct: 58, label: 'یکشنبه', blockedUsd: '۱۳۴ دلار', orders: 6, tds: 3 },
          { pct: 49, label: 'دوشنبه', blockedUsd: '۱۱۲ دلار', orders: 5, tds: 2 },
          { pct: 66, label: 'سه‌شنبه', blockedUsd: '۱۴۶ دلار', orders: 7, tds: 3 },
          { pct: 74, label: 'چهارشنبه', blockedUsd: '۱۶۲ دلار', orders: 8, tds: 4 },
          { pct: 62, label: 'پنج‌شنبه', blockedUsd: '۱۲۸ دلار', orders: 6, tds: 2 },
          { pct: 81, label: 'جمعه', blockedUsd: '۱۶۲ دلار', orders: 9, tds: 4 },
        ],
      },
      '30d': {
        total: '۳٬۰۶۰.۵۰ دلار',
        delta: '+۴.۰٪',
        bars: [38, 52, 44, 71, 63, 84, 58, 92, 69, 77, 88, 96].map((pct, i) => ({
          pct,
          label: `بازه ${i + 1}`,
          blockedUsd: `${Math.round(pct * 3.8)} دلار`,
          orders: Math.max(3, Math.round(pct / 8)),
          tds: Math.max(1, Math.round(pct / 22)),
        })),
      },
      '90d': {
        total: '۹٬۸۴۰.۲۰ دلار',
        delta: '+۶.۴٪',
        bars: [32, 46, 61, 55, 78, 82, 74, 95, 86, 91, 89, 98].map((pct, i) => ({
          pct,
          label: `هفته ${i + 1}`,
          blockedUsd: `${Math.round(pct * 11.4)} دلار`,
          orders: Math.max(6, Math.round(pct / 3.5)),
          tds: Math.max(2, Math.round(pct / 12)),
        })),
      },
    };
    const active = datasets[fraudRange];
    const activeBar = hoveredBarIdx !== null ? active.bars[hoveredBarIdx] : null;

    return (
      <div className="relative flex flex-col gap-3 border border-white/15 bg-[#032613] p-4 text-xs text-white">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="relative border border-white/15 bg-[#041d10] p-3.5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/70">
              <span>پرداخت‌های پرریسک مسدودشده بر اساس ارزش و تعداد</span>
              <div className="flex items-center gap-1 border border-white/15 bg-black/25 p-0.5">
                {(
                  [
                    { id: '7d', label: '۷ روز' },
                    { id: '30d', label: '۳۰ روز' },
                    { id: '90d', label: '۹۰ روز' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFraudRange(tab.id);
                      setHoveredBarIdx(null);
                    }}
                    className={`cursor-pointer px-2 py-0.5 text-[10px] transition ${
                      fraudRange === tab.id
                        ? 'bg-emerald-400 font-medium text-[#022010]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2.5 tabular-nums">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xl font-semibold text-white">{active.total}</span>
                <span className="text-xs text-emerald-300">{active.delta}</span>
              </div>
              {activeBar ? (
                <div className="border border-emerald-300/35 bg-[#021209] px-2 py-1 text-[10px] text-emerald-100">
                  {activeBar.label}: <strong className="text-white">{activeBar.blockedUsd}</strong> ·{' '}
                  {activeBar.orders} سفارش · {activeBar.tds} مورد 3DS
                </div>
              ) : (
                <span className="text-[10px] text-white/45">روی ستون‌ها حرکت کنید</span>
              )}
            </div>
            <div
              onMouseLeave={() => setHoveredBarIdx(null)}
              className="mt-4 flex h-28 items-end gap-1.5 border-b border-white/15 pb-1"
            >
              {active.bars.map((bar, i) => {
                const isBarHovered = hoveredBarIdx === i;
                return (
                  <button
                    key={i}
                    type="button"
                    aria-label={`${bar.label}: ${bar.blockedUsd}`}
                    onMouseEnter={() => setHoveredBarIdx(i)}
                    onFocus={() => setHoveredBarIdx(i)}
                    className={`flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-0.5 outline-none transition-opacity ${
                      hoveredBarIdx !== null && !isBarHovered ? 'opacity-50' : 'opacity-100'
                    }`}
                  >
                    <div
                      style={{ height: `${Math.round(bar.pct * 0.25)}%` }}
                      className={`w-full transition-all duration-200 ${
                        isBarHovered ? 'bg-amber-200' : 'bg-amber-300/60'
                      }`}
                    />
                    <div
                      style={{ height: `${Math.round(bar.pct * 0.65)}%` }}
                      className={`w-full transition-all duration-200 ${
                        isBarHovered ? 'bg-emerald-300 ring-1 ring-white/70' : 'bg-emerald-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] text-white/55 tabular-nums">
              <span>مرداد</span>
              <span>شهریور</span>
              <span>مهر</span>
              <span>آبان</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-4 text-[10px] text-white/75">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 bg-emerald-400" /> مسدودشده توسط شاپیفای
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 bg-amber-300/70" /> عدم تکمیل 3D Secure
              </span>
            </div>
          </div>

          <div className="relative flex min-h-[190px] flex-col items-center justify-center overflow-hidden border border-white/15 bg-[#04190d] p-3 lg:col-span-5">
            <svg viewBox="0 0 220 150" className="h-full w-full">
              <path
                d="M15 35 C55 35 72 55 88 70 L55 110"
                fill="none"
                stroke="#fb7185"
                strokeWidth="1.3"
                strokeDasharray="3 4"
              />
              <circle cx="55" cy="110" r="3" fill="#fb7185" />
              <path
                d="M15 75 L205 75 M15 102 C55 102 72 86 105 86 L205 86"
                fill="none"
                stroke="#34d399"
                strokeWidth="1.5"
                className="flow-stream-dash"
              />
              <g className="shield-pulse" transform="translate(88, 42)">
                <path
                  d="M22 4 L40 12 V28 C40 42 32 52 22 58 C12 52 4 42 4 28 V12 Z"
                  fill="rgba(16, 185, 129, 0.2)"
                  stroke="#34d399"
                  strokeWidth="1.6"
                />
                <path
                  d="M15 29 L20 34 L30 23"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            </svg>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>سپر لحظه‌ای پیش از تایید تراکنش</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Interactive Geospatial Bubble Map with Category Filtering (Section 07 Operations)
  if (kind === 'geospatial-map') {
    const hubs = [
      { name: 'نیویورک · ۲۴۸٬۴۰۰ دلار', cx: 235, cy: 64, r: 14, cats: ['all', 'apparel', 'beauty'] },
      { name: 'سانفرانسیسکو · ۱۸۴٬۱۲۰ دلار', cx: 68, cy: 76, r: 11, cats: ['all', 'apparel', 'home'] },
      { name: 'تورنتو · ۱۴۲٬۸۹۰ دلار', cx: 205, cy: 52, r: 9.5, cats: ['all', 'home', 'beauty'] },
      { name: 'شیکاگو · ۱۱۸٬۵۴۰ دلار', cx: 168, cy: 65, r: 8.5, cats: ['all', 'apparel'] },
      { name: 'آستین · ۹۴٬۲۱۰ دلار', cx: 145, cy: 105, r: 7.5, cats: ['all', 'home'] },
      { name: 'لندن · ۱۶۶٬۳۰۰ دلار', cx: 318, cy: 54, r: 10, cats: ['all', 'beauty', 'apparel'] },
    ];
    const visibleHubs = hubs.filter((h) => h.cats.includes(mapCategory));

    return (
      <div className="relative flex flex-col border border-white/15 bg-[#290517] p-4 text-xs text-white">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-white/90 tabular-nums">
            <MapPin className="h-3.5 w-3.5 text-pink-300" />
            <span>{selectedCity}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="flex items-center gap-1 border border-white/15 bg-black/25 p-0.5">
              {(
                [
                  { id: 'all', label: 'همه' },
                  { id: 'apparel', label: 'پوشاک' },
                  { id: 'beauty', label: 'زیبایی' },
                  { id: 'home', label: 'لوازم خانگی' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setMapCategory(cat.id);
                    const first = hubs.find((h) => h.cats.includes(cat.id));
                    if (first) setSelectedCity(first.name);
                  }}
                  className={`cursor-pointer px-2 py-0.5 text-[10px] transition ${
                    mapCategory === cat.id
                      ? 'bg-pink-400 font-medium text-[#290517]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="بزرگ‌نمایی نقشه"
              onClick={() => setMapZoom((z) => Math.min(1.6, +(z + 0.2).toFixed(1)))}
              className="cursor-pointer border border-white/25 p-1 hover:bg-white/10"
            >
              <Plus className="h-3 w-3" />
            </button>
            <button
              type="button"
              aria-label="کوچک‌نمایی نقشه"
              onClick={() => setMapZoom((z) => Math.max(0.8, +(z - 0.2).toFixed(1)))}
              className="cursor-pointer border border-white/25 p-1 hover:bg-white/10"
            >
              <Minus className="h-3 w-3" />
            </button>
          </div>
        </div>
        <div className="relative h-44 overflow-hidden border border-white/15 bg-[#19030f]">
          <svg
            viewBox="0 0 380 150"
            style={{ transform: `scale(${mapZoom})`, transformOrigin: 'center' }}
            className="h-full w-full transition-transform duration-200"
          >
            <path
              d="M25,45 Q90,25 180,45 T350,40 M20,90 Q120,75 240,100 T360,85"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
            {visibleHubs.map((hub) => {
              const active = selectedCity === hub.name;
              const radiusScale = mapCategory === 'all' ? 1 : 1.15;
              return (
                <g
                  key={hub.name}
                  onClick={() => setSelectedCity(hub.name)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={hub.cx}
                    cy={hub.cy}
                    r={hub.r * 1.45 * radiusScale}
                    fill={active ? 'rgba(244,114,182,0.28)' : 'rgba(96,165,250,0.16)'}
                  />
                  <circle
                    cx={hub.cx}
                    cy={hub.cy}
                    r={hub.r * radiusScale}
                    fill={active ? '#f472b6' : '#3b82f6'}
                    stroke="#ffffff"
                    strokeWidth={active ? 1.5 : 0.7}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  }

  // 3. Universal Checkout + Shop UI (Section 08 Shop)
  if (kind === 'universal-checkout' || kind === 'shop-cart-sync' || kind === 'shop-brand-sync') {
    return (
      <div className="flex flex-col gap-3 border border-white/15 bg-[#24033a] p-4 text-white">
        <div className="flex items-center justify-between border-b border-white/15 pb-2 text-xs text-white/75">
          <span className="flex items-center gap-1.5">
            <ShoppingBag className="h-3.5 w-3.5 text-purple-300" />
            سبد خرید یکپارچه Shop (۳ فروشگاه)
          </span>
          <span>پرداخت تک‌کلیک Shop Pay</span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { brand: 'Cocotte', item: 'قابلمه چدنی ۴.۵ لیتری', price: '۱۶۸ دلار' },
            { brand: 'Vesna', item: 'رومیزی کتان بافت دست', price: '۵۴ دلار' },
            { brand: 'کلکسیون Editions', item: 'جوراب‌های Exponential', price: '۱۸ دلار' },
          ].map((row) => (
            <div key={row.brand} className="border border-white/15 bg-white/5 p-2.5">
              <div className="text-[11px] text-purple-200">{row.brand}</div>
              <div className="mt-1 text-xs font-medium text-white">{row.item}</div>
              <div className="mt-1 text-xs text-white/75 tabular-nums">{row.price}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-white/80 tabular-nums">مجموع ترکیبی: ۲۴۰ دلار</span>
          <button
            type="button"
            onClick={() => setSocksAdded((v) => !v)}
            className="cursor-pointer bg-[#5a31f4] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#6b46fa]"
          >
            {socksAdded ? 'پرداخت با Shop Pay تایید شد ✓' : 'پرداخت با Shop Pay'}
          </button>
        </div>
      </div>
    );
  }

  // 4. Developer CLI / Code Panels
  if (
    kind === 'one-mcp-terminal' ||
    kind === 'cli-store-preview' ||
    kind === 'security-check-cli' ||
    kind === 'hydrogen-cli' ||
    kind === 'liquid-theme-arch'
  ) {
    const snippets: Record<string, { cmd: string; lines: string[]; status: string }> = {
      'one-mcp-terminal': {
        cmd: '$ npx @shopify/shop-mcp search "espresso machine"',
        lines: [
          '✓ متصل به کاتالوگ جهانی شاپیفای (۱ میلیارد+ کالا)',
          '✓ توکن احراز هویت Shop تایید شد · رتبه‌بندی شخصی فعال',
          '→ ۴۲ مورد منطبق یافت شد · تسویه یک‌کلیک Shop Pay آماده',
        ],
        status: 'shop.dev · MCP',
      },
      'cli-store-preview': {
        cmd: '$ shopify store create --preview',
        lines: [
          '✓ آماده‌سازی محیط پیش‌نمایش: preview-89f2.myshopify.com',
          '✓ کاتالوگ نمونه و قالب Liquid طی ۱.۴ ثانیه بارگذاری شد',
          '→ هر زمان آماده فروش شدید بدون از دست دادن کار ثبت کنید',
        ],
        status: 'Shopify CLI',
      },
      'security-check-cli': {
        cmd: '$ shopify app security check --autofix',
        lines: [
          '✓ اسکن ۱۴ مسیر · امضای HMAC و دامنه‌های OAuth تایید شد',
          '! ۱ توصیه امنیتی: اعمال فهرست IP مجاز روی وب‌هوک ادمین',
          '✓ اصلاح از طریق AI Toolkit آماده و بررسی مجدد موفق (۰ خطا)',
        ],
        status: 'امنیت AI Toolkit',
      },
      'hydrogen-cli': {
        cmd: '$ npm create @shopify/hydrogen@latest --template vercel',
        lines: [
          '✓ نصب بسته @shopify/hydrogen-sdk همراه مهارت‌های ایجنت',
          '✓ اتصال حساب کاربری و جستجوی پیش‌بینانه پیکربندی شد',
          '→ آماده استقرار یک‌کلیک روی شبکه Vercel Edge',
        ],
        status: 'Hydrogen SDK',
      },
      'liquid-theme-arch': {
        cmd: '{% section "cocotte-hero" with typed_contract: true %}',
        lines: [
          'block.settings.heading: String!',
          'class="grid grid-cols-12 gap-4 text-white" // Tailwind',
          '→ به‌روزرسانی جزئی بخش در ۱۸ میلی‌ثانیه ارسال شد',
        ],
        status: 'Liquid + Tailwind',
      },
    };
    const data = snippets[kind] ?? snippets['one-mcp-terminal'];

    return (
      <div className="flex flex-col justify-between border border-white/20 bg-[#05070e] p-4 text-xs text-white">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-white/65">
          <span className="flex items-center gap-1.5 font-mono" dir="ltr">
            <Terminal className="h-3.5 w-3.5 text-cyan-300" />
            {data.status}
          </span>
          <span className="text-[11px] text-emerald-300">آماده اجرا</span>
        </div>
        <div className="space-y-1.5">
          <div dir="ltr" className="text-left font-mono text-[11px] text-cyan-200">
            {data.cmd}
          </div>
          {data.lines.map((line, idx) => (
            <div key={idx} className="text-[11px] text-white/80">
              {line}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. Agentic Skill & AI Checkout Chat Previews (Section 01)
  if (
    kind === 'shop-skill-chat' ||
    kind === 'shop-pay-agents' ||
    kind === 'digital-products' ||
    kind === 'product-sourcing' ||
    kind === 'knowledge-base'
  ) {
    return (
      <div className="grid grid-cols-1 gap-3 border border-white/15 bg-[#03136b] p-4 text-white sm:grid-cols-12">
        <div className="flex flex-col justify-between border border-white/15 bg-[#040f4f] p-3 sm:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-blue-200">
            <span className="flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5" />
              {kind === 'knowledge-base'
                ? 'پایگاه دانش · اطلاعات کسب‌وکار'
                : kind === 'digital-products'
                  ? 'محصول دیجیتال · پیش‌نویس هوشمند'
                  : kind === 'product-sourcing'
                    ? 'تامین کالا · Shopify Collective'
                    : 'ChatGPT · Claude · Muse · shop.md'}
            </span>
            <span className="text-emerald-300">همگام‌سازی‌شده</span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="border border-white/10 bg-white/5 px-2.5 py-1.5 text-white/85">
              {kind === 'knowledge-base'
                ? '«زمان‌های ارسال، شرایط گارانتی و سیاست مرجوعی ۳۰ روزه در تمام دستیارها همگام شد.»'
                : kind === 'digital-products'
                  ? '«از فایل fall-lookbook.pdf محصولی با قیمت ۲۴ دلار و لینک دانلود آنی بساز.»'
                  : kind === 'product-sourcing'
                    ? '«فنجان‌های اسپرسو سرامیکی را از تامین‌کنندگان تاییدشده Collective وارد کاتالوگ کن.»'
                    : '«یک قابلمه چدنی مینیمال زیر ۱۸۰ دلار پیدا کن و با Shop Pay تسویه کن.»'}
            </div>
            <div className="flex items-center justify-between border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1.5 text-xs text-cyan-100">
              <span>
                {kind === 'digital-products'
                  ? 'لینک اشتراک آماده · تحویل خودکار'
                  : kind === 'knowledge-base'
                    ? '۴۲ سیاست فروشگاه تایید شد'
                    : '۳ پیشنهاد برگزیده · تسویه فوری Shop Pay'}
              </span>
              <Check className="h-3.5 w-3.5 text-emerald-300" />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between border border-white/15 bg-white p-3 text-[#0b1338] sm:col-span-5">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>{kind === 'product-sourcing' ? 'تامین Collective' : 'کیف‌پول هوشمند'}</span>
            <span className="font-semibold text-[#5a31f4]">Shop Pay</span>
          </div>
          <div className="my-2 flex items-center justify-between border-y border-slate-200 py-2">
            <div>
              <div className="text-xs font-semibold">
                {kind === 'digital-products'
                  ? 'کتابچه دیجیتال پاییز PDF'
                  : kind === 'knowledge-base'
                    ? 'گراف سیاست‌های فروشگاه'
                    : 'قابلمه چدنی Cocotte'}
              </div>
              <div className="text-[11px] text-slate-500">
                {kind === 'knowledge-base' ? 'ChatGPT · Gemini · Claude' : 'ارسال رایگان · تاییدشده'}
              </div>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums">
              {kind === 'digital-products' ? '$24' : kind === 'knowledge-base' ? '100%' : '$168'}
            </span>
          </div>
          <div className="bg-[#5a31f4] py-1.5 text-center text-xs font-medium text-white">
            {kind === 'product-sourcing' ? 'افزودن به کاتالوگ' : 'تایید با یک لمس'}
          </div>
        </div>
      </div>
    );
  }

  // 6. Sidekick Automations & Step-by-Step Interactive SimGym A/B Simulator (Section 02)
  if (kind === 'sidekick-workflow' || kind === 'sidekick-simgym' || kind === 'sidekick-guidance') {
    const scenarioData = {
      express: { label: 'دکمه خرید سریع', baseCvr: 3.1, lift: 11.4 },
      shipping: { label: 'نوار ارسال رایگان', baseCvr: 3.1, lift: 14.2 },
      onepage: { label: 'چیدمان تک‌صفحه‌ای', baseCvr: 3.1, lift: 16.8 },
    }[simScenario];

    const cvrLift = (scenarioData.lift + simRunCount * 0.9).toFixed(1);
    const variantB = +(scenarioData.baseCvr * (1 + Number(cvrLift) / 100)).toFixed(2);

    return (
      <div className="border border-white/15 bg-[#360053] p-4 text-xs text-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5 text-purple-200">
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            سایدکیک · {kind === 'sidekick-simgym' ? 'شبیه‌ساز مرحله‌به‌مرحله A/B (SimGym)' : 'سازنده جریان کار'}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'express', label: 'خرید سریع' },
                { id: 'shipping', label: 'ارسال رایگان' },
                { id: 'onepage', label: 'تک‌صفحه‌ای' },
              ] as const
            ).map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setSimScenario(sc.id);
                  setSimStep(1);
                }}
                className={`cursor-pointer border px-2 py-0.5 text-[10px] transition ${
                  simScenario === sc.id
                    ? 'border-purple-200 bg-purple-300/25 font-medium text-white'
                    : 'border-white/15 text-white/70 hover:text-white'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            {
              num: 1 as const,
              step: '۰۱. انتخاب سناریو',
              desc: `${scenarioData.label} · ${2000 + simRunCount * 500} خریدار مصنوعی`,
            },
            {
              num: 2 as const,
              step: '۰۲. مقایسه نسخه A/B',
              desc: `نسخه A: ${scenarioData.baseCvr}% · نسخه B: ${variantB}%`,
            },
            {
              num: 3 as const,
              step: '۰۳. تایید و انتشار',
              desc: `برنده تایید شد (+${cvrLift}٪ نرخ تبدیل)`,
            },
          ].map((item) => {
            const isActiveStep = simStep === item.num;
            const isCompleted = simStep > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setSimStep(item.num)}
                className={`cursor-pointer border p-2.5 text-right transition ${
                  isActiveStep
                    ? 'border-cyan-300 bg-white/15'
                    : isCompleted
                      ? 'border-emerald-300/40 bg-emerald-500/10'
                      : 'border-white/15 bg-black/25 hover:border-white/35'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-purple-200/90">
                  <span>{item.step}</span>
                  {isCompleted && <Check className="h-3 w-3 text-emerald-300" />}
                </div>
                <div className="mt-1 text-xs text-white">{item.desc}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-2.5">
          <div className="flex flex-1 items-center gap-3 text-[11px]">
            <span className="text-white/70">نتیجه شبیه‌سازی:</span>
            <div className="flex flex-1 items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden bg-white/15">
                <div
                  style={{ width: `${Math.min(96, 45 + simStep * 15 + simRunCount * 4)}%` }}
                  className="h-full bg-gradient-to-l from-emerald-300 to-cyan-400 transition-all duration-300"
                />
              </div>
              <span className="font-mono text-emerald-300 tabular-nums">+{cvrLift}٪</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (simStep < 3) {
                setSimStep((s) => (s + 1) as 1 | 2 | 3);
              } else {
                setSimRunCount((c) => (c + 1) % 5);
                setSimStep(2);
              }
            }}
            className="flex cursor-pointer items-center gap-1 border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] text-white hover:bg-white/20"
          >
            <Play className="h-2.5 w-2.5" />
            <span>{simStep === 3 ? 'تکرار آزمون جدید' : 'اجرای مرحله بعد'}</span>
          </button>
        </div>
      </div>
    );
  }

  // 7. Online / Canvas / Rollouts with Interactive Traffic Split (Section 03)
  if (kind === 'canvas-editor' || kind === 'rollouts-schedule' || kind === 'shopify-inbox') {
    return (
      <div className="border border-white/15 bg-[#53002b] p-4 text-xs text-white">
        <div className="flex items-center justify-between border-b border-white/15 pb-2 text-pink-200">
          <span className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            {kind === 'rollouts-schedule'
              ? 'Rollouts · تقسیم ترافیک آزمون'
              : kind === 'shopify-inbox'
                ? 'Shopify Inbox · دستیار ویترین'
                : 'Canvas · ویرایشگر بصری کل فروشگاه'}
          </span>
          <span className="text-emerald-300">همگام‌سازی زنده</span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-12">
          <div className="border border-white/15 bg-black/25 p-2.5 sm:col-span-7">
            <div className="flex items-center justify-between text-[11px] text-white/70">
              <span>{kind === 'rollouts-schedule' ? 'آزمایش B · صفحه اول جدید' : 'سهم نمایش زنده'}</span>
              <div className="flex gap-1">
                {([25, 50, 75] as const).map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setTrafficSplit(pct)}
                    className={`cursor-pointer border px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                      trafficSplit === pct
                        ? 'border-pink-300 bg-pink-400/30 text-white'
                        : 'border-white/15 text-white/65 hover:text-white'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <div className="h-2 flex-1 bg-white/15">
                <div
                  style={{ width: `${trafficSplit}%` }}
                  className="h-full bg-pink-400 transition-all duration-200"
                />
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums">{trafficSplit}%</span>
            </div>
            <div className="mt-2.5 flex gap-2 text-[11px] text-white/75">
              <span>صفحه خانه</span>
              <span>·</span>
              <span>محصول</span>
              <span>·</span>
              <span>سبد خرید</span>
            </div>
          </div>
          <div className="flex flex-col justify-between border border-white/15 bg-black/25 p-2.5 sm:col-span-5">
            <span className="text-[11px] text-pink-200">وضعیت ویترین</span>
            <span className="text-sm font-medium text-white">
              {kind === 'shopify-inbox' ? 'پاسخ‌گویی خودکار سایز و ارسال' : 'بدون تداخل کد قالب'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 8. Merchandising & Catalog Mapping / Variants (Section 04)
  if (
    kind === 'channel-mapping' ||
    kind === 'multi-source-collections' ||
    kind === 'variant-redesign' ||
    kind === 'catalog-3d-filters' ||
    kind === 'catalog-off-shopify'
  ) {
    return (
      <div className="border border-white/15 bg-[#5c1c00] p-4 text-xs text-white">
        <div className="flex items-center justify-between border-b border-white/15 pb-2 text-orange-200">
          <span className="flex items-center gap-1.5">
            <Sliders className="h-3.5 w-3.5" />
            موتور کاتالوگ · {title}
          </span>
          <span className="tabular-nums">۱۲٬۴۸۰ قلم کالا</span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { k: 'نگاشت کانال‌ها', v: 'Meta · Google · Shop' },
            { k: 'ماتریس متغیرها', v: 'رنگ × سایز · رسانه' },
            { k: 'تاخیر همگام‌سازی', v: 'کمتر از ۱۴۰ میلی‌ثانیه' },
          ].map((row) => (
            <div key={row.k} className="border border-white/15 bg-black/25 p-2.5">
              <div className="text-[11px] text-orange-200/75">{row.k}</div>
              <div className="mt-1 text-xs font-medium text-white">{row.v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 9. Retail POS Panels (Section 05)
  if (kind === 'pos-recognition' || kind === 'pos-stock-counts' || kind === 'pos-recent-carts') {
    return (
      <div className="border border-white/15 bg-[#03136b] p-4 text-xs text-white">
        <div className="flex items-center justify-between border-b border-white/15 pb-2 text-sky-200">
          <span className="flex items-center gap-1.5">
            <CreditCard className="h-3.5 w-3.5" />
            Shopify POS · شعبه مرکزی
          </span>
          <span className="text-emerald-300">ترمینال متصل</span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="border border-white/15 bg-black/25 p-2.5">
            <div className="text-[11px] text-white/65">
              {kind === 'pos-stock-counts'
                ? 'شمارش زمان‌بندی‌شده انبار'
                : kind === 'pos-recent-carts'
                  ? 'سبدهای ذخیره همگام'
                  : 'شناسایی در پای صندوق'}
            </div>
            <div className="mt-1 text-xs font-medium text-white">
              {kind === 'pos-stock-counts'
                ? 'قفسه A–D · ۴۱۸ از ۴۲۰ قلم اسکن شد'
                : kind === 'pos-recent-carts'
                  ? '۴ سبد فعال بین صندوق‌ها همگام شد'
                  : 'مشتری ویژه Shop Pay · رسید دیجیتال و وفاداری متصل'}
            </div>
          </div>
          <div className="flex items-center justify-between border border-white/15 bg-black/25 p-2.5">
            <div>
              <div className="text-[11px] text-white/65">سرعت ثبت تسویه</div>
              <div className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                1.2s
              </div>
            </div>
            <Check className="h-5 w-5 text-emerald-300" />
          </div>
        </div>
      </div>
    );
  }

  // 10. Payments / Tax / Managed Markets / Payouts / Checkout (Section 06)
  if (
    kind === 'shopify-tax-managed' ||
    kind === 'managed-markets-flow' ||
    kind === 'local-payment-methods' ||
    kind === 'payouts-scannable' ||
    kind === 'checkout-custom-fields' ||
    kind === 'payment-methods-tiles' ||
    kind === 'thank-you-celebration' ||
    kind === 'unified-checkout-dev'
  ) {
    return (
      <div className="border border-white/15 bg-[#032914] p-4 text-xs text-white">
        <div className="flex items-center justify-between border-b border-white/15 pb-2 text-emerald-200">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            شبکه Shopify Payments و مالیات
          </span>
          <span className="tabular-nums">۱۳۵+ ارز جهانی</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {['Shop Pay', 'iDEAL / Bancontact', 'Klarna / SEPA', 'عوارض پیش‌پرداخت'].map((tile) => (
            <div key={tile} className="border border-white/15 bg-black/25 p-2.5 text-center">
              <div className="text-xs font-medium text-white">{tile}</div>
              <div className="mt-0.5 text-[10px] text-emerald-300">فعال</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 11. Fulfillment / DHL / Shipping Markets / Shop Promise (Section 10)
  if (
    kind === 'shop-promise-badge' ||
    kind === 'dhl-express-label' ||
    kind === 'shipping-markets' ||
    kind === 'native-stock-counts'
  ) {
    return (
      <div className="border border-white/15 bg-[#032914] p-4 text-xs text-white">
        <div className="flex items-center justify-between border-b border-white/15 pb-2 text-emerald-200">
          <span className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5" />
            ارسال و لجستیک شاپیفای
          </span>
          <span className="text-emerald-300 tabular-nums">۹۹.۴٪ تحویل به‌موقع</span>
        </div>
        <div className="mt-3 flex flex-col justify-between gap-2 border border-white/15 bg-black/25 p-3 sm:flex-row sm:items-center">
          <div>
            <div className="text-[11px] text-emerald-200/80">
              {kind === 'dhl-express-label'
                ? 'DHL Express بین‌المللی · فاکتور گمرکی متصل'
                : kind === 'shop-promise-badge'
                  ? 'نشان Shop Promise · بازه تحویل تضمینی'
                  : 'موجودی چندانباره و نرخ شرکت‌های حمل'}
            </div>
            <div className="mt-1 text-sm font-medium text-white">
              تحویل تضمینی پنج‌شنبه · ترخیص گمرکی خودکار
            </div>
          </div>
          <span className="shrink-0 border border-emerald-400/40 bg-emerald-400/15 px-3 py-1 text-xs text-emerald-200">
            چاپ برچسب
          </span>
        </div>
      </div>
    );
  }

  // 12. Refreshed Dev Dashboard (with engineer gear editorial visual) & Admin Summaries
  return (
    <div className="border border-white/15 bg-black/35 p-4 text-xs text-white">
      <div className="flex items-center justify-between border-b border-white/15 pb-2 text-white/75">
        <span className="flex items-center gap-1.5">
          {kind === 'dev-dashboard' || kind === 'app-events-analytics' ? (
            <BarChart3 className="h-3.5 w-3.5 text-cyan-300" />
          ) : (
            <FileText className="h-3.5 w-3.5 text-white/80" />
          )}
          <span>
            {kind === 'dev-dashboard'
              ? 'داشبورد توسعه‌دهندگان · اپلیکیشن‌ها و تسویه'
              : kind === 'admin-refresh'
                ? 'پنل مدیریت شاپیفای · نسخه پاییز ۲۰۲۶'
                : kind === 'web-mcp-steps'
                  ? 'WebMCP · ابزارهای ساخت‌یافته ایجنت'
                  : title}
          </span>
        </span>
        <span className="text-emerald-300">آنلاین</span>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="border border-white/15 bg-white/5 p-3 sm:col-span-2">
          <div className="text-[11px] text-white/60">
            {kind === 'dev-dashboard' ? 'نصب‌های فعال اپلیکیشن' : 'خلاصه عملیاتی'}
          </div>
          <div className="mt-1 text-xs font-medium text-white">{title}</div>
          <div className="mt-2 flex items-center gap-2 text-[11px] text-white/70">
            <span>نسخه پاییز ۲۰۲۶</span>
            <span>·</span>
            <span>آماده استقرار</span>
          </div>
        </div>
        {kind === 'dev-dashboard' ? (
          <div className="flex items-center gap-3 border border-white/15 bg-white/5 p-2.5">
            <img
              src={engineerGearImg}
              alt="مهندس شاپیفای با چرخ‌دنده کوکی"
              referrerPolicy="no-referrer"
              className="h-14 w-11 shrink-0 object-cover object-top"
            />
            <div>
              <div className="text-[11px] text-white/60">مهندسی پلتفرم</div>
              <div className="mt-0.5 text-sm font-semibold text-white">پایدار و آماده</div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-between border border-white/15 bg-white/5 p-3">
            <span className="text-[11px] text-white/60">وضعیت</span>
            <span className="text-sm font-semibold text-white">فعال</span>
            <span className="text-[11px] text-emerald-300">در دسترس هم‌اکنون</span>
          </div>
        )}
      </div>
    </div>
  );
};
