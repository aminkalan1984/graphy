export type UserRole = 'all' | 'merchant' | 'designer' | 'developer';

export interface RoleOption {
  id: UserRole;
  label: string;
  description: string;
}

export const USER_ROLES: RoleOption[] = [
  { id: 'all', label: 'همه نقش‌ها', description: 'نمایش تمام ۲۲۲ قابلیت پاییز ۲۰۲۶' },
  { id: 'merchant', label: 'فروشنده و مدیر', description: 'پرداخت، لجستیک، سایدکیک و عملیات فروشگاه' },
  { id: 'designer', label: 'طراح و بازاریاب', description: 'فروشگاه آنلاین، بوم ویرایشگر، برند و بازاریابی' },
  { id: 'developer', label: 'توسعه‌دهنده', description: 'ابزارهای MCP، Hydrogen، CLI و زیرساخت' },
];

export const ROLE_SECTION_PRIORITY: Record<UserRole, string[]> = {
  all: [],
  merchant: ['agentic', 'sidekick', 'retail', 'payments', 'operations', 'fulfillment'],
  designer: ['online', 'merchandising', 'shop', 'marketing', 'sidekick'],
  developer: ['developer', 'agentic', 'payments', 'online'],
};

export function matchesUserRole(
  sectionId: string,
  article: { title: string; summary: string; keywords?: string; subsection?: string },
  role: UserRole
): boolean {
  if (role === 'all') return true;
  if (ROLE_SECTION_PRIORITY[role].includes(sectionId)) return true;

  const text = `${article.title} ${article.summary} ${article.keywords ?? ''} ${article.subsection ?? ''}`.toLowerCase();
  if (role === 'developer') {
    return /api|mcp|cli|hydrogen|liquid|sdk|checkout|webhook|graphql|توسعه‌دهنده|کد/.test(text);
  }
  if (role === 'designer') {
    return /canvas|theme|rollout|brand|3d|video|variant|قالب|بصری|برند|بازاریابی|کمپین/.test(text);
  }
  return /pos|protect|tax|shipping|payout|flow|order|سفارش|ارسال|پرداخت|مالیات|انبار/.test(text);
}

export interface UrlAppState {
  section?: string;
  feature?: string;
  role?: UserRole;
  growth?: boolean;
  tourStep?: number;
}

export function parseUrlState(search: string, hash: string): UrlAppState {
  const withoutHash = search.split('#')[0] ?? '';
  const params = new URLSearchParams(withoutHash.startsWith('?') ? withoutHash.slice(1) : withoutHash);
  const rawRole = params.get('role');
  const role: UserRole | undefined =
    rawRole === 'merchant' || rawRole === 'designer' || rawRole === 'developer' || rawRole === 'all'
      ? rawRole
      : undefined;

  const rawTour = params.get('tour');
  const parsedTour = rawTour !== null ? Number(rawTour) : NaN;

  const cleanHash = hash.startsWith('#') ? hash.slice(1) : hash;
  const sectionParam = params.get('section') ?? (cleanHash && cleanHash !== 'top' ? cleanHash : undefined);

  return {
    section: sectionParam || undefined,
    feature: params.get('feature') || undefined,
    role,
    growth: params.get('growth') === '1',
    tourStep: Number.isInteger(parsedTour) && parsedTour >= 0 ? parsedTour : undefined,
  };
}

export function buildUrlSearch(state: UrlAppState): string {
  const params = new URLSearchParams();
  if (state.section && state.section !== 'top') params.set('section', state.section);
  if (state.feature) params.set('feature', state.feature);
  if (state.role && state.role !== 'all') params.set('role', state.role);
  if (state.growth) params.set('growth', '1');
  if (typeof state.tourStep === 'number' && state.tourStep >= 0) {
    params.set('tour', String(state.tourStep));
  }
  const qs = params.toString();
  const hash = state.section && state.section !== 'top' ? `#${state.section}` : '';
  return `${qs ? `?${qs}` : ''}${hash}`;
}

export interface GuidedTourStop {
  step: number;
  sectionId: string;
  articleId?: string;
  title: string;
  summary: string;
  badge: string;
}

export const GUIDED_TOUR_STOPS: GuidedTourStop[] = [
  {
    step: 1,
    sectionId: 'agentic',
    articleId: 'shop-skill',
    badge: '۰۱ · تجارت هوشمند',
    title: 'مهارت Shop برای دستیارهای هوش مصنوعی',
    summary: 'فروشگاه‌ها از طریق فایل استاندارد shop.md توسط ChatGPT، Claude و دستیارهای خرید کشف می‌شوند.',
  },
  {
    step: 2,
    sectionId: 'agentic',
    articleId: 'agentic-storefronts',
    badge: '۰۲ · تجارت هوشمند',
    title: 'کیف‌پول همگانی Shop Pay در مکالمه‌ها',
    summary: 'تکمیل خرید مستقیم درون گفت‌وگوهای هوش مصنوعی بدون خروج کاربر از چت.',
  },
  {
    step: 3,
    sectionId: 'sidekick',
    articleId: 'sidekick-simgym',
    badge: '۰۳ · سایدکیک',
    title: 'شبیه‌ساز هوشمند SimGym پیش از انتشار',
    summary: 'آزمایش تغییرات چیدمان و قیمت‌گذاری با هزاران خریدار شبیه‌سازی‌شده پیش از اعمال واقعی.',
  },
  {
    step: 4,
    sectionId: 'online',
    articleId: 'canvas-editor',
    badge: '۰۴ · فروشگاه آنلاین',
    title: 'ویرایشگر بصری یکپارچه Canvas',
    summary: 'طراحی و ویرایش صفحه خانه، محصول و سبد خرید با پیش‌نمایش زنده و بدون دستکاری کد قالب.',
  },
  {
    step: 5,
    sectionId: 'merchandising',
    articleId: 'channel-mapping',
    badge: '۰۵ · بازرگانی و کالا',
    title: 'نگاشت هوشمند کاتالوگ به کانال‌ها',
    summary: 'تطبیق خودکار دسته‌بندی‌ها و ویژگی‌های محصول برای گوگل، متا و اپلیکیشن Shop.',
  },
  {
    step: 6,
    sectionId: 'retail',
    articleId: 'pos-recognition',
    badge: '۰۶ · خرده‌فروشی و POS',
    title: 'شناسایی یکپارچه مشتری در صندوق فروشگاهی',
    summary: 'اتصال پروفایل Shop Pay، امتیازهای وفاداری و رسید دیجیتال در خریدهای حضوری.',
  },
  {
    step: 7,
    sectionId: 'payments',
    articleId: 'shopify-protect',
    badge: '۰۷ · پرداخت‌ها',
    title: 'سپر هوشمند جلوگیری از تقلب Shopify Protect',
    summary: 'مسدودسازی خودکار سفارش‌های پرریسک و آماده‌سازی خودکار شواهد دفاعیه بانکی.',
  },
  {
    step: 8,
    sectionId: 'operations',
    articleId: 'operations-global-map',
    badge: '۰۸ · عملیات و مدیریت',
    title: 'نقشه زنده فروش و سلامت فروشگاه',
    summary: 'پایش لحظه‌ای حجم سفارش‌ها در شهرهای جهان و سلامت عملیاتی کسب‌وکار.',
  },
  {
    step: 9,
    sectionId: 'fulfillment',
    articleId: 'shop-promise',
    badge: '۰۹ · ارسال و لجستیک',
    title: 'تحویل تضمینی Shop Promise و گمرک خودکار',
    summary: 'نمایش دقیق تاریخ رسیدن مرسوله به خریدار و اتصال مستقیم به تعرفه‌های DHL Express.',
  },
  {
    step: 10,
    sectionId: 'developer',
    articleId: 'one-mcp-server',
    badge: '۱۰ · توسعه‌دهندگان',
    title: 'سرور یکپارچه One MCP و ابزارهای WebMCP',
    summary: 'دسترسی استاندارد ایجنت‌ها و اپلیکیشن‌ها به کاتالوگ جهانی، حساب‌ها و جریان پرداخت.',
  },
];

export interface ReportExportItem {
  sectionTitle: string;
  sectionNumber: string;
  title: string;
  summary: string;
}

export function buildMarkdownReport(
  items: ReportExportItem[],
  activeRoleLabel: string
): string {
  const lines: string[] = [
    '# گزارش قابلیت‌های برگزیده شاپیفای · نسخه پاییز ۲۰۲۶ (Exponential)',
    '',
    `- **فیلتر نقش:** ${activeRoleLabel}`,
    `- **تعداد قابلیت‌ها:** ${items.length}`,
    '',
    '---',
    '',
  ];

  items.forEach((item, idx) => {
    lines.push(`### ${idx + 1}. ${item.title}`);
    lines.push(`**بخش:** ${item.sectionNumber} ${item.sectionTitle}`);
    lines.push('');
    lines.push(item.summary);
    lines.push('');
  });

  return lines.join('\n');
}
