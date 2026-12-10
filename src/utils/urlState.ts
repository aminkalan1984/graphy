export type UserRole = 'all' | 'merchant' | 'designer' | 'developer';

export interface RoleOption {
  id: UserRole;
  label: string;
  description: string;
}

export const USER_ROLES: RoleOption[] = [
  { id: 'all', label: 'همه فعالان بازار', description: 'نمایش تمام ۲۲۲ شاخص و ابزار پژوهش بازار ایران' },
  { id: 'merchant', label: 'فروشنده اینستاگرامی و مدیر', description: 'دایرکت، کارت‌به‌کارت، تیپاکس، موجودی و عملیات پیج' },
  { id: 'designer', label: 'استراتژیست محتوا و بازاریاب', description: 'کمپین اینفلوئنسر، ریلز قابل خرید، قیف تبدیل و لندینگ' },
  { id: 'developer', label: 'تحلیلگر داده و فنی', description: 'API رصد قیمت ترب، خزشگر رقبا، وب‌هوک و اتوماسیون' },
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
    return /api|mcp|cli|webhook|graphql|sdk|اسکرپ|خزشگر|تحلیلگر|داده|کد|وب‌هوک/.test(text);
  }
  if (role === 'designer') {
    return /اینفلوئنسر|ریلز|محتوا|قیف|کمپین|لندینگ|برند|تبدیل|بصری|بازاریابی|اکسپلور/.test(text);
  }
  return /پست|تیپاکس|شاپرک|فیش|اسنپ‌پی|مشتری|سفارش|ارسال|پرداخت|انبار|دایرکت|حضوری/.test(text);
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
    articleId: 'shop-skill-for-any-agent',
    badge: '۰۱ · کشف بازار و هوش مصنوعی',
    title: 'رصد هوشمند ترندها و نیچ‌های پرفروش بازار ایران',
    summary: 'شناسایی تقاضای پنهان مشتریان فارسی‌زبان در ChatGPT، گوگل و هشتگ‌های داغ اینستاگرام پیش از اشباع بازار.',
  },
  {
    step: 2,
    sectionId: 'agentic',
    articleId: 'agentic-storefronts-google',
    badge: '۰۲ · کشف بازار و هوش مصنوعی',
    title: 'تبدیل جستجوی مکالمه‌ای به لندینگ و سبد خرید',
    summary: 'ظهور محصولات فروشگاه در پاسخ‌های هوش مصنوعی و جستجوی تصویری گوگل با لینک مستقیم خرید و قیمت لحظه‌ای تومانی.',
  },
  {
    step: 3,
    sectionId: 'sidekick',
    articleId: 'recommendations-tested-sidekick',
    badge: '۰۳ · دستیار تحقیق و شبیه‌ساز',
    title: 'شبیه‌ساز کمپین و قیمت‌گذاری SimGym پیش از اجرا',
    summary: 'پیش‌بینی نرخ کلیک و تبدیل لندینگ بایو اینستاگرام یا تغییر قیمت پیش از هزینه‌کرد بودجه تبلیغات.',
  },
  {
    step: 4,
    sectionId: 'online',
    articleId: 'online-store-canvas',
    badge: '۰۴ · لندینگ‌پیج و قیف وب',
    title: 'طراحی بوم لندینگ سریع برای ترافیک بایو اینستاگرام',
    summary: 'انتقال کاربر از استوری و ریلز به صفحه فرود تک‌محصولی بدون کندی لود و با اتصال مستقیم به سبد خرید.',
  },
  {
    step: 5,
    sectionId: 'merchandising',
    articleId: 'product-data-mapping-by-channel',
    badge: '۰۵ · سبد کالا و قیمت‌گذاری',
    title: 'همگام‌سازی کاتالوگ با ترب، ایمالز، باسلام و دیجی‌کالا',
    summary: 'تطبیق خودکار قیمت رقابتی، رنگ‌بندی و موجودی پیج اینستاگرام روی تمامی موتورهای جستجوی کالای ایران.',
  },
  {
    step: 6,
    sectionId: 'retail',
    articleId: 'expanded-in-store-customer-recognition',
    badge: '۰۶ · اومنی‌چنل و شوروم حضوری',
    title: 'اتصال خریداران اینستاگرام به باشگاه مشتریان حضوری',
    summary: 'یکپارچه‌سازی شماره موبایل، سابقه خرید دایرکت و فاکتور شوروم برای بازاریابی مجدد پیامکی و افزایش تکرار خرید.',
  },
  {
    step: 7,
    sectionId: 'payments',
    articleId: 'stopping-fraud-shopify-protect',
    badge: '۰۷ · پرداخت، شاپرک و ریسک',
    title: 'تشخیص فیش جعلی کارت‌به‌کارت و سفارش‌های فیک',
    summary: 'پالایش هوشمند رسیدهای فتوشاپی در دایرکت و کاهش کنسلی سفارش‌های پرداخت در محل پیش از بسته‌بندی.',
  },
  {
    step: 8,
    sectionId: 'operations',
    articleId: 'geospatial-clustering-maps',
    badge: '۰۸ · نقشه تقاضای ایران',
    title: 'نقشه جغرافیایی تقاضای ۳۱ استان و شاخص شهرها',
    summary: 'رصد تمرکز سفارش‌ها در تهران، مشهد، اصفهان، شیراز و تبریز به تفکیک دسته کالایی برای هدف‌گیری تبلیغات محلی.',
  },
  {
    step: 9,
    sectionId: 'fulfillment',
    articleId: 'shop-promise-badge-conversion',
    badge: '۰۹ · لجستیک، پست و تیپاکس',
    title: 'تضمین زمان تحویل و رهگیری خودکار پیامکی مرسوله',
    summary: 'اتصال مستقیم به پست پیشتاز، تیپاکس و اسنپ‌باکس همراه با نشان تحویل سریع برای جلب اعتماد خریدار اول.',
  },
  {
    step: 10,
    sectionId: 'developer',
    articleId: 'shop-dev-for-builders',
    badge: '۱۰ · داده‌های باز و API',
    title: 'رادار لحظه‌ای قیمت رقبا و وب‌هوک‌های فروش دایرکت',
    summary: 'اتصال خط لوله داده، دستیار پاسخ‌گوی دایرکت و API درگاه‌های بانکی برای تیم‌های رشد و فنی فروشگاه.',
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
    '# گزارش استراتژیک پژوهش بازار دیجیتال و اینستاگرام ایران · پاییز ۱۴۰۵',
    '',
    `- **گروه مخاطب:** ${activeRoleLabel}`,
    `- **تعداد شاخص‌ها و راهکارهای منتخب:** ${items.length}`,
    '',
    '---',
    '',
  ];

  items.forEach((item, idx) => {
    lines.push(`### ${idx + 1}. ${item.title}`);
    lines.push(`**حوزه:** ${item.sectionNumber} ${item.sectionTitle}`);
    lines.push('');
    lines.push(item.summary);
    lines.push('');
  });

  return lines.join('\n');
}
