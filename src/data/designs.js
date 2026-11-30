// EP02: THE DESIGN LAB — Centralized Graphic Design Exhibition Data
// Supports brand grouping (multiple designs per brand) and all 8 creative design categories.
export const DESIGN_CATEGORIES = [
  { id: 'all', label: { en: 'All Designs', ar: 'كل التصاميم' } },
  { id: 'social-media', label: { en: 'Social Media Designs', ar: 'تصاميم السوشيال ميديا' } },
  { id: 'product-advertising', label: { en: 'Product Advertising', ar: 'إعلانات المنتجات' } },
  { id: 'food-advertising', label: { en: 'Food Advertising', ar: 'إعلانات الطعام' } },
  { id: 'branding', label: { en: 'Branding', ar: 'الهوية البصرية' } },
  { id: 'typography', label: { en: 'Typography', ar: 'التايبوجرافي' } },
  { id: 'promotional-campaigns', label: { en: 'Promotional Campaigns', ar: 'الحملات الترويجية' } },
  { id: 'youtube-thumbnails', label: { en: 'YouTube Thumbnails', ar: 'صور يوتيوب المصغرة' } },
  { id: 'creative-posters', label: { en: 'Creative Posters', ar: 'البوسترات الإبداعية' } },
];

export const DESIGNS = [
  {
    id: 'des-brand01-suite',
    title: { en: 'Product Launch Visual Suite [Slot 01]', ar: 'حزمة إطلاق منتج إعلانية [نموذج 01]' },
    brandId: 'brand-slot-01',
    category: 'product-advertising',
    coverImage: 'assets/images/gallery-frame-placeholder.svg',
    mediaPaths: [
      {
        src: 'assets/images/gallery-frame-placeholder.svg',
        title: { en: 'Hero Key Visual Poster', ar: 'البوستر الرئيسي للحملة' },
        category: 'product-advertising',
        aspect: 'portrait',
      },
      {
        src: 'assets/images/system-mockup-placeholder.svg',
        title: { en: 'Social Carousel Slide 01', ar: 'تصميم كاروسيل سوشيال ميديا' },
        category: 'social-media',
        aspect: 'square',
      },
      {
        src: 'assets/images/episode1-frame.svg',
        title: { en: 'Promotional Offer Banner', ar: 'بانر العرض الترويجي' },
        category: 'promotional-campaigns',
        aspect: 'landscape',
      },
    ],
    description: {
      en: 'Brand-grouped placeholder ready for multiple product advertising, social media, and campaign visuals under one brand.',
      ar: 'مجموعة تصاميم مرتبطة ببراند واحد جاهزة لإضافة بوسترات المنتجات والسوشيال ميديا والحملات.',
    },
    swatches: ['#D6FF35', '#10121B', '#7047EB', '#F4F1E8'],
    order: 1,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
  {
    id: 'des-brand02-food',
    title: { en: 'Food & Beverage Campaign Set [Slot 02]', ar: 'سلسلة إعلانات مطاعم وأغذية [نموذج 02]' },
    brandId: 'brand-slot-02',
    category: 'food-advertising',
    coverImage: 'assets/images/gallery-frame-placeholder.svg',
    mediaPaths: [
      {
        src: 'assets/images/gallery-frame-placeholder.svg',
        title: { en: 'Signature Dish Ad Poster', ar: 'بوستر إعلان الوجبة الرئيسية' },
        category: 'food-advertising',
        aspect: 'portrait',
      },
      {
        src: 'assets/images/system-mockup-placeholder.svg',
        title: { en: 'Story & Reels Cover Frame', ar: 'غلاف ستوري وريلز' },
        category: 'social-media',
        aspect: 'portrait',
      },
    ],
    description: {
      en: 'Placeholder collection ready for appetizing food advertising visuals, typography overlays, and social promos.',
      ar: 'مجموعة جاهزة لإعلانات الطعام وتصاميم العروض وتايبوجرافي السوشيال ميديا.',
    },
    swatches: ['#FF6B35', '#10121B', '#D6FF35', '#FFFFFF'],
    order: 2,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
  {
    id: 'des-brand03-identity',
    title: { en: 'Brand Identity & Typography Posters [Slot 03]', ar: 'الهوية البصرية وبوسترات التايبوجرافي [نموذج 03]' },
    brandId: 'brand-slot-03',
    category: 'branding',
    coverImage: 'assets/images/gallery-frame-placeholder.svg',
    mediaPaths: [
      {
        src: 'assets/images/gallery-frame-placeholder.svg',
        title: { en: 'Brand Guidelines & Logo Lockup', ar: 'دليل الهوية البصرية والشعار' },
        category: 'branding',
        aspect: 'landscape',
      },
      {
        src: 'assets/images/episode1-frame.svg',
        title: { en: 'Experimental Typography Poster', ar: 'بوستر تايبوجرافي تجريبي' },
        category: 'typography',
        aspect: 'portrait',
      },
      {
        src: 'assets/images/system-mockup-placeholder.svg',
        title: { en: 'Creative Exhibition Poster', ar: 'بوستر إبداعي حر' },
        category: 'creative-posters',
        aspect: 'portrait',
      },
    ],
    description: {
      en: 'Placeholder collection ready for complete branding deliverables, kinetic typography posters, and creative direction.',
      ar: 'مساحة جاهزة لمشاريع الهوية البصرية وبوسترات التايبوجرافي والتوجيه الفني.',
    },
    swatches: ['#7047EB', '#D6FF35', '#10121B', '#F4F1E8'],
    order: 3,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
  {
    id: 'des-yt-thumbs',
    title: { en: 'High-CTR YouTube Thumbnails [Slot 04]', ar: 'تصاميم صور يوتيوب المصغرة [نموذج 04]' },
    brandId: 'brand-slot-01',
    category: 'youtube-thumbnails',
    coverImage: 'assets/images/system-mockup-placeholder.svg',
    mediaPaths: [
      {
        src: 'assets/images/system-mockup-placeholder.svg',
        title: { en: 'Creator Episode Thumbnail', ar: 'صورة مصغرة لحلقة يوتيوب' },
        category: 'youtube-thumbnails',
        aspect: 'landscape',
      },
    ],
    description: {
      en: 'Placeholder slot ready for high-contrast YouTube thumbnail compositions designed for click-through performance.',
      ar: 'مساحة جاهزة لتصميمات صور يوتيوب المصغرة عالية التباين وجذب النقرات.',
    },
    swatches: ['#D6FF35', '#10121B', '#FFFFFF'],
    order: 4,
    featured: false,
    visible: true,
    isPlaceholder: true,
  },
];
