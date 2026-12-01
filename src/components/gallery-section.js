// EP07: THE PROOF OF WORK — Integrated Brand Campaign Case Studies + Artistic "BEHIND THE CREATIVE" Gallery
import { CASE_STUDIES } from '../data/case-studies.js';
import { PERSONAL_BTS_CATEGORIES, PERSONAL_BTS_MEDIA } from '../data/personal-media.js';
import { filterByMode, getBrandById, isProductionMode } from '../data/content-config.js';
import { openMediaViewer } from './media-viewer.js';

let currentLang = 'en';
let activeChapterKey = 'identity';
let activeBtsCat = 'all';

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

function renderBehindTheCreativeHtml(lang) {
  const isAr = lang === 'ar';
  const allBts = PERSONAL_BTS_MEDIA.filter((m) => m.visible !== false).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  if (!allBts.length) return '';

  // Only show categories that actually have media (auto-hides empty folders like design/ or team/)
  const activeFolders = new Set(allBts.map((m) => m.folder));
  const cats = PERSONAL_BTS_CATEGORIES.filter((c) => c.id === 'all' || activeFolders.has(c.id));
  const list = activeBtsCat === 'all' ? allBts : allBts.filter((m) => m.folder === activeBtsCat);

  return `
    <div class="bts-creative-gallery">
      <div class="bts-head">
        <span class="bts-kicker">${isAr ? 'كواليس الإبداع' : 'BEHIND THE CREATIVE'}</span>
        <h3>${isAr ? 'لقطات حقيقية من خلف الكاميرا ومكتب المونتاج' : 'Authentic Moments Behind The Camera & Editing Desk'}</h3>
      </div>

      <div class="sys-filters">
        ${cats
          .map(
            (c) => `<button type="button" class="sys-cat ${activeBtsCat === c.id ? 'active' : ''}" data-bts-cat="${c.id}">${
              c.label[lang] || c.label.en
            }</button>`
          )
          .join('')}
      </div>

      <div class="bts-comic-grid">
        ${list
          .map(
            (m, i) => `
          <article class="bts-comic-frame reveal" data-bts-idx="${i}" style="--bts-rot:${i % 2 === 0 ? '-1.2deg' : '1.2deg'}">
            <div class="bts-img-wrap">
              ${
                m.type === 'video' && m.videoSrc
                  ? `<video preload="none" playsinline poster="${m.posterSrc || m.src}" data-src="${m.videoSrc}"></video>`
                  : `<img src="${encodeURI(m.src)}" alt="${m.title[lang] || m.title.en}" loading="lazy" decoding="async">`
              }
              <span class="bts-tag">${m.tag[lang] || m.tag.en}</span>
            </div>
            <div class="bts-meta">
              <h4>${m.title[lang] || m.title.en}</h4>
              <p>${m.caption[lang] || m.caption.en}</p>
            </div>
          </article>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderGallerySection(lang) {
  currentLang = lang;
  const host = document.getElementById('ops-gallery');
  if (!host) return;

  const isAr = lang === 'ar';
  const prod = isProductionMode();
  const items = filterByMode(CASE_STUDIES);
  const btsHtml = renderBehindTheCreativeHtml(lang);

  host.innerHTML = `
    ${btsHtml}
    ${
      !prod
        ? `<div class="dev-badge">${
            isAr
              ? 'دراسات حالة متكاملة — استكشف رحلة البراند الكاملة (تصميم + تصوير + فيديو + إعلانات) في src/data/case-studies.js'
              : 'INTEGRATED BRAND CAMPAIGNS — EXPLORE FULL BRAND JOURNEYS IN src/data/case-studies.js (AUTO-HIDDEN IN PRODUCTION)'
          }</div>`
        : ''
    }
    ${
      items.length
        ? `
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
    `
        : !btsHtml
        ? `<div class="prod-empty">${
            isAr ? 'جاري إضافة دراسات الحالة المتكاملة للبراندات.' : 'Verified integrated brand campaign case studies are being added.'
          }</div>`
        : ''
    }
  `;

  // Bind BTS category filters
  host.querySelectorAll('[data-bts-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBtsCat = btn.getAttribute('data-bts-cat');
      renderGallerySection(currentLang);
      window.__sfx && window.__sfx('click');
    });
  });

  // Bind BTS fullscreen viewer + subtle 3D parallax
  const allBts = PERSONAL_BTS_MEDIA.filter((m) => m.visible !== false).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  const btsList = activeBtsCat === 'all' ? allBts : allBts.filter((m) => m.folder === activeBtsCat);
  host.querySelectorAll('.bts-comic-frame').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.getAttribute('data-bts-idx')) || 0;
      const viewerItems = btsList.map((m) => ({
        type: m.type || 'image',
        src: encodeURI(m.src),
        videoSrc: m.videoSrc ? encodeURI(m.videoSrc) : '',
        posterSrc: m.posterSrc ? encodeURI(m.posterSrc) : '',
        title: m.title[currentLang] || m.title.en,
        caption: m.caption[currentLang] || m.caption.en,
      }));
      openMediaViewer(viewerItems, idx);
    });

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${nx * 10}deg) rotateX(${-ny * 9}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  // Bind Brand Case Study modal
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
