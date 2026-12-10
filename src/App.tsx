import React, { useCallback, useEffect, useState } from 'react';
import { EDITIONS_SECTIONS, EditionArticle, EditionSection } from './data/editionsData';
import { computeBlendedBackground, SECTION_COLOR_STOPS } from './utils/scrollColor';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StickySectionRail } from './components/StickySectionRail';
import { SectionBlock } from './components/SectionBlock';
import { Footer } from './components/Footer';
import { ShowcaseVisual } from './components/ShowcaseVisuals';
import { CommandMenu } from './components/CommandMenu';
import { X, Check, Copy, ArrowLeft } from 'lucide-react';

export default function App() {
  const [activeColor, setActiveColor] = useState<string>('#051daa');
  const [activeSectionId, setActiveSectionId] = useState<string>('agentic');
  const [showRail, setShowRail] = useState<boolean>(false);
  const [growthMode, setGrowthMode] = useState<boolean>(false);
  const [commandMenuOpen, setCommandMenuOpen] = useState<boolean>(false);
  const [spotlightArticleId, setSpotlightArticleId] = useState<string | null>(null);
  const [docDrawer, setDocDrawer] = useState<{
    article: EditionArticle;
    section: EditionSection;
  } | null>(null);
  const [drawerCopied, setDrawerCopied] = useState(false);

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

  // Global keyboard shortcuts: Cmd/Ctrl + K for Command Menu, Shift + ~ for Growth Mode, Escape for drawers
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
        } else {
          setDocDrawer(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandMenuOpen]);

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
      setTimeout(() => {
        setSpotlightArticleId((prev) => (prev === articleId ? null : prev));
      }, 3000);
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

  return (
    <div
      dir="rtl"
      style={{ backgroundColor: activeColor }}
      className="min-h-screen text-white transition-colors duration-150"
    >
      <Header
        activeColor={activeColor}
        growthMode={growthMode}
        onToggleGrowthMode={() => setGrowthMode((v) => !v)}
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
          onToggleGrowthMode={() => setGrowthMode((v) => !v)}
          onOpenCommandMenu={() => setCommandMenuOpen(true)}
          onNavigateToSection={navigateToSection}
        />

        <div>
          {EDITIONS_SECTIONS.map((section) => (
            <SectionBlock
              key={section.id}
              section={section}
              spotlightArticleId={spotlightArticleId}
              onNavigateToSection={navigateToSection}
              onOpenDoc={(article, sec) => setDocDrawer({ article, section: sec })}
            />
          ))}
        </div>
      </main>

      <Footer onNavigateToSection={(id) => navigateToSection(id)} />

      {/* Global Cmd/Ctrl + K Command Menu */}
      <CommandMenu
        open={commandMenuOpen}
        growthMode={growthMode}
        onClose={() => setCommandMenuOpen(false)}
        onSelectArticle={navigateToSection}
        onOpenArticleDrawer={handleOpenDrawerById}
        onToggleGrowthMode={() => setGrowthMode((v) => !v)}
      />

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
                <button
                  type="button"
                  onClick={() => setDocDrawer(null)}
                  aria-label="بستن پنل جزئیات"
                  className="cursor-pointer border border-white/20 p-1.5 text-white/75 hover:border-white hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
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
                  نمای کلی پیاده‌سازی
                </div>
                <p className="mt-2 leading-relaxed">
                  این قابلیت بخشی از نسخه پاییز ۲۰۲۶ شاپیفای ({docDrawer.section.title}) است و مستقیماً در پنل مدیریت، POS یا ابزارهای توسعه‌دهندگان در دسترس قرار دارد.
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
