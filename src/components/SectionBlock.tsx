import React, { useState } from 'react';
import { EditionArticle, EditionSection } from '../data/editionsData';
import { ShowcaseVisual } from './ShowcaseVisuals';
import { ArrowUp, Bookmark, Check, Copy, ExternalLink } from 'lucide-react';
import { matchesUserRole, UserRole } from '../utils/urlState';

interface SectionBlockProps {
  section: EditionSection;
  spotlightArticleId: string | null;
  activeRole: UserRole;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (articleId: string) => void;
  onNavigateToSection: (sectionId: string, articleId?: string) => void;
  onOpenDoc: (article: EditionArticle, section: EditionSection) => void;
}

type ArticleCluster =
  | { type: 'featured-row'; items: EditionArticle[] }
  | { type: 'compact-grid'; items: EditionArticle[] };

function groupArticles(articles: EditionArticle[]): ArticleCluster[] {
  const clusters: ArticleCluster[] = [];
  let compactBuffer: EditionArticle[] = [];
  let featuredBuffer: EditionArticle[] = [];

  const flushCompact = () => {
    if (compactBuffer.length > 0) {
      clusters.push({ type: 'compact-grid', items: compactBuffer });
      compactBuffer = [];
    }
  };
  const flushFeatured = () => {
    if (featuredBuffer.length > 0) {
      clusters.push({ type: 'featured-row', items: featuredBuffer });
      featuredBuffer = [];
    }
  };

  for (const art of articles) {
    if (art.featured) {
      flushCompact();
      if (art.layout === 'hero-wide') {
        flushFeatured();
        clusters.push({ type: 'featured-row', items: [art] });
      } else {
        featuredBuffer.push(art);
        if (featuredBuffer.length === 2) {
          flushFeatured();
        }
      }
    } else {
      flushFeatured();
      compactBuffer.push(art);
    }
  }
  flushFeatured();
  flushCompact();
  return clusters;
}

export const SectionBlock: React.FC<SectionBlockProps> = ({
  section,
  spotlightArticleId,
  activeRole,
  bookmarkedIds,
  onToggleBookmark,
  onNavigateToSection,
  onOpenDoc,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPrompt = async (article: EditionArticle) => {
    const text = article.copyPrompt ?? `${article.title}: ${article.summary}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopiedId(article.id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === article.id ? null : prev));
    }, 2200);
  };

  const renderFeaturedCluster = (items: EditionArticle[], keyPrefix: string) => {
    const isSingle = items.length === 1;
    const primary = items[0];
    const hasSidebar =
      isSingle && ((primary.notes && primary.notes.length > 0) || (primary.stats && primary.stats.length > 0));

    return (
      <div
        key={keyPrefix}
        className={`grid grid-cols-1 gap-4 ${
          hasSidebar
            ? 'lg:grid-cols-12'
            : items.length === 2
              ? 'lg:grid-cols-2'
              : 'grid-cols-1'
        }`}
      >
        {items.map((article) => {
          const isSpotlight = spotlightArticleId === article.id;
          const isCopied = copiedId === article.id;
          const isBookmarked = bookmarkedIds.has(article.id);
          const roleMatch = matchesUserRole(section.id, article, activeRole);
          return (
            <article
              key={article.id}
              id={article.id}
              aria-label={article.title}
              className={`relative flex flex-col justify-between border bg-white/8 p-5 transition-all duration-300 lg:p-6 ${
                hasSidebar ? 'lg:col-span-9' : ''
              } ${
                isSpotlight
                  ? 'border-cyan-300 ring-2 ring-cyan-300/60'
                  : activeRole !== 'all' && roleMatch
                    ? 'border-cyan-300/45'
                    : 'border-white/15 hover:border-white/30'
              } ${activeRole !== 'all' && !roleMatch ? 'opacity-45' : 'opacity-100'}`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="max-w-2xl">
                  {activeRole !== 'all' && roleMatch && (
                    <span className="mb-1.5 inline-block border border-cyan-300/40 bg-cyan-400/15 px-2 py-0.5 text-[10px] text-cyan-200">
                      متناسب با نقش شما
                    </span>
                  )}
                  <h3 className="text-lg font-medium tracking-tight text-white lg:text-xl">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {article.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(article.id)}
                    aria-pressed={isBookmarked}
                    aria-label={isBookmarked ? `حذف نشان ${article.title}` : `نشان‌گذاری ${article.title}`}
                    className={`cursor-pointer border p-2 transition ${
                      isBookmarked
                        ? 'border-amber-300/60 bg-amber-300/20 text-amber-200'
                        : 'border-white/20 text-white/70 hover:border-white hover:text-white'
                    }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>

                  {article.copyPrompt ? (
                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(article)}
                      aria-label={`کپی پرامپت، ${article.title}`}
                      className="flex cursor-pointer items-center gap-1.5 border border-white/30 bg-white/10 px-3.5 py-2 text-xs whitespace-nowrap text-white transition hover:bg-white hover:text-[#051daa]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{article.ctaLabel ?? 'کپی پرامپت'}</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenDoc(article, section)}
                      aria-label={`${article.ctaLabel ?? 'مطالعه راهنما'}، ${article.title}`}
                      className="flex cursor-pointer items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs whitespace-nowrap text-white/90 transition hover:border-white hover:bg-white/10 hover:text-white"
                    >
                      <span>{article.ctaLabel ?? 'مطالعه راهنما'}</span>
                      <ExternalLink className="h-3 w-3 opacity-70" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <ShowcaseVisual kind={article.visualKind} title={article.title} />
              </div>
            </article>
          );
        })}

        {/* Notes & Stat Callouts */}
        {hasSidebar && (
          <div className="relative flex flex-col justify-between gap-4 lg:col-span-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 120 40"
              fill="none"
              className="pointer-events-none absolute -right-4 top-6 hidden h-10 w-6 scale-x-[-1] text-white lg:block"
            >
              <path
                d="M0 10 L120 30"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
              <path
                d="M0 10 L120 30"
                stroke="currentColor"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                className="wire-pulse-animate"
              />
            </svg>

            {primary.notes && primary.notes.length > 0 && (
              <div
                role="group"
                aria-label={`یادداشت‌ها: ${primary.title}`}
                className="border border-white/15 bg-white/5 p-4"
              >
                <p className="text-xs font-medium text-white/65">یادداشت‌ها</p>
                <ul className="mt-3 space-y-2.5">
                  {primary.notes.map((note) => (
                    <li key={note.index} className="flex gap-2 text-xs leading-relaxed text-white/85">
                      <span aria-hidden="true" className="shrink-0 font-mono text-white/50">
                        {note.index}
                      </span>
                      <p className="m-0">
                        {note.targetSectionId ? (
                          <button
                            type="button"
                            onClick={() => onNavigateToSection(note.targetSectionId!)}
                            className="cursor-pointer text-right underline decoration-white/30 underline-offset-4 hover:decoration-white"
                          >
                            {note.text}
                          </button>
                        ) : (
                          note.text
                        )}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {primary.stats &&
              primary.stats.map((stat, idx) => (
                <figure
                  key={idx}
                  className="flex flex-1 flex-col justify-between border border-white/20 bg-white/5 p-4"
                >
                  <div className="text-3xl font-semibold tracking-tight text-white tabular-nums lg:text-4xl">
                    {stat.figure}
                  </div>
                  <figcaption className="mt-3 text-xs leading-relaxed text-white/80">
                    {stat.caption}
                  </figcaption>
                </figure>
              ))}
          </div>
        )}
      </div>
    );
  };

  const renderCompactGrid = (items: EditionArticle[], keyPrefix: string) => (
    <div
      key={keyPrefix}
      className="grid grid-cols-1 border-t border-r border-white/15 sm:grid-cols-2 lg:grid-cols-4"
    >
      {items.map((article) => {
        const isSpotlight = spotlightArticleId === article.id;
        const isBookmarked = bookmarkedIds.has(article.id);
        const roleMatch = matchesUserRole(section.id, article, activeRole);
        return (
          <article
            key={article.id}
            id={article.id}
            aria-label={article.title}
            className={`group flex flex-col justify-between border-b border-l border-white/15 p-4 transition-all lg:p-5 ${
              isSpotlight
                ? 'bg-white/15 ring-2 ring-inset ring-cyan-300'
                : 'bg-transparent hover:bg-white/8'
            } ${activeRole !== 'all' && !roleMatch ? 'opacity-40' : 'opacity-100'}`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs text-white/60">{article.title}</div>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(article.id)}
                  aria-pressed={isBookmarked}
                  aria-label={isBookmarked ? `حذف نشان ${article.title}` : `نشان‌گذاری ${article.title}`}
                  className={`shrink-0 cursor-pointer p-1 transition ${
                    isBookmarked
                      ? 'text-amber-300'
                      : 'text-white/35 opacity-0 group-hover:opacity-100 hover:text-white'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
              <h3 className="mt-2 text-sm leading-relaxed font-normal text-white/95">
                {article.summary}
              </h3>
            </div>
            <div className="mt-4 flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => onOpenDoc(article, section)}
                className="cursor-pointer text-xs text-white/65 underline decoration-white/25 underline-offset-4 transition group-hover:text-white group-hover:decoration-white"
              >
                جزئیات ←
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );

  const renderArticleGroups = (articles: EditionArticle[], prefix: string) => {
    const groups = groupArticles(articles);
    return (
      <div className="space-y-8">
        {groups.map((grp, idx) =>
          grp.type === 'featured-row'
            ? renderFeaturedCluster(grp.items, `${prefix}-feat-${idx}`)
            : renderCompactGrid(grp.items, `${prefix}-comp-${idx}`)
        )}
      </div>
    );
  };

  return (
    <section
      id={section.id}
      role="region"
      aria-labelledby={`heading-${section.id}`}
      className="relative mx-auto max-w-[1680px] border-t border-white/15 px-4 py-16 lg:px-8 lg:py-24 xl:pr-44 xl:pl-8"
    >
      {/* Kinetic Section Header (RTL) */}
      <div className="relative mb-12 overflow-hidden pb-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 120"
          className="pointer-events-none absolute top-0 right-0 h-28 w-full max-w-xl scale-x-[-1] opacity-35"
        >
          <path d="M0 15 L220 95" stroke="white" strokeWidth="0.6" />
          <path d="M0 30 L310 105" stroke="white" strokeWidth="0.5" />
          <path d="M0 45 L420 112" stroke="white" strokeWidth="0.4" />
        </svg>

        <div className="flex items-baseline justify-between gap-4 tabular-nums">
          <span className="font-mono text-xs tracking-widest text-white/65">
            {section.number} / ۱۱
          </span>
          <span className="text-xs text-white/65">
            {section.articles.length} به‌روزرسانی
          </span>
        </div>

        <h2
          id={`heading-${section.id}`}
          className="relative mt-2 flex items-baseline text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-none"
        >
          <span>{section.title}</span>
          <span
            aria-hidden="true"
            className="outline-title-stroke pointer-events-none mr-4 hidden select-none sm:inline"
          >
            {section.title}
          </span>
        </h2>
      </div>

      {/* Section Body */}
      {section.subsections && section.subsections.length > 0 ? (
        <div className="space-y-16">
          {section.subsections.map((sub) => {
            const subArticles = section.articles.filter((a) => a.subsection === sub);
            return (
              <div key={sub} role="region" aria-label={sub} className="space-y-6">
                <div className="flex items-baseline justify-between border-b border-white/20 pb-3">
                  <h3 className="text-2xl font-medium tracking-tight text-white lg:text-3xl">
                    {sub}
                  </h3>
                  <span className="text-xs text-white/60 tabular-nums">
                    {subArticles.length} مورد
                  </span>
                </div>
                {renderArticleGroups(subArticles, `${section.id}-${sub}`)}
              </div>
            );
          })}
        </div>
      ) : (
        renderArticleGroups(section.articles, section.id)
      )}

      {/* Back to top / navigation */}
      <div className="mt-10 flex justify-end">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex cursor-pointer items-center gap-1.5 border border-white/20 px-4 py-2 text-xs text-white/85 transition hover:border-white hover:bg-white/10 hover:text-white"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>بازگشت به فهرست بالا</span>
        </button>
      </div>
    </section>
  );
};
