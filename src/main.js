// Application entry point for Bishoy Adly Youssef — Full-Stack Marketer & Creative Specialist Portfolio
import { initI18n } from './components/i18n-controller.js';
import { PERSONAL_INFO } from './data/personal-info.js';
import { initMicroFx } from './animations/micro-fx.js';
import { initScrollEffects } from './animations/scroll-effects.js';
import { initHeroParallax } from './animations/hero-parallax.js';
import { initHeroCanvas } from './animations/hero-canvas.js';
import { initAudioManager } from './media/audio-manager.js';
import { initVideoLoader } from './media/video-loader.js';
import { initMindsetSection } from './components/mindset-section.js';
import { initWorkflowNetwork } from './components/workflow-network.js';
import { initTeamCards } from './components/team-cards.js';
import { initMissionControl } from './components/mission-control.js';
import { initProjectsShowcase } from './components/projects-showcase.js';
import { initKpiDashboard } from './components/kpi-dashboard.js';
import { initBrandsShowcase } from './components/brands-showcase.js';
import { initGallerySection } from './components/gallery-section.js';
import { initContactHub } from './components/contact-hub.js';
import { initNarrator } from './components/narrator.js';
import { initThreeWorld } from './animations/three-world.js';

const getLang = initI18n();

const portraitImg = document.getElementById('hero-portrait-img');
const portraitNote = document.getElementById('portrait-slot-note');
if (portraitImg && PERSONAL_INFO.portraitSrc) {
  portraitImg.src = encodeURI(PERSONAL_INFO.portraitSrc);
}
if (portraitNote) {
  portraitNote.hidden = !PERSONAL_INFO.portraitIsPlaceholder;
}

initMicroFx();
initAudioManager();
initHeroParallax();
initHeroCanvas();
initMindsetSection(getLang);
initWorkflowNetwork(getLang);
initTeamCards(getLang);
initMissionControl(getLang);
initProjectsShowcase(getLang);
initKpiDashboard(getLang);
initBrandsShowcase(getLang);
initGallerySection(getLang);
initVideoLoader();
initContactHub(getLang);
initNarrator(getLang);
initScrollEffects();
initThreeWorld();
