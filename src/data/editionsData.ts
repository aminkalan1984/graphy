export interface NoteItem {
  index: string;
  text: string;
  targetSectionId?: string;
}

export interface StatCallout {
  figure: string;
  caption: string;
  footnote?: string;
}

export type VisualKind =
  | 'shop-skill-chat'
  | 'shop-pay-agents'
  | 'cli-store-preview'
  | 'digital-products'
  | 'product-sourcing'
  | 'knowledge-base'
  | 'sidekick-workflow'
  | 'sidekick-simgym'
  | 'sidekick-guidance'
  | 'canvas-editor'
  | 'shopify-inbox'
  | 'rollouts-schedule'
  | 'channel-mapping'
  | 'multi-source-collections'
  | 'variant-redesign'
  | 'pos-recognition'
  | 'pos-stock-counts'
  | 'pos-recent-carts'
  | 'shopify-protect-shield'
  | 'shopify-tax-managed'
  | 'managed-markets-flow'
  | 'local-payment-methods'
  | 'payouts-scannable'
  | 'checkout-custom-fields'
  | 'payment-methods-tiles'
  | 'thank-you-celebration'
  | 'admin-refresh'
  | 'geospatial-map'
  | 'seller-health'
  | 'mobile-app'
  | 'universal-checkout'
  | 'shop-com-immersive'
  | 'shop-brand-sync'
  | 'shop-cart-sync'
  | 'campaign-autopilot'
  | 'marketing-reports'
  | 'shop-campaigns-markets'
  | 'shop-promise-badge'
  | 'dhl-express-label'
  | 'shipping-markets'
  | 'native-stock-counts'
  | 'one-mcp-terminal'
  | 'web-mcp-steps'
  | 'catalog-3d-filters'
  | 'catalog-off-shopify'
  | 'unified-checkout-dev'
  | 'app-events-analytics'
  | 'dev-dashboard'
  | 'security-check-cli'
  | 'hydrogen-cli'
  | 'liquid-theme-arch';

export interface EditionArticle {
  id: string;
  title: string;
  summary: string;
  keywords?: string;
  featured?: boolean;
  ctaLabel?: string;
  ctaUrl?: string;
  copyPrompt?: string;
  visualKind?: VisualKind;
  visualCaption?: string;
  notes?: NoteItem[];
  stats?: StatCallout[];
  subsection?: string;
  layout?: 'hero-wide' | 'split-pair' | 'compact';
}

export interface EditionSection {
  id: string;
  number: string;
  title: string;
  color: string;
  articles: EditionArticle[];
  subsections?: string[];
}

export const EDITIONS_LIST = [
  { label: 'پاییز ۱۴۰۵', subtitle: 'رشد نمایی · اطلس جامع بازار ایران', href: '#top', current: true },
  { label: 'تابستان ۱۴۰۵', subtitle: 'سوشال کامرس · رصد پیج‌های اینستاگرام', href: '#agentic', current: false },
  { label: 'بهار ۱۴۰۵', subtitle: 'جهش تبدیل · داده‌های شاپرک و ارسال', href: '#sidekick', current: false },
  { label: 'زمستان ۱۴۰۴', subtitle: 'چشم‌انداز اکوسیستم تجارت آنلاین', href: '#online', current: false },
];

export const EDITIONS_SECTIONS: EditionSection[] = [
  {
    id: 'agentic',
    number: '۰۱',
    title: 'کشف بازار و هوش مصنوعی',
    color: '#051daa',
    articles: [
      {
        id: 'shop-skill-for-any-agent',
        title: 'رصد هوشمند ترندها و نیچ‌های پرفروش بازار ایران',
        keywords: 'market research niche trends AI ChatGPT Claude ترب اینستاگرام نیچ ترند',
        summary:
          'با اتصال پایشگر بازار به ChatGPT و Claude، ترندهای نوظهور اکسپلور اینستاگرام، رشد جستجو در ترب و حاشیه سود واقعی هر نیچ کالایی را قبل از اشباع بازار شناسایی کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'کپی پرامپت تحقیق بازار',
        copyPrompt:
          'تحلیل کامل نیچ کالایی در بازار ایران: میزان تقاضای فصلی در اینستاگرام و ترب، میانگین قیمت فروش، ریسک مرجوعی و ۳ مزیت رقابتی پیشنهادی برای تمایز پیج را فهرست کن.',
        visualKind: 'shop-skill-chat',
        visualCaption:
          'پیش‌نمایش گفتگوی دستیار پژوهش بازار همراه با تحلیل تقاضا، حاشیه سود و کشف نیچ.',
        notes: [
          {
            index: '[۱]',
            text: 'ساختار API داده‌های قیمت و رصد بازار در بخش فنی (شماره ۱۱) مستند شده است.',
            targetSectionId: 'developer',
          },
          {
            index: '[۲]',
            text: 'پاسخ‌گویی خودکار و هدایت خریدار از گفتگو به پرداخت در دستیار دایرکت نیز فعال است.',
            targetSectionId: 'shop-pay-in-more-agents',
          },
        ],
      },
      {
        id: 'shop-pay-wallet-everything',
        title: 'تجمیع پرداخت سریع برای خریداران سوشال کامرس',
        keywords: 'پرداخت سریع شاپرک کارت به کارت کیف پول اینستاگرام خریداران',
        summary:
          'کاربران اینستاگرام و تلگرام بدون وارد کردن مکرر آدرس و کد پستی، خرید از پیج‌های مختلف را با احراز پیامکی و کیف پول ریالی سریع‌تر نهایی می‌کنند.',
      },
      {
        id: 'agentic-storefronts-google',
        title: 'ظهور محصولات در جستجوی گوگل و پاسخ‌های AI فارسی',
        keywords: 'سئو گوگل جستجوی تصویری Gemini اینستاگرام کاتالوگ فروشگاه',
        summary:
          'محصولات پیج اینستاگرام خود را با ساختار استاندارد سئو و داده ساختاریافته در جستجوی گوگل (AI Overview) و پیشنهادهای هوشمند خریدار قرار دهید.',
      },
      {
        id: 'compare-at-price-agentic',
        title: 'نمایش تخفیف پلکانی و قیمت خط‌خورده در رصدگرها',
        keywords: 'تخفیف قیمت خط خورده کمپین یلدا بلک فرایدی ترب ایمالز',
        summary:
          'قیمت اصلی و تخفیف واقعی کمپین‌های فصلی (یلدا، حراج پایان فصل) را استانداردسازی کنید تا در موتورهای مقایسه قیمت و ریلز شفاف نمایش داده شود.',
      },
      {
        id: 'shopify-catalog-eligibility',
        title: 'سنجش آمادگی کاتالوگ پیج برای ورود به مارکت‌پلیس‌ها',
        keywords: 'کاتالوگ ترب دیجی‌کالا باسلام کیفیت عکس عنوان محصول استاندارد',
        summary:
          'بررسی خودکار کیفیت تصاویر، عنوان‌های سئو شده و مشخصات فنی محصولات پیج برای تایید سریع در ترب، ایمالز، باسلام و اسنپ‌شاپ.',
      },
      {
        id: 'shop-pay-in-more-agents',
        title: 'تبدیل گفتگوی دایرکت و تلگرام به سبد خرید آنی',
        keywords: 'دایرکت اینستاگرام تلگرام بله بات فروش خودکار لینک پرداخت',
        summary:
          'خریداران در دایرکت اینستاگرام، ربات تلگرام یا چت‌بات سایت بدون انتظار برای پاسخ ادمین، موجودی رنگ و سایز را دیده و لینک پرداخت می‌گیرند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shop-pay-agents',
        notes: [
          {
            index: '[۱]',
            text: 'راهنمای اتصال وب‌هوک دایرکت و درگاه شاپرک در بخش فنی در دسترس است.',
            targetSectionId: 'developer',
          },
        ],
      },
      {
        id: 'store-preview-in-agents',
        title: 'ساخت پیش‌نمایش صفحه فرود اختصاصی برای لینک بایو',
        keywords: 'لندینگ بایو اینستاگرام پیش‌نمایش کمپین بدون کدنویسی',
        summary:
          'پیش از راه‌اندازی سایت کامل، صفحه فرود تک‌محصولی یا کالکشن جدید خود را برای تست تبلیغات استوری و بایو آماده و ارزیابی کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مستندات فنی',
        visualKind: 'cli-store-preview',
      },
      {
        id: 'digital-products-in-agents',
        title: 'طراحی و قیمت‌گذاری محصولات دیجیتال و دوره‌ها',
        keywords: 'محصول دیجیتال دوره آموزشی پترن کتابچه پی‌دی‌اف تلگرام',
        summary:
          'بازار روبه‌رشد فایل‌ها، الگوها، پریست‌ها و دوره‌های آموزشی را در پیج‌های تخصصی ایران تحلیل کرده و تحویل خودکار تلگرامی/وب بسازید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'digital-products',
      },
      {
        id: 'product-sourcing-in-agents',
        title: 'کشف تامین‌کنندگان عمده و واردکنندگان با هوش مصنوعی',
        keywords: 'تامین کالا بازار بزرگ تهران چین دبی عمده فروشی حاشیه سود',
        summary:
          'کالای هدف خود را توصیف کنید تا زنجیره تامین داخلی (بازار تهران، تولیدی‌های اصفهان و مشهد) یا واردات مستقیم همراه با برآورد بهای تمام‌شده تحلیل شود.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'product-sourcing',
      },
      {
        id: 'grok-shopify-connector',
        title: 'پایش شبکه‌های اجتماعی برای شناسایی موج‌های ویروسی',
        keywords: 'ترند ویروسی X توییتر اکسپلور اینستاگرام ریلز وایرال',
        summary:
          'موج‌های ویروسی و بحث‌های داغ کاربران فارسی‌زبان را رصد کنید و پیش از رقبا، محصولات یا محتوای هم‌راستا با آن ترند را منتشر نمایید.',
      },
      {
        id: 'gemini-connector',
        title: 'تحلیل چندحالته تصویر و ویدیو ریلز رقبا با Gemini',
        keywords: 'تحلیل ریلز اکسپلور قلاب ۳ ثانیه هوک ویدیو رقابت اینستاگرام',
        summary:
          'ریلزهای پربازدید رقبا را برای استخراج قلاب ۳ ثانیه اول، نوع نورپردازی، ریتم تدوین و نرخ سیو شدن مخاطبان کالبدشکافی کنید.',
      },
      {
        id: 'meta-muse-connector',
        title: 'تحلیل الگوریتم جدید متا، سیگنال‌های Share و Save',
        keywords: 'الگوریتم اینستاگرام متا اشتراک گذاری سیو تعامل اکسپلور',
        summary:
          'وزن جدید ارسال دایرکتی (DM Shares) و ذخیره پست (Saves) در الگوریتم پاییز اینستاگرام را برای رشد ارگانیک پیج‌های فروشگاهی بررسی کنید.',
      },
      {
        id: 'copilot-cowork-plugin',
        title: 'خروجی خودکار گزارش‌های بازار در اکسل و پاورپوینت',
        keywords: 'اکسل پاورپوینت گزارش مدیریت حسابداری فروش اینستاگرام',
        summary:
          'داده‌های فروش روزانه، هزینه تبلیغات و بهای تمام‌شده کالا را خودکار به شیت‌های تحلیلی اکسل برای تیم مالی و مدیریتی منتقل کنید.',
      },
      {
        id: 'canvas-in-agents',
        title: 'نمونه‌سازی سریع لندینگ کمپین درون گفتگوی هوش مصنوعی',
        keywords: 'لندینگ کمپین طراحی سریع صفحه محصول AI',
        summary:
          'تغییرات تیتر، جایگاه دکمه خرید و چیدمان گالری عکس را مستقیماً در گفتگو بازسازی کرده و اثر آن بر نرخ پرش مخاطب را بسنجید.',
      },
      {
        id: 'chatgpt-sidebar-plugin',
        title: 'نوار ابزار دستیار پژوهش در مرورگر کنار پنل فروش',
        keywords: 'نوار ابزار پژوهش کپی رایتینگ کپشن نرخ تبدیل تحلیل',
        summary:
          'هنگام بررسی آمار پیج یا صفحات رقیب، با دستیار کناری بلافاصله نقاط ضعف قیمت‌گذاری، کپشن و قیف تبدیل را استخراج نمایید.',
      },
      {
        id: 'business-details-ai-channels',
        title: 'تدوین پایگاه دانش و پاسخ استاندارد دایرکت برند',
        keywords: 'پاسخ استاندارد دایرکت قوانین ارسال تعویض سایز FAQ اعتمادسازی',
        summary:
          'سیاست‌های ارسال، جدول راهنمای سایز، ضمانت اصالت و پاسخ سوالات تکراری مشتریان را یک‌بار ساختاردهی کنید تا سرعت پاسخ دایرکت ۵ برابر شود.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'knowledge-base',
      },
    ],
  },
  {
    id: 'sidekick',
    number: '۰۲',
    title: 'دستیار تحقیق و شبیه‌سازی',
    color: '#7000a9',
    articles: [
      {
        id: 'more-technical-tasks-sidekick',
        title: 'خودکارسازی تحلیل رقبا و سناریوهای فروش چندمرحله‌ای',
        keywords: 'تحلیل رقبا اتوماسیون گزارش بازار سناریوی فروش پیج',
        summary:
          'دستیار پژوهشی تغییرات قیمت رقبا، پست‌های پرفروش هفته، کمپین‌های تخفیفی و ساختار قیف فروش آن‌ها را یکجا پایش و خلاصه‌سازی می‌کند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'sidekick-workflow',
        notes: [
          {
            index: '[۱]',
            text: 'پیشنهادهای چیدمان و قیمت به صورت مستقیم روی لندینگ‌پبج بخش ۰۳ اعمال می‌شوند.',
            targetSectionId: 'online',
          },
          {
            index: '[۲]',
            text: 'تحلیل رفتار خریداران متناسب با رده سنی و شهر هدف در ابزارهای هدایت رشد بررسی می‌شود.',
            targetSectionId: 'guidance-from-sidekick',
          },
        ],
        stats: [
          {
            figure: '۴.۲x',
            caption: 'بهره‌وری تیم‌های بازاریابی با تحلیل خودکار رقبا ۴.۲ برابر رشد داشته است',
          },
        ],
      },
      {
        id: 'recommendations-tested-sidekick',
        title: 'شبیه‌ساز کمپین و نرخ تبدیل SimGym پیش از تبلیغات',
        keywords: 'شبیه ساز SimGym تست A/B نرخ تبدیل کمپین اینفلوئنسر تبلیغ',
        summary:
          'پیش از صرف بودجه سنگین روی استوری اینفلوئنسر یا تغییر قیمت، سناریوی لندینگ و پیشنهاد ویژه خود را در شبیه‌ساز رفتار خریدار بیازمایید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'sidekick-simgym',
      },
      {
        id: 'guidance-from-sidekick',
        title: 'تحلیل عمیق رسته شغلی و معیارهای صنعت (Benchmark)',
        keywords: 'بنچمارک صنعت نرخ تبدیل پوشاک آرایشی دیجیتال ایران',
        summary:
          'شاخص‌های پیج و فروشگاه خود (CTR استوری، نرخ تبدیل دایرکت به خرید، نرخ بازگشت مشتری) را با میانگین واقعی رسته خود در ایران مقایسه کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'sidekick-guidance',
      },
      {
        id: 'sidekick-applies-approved-changes',
        title: 'بازنویسی گروهی توضیحات محصول با اصول کپی‌رایتینگ فارسی',
        keywords: 'کپی رایتینگ کپشن اینستاگرام سئو محصول توضیحات فنی',
        summary:
          'لحن برند خود را تایید کنید تا دستیار تمام توضیحات کالاها، هشتگ‌های تخصصی و کپشن‌های قلاب‌دار پیج را یکپارچه به‌روزرسانی کند.',
      },
      {
        id: 'sidekick-redesigned-admin',
        title: 'دستیار تحلیلی شناور در تمام گزارش‌های مالی و کمپین',
        keywords: 'دستیار تحلیلی گزارش فروش حاشیه سود ROI تبلیغ',
        summary:
          'در هر بخش از داشبورد بپرسید «کدام محصول بیشترین سود خالص را پس از هزینه ارسال و تبلیغات داشته؟» و پاسخ آنی بگیرید.',
      },
      {
        id: 'sidekick-clearer-home',
        title: 'خلاصه صبحگاهی وضعیت بازار، موجودی و دایرکت‌های داغ',
        keywords: 'گزارش روزانه کالاهای در حال اتمام ترندهای امروز پیج',
        summary:
          'هر روز صبح لیست کالاهای با ریسک اتمام موجودی، کامنت‌های با نیت خرید بالا و تغییرات قیمت رقبا را در یک صفحه شفاف ببینید.',
      },
      {
        id: 'sidekick-draft-orders',
        title: 'تبدیل سریع پیام‌های دایرکت و واتس‌اپ به پیش‌فاکتور',
        keywords: 'پیش فاکتور دایرکت اینستاگرام واتساپ ثبت سفارش سریع',
        summary:
          'متن سفارش مشتری در دایرکت (نام، شماره، آدرس و کد کالا) را به پیش‌فاکتور رسمی با لینک پرداخت و محاسبه خودکار پست تبدیل کنید.',
      },
      {
        id: 'print-on-demand-sidekick',
        title: 'تحلیل بازار محصولات چاپی و سفارشی‌سازی‌شده (POD)',
        keywords: 'چاپ تیشرت ماگ هودی سفارشی طراحی گرافیکی بازار',
        summary:
          'طرح‌های پرتقاضا روی تیشرت، ماگ، کاور موبایل و تابلو را بر اساس جستجوهای فصلی سنجیده و با مدل پیش‌فروش تولید بدون انبارداری بسنجید.',
      },
      {
        id: 'smart-pricing-tips-sidekick',
        title: 'مدل‌سازی قیمت‌گذاری روانی و کشش قیمتی بازار ایران',
        keywords: 'قیمت گذاری روانی حاشیه سود تورم کشش قیمتی رقبا',
        summary:
          'بازه قیمتی بهینه (مثلاً ۹۸۰ هزار به جای ۱٬۰۵۰٬۰۰۰ تومان) و تاثیر بسته ترکیبی (باندل) را برای حفظ حاشیه سود در رقابت قیمتی تحلیل کنید.',
      },
      {
        id: 'sidekick-payments-risk',
        title: 'پایش مغایرت واریزها، کارمزد شاپرک و ریسک برگشت وجه',
        keywords: 'مغایرت بانکی تسویه شاپرک فیش واریزی کارت به کارت',
        summary:
          'دلایل تاخیر تسویه شبا، تراکنش‌های مشکوک کارت‌به‌کارت و نرخ کنسلی سفارش‌های پرداخت در محل را به‌سرعت ریشه‌یابی کنید.',
      },
      {
        id: 'sidekick-checkout-accounts',
        title: 'بهینه‌سازی فرم تسویه برای کاهش ریزش ۶۰٪ خریداران موبایلی',
        keywords: 'فرم تسویه نرخ ریزش سبد خرید شماره موبایل آدرس سریع',
        summary:
          'حذف فیلدهای اضافی مثل ایمیل اجباری یا ثبت‌نام پیش از خرید و تمرکز بر ورود تک‌مرحله‌ای با کد تایید پیامکی (OTP).',
      },
      {
        id: 'agentic-theme-files-sidekick',
        title: 'سند استاندارد هویت برند و لحن محتوای پیج (Brand Kit)',
        keywords: 'هویت برند لحن محتوا رنگ سازمانی قالب استوری اینستاگرام',
        summary:
          'قواعد رنگ، فونت فارسی، لحن پاسخ دایرکت و ساختار استوری‌های فروش را در یک فایل مرجع ثبت کنید تا تمام تیم و ابزارها یکدست عمل کنند.',
      },
    ],
  },
  {
    id: 'online',
    number: '۰۳',
    title: 'لندینگ‌پیج و قیف وب',
    color: '#b2005b',
    articles: [
      {
        id: 'online-store-canvas',
        title: 'طراحی یکپارچه لندینگ بایو و صفحات فرود موبایل‌محور',
        keywords: 'لندینگ پیج بایو اینستاگرام طراحی وب موبایل فرست سرعت لود',
        summary:
          'از آنجا که بیش از ۸۸٪ ترافیک اینستاگرام از موبایل و مرورگر داخلی اپ می‌آید، صفحه فرود، محصول و سبد خرید را با سرعت بارگذاری زیر ۱ ثانیه طراحی کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'canvas-editor',
        notes: [
          {
            index: '[۱]',
            text: 'تست‌های فرضیه‌ای لندینگ پیش از انتشار در شبیه‌ساز SimGym بخش ۰۲ قابل ارزیابی است.',
            targetSectionId: 'sidekick',
          },
        ],
        stats: [
          {
            figure: '+۳۵٪',
            caption: 'افزایش نرخ تبدیل ترافیک استوری هنگام انتقال به لندینگ سبک به جای دایرکت سنتی',
          },
        ],
      },
      {
        id: 'smarter-storefront-agent',
        title: 'دستیار گفتگوی هوشمند کنار صفحه محصول به جای دایرکت',
        keywords: 'چت آنلاین پشتیبانی سایت مشاوره سایز رنگ موجودی',
        summary:
          'پاسخ فوری به تردیدهای رایج خریدار ایرانی (ارسال چند روزه است؟ آیا سایز M موجوده؟ ضمانت تعویض دارد؟) در لحظه تصمیم خرید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shopify-inbox',
        stats: [
          {
            figure: '۱.۶x',
            caption: 'تبدیل ۱.۶ برابری بازدیدکنندگانی که قبل از خرید پاسخ سایز و زمان ارسال را دریافت می‌کنند',
          },
        ],
      },
      {
        id: 'guided-online-store-launch',
        title: 'چک‌لیست راه‌اندازی سایت مکمل برای پیج‌های اینستاگرام',
        keywords: 'ای نماد اینماد درگاه پرداخت دامنه ir سایت فروشگاهی',
        summary:
          'گام‌های ساختاریافته برای دریافت اینماد، اتصال درگاه شاپرک، انتقال کاتالوگ از پست‌های اینستاگرام و ثبت دامنه بدون افت فروش.',
      },
      {
        id: 'sign-in-with-shop-any-storefront',
        title: 'ورود بدون رمز با کد یک‌بارمصرف پیامکی (OTP)',
        keywords: 'ورود پیامکی OTP شماره موبایل بدون ایمیل تجربه کاربری',
        summary:
          'جایگزینی کامل فرم‌های طولانی ثبت‌نام با ورود ۳ثانیه‌ای از طریق شماره موبایل؛ مهم‌ترین عامل جلوگیری از رها شدن سبد در موبایل.',
      },
      {
        id: 'sign-in-with-shop-forms',
        title: 'فرم‌های جذب شماره موبایل برای باشگاه مشتریان و قرعه‌کشی',
        keywords: 'لید جنریشن شماره موبایل کد تخفیف اولین خرید پیامک',
        summary:
          'جذب شماره تماس مخاطبان استوری در ازای کد تخفیف اول خرید یا اطلاع‌رسانی موجود شدن کالا (به‌زودی ناموجود).',
      },
      {
        id: 'customer-fields-first-signin',
        title: 'تکمیل پروفایل سلیقه مشتری پس از اولین خرید موفق',
        keywords: 'سلیقه مشتری سایز متداول تاریخ تولد سگمنت بندی',
        summary:
          'ثبت هوشمند سایز معمول، نوع پوست یا رده سنی مشتری پس از خرید اول برای شخصی‌سازی پیامک‌ها و آفرهای بعدی.',
      },
      {
        id: 'clearer-rollouts-setup',
        title: 'زمان‌بندی و تست A/B کمپین‌های استوری و لینک بایو',
        keywords: 'تست A/B کمپین یلدا بلک فرایدی تقسیم ترافیک استوری',
        summary:
          'دو نسخه مختلف از تیتر، عکس کاور یا آفر ارسال رایگان را هم‌زمان بین ورودی‌های استوری تقسیم کنید و برنده را با داده قطعی انتخاب نمایید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'rollouts-schedule',
      },
      {
        id: 'rollouts-beyond-online-store',
        title: 'هماهنگی هم‌زمان قیمت کمپین در سایت، بایو و ترب',
        keywords: 'همگام سازی قیمت کمپین ترب دیجی‌کالا اینستاگرام سایت',
        summary:
          'انتشار هم‌زمان قیمت‌های حراج روی سایت و فید ترب با پایان یافتن خودکار و بازگشت قیمت‌ها راس ساعت تعیین‌شده.',
      },
      {
        id: 'discounts-in-rollouts',
        title: 'آزمون اثر کد تخفیف درصدی در مقابل مبلغ تومانی ثابت',
        keywords: 'کد تخفیف ۱۵ درصد یا ۲۰۰ هزار تومان تست بازاریابی',
        summary:
          'بررسی رفتار روانی خریدار ایرانی بین تخفیف «۲۰٪» در مقابل «۳۰۰ هزار تومان تخفیف روی سبد بالای ۱.۵ میلیون» برای حداکثر کردن میانگین ارزش سبد.',
      },
      {
        id: 'catalogs-in-rollouts',
        title: 'نمایش کالاهای ویژه بر اساس شهر و فصل خریدار',
        keywords: 'فصل سرما پوشاک شهرهای سردسیر شخصی سازی نمایش',
        summary:
          'اولویت‌بندی نمایش کاپشن و پالتو برای استان‌های سردسیر یا لوازم خنک‌کننده برای استان‌های جنوبی در کمپین‌های منطقه‌ای.',
      },
      {
        id: 'actionable-insights-simgym',
        title: 'کالبدشکافی نقشه گرمایی اسکرول و نقاط ریزش لندینگ',
        keywords: 'هیت مپ نقشه حرارتی کلیک اسکرول نرخ پرش لندینگ',
        summary:
          'شناسایی دقیق اینکه مخاطب اینستاگرام پس از کلیک روی «مشاهده محصول» روی چه بخشی متوقف می‌شود و کجا صفحه را می‌بندد.',
      },
      {
        id: 'predictive-search-intent',
        title: 'جستجوی هوشمند فارسی با تشخیص غلط املایی و پینگلیش',
        keywords: 'جستجوی فارسی پینگلیش نیم فاصله کاف و ی سرچ محصول',
        summary:
          'تشخیص خودکار «کیف دوشی»، «kif» و حروف عربی/فارسی در کادر جستجوی سایت برای افزایش دسترسی به کالاهای مشابه.',
      },
      {
        id: 'rtl-languages-storefronts',
        title: 'استانداردهای کامل تایپوگرافی، اعداد فارسی و راست‌چین (RTL)',
        keywords: 'تایپوگرافی فارسی فونت وزیرمتن ارقام فارسی جداکننده هزارگان',
        summary:
          'خوانایی بی‌نقص قیمت‌های تومانی با جداکننده هزارگان، فونت‌های بهینه موبایل و چیدمان طبیعی راست‌به‌چپ برای حس برند معتبر.',
      },
      {
        id: 'weekly-auto-sync-translate',
        title: 'بومی‌سازی خودکار توضیحات وارداتی و اصطلاحات تخصصی',
        keywords: 'ترجمه تخصصی توضیحات کالا کاتالوگ وارداتی عطر لوازم آرایشی',
        summary:
          'تبدیل دقیق جدول سایز، نت‌های بویایی عطر و ترکیبات مراقبت پوستی از کاتالوگ مرجع برند به فارسی روان و متقاعدکننده.',
      },
      {
        id: 'shopify-b2b-algolia',
        title: 'پنل عمده‌فروشی و همکاری با نمایش قیمت اختصاصی همکار',
        keywords: 'فروش عمده B2B پخش مویرگی همکار قیمت عمده پلکانی',
        summary:
          'نمایش قیمت همکاری و حداقل تعداد سفارش برای مشتریان عمده‌فروش و پیج‌های زیرمجموعه در یک کاتالوگ مجزا.',
      },
      {
        id: 'vendor-column-catalog-csv',
        title: 'دسته‌بندی سودآوری به تفکیک تولیدکننده و تامین‌کننده',
        keywords: 'خروجی اکسل تامین کننده بهای تمام شده کالا حاشیه سود',
        summary:
          'گزارش‌گیری تفکیک‌شده از مرجوعی، حاشیه سود و سرعت گردش موجودی هر تولیدی یا واردکننده در کاتالوگ فروشگاه.',
      },
      {
        id: 'cross-device-cart-sync',
        title: 'حفظ سبد خرید از مرورگر اینستاگرام تا مرورگر کروم یا سافاری',
        keywords: 'مرورگر داخلی اینستاگرام سبد خرید انتقال سشن موبایل',
        summary:
          'حفظ اقلام سبد خرید کاربر هنگام انتقال از مرورگر داخلی اینستاگرام به سافاری/کروم برای پرداخت بدون دردسر در درگاه شاپرک.',
      },
    ],
  },
  {
    id: 'merchandising',
    number: '۰۴',
    title: 'سبد کالا و قیمت‌گذاری',
    color: '#b03400',
    articles: [
      {
        id: 'product-data-mapping-by-channel',
        title: 'نگاشت هوشمند کاتالوگ روی ترب، ایمالز، باسلام و دیجی‌کالا',
        keywords: 'ترب ایمالز باسلام دیجی‌کالا فید محصول نگاشت کاتالوگ',
        summary:
          'یکبار اطلاعات کالا را ثبت کنید و عنوان سئو شده برای ترب، قیمت رقابتی دیجی‌کالا و کپشن داستان‌محور پیج اینستاگرام را هم‌زمان مدیریت کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'channel-mapping',
      },
      {
        id: 'multi-source-product-collections',
        title: 'ساخت پکیج و ست‌های پرفروش (باندل) برای افزایش ارزش سبد',
        keywords: 'باندل ست محصول افزایش AOV پک هدیه روتین پوستی',
        summary:
          'ترکیب کالاهای پربازدید با کالاهای حاشیه سود بالا (مثلاً ست کامل روتین پوستی یا اکسسوری) برای توجیه هزینه ارسال پستی و رشد میانگین سبد.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'multi-source-collections',
      },
      {
        id: 'variants-managed-product-page',
        title: 'مدیریت تنوع رنگ، سایز و کد محصول (SKU) بدون اشتباه دایرکت',
        keywords: 'تنوع رنگ سایز کد کالا انبارداری پیج پوشاک کفش',
        summary:
          'جدول شفاف موجودی هر رنگ و سایز همراه با عکس اختصاصی هر رنگ، تا دیگر کالای تمام‌شده به اشتباه به مشتری استوری نشود.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'variant-redesign',
      },
      {
        id: 'smart-pricing-new-products',
        title: 'قیمت‌گذاری هوشمند بر پایه کف قیمت ترب و کشش بازار',
        keywords: 'قیمت گذاری رقابتی ترب دیجی‌کالا حاشیه سود تورم نرخ ارز',
        summary:
          'تحلیل خودکار بازه قیمتی رقبا برای محصولات جدید و پیشنهاد قیمت هدف با در نظر گرفتن هزینه بسته‌بندی، کارمزد درگاه و بودجه تبلیغات.',
      },
      {
        id: '20-barcodes-per-variant',
        title: 'مدیریت کد کالا و لیبل‌های انبار برای کالاهای چندتامین‌کننده‌ای',
        keywords: 'بارکد کد کالا انبارگردانی تنوع تامین کننده',
        summary:
          'تخصیص چندین کد مرجع و بارکد به یک کالای مشابه از تولیدی‌های مختلف برای دقت ۱۰۰٪ در انبارگردانی و ارسال بسته.',
      },
      {
        id: 'url-delivery-digital-products',
        title: 'لینک خرید و تحویل فایل آموزشی مستقیم از بایو و استوری',
        keywords: 'فروش فایل لایسنس تلگرام محصول آموزشی لینک مستقیم',
        summary:
          'فروش آنی فایل‌های طراحی، کتابچه‌های تخصصی یا اشتراک کانال خصوصی تلگرام بدون نیاز به تایید دستی واریز.',
      },
      {
        id: 'digital-products-setup-one-place',
        title: 'بسته‌بندی محصولات تکمیل‌کننده دیجیتال کنار کالای فیزیکی',
        keywords: 'راهنمای استفاده ویدیو آموزشی محصول فیزیکی ارزش افزوده',
        summary:
          'ارسال خودکار راهنمای نگهداری، ویدیو استایلینگ یا نحوه مصرف پس از خرید کالای فیزیکی برای افزایش رضایت و کاهش مرجوعی.',
      },
      {
        id: 'cart-preview-markets-graph',
        title: 'شبیه‌سازی قیمت نهایی در استان‌ها و کانال‌های مختلف فروش',
        keywords: 'محاسبه سود کانال فروش کسر کارمزد مارکت‌پلیس هزینه ارسال',
        summary:
          'مقایسه سود خالص واقعی یک محصول پس از کسر کمیسیون در کانال‌های فروش مستقیم پیج، سایت، باسلام و دیجی‌کالا.',
      },
      {
        id: 'shopify-collective-connection-insights',
        title: 'تحلیل عملکرد همکاری فروش (دراپ‌شیپینگ داخلی) و همکاران',
        keywords: 'همکاری در فروش تامین کننده پیج همکار کمیسیون فروش',
        summary:
          'پایش دقیق سرعت ارسال و رضایت مشتریان روی کالاهایی که از انبار همکاران یا تولیدی‌های هم‌شبکه به صورت مستقیم ارسال می‌شوند.',
      },
    ],
  },
  {
    id: 'retail',
    number: '۰۵',
    title: 'فروش حضوری و اومنی‌چنل',
    color: '#051daa',
    articles: [
      {
        id: 'expanded-in-store-customer-recognition',
        title: 'شناسایی مشتری پیج اینستاگرام در شعبه حضوری با شماره موبایل',
        keywords: 'POS customer recognition mobile showroom omnichannel club اینستاگرام',
        summary:
          'خریدارانی که قبلاً از دایرکت اینستاگرام یا سایت خرید کرده‌اند، هنگام مراجعه به شوروم تهران یا شعب حضوری با شماره موبایل و کد باشگاه مشتریان شناسایی می‌شوند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'pos-recognition',
        notes: [
          {
            index: '[۱]',
            text: 'پروفایل خریداران هم در دایرکت اینستاگرام و هم در صندوق فروش شوروم یکپارچه رصد می‌شود.',
            targetSectionId: 'online',
          },
          {
            index: '[۲]',
            text: 'فاکتور دیجیتال خرید حضوری برای حفظ ارتباط و خریدهای بعدی به پیامک و لینک اختصاصی مشتری ارسال می‌شود.',
            targetSectionId: 'shop',
          },
        ],
        stats: [
          {
            figure: '>۶۰٪',
            caption: 'ارزش طول عمر مشتریان چندکاناله (اینستاگرام + حضوری) بیش از ۶۰٪ بالاتر از تک‌کاناله است',
          },
        ],
      },
      {
        id: 'faster-shopify-pos-checkout',
        title: 'ثبت فروش ترکیبی نقد، کارت‌خوان و کارت‌به‌کارت در صندوق',
        keywords: 'POS checkout split payment cash card شاپرک کارت‌به‌کارت',
        summary:
          'تفکیک دقیق تسویه‌های ترکیبی (بخشی کارت‌خوان، بخشی انتقال کارت و بخشی اعتبار باشگاه مشتریان) در شوروم‌ها برای بستن تراز مالی پایان روز بدون مغایرت.',
      },
      {
        id: 'pos-search-filters',
        title: 'جستجوی کد مدل و رنگ‌بندی استوری در صندوق فروش',
        keywords: 'POS search filters SKU Instagram story product color',
        summary:
          'فروشنده می‌تواند با کد رفرنس محصول یا رنگ و سایز دیده‌شده در استوری اینستاگرام، موجودی لحظه‌ای شعبه و انبار مرکزی را جستجو کند.',
      },
      {
        id: 'pos-smart-grid-recommendations',
        title: 'چیدمان سریع پرفروش‌ترین آیتم‌های استوری روی تبلت فروش',
        keywords: 'POS smart grid bestselling story tiles showroom',
        summary:
          'آیتم‌هایی که بیشترین دایرکت و ویو را در هفته گذشته داشته‌اند به‌طور خودکار در ردیف نخست صفحه صندوق فروشندگان حضوری قرار می‌گیرند.',
      },
      {
        id: 'local-delivery-shopify-pos',
        title: 'ثبت پیک موتوری شهری مستقیم از پای صندوق شوروم',
        keywords: 'Local delivery POS Tehran Alopeyk SnappBox courier',
        summary:
          'اگر سایز مشتری در شعبه موجود نباشد، فروشنده سفارش را در لحظه با پیک شهری از انبار مرکزی به آدرس مشتری ارسال می‌کند.',
      },
      {
        id: 'abandoned-checkout-items-pos',
        title: 'تکمیل سبدهای نیمه‌کاره دایرکت و سایت در بازدید حضوری',
        keywords: 'Abandoned cart POS staff showroom conversion',
        summary:
          'با وارد کردن شماره موبایل مشتری در شعبه، کالاهایی که از لینک بایو یا دایرکت ذخیره کرده بود برای پرو سریع آماده می‌شوند.',
      },
      {
        id: 'always-visible-mobile-pos-cart',
        title: 'سبد فاکتور همیشه‌فعال برای فروش سیار در نمایشگاه‌ها',
        keywords: 'Mobile POS cart exhibition pop-up store Bazaar',
        summary:
          'در ایونت‌ها، پاپ‌آپ استورها و نمایشگاه‌های مد و صنایع‌دستی ایران، سبد فاکتور روی موبایل پرسنل برای ثبت متوالی سفارش باز می‌ماند.',
      },
      {
        id: 'pos-payment-devices-one-view',
        title: 'پایش یکجای دستگاه‌های کارت‌خوان شاپرک در تمام شعب',
        keywords: 'POS payment devices Shaparak status branches',
        summary:
          'وضعیت اتصال ترمینال‌های کارت‌خوان، سیم‌کارت و مغایرت‌پذیری حساب‌های متصل به هر شعبه از یک پنل مرکزی پایش می‌شود.',
      },
      {
        id: 'pos-connectivity-home-screen',
        title: 'حالت ثبت آفلاین در زمان اختلال اینترنت یا قطعی شبکه',
        keywords: 'Offline POS sync Iran internet disruption resilience',
        summary:
          'در صورت افت سرعت یا قطعی موقت اینترنت، فاکتورهای فروش حضوری در حافظه محلی صف می‌شوند و به محض اتصال با انبار همگام می‌گردند.',
      },
      {
        id: 'scheduled-stock-counts-pos',
        title: 'انبارگردانی زمان‌بندی‌شده شوروم و انبار مرکزی',
        keywords: 'Scheduled stock counts POS inventory showroom',
        summary:
          'پایش انحراف موجودی و کسری کالا در برندهای چندشعبه با شمارش دوره‌ای اسکن‌محور و گزارش دقیق قبل از تایید نهایی.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه گزارش',
        visualKind: 'pos-stock-counts',
      },
      {
        id: 'recent-carts-saved-pos',
        title: 'انتقال پیش‌فاکتور بین کارشناس دایرکت و فروشنده حضوری',
        keywords: 'Recent carts saved showroom DM handoff',
        summary:
          'پیش‌فاکتوری که ادمین دایرکت برای مشتری تنظیم کرده، روی تبلت شوروم باز می‌شود تا خرید حضوری بدون دوباره گرفتن اطلاعات تکمیل شود.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'pos-recent-carts',
      },
      {
        id: 'all-printed-receipts-one-template',
        title: 'قالب یکپارچه فاکتور چاپی با شناسه مالیاتی و QR پیگیری',
        keywords: 'Printed receipts Iran invoice QR Instagram follow',
        summary:
          'چاپ فاکتور استاندارد برند با کد رهگیری سفارش، قوانین تعویض کالا و کیوآرکد عضویت در کانال تلگرام و اینستاگرام فروشگاه.',
      },
      {
        id: 'multiple-barcodes-shopify-pos',
        title: 'پشتیبانی چند بارکد تامین‌کننده و لیبل اختصاصی برند',
        keywords: 'Multiple barcodes Tehran Bazaar supplier GTIN',
        summary:
          'اتصال کد کارخانه و تامین‌کنندگان بازار بزرگ یا تولیدی‌ها به کد اختصاصی کالا در برند برای جستجو و فروش سریع‌تر.',
      },
      {
        id: 'automatic-pos-staff-attribution',
        title: 'محاسبه دقیق پورسانت کارشناسان فروش شوروم و ادمین‌ها',
        keywords: 'POS staff attribution commission sales team',
        summary:
          'ثبت هر فاکتور به نام مشاور فروش یا ادمین پاسخ‌گوی دایرکت برای تحلیل نرخ تبدیل فردی و پرداخت عادلانه پورسانت.',
      },
      {
        id: 'unified-pos-admin-staff',
        title: 'سطوح دسترسی تفکیک‌شده برای صندوقدار، انباردار و ادمین پیج',
        keywords: 'Unified staff roles permissions showroom DM admin',
        summary:
          'محدودکردن دسترسی ویرایش قیمت، تخفیف دستی یا مشاهده حاشیه سود برای هر نقش اجرایی در فروشگاه‌های در حال رشد.',
      },
      {
        id: 'pos-activity-log-staff-names',
        title: 'گزارش حسابرسی تخفیف‌های دستی، مرجوعی و لغو فاکتور',
        keywords: 'POS activity log refunds manual discounts audit',
        summary:
          'ثبت لحظه‌ای نام کاربر و زمان دقیق هنگام ثبت تخفیف خارج از کمپین، عودت وجه یا اصلاح موجودی انبار.',
      },
      {
        id: 'bulk-staff-account-csv',
        title: 'مدیریت شیفت و دسترسی تیم فروش فصلی ویژه کمپین عید و یلدا',
        keywords: 'Bulk staff seasonal Nowruz Yalda hiring CSV',
        summary:
          'تعریف و غیرفعال‌سازی سریع دسترسی فروشندگان و ادمین‌های موقت در اوج فروش شب عید و بلک‌فرایدی ایران.',
      },
      {
        id: '5-new-local-payment-pos',
        title: 'پشتیبانی اسکن پرداخت کیف‌پول و اعتبار اقساطی حضوری',
        keywords: 'SnappPay Tara DigiPay QR POS Iran BNPL',
        summary:
          'پذیرش پرداخت اقساطی اسنپ‌پی، دیجی‌پی و تارا با بارکد در خریدهای حضوری جهت افزایش ۴۰ درصدی میانگین ارزش سبد.',
      },
      {
        id: 'cartes-bancaires-pos-france',
        title: 'تطبیق خودکار تسویه روزانه دستگاه کارت‌خوان شاپرک',
        keywords: 'Shaparak POS settlement reconciliation bank Iran',
        summary:
          'هم‌ترازی خودکار مبالغ واریزی شاپرک در بامداد روز بعد با مجموع فاکتورهای کارت‌خوان ثبت‌شده در سیستم.',
      },
      {
        id: 'ai-agents-discover-retail-locations',
        title: 'معرفی هوشمند نزدیک‌ترین شعبه فیزیکی و ساعت کاری در پاسخ‌ها',
        keywords: 'AI agents store finder Tehran Isfahan Mashhad retail',
        summary:
          'دستیارهای پاسخ‌گویی پس از تشخیص شهر خریدار، آدرس دقیق شوروم، لوکیشن نشان/بلد و موجودی لحظه‌ای همان شعبه را اعلام می‌کنند.',
      },
    ],
  },
  {
    id: 'payments',
    number: '۰۶',
    title: 'درگاه پرداخت و امنیت تراکنش',
    color: '#00632e',
    articles: [
      {
        id: 'stopping-fraud-shopify-protect',
        title: 'پالایش فیش‌های جعلی کارت‌به‌کارت و سفارش‌های مشکوک',
        keywords: 'فیش جعلی کارت‌به‌کارت تقلب شاپرک پرداخت زرین‌پال fraud',
        summary:
          'تشخیص خودکار اسکرین‌شات‌های دست‌کاری‌شده رسید بانکی در دایرکت اینستاگرام، استعلام تطبیق شماره پیگیری و کاهش مرجوعی سفارش‌های پرخطر COD.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'shopify-protect-shield',
        notes: [
          {
            index: '[۱]',
            text: 'پیش از صدور برچسب تیپاکس و پست، کد رهگیری شاپرک یا OTP شماره موبایل با سابقه خرید تطبیق داده می‌شود.',
            targetSectionId: 'fulfillment',
          },
        ],
        stats: [
          {
            figure: '۶۰٪',
            caption: '۶۰٪ کاهش خسارت ناشی از فیش‌های جعلی و سفارش‌های لغوشده پرداخت در محل در بین پیج‌های پرحجم',
          },
        ],
      },
      {
        id: 'block-high-risk-orders',
        title: 'شناسایی و تعلیق سفارش‌های با الگوی آزار و کنسلی پرتکرار',
        keywords: 'Block high-risk COD orders serial returners Iran',
        summary:
          'مسدودسازی خودکار شماره‌ها و آدرس‌هایی که سابقه بالای برگشت مرسوله پرداخت در محل (COD) یا فیش نامعتبر داشته‌اند.',
      },
      {
        id: 'clearer-risk-signals-order',
        title: 'نمایش سیگنال‌های شفاف اعتبارسنجی پیش از ارسال مرسوله',
        keywords: 'Risk signals orders OTP verified bank receipt',
        summary:
          'نمایش وضعیت تطبیق کد ملی/شماره موبایل، سابقه تحویل موفق قبلی و مغایرت احتمالی نام واریزکننده با تحویل‌گیرنده.',
      },
      {
        id: 'risk-outcomes-analytics',
        title: 'گزارش نرخ خسارت، مرجوعی و تراکنش‌های محافظت‌شده',
        keywords: 'Risk outcomes analytics fraud prevention savings',
        summary:
          'برآورد ریالی و تومانی مبالغی که با پیشگیری از فیش جعلی و ارسال اشتباه، مستقیماً به سود خالص برند بازگشته‌اند.',
      },
      {
        id: 'chargeback-coverage-beyond-shop-pay',
        title: 'پوشش تطبیق پرداخت بیرون از درگاه مستقیم (کارت‌به‌کارت)',
        keywords: 'Card-to-card verification receipt OCR protection',
        summary:
          'خواندن خودکار شماره ارجاع، مبلغ و ساعت واریز از تصویر رسید ارسالی خریدار در دایرکت و تطبیق با پیامک یا وب‌هوک حساب.',
      },
      {
        id: 'proof-buyer-made-purchase',
        title: 'آرشیو مستندات تاییدیه OTP و تاریخچه چت سفارش',
        keywords: 'OTP purchase proof dispute documentation Iran',
        summary:
          'نگهداری زمان دقیق تایید کد پیامکی، آی‌پی و تاریخچه چت توافق خرید برای ارجاع در اختلافات و پیگیری‌های حقوقی.',
      },
      {
        id: 'automatic-proof-of-delivery',
        title: 'ضمیمه خودکار کد رهگیری پست و رسید تحویل امضاشده',
        keywords: 'Proof of delivery Post Tipax delivery evidence',
        summary:
          'اتصال مستقیم تاییدیه تحویل تیپاکس و اداره پست به پرونده هر تراکنش برای شفاف‌سازی وضعیت مرسوله با خریدار.',
      },
      {
        id: 'dispute-responses-written-for-bank',
        title: 'پاسخ‌گویی مستند به ابهامات پرداخت ناموفق و بازگشت وجه شاپرک',
        keywords: 'Failed payment auto-refund Shaparak support script',
        summary:
          'ارسال خودکار توضیح زمان بازگشت خودکار وجه کسرشده طی ۲۴ تا ۷۲ ساعت بانکی برای کاهش استرس و پیام‌های تکراری دایرکت.',
      },
      {
        id: 'build-your-own-fraud-rules',
        title: 'تعریف قوانین سفارشی ریسک (مثل دریافت بیعانه برای بالای ۵ میلیون تومان)',
        keywords: 'Custom fraud rules deposit high value COD',
        summary:
          'اجبار خودکار به پرداخت درگاهی یا دریافت ۲۰٪ بیعانه برای سفارش‌های پرحجم شهرستان یا خریداران بار اول.',
      },
      {
        id: 'shopify-tax-managed-for-you',
        title: 'مدیریت خودکار مالیات ارزش‌افزوده و تطبیق سامانه مودیان',
        keywords: 'VAT Iran Moadian tax calculation invoice',
        summary:
          'محاسبه شفاف ۱۰٪ مالیات بر ارزش‌افزوده در سبد خرید و آماده‌سازی خروجی صورت‌حساب‌های منطبق با قوانین مودیان.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shopify-tax-managed',
      },
      {
        id: 'all-in-prices-flat-rate-shipping',
        title: 'مقایسه قیمت تمام‌شده شامل بسته‌بندی، کارمزد درگاه و نرخ پست',
        keywords: 'Unit economics margin BNPL fees shipping Iran',
        summary:
          'تحلیل دقیق حاشیه سود هر فروش با کسر کارمزد درگاه بانکی، کارمزد ۵ تا ۷ درصدی اعتبار اقساطی و هزینه واقعی بسته‌بندی.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'managed-markets-flow',
        stats: [
          {
            figure: '+۵۰٪',
            caption: 'میانگین ارزش سبد خرید با فعال‌سازی پرداخت قسطی ۴ قسطه در برندهای مد و دیجیتال +۵۰٪ رشد داشته است',
          },
        ],
      },
      {
        id: 'us-tax-fulfillment-origin',
        title: 'تفکیک هزینه ارسال درون‌استانی و بین‌استانی در محاسبه سود',
        keywords: 'Origin shipping margin Tehran provinces tax',
        summary:
          'محاسبه اختلاف کرایه ارسال از انبار مبدا تهران به ۳۱ استان ایران هنگام تعیین آستانه ارسال رایگان.',
      },
      {
        id: 'smart-routing-us-payments',
        title: 'سوئیچینگ هوشمند بین چند درگاه پرداخت برای حذف قطعی بانکی',
        keywords: 'Smart PSP routing Zarinpal IdPay Saman Mellat uptime',
        summary:
          'در صورت اختلال یک PSP در ساعات اوج کمپین، تراکنش به‌طور خودکار به درگاه پشتیبان با بالاترین نرخ موفقیت هدایت می‌شود.',
      },
      {
        id: 'payment-providers-by-market',
        title: 'نمایش روش پرداخت به تفکیک دسته کالایی و مبلغ سفارش',
        keywords: 'Payment provider rules BNPL high-ticket jewelry electronics',
        summary:
          'نمایش اقساط اسنپ‌پی/تارا برای سبدهای بالای ۱ میلیون تومان و پرداخت کارت‌به‌کارت برای سفارش‌های اختصاصی.',
      },
      {
        id: 'faster-high-value-goods-reviews',
        title: 'احراز هویت سریع در فروش کالاهای لوکس، طلا و دیجیتال',
        keywords: 'High-value verification Shahkar identity luxury Iran',
        summary:
          'تطبیق کدملی با شماره موبایل (شاهکار) برای خریدهای با ارزش بالا جهت حفظ امنیت فروشنده و جلوگیری از پول‌شویی.',
      },
      {
        id: 'shopify-payments-activity-report',
        title: 'گزارش تجمیعی کارمزد درگاه‌های بانکی، اسنپ‌پی و بازپرداخت‌ها',
        keywords: 'Payment activity report fees settlements BNPL',
        summary:
          'مشاهده خالص دریافتی بانکی، کارمزد اقساط، استرداد وجه و زمان تسویه دقیق هر سرویس پرداخت در یک گزارش.',
      },
      {
        id: 'more-payout-currencies',
        title: 'مدیریت فروش ارزی به مشتریان ایرانی خارج از کشور',
        keywords: 'Diaspora buyers remittance Tehran gift delivery',
        summary:
          'تحلیل بازار سفارش‌های هدیه و ارسال کالا برای خانواده‌ها در ایران با امکان تسویه هم‌تراز و پیگیری بین‌المللی.',
      },
      {
        id: 'shopify-payments-alongside-provider',
        title: 'اجرای هم‌زمان درگاه مستقیم (اینماد) و درگاه واسط بدون تداخل',
        keywords: 'Direct PSP Enamad alongside Zarinpal gateway',
        summary:
          'بهره‌برداری هم‌زمان از درگاه مستقیم بانکی و پرداخت‌یارها برای پوشش کامل کاربران اینستاگرامی و خریداران سازمانی.',
      },
      {
        id: 'more-local-payment-methods',
        title: 'پوشش کامل پرداخت‌های محبوب ایرانی: شاپرک، اقساط، اعتبار و کیف‌پول',
        keywords: 'شاپرک زرین‌پال اسنپ‌پی تارا دیجی‌پی کارت‌به‌کارت BNPL Iran',
        summary:
          'مقایسه سهم بازار روش‌های پرداخت در تجارت اجتماعی ایران: شاپرک با اینماد، ۴ قسطه بدون سود، کارت‌به‌کارت سریع و COD.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه گزارش',
        visualKind: 'local-payment-methods',
      },
      {
        id: 'payouts-made-more-scannable',
        title: 'تقویم شفاف واریزی‌ها و چرخه تسویه اسنپ‌پی، دیجی‌کالا و تارا',
        keywords: 'Payout schedule SnappPay DigiPay cashflow Iran',
        summary:
          'پیش‌بینی دقیق جریان نقدینگی فروشگاه با زمان‌بندی روزهای تسویه هر پلتفرم، واریزهای در صف و مبلغ قابل برداشت.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'payouts-scannable',
      },
      {
        id: 'hsa-fsa-payments-shop-pay',
        title: 'پذیرش اعتبارهای رفاهی سازمانی و بن‌کارت‌های شرکتی در خرید آنلاین',
        keywords: 'Corporate welfare credit gift cards B2C Iran',
        summary:
          'افزایش فروش فصلی از طریق اتصال به کیف‌پول‌های رفاهی پرسنل سازمان‌ها و کارت‌های هدیه شرکتی.',
      },
      {
        id: 'shop-pay-installments-australia',
        title: 'رشد خرید قسطی BNPL در رده‌های پوشاک، زیبایی و لوازم خانه',
        keywords: 'BNPL growth beauty fashion homeware Iran credit',
        summary:
          'تحلیل رفتاری نشان می‌دهد ۷۲٪ کاربران اقساطی هنگام وجود گزینه ۴ قسطه، آیتم دوم یا پک کامل‌تر را انتخاب می‌کنند.',
      },
      {
        id: 'multi-entity-shop-pay-off-shopify',
        title: 'مدیریت چند برند زیرمجموعه زیر یک پنل تسویه متمرکز',
        keywords: 'Multi-brand Instagram stores centralized settlement',
        summary:
          'کسب‌وکارهایی که ۳ تا ۵ پیج اینستاگرامی تخصصی دارند می‌توانند گزارش مالی تمام حساب‌ها را تجمیع کنند.',
      },
      {
        id: 'multi-entity-shop-pay-installments',
        title: 'اشتراک‌گذاری اعتبار خرید و کد تخفیف بین پیج‌های هم‌گروه',
        keywords: 'Cross-brand loyalty credits Iran e-commerce',
        summary:
          'مشتری پیج کیف و کفش می‌تواند با همان اعتبار یا شماره موبایل در پیج مکمل لباس و اکسسوری به‌صورت اقساطی خرید کند.',
      },
      {
        id: 'custom-fields-checkout-accounts',
        title: 'فیلدهای هوشمند تسویه بدون اصطکاک برای خریدار اینستاگرامی',
        keywords: 'Custom checkout fields Instagram ID Tehran district gift note',
        summary:
          'جمع‌آوری دقیق کد پستی، منطقه پستی، آیدی اینستاگرام برای پیگیری آسان و پیام کادو بدون فرم‌های خسته‌کننده.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'checkout-custom-fields',
      },
      {
        id: 'simpler-layout-payment-methods',
        title: 'طراحی کاشی‌محور انتخاب درگاه برای کاهش خطای کاربر موبایل',
        keywords: 'Payment tiles mobile UX conversion BNPL Shaparak',
        summary:
          'نمایش شفاف مبلغ هر قسط و مزایای پرداخت آنلاین در کاشی‌های واضح باعث کاهش ۲۵ درصدی رهاشدن صفحه انتخاب پرداخت می‌شود.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'payment-methods-tiles',
      },
      {
        id: 'celebration-thank-you-page',
        title: 'صفحه تشکر اعتمادساز با کد رهگیری و دعوت به کانال پیگیری مرسولات',
        keywords: 'Order confirmation page trust Telegram channel tracking',
        summary:
          'پس از پرداخت موفق، مشتری کد رهگیری لحظه‌ای، برآورد روز تحویل تیپاکس و دکمه ورود به کانال رضایت مشتریان را می‌بیند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'thank-you-celebration',
      },
      {
        id: 'legally-required-fees-checkout',
        title: 'شفاف‌سازی هزینه بسته‌بندی ایمن و بیمه مرسولات شکستنی',
        keywords: 'Packaging insurance fee transparent checkout Iran',
        summary:
          'در فروش سرامیک، عطر و لوازم آرایشی، نمایش دقیق بیمه سلامت فیزیکی مرسوله اعتماد مشتری شهرستان را جلب می‌کند.',
      },
      {
        id: 'apple-pay-any-browser',
        title: 'پرداخت با رمز یک‌بارمصرف خودخوان و تایید خودکار پیامک بانک',
        keywords: 'Auto-read OTP payment UX mobile browser Iran',
        summary:
          'کاهش زمان تایید پرداخت در مرورگرهای موبایل و اینستاگرام با سازوکار خواندن خودکار رمز پویا و بازگشت سریع به فروشگاه.',
      },
      {
        id: 'stacked-checkout-fields',
        title: 'فرم آدرس تک‌ستونه بهینه‌شده برای وب‌ویو اپلیکیشن اینستاگرام',
        keywords: 'Stacked form mobile Instagram in-app browser UX',
        summary:
          'طراحی فشرده فیلدها ویژه صفحه نمایش کوچک موبایل درون مرورگر اینستاگرام تا کاربر بدون زوم و سردرگمی آدرس را وارد کند.',
      },
    ],
  },
  {
    id: 'operations',
    number: '۰۷',
    title: 'تحلیل عملیات و نقشه بازار',
    color: '#b2005b',
    articles: [
      {
        id: 'your-admin-complete-refresh',
        title: 'میز کار تحلیلی یکپارچه برای رصد فروش اینستاگرام و سایت',
        keywords: 'Operations dashboard Iran e-commerce DM CRM analytics',
        summary:
          'کنترل یکجای سفارش‌های ثبت‌شده در لینک بایو، فیش‌های کارت‌به‌کارت، تماس‌های پیگیری و حاشیه سود خالص بدون نیاز به اکسل‌های پراکنده.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'admin-refresh',
      },
      {
        id: 'one-searchable-audit-log',
        title: 'تاریخچه کامل تغییرات قیمت، موجودی و پاسخ‌های تیم ادمین',
        keywords: 'Audit log admin staff tracking Instagram',
        summary:
          'ثبت ردپای کامل تغییر قیمت در کمپین‌ها، ویرایش آدرس ارسال مشتری یا لغو سفارش با نام دقیق کارشناس مسئول.',
      },
      {
        id: 'passkey-setup-beyond-login',
        title: 'امنیت چندعاملی حساب پیج و پنل سفارش‌ها در برابر دسترسی غیرمجاز',
        keywords: 'Passkey 2FA team access security Instagram business',
        summary:
          'مدیریت دسترسی ایمن ادمین‌های دایرکت و آژانس‌های تبلیغاتی به آمار فروش بدون اشتراک‌گذاری رمزهای اصلی.',
      },
      {
        id: 'admin-sidekick-one-search',
        title: 'جستجوی فوری مشتریان، کدهای رهگیری و شاخص‌های عملکرد بازار',
        keywords: 'Universal admin search order tracking customer phone',
        summary:
          'یافتن فوری سابقه یک مشتری با شماره موبایل، آیدی اینستاگرام یا کد پیگیری مرسوله در کمتر از یک ثانیه.',
      },
      {
        id: 'file-directories-admin',
        title: 'آرشیو منظم فایل‌های کمپین، عکس‌های استودیویی و رسیدهای واریز',
        keywords: 'Asset directories creative library reels archive',
        summary:
          'دسته‌بندی مدیاهای ریلز، بنرهای استوری و مستندات تامین‌کنندگان برای استفاده سریع در زمان برگزاری کمپین‌های فصلی.',
      },
      {
        id: 'automated-policies',
        title: 'استانداردسازی شفاف قوانین تعویض سایز، مرجوعی و گارانتی',
        keywords: 'Return policy trust Instagram Iran e-commerce Enamad',
        summary:
          'انتشار استاندارد قوانین مرجوعی مطابق ضوابط اتحادیه کسب‌وکارهای مجازی و اینماد جهت رفع تردید خریداران بار اول.',
      },
      {
        id: 'quick-edit-metafields',
        title: 'ویرایش سریع جدول سایزبندی، جنس پارچه و تاریخ انقضا',
        keywords: 'Quick edit product specs apparel cosmetics Iran',
        summary:
          'اصلاح فوری مشخصات فنی محصولات پرچم‌دار هنگام رصد سوالات پرتکرار کاربران در کامنت‌ها و دایرکت.',
      },
      {
        id: 'shopify-credit-quickbooks',
        title: 'خروجی استاندارد حسابداری متصل به نرم‌افزارهای هلو، سپیدار و محک',
        keywords: 'Accounting export Sepidar Holoo Mahak Iran finance',
        summary:
          'ارسال خودکار اسناد فروش روزانه، کارمزد درگاه، هزینه پیک و مرجوعی به فرمت نرم‌افزارهای حسابداری مالی ایران.',
      },
      {
        id: 'international-transfers-shopify-balance',
        title: 'ردیابی پرداخت به تولیدی‌ها، تامین‌کنندگان و تسویه حساب کارگاهی',
        keywords: 'Supplier payouts Tehran workshops cashflow',
        summary:
          'مدیریت سررسید چک‌ها و واریزی به تولیدی‌های همکار و کارگاه‌های تامین کالا همراه با تحلیل سود هر پارت.',
      },
      {
        id: 'geospatial-clustering-maps',
        title: 'نقشه جغرافیایی تقاضا و سهم فروش در ۳۱ استان ایران',
        keywords: 'نقشه فروش تهران مشهد اصفهان شیراز تبریز اهواز geospatial analytics',
        summary:
          'تحلیل تراکم خریداران آنلاین و اینستاگرامی در کلان‌شهرها و مراکز استان‌ها با فیلتر دسته‌بندی پوشاک، زیبایی و لوازم خانگی.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'تحلیل استانی',
        visualKind: 'geospatial-map',
      },
      {
        id: 'data-from-apps-analytics',
        title: 'تلفیق آمار تعامل استوری و دایرکت با داده‌های واقعی خرید نهایی',
        keywords: 'Instagram story analytics conversion correlation',
        summary:
          'اندازه‌گیری اینکه کدام فرمت محتوا (آنباکسینگ، تست پارچه، مقایسه قیمت) بیشترین نرخ تبدیل واقعی به خرید داشته است.',
      },
      {
        id: 'metafields-metaobjects-analytics',
        title: 'تحلیل فروش به تفکیک کالکشن، رنگ، سایز و تامین‌کننده',
        keywords: 'Analytics breakdown color size margin supplier',
        summary:
          'شناسایی دقیق اینکه چه رنگ یا سایزی در تهران و چه مدلی در شهرستان‌ها سریع‌تر تمام می‌شود و حاشیه سود بالاتری دارد.',
      },
      {
        id: 'custom-annotations-analytics',
        title: 'ثبت رویدادهای کمپین اینفلوئنسر و نوسانات ارز روی نمودار فروش',
        keywords: 'Annotations influencer campaign FX impact analytics',
        summary:
          'علامت‌گذاری زمان استوری اسپانسری، شروع حراج یلدا یا تغییر تعرفه پست روی تایم‌لاین فروش برای ارزیابی دقیق علت رشد یا افت.',
      },
      {
        id: 'more-accurate-session-analytics',
        title: 'پالایش ترافیک واقعی خریدار از بازدیدهای ربات و کلیک‌های تصادفی',
        keywords: 'Session quality traffic filter ad bots Instagram',
        summary:
          'جداسازی بازدیدکنندگان هدفمند و دارای نیت خرید از ربات‌های خزشگر تبلیغاتی برای سنجش درست نرخ تبدیل لینک بایو.',
      },
      {
        id: 'purchase-order-reports-analytics',
        title: 'تحلیل چرخه تامین کالا و نرخ خواب سرمایه در انبار',
        keywords: 'Inventory turnover slow moving dead stock Iran',
        summary:
          'شناسایی کالاهای راکد پیش از پایان فصل برای طراحی باندل تخفیفی و آزادسازی نقدینگی در شرایط تورمی.',
      },
      {
        id: 'product-update-trigger-flow',
        title: 'اطلاع‌رسانی خودکار شارژ مجدد (Restock) به لیست انتظار دایرکت',
        keywords: 'Restock notification automation waitlist DM SMS',
        summary:
          'ارسال پیام خودکار به تمام مشتریانی که در دایرکت منتظر شارژ مجدد سایز یا رنگ خاصی بوده‌اند بلافاصله پس از ورود کالا.',
      },
      {
        id: 'granular-flow-permissions',
        title: 'تفکیک وظایف خودکارسازی پیامک، ارسال و موجودی برای اعضای تیم',
        keywords: 'Workflow permissions automation staff roles',
        summary:
          'جلوگیری از تغییر تصادفی سناریوهای ارسال پیامک یا قوانین تخفیف توسط کاربران غیرمتخصص در تیم عملیات.',
      },
      {
        id: 'admin-api-shopify-flow',
        title: 'اتصال سناریوهای هوشمند فروش به روبات‌های مدیریت تلگرام و بله',
        keywords: 'Automation Telegram Bale order alert API',
        summary:
          'ارسال هشدارهای کلیدی مثل ثبت سفارش بالای ۱۰ میلیون یا کاهش موجودی کالای وایرال به گروه مدیریتی تلگرام و بله.',
      },
      {
        id: 'workflow-version-rollback',
        title: 'بازیابی و مقایسه سناریوهای قبلی کمپین با یک کلیک',
        keywords: 'Workflow version history rollback automation',
        summary:
          'بازگردانی سریع سناریوهای آزمایشی پاسخ خودکار یا قیمت‌گذاری پویا به نسخه مطمئن قبلی در صورت نیاز.',
      },
      {
        id: 'shopify-supports-13-languages',
        title: 'بومی‌سازی کامل تقویم شمسی، اعداد فارسی و واحد تومانی/ریالی',
        keywords: 'Persian calendar Shamsi Toman Rial RTL analytics',
        summary:
          'نمایش تمام گزارش‌ها بر اساس ماه‌های شمسی، فصل‌های خرید ایران (نوروز، مهر، یلدا) و شفاف‌سازی نمایش تومان و ریال.',
      },
      {
        id: 'app-health-status-settings',
        title: 'پایش پایداری اتصال‌ها به ترب، درگاه پرداخت، پیامک و اینستاگرام',
        keywords: 'Integration health Torob SMS PSP webhook monitor',
        summary:
          'نمایش وضعیت لحظه‌ای وب‌هوک‌های پیامک تایید، سینک قیمت موتورهای جستجوی کالا و API اتصال اینستاگرام.',
      },
      {
        id: 'your-store-status-shopify',
        title: 'شاخص سلامت جامع برند و چک‌لیست انطباق و اعتماد خریداران',
        keywords: 'Store health Enamad Trust compliance Iran checklist',
        summary:
          'امتیازدهی سلامت کسب‌وکار بر پایه زمان ارسال، نرخ پاسخ‌گویی دایرکت، وضعیت اینماد، نرخ مرجوعی و رضایت تحویل.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'بررسی شاخص',
        visualKind: 'seller-health',
      },
      {
        id: 'native-shopify-mobile-app',
        title: 'اپلیکیشن مدیریت لحظه‌ای سفارش‌ها و رصد فروش روی موبایل مالک برند',
        keywords: 'Mobile dashboard iOS Android brand owner analytics',
        summary:
          'مشاهده زنده تعداد سفارش‌های هر استوری، سود تقریبی روز، موجودی بحرانی و تایید فیش‌های واریزی از روی گوشی موبایل.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده نما',
        visualKind: 'mobile-app',
      },
    ],
  },
  {
    id: 'shop',
    number: '۰۸',
    title: 'اکوسیستم اینستاگرام و مارکت‌پلیس',
    color: '#7000a9',
    articles: [
      {
        id: 'universal-checkout-on-shop',
        title: 'سبد خرید تجمیعی و پرداخت یک‌کلیک برای برندهای اینستاگرامی',
        keywords: 'Universal checkout چند برند شاپرک سبد تجمیعی اینستاگرام',
        summary:
          'خریدار می‌تواند کالاهای چند بوتیک یا برند مستقل اینستاگرامی را در یک سبد واحد تجمیع کرده و با تسویه یکپارچه شاپرک سفارش دهد.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'universal-checkout',
        stats: [
          {
            figure: 'رشد +۲.۴x',
            caption: 'میانگین نرخ تکمیل سبد خرید در خریداران چندفروشگاهی با تسویه تک‌مرحله‌ای شاپرک و اقساط',
          },
        ],
      },
      {
        id: 'immersive-shopping-new-shop-com',
        title: 'ویترین کشف دسته‌چین‌شده برندهای اصیل ایرانی (Curated Discovery)',
        keywords: 'Curated discovery local brands apparel ceramic lifestyle',
        summary:
          'معرفی کالکشن‌های دست‌چین‌شده برندهای خلاق ایرانی در حوزه‌های پوشاک، سرامیک، زیبایی و دکوراسیون بر پایه اعتماد و کیفیت.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مشاهده ساختار',
        visualKind: 'shop-com-immersive',
      },
      {
        id: 'interest-based-discovery-shop',
        title: 'پیشنهاد کالا بر اساس سبک خرید و رده قیمتی مشتری',
        keywords: 'Interest discovery personalization price sensitivity Iran',
        summary:
          'تحلیل خوشه‌های علاقه‌مندی خریداران ایرانی و اتصال کالاهای مکمل هم‌سلیقه برای افزایش فروش بدون هزینه تبلیغ جدید.',
      },
      {
        id: 'shop-search-filters-sorting',
        title: 'مقایسه جستجوی کالا در ترب، دیجی‌کالا، باسلام و لینک بایو',
        keywords: 'Torob Digikala Basalam marketplace comparison search filters',
        summary:
          'تحلیل رفتار فیلترکردن کاربران ایرانی: حساسیت بالای فیلتر «ارسال رایگان»، «تحویل سریع تهران» و «تضمین اصالت».',
      },
      {
        id: 'personalized-shop-search',
        title: 'شخصی‌سازی نتایج بر پایه سابقه جستجو و خریدهای تکرارشونده',
        keywords: 'Personalized repeat purchase cosmetics supplements',
        summary:
          'پیشنهاد هوشمند شارژ مجدد اقلام مصرفی (آرایشی، قهوه، مکمل) بر مبنای دوره مصرف ۴۵ تا ۶۰ روزه خریداران.',
      },
      {
        id: 'ask-shop-expands-worldwide',
        title: 'مشاور خرید هوشمند فارسی‌زبان در سطح کل بازار برندها',
        keywords: 'Persian AI shopping assistant marketplace discovery',
        summary:
          'کمک به خریدار برای پیدا کردن دقیق‌ترین کالا از بین هزاران پیج تاییدشده بر اساس بودجه تومانی، سایز و شهر مقصد.',
      },
      {
        id: 'instagram-sync-posts-shop',
        title: 'تبدیل خودکار ریلزها، پست‌ها و استوری‌های اینستاگرام به کاتالوگ خرید',
        keywords: 'Instagram Reels sync product tags direct purchase',
        summary:
          'هر ریلز یا پست جدید اینستاگرام به‌طور خودکار با شناسه کالا و لینک خرید فوری بدون نیاز به تایپ قیمت در دایرکت همگام می‌شود.',
      },
      {
        id: 'more-discount-codes-shop',
        title: 'نمایش کدهای تخفیف اختصاصی اینفلوئنسرها و باشگاه مشتریان در سبد',
        keywords: 'Influencer coupon codes retention loyalty credits',
        summary:
          'جایگزینی کدهای تخفیف گم‌شده در دایرکت با نمایش خودکار کوپن معتبر مشتری و بن خرید وفاداری در مرحله پرداخت.',
      },
      {
        id: 'online-branding-syncs-shop',
        title: 'حفظ هویت بصری، فونت و رنگ برند روی تمام کانال‌های فروش بیرونی',
        keywords: 'Brand identity consistency bio link marketplace',
        summary:
          'انتقال خودکار لوگو، پالت رنگی و لحن برند از سایت اصلی به صفحه فروشگاه در پلتفرم‌های کشف محصول و لینک بایو.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'shop-brand-sync',
      },
      {
        id: 'carts-shop-sync-online-store',
        title: 'همگام‌سازی لحظه‌ای سبد بین لینک بایو اینستاگرام و وب‌سایت',
        keywords: 'Cross-channel cart sync Instagram web continuity',
        summary:
          'مشتری می‌تواند شب در مرورگر اینستاگرام کالا را به سبد بیفزاید و صبح با لپ‌تاپ یا مرورگر کروم همان سبد را بدون جستجوی مجدد پرداخت کند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shop-cart-sync',
      },
    ],
  },
  {
    id: 'marketing',
    number: '۰۹',
    title: 'بازاریابی، اینفلوئنسر و رشد',
    color: '#b03400',
    articles: [
      {
        id: 'more-of-your-marketing-automated',
        title: 'مدیریت یکپارچه کمپین‌های اینفلوئنسر، تلگرام و جستجوی گوگل',
        keywords: 'Campaign Autopilot influencer Telegram Rubika SEO ads اینستاگرام',
        summary:
          'اجرای هماهنگ و اندازه‌گیری نرخ بازگشت کمپین‌های استوری اینفلوئنسرها، رپورتاژ کانال‌های تلگرام، روبیکا/ایتا و سئوی محلی فارسی در یک داشبورد.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'campaign-autopilot',
      },
      {
        id: 'unified-marketing-reports',
        title: 'گزارش دقیق انتساب فروش بین ریلز وایرال، اینفلوئنسر و سرچ',
        keywords: 'Unified marketing attribution UTM reels influencer',
        summary:
          'شناسایی واقعی اینکه فروش نهایی ناشی از استوری اسپانسری دیروز بوده، کلیک لینک بایو یا جستجوی نام برند در گوگل و ترب.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'marketing-reports',
      },
      {
        id: 'over-35-new-markets-shop-campaigns',
        title: 'مقایسه بازگشت سرمایه (ROAS) کمپین‌ها به تفکیک شهر و رده سنی',
        keywords: 'ROAS CAC Iran regions performance marketing 18M+',
        summary:
          'تحلیل عملکرد تبلیغات پرفورمنس در بازارهایی چون تهران، خراسان، اصفهان و فارس و پرداخت بودجه بر پایه جذب خریدار واقعی.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shop-campaigns-markets',
        stats: [
          {
            figure: '+۱۸M',
            caption: 'بیش از ۱۸ میلیون تعامل تبلیغاتی و ارجاع اینفلوئنسر در بانک بنچمارک بازار اجتماعی تحلیل شده است',
          },
        ],
      },
      {
        id: 'whatsapp-marketing-consent-checkout',
        title: 'اخذ رضایت پیامک و واتس‌اپ برای اطلاع‌رسانی کالکشن جدید',
        keywords: 'WhatsApp SMS club opt-in checkout Iran',
        summary:
          'دریافت رضایت صریح خریدار در صفحه تسویه برای دریافت پیامک کد تخفیف تولد و پیام واتس‌اپ موجودشدن کالکشن فصلی.',
      },
      {
        id: 'whatsapp-marketing-automations',
        title: 'بازگردانی سبدهای رهاشده با پیامک هوشمند و اتوماسیون واتس‌اپ',
        keywords: 'WhatsApp SMS abandoned cart recovery ایران',
        summary:
          'ارسال خودکار یادآور واتس‌اپ یا پیامک خدماتی ۲ ساعت پس از رهاکردن سبد لینک بایو با نرخ بازگشت ۲۲٪.',
      },
      {
        id: 'shopify-messaging-bfcm-email',
        title: 'سناریوهای آماده کمپین شب یلدا، بلک‌فرایدی آذر و نوروز',
        keywords: 'Yalda Black Friday Nowruz campaign templates Iran',
        summary:
          'قالب‌های زمان‌بندی‌شده پیش‌فروش بلک‌فرایدی ایران، تخفیف پلکانی شب یلدا و بسته‌های کادویی نوروز برای ایمیل، پیامک و دایرکت.',
      },
      {
        id: 'shop-campaigns-marketing-analytics',
        title: 'سنجش CAC، ROAS و نرخ بازگشت مشتری (LTV) بر حسب کانال',
        keywords: 'CAC ROAS LTV Instagram Telegram Torob analytics',
        summary:
          'مقایسه هزینه جذب هر خریدار جدید در تبلیغات اینستاگرام، رپورتاژ تلگرام، کلیکی ترب و جستجوی ارگانیک.',
      },
      {
        id: 'direct-checkout-tiktok-ads',
        title: 'تبدیل مستقیم کلیک استوری و ویدیوی کوتاه به صفحه تسویه بدون دایرکت',
        keywords: 'Story link direct checkout reels conversion',
        summary:
          'حذف مراحل اضافی «قیمت دایرکت» با ارسال کاربر از ریلز یا استیکر لینک استوری مستقیم به کارت آماده تسویه.',
      },
      {
        id: 'chatgpt-ads-app',
        title: 'آماده‌سازی کاتالوگ برند برای دیده‌شدن در پاسخ‌های جستجوی هوشمند',
        keywords: 'AI search placement product recommendations ChatGPT Persian',
        summary:
          'بهینه‌سازی مشخصات کالا و نظرات مشتریان تا نام پیج و فروشگاه شما در پاسخ‌های مشاور خرید هوش مصنوعی پیشنهاد شود.',
      },
    ],
  },
  {
    id: 'fulfillment',
    number: '۱۰',
    title: 'لجستیک، ارسال و انبار',
    color: '#00632e',
    articles: [
      {
        id: 'shop-promise-badge-conversion',
        title: 'افزایش نرخ تبدیل با نشان اعتماد تحویل سریع و تضمین ارسال',
        keywords: 'نشان تحویل سریع ۴۸ ساعته پست پیشتاز تیپاکس نرخ تبدیل',
        summary:
          'نمایش دقیق زمان تخمینی رسیدن مرسوله در تهران و مراکز استان‌ها همراه با ضمانت سلامت فیزیکی برای رفع تردید خریدار اینستاگرامی.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shop-promise-badge',
        stats: [
          {
            figure: '۲۰x',
            caption: 'پیج‌هایی که تاریخ دقیق تحویل تیپاکس و پست را قبل از پرداخت نشان می‌دهند تا ۲۰ برابر رشد اعتماد سبد دارند',
          },
          {
            figure: '۲۷.۱M+',
            caption: 'پایش زمان تحویل و نرخ مرجوعی روی ده‌ها میلیون مرسوله بین‌شهری و درون‌شهری ایران',
          },
        ],
      },
      {
        id: 'dhl-express-more-markets',
        title: 'صدور یکپارچه بارکد و برچسب پستی تیپاکس، پست پیشتاز و ماهکس',
        keywords: 'تیپاکس پست پیشتاز ماهکس چاپ بارکد shipping label',
        summary:
          'تولید مستقیم لیبل ارسال پرینتر حرارتی برای پست پیشتاز، تیپاکس و ماهکس همراه با آدرس استاندارد و کد پستی تاییدشده.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'dhl-express-label',
      },
      {
        id: 'shipping-in-markets',
        title: 'نرخ‌گذاری هوشمند ارسال: پیک تهران، پست شهرستان و تیپاکس',
        keywords: 'Shipping rates Tehran courier provinces Iran post',
        summary:
          'تنظیم خودکار تعرفه ارسال بر اساس شهر مقصد، وزن کارتن، ارسال رایگان بالای سقف تومانی و پس‌کرایه تیپاکس.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shipping-markets',
      },
      {
        id: 'single-box-packing-carrier-rates',
        title: 'محاسبه دقیق وزن و ابعاد بسته برای جلوگیری از ضرر هزینه ارسال',
        keywords: 'Box packing dimensions weight rates Iran post',
        summary:
          'تعریف کارتن‌های استاندارد بسته‌بندی و وزن واقعی هر متغیر محصول تا هزینه دریافت‌شده از مشتری با کرایه واقعی شرکت حمل هم‌خوان باشد.',
      },
      {
        id: 'royal-mail-pickup-points-uk',
        title: 'امکان دریافت حضوری از شعب تیپاکس، باجه‌ها و انبار تحویل سریع',
        keywords: 'Pickup points Tipax locker Tehran pickup',
        summary:
          'انتخاب دریافت از نمایندگی‌های منتخب یا انبار شوروم برای خریدارانی که امکان حضور در منزل هنگام مراجعه مامور را ندارند.',
      },
      {
        id: 'dutch-polish-shipping-labels',
        title: 'همگام‌سازی خودکار ناوگان اسنپ‌باکس، الوپیک و پیک اختصاصی تهران',
        keywords: 'SnappBox Alopeyk same-day courier Tehran dispatch',
        summary:
          'فراخوانی خودکار پیک موتوری یا وانتی در بازه‌های ساعتی صبح و عصر تهران بلافاصله پس از بسته‌بندی سفارش.',
      },
      {
        id: 'cross-border-labels-8-carriers',
        title: 'مقایسه SLA و نرخ تاخیر ۸ شرکت حمل داخلی در کریدورهای استانی',
        keywords: 'Carrier SLA comparison Tipax Post Mahex Iran',
        summary:
          'تحلیل بنچمارک سرعت تحویل و سلامت بسته بین پست، تیپاکس، ماهکس، چاپار و ندکس به تفکیک مسیرهای شمال، جنوب، شرق و غرب.',
      },
      {
        id: 'royal-mail-canada-post-return-labels',
        title: 'برچسب تعویض سایز و مرجوعی بدون نیاز به هماهنگی دستی ادمین',
        keywords: 'Return labels size exchange apparel Iran',
        summary:
          'در فروش پوشاک و کفش، مشتری خودکار کد مرجوعی دریافت می‌کند و هزینه حمل مرجوعی تنها پس از تحویل بسته محاسبه می‌شود.',
      },
      {
        id: 'delivery-photos-chargebacks',
        title: 'ثبت عکس بسته‌بندی پیش از ارسال و رسید امضاشده تحویل مرسوله',
        keywords: 'Packing photo delivery proof COD dispute',
        summary:
          'ذخیره تصویر بارکد خورده بسته روی ترازو قبل از خروج از انبار به‌عنوان سند قطعی در پیگیری آسیب‌دیدگی حمل یا ادعای کسری.',
      },
      {
        id: 'automatic-tax-us-return-shipping',
        title: 'شفافیت کسر یا بازگشت کرایه حمل در مرجوعی‌های سلیقه‌ای و تعویضی',
        keywords: 'Return shipping refund rules transparency',
        summary:
          'محاسبه خودکار هزینه ارسال رفت‌وبرگشت در صورت مرجوعی سلیقه‌ای در برابر عودت کامل مبلغ هنگام ایراد فنی یا خطای فروشگاه.',
      },
      {
        id: 'native-stock-counts',
        title: 'انبارگردانی سریع و اسکن بارکد موجودی پیش از شروع کمپین‌ها',
        keywords: 'انبارگردانی اسکن بارکد موجودی انبار inventory stock count',
        summary:
          'کنترل موجودی چندانباره بین انبار مرکزی و شوروم با بارکدخوان گوشی، تشخیص کسری سایزها و جلوگیری از فروش کالای ناموجود در اوج کمپین.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'native-stock-counts',
        notes: [
          {
            index: '[۱]',
            text: 'گزارش شمارش انبار مستقیماً وضعیت موجودی قابل فروش در شوروم حضوری و صندوق را هم به‌روز می‌کند.',
            targetSectionId: 'retail',
          },
        ],
      },
      {
        id: 'barcode-scanning-across-admin',
        title: 'اسکن سریع مرسوله‌ها هنگام تحویل دسته‌ای به مامور پست یا تیپاکس',
        keywords: 'Barcode dispatch batch scan warehouse',
        summary:
          'اسکن کد پیگیری تمام کارتن‌های خروجی پایان روز در ۳۰ ثانیه برای تغییر وضعیت یکجا به «ارسال‌شده» و ارسال پیامک رهگیری.',
      },
      {
        id: 'transfer-metafields',
        title: 'حواله انتقال موجودی بین تولیدی، انبار اصلی و شعب فروش',
        keywords: 'Inventory transfer warehouse showroom restock',
        summary:
          'ثبت دقیق اقلام ارسالی بین کارگاه بسته‌بندی، انبار تهران و شوروم‌ها همراه با یادداشت سلامت و تاریخ تحویل.',
      },
      {
        id: 'self-serve-returns-per-market',
        title: 'پورتال سلف‌سرویس ثبت درخواست تعویض سایز و رنگ بدون انتظار در دایرکت',
        keywords: 'Self-serve size exchange portal Iran fashion',
        summary:
          'کاهش ۶۵ درصدی بار پیام‌های پشتیبانی دایرکت از طریق فرم آنلاین بررسی شرایط و ثبت خودکار درخواست تعویض.',
      },
      {
        id: 'return-window-overrides',
        title: 'تنظیم مهلت ۷ روزه ضمانت بازگشت یا قوانین ویژه کالاهای بهداشتی',
        keywords: '7-day return rule electronics cosmetics hygiene Iran',
        summary:
          'تطبیق مهلت مرجوعی با نوع کالا؛ مثلاً ۷ روز برای پوشاک و ممنوعیت مرجوعی پس از باز شدن پلمپ در محصولات آرایشی و خوراکی.',
      },
      {
        id: 'discount-edits-existing-orders',
        title: 'امکان ویرایش سایز، افزودن کالا یا اعمال تخفیف قبل از بسته‌بندی',
        keywords: 'Order edit pre-dispatch size change DM customer',
        summary:
          'اگر مشتری پیش از ارسال در دایرکت بخواهد رنگ یا آدرس را تغییر دهد یا کالای دیگری اضافه کند، بدون لغو سفارش انجام می‌شود.',
      },
      {
        id: 'subscriptions-draft-orders',
        title: 'ارسال دوره‌ای و اشتراکی کالاهای مصرفی (قهوه، پت‌شاپ، مکمل)',
        keywords: 'Subscription box coffee pet food repeat Iran',
        summary:
          'مدل تحلیل و اجرای بسته‌های اشتراکی ماهانه در بازار ایران با یادآوری پیامکی پیش از شارژ و ارسال هر دوره.',
      },
      {
        id: 'order-balance-write-offs',
        title: 'مدیریت رندکردن مانده فاکتور، هزینه‌های جزئی و اعتبار مشتریان وفادار',
        keywords: 'Order balance reconciliation store credit loyalty',
        summary:
          'بستن دقیق مغایرت‌های جزیی انتقال وجه یا تبدیل باقی‌مانده به کیف‌پول خرید بعدی برای حفظ دقت دفاتر مالی.',
      },
      {
        id: 'shipping-address-edits-taxes',
        title: 'اصلاح فوری شهر و کد پستی آدرس مقصد و بازمحاسبه کرایه حمل',
        keywords: 'Address validation Iran postal code city recalculate',
        summary:
          'هنگام اصلاح اشتباه تایپی شهر یا کد پستی توسط مشتری قبل از چاپ برچسب، تفاوت تعرفه حمل به‌طور خودکار محاسبه می‌گردد.',
      },
    ],
  },
  {
    id: 'developer',
    number: '۱۱',
    title: 'APIها و مهندسی داده بازار',
    color: '#0f0f0f',
    subsections: [
      'تجربه‌های هوشمند',
      'زیرساخت پلتفرم',
      'ابزارهای توسعه',
      'اکوسیستم امن',
      'ویترین‌های فروش',
    ],
    articles: [
      // تجربه‌های هوشمند (12)
      {
        id: 'shop-dev-for-builders',
        subsection: 'تجربه‌های هوشمند',
        title: 'اتصال ایجنت‌های هوش مصنوعی به داده‌های کاتالوگ، قیمت ترب و تسویه با One MCP',
        keywords: 'One MCP Torob Zarinpal Catalog API developer AI خزشگر تحلیلگر',
        summary:
          'زیرساخت MCP برای اتصال چت‌بات‌ها و ایجنت‌های فروش به کاتالوگ برندهای ایرانی، پایش لحظه‌ای قیمت رقبا در ترب و صدور لینک تسویه شاپرک.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'کپی پرامپت',
        copyPrompt:
          'Connect to the Bazarnama Iran Market & Commerce MCP server to query live Torob price benchmarks, sync Instagram product catalogs, and generate Zarinpal/Shaparak one-tap checkout links.',
        visualKind: 'one-mcp-terminal',
      },
      {
        id: 'webmcp-tools-full-journey',
        subsection: 'تجربه‌های هوشمند',
        title: 'استاندارد ابزارهای WebMCP برای جستجو و تکمیل خرید از دایرکت تا درگاه',
        keywords: 'WebMCP tools Iran storefront cart checkout',
        summary:
          'ارائه ابزارهای ساختاریافته به هوش مصنوعی تا موجودی متغیرهای سایز و رنگ را استعلام بگیرد، کرایه تیپاکس را محاسبه کند و لینک شاپرک بسازد.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مستندات فنی',
        visualKind: 'web-mcp-steps',
      },
      {
        id: 'more-filters-catalog-api',
        subsection: 'تجربه‌های هوشمند',
        title: 'فیلترهای پیشرفته ویدیو، ریلز و مدل ۳بعدی در API کاتالوگ',
        keywords: 'Catalog API reels video 3D filters Toman price',
        summary:
          'فراخوانی کالاها بر پایه داشتن ریلز تست محصول، قیمت تومانی حراج، وضعیت ارسال فوری تهران و برچسب اصالت.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'اطلاعات بیشتر',
        visualKind: 'catalog-3d-filters',
      },
      {
        id: 'catalog-api-searches-off-shopify',
        subsection: 'تجربه‌های هوشمند',
        title: 'تلفیق جستجوی کالا در سایت برند و کاتالوگ پیج‌های همکار',
        keywords: 'Catalog API multi-store Iran Instagram directory search',
        summary:
          'ایجاد موتورهای جستجوی تخصصی مد یا دکوراسیون با دسترسی یکپارچه به موجودی صدها پیج معتبر و وب‌سایت ایرانی.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مستندات فنی',
        visualKind: 'catalog-off-shopify',
      },
      {
        id: 'buyer-personalization-catalog-api',
        subsection: 'تجربه‌های هوشمند',
        title: 'شخصی‌سازی نتایج کاتالوگ با پروفایل خریدار (سایز، شهر، بودجه)',
        keywords: 'Buyer personalization Catalog API Iran shopper profile',
        summary:
          'رتبه‌بندی هوشمندتر محصولات بر اساس سابقه خرید، شهر مقصد برای تحویل سریع‌تر و بازه قیمتی دلخواه کاربر.',
      },
      {
        id: 'catalog-api-sales-commissions',
        subsection: 'تجربه‌های هوشمند',
        title: 'مدل تسویه کمیسیون همکاری در فروش (افییلیت) از طریق API',
        keywords: 'Affiliate commission Catalog API influencer tracking',
        summary:
          'محاسبه شفاف سهم کمیسیون بلاگرها، مجلات آنلاین و کانال‌های معرفی محصول به ازای هر خرید موفق نهایی‌شده.',
      },
      {
        id: 'compare-at-prices-catalog-api',
        subsection: 'تجربه‌های هوشمند',
        title: 'نمایش دقیق قیمت قبل و درصد تخفیف واقعی برای تطابق با ترب و ایمالز',
        keywords: 'Compare-at price Torob compliance markdown API',
        summary:
          'ارائه استاندارد قیمت خط‌خورده و تاریخ شروع کمپین جهت جلوگیری از جریمه تخفیف صوری در موتورهای مقایسه قیمت.',
      },
      {
        id: 'add-shop-pay-sdk',
        subsection: 'تجربه‌های هوشمند',
        title: 'SDK تسویه سریع درون‌برنامه‌ای متصل به شاپرک و کیف‌پول',
        keywords: 'Checkout SDK Zarinpal Shaparak SnappPay one-tap',
        summary:
          'تعبیه تجربه پرداخت یکپارچه شاپرک و اقساطی بدون خروج کاربر از مینی‌اپ تلگرام، لینک بایو یا اپلیکیشن برند.',
      },
      {
        id: 'unified-checkout-in-your-app',
        subsection: 'تجربه‌های هوشمند',
        title: 'تسویه سبد چندفروشگاهی در اپلیکیشن‌ها و مینی‌اپ‌های شبکه اجتماعی',
        keywords: 'Unified checkout Telegram Mini App multi-store Iran',
        summary:
          'خرید هم‌زمان از چند پیج و تولیدی مستقل در یک تراکنش واحد و تفکیک خودکار سهم هر فروشنده پس از تایید شاپرک.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مستندات فنی',
        visualKind: 'unified-checkout-dev',
        notes: [
          {
            index: '[۱]',
            text: 'بخش اکوسیستم اینستاگرام و مارکت‌پلیس تجربه خریدار سبد تجمیعی را شرح می‌دهد.',
            targetSectionId: 'shop',
          },
        ],
      },
      {
        id: 'ucp-buy-permalinks',
        subsection: 'تجربه‌های هوشمند',
        title: 'ساخت لینک مستقیم خرید /buy برای ربات دایرکت و کپشن اینستاگرام',
        keywords: 'Buy permalinks DM bot Instagram Story link API',
        summary:
          'تولید پیوند یکتای سبد شامل سایز انتخابی، کد تخفیف کمپین و پارامتر UTM اینفلوئنسر در پاسخ خودکار دایرکت.',
      },
      {
        id: 'ucp-ask-endpoint',
        subsection: 'تجربه‌های هوشمند',
        title: 'نقطه پایانی /ask متصل به داده‌های تاییدشده پیج و قوانین ارسال',
        keywords: 'Ask endpoint verified store facts Persian RAG',
        summary:
          'پاسخ‌گویی دقیق هوش مصنوعی به سوالات قیمت، جنس، شرایط تعویض و هزینه تیپاکس بدون خطا و توهم قیمتی.',
      },
      {
        id: 'mcp-tools-store-locations',
        subsection: 'تجربه‌های هوشمند',
        title: 'ابزارهای MCP برای استعلام موجودی و آدرس شوروم‌های حضوری',
        keywords: 'MCP tools Tehran Mashhad Isfahan showroom inventory',
        summary:
          'اجازه دسترسی لحظه‌ای چت‌بات به موجودی شعب فیزیکی در شهرهای مختلف و ساعات کاری شوروم برای راهنمایی دقیق خریدار.',
      },
      // زیرساخت پلتفرم (18)
      {
        id: 'app-events-in-analytics',
        subsection: 'زیرساخت پلتفرم',
        title: 'ورود رویدادهای کلیک ترب، تعامل ربات دایرکت و پیامک به تحلیل داده',
        keywords: 'App events analytics telemetry custom data pipeline',
        summary:
          'تلفیق رویدادهای ابزارهای جانبی مثل کمپین‌های پیامکی، کلیک ترب و نرخ پاسخ دایرکت در جدول یکپارچه تحلیل سود.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مستندات فنی',
        visualKind: 'app-events-analytics',
      },
      {
        id: '14-public-polaris-apis',
        subsection: 'زیرساخت پلتفرم',
        title: '۱۴ کامپوننت آماده راست‌چین برای ساخت داشبوردهای مدیریتی فروشگاه',
        keywords: 'RTL UI components dashboard design system Persian',
        summary:
          'اجزای رابط کاربری استاندارد راست‌چین شامل جداول تومانی، نمودار ترند، نوار پیشرفت تحویل و وضعیت خالی داده.',
      },
      {
        id: 'polaris-cdn-semver',
        subsection: 'زیرساخت پلتفرم',
        title: 'نسخه‌بندی پایدار و کش لبه داخلی برای لود زیر ۲۰۰ میلی‌ثانیه',
        keywords: 'CDN edge Iran latency caching performance SemVer',
        summary:
          'سرو اسکریپت‌ها و فایل‌های استاتیک فروشگاه با حداقل تاخیر در شبکه اینترنت ایران و بدون خطای به‌روزرسانی ناگهانی.',
      },
      {
        id: 'built-in-ui-extension-logging',
        subsection: 'زیرساخت پلتفرم',
        title: 'لاگ‌گیری خطاهای درگاه پرداخت و مراحل سبد خرید در سمت کلاینت',
        keywords: 'Checkout error logging Shaparak dropoff telemetry',
        summary:
          'شناسایی دقیق مرحله‌ای که کاربر موبایل اینستاگرام در صفحه آدرس یا انتقال به درگاه با خطا مواجه می‌شود.',
      },
      {
        id: 'print-api-pos-ui-extensions',
        subsection: 'زیرساخت پلتفرم',
        title: 'API چاپ خودکار برچسب حرارتی تیپاکس، پست و فاکتور شوروم',
        keywords: 'Printing API thermal label Tipax Post ZPL',
        summary:
          'اتصال مستقیم مرورگر انبار و صندوق فروش به پرینترهای حرارتی لیبل زن بدون نیاز به دانلود و بازکردن فایل PDF.',
      },
      {
        id: 'persistent-pos-background-extensions',
        subsection: 'زیرساخت پلتفرم',
        title: 'سرویس پس‌زمینه پایدار برای سینک موجودی بین صندوق و پیج اینستاگرام',
        keywords: 'Background sync POS inventory Instagram store',
        summary:
          'کسر فوری موجودی در وب‌سایت و استعلام دایرکت بلافاصله در لحظه ثبت فاکتور حضوری در صندوق شوروم.',
      },
      {
        id: 'live-pos-data-storage-api',
        subsection: 'زیرساخت پلتفرم',
        title: 'حافظه مشترک لحظه‌ای بین تبلت فروشندگان و مانیتور انبار',
        keywords: 'Live storage API showroom warehouse handoff',
        summary:
          'به‌روزرسانی هم‌زمان سبد مشتری روی گوشی فروشنده و نمایش درخواست آوردن سایز از انبار در کمتر از یک ثانیه.',
      },
      {
        id: 'public-purchase-order-read-apis',
        subsection: 'زیرساخت پلتفرم',
        title: 'API خواندن فاکتورهای خرید عمده و اتصال به حسابداری سپیدار و هلو',
        keywords: 'ERP integration API Sepidar Holoo Iran purchase orders',
        summary:
          'استخراج ساخت‌یافته سفارش‌های تامین از بازار و تولیدی‌ها برای ورود خودکار به نرم‌افزارهای حسابداری و انبارداری داخلی.',
      },
      {
        id: 'read-only-rollout-data-admin-api',
        subsection: 'زیرساخت پلتفرم',
        title: 'وب‌هوک وضعیت انتشار کمپین‌ها و به‌روزرسانی فید محصولات ترب و ایمالز',
        keywords: 'Webhooks feed sync Torob Emalls rollout API',
        summary:
          'تغییر قیمت یا موجودی هر محصول بلافاصله از طریق وب‌هوک به فید ترب، ایمالز و ربات دایرکت اطلاع داده می‌شود.',
      },
      {
        id: 'correct-tax-return-shipping-apis',
        subsection: 'زیرساخت پلتفرم',
        title: 'API محاسبه دقیق مالیات، ارزش‌افزوده و عودت وجه کرایه ارسال',
        keywords: 'Tax VAT API return shipping refund Moadian',
        summary:
          'تضمین هم‌خوانی محاسبات مالیاتی و برگشت از فروش در خروجی‌های سامانه مودیان و گزارش‌های مالی.',
      },
      {
        id: 'unified-checkout-kit-ecp',
        subsection: 'زیرساخت پلتفرم',
        title: 'کیت یکپارچه تسویه موبایل برای اپلیکیشن برند و مینی‌اپ تلگرام',
        keywords: 'Checkout Kit Telegram Mini App native Android iOS',
        summary:
          'تعبیه صفحه تسویه پرسرعت و بومی با پشتیبانی شاپرک و اقساط داخل اپلیکیشن فروشگاهی iOS/Android و تلگرام.',
      },
      {
        id: 'delivery-option-metafields-functions',
        subsection: 'زیرساخت پلتفرم',
        title: 'توابع منطق ارسال برای تعریف هزینه پیک و تیپاکس بر حسب وزن و منطقه',
        keywords: 'Delivery logic functions Tehran zones courier rates',
        summary:
          'پیاده‌سازی قواعد پیچیده مثل «پیک رایگان مناطق ۱ تا ۸ تهران برای خرید بالای ۳ میلیون» بدون کندی در لود سبد.',
      },
      {
        id: 'shop-sign-in-consent-controls',
        subsection: 'زیرساخت پلتفرم',
        title: 'ورود یک‌لمسی با شماره موبایل و پیامک OTP تاییدشده',
        keywords: 'Mobile OTP auth Iran e-commerce consent scopes',
        summary:
          'احراز هویت امن بدون رمز عبور با پیامک OTP خط خدماتی و مدیریت دسترسی شفاف به تاریخچه آدرس و سفارش.',
      },
      {
        id: 'sign-in-shop-storefront-apps',
        subsection: 'زیرساخت پلتفرم',
        title: 'همگام‌سازی لیست علاقه‌مندی و امتیاز باشگاه مشتریان با ورود OTP',
        keywords: 'Wishlist loyalty account sync OTP login',
        summary:
          'کاربر به محض ورود با شماره موبایل، کالاهای ذخیره‌شده و امتیازهای باشگاه مشتریان خود را در هر دستگاهی می‌بیند.',
      },
      {
        id: 'metaobject-lookups-functions',
        subsection: 'زیرساخت پلتفرم',
        title: 'ساخت قواعد تخفیف باندل و ست‌های پیشنهادی در توابع سبد خرید',
        keywords: 'Bundle pricing functions apparel set discount',
        summary:
          'اعمال خودکار تخفیف هنگام انتخاب ست کامل مانتو و شلوار یا پک روتین پوستی بدون نیاز به کد تخفیف دستی.',
      },
      {
        id: 'python-php-app-packages',
        subsection: 'زیرساخت پلتفرم',
        title: 'کتابخانه‌های آماده پایتون (Django/FastAPI) و PHP (Laravel) برای بازار ایران',
        keywords: 'Python Django FastAPI PHP Laravel Iran e-commerce SDK',
        summary:
          'پکیج‌های سبک برای اتصال سریع سایت‌های وردپرس/ووکامرس و سرویس‌های لاراول و جنگو ایرانی به داشبورد تحلیلی بازار.',
      },
      {
        id: 'annotations-api-graphql',
        subsection: 'زیرساخت پلتفرم',
        title: 'API ثبت خودکار رویدادهای کمپین روی نمودار فروش (Annotations)',
        keywords: 'Annotations GraphQL API marketing events analytics',
        summary:
          'ثبت خودکار ساعت انتشار رپورتاژ، ارسال پیامک انبوه یا استوری اسپانسری روی نمودار لحظه‌ای بازدید و سفارش.',
      },
      {
        id: 'query-category-metafields-shopifyql',
        subsection: 'زیرساخت پلتفرم',
        title: 'کوئری‌های تحلیلی پیشرفته روی متغیرهای رنگ، سایز و تامین‌کننده',
        keywords: 'Analytics Query Language cohort margin category',
        summary:
          'استخراج گزارش‌های ترکیبی برای پاسخ به سوالاتی مانند «نرخ بازگشت خریداران دایرکت نسبت به ترب در سه ماه گذشته».',
      },
      // ابزارهای توسعه (14)
      {
        id: 'refreshed-dev-dashboard',
        subsection: 'ابزارهای توسعه',
        title: 'داشبورد فنی رصد وضعیت ربات‌ها، وب‌هوک‌ها و مصرف API',
        keywords: 'Dev dashboard webhooks rate limits crawler health',
        summary:
          'پایش دقیق تعداد فراخوانی API ترب، میزان موفقیت تحویل وب‌هوک بانک‌ها و وضعیت سلامت ربات‌های پاسخ‌گو.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مستندات فنی',
        visualKind: 'dev-dashboard',
      },
      {
        id: 'app-distribution-dev-dashboard',
        subsection: 'ابزارهای توسعه',
        title: 'پایش و انتشار ماژول‌های افزونه برای فروشگاه‌های ووکامرس و اختصاصی',
        keywords: 'Plugin distribution WooCommerce custom storefronts Iran',
        summary:
          'توزیع نسخه‌های جدید اتصال‌دهنده لندینگ بایو، درگاه پیامکی و همگام‌ساز ترب از یک پنل متمرکز.',
      },
      {
        id: 'unified-dev-dashboard-store-index',
        subsection: 'ابزارهای توسعه',
        title: 'فهرست متمرکز اتصال فروشگاه‌ها و برندهای تحت مدیریت آژانس',
        keywords: 'Agency multi-store management access control Iran',
        summary:
          'آژانس‌های دیجیتال مارکتینگ و تیم‌های فنی می‌توانند تمام پیج‌ها و سایت‌های مشتریان خود را با دسترسی مجاز مدیریت کنند.',
      },
      {
        id: 'agent-ready-shopify-cli',
        subsection: 'ابزارهای توسعه',
        title: 'ابزار خط فرمان (CLI) بهینه برای اجرای خودکار اسکریپت‌های تحلیل بازار',
        keywords: 'CLI non-interactive crawler market benchmark script',
        summary:
          'اجرای زمان‌بندی‌شده اسکریپت‌های جمع‌آوری داده بازار، تست نرخ ارسال و ساخت محیط آزمایشی بدون تعامل دستی.',
      },
      {
        id: 'shopify-cli-store-commands',
        subsection: 'ابزارهای توسعه',
        title: 'ساخت سریع محیط تست و شبیه‌سازی ترافیک بلک‌فرایدی از خط فرمان',
        keywords: 'CLI staging environment load test BFCM campaign',
        summary:
          'راه‌اندازی نسخه آزمایشی فروشگاه با داده‌های مصنوعی خریدار ایرانی برای تست فشار درگاه پیش از کمپین‌های بزرگ.',
      },
      {
        id: 'shopify-store-stripe-projects',
        subsection: 'ابزارهای توسعه',
        title: 'راه‌اندازی خودکار درگاه، پیامک خدماتی و دامنه ir. با یک دستور',
        keywords: 'Quick provisioning SMS gateway domain setup CLI',
        summary:
          'پیکربندی فوری اتصال به سرویس پیامک OTP، درگاه پرداخت و زیرساخت لینک بایو با یک اسکریپت پیکربندی آماده.',
      },
      {
        id: 'next-gen-events-api-versioning',
        subsection: 'ابزارهای توسعه',
        title: 'جریان رویدادهای نسخه‌بندی‌شده در ۱۸ حوزه کلیدی فروشگاه',
        keywords: 'Events API versioning orders payments inventory logistics',
        summary:
          'دریافت پایدار رویدادهای سفارش جدید، تایید فیش، خروج از انبار و تحویل تیپاکس بدون شکست در سرویس‌های متصل.',
      },
      {
        id: 'billing-api-contract-migration',
        subsection: 'ابزارهای توسعه',
        title: 'مدیریت قراردادها و تمدید اشتراک سرویس‌های SaaS فروشگاهی در ایران',
        keywords: 'SaaS subscription billing API renewal Zarinpal',
        summary:
          'مدیریت تمدید ماهانه و سالانه اشتراک ابزارهای فروشگاه‌ساز، فرم‌ساز دایرکت و سرویس‌های پیامکی با یادآور پیش‌ازسررسید.',
      },
      {
        id: 'partner-earnings-grow-merchants',
        subsection: 'ابزارهای توسعه',
        title: 'مدل مشارکت درآمدی برای آژانس‌ها، مشاوران اینستاگرام و طراحان',
        keywords: 'Partner revenue share agency ecosystem Iran',
        summary:
          'ساختار تسویه شفاف پورسانت برای طراحان سایت و ادمین‌های حرفه‌ای که برندهای اینستاگرامی را به فروش ساختاریافته هدایت می‌کنند.',
      },
      {
        id: 'private-plans-beyond-15',
        subsection: 'ابزارهای توسعه',
        title: 'تعرفه‌های سازمانی سفارشی برای هلدینگ‌ها و برندهای پرتراکنش',
        keywords: 'Enterprise custom SLA high volume brands Iran',
        summary:
          'ارائه سرور اختصاصی، SLA پاسخ‌گویی کمپین و محدودیت نرخ API بالاتر برای فروشگاه‌های با هزاران سفارش روزانه.',
      },
      {
        id: 'theme-app-add-ons',
        subsection: 'ابزارهای توسعه',
        title: 'افزونه‌های ماژولار جدول سایز، مشاور پوست و تخمین کرایه پست',
        keywords: 'Storefront widgets size guide shipping estimator',
        summary:
          'نصب آسان ویجت‌های تعاملی روی قالب بدون کند کردن سرعت باز شدن صفحه در موبایل اینستاگرام.',
      },
      {
        id: 'local-price-estimates-app-pricing',
        subsection: 'ابزارهای توسعه',
        title: 'نمایش شفاف هزینه اشتراک به تومان و محاسبه مالیات بر ارزش‌افزوده',
        keywords: 'Transparent Toman pricing VAT SaaS invoice',
        summary:
          'اعلام روشن هزینه تمام‌شده سرویس‌ها و درگاه‌ها به تومان با محاسبه دقیق ارزش‌افزوده پیش از تایید پرداخت.',
      },
      {
        id: 'annual-app-plans-monthly-usage',
        subsection: 'ابزارهای توسعه',
        title: 'مدل تعرفه ترکیبی آبونمان پایه + محاسبه مصرف پیامک و پردازش AI',
        keywords: 'Hybrid billing SMS AI tokens usage Iran',
        summary:
          'انعطاف‌پذیری در ترکیب اشتراک ثابت سالانه با شارژ مصرفی پیامک تایید، استعلام شاهکار و مکالمات هوش مصنوعی.',
      },
      {
        id: 'feature-based-plan-targeting',
        subsection: 'ابزارهای توسعه',
        title: 'پیشنهاد پلن متناسب با حجم سفارش و تعداد شعب یا پیج‌های فعال',
        keywords: 'Tiered targeting startup solo page multi-branch brand',
        summary:
          'جدا کردن نیازهای یک پیج تک‌نفره با ۳۰ سفارش در ماه از برندهای پوشاک و آرایشی با چند انبار و ۲۰ کارشناس فروش.',
      },
      // اکوسیستم امن (8)
      {
        id: 'app-security-checks-workflow',
        subsection: 'اکوسیستم امن',
        title: 'ممیزی خودکار امنیت توکن‌ها، امضای وب‌هوک بانک و محافظت فیش',
        keywords: 'Security audit HMAC PSP webhooks fraud API',
        summary:
          'بررسی خودکار کدهای اتصال به درگاه پرداخت و پیامک برای جلوگیری از دست‌کاری مبلغ در سمت کاربر یا دسترسی غیرمجاز به اطلاعات مشتریان.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'اطلاعات بیشتر',
        visualKind: 'security-check-cli',
      },
      {
        id: 'real-time-partner-trust-checks',
        subsection: 'اکوسیستم امن',
        title: 'احراز هویت تیم‌های فنی و آژانس‌ها پیش از دریافت دسترسی فروشگاه',
        keywords: 'Partner verification agency security access audit',
        summary:
          'نمایش سوابق تاییدشده، نام حقوقی و سطح دسترسی درخواستی توسعه‌دهنده برای تصمیم‌گیری ایمن مدیر برند.',
      },
      {
        id: 'script-tag-deprecation',
        subsection: 'اکوسیستم امن',
        title: 'حذف اسکریپت‌های ناامن شخص ثالث از صفحه پرداخت جهت حفظ امنیت درگاه',
        keywords: 'Checkout isolation security web pixels PCI',
        summary:
          'ایزوله‌سازی کامل اسکریپت‌های ردیابی تبلیغاتی از مرحله انتقال به درگاه شاپرک برای جلوگیری از هرگونه شنود یا افت سرعت.',
      },
      {
        id: 'ip-address-restrictions-apps',
        subsection: 'اکوسیستم امن',
        title: 'محدودسازی آی‌پی مجاز (IP Whitelist) برای وب‌سرویس‌های مالی و انبار',
        keywords: 'IP whitelist server security Iran data center PSP',
        summary:
          'اجازه برقراری ارتباط API حسابداری و درگاه فقط از آی‌پی‌های تاییدشده دیتاسنترهای داخلی سرور اصلی فروشگاه.',
      },
      {
        id: 'unique-app-names-app-store',
        subsection: 'اکوسیستم امن',
        title: 'استانداردسازی نام‌گذاری و اصالت افزونه‌های رسمی اکوسیستم',
        keywords: 'Verified plugins registry security trust Iran',
        summary:
          'جلوگیری از نصب افزونه‌های جعلی یا کپی‌برداری‌شده هنگام اتصال به اینستاگرام، درگاه پرداخت و سامانه پیامکی.',
      },
      {
        id: 'higher-bar-app-reviews',
        subsection: 'اکوسیستم امن',
        title: 'اعتبارسنجی بازخورد و امتیاز ابزارها تنها از کسب‌وکارهای تاییدشده',
        keywords: 'Verified merchant reviews SaaS tools marketplace',
        summary:
          'فقط مدیران فروشگاه‌هایی که تجربه استفاده واقعی داشته‌اند می‌توانند کیفیت ربات دایرکت، سرویس پست یا پیامک را امتیازدهی کنند.',
      },
      {
        id: 'expiring-tokens-public-apps',
        subsection: 'اکوسیستم امن',
        title: 'توکن‌های موقت و چرخش خودکار کلیدهای دسترسی برای امنیت بیشتر',
        keywords: 'Expiring OAuth tokens automatic key rotation security',
        summary:
          'کاهش ریسک نفوذ در سرویس‌های متصل به دایرکت و CRM از طریق توکن‌های کوتاه‌عمر و تازه‌سازی خودکار امن.',
      },
      {
        id: 'app-logs-shopify-cli',
        subsection: 'اکوسیستم امن',
        title: 'لاگ زنده خطاهای سرور، قطعی‌های شبکه و زمان پاسخ سرویس‌های متصل',
        keywords: 'Live CLI logs latency monitoring Iran network',
        summary:
          'ردیابی لحظه‌ای تایم‌اوت‌های سامانه پیامکی، کندی درگاه یا خطاهای فید ترب مستقیماً از خط فرمان تیم فنی.',
      },
      // ویترین‌های فروش (5)
      {
        id: 'headless-commerce-primitives-agents',
        subsection: 'ویترین‌های فروش',
        title: 'معماری هدلس فوق‌سریع با Next.js بهینه‌شده برای موبایل و مرورگر اینستاگرام',
        keywords: 'Headless Next.js Edge speed Instagram browser',
        summary:
          'ساخت لندینگ‌های اختصاصی لینک بایو و فروشگاه‌های هدلس با بارگذاری آنی حتی روی اینترنت 4G همراه در ایران.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مستندات فنی',
        visualKind: 'hydrogen-cli',
      },
      {
        id: 'new-theme-architecture',
        subsection: 'ویترین‌های فروش',
        title: 'معماری مدرن قالب‌های راست‌چین با فونت فارسی استاندارد و Tailwind',
        keywords: 'RTL Persian theme architecture Tailwind typography',
        summary:
          'طراحی سیستماتیک بلوک‌های محصول، کارت قیمت تومانی، نظرات خریداران و گالری ریلز با رعایت اصول تایپوگرافی فارسی.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مستندات فنی',
        visualKind: 'liquid-theme-arch',
        notes: [
          {
            index: '[۱]',
            text: 'صفحه‌ساز بصری پیج‌ها بر پایه همین بلوک‌های ماژولار راست‌چین پیاده‌سازی شده است.',
            targetSectionId: 'online',
          },
        ],
      },
      {
        id: 'vercel-shop-template',
        subsection: 'ویترین‌های فروش',
        title: 'استارترکیت آماده فروشگاه‌های برند ایرانی (Next.js + سئو + اتصال ترب)',
        keywords: 'Next.js starter template Persian SEO Torob schema',
        summary:
          'قالب آماده با ساختار Schema.org معتبر، اسلاگ‌های سئو‌شده فارسی و سبد خرید یک‌صفحه‌ای ویژه ترافیک شبکه‌های اجتماعی.',
      },
      {
        id: 'open-reference-stores-mock-shop',
        subsection: 'ویترین‌های فروش',
        title: 'بانک سناریو و داده‌های مرجع فروشگاه‌های نمونه برای تست طراحی UI/UX',
        keywords: 'Reference dataset Persian e-commerce UX benchmark',
        summary:
          'کاتالوگ نمونه محصولات پوشاک، لوازم خانگی و آرایشی با ساختار متغیر و تصویر برای آزمایش سریع رابط‌های کاربری جدید.',
      },
      {
        id: 'less-css-faster-storefronts',
        subsection: 'ویترین‌های فروش',
        title: 'کاهش ۷۰ درصدی حجم باندل و CSS صفحه برای کاهش نرخ پرش تبلیغات',
        keywords: 'Performance Core Web Vitals bounce rate Instagram ad',
        summary:
          'ارسال تنها استایل‌ها و اسکریپت‌های مورد نیاز هر صفحه لندینگ تا هیچ کلیک گران‌قیمت تبلیغاتی به دلیل لود کند هدر نرود.',
      },
    ],
  },
];

export const ALL_SEARCHABLE_ARTICLES = EDITIONS_SECTIONS.flatMap((section) =>
  section.articles.map((article) => ({
    id: article.id,
    sectionId: section.id,
    sectionNumber: section.number,
    sectionTitle: section.title,
    title: article.title,
    summary: article.summary,
    subsection: article.subsection,
    featured: article.featured,
    keywords: article.keywords,
  }))
);
