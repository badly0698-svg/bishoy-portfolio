// Bilingual AR / EN Controller: RTL/LTR layout switching, localStorage persistence, and animation preservation
import { I18N } from '../data/i18n.js';
import { updateHeroRoles } from '../animations/hero-parallax.js';
import { updateSfxLabel } from '../media/audio-manager.js';
import { renderMindsetKeywords } from './mindset-section.js';
import { renderWorkflowNetwork } from './workflow-network.js';
import { renderTeamCards } from './team-cards.js';
import { renderMissionControl } from './mission-control.js';
import { renderProjectsShowcase } from './projects-showcase.js';
import { renderKpiDashboard } from './kpi-dashboard.js';
import { renderBrandsShowcase } from './brands-showcase.js';
import { renderGallerySection } from './gallery-section.js';
import { renderContactHub } from './contact-hub.js';
import { updateNarratorLang } from './narrator.js';

const STORAGE_KEY = 'bishoy_portfolio_lang';

function getPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

export function getSavedLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    // Ignore storage restriction
  }
  return 'en';
}

export function applyLanguage(lang) {
  const safeLang = lang === 'ar' ? 'ar' : 'en';
  const dict = I18N[safeLang];

  document.documentElement.lang = safeLang;
  document.documentElement.dir = safeLang === 'ar' ? 'rtl' : 'ltr';
  document.title = dict.metaTitle;

  try {
    localStorage.setItem(STORAGE_KEY, safeLang);
  } catch {
    // Ignore storage restriction
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = getPath(dict, el.getAttribute('data-i18n'));
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  const tickerTrack = document.getElementById('hero-ticker');
  if (tickerTrack) {
    tickerTrack.textContent = dict.hero.ticker + dict.hero.ticker;
  }

  const nav = document.getElementById('topnav');
  if (nav) nav.setAttribute('aria-label', dict.navLabel);
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = dict.controls.langBtn;
    langBtn.setAttribute('aria-label', dict.controls.langAria);
  }
  const sndBtn = document.getElementById('snd');
  if (sndBtn) sndBtn.setAttribute('aria-label', dict.controls.soundLabel);

  renderMindsetKeywords(safeLang);
  updateHeroRoles(safeLang);
  updateSfxLabel(safeLang);
  renderWorkflowNetwork(safeLang);
  renderTeamCards(safeLang);
  renderMissionControl(safeLang);
  renderProjectsShowcase(safeLang);
  renderKpiDashboard(safeLang);
  renderBrandsShowcase(safeLang);
  renderGallerySection(safeLang);
  renderContactHub(safeLang);
  updateNarratorLang(safeLang);

  return safeLang;
}

export function initI18n(onChange) {
  let lang = getSavedLang();
  applyLanguage(lang);

  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      lang = lang === 'en' ? 'ar' : 'en';
      applyLanguage(lang);
      if (onChange) onChange(lang);
      window.__sfx && window.__sfx('transition');
    });
  }

  return () => lang;
}
