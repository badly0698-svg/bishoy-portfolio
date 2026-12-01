// Centralized Brand Registry
// 1) WORKED_WITH_BRANDS: Real brand logos uploaded to assets/brands/ (22 unique brands)
// 2) BRANDS: Placeholder brand slots for upcoming full case-study grouping (auto-hidden in production mode)

const BRAND_LOGO_FILES = [
  '0d7e5e97-d92e-4a0a-8963-c6f4259245a6.jfif',
  '187acf0f-451e-4b89-876c-d13174f2062f.jfif',
  '1acb328d-dc06-4e01-884a-2a86f3c8a4c5.jfif',
  '2932244d-3f02-4d26-bd62-b7e2262fa112.jfif',
  '39ede8ac-25d7-40f5-b071-6f9d681c55fe.jfif',
  '3de87bd3-9b14-4058-8079-be8b68540ba8.jfif',
  '40d595b5-13dc-4443-8626-a23b6102dc9a.jfif',
  '579a968b-d617-4564-899e-e35cc63ba11d.jfif',
  '6bd69c2b-5902-4cb9-9efe-fea7504b65e0.jfif',
  '7a2c6bbf-88f6-4dc6-af1d-5ef839a7a905.jfif',
  '7fe33236-663d-4e17-b8d9-dae32f341996.jfif',
  '99682856-3aca-45e7-8571-f1ad9d3c63c0.jfif',
  '9e1409f5-b7c4-4301-a9c1-118af5b85e4d.jfif',
  'a8b79dcc-9ce6-4380-a4c8-65402e745777.jfif',
  'b0fc1b11-97f4-4cfe-89de-14a883a42534.jfif',
  'b2187ec4-5c56-429d-b8e5-b656ec7af2ab.jfif',
  'b5fcb6af-8cfc-4ad0-9348-e88c74e32196.jfif',
  'cb3cc709-31b2-4c35-8587-f156b498da97.jfif',
  'dc261223-6260-4c7e-9ff8-d9e8a5366a7e.jfif',
  'dd1e0832-a860-4496-8c7f-43b8f07adc34.jfif',
  'ec7b303d-4794-498d-94fc-83d0883d4ca6.jfif',
  'fac412de-bb4c-4bf4-9077-68d9df1a3792.jfif',
];

export const WORKED_WITH_BRANDS = BRAND_LOGO_FILES.map((file, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `worked-brand-${num}`,
    brandId: `worked-brand-${num}`,
    title: {
      en: `Brand Partner ${num}`,
      ar: `براند ${num}`,
    },
    logoSrc: `assets/brands/${file}`,
    coverImage: `assets/brands/${file}`,
    mediaPaths: [`assets/brands/${file}`],
    category: 'team-collaboration',
    description: {
      en: '', // Intentionally blank until verified project contribution is supplied
      ar: '',
    },
    contribution: {
      en: '',
      ar: '',
    },
    order: idx + 1,
    featured: true,
    visible: true,
    isPlaceholder: false,
  };
});

export const BRANDS = [
  {
    id: 'brand-slot-01',
    title: { en: 'Brand Showcase Slot 01', ar: 'مساحة براند 01' },
    brandId: 'brand-slot-01',
    category: 'product-advertising',
    coverImage: 'assets/images/gallery-frame-placeholder.svg',
    mediaPaths: ['assets/images/gallery-frame-placeholder.svg'],
    description: {
      en: 'Placeholder brand slot ready for real commercial product branding, photography, and paid campaign assets.',
      ar: 'مساحة براند جاهزة لإضافة هوية منتج حقيقي وتصويره وحملاته الإعلانية.',
    },
    industry: { en: 'Consumer Brand (Pending)', ar: 'براند منتجات (قيد الإضافة)' },
    accent: '#D6FF35',
    order: 1,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
  {
    id: 'brand-slot-02',
    title: { en: 'Brand Showcase Slot 02', ar: 'مساحة براند 02' },
    brandId: 'brand-slot-02',
    category: 'food-advertising',
    coverImage: 'assets/images/gallery-frame-placeholder.svg',
    mediaPaths: ['assets/images/gallery-frame-placeholder.svg'],
    description: {
      en: 'Placeholder brand slot ready for F&B social media campaigns, food photography, and short-form Reels.',
      ar: 'مساحة براند جاهزة لحملات المطاعم والأغذية وتصوير الطعام وفيديوهات الريلز.',
    },
    industry: { en: 'Food & Beverage (Pending)', ar: 'أغذية ومشروبات (قيد الإضافة)' },
    accent: '#7047EB',
    order: 2,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
  {
    id: 'brand-slot-03',
    title: { en: 'Brand Showcase Slot 03', ar: 'مساحة براند 03' },
    brandId: 'brand-slot-03',
    category: 'branding',
    coverImage: 'assets/images/gallery-frame-placeholder.svg',
    mediaPaths: ['assets/images/gallery-frame-placeholder.svg'],
    description: {
      en: 'Placeholder brand slot ready for visual identity systems, typography posters, and launch campaigns.',
      ar: 'مساحة براند جاهزة لأنظمة الهوية البصرية وبوسترات التايبوجرافي وحملات الإطلاق.',
    },
    industry: { en: 'Creative Identity (Pending)', ar: 'هوية إبداعية (قيد الإضافة)' },
    accent: '#D6FF35',
    order: 3,
    featured: false,
    visible: true,
    isPlaceholder: true,
  },
];
