// Unified Personal Content Management & Visibility Controller (Development vs Production)
import { AUDIO_CONFIG, THEME } from './config.js';
import { PERSONAL_INFO } from './personal-info.js';
import { CONTACT_ITEMS } from './contact.js';
import { BRANDS, WORKED_WITH_BRANDS } from './brands.js';
import { DESIGN_CATEGORIES, DESIGNS } from './designs.js';
import { PHOTO_CATEGORIES, PHOTOGRAPHY_ITEMS } from './photography.js';
import { VIDEO_CATEGORIES, VIDEOS } from './videos.js';
import { AD_PLATFORMS, ADVERTISING_CAMPAIGNS } from './advertising.js';
import { AI_CATEGORIES, AI_WORKFLOW_STEPS, AI_PROJECTS } from './ai-projects.js';
import { CASE_STUDIES } from './case-studies.js';

export const CONTENT_MODE = {
  defaultMode: 'development', // Switch to 'production' once verified assets replace placeholders
};

export function getContentMode() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('mode');
    if (q === 'prod' || q === 'production') return 'production';
    if (q === 'dev' || q === 'development') return 'development';
  } catch {
    // Ignore URL parsing issues
  }
  return CONTENT_MODE.defaultMode;
}

export function isProductionMode() {
  return getContentMode() === 'production';
}

export function filterByMode(items) {
  if (!Array.isArray(items)) return [];
  const visible = items.filter((item) => item.visible !== false);
  const sorted = [...visible].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  if (isProductionMode()) {
    return sorted.filter((item) => !item.isPlaceholder);
  }
  return sorted;
}

export function getBrandById(brandId) {
  return BRANDS.find((b) => b.id === brandId) || null;
}

export const PERSONAL_CONTENT = {
  theme: THEME,
  personal: PERSONAL_INFO,
  audio: AUDIO_CONFIG,
  brands: BRANDS,
  workedWithBrands: WORKED_WITH_BRANDS,
  designCategories: DESIGN_CATEGORIES,
  designs: DESIGNS,
  photoCategories: PHOTO_CATEGORIES,
  photography: PHOTOGRAPHY_ITEMS,
  videoCategories: VIDEO_CATEGORIES,
  videos: VIDEOS,
  adPlatforms: AD_PLATFORMS,
  advertising: ADVERTISING_CAMPAIGNS,
  aiCategories: AI_CATEGORIES,
  aiWorkflowSteps: AI_WORKFLOW_STEPS,
  aiProjects: AI_PROJECTS,
  caseStudies: CASE_STUDIES,
  contacts: CONTACT_ITEMS,
};
