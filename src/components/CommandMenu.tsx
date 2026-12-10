import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  ArrowLeft,
  Sparkles,
  BookOpen,
  Compass,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ALL_SEARCHABLE_ARTICLES,
  EDITIONS_SECTIONS,
} from '../data/editionsData';
import { filterEditionsArticles, SearchableArticle } from '../utils/searchFilter';

interface CommandMenuProps {
  open: boolean;
  growthMode: boolean;
  onClose: () => void;
  onSelectArticle: (sectionId: string, articleId?: string) => void;
  onOpenArticleDrawer: (sectionId: string, articleId: string) => void;
  onToggleGrowthMode: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  open,
  growthMode,
  onClose,
  onSelectArticle,
  onOpenArticleDrawer,
  onToggleGrowthMode,
}) => {
  const [query, setQuery] = useState('');
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(
    () =>
      filterEditionsArticles(ALL_SEARCHABLE_ARTICLES, query, 60, {
        sectionId: selectedSectionId,
        featuredOnly,
        allowEmptyQuery: true,
      }),
    [query, selectedSectionId, featuredOnly]
  );

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      const t = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 25);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, selectedSectionId, featuredOnly]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const target = results[activeIndex];
        onClose();
        if (e.shiftKey) {
          onOpenArticleDrawer(target.sectionId, target.id);
        } else {
          onSelectArticle(target.sectionId, target.id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, results, activeIndex, onClose, onSelectArticle, onOpenArticleDrawer]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-result-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  if (!open) return null;

  const handleChoose = (item: SearchableArticle) => {
    onClose();
    onSelectArticle(item.sectionId, item.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="فهرست دستورات و جستجوی ویژگی‌ها"
      dir="rtl"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-3 pt-14 pb-6 backdrop-blur-md sm:px-6 sm:pt-20"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden border border-white/25 bg-[#06091e] text-white shadow-2xl"
      >
        {/* Top Search Bar */}
        <div className="flex items-center gap-3 border-b border-white/15 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-cyan-300" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="جستجو میان ۲۲۲ شاخص و ابزار پژوهش بازار ایران"
            aria-expanded="true"
            aria-controls="command-menu-listbox"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی فوری میان ۲۲۲ شاخص (مثلاً: اینستاگرام، ترب، فیش جعلی، تیپاکس، SimGym)..."
            className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-white/45 outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="shrink-0 cursor-pointer border border-white/20 px-2.5 py-1 text-xs text-white/75 transition hover:border-white hover:text-white"
            >
              پاک کردن
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جستجو"
            className="shrink-0 cursor-pointer border border-white/20 p-1.5 text-white/75 transition hover:border-white hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section Filter Bar & Featured Toggle */}
        <div className="flex flex-col gap-2 border-b border-white/15 bg-white/[0.03] px-4 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-white/65">
              <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-300" />
              <span className="tabular-nums">
                نمایش {results.length} از {ALL_SEARCHABLE_ARTICLES.length} ویژگی
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFeaturedOnly((v) => !v)}
                className={`cursor-pointer border px-2.5 py-1 text-xs whitespace-nowrap transition ${
                  featuredOnly
                    ? 'border-cyan-300 bg-cyan-400/20 text-cyan-200'
                    : 'border-white/20 text-white/70 hover:border-white/50 hover:text-white'
                }`}
              >
                فقط موارد برجسته
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleGrowthMode();
                  onClose();
                }}
                className={`flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs whitespace-nowrap transition ${
                  growthMode
                    ? 'border-emerald-300 bg-emerald-400/20 text-emerald-200'
                    : 'border-white/20 text-white/75 hover:border-white/50 hover:text-white'
                }`}
              >
                <Sparkles className="h-3 w-3" />
                <span>{growthMode ? 'خروج از حالت رشد' : 'فعال‌سازی حالت رشد'}</span>
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="فیلتر بر اساس بخش"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSectionId === null}
              onClick={() => setSelectedSectionId(null)}
              className={`shrink-0 cursor-pointer border px-2.5 py-1 text-xs whitespace-nowrap transition ${
                selectedSectionId === null
                  ? 'border-white bg-white font-medium text-[#051daa]'
                  : 'border-white/15 bg-white/5 text-white/80 hover:border-white/40 hover:text-white'
              }`}
            >
              همه ({ALL_SEARCHABLE_ARTICLES.length})
            </button>
            {EDITIONS_SECTIONS.map((sec) => {
              const active = selectedSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSectionId(active ? null : sec.id)}
                  className={`shrink-0 cursor-pointer border px-2.5 py-1 text-xs whitespace-nowrap transition tabular-nums ${
                    active
                      ? 'border-white bg-white font-medium text-[#051daa]'
                      : 'border-white/15 bg-white/5 text-white/80 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {sec.number} {sec.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Results Listbox */}
        <div
          ref={listRef}
          id="command-menu-listbox"
          role="listbox"
          aria-label="نتایج جستجو"
          className="flex-1 divide-y divide-white/10 overflow-y-auto"
        >
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <Compass className="h-7 w-7 text-white/35" />
              <p className="mt-3 text-sm font-medium text-white">
                هیچ قابلیتی مطابق جستجوی شما پیدا نشد
              </p>
              <p className="mt-1 text-xs text-white/60">
                عبارت دیگری وارد کنید یا فیلتر بخش‌ها را بازنشانی نمایید.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedSectionId(null);
                  setFeaturedOnly(false);
                }}
                className="mt-4 cursor-pointer border border-white/30 px-4 py-1.5 text-xs text-white transition hover:bg-white hover:text-[#051daa]"
              >
                نمایش همه ویژگی‌ها
              </button>
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  data-result-index={idx}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleChoose(item)}
                  className={`flex cursor-pointer items-center justify-between gap-4 px-4 py-3 transition ${
                    isSelected ? 'bg-white/12' : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-white/60 tabular-nums">
                      <span className="text-cyan-300">
                        {item.sectionNumber} {item.sectionTitle}
                      </span>
                      {item.subsection && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.subsection}</span>
                        </>
                      )}
                      {item.featured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-300">ویژه</span>
                        </>
                      )}
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">{item.title}</div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-white/70">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                        onOpenArticleDrawer(item.sectionId, item.id);
                      }}
                      aria-label={`جزئیات ${item.title}`}
                      className="hidden cursor-pointer items-center gap-1 border border-white/20 px-2.5 py-1 text-xs text-white/80 transition hover:border-white hover:bg-white/10 hover:text-white sm:flex"
                    >
                      <BookOpen className="h-3 w-3" />
                      <span>جزئیات</span>
                    </button>
                    <ArrowLeft className="h-4 w-4 text-white/55" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Keyboard Shortcuts Hint */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-black/30 px-4 py-2 text-[11px] text-white/60">
          <div className="flex items-center gap-4">
            <span>↑↓ جابه‌جایی</span>
            <span>Enter پرش به ویژگی</span>
            <span className="hidden sm:inline">Shift + Enter باز کردن جزئیات</span>
          </div>
          <div className="flex items-center gap-3">
            <span dir="ltr" className="font-mono">
              Cmd/Ctrl + K
            </span>
            <span>Esc بستن</span>
          </div>
        </div>
      </div>
    </div>
  );
};
