// Interactive Creative Guide Narrator (#nar): scroll-reactive comic assistant covering all 8 episodes
import { I18N } from '../data/i18n.js';

const SECTION_KEYS = [
  ['.hero', 'hero'],
  ['#ep1', 'ep1'],
  ['#ep2', 'ep2'],
  ['#ep3', 'ep3'],
  ['#ep4', 'ep4'],
  ['#ep5', 'ep5'],
  ['#systems', 'systems'],
  ['#gallery', 'gallery'],
  ['#ep6', 'ep6'],
];

let curIdx = -1;
let typeTimer = null;
let currentLang = 'en';

function say(i, force = false) {
  if (!force && i === curIdx) return;
  curIdx = i;
  clearInterval(typeTimer);
  const out = document.getElementById('nart');
  if (!out) return;

  const key = SECTION_KEYS[i]?.[1] || 'hero';
  const msg = (I18N[currentLang] || I18N.en).narrator.lines[key] || '';
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  if (calm) {
    out.textContent = msg;
    return;
  }

  let n = 0;
  out.textContent = '';
  typeTimer = setInterval(() => {
    n++;
    out.textContent = msg.slice(0, n);
    if (n >= msg.length) clearInterval(typeTimer);
  }, 22);
}

export function updateNarratorLang(lang) {
  currentLang = lang;
  const dict = (I18N[lang] || I18N.en).narrator;
  const tag = document.getElementById('nar-label');
  const toggleBtn = document.getElementById('narf');
  const closeBtn = document.getElementById('narx');
  if (tag) tag.textContent = dict.label;
  if (toggleBtn) toggleBtn.setAttribute('aria-label', dict.toggleAria);
  if (closeBtn) closeBtn.setAttribute('aria-label', dict.closeAria);
  if (curIdx >= 0) say(curIdx, true);
}

export function initNarrator(getLang) {
  currentLang = getLang();
  const els = SECTION_KEYS.map(([sel]) => document.querySelector(sel));
  const box = document.getElementById('narb');
  const narx = document.getElementById('narx');
  const narf = document.getElementById('narf');

  function pick() {
    const y = window.innerHeight * 0.5;
    let k = 0;
    els.forEach((e, i) => {
      if (e && e.getBoundingClientRect().top <= y) k = i;
    });
    say(k);
  }

  let q = false;
  window.addEventListener(
    'scroll',
    () => {
      if (q) return;
      q = true;
      requestAnimationFrame(() => {
        q = false;
        pick();
      });
    },
    { passive: true }
  );

  updateNarratorLang(currentLang);
  pick();

  if (narx && box) {
    narx.addEventListener('click', () => {
      box.classList.add('off');
      window.__sfx && window.__sfx('click');
    });
  }

  if (narf && box) {
    narf.addEventListener('click', () => {
      box.classList.toggle('off');
      window.__boom && window.__boom(narf);
      window.__sfx && window.__sfx('click');
    });
  }
}
