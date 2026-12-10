import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { EDITIONS_SECTIONS, EditionArticle, EditionSection } from './data/editionsData';
import { computeBlendedBackground, SECTION_COLOR_STOPS } from './utils/scrollColor';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StickySectionRail } from './components/StickySectionRail';
import { SectionBlock } from './components/SectionBlock';
import { Footer } from './components/Footer';
import { ShowcaseVisual } from './components/ShowcaseVisuals';
import { CommandMenu } from './components/CommandMenu';
import { GuidedTourOverlay } from './components/GuidedTourOverlay';
import { MotionLevel } from './components/ExponentialGraph';
import {
  buildMarkdownReport,
  buildUrlSearch,
  GUIDED_TOUR_STOPS,
  matchesUserRole,
  parseUrlState,
  ReportExportItem,
  USER_ROLES,
  UserRole,
} from './utils/urlState';
import { X, Check, Copy, ArrowLeft, FileDown, Printer, Bookmark } from 'lucide-react';

const BOOKMARKS_KEY = 'shopify_editions_f26_bookmarks';

export default function App() {
  const initialUrl = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseUrlState(window.location.search, window.location.hash)
        : {},
    []
  );

  const [activeColor, setActiveColor] = useState<string>('#051daa');
  const [activeSectionId, setActiveSectionId] = useState<string>(initialUrl.section ?? 'agentic');
  const [showRail, setShowRail] = useState<boolean>(false);
  const [growthMode, setGrowthMode] = useState<boolean>(Boolean(initialUrl.growth));
  const [activeRole, setActiveRole] = useState<UserRole>(initialUrl.role ?? 'all');
  const [motionLevel, setMotionLevel] = useState<MotionLevel>('full');
  const [highContrast, setHighContrast] = useState<boolean>(false);

  const [commandMenuOpen, setCommandMenuOpen] = useState<boolean>(false);
  const [exportModalOpen, setExportModalOpen] = useState<boolean>(false);
  const [tourIndex, setTourIndex] = useState<number | null>(
    typeof initialUrl.tourStep === 'number' ? initialUrl.tourStep : null
  );
  const [spotlightArticleId, setSpotlightArticleId] = useState<string | null>(
    initialUrl.feature ?? null
  );
  const [focusedGraphArticleId, setFocusedGraphArticleId] = useState<string | null>(
    initialUrl.feature ?? null
  );

  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed.map(String));
      }
    } catch {
      // Ignore storage failures
    }
    return new Set();
  });

  const [docDrawer, setDocDrawer] = useState<{
    article: EditionArticle;
    section: EditionSection;
  } | null>(() => {
    if (!initialUrl.feature) return null;
    for (const sec of EDITIONS_SECTIONS) {
      const found = sec.articles.find((a) => a.id === initialUrl.feature);
      if (found) return { article: found, section: sec };
    }
    return null;
  });

  const [drawerCopied, setDrawerCopied] = useState(false);
  const [exportCopied, setExportCopied] = useState(false);

  // Persist bookmarks cleanly in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(Array.from(bookmarkedIds)));
    } catch {
      // Ignore storage quota issues
    }
  }, [bookmarkedIds]);

  const toggleBookmark = useCallback((articleId: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(articleId)) next.delete(articleId);
      else next.add(articleId);
      return next;
    });
  }, []);

  // Sync URL query/hash cleanly without creating noisy history entries
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nextUrl = buildUrlSearch({
      section: showRail ? activeSectionId : undefined,
      feature: docDrawer?.article.id ?? spotlightArticleId ?? undefined,
      role: activeRole,
      growth: growthMode,
      tourStep: tourIndex ?? undefined,
    });
    const base = window.location.pathname;
    const target = `${base}${nextUrl}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== target) {
      window.history.replaceState(null, '', target);
    }
  }, [activeSectionId, showRail, activeRole, growthMode, tourIndex, docDrawer, spotlightArticleId]);

  // Navigate to initial URL section if deep-linked
  useEffect(() => {
    if (!initialUrl.section) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(initialUrl.feature ?? initialUrl.section!);
      if (el) {
        el.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialUrl]);

  // Sync smooth scroll-blended color across all 11 sections
  useEffect(() => {
    let rafPending = false;

    const updateScrollState = () => {
      rafPending = false;
      const anchorY = window.scrollY + window.innerHeight * 0.35;
      const agenticEl = document.getElementById('agentic');
      const agenticTop = agenticEl ? agenticEl.getBoundingClientRect().top : 9999;
      setShowRail(agenticTop <= 180);

      const positions = SECTION_COLOR_STOPS.map((stop) => {
        const el = document.getElementById(stop.id);
        const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
        return { id: stop.id, top, color: stop.color };
      });

      const blended = computeBlendedBackground(anchorY, positions);
      setActiveColor(blended);

      let current = 'agentic';
      for (const sec of EDITIONS_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (anchorY >= top - 80) {
            current = sec.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandMenuOpen((prev) => !prev);
        return;
      }
      if (e.shiftKey && (e.key === '~' || e.key === '`')) {
        setGrowthMode((prev) => !prev);
      }
      if (e.key === 'Escape') {
        if (commandMenuOpen) {
          setCommandMenuOpen(false);
        } else if (exportModalOpen) {
          setExportModalOpen(false);
        } else if (docDrawer) {
          setDocDrawer(null);
        } else if (tourIndex !== null) {
          setTourIndex(null);
          setFocusedGraphArticleId(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandMenuOpen, exportModalOpen, docDrawer, tourIndex]);

  const navigateToSection = useCallback((sectionId: string, articleId?: string) => {
    const targetId = articleId || sectionId;
    const el = document.getElementById(targetId) ?? document.getElementById(sectionId);
    if (el) {
      const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
      const distance = Math.abs(y - window.scrollY);
      window.scrollTo({
        top: y,
        behavior: distance > 1800 ? 'instant' : 'smooth',
      });
      const stop = SECTION_COLOR_STOPS.find((s) => s.id === sectionId);
      if (stop && distance > 1800) {
        setActiveColor(stop.color);
        setActiveSectionId(sectionId);
        setShowRail(sectionId !== 'top' && y >= 1000);
      }
    }
    if (articleId) {
      setSpotlightArticleId(articleId);
      setFocusedGraphArticleId(articleId);
      setTimeout(() => {
        setSpotlightArticleId((prev) => (prev === articleId ? null : prev));
      }, 3200);
    }
  }, []);

  const handleTourStepChange = useCallback((nextIndex: number) => {
    setTourIndex(nextIndex);
    const stop = GUIDED_TOUR_STOPS[nextIndex];
    if (stop) {
      setFocusedGraphArticleId(stop.articleId ?? null);
      setSpotlightArticleId(stop.articleId ?? null);
    }
  }, []);

  const handleOpenDrawerById = useCallback((sectionId: string, articleId: string) => {
    const section = EDITIONS_SECTIONS.find((s) => s.id === sectionId);
    const article = section?.articles.find((a) => a.id === articleId);
    if (section && article) {
      setDocDrawer({ article, section });
    }
  }, []);

  const handleDrawerCopy = async () => {
    if (!docDrawer) return;
    const text =
      docDrawer.article.copyPrompt ??
      `${docDrawer.article.title} — ${docDrawer.article.summary}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore non-clipboard environments
    }
    setDrawerCopied(true);
    setTimeout(() => setDrawerCopied(false), 2000);
  };

  // Report items: Bookmarked capabilities first if present, else featured items matching role
  const reportItems: ReportExportItem[] = useMemo(() => {
    const items: ReportExportItem[] = [];
    const useBookmarks = bookmarkedIds.size > 0;
    for (const sec of EDITIONS_SECTIONS) {
      for (const art of sec.articles) {
        if (useBookmarks) {
          if (bookmarkedIds.has(art.id)) {
            items.push({
              sectionNumber: sec.number,
              sectionTitle: sec.title,
              title: art.title,
              summary: art.summary,
            });
          }
        } else if (art.featured && matchesUserRole(sec.id, art, activeRole)) {
          items.push({
            sectionNumber: sec.number,
            sectionTitle: sec.title,
            title: art.title,
            summary: art.summary,
          });
        }
      }
    }
    return items;
  }, [bookmarkedIds, activeRole]);

  const activeRoleLabel =
    USER_ROLES.find((r) => r.id === activeRole)?.label ?? 'همه فعالان بازار';

  const markdownReport = useMemo(
    () => buildMarkdownReport(reportItems, activeRoleLabel),
    [reportItems, activeRoleLabel]
  );

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdownReport], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'iran-ecommerce-market-research-1405.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownReport);
    } catch {
      // Ignore non-clipboard environments
    }
    setExportCopied(true);
    setTimeout(() => setExportCopied(false), 2000);
  };

  return (
    <div
      dir="rtl"
      data-app-shell="true"
      data-high-contrast={highContrast ? 'true' : 'false'}
      style={{ backgroundColor: highContrast ? '#02061c' : activeColor }}
      className="min-h-screen text-white transition-colors duration-150"
    >
      <Header
        activeColor={highContrast ? '#02061c' : activeColor}
        growthMode={growthMode}
        activeRole={activeRole}
        bookmarkCount={bookmarkedIds.size}
        tourActive={tourIndex !== null}
        onToggleGrowthMode={() => setGrowthMode((v) => !v)}
        onChangeRole={setActiveRole}
        onStartTour={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          handleTourStepChange(0);
        }}
        onOpenExport={() => setExportModalOpen(true)}
        onOpenCommandMenu={() => setCommandMenuOpen(true)}
        onNavigateToSection={navigateToSection}
      />

      <StickySectionRail
        visible={showRail}
        activeSectionId={activeSectionId}
        onNavigateToSection={(id) => navigateToSection(id)}
      />

      <main>
        <HeroSection
          growthMode={growthMode}
          activeRole={activeRole}
          focusedArticleId={focusedGraphArticleId}
          motionLevel={motionLevel}
          highContrast={highContrast}
          onToggleGrowthMode={() => setGrowthMode((v) => !v)}
          onChangeMotionLevel={setMotionLevel}
          onToggleHighContrast={() => setHighContrast((v) => !v)}
          onStartTour={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            handleTourStepChange(0);
          }}
          onOpenCommandMenu={() => setCommandMenuOpen(true)}
          onNavigateToSection={navigateToSection}
        />

        <div>
          {EDITIONS_SECTIONS.map((section) => (
            <SectionBlock
              key={section.id}
              section={section}
              spotlightArticleId={spotlightArticleId}
              activeRole={activeRole}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={toggleBookmark}
              onNavigateToSection={navigateToSection}
              onOpenDoc={(article, sec) => setDocDrawer({ article, section: sec })}
            />
          ))}
        </div>
      </main>

      <Footer onNavigateToSection={(id) => navigateToSection(id)} />

      {/* Guided 10-Step Walkthrough */}
      <GuidedTourOverlay
        stepIndex={tourIndex}
        onChangeStep={handleTourStepChange}
        onJumpToFeature={navigateToSection}
        onClose={() => {
          setTourIndex(null);
          setFocusedGraphArticleId(null);
        }}
      />

      {/* Global Cmd/Ctrl + K Command Menu */}
      <CommandMenu
        open={commandMenuOpen}
        growthMode={growthMode}
        onClose={() => setCommandMenuOpen(false)}
        onSelectArticle={navigateToSection}
        onOpenArticleDrawer={handleOpenDrawerById}
        onToggleGrowthMode={() => setGrowthMode((v) => !v)}
      />

      {/* Export Markdown / PDF Report Modal */}
      {exportModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="خروجی گزارش قابلیت‌ها"
          dir="rtl"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setExportModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[84vh] w-full max-w-2xl flex-col border border-white/25 bg-[#06091e] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
              <div>
                <h3 className="text-base font-semibold text-white">خروجی گزارش قابلیت‌ها</h3>
                <p className="mt-0.5 text-xs text-white/65">
                  {bookmarkedIds.size > 0
                    ? `${bookmarkedIds.size} قابلیت نشان‌گذاری‌شده برای خروجی آماده است`
                    : `${reportItems.length} قابلیت شاخص متناسب با نقش «${activeRoleLabel}»`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExportModalOpen(false)}
                aria-label="بستن پنجره خروجی"
                className="cursor-pointer border border-white/20 p-1.5 text-white/75 hover:border-white hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <pre
                dir="rtl"
                className="max-h-72 overflow-y-auto border border-white/15 bg-black/40 p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-white/85"
              >
                {markdownReport}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadMarkdown}
                  className="flex cursor-pointer items-center gap-1.5 bg-white px-4 py-2 text-xs font-medium text-[#051daa] transition hover:bg-white/90"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>دانلود Markdown (.md)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExportModalOpen(false);
                    window.setTimeout(() => window.print(), 150);
                  }}
                  className="flex cursor-pointer items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs text-white transition hover:bg-white/10"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>چاپ / ذخیره PDF</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="flex cursor-pointer items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs text-white transition hover:bg-white/10"
              >
                {exportCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>کپی شد</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>کپی متن گزارش</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Documentation / Feature Detail Drawer */}
      {docDrawer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={docDrawer.article.title}
          dir="rtl"
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
          onClick={() => setDocDrawer(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-r border-white/20 bg-[#070a1c] p-6 text-white shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="text-xs text-cyan-300">
                  {docDrawer.section.number} {docDrawer.section.title}
                  {docDrawer.article.subsection
                    ? ` · ${docDrawer.article.subsection}`
                    : ''}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(docDrawer.article.id)}
                    aria-pressed={bookmarkedIds.has(docDrawer.article.id)}
                    aria-label="نشان‌گذاری قابلیت"
                    className={`cursor-pointer border p-1.5 transition ${
                      bookmarkedIds.has(docDrawer.article.id)
                        ? 'border-amber-300/60 bg-amber-300/20 text-amber-200'
                        : 'border-white/20 text-white/75 hover:border-white hover:text-white'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${
                        bookmarkedIds.has(docDrawer.article.id) ? 'fill-current' : ''
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDocDrawer(null)}
                    aria-label="بستن پنل جزئیات"
                    className="cursor-pointer border border-white/20 p-1.5 text-white/75 hover:border-white hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h3 className="mt-6 text-2xl font-medium tracking-tight text-white">
                {docDrawer.article.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                {docDrawer.article.summary}
              </p>

              <div className="mt-6">
                <ShowcaseVisual
                  kind={docDrawer.article.visualKind}
                  title={docDrawer.article.title}
                />
              </div>

              <div className="mt-6 border border-white/15 bg-white/5 p-4 text-xs text-white/80">
                <div className="text-[11px] font-medium text-white/60">
                  کاربرد عملی در بازار ایران
                </div>
                <p className="mt-2 leading-relaxed">
                  این شاخص بخشی از اطلس پژوهشی بازار دیجیتال و پیج‌های اینستاگرامی ایران ({docDrawer.section.title}) است و مستقیماً در استراتژی فروش، قیف دایرکت، قیمت‌گذاری و لجستیک قابل اجراست.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-4">
              <button
                type="button"
                onClick={handleDrawerCopy}
                className="flex cursor-pointer items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs text-white hover:bg-white/10"
              >
                {drawerCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>کپی شد</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>کپی خلاصه</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  const sid = docDrawer.section.id;
                  const aid = docDrawer.article.id;
                  setDocDrawer(null);
                  navigateToSection(sid, aid);
                }}
                className="flex cursor-pointer items-center gap-1.5 bg-white px-4 py-2 text-xs font-medium text-[#051daa] hover:bg-white/90"
              >
                <span>نمایش در بخش مربوطه</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
