// EP05: BEHIND THE NUMBERS — Centralized Advertising Case Studies & Verified Metrics
// Display ONLY verified metrics supplied by the portfolio owner. Never invent budgets, ROAS, or client results.
export const AD_PLATFORMS = [
  { id: 'all', label: { en: 'All Campaigns', ar: 'كل الحملات' } },
  { id: 'meta', label: { en: 'Meta Ads', ar: 'إعلانات ميتا' } },
  { id: 'tiktok', label: { en: 'TikTok Ads', ar: 'إعلانات تيك توك' } },
  { id: 'google', label: { en: 'Google Ads', ar: 'إعلانات جوجل' } },
];

export const ADVERTISING_CAMPAIGNS = [
  {
    id: 'ad-case-01',
    title: { en: 'Product Conversion Campaign [Slot 01]', ar: 'حملة مبيعات وتحويلات منتج [نموذج 01]' },
    brandId: 'brand-slot-01',
    brandName: { en: '[ Brand Name — Pending ]', ar: '[ اسم البراند — قيد الإضافة ]' },
    category: 'meta',
    platform: { en: 'Meta Ads (Instagram & Facebook)', ar: 'إعلانات ميتا (إنستجرام وفيسبوك)' },
    period: { en: '[ Campaign Dates — Pending ]', ar: '[ فترة الحملة — قيد الإضافة ]' },
    objective: {
      en: '[ Verified campaign objective — e.g., Lead Generation / Conversions ]',
      ar: '[ هدف الحملة الموثّق — مثل: جمع العملاء المحتملين أو المبيعات ]',
    },
    audience: {
      en: '[ Target audience segments, interests, and retargeting funnel — pending ]',
      ar: '[ وصف الجمهور المستهدف وإعادة الاستهداف — بانتظار الإضافة ]',
    },
    strategy: {
      en: '[ Creative testing & funnel structure — pending verified notes ]',
      ar: '[ استراتيجية الحملة واختبار الإعلانات — بانتظار التوثيق ]',
    },
    contribution: {
      en: 'Full-Stack Marketer — creative direction, ad design/video, audience setup, and optimization.',
      ar: 'مسوّق متكامل — التوجيه الإبداعي، تصميم وفيديو الإعلان، إعداد الاستهداف، وتحسين الأداء.',
    },
    coverImage: 'assets/images/system-mockup-placeholder.svg',
    creativeImage: 'assets/images/gallery-frame-placeholder.svg',
    adVideoSrc: '', // Optional MP4 path in assets/advertising/
    screenshotImage: 'assets/images/system-mockup-placeholder.svg',
    mediaPaths: ['assets/images/system-mockup-placeholder.svg'],
    description: {
      en: 'Placeholder advertising case study ready for verified campaign objective, creative, and performance screenshots.',
      ar: 'نموذج دراسة حالة إعلانية جاهز لإضافة الهدف، التصميم، ولقطات النتائج الموثّقة.',
    },
    metrics: [
      { key: 'reach', label: { en: 'Reach', ar: 'الوصول' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'impressions', label: { en: 'Impressions', ar: 'الظهور' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'engagement', label: { en: 'Engagement', ar: 'التفاعل' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'leads', label: { en: 'Leads', ar: 'العملاء المحتملون' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'conversions', label: { en: 'Conversions', ar: 'التحويلات' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'cpr', label: { en: 'Cost Per Result', ar: 'تكلفة النتيجة' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'roas', label: { en: 'ROAS', ar: 'العائد ROAS' }, value: null, unit: 'x', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
    ],
    chartPoints: [20, 35, 48, 62, 74, 88], // Illustrative trend curve shape only (labeled as template until real data is entered)
    order: 1,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
  {
    id: 'ad-case-02',
    title: { en: 'Reels & Messages Growth Campaign [Slot 02]', ar: 'حملة رسائل ونمو عبر الريلز [نموذج 02]' },
    brandId: 'brand-slot-02',
    brandName: { en: '[ Brand Name — Pending ]', ar: '[ اسم البراند — قيد الإضافة ]' },
    category: 'tiktok',
    platform: { en: 'TikTok & Instagram Reels', ar: 'تيك توك وإنستجرام ريلز' },
    period: { en: '[ Campaign Dates — Pending ]', ar: '[ فترة الحملة — قيد الإضافة ]' },
    objective: {
      en: '[ Verified campaign objective — e.g., Messages & Local Awareness ]',
      ar: '[ هدف الحملة الموثّق — مثل: الرسائل والانتشار المحلي ]',
    },
    audience: {
      en: '[ Target audience description — pending ]',
      ar: '[ وصف الجمهور المستهدف — بانتظار الإضافة ]',
    },
    strategy: {
      en: '[ Short-form video hook testing & messaging funnel — pending ]',
      ar: '[ اختبار هوكات الفيديو ومسار الرسائل — بانتظار التوثيق ]',
    },
    contribution: {
      en: 'Video production, editing, media buying, and creative iteration.',
      ar: 'تصوير ومونتاج الإعلان، إدارة الحملة الممولة، وتطوير النسخ الإبداعية.',
    },
    coverImage: 'assets/images/system-mockup-placeholder.svg',
    creativeImage: 'assets/images/gallery-frame-placeholder.svg',
    adVideoSrc: '',
    screenshotImage: 'assets/images/system-mockup-placeholder.svg',
    mediaPaths: ['assets/images/system-mockup-placeholder.svg'],
    description: {
      en: 'Placeholder advertising case study ready for short-form video ad metrics and verified message/lead outcomes.',
      ar: 'نموذج جاهز لنتائج حملات الفيديو القصيرة والرسائل الموثّقة.',
    },
    metrics: [
      { key: 'reach', label: { en: 'Reach', ar: 'الوصول' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'impressions', label: { en: 'Impressions', ar: 'الظهور' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'engagement', label: { en: 'Engagement', ar: 'التفاعل' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'messages', label: { en: 'Messages', ar: 'الرسائل' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
      { key: 'cpr', label: { en: 'Cost Per Result', ar: 'تكلفة النتيجة' }, value: null, unit: '', pending: { en: 'Pending Verified Data', ar: 'بانتظار الرقم الموثّق' } },
    ],
    chartPoints: [18, 30, 52, 60, 79, 91],
    order: 2,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
];
