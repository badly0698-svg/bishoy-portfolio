// EP07: THE PROOF OF WORK — Integrated Brand Campaign Case Studies
// Allows visitors to explore one brand and its entire marketing journey with animated fullscreen chapter navigation.
import { CASE_STUDIES } from '../data/case-studies.js';
import { filterByMode, getBrandById, isProductionMode } from '../data/content-config.js';

let currentLang = 'en';
let activeChapterKey = 'identity';

const CHAPTER_KEYS = ['identity', 'objective', 'creativeDirection', 'production', 'paidAdsAndResults'];

function renderCaseChapterModal(cs, chapterKey) {
  activeChapterKey = chapterKey;
  const modal = document.getElementById('case-modal');
  const titleEl = document.getElementById('case-modal-title');
  const bodyEl = document.getElementById('case-modal-body');
  if (!modal || !bodyEl) return;

  const isAr = currentLang === 'ar';
  const brand = getBrandById(cs.brandId);
  const brandLabel = brand ? brand.title[currentLang] || brand.title.en : cs.brandName[currentLang] || cs.brandName.en;
  const ch = cs.chapters[chapterKey] || cs.chapters.identity;

  if (titleEl) titleEl.textContent = `${brandLabel} · ${cs.title[currentLang] || cs.title.en}`;

  bodyEl.innerHTML = `
    <div class="case-chapter-nav" role="tablist">
      ${CHAPTER_KEYS.map((k, idx) => {
        const cObj = cs.chapters[k];
        if (!cObj) return '';
        return `<button type="button" class="case-ch-tab ${k === chapterKey ? 'active' : ''}" data-case-ch="${k}">${
          String(idx + 1).padStart(2, '0')
        }</button>`;
      }).join('')}
    </div>

    <div class="case-chapter-stage">
      <div class="case-ch-visual">
        <img src="${ch.image || cs.coverImage}" alt="${ch.title[currentLang] || ch.title.en}">
      </div>
      <div class="case-ch-copy">
        <h4>${ch.title[currentLang] || ch.title.en}</h4>
        <p>${ch.text[currentLang] || ch.text.en}</p>
        <div class="case-role-pill">
          <b>${isAr ? 'دوري الفعلي:' : 'My Actual Role:'}</b>
          <span>${cs.role[currentLang] || cs.role.en}</span>
        </div>
      </div>
    </div>

    <div class="case-chapter-arrows">
      <button type="button" class="sys-open-btn" id="case-prev-ch">${isAr ? '← الفصل السابق' : '← Prev Chapter'}</button>
      <button type="button" class="sys-open-btn" id="case-next-ch">${isAr ? 'الفصل التالي →' : 'Next Chapter →'}</button>
    </div>
  `;

  bodyEl.querySelectorAll('[data-case-ch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderCaseChapterModal(cs, btn.getAttribute('data-case-ch'));
      window.__sfx && window.__sfx('click');
    });
  });

  const curIdx = CHAPTER_KEYS.indexOf(chapterKey);
  document.getElementById('case-prev-ch')?.addEventListener('click', () => {
    const prev = CHAPTER_KEYS[(curIdx - 1 + CHAPTER_KEYS.length) % CHAPTER_KEYS.length];
    renderCaseChapterModal(cs, prev);
    window.__sfx && window.__sfx('click');
  });
  document.getElementById('case-next-ch')?.addEventListener('click', () => {
    const next = CHAPTER_KEYS[(curIdx + 1) % CHAPTER_KEYS.length];
    renderCaseChapterModal(cs, next);
    window.__sfx && window.__sfx('click');
  });

  modal.classList.add('show');
}

export function renderGallerySection(lang) {
  currentLang = lang;
  const host = document.getElementById('ops-gallery');
  if (!host) return;

  const isAr = lang === 'ar';
  const prod = isProductionMode();
  const items = filterByMode(CASE_STUDIES);

  if (prod && !items.length) {
    host.innerHTML = `<div class="prod-empty">${
      isAr ? 'جاري إضافة دراسات الحالة المتكاملة للبراندات.' : 'Verified integrated brand campaign case studies are being added.'
    }</div>`;
    return;
  }

  host.innerHTML = `
    ${
      !prod
        ? `<div class="dev-badge">${
            isAr
              ? 'دراسات حالة متكاملة — استكشف رحلة البراند الكاملة (تصميم + تصوير + فيديو + إعلانات) في src/data/case-studies.js'
              : 'INTEGRATED BRAND CAMPAIGNS — EXPLORE FULL BRAND JOURNEYS IN src/data/case-studies.js (AUTO-HIDDEN IN PRODUCTION)'
          }</div>`
        : ''
    }
    <div class="campaigns-grid">
      ${items
        .map((cs) => {
          const brand = getBrandById(cs.brandId);
          const brandLabel = brand ? brand.title[lang] || brand.title.en : cs.brandName[lang] || cs.brandName.en;
          return `
            <article class="campaign-case-card reveal" data-case-open="${cs.id}">
              <div class="campaign-cover">
                <img src="${cs.coverImage}" alt="${cs.title[lang] || cs.title.en}" loading="lazy">
                <span class="campaign-brand-tag">${brandLabel}</span>
              </div>
              <div class="campaign-body">
                <h3>${cs.title[lang] || cs.title.en}</h3>
                <p>${cs.description[lang] || cs.description.en}</p>
                <div class="campaign-disciplines">
                  <span>${isAr ? 'الهوية' : 'Identity'}</span>
                  <span>${isAr ? 'التصميم' : 'Design'}</span>
                  <span>${isAr ? 'التصوير' : 'Photo'}</span>
                  <span>${isAr ? 'الفيديو' : 'Video'}</span>
                  <span>${isAr ? 'الإعلانات' : 'Paid Ads'}</span>
                </div>
                <button type="button" class="sys-open-btn" data-case-open="${cs.id}">${
                  isAr ? 'فتح رحلة الحملة الكاملة ⤢' : 'Explore Full Campaign Journey ⤢'
                }</button>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  host.querySelectorAll('[data-case-open]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = el.getAttribute('data-case-open');
      const cs = CASE_STUDIES.find((c) => c.id === id);
      if (cs) {
        renderCaseChapterModal(cs, 'identity');
        window.__sfx && window.__sfx('transition');
      }
    });
  });
}

export function initGallerySection(getLang) {
  renderGallerySection(getLang());
  const modal = document.getElementById('case-modal');
  const closeBtn = document.getElementById('case-modal-close');
  closeBtn?.addEventListener('click', () => modal?.classList.remove('show'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('show');
  });
}
