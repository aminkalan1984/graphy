import React, { useState } from 'react';
import { EDITIONS_SECTIONS } from '../data/editionsData';
import { ExponentialGraph, MotionLevel } from './ExponentialGraph';
import { Info, Search, ArrowLeft, Wrench, Compass } from 'lucide-react';
import engineerGearImg from '../assets/images/engineer_gear_toy_1796912611197.jpg';
import { UserRole } from '../utils/urlState';

interface HeroSectionProps {
  growthMode: boolean;
  activeRole: UserRole;
  focusedArticleId: string | null;
  motionLevel: MotionLevel;
  highContrast: boolean;
  onToggleGrowthMode: () => void;
  onChangeMotionLevel: (level: MotionLevel) => void;
  onToggleHighContrast: () => void;
  onStartTour: () => void;
  onOpenCommandMenu: () => void;
  onNavigateToSection: (sectionId: string, articleId?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  growthMode,
  activeRole,
  focusedArticleId,
  motionLevel,
  highContrast,
  onToggleGrowthMode,
  onChangeMotionLevel,
  onToggleHighContrast,
  onStartTour,
  onOpenCommandMenu,
  onNavigateToSection,
}) => {
  const [hoveredSectionId, setHoveredSectionId] = useState<string | null>(null);
  const [fraudInfoOpen, setFraudInfoOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1680px] px-3 pt-16 pb-10 lg:px-5 lg:pt-[70px] lg:pb-16"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-3">
        {/* Right Monumental Vertical Wordmark + Tagline (Start edge in RTL) */}
        <div className="relative flex shrink-0 items-end justify-between px-2 py-2 lg:w-[192px] lg:flex-row lg:items-end lg:px-0 lg:py-0">
          <div className="writing-sideways-rtl hidden pb-2 text-xs tracking-wide text-white/85 lg:block">
            هر آنچه برای تحلیل بازار و رشد غیرخطی فروش نیاز دارید
          </div>

          <div className="flex items-end gap-3 lg:h-[820px] lg:w-[152px]">
            <h1 className="m-0 h-full w-full">
              <svg
                role="img"
                aria-label="رشد نمایی - Exponential"
                focusable="false"
                viewBox="0 0 144 740"
                preserveAspectRatio="xMidYMid meet"
                fill="currentColor"
                className="hidden h-full w-full text-white lg:block"
              >
                <path d="M115.424 740H0v-81.685h15.336v63.927h32.77v-56.016h15.337v56.016h36.645v-65.541h15.336zm0-148.379-31.479 22.277v.324l31.479 21.793v18.403L73.29 623.423l-40.196 28.251v-18.081l29.38-19.695v-.323l-29.38-19.371v-18.081l40.196 28.251 42.134-31.318zm-41.165-99.653q13.237 0 23.085 4.843 9.847 4.843 15.174 13.238 5.165 8.393 5.166 18.887 0 8.88-3.39 15.336-3.39 6.297-9.04 10.009v.323h38.743v15.82H33.094v-15.82h9.685v-.323q-5.166-3.874-8.555-10.171-3.552-6.457-3.552-15.174 0-10.494 5.327-18.887 5.166-8.395 15.175-13.238 9.847-4.843 23.085-4.843m0 16.628q-8.395 0-15.336 2.583-6.942 2.42-10.978 7.748-4.035 5.166-4.036 12.592 0 7.103 3.713 12.269 3.552 5.166 10.493 7.91 6.78 2.745 16.144 2.744 9.201 0 16.142-2.744 6.78-2.744 10.494-7.91 3.712-5.166 3.712-12.269 0-7.426-4.035-12.592-4.197-5.328-11.138-7.748-6.942-2.583-15.175-2.583m-.161-102.561q12.914 0 22.923 5.005 9.846 5.004 15.335 14.367 5.49 9.203 5.49 21.794t-5.49 21.954q-5.489 9.202-15.335 14.206-10.01 5.005-22.762 5.005t-22.762-5.005T36 469.155q-5.488-9.363-5.488-22.116 0-12.591 5.488-21.793 5.49-9.202 15.498-14.206 9.848-5.005 22.6-5.005m0 16.467q-13.4 0-21.794 6.296-8.556 6.295-8.556 18.241 0 8.233 3.874 13.884 3.875 5.489 10.816 8.232 6.943 2.745 15.82 2.744 13.561 0 22.117-6.295 8.395-6.297 8.395-18.565-.001-8.071-3.874-13.56-4.036-5.65-10.978-8.233-6.942-2.744-15.82-2.744m41.326-73.882H64.339q-8.28 0-12.967 4.062-4.843 3.905-4.843 12.185 0 6.406 2.5 11.404 2.5 4.844 7.03 7.5t10.467 2.655h48.898v15.31H35.75v-15.31h9.998v-.313q-5.312-3.749-8.749-10.154-3.593-6.561-3.593-16.091 0-11.716 6.874-19.059 6.875-7.5 19.841-7.499h55.303zm-42.94-99.105q4.52 0 5.972.161v63.271q6.808-.144 12.753-2.734 6.135-2.906 10.009-8.395 3.713-5.488 3.713-13.56 0-6.62-2.421-11.139-2.422-4.681-5.65-7.102-3.39-2.422-6.78-3.391v-16.144q12.59 3.552 20.178 13.077 7.587 9.524 7.588 25.022 0 12.753-5.49 21.954-5.649 9.201-15.658 14.045-10.008 4.682-22.6 4.682-12.915 0-22.763-4.843-9.848-5.005-15.336-14.206-5.489-9.201-5.488-21.632 0-12.269 5.166-20.986 5.166-8.879 14.69-13.4 9.364-4.68 22.116-4.68m-6.459 16.465q-6.457.001-11.623 2.906-5.165 2.745-8.07 8.072-2.907 5.166-2.907 12.107 0 6.78 3.067 12.269t8.718 8.556q4.744 2.65 10.815 3.008zm49.399-75.996H62.636q-8.556 0-13.4 4.198-5.004 4.036-5.004 12.591 0 6.62 2.583 11.785 2.583 5.004 7.264 7.749 4.682 2.744 10.816 2.744h50.529v15.82h-82.33v-15.82h10.33v-.322q-5.488-3.874-9.04-10.494-3.711-6.78-3.712-16.628 0-12.107 7.102-19.694 7.104-7.749 20.502-7.749h57.148zm.001-62.806q.969 5.327.969 10.009 0 7.264-2.099 11.946-2.26 4.682-7.427 7.263-5.327 2.583-14.69 2.583H46.17v11.947H33.094v-11.947H6.619v-15.82h26.475v-15.82H46.17v15.82h46.493q4.359 0 6.618-.806 2.26-.969 3.229-2.907.807-1.936.807-5.488 0-2.745-.645-6.78zm-97.02-7.192H1.291v-17.919h17.112zm97.02-.968H33.094v-15.821h82.331zm-.162-97.83q.968 4.52.968 8.072 0 6.135-2.745 9.202-2.905 3.066-9.685 3.874v.323q6.619 4.197 10.332 11.3 3.55 7.103 3.551 16.789 0 12.43-6.457 19.695-6.458 7.264-17.112 7.264-8.878 0-14.206-4.197-5.489-4.197-8.394-11.461-3.067-7.265-5.166-18.727a42 42 0 0 1-.808-4.197q-1.29-6.134-2.42-9.363-1.13-3.39-3.23-5.327-2.097-1.938-5.65-1.938-5.004 0-7.91 3.714-3.067 3.552-3.067 11.945 0 7.104 1.614 11.301 1.453 4.035 4.843 5.973 3.39 1.775 9.04 2.26v16.143q-12.752-.645-20.501-9.524-7.75-8.88-7.75-26.798 0-13.884 6.781-22.117Q43.91 27 58.923 27h37.775q4.682 0 6.942-.808 2.097-.968 2.098-3.066a12 12 0 0 1-.162-1.937zm-43.748 21.31q1.614 1.775 3.067 6.618 1.453 4.682 2.905 11.462 1.453 7.587 3.552 12.108 1.937 4.357 4.843 6.457 2.906 2.098 7.103 2.098 5.974 0 9.04-3.39 2.906-3.39 2.906-10.655 0-7.103-2.421-12.753-2.422-5.65-7.265-8.716-5.004-3.23-11.946-3.23zm43.909-26.677H0V0h115.424z" />
              </svg>
              {/* Mobile horizontal display heading */}
              <div className="block lg:hidden">
                <div className="text-3xl font-semibold tracking-tight text-white">
                  رشد نمایی · پاییز ۱۴۰۵
                </div>
                <div className="mt-1 text-xs text-white/80">
                  هر آنچه برای تحلیل بازار و رشد غیرخطی فروش نیاز دارید
                </div>
              </div>
            </h1>
          </div>
        </div>

        {/* Middle Column: Sections Index + 3 Platform Highlights */}
        <div className="grid shrink-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:w-[264px] lg:flex-col lg:justify-between">
          {/* Box 1: Sections Index with RTL exponential curve */}
          <nav
            aria-label="فهرست بخش‌های نسخه"
            className="relative overflow-hidden border border-white/20 p-2.5 lg:h-[186px]"
          >
            {/* Mirrored Exponential Curve SVG on left side in RTL */}
            <svg
              aria-hidden="true"
              preserveAspectRatio="none"
              viewBox="0 0 1 1"
              className="pointer-events-none absolute inset-y-0 left-2 h-full w-[52%] overflow-visible"
            >
              <path
                d="M0 0.0455C0 0.5030 0.3897 0.9545 1 0.9545"
                strokeWidth="0.6"
                vectorEffect="non-scaling-stroke"
                className="fill-none stroke-white/15"
              />
            </svg>
            <ol className="relative z-10 grid h-full grid-cols-1 gap-[1px]">
              {EDITIONS_SECTIONS.map((sec, idx) => {
                const norm = idx / (EDITIONS_SECTIONS.length - 1);
                const curvePos = Math.pow(1 - norm, 1.55);
                const leftPadPct = Math.round((1 - curvePos) * 50);
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onMouseEnter={() => setHoveredSectionId(sec.id)}
                      onMouseLeave={() => setHoveredSectionId(null)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToSection(sec.id);
                      }}
                      className="group flex items-center justify-between text-[11.5px] leading-[1.25] text-white/90 hover:text-white"
                    >
                      <span className="group-hover:underline">{sec.title}</span>
                      <span
                        aria-hidden="true"
                        style={{ paddingLeft: `${leftPadPct}%` }}
                        className="font-mono text-white/60 transition-colors tabular-nums group-hover:text-cyan-200"
                      >
                        {sec.number}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Platform Highlights */}
          <aside
            aria-label="شاخص‌های کلیدی پلتفرم"
            className="contents lg:flex lg:flex-1 lg:flex-col lg:gap-2"
          >
            {/* Highlight 1 */}
            <figure className="relative flex min-h-[192px] flex-1 flex-col justify-between overflow-hidden border border-white/20 p-3 text-white">
              <figcaption className="relative z-10 text-xs leading-snug text-white/95">
                ۱ میلیون+ کالا و پیج فروشگاهی رصدشده در بازار آنلاین و اینستاگرام ایران
              </figcaption>
              <div className="relative my-1 flex flex-1 items-center justify-center">
                <svg
                  viewBox="0 0 180 120"
                  aria-hidden="true"
                  className="h-28 w-44 overflow-visible"
                >
                  <circle
                    cx="90"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeDasharray="2 4"
                    className="orbit-spin-slow"
                  />
                  <g className="orbit-spin-reverse">
                    <circle cx="90" cy="12" r="2.2" fill="#8cb4ff" />
                    <circle cx="138" cy="60" r="2.2" fill="#28d6c4" />
                    <circle cx="90" cy="108" r="1.8" fill="#ffffff" />
                    <circle cx="42" cy="60" r="1.8" fill="#8cb4ff" />
                  </g>
                  <g transform="translate(65, 29)">
                    <rect
                      x="0"
                      y="0"
                      width="50"
                      height="58"
                      rx="9"
                      fill="#f5f7ff"
                      stroke="rgba(5,29,170,0.22)"
                      strokeWidth="1.5"
                    />
                    <rect x="7" y="9" width="11" height="6" rx="2" fill="#d5ddf7" />
                    <circle cx="40" cy="12" r="3" fill="#2135a8" />
                    <circle cx="27" cy="34" r="14" fill="#c6d3ff" stroke="#ffffff" strokeWidth="2.5" />
                    <circle cx="27" cy="34" r="8" fill="#1b2b7a" />
                    <circle cx="24.5" cy="31.5" r="2.2" fill="#9cc0ff" />
                    <rect x="6" y="25" width="4" height="16" rx="2" fill="#8fa7f7" />
                  </g>
                </svg>
              </div>
            </figure>

            {/* Highlight 2 */}
            <figure className="relative flex min-h-[202px] flex-1 flex-col justify-between overflow-hidden border border-white/20 p-3 text-white">
              <figcaption className="relative z-10 text-xs leading-snug text-white/95">
                ۴۵ میلیون+ خریدار فعال آنلاین و شبکه‌های اجتماعی در ایران
                <a
                  href="#footer-disclaimer"
                  aria-label="بر اساس داده‌های پایش خریداران دیجیتال و سوشال کامرس ایران تا پاییز ۱۴۰۵"
                  className="underline decoration-white/40 hover:text-cyan-200"
                >
                  *
                </a>
              </figcaption>
              <div className="relative mt-2 flex-1 overflow-hidden border border-white/10 bg-[#1430b8]">
                <svg
                  viewBox="0 0 240 130"
                  aria-hidden="true"
                  className="h-full w-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <g stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" fill="none">
                    <path d="M0 70 L120 10 L240 70 L120 130 Z" fill="#1d3fd1" />
                    <path d="M30 55 L150 115 M60 40 L180 100 M90 25 L210 85" />
                    <path d="M30 85 L150 25 M60 100 L180 40 M90 115 L210 55" />
                  </g>
                  <g>
                    <polygon points="18,45 55,27 72,36 35,54" fill="#3a60f5" />
                    <polygon points="18,45 35,54 35,76 18,67" fill="#10258c" />
                    <polygon points="35,54 72,36 72,58 35,76" fill="#2344c7" />
                    <polygon points="175,92 212,74 228,82 191,100" fill="#3a60f5" />
                    <polygon points="175,92 191,100 191,122 175,114" fill="#10258c" />
                    <polygon points="191,100 228,82 228,104 191,122" fill="#2344c7" />
                  </g>
                  <g>
                    <circle cx="96" cy="54" r="3" fill="#ffffff" />
                    <rect x="93" y="58" width="6" height="12" rx="2" fill="#e5ecff" />
                    <circle cx="115" cy="84" r="3" fill="#ffd9c4" />
                    <rect x="112" y="88" width="6" height="13" rx="2" fill="#7094ff" />
                    <circle cx="166" cy="52" r="3" fill="#ffd9c4" />
                    <rect x="163" y="56" width="6" height="13" rx="2" fill="#e04f26" />
                  </g>
                  <g transform="translate(14, 12)">
                    <rect x="0" y="0" width="66" height="15" rx="7.5" fill="#ffffff" />
                    <text
                      x="33"
                      y="10.5"
                      textAnchor="middle"
                      fontSize="7"
                      fontFamily="Vazirmatn, sans-serif"
                      fill="#051daa"
                    >
                      بازار اجتماعی ایران
                    </text>
                  </g>
                </svg>
              </div>
            </figure>

            {/* Highlight 3 */}
            <figure className="relative flex min-h-[192px] flex-1 flex-col justify-between overflow-hidden border border-white/20 p-3 text-white">
              <div className="relative z-10 flex items-start justify-between gap-1.5">
                <figcaption className="text-xs leading-snug text-white/95">
                  پالایش ۱۲ هزار+ فیش جعلی و سفارش پرریسک در ساعت در سوشال کامرس
                </figcaption>
                <button
                  type="button"
                  onClick={() => setFraudInfoOpen((v) => !v)}
                  aria-label="توضیح انیمیشن نمایشی"
                  className="mt-0.5 shrink-0 cursor-pointer text-white/55 hover:text-white"
                >
                  <Info className="h-3.5 w-3.5" />
                </button>
              </div>

              {fraudInfoOpen && (
                <div className="relative z-20 mt-1 border border-white/25 bg-[#040a2e] p-2 text-[10px] leading-relaxed text-white/85">
                  انیمیشن نمایشی جریان پالایش ریسک کارت‌به‌کارت و درگاه. آمار بالا شاخص پایش ریسک سوشال کامرس ایران است.
                </div>
              )}

              <div className="relative mt-2 h-28 w-full overflow-hidden">
                <svg
                  viewBox="0 0 260 120"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="h-full w-full"
                >
                  <line
                    x1="128"
                    y1="4"
                    x2="128"
                    y2="116"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1"
                  />
                  {[18, 46, 74, 102].map((y, idx) => (
                    <g key={y}>
                      <path
                        d={`M128 ${20 + idx * 24} C155 ${20 + idx * 24} 170 ${y} 195 ${y} L260 ${y}`}
                        fill="none"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="0.9"
                      />
                      <path
                        d={`M128 ${20 + idx * 24} C155 ${20 + idx * 24} 170 ${y} 195 ${y} L260 ${y}`}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        className="flow-stream-dash"
                      />
                      <circle cx={195 + (idx % 2) * 28} cy={y} r="1.8" fill="#ffffff" />
                    </g>
                  ))}
                  {[
                    [16, 22], [28, 65], [35, 38], [42, 89], [52, 54],
                    [61, 18], [68, 76], [76, 44], [84, 96], [92, 31],
                    [98, 64], [107, 81], [112, 24], [118, 52], [22, 95],
                    [46, 14], [74, 105], [88, 69], [103, 42], [119, 91],
                  ].map(([cx, cy], i) => (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r={i % 3 === 0 ? 1.8 : 1.2}
                      fill="rgba(255,255,255,0.75)"
                    />
                  ))}
                </svg>
              </div>
            </figure>
          </aside>
        </div>

        {/* Left Dominant Viewport in RTL: Interactive Constellation Graph */}
        <div className="min-w-0 flex-1">
          <ExponentialGraph
            highlightedSectionId={hoveredSectionId}
            focusedArticleId={focusedArticleId}
            growthMode={growthMode}
            activeRole={activeRole}
            motionLevel={motionLevel}
            highContrast={highContrast}
            onToggleGrowthMode={onToggleGrowthMode}
            onChangeMotionLevel={onChangeMotionLevel}
            onToggleHighContrast={onToggleHighContrast}
            onSelectSection={onNavigateToSection}
            onHoverSection={setHoveredSectionId}
          />
        </div>
      </div>

      {/* Editorial Builder Spotlight Row featuring the generated engineer portrait */}
      <div className="mt-4 grid grid-cols-1 items-stretch gap-4 border border-white/20 bg-white/[0.04] lg:grid-cols-12">
        <div className="relative overflow-hidden bg-[#041468] lg:col-span-3">
          {!imgError ? (
            <img
              src={engineerGearImg}
              alt="مهندس میانسال با لباس کار ساده و ژست مطمئن که یک اسباب‌بازی کوکی کوچک به شکل چرخ‌دنده در دست دارد"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-[3/4] h-full w-full object-cover object-top lg:aspect-auto lg:h-full"
            />
          ) : (
            <div className="flex aspect-[3/4] h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071f96] to-[#03092b] p-6 text-center">
              <Wrench className="h-10 w-10 text-cyan-300" />
              <span className="mt-3 text-sm font-medium text-white">مهندسی مکانیکی و دقیق</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute right-3 bottom-3 left-3 text-xs text-white/90">
            معماری داده بازار · پاییز ۱۴۰۵
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 p-5 lg:col-span-9 lg:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="max-w-2xl">
              <div className="text-xs text-cyan-300">
                ۰۱. مهندسی دقیق داده‌های بازار دیجیتال ایران · گزارش ۱۴۰۵
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white [text-wrap:balance] lg:text-3xl">
                سازوکارهای دقیق تحلیل بازار و قیف اینستاگرام که فروش نمایی می‌سازند
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                از چرخ‌دنده‌های کوچک رصد قیمت در ترب و دیجی‌کالا تا اتوماسیون دایرکت اینستاگرام، اعتبارسنجی فیش واریزی و نقشه تقاضای ۳۱ استان ایران؛ تمام ۲۲۲ شاخص و ابزار پژوهشی طوری چیده شده‌اند که مسیر تصمیم‌گیری را شفاف و رشد پیج و فروشگاه را غیرخطی کنند.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              <button
                type="button"
                onClick={onStartTour}
                className="flex cursor-pointer items-center gap-2 border border-cyan-300/45 bg-cyan-400/15 px-4 py-2 text-xs font-medium whitespace-nowrap text-cyan-100 transition hover:bg-cyan-400/25"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>تور راهنمای ۱۰ مرحله‌ای</span>
              </button>
              <button
                type="button"
                onClick={onOpenCommandMenu}
                className="flex cursor-pointer items-center gap-2 border border-white/30 bg-white/10 px-4 py-2 text-xs font-medium whitespace-nowrap text-white transition hover:bg-white hover:text-[#051daa]"
              >
                <Search className="h-3.5 w-3.5" />
                <span>جستجوی سریع (⌘K)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateToSection('developer')}
                className="flex cursor-pointer items-center gap-2 bg-white px-4 py-2 text-xs font-medium whitespace-nowrap text-[#051daa] transition hover:bg-white/90"
              >
                <span>داده‌ها و رصدگرهای فنی</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 4-column summary KPI strip cleanly inside wide column */}
          <div className="grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-4">
            {[
              { metric: '۲۲۲', label: 'شاخص و ابزار پژوهش بازار' },
              { metric: '۱۱', label: 'خوشه استراتژیک سوشال کامرس' },
              { metric: '۳۱ استان', label: 'پوشش نقشه تقاضای ایران' },
              { metric: '۹۹.۹٪', label: 'دقت پایش قیمت و وضعیت ارسال' },
            ].map((kpi) => (
              <div key={kpi.label} className="border border-white/15 bg-black/20 p-3">
                <div className="font-mono text-xl font-semibold text-white tabular-nums lg:text-2xl">
                  {kpi.metric}
                </div>
                <div className="mt-1 text-xs text-white/70">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
