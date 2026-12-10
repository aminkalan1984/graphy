export interface SearchableArticle {
  id: string;
  sectionId: string;
  sectionNumber: string;
  sectionTitle: string;
  title: string;
  summary: string;
  subsection?: string;
  featured?: boolean;
  keywords?: string;
}

export interface SearchFilterOptions {
  sectionId?: string | null;
  featuredOnly?: boolean;
  allowEmptyQuery?: boolean;
}

export function filterEditionsArticles(
  articles: SearchableArticle[],
  query: string,
  limit = 40,
  options: SearchFilterOptions = {}
): SearchableArticle[] {
  const { sectionId = null, featuredOnly = false, allowEmptyQuery = false } = options;

  let pool = articles;
  if (sectionId) {
    pool = pool.filter((item) => item.sectionId === sectionId);
  }
  if (featuredOnly) {
    pool = pool.filter((item) => Boolean(item.featured));
  }

  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    if (!allowEmptyQuery) return [];
    const sortedEmpty = [...pool].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    );
    return sortedEmpty.slice(0, limit);
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);

  const scored = pool
    .map((item) => {
      const titleL = item.title.toLowerCase();
      const summaryL = item.summary.toLowerCase();
      const sectionL = item.sectionTitle.toLowerCase();
      const subL = (item.subsection ?? '').toLowerCase();
      const keyL = (item.keywords ?? '').toLowerCase();
      const haystack = `${titleL} ${summaryL} ${sectionL} ${subL} ${keyL}`;

      const matchesAll = tokens.every((tok) => haystack.includes(tok));
      if (!matchesAll) return null;

      let score = 0;
      if (titleL === normalized) score += 100;
      if (titleL.startsWith(normalized)) score += 50;
      if (titleL.includes(normalized)) score += 30;
      if (sectionL.includes(normalized)) score += 14;
      if (keyL.includes(normalized)) score += 12;
      if (item.featured) score += 10;
      return { item, score };
    })
    .filter((entry): entry is { item: SearchableArticle; score: number } => entry !== null);

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((s) => s.item);
}
