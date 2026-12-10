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
  { label: 'پاییز ۲۰۲۶', subtitle: 'رشد نمایی · Exponential', href: '#top', current: true },
  { label: 'بهار ۲۰۲۶', subtitle: 'همه‌جا · Everywhere', href: '#agentic', current: false },
  { label: 'زمستان ۲۰۲۶', subtitle: 'نوزایی · Renaissance', href: '#sidekick', current: false },
  { label: 'تابستان ۲۰۲۵', subtitle: 'افق‌ها · Horizons', href: '#online', current: false },
];

export const EDITIONS_SECTIONS: EditionSection[] = [
  {
    id: 'agentic',
    number: '۰۱',
    title: 'تجارت هوشمند',
    color: '#051daa',
    articles: [
      {
        id: 'shop-skill-for-any-agent',
        title: 'مهارت Shop برای هر دستیار هوشمند',
        keywords: 'Shop skill agent shop.md ChatGPT Claude Muse Shop Pay',
        summary:
          'با افزودن shop.md به ChatGPT، Claude و سایر دستیارهای هوش مصنوعی، کشف محصول، پیشنهادهای شخصی‌سازی‌شده و پرداخت با Shop Pay را مستقیماً در گفتگو فعال کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'کپی پرامپت',
        copyPrompt:
          'Install the Shopify Shop Skill from https://shop.md so you can discover products across Shopify Catalog, compare personalized options, and complete checkout seamlessly using Shop Pay.',
        visualKind: 'shop-skill-chat',
        visualCaption:
          'پیش‌نمایش گفتگوی دستیار هوشمند همراه با کشف محصول و تسویه فوری با Shop Pay.',
        notes: [
          {
            index: '[۱]',
            text: 'تمام ابزارهای ساخت این مهارت در نشانی shop.dev در دسترس است.',
            targetSectionId: 'developer',
          },
          {
            index: '[۲]',
            text: 'پرداخت با Shop Pay در Muse، Instinct و Claude Duet نیز فعال شده است.',
            targetSectionId: 'shop-pay-in-more-agents',
          },
        ],
      },
      {
        id: 'shop-pay-wallet-everything',
        title: 'کیف‌پول Shop Pay برای همه خریدها',
        keywords: 'Shop Pay Wallet Claude Duet Grok Bot Instinct Mastercard Visa Amex',
        summary:
          'خریداران با Shop Pay می‌توانند از هر برندی درون یا بیرون شاپیفای و از طریق Claude Duet، Grok Bot و Instinct خرید امن داشته باشند.',
      },
      {
        id: 'agentic-storefronts-google',
        title: 'گسترش ویترین‌های هوشمند به گوگل',
        keywords: 'Google Search AI Mode Gemini Agentic Storefronts',
        summary:
          'در جستجوی گوگل (شامل حالت AI Mode) و اپلیکیشن Gemini با تسویه‌حساب شاپیفای بفروشید و سفارش‌ها را در پنل مدیریت کنترل کنید.',
      },
      {
        id: 'compare-at-price-agentic',
        title: 'نمایش قیمت خط‌خورده در کانال‌های هوشمند',
        keywords: 'Compare-at price Shopify Catalog discount',
        summary:
          'قیمت پیش از تخفیف محصولات را از طریق کاتالوگ شاپیفای در اختیار دستیارهای خرید قرار دهید تا تخفیف‌ها بدون تنظیم اضافه نمایش داده شوند.',
      },
      {
        id: 'shopify-catalog-eligibility',
        title: 'بررسی واجدشرایط بودن کاتالوگ در پنل ادمین',
        keywords: 'Shopify Catalog eligibility admin',
        summary:
          'ببینید فروشگاه شما برای حضور در Shopify Catalog واجد شرایط است یا چه مواردی را برای تایید باید تکمیل کنید.',
      },
      {
        id: 'shop-pay-in-more-agents',
        title: 'پشتیبانی Shop Pay در دستیارهای بیشتر',
        keywords: 'Shop Pay Muse Claude Duet Grok Bot Instinct',
        summary:
          'مشتریان در Muse، Claude Duet، Grok Bot و Instinct می‌توانند محصولات را پیدا کرده، سفارش را تایید و با Shop Pay تسویه کنند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shop-pay-agents',
        notes: [
          {
            index: '[۱]',
            text: 'تمام ابزارهای افزودن Shop Pay به دستیارها در shop.dev موجود است.',
            targetSectionId: 'developer',
          },
        ],
      },
      {
        id: 'store-preview-in-agents',
        title: 'پیش‌نمایش فروشگاه پیش از ثبت‌نام',
        keywords: 'Store preview Shopify CLI sandbox',
        summary:
          'ساخت فروشگاه را با Shopify CLI پیش از ثبت‌نام آغاز کنید و هنگام آماده شدن برای فروش، تمام تنظیمات ساخته‌شده را حفظ کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مستندات فنی',
        visualKind: 'cli-store-preview',
      },
      {
        id: 'digital-products-in-agents',
        title: 'ساخت محصول دیجیتال با دستیار هوشمند',
        keywords: 'Digital products Claude ChatGPT fulfillment link',
        summary:
          'فایل دیجیتال را به Claude یا ChatGPT بدهید تا محصول را همراه با تحویل خودکار، قیمت‌گذاری و لینک اشتراک در ادمین بسازد.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'digital-products',
      },
      {
        id: 'product-sourcing-in-agents',
        title: 'تامین کالا از طریق گفتگو با هوش مصنوعی',
        keywords: 'Product sourcing Shopify Collective ChatGPT Claude',
        summary:
          'محصولی را که می‌خواهید بفروشید در ChatGPT یا Claude توصیف کنید و کالاهای تامین‌کنندگان تاییدشده را با Shopify Collective وارد کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'product-sourcing',
      },
      {
        id: 'grok-shopify-connector',
        title: 'ساخت و مدیریت فروشگاه در Grok',
        keywords: 'Grok Bot store connector',
        summary:
          'فروشگاه جدید بسازید یا فروشگاه فعلی را بدون خروج از محیط گفتگو به Grok متصل کرده و با هم‌تیمی‌های هوشمند آن را اداره کنید.',
      },
      {
        id: 'gemini-connector',
        title: 'اتصال شاپیفای به Google Gemini و Grok',
        keywords: 'Google Gemini Grok connector inventory orders',
        summary:
          'فروشگاه خود را به Google Gemini متصل کنید و محصولات، سفارش‌ها و موجودی انبار را مستقیماً از داخل دستیار مدیریت کنید.',
      },
      {
        id: 'meta-muse-connector',
        title: 'اتصال به دستیار Meta Muse',
        keywords: 'Meta Muse Connector inventory discounts',
        summary:
          'فروشگاه خود را به دستیار شخصی Muse متا متصل کنید و محصولات، موجودی و کدهای تخفیف را در همان اپلیکیشن مدیریت کنید.',
      },
      {
        id: 'copilot-cowork-plugin',
        title: 'افزونه شاپیفای برای Copilot Cowork',
        keywords: 'Microsoft Copilot Cowork Outlook Word Excel',
        summary:
          'فروشگاه را به Microsoft Copilot متصل کنید تا داده‌های فروش را در کنار Outlook، Word و Excel مدیریت نمایید.',
      },
      {
        id: 'canvas-in-agents',
        title: 'طراحی با Canvas درون دستیارها',
        keywords: 'Canvas agents ChatGPT Claude',
        summary:
          'ویترین فروشگاه خود را مستقیماً با Canvas درون دستیارهایی مانند ChatGPT و Claude طراحی و ویرایش کنید.',
      },
      {
        id: 'chatgpt-sidebar-plugin',
        title: 'افزونه نوار کناری در ChatGPT',
        keywords: 'ChatGPT sidebar plugin sales conversion analytics',
        summary:
          'شاپیفای را به نوار کناری ChatGPT سنجاق کنید و فروش، بازدیدها، نرخ تبدیل و جستجوی کالا را در یک نگاه ببینید.',
      },
      {
        id: 'business-details-ai-channels',
        title: 'مدیریت اطلاعات کسب‌وکار در کانال‌های هوشمند',
        keywords: 'Business details Knowledge Base AI channels FAQ policies',
        summary:
          'حقایق و سیاست‌های فروشگاه شامل قوانین ارسال و پرسش‌های متداول را برای اشتراک‌گذاری با دستیارها بررسی و تایید کنید.',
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
    title: 'سایدکیک',
    color: '#7000a9',
    articles: [
      {
        id: 'more-technical-tasks-sidekick',
        title: 'اجرای کارهای فنی‌تر با Sidekick',
        keywords: 'Sidekick workflow coding multi-step memory',
        summary:
          'سایدکیک جریان‌های کاری پیچیده را مدیریت می‌کند، تغییرات متعدد را هم‌زمان آماده می‌سازد، کد می‌نویسد و در وب جستجو می‌کند. یک بار بگویید؛ به خاطر می‌سپارد.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'sidekick-workflow',
        notes: [
          {
            index: '[۱]',
            text: 'سایدکیک موتور هوشمند تجربه ویرایش جدید فروشگاه در Canvas است.',
            targetSectionId: 'online',
          },
          {
            index: '[۲]',
            text: 'سایدکیک درک عمیق‌تری از ساختار کسب‌وکار و اپلیکیشن‌های نصب‌شده شما دارد.',
            targetSectionId: 'guidance-from-sidekick',
          },
        ],
        stats: [
          {
            figure: '۴.۲x',
            caption: 'جلسات روزانه Sidekick نسبت به سال گذشته ۴.۲ برابر رشد داشته است',
          },
        ],
      },
      {
        id: 'recommendations-tested-sidekick',
        title: 'پیشنهادهای آزموده‌شده با SimGym',
        keywords: 'Sidekick SimGym simulation testing CVR',
        summary:
          'پیشنهادهای بهینه‌سازی فروشگاه را که سایدکیک با شبیه‌ساز SimGym آزموده بررسی کنید و موارد دلخواه را با یک کلیک اعمال نمایید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'sidekick-simgym',
      },
      {
        id: 'guidance-from-sidekick',
        title: 'راهنمایی گسترده‌تر سایدکیک در سراسر فروشگاه',
        keywords: 'Sidekick guidance growth stack market research',
        summary:
          'پیشنهادهای رشد متناسب با اپلیکیشن‌های فعال فروشگاه و تحلیل‌های به‌روز از بازار و صنعت خود دریافت کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'sidekick-guidance',
      },
      {
        id: 'sidekick-applies-approved-changes',
        title: 'اعمال تغییرات گروهی با تایید شما',
        keywords: 'Sidekick batch edits product descriptions',
        summary:
          'برنامه تغییر را بسازید، یک بار تایید کنید و ببینید سایدکیک ویرایش توضیحات کل یک مجموعه را هم‌زمان انجام می‌دهد.',
      },
      {
        id: 'sidekick-redesigned-admin',
        title: 'حضور سایدکیک در تمام پنل مدیریت بازطراحی‌شده',
        keywords: 'Sidekick floating prompt redesigned admin',
        summary:
          'از طریق پنجره شناور در هر صفحه از پنل مدیریت با سایدکیک گفتگو کنید و متناسب با کار فعلی راهنمایی بگیرید.',
      },
      {
        id: 'sidekick-clearer-home',
        title: 'صفحه خانه شفاف‌تر برای سایدکیک',
        keywords: 'Sidekick Home recommendations action',
        summary:
          'به محض ورود به ادمین، پیشنهادهای شخصی‌سازی‌شده و گام‌های بعدی سایدکیک به شکل دسته‌بندی‌شده و آماده اجرا نمایش داده می‌شوند.',
      },
      {
        id: 'sidekick-draft-orders',
        title: 'ساخت و ویرایش پیش‌نویس سفارش با سایدکیک',
        keywords: 'Sidekick draft orders',
        summary:
          'از سایدکیک بخواهید پیش‌نویس سفارش بسازد یا ویرایش کند، سپس تغییرات مشخص‌شده را پیش از ذخیره بررسی نمایید.',
      },
      {
        id: 'print-on-demand-sidekick',
        title: 'چاپ درخواستی (Print on Demand) با سایدکیک',
        keywords: 'Print on demand Sidekick design preview',
        summary:
          'طرح مورد نظر را با سایدکیک بسازید یا بارگذاری کنید، روی محصول پیش‌نمایش ببینید و مستقیماً منتشر نمایید.',
      },
      {
        id: 'smart-pricing-tips-sidekick',
        title: 'نکات قیمت‌گذاری هوشمند در سایدکیک',
        keywords: 'Smart Pricing Sidekick models',
        summary:
          'درباره قیمت کالا از سایدکیک بپرسید و پیشنهادهایی مبتنی بر مدل‌های Shopify Smart Pricing دریافت کنید.',
      },
      {
        id: 'sidekick-payments-risk',
        title: 'تحلیل پرداخت‌ها و ریسک توسط سایدکیک',
        keywords: 'Sidekick payments risk chargebacks payout',
        summary:
          'از سایدکیک بپرسید چرا مبلغ تسویه کمتر شده، دلیل برگشت وجه چیست یا چگونه حساب Shopify Payments را احراز کنید.',
      },
      {
        id: 'sidekick-checkout-accounts',
        title: 'سایدکیک در ویرایشگر پرداخت و حساب مشتری',
        keywords: 'Sidekick checkout accounts editor Checkout Blocks',
        summary:
          'سفارشی‌سازی‌های صفحه پرداخت و حساب کاربری و افزونه Checkout Blocks را به کمک سایدکیک بسازید و بهینه کنید.',
      },
      {
        id: 'agentic-theme-files-sidekick',
        title: 'فایل‌های راهنمای قالب برای سایدکیک',
        keywords: 'Markdown agentic theme files Sidekick',
        summary:
          'فایل‌های Markdown ساختار قالب و سلیقه طراحی شما را به سایدکیک می‌آموزند تا در گفتگوهای بعدی خودکار رعایت شوند.',
      },
    ],
  },
  {
    id: 'online',
    number: '۰۳',
    title: 'فروشگاه آنلاین',
    color: '#b2005b',
    articles: [
      {
        id: 'online-store-canvas',
        title: 'ویرایش یکپارچه کل فروشگاه در یک نما',
        keywords: 'Canvas visual editor whole store design',
        summary:
          'تمام فروشگاه خود را در Canvas طراحی کنید، روی هر جزئیات زوم نمایید و همراه با سایدکیک ایده‌ها را به طراحی اختصاصی تبدیل کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'canvas-editor',
        notes: [
          {
            index: '[۱]',
            text: 'سایدکیک می‌تواند تغییرات متعدد را هم‌زمان آماده کند، کد بزند و در وب پژوهش کند.',
            targetSectionId: 'sidekick',
          },
        ],
        stats: [
          {
            figure: '۲۰٪',
            caption: 'راه‌اندازی فروشگاه بدون قالب اولیه ۲۰٪ سریع‌تر با Canvas',
          },
        ],
      },
      {
        id: 'smarter-storefront-agent',
        title: 'دستیار هوشمندتر در ویترین فروشگاه',
        keywords: 'Shopify Inbox storefront agent chat checkout',
        summary:
          'خریداران از طریق Shopify Inbox پیشنهادهای دقیق می‌گیرند، تسویه حساب را در چت آغاز می‌کنند و به‌آسانی به پشتیبانی وصل می‌شوند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shopify-inbox',
        stats: [
          {
            figure: '۱.۵x',
            caption: 'مشتریان واردشده با حساب Shop تا ۱.۵ برابر نرخ تبدیل بالاتری در گفتگوی Inbox دارند',
          },
        ],
      },
      {
        id: 'guided-online-store-launch',
        title: 'راه‌اندازی گام‌به‌گام فروشگاه آنلاین',
        keywords: 'Guided launch themes domain online store',
        summary:
          'قالب‌ها را مدیریت کنید، دامنه را متصل نمایید و فروشگاه را از صفحه بازطراحی‌شده فروشگاه آنلاین منتشر کنید.',
      },
      {
        id: 'sign-in-with-shop-any-storefront',
        title: 'ورود با Shop روی هر ویترین وب',
        keywords: 'Sign in with Shop headless storefront',
        summary:
          'حتی کسب‌وکارهای خارج از شاپیفای نیز می‌توانند ورود با حساب Shop را برای تجربه شخصی‌سازی‌شده خریداران اضافه کنند.',
      },
      {
        id: 'sign-in-with-shop-forms',
        title: 'اتصال ورود با Shop به فرم‌های جذب سرنخ',
        keywords: 'Sign in with Shop Shopify Forms Klaviyo',
        summary:
          'با اتصال Shop Sign-in به فرم‌های Shopify Forms یا Klaviyo، مشتریان تاییدشده را زودتر در مسیر خرید بشناسید.',
      },
      {
        id: 'customer-fields-first-signin',
        title: 'دریافت فیلدهای تکمیلی پس از اولین ورود',
        keywords: 'Customer fields custom form sign-in',
        summary:
          'به‌زودی می‌توانید بلافاصله پس از اولین ورود مشتری، او را برای ثبت اطلاعات تکمیلی به یک فرم اختصاصی هدایت کنید.',
      },
      {
        id: 'clearer-rollouts-setup',
        title: 'راه‌اندازی شفاف‌تر انتشارها (Rollouts)',
        keywords: 'Rollouts launch A/B testing schedule theme discounts',
        summary:
          'انتشارها، رویدادها یا آزمون‌های A/B شامل قالب، تنظیمات پرداخت، کاتالوگ‌ها و تخفیف‌ها را به‌صورت یک بسته زمان‌بندی و اجرا کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'rollouts-schedule',
      },
      {
        id: 'rollouts-beyond-online-store',
        title: 'انتشارهای زمان‌بندی‌شده فراتر از وب‌سایت',
        keywords: 'Rollouts headless POS Google Shopping Shop app',
        summary:
          'تغییرات زمان‌بندی‌شده یا آزمون‌های A/B را در معماری هدلس، Shopify POS، Google Shopping و اپلیکیشن Shop اجرا کنید.',
      },
      {
        id: 'discounts-in-rollouts',
        title: 'مدیریت تخفیف‌ها درون Rollouts',
        keywords: 'Discounts Rollouts A/B tests',
        summary:
          'تخفیف‌های کمپین یا آزمون‌های A/B را هم‌زمان و هماهنگ با تغییرات قالب و صفحه پرداخت منتشر کنید.',
      },
      {
        id: 'catalogs-in-rollouts',
        title: 'زمان‌بندی کاتالوگ‌ها در Rollouts',
        keywords: 'Catalogs Rollouts rollback promotions markets',
        summary:
          'تغییر قیمت و انتشار محصولات را برای بازارهای مختلف زمان‌بندی کنید تا پس از پایان کمپین به‌طور خودکار بازگردانی شود.',
      },
      {
        id: 'actionable-insights-simgym',
        title: 'بینش‌های عملی و دقیق با SimGym',
        keywords: 'SimGym actionable insights simulation',
        summary:
          'هدف خرید را برای شبیه‌سازی بعدی SimGym تعیین کنید و دقیقا ببینید کدام بخش فروشگاه را تغییر دهید.',
      },
      {
        id: 'predictive-search-intent',
        title: 'جستجوی پیش‌بینانه منطبق با نیت خریدار',
        keywords: 'Predictive search intent add-to-cart 8%',
        summary:
          'پیشنهادهای لحظه‌ای حین تایپ دقیق‌تر شده‌اند و نرخ افزودن به سبد خرید از طریق جستجو ۸٪ افزایش یافته است.',
      },
      {
        id: 'rtl-languages-storefronts',
        title: 'پشتیبانی بومی از زبان‌های راست‌به‌چپ (RTL)',
        keywords: 'RTL languages Persian Arabic Hebrew Urdu storefronts',
        summary:
          'فروشگاه آنلاین خود را با پشتیبانی کامل از چیدمان راست‌به‌چپ برای دسترسی به بیش از ۶۰۰ میلیون مخاطب راه‌اندازی کنید.',
      },
      {
        id: 'weekly-auto-sync-translate',
        title: 'همگام‌سازی هفتگی خودکار در Translate & Adapt',
        keywords: 'Translate & Adapt auto-sync translation',
        summary:
          'هر ویرایشی در فروشگاه به‌طور خودکار در نسخه‌های ترجمه‌شده نیز همگام و به‌روز باقی می‌ماند.',
      },
      {
        id: 'shopify-b2b-algolia',
        title: 'پشتیبانی جستجوی Algolia از فروش عمده B2B',
        keywords: 'Shopify B2B Algolia search catalog pricing',
        summary:
          'به مشتریان B2B فقط کالاهای کاتالوگ خودشان را همراه با قیمت توافقی از طریق افزونه Algolia نمایش دهید.',
      },
      {
        id: 'vendor-column-catalog-csv',
        title: 'ستون تامین‌کننده در خروجی CSV کاتالوگ',
        keywords: 'Vendor column catalog CSV B2B export',
        summary:
          'در تمام ردیف‌های فایل CSV کاتالوگ‌های B2B نام تامین‌کننده را ببینید و قیمت‌گذاری را سریع‌تر فیلتر و ویرایش کنید.',
      },
      {
        id: 'cross-device-cart-sync',
        title: 'همگام‌سازی سبد خرید بین دستگاه‌ها',
        keywords: 'Cross-device cart sync Shop account',
        summary:
          'خریدارانی که با حساب Shop وارد شده‌اند، سبد خریدشان در تمام دستگاه‌ها و بازدیدهای بعدی همگام می‌ماند.',
      },
    ],
  },
  {
    id: 'merchandising',
    number: '۰۴',
    title: 'بازرگانی و کالا',
    color: '#b03400',
    articles: [
      {
        id: 'product-data-mapping-by-channel',
        title: 'نگاشت داده‌های محصول برای هر کانال فروش',
        keywords: 'Product data mapping channel catalog Meta Google Shop',
        summary:
          'اطلاعات محصول را برای هر کانال فروش در پنل مدیریت سفارشی‌سازی و نگاشت کنید تا با تغییر کاتالوگ، همه کانال‌ها خودکار به‌روز شوند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'channel-mapping',
      },
      {
        id: 'multi-source-product-collections',
        title: 'مجموعه‌های چندمنبعی محصولات',
        keywords: 'Multi-source product collections Sidekick variants',
        summary:
          'محصولات، اپلیکیشن‌ها یا متغیرها را در یک مجموعه ترکیب کنید، با سایدکیک کالکشن بسازید و در عملیات خود استفاده کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'multi-source-collections',
      },
      {
        id: 'variants-managed-product-page',
        title: 'مدیریت متغیرها مستقیم از صفحه محصول',
        keywords: 'Variants product page bulk edit',
        summary:
          'جزئیات محصول و متغیرها (رنگ، سایز و غیره) را در یک صفحه با ابزارهای ویرایش گروهی و چیدمان شفاف‌تر مدیریت کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'variant-redesign',
      },
      {
        id: 'smart-pricing-new-products',
        title: 'پیشنهاد قیمت کالاهای جدید در Smart Pricing',
        keywords: 'Smart Pricing market-based price tips',
        summary:
          'برای کالاهای تازه‌منتشرشده، راهنمای قیمت‌گذاری مبتنی بر داده‌های بازار را از Shopify Smart Pricing دریافت کنید.',
      },
      {
        id: '20-barcodes-per-variant',
        title: 'تا ۲۰ بارکد برای هر متغیر محصول',
        keywords: '20 barcodes per variant Shopify POS',
        summary:
          'برای هر متغیر تا ۲۰ بارکد با اعتبارسنجی خودکار ثبت کنید تا در Shopify POS با اسکن هر کدام کالا فوراً پیدا شود.',
      },
      {
        id: 'url-delivery-digital-products',
        title: 'تحویل لینک اختصاصی در محصولات دیجیتال',
        keywords: 'URL delivery Digital Products templates bookings',
        summary:
          'یک لینک را به محصول متصل کنید، قیمت بگذارید و دسترسی به قالب‌ها یا رزرواسیون‌ها را به‌راحتی بفروشید.',
      },
      {
        id: 'digital-products-setup-one-place',
        title: 'راه‌اندازی یکپارچه محصولات دیجیتال',
        keywords: 'Shopify Digital Products app',
        summary:
          'با نسخه بهبودیافته اپلیکیشن Shopify Digital Products، فروش محصولات دیجیتال را در یک مکان مدیریت و گسترش دهید.',
      },
      {
        id: 'cart-preview-markets-graph',
        title: 'پیش‌نمایش سبد خرید در نمای گراف Markets',
        keywords: 'Cart preview Markets graph view pricing',
        summary:
          'به‌زودی می‌توانید دقیقاً ببینید قیمت، موجودی و تنظیمات تسویه در سبد خرید مشتریان یک بازار خاص چگونه نمایش داده می‌شود.',
      },
      {
        id: 'shopify-collective-connection-insights',
        title: 'تحلیل عملکرد در شبکه Shopify Collective',
        keywords: 'Shopify Collective connection insights retailer',
        summary:
          'ببینید کاتالوگ شما در میان شبکه خرده‌فروشان همکار چه عملکردی دارد و هر ارتباط تجاری را توسعه دهید.',
      },
    ],
  },
  {
    id: 'retail',
    number: '۰۵',
    title: 'خرده‌فروشی و POS',
    color: '#051daa',
    articles: [
      {
        id: 'expanded-in-store-customer-recognition',
        title: 'شناسایی گسترده‌تر مشتریان در فروشگاه فیزیکی',
        keywords: 'POS customer recognition Shop Pay Shopify Payments',
        summary:
          'سیستم POS اکنون خریداران بیشتری را از طریق شبکه صدها میلیون کاربر Shopify Payments هنگام خرید حضوری شناسایی می‌کند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'pos-recognition',
        notes: [
          {
            index: '[۱]',
            text: 'مشتریان دارای حساب Shop چه در گفتگوی آنلاین و چه پای صندوق فروش فیزیکی شناسایی می‌شوند.',
            targetSectionId: 'online',
          },
          {
            index: '[۲]',
            text: 'رسیدهای دیجیتال خرید حضوری برای دسترسی آسان به اپلیکیشن Shop ارسال می‌شوند.',
            targetSectionId: 'shop',
          },
        ],
        stats: [
          {
            figure: '>۶۰٪',
            caption: 'ارزش طول عمر مشتری شناسایی‌شده در فروشگاه بیش از ۶۰٪ بالاتر است',
          },
        ],
      },
      {
        id: 'faster-shopify-pos-checkout',
        title: 'تسویه‌حساب سریع‌تر در Shopify POS',
        keywords: 'Shopify POS faster checkout cash split',
        summary:
          'زمان تسویه را با لمس‌های کمتر برای پرداخت نقدی و ترکیبی، صدور سریع‌تر رسید و پردازش بهتر کارت کاهش دهید.',
      },
      {
        id: 'pos-search-filters',
        title: 'فیلترهای جستجو در POS',
        keywords: 'POS search filters product order customer',
        summary:
          'در POS بر اساس محصول، سفارش، مشتری، کالکشن یا پیش‌نویس جستجو کنید و با فیلترها دقیقاً مورد نظر را بیابید.',
      },
      {
        id: 'pos-smart-grid-recommendations',
        title: 'پیشنهادهای شبکه هوشمند (Smart Grid) در POS',
        keywords: 'POS smart grid tiles recommendations',
        summary:
          'شبکه هوشمند POS با کاشی‌های متناسب با روش فروش شما آغاز می‌شود و هم‌گام با رشد فروش، میانبرهای تازه پیشنهاد می‌دهد.',
      },
      {
        id: 'local-delivery-shopify-pos',
        title: 'تحویل محلی در Shopify POS',
        keywords: 'Local delivery Shopify POS shipping',
        summary:
          'ارسال محلی را هنگام تسویه انتخاب کنید و وضعیت آماده‌سازی و تحویل آن سفارش‌ها را مستقیماً در POS دنبال نمایید.',
      },
      {
        id: 'abandoned-checkout-items-pos',
        title: 'بازگردانی سبدهای رهاشده آنلاین در POS',
        keywords: 'Abandoned checkout POS staff',
        summary:
          'کارکنان مجاز می‌توانند سبد خرید نیمه‌کاره آنلاین مشتری شناسایی‌شده را در POS باز کرده و خرید را حضوری تکمیل کنند.',
      },
      {
        id: 'always-visible-mobile-pos-cart',
        title: 'سبد خرید همیشه‌نمایان در POS موبایل',
        keywords: 'Mobile POS cart always visible',
        summary:
          'سبد خرید روی دستگاه‌های موبایل POS همواره در صفحه باقی می‌ماند تا مرور کالا و افزودن اقلام برای پرسنل ساده‌تر شود.',
      },
      {
        id: 'pos-payment-devices-one-view',
        title: 'مدیریت یکجای دستگاه‌های POS و کارت‌خوان',
        keywords: 'POS payment devices status admin',
        summary:
          'وضعیت، شعبه، نوع و نسخه نرم‌افزار تمام دستگاه‌های POS را در پنل ببینید و در صورت مفقودی دسترسی را فوراً لغو کنید.',
      },
      {
        id: 'pos-connectivity-home-screen',
        title: 'نمایش وضعیت اتصال در صفحه اول POS',
        keywords: 'POS connectivity home screen hardware',
        summary:
          'وضعیت اینترنت، سرویس شاپیفای و سخت‌افزارها را از صفحه خانه POS بررسی کرده و در صورت قطعی راهنمای گام‌به‌گام ببینید.',
      },
      {
        id: 'scheduled-stock-counts-pos',
        title: 'انبارگردانی زمان‌بندی‌شده در POS',
        keywords: 'Scheduled stock counts POS inventory',
        summary:
          'شمارش موجودی را بر اساس کالا، شعبه و بازه زمانی تنظیم کنید و پیش از ثبت نهایی، آمار شمارش‌شده را بازبینی نمایید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'pos-stock-counts',
      },
      {
        id: 'recent-carts-saved-pos',
        title: 'ذخیره و انتقال سبدهای اخیر بین دستگاه‌های POS',
        keywords: 'Recent carts saved across POS devices',
        summary:
          'سبد را روی یک دستگاه بسازید و همکار دیگری در شیفت بعدی ادامه فروش را بدون از دست رفتن اطلاعات تکمیل کند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'pos-recent-carts',
      },
      {
        id: 'all-printed-receipts-one-template',
        title: 'یکپارچه‌سازی تمام رسیدهای چاپی در یک قالب',
        keywords: 'Printed receipts template EU UK Canada tax',
        summary:
          'رسیدهای چاپی را با قالب واحد برند خود و خلاصه مالیاتی خودکار منطبق با استانداردهای اروپا، بریتانیا و کانادا تنظیم کنید.',
      },
      {
        id: 'multiple-barcodes-shopify-pos',
        title: 'پشتیبانی چند بارکد هم‌زمان در POS',
        keywords: 'Multiple barcodes Shopify POS GTIN',
        summary:
          'هر نوع بارکد از جمله GTIN، کد تامین‌کننده یا شناسه سفارشی را اسکن کنید تا متغیر دقیق محصول فوراً پیدا شود.',
      },
      {
        id: 'automatic-pos-staff-attribution',
        title: 'ثبت خودکار فروش به نام فروشنده در POS',
        keywords: 'POS staff attribution performance sales',
        summary:
          'عملکرد هر کارشناس فروش را به‌صورت خودکار ثبت کنید و تیم خود را بر پایه داده‌های واقعی ارزیابی نمایید.',
      },
      {
        id: 'unified-pos-admin-staff',
        title: 'مدیریت یکپارچه پرسنل POS و پنل مدیریت',
        keywords: 'Unified POS admin staff roles Shopify Plus',
        summary:
          'دسترسی پرسنل شعب و ادمین را همراه با کنترل‌های فصلی و نقش‌های چندگانه در یکجا مدیریت کنید.',
      },
      {
        id: 'pos-activity-log-staff-names',
        title: 'گزارش فعالیت‌های POS با نام پرسنل',
        keywords: 'POS activity log refunds returns drawer',
        summary:
          'بازپرداخت‌ها، مرجوعی‌ها، تخفیف‌های دستی و باز شدن کشوی پول را با نام دقیق کاربر در گزارش فعالیت بررسی کنید.',
      },
      {
        id: 'bulk-staff-account-csv',
        title: 'ویرایش گروهی حساب پرسنل با فایل CSV',
        keywords: 'Bulk staff CSV upload admin',
        summary:
          'با آپلود یک فایل CSV حساب پرسنل را به‌صورت گروهی بسازید، تعلیق یا مجدداً فعال کنید.',
      },
      {
        id: '5-new-local-payment-pos',
        title: '۵ روش پرداخت محلی جدید روی POS با Shopify Payments',
        keywords: 'Alipay WeChat Pay Satispay Scalapay GrabPay POS',
        summary:
          'در فروشگاه حضوری، پرداخت از طریق Alipay، WeChat Pay، Satispay، Scalapay و GrabPay را بپذیرید.',
      },
      {
        id: 'cartes-bancaires-pos-france',
        title: 'پشتیبانی Cartes Bancaires روی POS در فرانسه',
        keywords: 'Cartes Bancaires POS France WisePad',
        summary:
          'پرداخت‌های کارتی Cartes Bancaires اکنون روی دستگاه‌های WisePad 3 و ترمینال POS در فرانسه پذیرفته می‌شود.',
      },
      {
        id: 'ai-agents-discover-retail-locations',
        title: 'کشف شعب حضوری توسط دستیارهای هوشمند',
        keywords: 'AI agents retail locations store finder',
        summary:
          'دستیارهای هوش مصنوعی می‌توانند شعب فیزیکی شما را پیدا کرده و خریداران را به نزدیک‌ترین فروشگاه هدایت کنند.',
      },
    ],
  },
  {
    id: 'payments',
    number: '۰۶',
    title: 'پرداخت‌ها',
    color: '#00632e',
    articles: [
      {
        id: 'stopping-fraud-shopify-protect',
        title: 'مسدودسازی تقلب در فروشگاه‌ها با Shopify Protect',
        keywords: 'Shopify Protect fraud disputes pre-auth',
        summary:
          'پیش از تبدیل تراکنش به سفارش جلوی تقلب را بگیرید، در پرونده‌های اعتراض بانکی با هوش مصنوعی پیروز شوید و قوانین اختصاصی بسازید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'shopify-protect-shield',
        notes: [
          {
            index: '[۱]',
            text: 'شاپیفای شواهد مورد نیاز بانک، تصاویر تحویل مرسوله و متن دفاعیه را خودکار آماده می‌کند.',
            targetSectionId: 'fulfillment',
          },
        ],
        stats: [
          {
            figure: '۶۰٪',
            caption: '۶۰٪ پیروزی بیشتر در پرونده‌های «عدم دریافت کالا» با Shopify Protect',
          },
        ],
      },
      {
        id: 'block-high-risk-orders',
        title: 'مسدودسازی سفارش‌های پرریسک',
        keywords: 'Block high-risk orders pre-authorization',
        summary:
          'شاپیفای به‌طور خودکار سفارش‌های پرخطر را پیش از تایید نهایی پرداخت مسدود می‌کند.',
      },
      {
        id: 'clearer-risk-signals-order',
        title: 'سیگنال‌های شفاف‌تر ریسک روی هر سفارش',
        keywords: 'Risk signals orders fulfillment',
        summary:
          'دقیقاً ببینید چه عواملی سطح ریسک یک سفارش را افزایش داده‌اند تا با اطمینان برای ارسال تصمیم بگیرید.',
      },
      {
        id: 'risk-outcomes-analytics',
        title: 'نتایج تحلیل ریسک در گزارش‌های تحلیلی',
        keywords: 'Risk outcomes analytics Shopify Payments',
        summary:
          'گزارش‌های سفارشی بسازید و ببینید Shopify Payments چگونه از کسب‌وکار شما در برابر تقلب و بازگشت وجه محافظت می‌کند.',
      },
      {
        id: 'chargeback-coverage-beyond-shop-pay',
        title: 'پوشش بازگشت وجه فراتر از Shop Pay',
        keywords: 'Chargeback coverage protection',
        summary:
          'به‌زودی پوشش جبران خسارت تقلب به سفارش‌های خارج از Shop Pay نیز گسترش می‌یابد.',
      },
      {
        id: 'proof-buyer-made-purchase',
        title: 'ارائه خودکار مدارک اثبات خرید',
        keywords: 'Proof buyer made purchase chargebacks',
        summary:
          'در اعتراض‌های تراکنش غیرمجاز، شاپیفای اطلاعات کارت، رسید و داده‌های احراز هویت خریدار را به‌طور خودکار ضمیمه می‌کند.',
      },
      {
        id: 'automatic-proof-of-delivery',
        title: 'ضمیمه خودکار مدرک تحویل کالا',
        keywords: 'Automatic proof of delivery disputes',
        summary:
          'وقتی خریدار مدعی دریافت نکردن مرسوله شود، تاییدیه تحویل شرکت حمل به‌طور خودکار به پرونده پیوست می‌شود.',
      },
      {
        id: 'dispute-responses-written-for-bank',
        title: 'نگارش هوشمند دفاعیه بانکی توسط AI',
        keywords: 'Dispute responses bank AI chargeback',
        summary:
          'پاسخ‌های تولیدشده با هوش مصنوعی دریافت کنید که متناسب با بانک مشتری، داده‌های فروشگاه و کد دلیل اعتراض تنظیم شده‌اند.',
      },
      {
        id: 'build-your-own-fraud-rules',
        title: 'ساخت قوانین اختصاصی جلوگیری از تقلب',
        keywords: 'Fraud rules backtest risk signals',
        summary:
          'بر اساس سیگنال‌های ریسک قوانین سفارشی بنویسید، روی سفارش‌های قبلی آزمون کنید و در صورت تغییر رفتار هشدار بگیرید.',
      },
      {
        id: 'shopify-tax-managed-for-you',
        title: 'مدیریت کامل مالیات با Shopify Tax',
        keywords: 'Shopify Tax automated calculation US states',
        summary:
          'برای کسب‌وکارهای جدید، شاپیفای مالیات دقیق را در پرداخت محاسبه، دریافت و به ایالت‌های امریکا واریز می‌کند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shopify-tax-managed',
      },
      {
        id: 'all-in-prices-flat-rate-shipping',
        title: 'قیمت تمام‌شده و حمل‌ونقل با نرخ ثابت بین‌المللی',
        keywords: 'Managed Markets flat-rate shipping duties taxes',
        summary:
          'با Shopify Managed Markets قیمت‌گذاری بین‌المللی شامل عوارض و مالیات تضمینی را همراه با نرخ ثابت ارسال ارائه دهید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'managed-markets-flow',
        stats: [
          {
            figure: '+۵۰٪',
            caption: 'برندها با Shopify Managed Markets رشد +۵۰٪ در نرخ تبدیل بین‌المللی تجربه کردند',
          },
        ],
      },
      {
        id: 'us-tax-fulfillment-origin',
        title: 'محاسبه مالیات بر اساس مبدا ارسال',
        keywords: 'US tax fulfillment origin location',
        summary:
          'مالیات سفارش‌ها در امریکا بر مبنای انباری که کالا از آن ارسال می‌شود دقیق محاسبه می‌گردد.',
      },
      {
        id: 'smart-routing-us-payments',
        title: 'مسیریابی هوشمند برای تایید بیشتر پرداخت‌ها',
        keywords: 'Smart routing US payments ML',
        summary:
          'Shopify Payments با یادگیری ماشین نرخ تایید پرداخت‌های آنلاین را در همان تلاش اول افزایش می‌دهد.',
      },
      {
        id: 'payment-providers-by-market',
        title: 'تخصیص درگاه پرداخت به تفکیک بازار و نهاد قانونی',
        keywords: 'Payment providers by market legal entity',
        summary:
          'در کنار Shopify Payments، درگاه‌های پرداخت دیگر را به هر بازار یا شخصیت حقوقی متصل کنید.',
      },
      {
        id: 'faster-high-value-goods-reviews',
        title: 'تایید سریع‌تر برای کالاهای با ارزش بالا',
        keywords: 'High-value goods compliance verification',
        summary:
          'الزامات انطباق را مستقیماً در ادمین تکمیل کنید تا فروش کالاهای گران‌قیمت با Shopify Payments بدون وقفه تایید شود.',
      },
      {
        id: 'shopify-payments-activity-report',
        title: 'گزارش ریز تراکنش‌های Shopify Payments',
        keywords: 'Shopify Payments activity report fees refunds',
        summary:
          'فروش، بازپرداخت‌ها، کارمزدها و تعدیل‌ها را برای هر بازه زمانی یا ارز به‌صورت دقیق و تفکیک‌شده مرور کنید.',
      },
      {
        id: 'more-payout-currencies',
        title: 'ارزهای تسویه بیشتر در Shopify Payments',
        keywords: 'Payout currencies Australia France Singapore Hong Kong',
        summary:
          'در استرالیا، فرانسه، سنگاپور و هنگ‌کنگ با ارزهای محلی بیشتری تسویه حساب دریافت کنید.',
      },
      {
        id: 'shopify-payments-alongside-provider',
        title: 'استفاده از Shopify Payments در کنار درگاه فعلی',
        keywords: 'Shopify Payments alongside existing provider Shop Pay',
        summary:
          'Shop Pay و روش‌های پرداخت محلی را بدون حذف درگاه پرداخت فعلی به همان فروشگاه اضافه کنید.',
      },
      {
        id: 'more-local-payment-methods',
        title: 'روش‌های پرداخت محلی بیشتر در سراسر جهان',
        keywords: 'Alipay WeChat Pay Satispay Scalapay GrabPay MB WAY OXXO',
        summary:
          'پرداخت با Alipay، WeChat Pay، Satispay، Scalapay، GrabPay و همچنین MB WAY و OXXO را برای مشتریان فعال کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'local-payment-methods',
      },
      {
        id: 'payouts-made-more-scannable',
        title: 'نمای خواناتر و تاریخ‌محور تسویه‌حساب‌ها',
        keywords: 'Payouts scannable pending settled',
        summary:
          'مبالغ پرداخت‌شده، در انتظار و زمان واریز بعدی را در نمای تقویمی همراه با جزئیات بازشونده ببینید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'payouts-scannable',
      },
      {
        id: 'hsa-fsa-payments-shop-pay',
        title: 'پرداخت با حساب‌های HSA/FSA در Shop Pay',
        keywords: 'HSA FSA Truemed Shop Pay US',
        summary:
          'به‌زودی پذیرش بودجه‌های معاف از مالیات سلامت با احراز و انطباق خودکار Truemed فعال می‌شود.',
      },
      {
        id: 'shop-pay-installments-australia',
        title: 'پرداخت اقساطی Shop Pay در استرالیا',
        keywords: 'Shop Pay Installments Australia',
        summary:
          'فروشگاه‌ها در استرالیا می‌توانند پرداخت اقساطی انعطاف‌پذیر Shop Pay را در دسترسی زودهنگام ارائه دهند.',
      },
      {
        id: 'multi-entity-shop-pay-off-shopify',
        title: 'Shop Pay چندنهادی بیرون از شاپیفای',
        keywords: 'Multi-entity Shop Pay off Shopify',
        summary:
          'کسب‌وکارهای دارای چند شعبه حقوقی حتی بیرون از شاپیفای می‌توانند از یک پنل مرکزی Shop Pay را مدیریت کنند.',
      },
      {
        id: 'multi-entity-shop-pay-installments',
        title: 'اقساطی Shop Pay برای کسب‌وکارهای چندنهادی',
        keywords: 'Multi-entity Shop Pay Installments',
        summary:
          'پرداخت اقساطی را برای تمام زیرمجموعه‌های واجد شرایط از یک فروشگاه مرکزی فعال نمایید.',
      },
      {
        id: 'custom-fields-checkout-accounts',
        title: 'فیلدهای سفارشی در صفحه پرداخت و حساب مشتری',
        keywords: 'Custom fields checkout accounts editor gift message',
        summary:
          'فیلد متنی، انتخاب تاریخ، چک‌باکس و لیست کشویی برای دستورالعمل تحویل یا پیام هدیه به صفحه تسویه اضافه کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'checkout-custom-fields',
      },
      {
        id: 'simpler-layout-payment-methods',
        title: 'طراحی کاشی‌محور و ساده‌تر روش‌های پرداخت',
        keywords: 'Payment methods tiles checkout UI',
        summary:
          'کاشی‌های مدرن جایگزین دکمه‌های رادیویی قدیمی شده‌اند تا گزینه‌های پرداخت فشرده‌تر و واضح‌تر باشند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'payment-methods-tiles',
      },
      {
        id: 'celebration-thank-you-page',
        title: 'انیمیشن تایید و جشن پس از خرید در صفحه تشکر',
        keywords: 'Celebration thank you page order confirmation',
        summary:
          'انتقال انیمیشنی از لحظه پرداخت به تایید سفارش، هر خرید را با یک تجربه خوشایند به پایان می‌رساند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'thank-you-celebration',
      },
      {
        id: 'legally-required-fees-checkout',
        title: 'دریافت عوارض و کارمزدهای قانونی در پرداخت',
        keywords: 'Legally required fees checkout reporting',
        summary:
          'کارمزدهای قانونی کالاها را به تفکیک بازار تعریف کنید تا خودکار در پرداخت دریافت و در حسابداری ثبت شوند.',
      },
      {
        id: 'apple-pay-any-browser',
        title: 'پرداخت Apple Pay در هر مرورگری',
        keywords: 'Apple Pay Chrome Edge Firefox QR',
        summary:
          'به‌زودی خریداران در Chrome، Edge و Firefox با اسکن کد QR توسط آیفون می‌توانند با Apple Pay پرداخت کنند.',
      },
      {
        id: 'stacked-checkout-fields',
        title: 'فیلدهای فشرده و عمودی صفحه پرداخت',
        keywords: 'Stacked checkout fields form layout',
        summary:
          'چیدمان جمع‌وجورتر فیلدها اسکرول را کم کرده و خطاهای فرم را واضح‌تر نمایش می‌دهد.',
      },
    ],
  },
  {
    id: 'operations',
    number: '۰۷',
    title: 'عملیات و مدیریت',
    color: '#b2005b',
    articles: [
      {
        id: 'your-admin-complete-refresh',
        title: 'بازطراحی کامل پنل مدیریت (Admin)',
        keywords: 'Shopify Admin complete refresh navigation Sidekick',
        summary:
          'پنلی خلوت‌تر و متمرکزتر با ناوبری تازه، چیدمان‌های مدرن و دسترسی سریع‌تر به سایدکیک در تمام صفحات.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'admin-refresh',
      },
      {
        id: 'one-searchable-audit-log',
        title: 'گزارش جامع و قابل جستجوی تغییرات (Audit Log)',
        keywords: 'Audit log searchable staff app',
        summary:
          'به‌زودی تمام تغییرات فروشگاه را در یک گزارش قابل فیلتر همراه با نام کارمند، اپلیکیشن یا سرویس عامل آن ببینید.',
      },
      {
        id: 'passkey-setup-beyond-login',
        title: 'تنظیم کلید عبور (Passkey) سریع و خودکار',
        keywords: 'Passkey security login auth',
        summary:
          'پس از ورود، کلید عبور بیومتریک بسازید یا برای حساب‌های واجد شرایط به‌طور خودکار فعال کنید.',
      },
      {
        id: 'admin-sidekick-one-search',
        title: 'یکپارچه‌سازی جستجوی پنل ادمین و سایدکیک',
        keywords: 'Admin Sidekick search bar',
        summary:
          'بخش‌ها، صفحات و اپلیکیشن‌های نصب‌شده را از یک کادر جستجوی فوق‌سریع در ادمین پیدا کنید.',
      },
      {
        id: 'file-directories-admin',
        title: 'ساخت پوشه برای سازماندهی فایل‌ها در ادمین',
        keywords: 'File directories folders admin assets',
        summary:
          'پوشه‌بندی فایل‌ها را در مدیریت فایل بسازید تا بدون اسکرول میان صدها فایل، فایل مورد نظر را پیدا کنید.',
      },
      {
        id: 'automated-policies',
        title: 'تولید و همگام‌سازی خودکار قوانین فروشگاه',
        keywords: 'Automated policies return shipping terms',
        summary:
          'قوانین مرجوعی، تماس، ارسال و شرایط استفاده به‌صورت خودکار تولید شده و با ویرایش‌های بعدی همگام می‌مانند.',
      },
      {
        id: 'quick-edit-metafields',
        title: 'ویرایش سریع متافیلدها در متن صفحه',
        keywords: 'Quick Edit metafields admin',
        summary:
          'روی هر متافیلد کلیک کنید و مقدار آن را در همان صفحه بدون جابه‌جایی ویرایش نمایید.',
      },
      {
        id: 'shopify-credit-quickbooks',
        title: 'اتصال Shopify Credit به حسابداری QuickBooks',
        keywords: 'Shopify Credit QuickBooks accounting',
        summary:
          'تراکنش‌های کارت، صورت‌حساب‌ها و داده‌های حساب را خودکار به QuickBooks منتقل کنید.',
      },
      {
        id: 'international-transfers-shopify-balance',
        title: 'انتقال وجه بین‌المللی با Shopify Balance',
        keywords: 'Shopify Balance international transfers wire',
        summary:
          'حواله‌های داخلی بفرستید، پرداخت‌ها را رهگیری کنید و صورت‌حساب تامین‌کنندگان خارجی را با ارز محلی و کارمزد کمتر بپردازید.',
      },
      {
        id: 'geospatial-clustering-maps',
        title: 'خوشه‌بندی جغرافیایی و نقشه‌های تعاملی فروش',
        keywords: 'Geospatial clustering interactive bubble maps analytics',
        summary:
          'روی نقشه‌های حبابی بخش تحلیل زوم و جابه‌جایی انجام دهید تا تمرکز فروش و تقاضای منطقه‌ای را دقیق ببینید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'geospatial-map',
      },
      {
        id: 'data-from-apps-analytics',
        title: 'ورود رویدادهای اپلیکیشن‌ها به آمار فروشگاه',
        keywords: 'App events analytics custom reports',
        summary:
          'رویدادهایی مانند امتیازهای باشگاه مشتریان یا ایمیل‌های بازاریابی را وارد گزارش‌های تحلیلی سفارشی کنید.',
      },
      {
        id: 'metafields-metaobjects-analytics',
        title: 'فیلتر گزارش‌ها بر اساس متافیلدها و متاآبجکت‌ها',
        keywords: 'Metafields metaobjects analytics ShopifyQL',
        summary:
          'آمارها را بر پایه ویژگی‌هایی مثل رنگ، جنس، طراح یا وضعیت گارانتی دسته‌بندی و مقایسه کنید.',
      },
      {
        id: 'custom-annotations-analytics',
        title: 'یادداشت‌گذاری رویدادها روی نمودارهای تحلیلی',
        keywords: 'Custom annotations analytics reports',
        summary:
          'یادداشت‌های کمپین یا تغییرات مهم را روی نمودارهای فروش ثبت کنید تا دلیل جهش‌ها همیشه مشخص باشد.',
      },
      {
        id: 'more-accurate-session-analytics',
        title: 'سنجش دقیق‌تر نشست‌های بازدیدکنندگان واقعی',
        keywords: 'Session analytics bot filtering unified journeys',
        summary:
          'با فیلتر هوشمند ربات‌ها و یکپارچه‌سازی مسیر کاربر، آمار بازدیدها بازتاب دقیق‌تری از خریداران واقعی دارد.',
      },
      {
        id: 'purchase-order-reports-analytics',
        title: 'گزارش‌های تحلیلی سفارش‌های خرید (PO)',
        keywords: 'Purchase order reports analytics supplier cost',
        summary:
          'داده‌های سفارش خرید شامل تامین‌کننده، بهای تمام‌شده و انتقال‌ها را فیلتر کرده و خروجی بگیرید.',
      },
      {
        id: 'product-update-trigger-flow',
        title: 'تریگر به‌روزرسانی محصول در Shopify Flow',
        keywords: 'Shopify Flow product update trigger automation',
        summary:
          'با تغییر قیمت، برچسب یا متافیلد محصول، اتوماسیون‌های Shopify Flow را بلافاصله اجرا کنید.',
      },
      {
        id: 'granular-flow-permissions',
        title: 'دسترسی‌های دقیق و لایه‌بندی‌شده در Flow',
        keywords: 'Shopify Flow granular permissions roles',
        summary:
          'با نقش‌های پنل مدیریت تعیین کنید چه کسی اجازه مشاهده، ویرایش یا فعال‌سازی اتوماسیون‌ها را داشته باشد.',
      },
      {
        id: 'admin-api-shopify-flow',
        title: 'مدیریت Shopify Flow از طریق Admin API و AI Toolkit',
        keywords: 'Admin API Shopify Flow AI Toolkit',
        summary:
          'اتوماسیون‌های Shopify Flow را با کمک دستیارهای هوشمند و AI Toolkit بسازید و ویرایش کنید.',
      },
      {
        id: 'workflow-version-rollback',
        title: 'بازگردانی نسخه قبلی گردش‌کارها در Flow',
        keywords: 'Workflow version rollback Shopify Flow',
        summary:
          'نسخه‌های قبلی هر اتوماسیون را پیش‌نمایش ببینید، مقایسه کنید و به‌صورت پیش‌نویس جدید بازگردانید.',
      },
      {
        id: 'shopify-supports-13-languages',
        title: 'پشتیبانی از ۱۳ زبان جدید در پلتفرم شاپیفای',
        keywords: '13 additional languages Bengali Catalan Georgian Ukrainian Tamil',
        summary:
          'پشتیبانی بومی از ۱۳ زبان تازه شامل بنگالی، کاتالان، استونیایی، گرجی، مراتی، تامیل، اوکراینی و غیره اضافه شد.',
      },
      {
        id: 'app-health-status-settings',
        title: 'پایش سلامت افزونه‌ها در تنظیمات',
        keywords: 'App health status extensions settings',
        summary:
          'به‌زودی وضعیت سلامت هر اکستنشن را در تنظیمات ببینید، خطاها را زود شناسایی کنید و مستقیم با توسعه‌دهنده تماس بگیرید.',
      },
      {
        id: 'your-store-status-shopify',
        title: 'مشاهده وضعیت کلی سلامت و تایید فروشگاه',
        keywords: 'Store status seller health checklist Shopify',
        summary:
          'وضعیت حساب فروشگاه خود را با فهرست دقیق اقدام‌های لازم برای حفظ شرایط مطلوب در یک صفحه ببینید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'seller-health',
      },
      {
        id: 'native-shopify-mobile-app',
        title: 'اپلیکیشن موبایل بومی و سریع‌تر شاپیفای',
        keywords: 'Native Shopify mobile app iOS Android',
        summary:
          'نسخه تازه اپلیکیشن iOS و Android با سرعت بالاتر، ناوبری روان‌تر و طراحی یکپارچه عرضه شده است.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'دریافت اپلیکیشن',
        visualKind: 'mobile-app',
      },
    ],
  },
  {
    id: 'shop',
    number: '۰۸',
    title: 'اپلیکیشن Shop',
    color: '#7000a9',
    articles: [
      {
        id: 'universal-checkout-on-shop',
        title: 'سبد خرید و پرداخت یکپارچه بین برندها در Shop',
        keywords: 'Universal checkout Shop multi-brand cart Exponential Socks',
        summary:
          'خریداران می‌توانند محصولات چند برند مختلف را در یک سبد بگذارند و با یک کلیک تسویه کنند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'universal-checkout',
        stats: [
          {
            figure: 'جوراب‌های Exponential',
            caption: 'کلکسیون یادبود نسخه پاییز ۲۰۲۶ در اپلیکیشن Shop',
          },
        ],
      },
      {
        id: 'immersive-shopping-new-shop-com',
        title: 'تجربه خرید غنی‌تر در وب‌سایت جدید shop.com',
        keywords: 'shop.com immersive shopping curated discovery',
        summary:
          'خریداران در وب‌سایت Shop محتوای دست‌چین‌شده را مرور می‌کنند و سفارش‌ها را با جزئیات کامل پیگیری می‌نمایند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'بازدید از shop.com',
        visualKind: 'shop-com-immersive',
      },
      {
        id: 'interest-based-discovery-shop',
        title: 'کشف کالا بر اساس علایق در Shop',
        keywords: 'Interest-based discovery Shop feed',
        summary:
          'نمایش محصولات در خوراک‌های علاقه‌مندی و پیشنهادهای شخصی‌سازی‌شده برای خریداران.',
      },
      {
        id: 'shop-search-filters-sorting',
        title: 'فیلترها و مرتب‌سازی پیشرفته در جستجوی Shop',
        keywords: 'Shop search filters size price color brand',
        summary:
          'جستجو بر اساس سایز، قیمت، رنگ و برند همراه با پیشنهاد زیرشاخه‌های مرتبط برای رسیدن سریع به کالا.',
      },
      {
        id: 'personalized-shop-search',
        title: 'نتایج جستجوی شخصی‌سازی‌شده در Shop',
        keywords: 'Personalized Shop search browsing history',
        summary:
          'خریدارانی که وارد حساب شده‌اند، نتایج جستجو را بر مبنای سابقه مرور و خریدهای پیشین خود می‌بینند.',
      },
      {
        id: 'ask-shop-expands-worldwide',
        title: 'گسترش دستیار Ask Shop به سراسر جهان',
        keywords: 'Ask Shop agent worldwide support',
        summary:
          'دستیار هوشمند درون Shop اکنون در بازارهای جهانی بیشتری برای پیشنهاد کالا و پیگیری سفارش در دسترس است.',
      },
      {
        id: 'instagram-sync-posts-shop',
        title: 'همگام‌سازی خودکار پست‌ها و ریلز اینستاگرام با Shop',
        keywords: 'Instagram sync Posts Reels Shop',
        summary:
          'حساب اینستاگرام را متصل کنید تا ریلزها، تصاویر و کاروسل‌ها خودکار به محتوای قابل خرید در Shop تبدیل شوند.',
      },
      {
        id: 'more-discount-codes-shop',
        title: 'نمایش کدهای تخفیف استفاده‌نشده در حساب Shop',
        keywords: 'Discount codes Shop account email lead',
        summary:
          'خریداران کدهای تخفیف دریافتی از ایمیل یا فرم‌ها را مستقیماً در حساب Shop خود برای تشویق به خرید می‌بینند.',
      },
      {
        id: 'online-branding-syncs-shop',
        title: 'همگام‌سازی خودکار هویت بصری فروشگاه با Shop',
        keywords: 'Online branding syncs Shop landing page',
        summary:
          'طراحی برند و چیدمان محصولات از فروشگاه آنلاین شما بدون نیاز به بازسازی به صفحه فرودتان در Shop منتقل می‌شود.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مشاهده جزئیات',
        visualKind: 'shop-brand-sync',
      },
      {
        id: 'carts-shop-sync-online-store',
        title: 'همگام‌سازی سبد خرید میان Shop و فروشگاه آنلاین',
        keywords: 'Carts sync Shop online store',
        summary:
          'سبد خرید مشتریان بین اپلیکیشن Shop و وب‌سایت فروشگاه شما دنبال می‌شود تا خرید را از هر کجا ادامه دهند.',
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
    title: 'بازاریابی',
    color: '#b03400',
    articles: [
      {
        id: 'more-of-your-marketing-automated',
        title: 'خودکارسازی گسترده‌تر کمپین‌های بازاریابی',
        keywords: 'Campaign Autopilot SEO Microsoft Advertising Snapchat X Ads',
        summary:
          'کمپین‌های هوشمند را روی کانال‌های Microsoft Advertising، Snapchat و به‌زودی X Ads همراه با سئو در Campaign Autopilot اجرا کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'campaign-autopilot',
      },
      {
        id: 'unified-marketing-reports',
        title: 'گزارش‌های یکپارچه و دقیق اسناد فروش تبلیغات',
        keywords: 'Unified marketing reports attribution channels',
        summary:
          'دقیقاً ببینید کدام کانال‌های بازاریابی باعث فروش شده‌اند و خطای انتساب ترافیک را به حداقل برسانید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'marketing-reports',
      },
      {
        id: 'over-35-new-markets-shop-campaigns',
        title: 'افزوده شدن بیش از ۳۵ بازار تازه به Shop Campaigns',
        keywords: 'Shop Campaigns UK Australia EU ROAS 18M+',
        summary:
          'کمپین واحد را در بازارهایی چون بریتانیا، استرالیا و اتحادیه اروپا اجرا کنید و فقط هنگام ثبت فروش موفق هزینه بپردازید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shop-campaigns-markets',
        stats: [
          {
            figure: '+۱۸M',
            caption: 'کمپین‌های Shop تاکنون بیش از ۱۸ میلیون فروش برای کسب‌وکارها رقم زده‌اند',
          },
        ],
      },
      {
        id: 'whatsapp-marketing-consent-checkout',
        title: 'دریافت رضایت بازاریابی واتس‌اپ در صفحه پرداخت',
        keywords: 'WhatsApp marketing consent checkout',
        summary: 'هنگام تسویه حساب، اجازه ارسال پیام‌های بازاریابی واتس‌اپ را مستقیماً از مشتری دریافت کنید.',
      },
      {
        id: 'whatsapp-marketing-automations',
        title: 'اتوماسیون بازاریابی واتس‌اپ در Shopify Messaging',
        keywords: 'WhatsApp automations cart abandonment recovery',
        summary:
          'برای بازیابی سبدهای رهاشده و یادآوری بازدید محصولات، پیام‌های خودکار واتس‌اپ از Shopify Messaging ارسال کنید.',
      },
      {
        id: 'shopify-messaging-bfcm-email',
        title: 'مجموعه ایمیل‌های آماده جمعه سیاه (BFCM)',
        keywords: 'Shopify Messaging BFCM Black Friday email campaign',
        summary:
          'کمپین ایمیل ازپیش‌ساخته جمعه سیاه را پیش‌نمایش ببینید، سفارشی کنید و برای ارسال زمان‌بندی نمایید.',
      },
      {
        id: 'shop-campaigns-marketing-analytics',
        title: 'تحلیل شاخص‌های Shop Campaigns با ShopifyQL',
        keywords: 'Shop Campaigns analytics ROAS CAC ShopifyQL',
        summary:
          'به آمار هزینه تبلیغ، فروش، ROAS و هزینه جذب مشتری با زبان کوئری ShopifyQL دسترسی داشته باشید.',
      },
      {
        id: 'direct-checkout-tiktok-ads',
        title: 'تسویه مستقیم در تبلیغات TikTok',
        keywords: 'TikTok ads Buy Direct checkout Shopify',
        summary:
          'خریداران بدون خروج از تیک‌تاک با تبلیغات Buy Direct و تسویه شاپیفای خرید را انجام می‌دهند.',
      },
      {
        id: 'chatgpt-ads-app',
        title: 'اپلیکیشن تبلیغات ChatGPT Ads',
        keywords: 'ChatGPT Ads app sponsored chat placements',
        summary:
          'در محیط چت تبلیغ کنید، جایگاه‌های اسپانسرشده بگیرید و بازدهی را در پنل مدیریت رصد نمایید.',
      },
    ],
  },
  {
    id: 'fulfillment',
    number: '۱۰',
    title: 'ارسال و لجستیک',
    color: '#00632e',
    articles: [
      {
        id: 'shop-promise-badge-conversion',
        title: 'افزایش نرخ تبدیل با نشان اعتماد Shop Promise',
        keywords: 'Shop Promise badge conversion ranking delivery',
        summary:
          'با نشان زمان تحویل تضمینی و بازگشت مطمئن اعتماد خریدار را جلب کنید و در نتایج جستجوی Shop رتبه بالاتری بگیرید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shop-promise-badge',
        stats: [
          {
            figure: '۲۰x',
            caption: 'دسترسی فروشگاه‌ها به شرایط Shop Promise ۲۰ برابر رشد یافته است',
          },
          {
            figure: '۲۷.۱B',
            caption: '۲۷.۱ میلیارد کالا طی ۵.۸ تریلیون مایل در ۲۰۲۵ ارسال شده است',
          },
        ],
      },
      {
        id: 'dhl-express-more-markets',
        title: 'گسترش برچسب‌های DHL Express در بازارهای بیشتر',
        keywords: 'DHL Express shipping labels UK France Italy Germany Spain',
        summary:
          'کسب‌وکارها در بریتانیا، فرانسه، ایتالیا، آلمان و اسپانیا مستقیماً در ادمین برچسب ارسال DHL Express خریداری می‌کنند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'dhl-express-label',
      },
      {
        id: 'shipping-in-markets',
        title: 'تنظیم گزینه‌های حمل‌ونقل به تفکیک بازار',
        keywords: 'Shipping markets regional rates logistics',
        summary:
          'روش‌های ارسال و نرخ‌های دقیق را برای هر منطقه جغرافیایی یا شعبه شرکتی در بخش Markets پیکربندی کنید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'shipping-markets',
      },
      {
        id: 'single-box-packing-carrier-rates',
        title: 'بسته‌بندی تک‌جعبه برای نرخ‌گذاری دقیق پست',
        keywords: 'Single-box packing dimensions carrier rates',
        summary:
          'ابعاد بسته را برای هر متغیر ثبت کرده و جعبه پیش‌فرض ارسال را برای محاسبه دقیق کرایه حمل تعیین کنید.',
      },
      {
        id: 'royal-mail-pickup-points-uk',
        title: 'نقاط تحویل حضوری Royal Mail در بریتانیا',
        keywords: 'Royal Mail pickup points UK',
        summary:
          'مشتریان در بریتانیا می‌توانند سفارش را از نزدیک‌ترین نقطه تحویل Royal Mail بدون نگرانی از نبودن در منزل بگیرند.',
      },
      {
        id: 'dutch-polish-shipping-labels',
        title: 'برچسب‌های ارسال در هلند و لهستان با DHL',
        keywords: 'DHL eCommerce Netherlands Poland shipping labels',
        summary:
          'فروشگاه‌های هلند و لهستان می‌توانند برچسب‌های ارسال DHL eCommerce را مستقیم از ادمین صادر کنند.',
      },
      {
        id: 'cross-border-labels-8-carriers',
        title: 'برچسب‌های برون‌مرزی از ۸ شرکت حمل',
        keywords: 'UPS Canada US cross-border customs labels',
        summary:
          'کسب‌وکارهای کانادایی برای ارسال بین‌المللی به امریکا برچسب UPS را همراه با اسناد گمرکی خودکار دریافت می‌کنند.',
      },
      {
        id: 'royal-mail-canada-post-return-labels',
        title: 'برچسب مرجوعی با پرداخت فقط هنگام اسکن',
        keywords: 'Royal Mail Canada Post return labels',
        summary:
          'برچسب مرجوعی بسازید و برای مشتری بفرستید؛ هزینه برچسب تنها زمانی محاسبه می‌شود که توسط پست اسکن شود.',
      },
      {
        id: 'delivery-photos-chargebacks',
        title: 'ثبت خودکار عکس تحویل برای دفاع در اعتراض‌ها',
        keywords: 'FedEx delivery photos chargebacks evidence',
        summary:
          'تصاویر تحویل ثبت‌شده توسط FedEx روی صفحه سفارش نمایش داده می‌شود تا سند محکمی برای اختلافات بانکی باشد.',
      },
      {
        id: 'automatic-tax-us-return-shipping',
        title: 'محاسبه خودکار مالیات هزینه ارسال مرجوعی',
        keywords: 'US return shipping tax refund summaries',
        summary:
          'هزینه‌های پست مرجوعی در امریکا خودکار با مالیات منطقه محاسبه می‌شوند تا صورت‌حساب بازپرداخت دقیق بماند.',
      },
      {
        id: 'native-stock-counts',
        title: 'انبارگردانی بومی در ادمین و POS',
        keywords: 'Native stock counts inventory barcode admin POS',
        summary:
          'شمارش انبار را برای هر شعبه زمان‌بندی کنید، با اسکن بارکد یا ورود دستی شمارش نمایید و سوابق دقیق ثبت کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مطالعه راهنما',
        visualKind: 'native-stock-counts',
        notes: [
          {
            index: '[۱]',
            text: 'شمارش‌های زمان‌بندی‌شده در ادمین فوراً برای پرسنل در Shopify POS ظاهر می‌شوند.',
            targetSectionId: 'retail',
          },
        ],
      },
      {
        id: 'barcode-scanning-across-admin',
        title: 'اسکن بارکد در تمام صفحات پنل مدیریت',
        keywords: 'Barcode scanning admin product order',
        summary:
          'از هر صفحه‌ای بارکد را اسکن کنید تا مستقیم به محصول، سفارش یا سری ساخت هدایت شوید یا بارکد تازه اختصاص دهید.',
      },
      {
        id: 'transfer-metafields',
        title: 'متافیلدها برای حواله‌های انتقال موجودی',
        keywords: 'Transfer metafields inventory admin',
        summary:
          'متافیلدهای اختصاصی را روی انتقال موجودی بین انبارها ثبت کنید تا جزئیات کامل در اختیار تیم لجستیک باشد.',
      },
      {
        id: 'self-serve-returns-per-market',
        title: 'مرجوعی سلف‌سرویس به تفکیک هر بازار',
        keywords: 'Self-serve returns market checkout editor',
        summary:
          'تعیین کنید مشتریان هر بازار مجاز به ثبت درخواست مرجوعی یا لغو خودکار سفارش هستند یا خیر.',
      },
      {
        id: 'return-window-overrides',
        title: 'استثناهای مهلت مرجوعی بر اساس کالا و بازار',
        keywords: 'Return window overrides rules collections',
        summary:
          'بازه زمانی بازگشت کالا را برای محصولات، کالکشن‌ها و بازارهای گوناگون به‌طور مجزا تنظیم کنید.',
      },
      {
        id: 'discount-edits-existing-orders',
        title: 'افزودن تخفیف روی سفارش‌های ثبت‌شده قبلی',
        keywords: 'Discount edits existing orders totals',
        summary:
          'تخفیف جدیدی به سفارش‌های فعلی اضافه کنید تا جمع کل و مالیات‌ها به‌صورت خودکار بازمحاسبه شوند.',
      },
      {
        id: 'subscriptions-draft-orders',
        title: 'اشتراک دوره‌ای در پیش‌نویس سفارش‌ها',
        keywords: 'Subscriptions draft orders invoice',
        summary:
          'کالاهای اشتراکی را به پیش‌نویس سفارش بیفزایید و فاکتور پرداخت را برای مشتری ارسال نمایید.',
      },
      {
        id: 'order-balance-write-offs',
        title: 'تسویه مانده بدهی سفارش با حفظ دقت مالیاتی',
        keywords: 'Order balance write-offs tax financial records',
        summary:
          'مانده‌های جزئی که قصد دریافت آن‌ها را ندارید با ثبت کسری مجاز ببندید تا دفاتر مالی و مالیاتی دقیق بمانند.',
      },
      {
        id: 'shipping-address-edits-taxes',
        title: 'بازمحاسبه خودکار مالیات هنگام تغییر آدرس ارسال',
        keywords: 'Shipping address edits recalculate taxes',
        summary:
          'با ویرایش آدرس تحویل سفارش، مالیات اقلام متناسب با مقصد جدید خودکار به‌روزرسانی می‌شود.',
      },
    ],
  },
  {
    id: 'developer',
    number: '۱۱',
    title: 'توسعه‌دهندگان',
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
        title: 'افزودن قابلیت خرید به هر دستیار یا اپلیکیشن با One MCP',
        keywords: 'One MCP shop.dev Shop Pay Catalog API developer',
        summary:
          'تجربه‌هایی بسازید که خریداران وارد حساب Shop شوند، در کاتالوگ میلیاردی شاپیفای جستجو کنند و با Shop Pay تسویه نمایند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'کپی پرامپت',
        copyPrompt:
          'Connect to the Shopify Catalog & Checkout MCP server from https://shop.dev so users can authenticate with Shop, search global catalog items, and check out with Shop Pay.',
        visualKind: 'one-mcp-terminal',
      },
      {
        id: 'webmcp-tools-full-journey',
        subsection: 'تجربه‌های هوشمند',
        title: 'ابزارهای WebMCP برای کل مسیر خرید مشتری',
        keywords: 'WebMCP tools cart checkout storefront',
        summary:
          'به دستیارهای هوشمند اجازه دهید محصولات را بیابند، سبد خرید بسازند و با ابزارهای ساخت‌یافته فروشگاه مشتری را به تسویه هدایت کنند.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مستندات فنی',
        visualKind: 'web-mcp-steps',
      },
      {
        id: 'more-filters-catalog-api',
        subsection: 'تجربه‌های هوشمند',
        title: 'فیلترهای ۳بعدی، ویدیو و جزئیات بیشتر در Catalog API',
        keywords: 'Catalog API 3D filters video safety warnings',
        summary:
          'نتایج جستجو را بر اساس کالاهای دارای مدل ۳بعدی یا ویدیو فیلتر کنید و قیمت حراج و هشدارها را دریافت نمایید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'اطلاعات بیشتر',
        visualKind: 'catalog-3d-filters',
      },
      {
        id: 'catalog-api-searches-off-shopify',
        subsection: 'تجربه‌های هوشمند',
        title: 'جستجوی کالاهای خارج از شاپیفای با Catalog API',
        keywords: 'Catalog API off Shopify beta search',
        summary:
          'تجربه‌های خریدی با دسترسی به کالاهای منتخب از برندهای درون و بیرون شاپیفای بسازید (نسخه بتا).',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مستندات فنی',
        visualKind: 'catalog-off-shopify',
      },
      {
        id: 'buyer-personalization-catalog-api',
        subsection: 'تجربه‌های هوشمند',
        title: 'شخصی‌سازی نتایج خریدار در Catalog API',
        keywords: 'Buyer personalization Catalog API Shop Sign In',
        summary:
          'برای کاربرانی که با حساب Shop وارد شده‌اند، نتایج جستجو را به‌طور شخصی‌سازی‌شده بازگردانید.',
      },
      {
        id: 'catalog-api-sales-commissions',
        subsection: 'تجربه‌های هوشمند',
        title: 'کسب کمیسیون فروش از طریق Catalog API',
        keywords: 'Catalog API sales commissions 0.3% Shop Campaigns',
        summary:
          'کمیسیون تعیین‌شده توسط برندها به علاوه ۰.۳٪ پاداش شاپیفای را از فروش‌های هدایت‌شده دریافت کنید.',
      },
      {
        id: 'compare-at-prices-catalog-api',
        subsection: 'تجربه‌های هوشمند',
        title: 'نمایش قیمت خط‌خورده در Catalog API',
        keywords: 'Compare-at prices Catalog API markdown',
        summary:
          'هنگام جستجو در تجربه‌های هوشمند، میزان دقیق تخفیف هر محصول را نمایش دهید.',
      },
      {
        id: 'add-shop-pay-sdk',
        subsection: 'تجربه‌های هوشمند',
        title: 'افزودن Shop Pay به هر تجربه خرید با SDK جدید',
        keywords: 'Shop Pay SDK 400M shoppers checkout',
        summary:
          'Shop Pay را به هر اپلیکیشن یا پلتفرمی اضافه کنید و پرداخت یک‌لمسی را برای ۴۰۰+ میلیون کاربر فعال نمایید.',
      },
      {
        id: 'unified-checkout-in-your-app',
        subsection: 'تجربه‌های هوشمند',
        title: 'پرداخت یکپارچه چندفروشگاهی در اپلیکیشن شما',
        keywords: 'Unified checkout app multi-brand Shop Pay',
        summary:
          'کالاهای چند برند را از کاتالوگ شاپیفای نمایش دهید و همه را در یک تسویه‌حساب یکپارچه بپردازید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مستندات فنی',
        visualKind: 'unified-checkout-dev',
        notes: [
          {
            index: '[۱]',
            text: 'اپلیکیشن Shop نیز از تسویه یکپارچه بین برندها پشتیبانی می‌کند.',
            targetSectionId: 'shop',
          },
        ],
      },
      {
        id: 'ucp-buy-permalinks',
        subsection: 'تجربه‌های هوشمند',
        title: 'لینک‌های مستقیم /buy در پروتکل UCP برای دستیارها',
        keywords: 'UCP Universal Commerce Protocol buy permalinks',
        summary:
          'با نقطه پایانی /buy در پروتکل UCP لینک مستقیم سبد خرید همراه با تخفیف و اسناد فروش تولید کنید.',
      },
      {
        id: 'ucp-ask-endpoint',
        subsection: 'تجربه‌های هوشمند',
        title: 'نقطه پایانی /ask در پروتکل تجارت جهانی',
        keywords: 'Universal Commerce Protocol Ask endpoint facts',
        summary:
          'نقطه پایانی /ask به پرسش‌های مشتریان درباره فروشگاه با تکیه بر داده‌های تاییدشده کسب‌وکار پاسخ می‌دهد.',
      },
      {
        id: 'mcp-tools-store-locations',
        subsection: 'تجربه‌های هوشمند',
        title: 'ابزارهای MCP برای یافتن شعب فیزیکی فروشگاه‌ها',
        keywords: 'MCP tools store locations UCP',
        summary:
          'دستیارهای هوشمند می‌توانند نزدیک‌ترین فروشگاه فیزیکی برندها را از طریق پروتکل UCP پیدا کنند.',
      },
      // زیرساخت پلتفرم (18)
      {
        id: 'app-events-in-analytics',
        subsection: 'زیرساخت پلتفرم',
        title: 'ارسال رویدادهای اپلیکیشن به بخش تحلیل‌ها',
        keywords: 'App events analytics telemetry ShopifyQL',
        summary:
          'اپلیکیشن‌ها می‌توانند رویدادهای اختصاصی را ارسال کنند تا کسب‌وکارها داده‌های اپ را کنار فروش تحلیل نمایند.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مستندات فنی',
        visualKind: 'app-events-analytics',
      },
      {
        id: '14-public-polaris-apis',
        subsection: 'زیرساخت پلتفرم',
        title: '۱۴ API عمومی تازه در Polaris CDN',
        keywords: 'Polaris CDN 14 APIs typography progress empty states',
        summary:
          'رابط کاربری اپ خود را با ۱۴ کامپوننت جدید Polaris شامل تایپوگرافی، پیشرفت و وضعیت خالی بسازید.',
      },
      {
        id: 'polaris-cdn-semver',
        subsection: 'زیرساخت پلتفرم',
        title: 'نسخه‌بندی معنایی (SemVer) روی Polaris CDN',
        keywords: 'Polaris CDN semantic versioning pin',
        summary:
          'نسخه Polaris را روی CDN قفل یا پیش‌نمایش کنید تا زمان ارتقای تغییرات بزرگ تحت کنترل شما باشد.',
      },
      {
        id: 'built-in-ui-extension-logging',
        subsection: 'زیرساخت پلتفرم',
        title: 'ثبت رویداد توکار در UI Extensions',
        keywords: 'UI extension logging checkout accounts',
        summary:
          'تنها با یک خط کد، رویدادهای اکستنشن را در صفحات پرداخت و حساب کاربری ثبت و رصد کنید.',
      },
      {
        id: 'print-api-pos-ui-extensions',
        subsection: 'زیرساخت پلتفرم',
        title: 'Printing API برای اکستنشن‌های POS',
        keywords: 'Print API POS UI Extensions receipts labels',
        summary:
          'اکستنشن‌های POS بسازید که مستقیماً رسید، برچسب و قبض را با Printing API چاپ کنند.',
      },
      {
        id: 'persistent-pos-background-extensions',
        subsection: 'زیرساخت پلتفرم',
        title: 'اکستنشن‌های پس‌زمینه پایدار در POS',
        keywords: 'Persistent POS background extensions transactions',
        summary:
          'اکستنشن‌هایی بسازید که با تکمیل تراکنش یا باز و بسته شدن صندوق در پس‌زمینه واکنش نشان دهند.',
      },
      {
        id: 'live-pos-data-storage-api',
        subsection: 'زیرساخت پلتفرم',
        title: 'همگام‌سازی لحظه‌ای داده بین بخش‌های اکستنشن POS',
        keywords: 'Storage API live POS reactive targets',
        summary:
          'نقاط مختلف یک اکستنشن POS می‌توانند از طریق Storage API به داده‌های مشترک به‌صورت واکنش‌گرا متصل شوند.',
      },
      {
        id: 'public-purchase-order-read-apis',
        subsection: 'زیرساخت پلتفرم',
        title: 'API عمومی خواندن سفارش‌های خرید (PO)',
        keywords: 'Purchase order read APIs Admin API ERP',
        summary:
          'سفارش‌های خرید و اقلام آن‌ها را از Admin API برای اتصال مستقیم به ERP و انبارداری استعلام بگیرید.',
      },
      {
        id: 'read-only-rollout-data-admin-api',
        subsection: 'زیرساخت پلتفرم',
        title: 'استعلام داده‌های Rollout در Admin API',
        keywords: 'Rollout data Admin API webhooks',
        summary:
          'از Admin API ببینید چه منابعی در یک Rollout فعال قرار دارند و وب‌هوک تغییرات آن را دریافت کنید.',
      },
      {
        id: 'correct-tax-return-shipping-apis',
        subsection: 'زیرساخت پلتفرم',
        title: 'محاسبه دقیق مالیات ارسال مرجوعی در Return APIs',
        keywords: 'Return APIs tax shipping fees Shopify Tax',
        summary:
          'مالیات خودکار هزینه ارسال مرجوعی از طریق Shopify Tax در دسترس است و در Return APIs نمایش داده می‌شود.',
      },
      {
        id: 'unified-checkout-kit-ecp',
        subsection: 'زیرساخت پلتفرم',
        title: 'کیت یکپارچه پرداخت (Checkout Kit) روی ECP',
        keywords: 'Checkout Kit ECP native mobile web agentic',
        summary:
          'تسویه‌حساب بهینه‌شده شاپیفای را در وب، موبایل بومی و دستیارهای هوشمند با Checkout Kit به‌روزشده تعبیه کنید.',
      },
      {
        id: 'delivery-option-metafields-functions',
        subsection: 'زیرساخت پلتفرم',
        title: 'دسترسی Shopify Functions به متافیلدهای ارسال',
        keywords: 'Delivery option metafields Shopify Functions',
        summary:
          'توابع سفارشی‌سازی ارسال در Shopify Functions اکنون می‌توانند متافیلدهای متصل به هر روش ارسال را بخوانند.',
      },
      {
        id: 'shop-sign-in-consent-controls',
        subsection: 'زیرساخت پلتفرم',
        title: 'کنترل دسترسی رضایت‌محور در ورود با Shop',
        keywords: 'Shop Sign In granular consent scopes',
        summary:
          'با دامنه‌های دسترسی دقیق، داده‌های مورد نیاز را با رضایت شفاف کاربر هنگام ورود با Shop دریافت کنید.',
      },
      {
        id: 'sign-in-shop-storefront-apps',
        subsection: 'زیرساخت پلتفرم',
        title: 'ورود یک‌لمسی با Shop برای اپلیکیشن‌های ویترین',
        keywords: 'Sign in with Shop wishlist reviews storefront apps',
        summary:
          'علاقه‌مندی‌ها، نقدها و امتیازها را با یک ورود ساده به حساب Shop خریدار متصل نمایید.',
      },
      {
        id: 'metaobject-lookups-functions',
        subsection: 'زیرساخت پلتفرم',
        title: 'جستجوی متاآبجکت‌ها در Shopify Functions',
        keywords: 'Metaobject lookups Shopify Functions bundle rules',
        summary:
          'به‌زودی توابع پرداخت مستقیماً متاآبجکت‌های مرتبط با بسته‌ها و قوانین تحویل را بدون پیچیدگی می‌خوانند.',
      },
      {
        id: 'python-php-app-packages',
        subsection: 'زیرساخت پلتفرم',
        title: 'پکیج‌های رسمی ساخت اپلیکیشن برای Python و PHP',
        keywords: 'Python PHP app packages SDK',
        summary:
          'با پکیج‌های رسمی جدید، اپلیکیشن‌های شاپیفای را در فریم‌ورک دلخواه پایتون یا PHP توسعه دهید.',
      },
      {
        id: 'annotations-api-graphql',
        subsection: 'زیرساخت پلتفرم',
        title: 'API ثبت یادداشت در گزارش‌ها (Annotations API)',
        keywords: 'Annotations API GraphQL Admin API analytics',
        summary:
          'اپلیکیشن‌ها می‌توانند یادداشت رخدادها را با GraphQL Admin API روی نمودارهای تحلیل ثبت کنند.',
      },
      {
        id: 'query-category-metafields-shopifyql',
        subsection: 'زیرساخت پلتفرم',
        title: 'کوئری متافیلدهای دسته‌بندی و متاآبجکت در ShopifyQL',
        keywords: 'ShopifyQL category metafields metaobjects analytics',
        summary:
          'متاآبجکت‌های متصل را به‌عنوان بُعد تحلیلی در کنار سایر داده‌های فروشگاه در ShopifyQL کوئری بگیرید.',
      },
      // ابزارهای توسعه (14)
      {
        id: 'refreshed-dev-dashboard',
        subsection: 'ابزارهای توسعه',
        title: 'بازطراحی کامل داشبورد توسعه‌دهندگان (Dev Dashboard)',
        keywords: 'Refreshed Dev Dashboard billing payouts apps',
        summary:
          'اپلیکیشن‌ها و فروشگاه‌های توسعه را همراه با صورت‌حساب و تسویه‌حساب‌ها در داشبورد یکپارچه و بازطراحی‌شده مدیریت کنید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'مستندات فنی',
        visualKind: 'dev-dashboard',
      },
      {
        id: 'app-distribution-dev-dashboard',
        subsection: 'ابزارهای توسعه',
        title: 'انتشار و تبلیغ اپلیکیشن درون Dev Dashboard',
        keywords: 'App distribution Dev Dashboard pricing ads',
        summary:
          'به‌زودی ثبت اپ در فروشگاه، قیمت‌گذاری و اجرای تبلیغات را از همان داشبورد توسعه انجام دهید.',
      },
      {
        id: 'unified-dev-dashboard-store-index',
        subsection: 'ابزارهای توسعه',
        title: 'فهرست یکپارچه فروشگاه‌ها در Dev Dashboard',
        keywords: 'Unified store index Dev Dashboard collaborator',
        summary:
          'هر فروشگاهی را سریع پیدا کنید و دسترسی همکاری را از فهرست تجمیع‌شده درخواست دهید.',
      },
      {
        id: 'agent-ready-shopify-cli',
        subsection: 'ابزارهای توسعه',
        title: 'بهینه‌سازی کامل Shopify CLI برای دستیارهای کدنویسی',
        keywords: 'Agent-ready Shopify CLI non-interactive',
        summary:
          'ابزار خط فرمان Shopify CLI اکنون برای ورودی و خروجی غیرتعاملی توسط ایجنت‌های کدنویسی بهینه شده است.',
      },
      {
        id: 'shopify-cli-store-commands',
        subsection: 'ابزارهای توسعه',
        title: 'دستورات ساخت و حذف فروشگاه در Shopify CLI',
        keywords: 'Shopify CLI store commands create list delete',
        summary:
          'دستیارها و توسعه‌دهندگان می‌توانند فروشگاه‌های تستی را کاملاً از خط فرمان بسازند یا حذف کنند.',
      },
      {
        id: 'shopify-store-stripe-projects',
        subsection: 'ابزارهای توسعه',
        title: 'راه‌اندازی فروشگاه شاپیفای در Stripe Projects',
        keywords: 'Stripe Projects CLI Shopify store setup',
        summary:
          'با یک دستور از CLI پروژه‌های استرایپ، فروشگاه، حساب و پلن شاپیفای را هم‌زمان ایجاد کنید.',
      },
      {
        id: 'next-gen-events-api-versioning',
        subsection: 'ابزارهای توسعه',
        title: 'نسخه‌بندی نسل جدید رویدادها در ۱۸ موضوع کلیدی',
        keywords: 'Next Gen Events API versioning topics',
        summary:
          'رویدادها اکنون ۱۸ حوزه اصلی از محصولات و مشتریان تا سفارش، انبار و محتوا را با نسخه‌بندی دقیق پوشش می‌دهند.',
      },
      {
        id: 'billing-api-contract-migration',
        subsection: 'ابزارهای توسعه',
        title: 'ابزار انتقال امن اشتراک‌ها از Billing API',
        keywords: 'Billing API migration Shopify App Pricing',
        summary:
          'اشتراک اپلیکیشن‌ها را با ابزار داخلی جدید به‌طور ایمن به Shopify App Pricing منتقل نمایید.',
      },
      {
        id: 'partner-earnings-grow-merchants',
        subsection: 'ابزارهای توسعه',
        title: 'درآمد ۴ ساله شرکا متناسب با رشد فروشندگان',
        keywords: 'Partner earnings revenue online GMV 4 years',
        summary:
          'تا چهار سال از درآمد اشتراک و فروش آنلاین هر کسب‌وکاری که به شاپیفای می‌آورید سهم ببرید.',
      },
      {
        id: 'private-plans-beyond-15',
        subsection: 'ابزارهای توسعه',
        title: 'ساخت بیش از ۱۵ پلن اختصاصی برای هر اپ',
        keywords: 'Private plans enterprise Shopify App Pricing',
        summary:
          'هر تعداد پلن اختصاصی نیاز دارید بسازید و قراردادهای سازمانی را با قیمت‌گذاری منعطف مدیریت کنید.',
      },
      {
        id: 'theme-app-add-ons',
        subsection: 'ابزارهای توسعه',
        title: 'افزونه‌های تکمیلی برای قالب‌های Theme Store',
        keywords: 'Theme app add-ons Shopify Theme Store',
        summary:
          'قابلیت‌های اپ خود را مستقیماً به‌عنوان افزونه همراه به صفحه قالب در Theme Store متصل کنید.',
      },
      {
        id: 'local-price-estimates-app-pricing',
        subsection: 'ابزارهای توسعه',
        title: 'نمایش برآورد قیمت محلی برای App Pricing',
        keywords: 'Local price estimates Shopify App Pricing markets',
        summary:
          'قیمت اپلیکیشن را با ارز محلی هر بازار در صفحه فهرست اپ و تایید صورت‌حساب به کاربر نمایش دهید.',
      },
      {
        id: 'annual-app-plans-monthly-usage',
        subsection: 'ابزارهای توسعه',
        title: 'پلن سالانه با صورت‌حساب مصرف ماهانه',
        keywords: 'Annual app plans monthly usage billing',
        summary:
          'به‌زودی در یک اشتراک واحد، آبونمان سالانه را با شارژ مصرف ماهانه بدون کدنویسی جداگانه ارائه دهید.',
      },
      {
        id: 'feature-based-plan-targeting',
        subsection: 'ابزارهای توسعه',
        title: 'هدف‌گذاری پلن‌های اپ بر اساس قابلیت فروشگاه',
        keywords: 'Feature-based plan targeting App Pricing',
        summary:
          'الزامات فنی هر پلن را تعریف کنید تا فروشگاه‌ها تنها پلن‌های سازگار با امکانات خود را ببینند.',
      },
      // اکوسیستم امن (8)
      {
        id: 'app-security-checks-workflow',
        subsection: 'اکوسیستم امن',
        title: 'بررسی خودکار امنیت اپلیکیشن در جریان کار',
        keywords: 'App security checks AI Toolkit HMAC OAuth',
        summary:
          'آسیب‌پذیری‌های اپلیکیشن را با یک پرامپت پیدا کنید و با همکاری دستیار AI Toolkit آن‌ها را برطرف سازید.',
        featured: true,
        layout: 'hero-wide',
        ctaLabel: 'اطلاعات بیشتر',
        visualKind: 'security-check-cli',
      },
      {
        id: 'real-time-partner-trust-checks',
        subsection: 'اکوسیستم امن',
        title: 'احراز اعتماد لحظه‌ای شرکا در درخواست دسترسی',
        keywords: 'Partner trust checks Dev Dashboard collaborator',
        summary:
          'جزئیات سازمان خود را در Dev Dashboard تکمیل کنید تا هنگام درخواست دسترسی همکار برای تصمیم‌گیری شفاف نمایش داده شود.',
      },
      {
        id: 'script-tag-deprecation',
        subsection: 'اکوسیستم امن',
        title: 'توقف پشتیبانی ScriptTag و مهاجرت به Theme App Extensions',
        keywords: 'Script tag deprecation theme app extensions web pixels',
        summary:
          'اپلیکیشن‌ها دیگر مجاز به ساخت ScriptTag نیستند و باید به افزونه‌های قالب و Web Pixels مهاجرت کنند.',
      },
      {
        id: 'ip-address-restrictions-apps',
        subsection: 'اکوسیستم امن',
        title: 'محدودسازی آی‌پی مجاز فراخوانی API برای اپ‌ها',
        keywords: 'IP address restrictions API security tokens',
        summary:
          'محدوده IP مجاز هر اپلیکیشن را مشخص کنید تا در صورت افشای توکن، دسترسی غیرمجاز مسدود بماند.',
      },
      {
        id: 'unique-app-names-app-store',
        subsection: 'اکوسیستم امن',
        title: 'الزام یکتا بودن نام اپلیکیشن‌ها در App Store',
        keywords: 'Unique app names Shopify App Store',
        summary:
          'نام اپ‌ها باید متمایز و قابل تشخیص باشد تا کسب‌وکارها بدون سردرگمی ابزار دقیق خود را بیابند.',
      },
      {
        id: 'higher-bar-app-reviews',
        subsection: 'اکوسیستم امن',
        title: 'استانداردهای دقیق‌تر اعتبارسنجی نظرات اپ',
        keywords: 'App reviews trust identity verification',
        summary:
          'نظرات ثبت‌شده بر اساس اعتبار فروشگاه، هویت و استفاده واقعی بررسی می‌شوند تا امتیازها کاملاً معتبر باشند.',
      },
      {
        id: 'expiring-tokens-public-apps',
        subsection: 'اکوسیستم امن',
        title: 'توکن‌های دارای انقضا برای اپلیکیشن‌های عمومی',
        keywords: 'Expiring tokens public apps January 2027 client credentials',
        summary:
          'تا پیش از ژانویه ۲۰۲۷ به توکن‌های دارای تاریخ انقضا و دریافت خودکار با client credentials مهاجرت کنید.',
      },
      {
        id: 'app-logs-shopify-cli',
        subsection: 'اکوسیستم امن',
        title: 'مشاهده لاگ‌های محیط عملیاتی در Shopify CLI',
        keywords: 'App logs Shopify CLI production debugging',
        summary:
          'به‌زودی لاگ‌های خطا و حوادث اپلیکیشن خود را مستقیماً از خط فرمان بدون ترک ویرایشگر کد بررسی کنید.',
      },
      // ویترین‌های فروش (5)
      {
        id: 'headless-commerce-primitives-agents',
        subsection: 'ویترین‌های فروش',
        title: 'زیرساخت هدلس Hydrogen آماده برای ایجنت‌ها و Vercel',
        keywords: 'Hydrogen SDK headless Vercel Edge agent skills',
        summary:
          'با Hydrogen فروشگاه‌های سریع همراه با حساب کاربری، جستجوی پیش‌بینانه، مهارت‌های هوشمند و استقرار تک‌کلیک روی Vercel بسازید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مستندات فنی',
        visualKind: 'hydrogen-cli',
      },
      {
        id: 'new-theme-architecture',
        subsection: 'ویترین‌های فروش',
        title: 'معماری جدید قالب‌های Liquid با قرارداد تایپ‌شده و Tailwind',
        keywords: 'Liquid theme architecture typed contracts Tailwind markdown',
        summary:
          'صفحات را با بلوک‌های Liquid، قراردادهای تایپ‌شده، به‌روزرسانی جزئی و کلاس‌های Tailwind آماده بسازید.',
        featured: true,
        layout: 'split-pair',
        ctaLabel: 'مستندات فنی',
        visualKind: 'liquid-theme-arch',
        notes: [
          {
            index: '[۱]',
            text: 'ویرایشگر بصری جدید Canvas بر پایه همین معماری قالب بنا شده است.',
            targetSectionId: 'online',
          },
        ],
      },
      {
        id: 'vercel-shop-template',
        subsection: 'ویترین‌های فروش',
        title: 'قالب آماده Vercel.shop مبتنی بر Hydrogen SDK',
        keywords: 'Vercel.shop Next.js template Hydrogen SDK',
        summary:
          'قالب تولیدی Next.js شرکت ورسل بر پایه نسخه جدید Hydrogen SDK برای راه‌اندازی سریع منتشر شد.',
      },
      {
        id: 'open-reference-stores-mock-shop',
        subsection: 'ویترین‌های فروش',
        title: 'فروشگاه‌های مرجع باز mock.shop برای ساخت ویترین با AI',
        keywords: 'mock.shop open reference stores AI storefronts',
        summary:
          'کتابخانه مرجع mock.shop را در اختیار دستیارهای هوش مصنوعی بگذارید تا ویترین کامل بسازند و در شاپیفای منتشر کنند.',
      },
      {
        id: 'less-css-faster-storefronts',
        subsection: 'ویترین‌های فروش',
        title: 'ارسال فقط CSS استفاده‌شده در هر صفحه برای سرعت بیشتر',
        keywords: 'Less CSS faster storefronts performance',
        summary:
          'صفحات ویترین سریع‌تر بارگذاری می‌شوند زیرا شاپیفای صرفاً کدهای CSS لازم برای همان صفحه را ارسال می‌کند.',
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
