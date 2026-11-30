// Section 01: The Operations Mindset — 4 oversized scroll-animated keywords (PLAN — LEAD — EXECUTE — OPTIMIZE)
import { I18N } from '../data/i18n.js';
import { assignStaggerIndices } from '../animations/scroll-effects.js';

export function renderMindsetKeywords(lang) {
  const host = document.getElementById('kinetic-rack');
  if (!host) return;
  const kws = (I18N[lang] || I18N.en).ep1.keywords;
  host.innerHTML = kws
    .map(
      (item, idx) => `
        <article class="kw-card" style="--i:${idx}">
          <div class="kw-word">${item.word}</div>
          <div class="kw-sub">${item.arSub}</div>
          <p class="kw-note">${item.note}</p>
        </article>
      `
    )
    .join('');
  assignStaggerIndices();
}

export function initMindsetSection(getLang) {
  renderMindsetKeywords(getLang());

  const sec = document.getElementById('ep1');
  const rack = document.getElementById('kinetic-rack');
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!sec || !rack || calm) return;

  function updateKinetic() {
    const cards = rack.querySelectorAll('.kw-card');
    if (!cards.length) return;
    const r = sec.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -120 || r.top > vh + 120) return;

    const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
    cards.forEach((card, i) => {
      // Stagger each keyword individually along scroll progress
      const wave = Math.sin(p * Math.PI * 1.4 - i * 0.55);
      const y = (1 - Math.abs(wave)) * (i % 2 ? -10 : 10);
      const rot = wave * (i % 2 ? 2.4 : -2.4);
      const scale = 0.96 + Math.max(0, wave) * 0.06;
      card.style.setProperty('--kw-y', `${y.toFixed(1)}px`);
      card.style.setProperty('--kw-rot', `${rot.toFixed(2)}deg`);
      card.style.setProperty('--kw-scale', scale.toFixed(3));
    });
  }

  let queued = false;
  window.addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        updateKinetic();
      });
    },
    { passive: true }
  );
  updateKinetic();
}
