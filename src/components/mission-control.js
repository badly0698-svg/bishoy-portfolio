// EP03: THROUGH MY LENS — Interactive Camera-Inspired Photography Showcase
// Features: Viewfinder overlay, shutter transition, film contact sheet, collection filters, conditional before/after slider, fullscreen viewer.
import { PHOTO_CATEGORIES, PHOTOGRAPHY_ITEMS } from '../data/photography.js';
import { filterByMode, isProductionMode } from '../data/content-config.js';
import { openMediaViewer } from './media-viewer.js';

let activePhotoCat = 'all';
let selectedPhotoId = PHOTOGRAPHY_ITEMS[0]?.id || '';
let currentLang = 'en';

function getVisiblePhotos() {
  const all = filterByMode(PHOTOGRAPHY_ITEMS);
  if (activePhotoCat === 'all') return all;
  return all.filter((p) => p.category === activePhotoCat);
}

export function renderMissionControl(lang) {
  currentLang = lang;
  const host = document.getElementById('mission-control');
  if (!host) return;

  const isAr = lang === 'ar';
  const prod = isProductionMode();
  const items = getVisiblePhotos();

  if (prod && !items.length && activePhotoCat === 'all') {
    host.innerHTML = `<div class="prod-empty">${
      isAr ? 'جاري إضافة مجموعات التصوير الفوتوغرافي الموثّقة.' : 'Verified photography collections are being curated.'
    }</div>`;
    return;
  }

  let active = items.find((p) => p.id === selectedPhotoId) || items[0] || null;
  if (active) selectedPhotoId = active.id;
  const hasBeforeAfter = Boolean(active && active.beforeSrc && active.afterSrc);

  host.innerHTML = `
    <div class="lens-studio">
      ${
        !prod
          ? `<div class="dev-badge">${
              isAr
                ? 'استوديو العدسة — أضف صورك الحقيقية في src/data/photography.js (سلايدر قبل/بعد يتفعل تلقائياً عند توفر الصورتين)'
                : 'CAMERA STUDIO READY — ADD REAL PHOTOS IN src/data/photography.js (BEFORE/AFTER AUTO-ENABLES WHEN BOTH IMAGES EXIST)'
            }</div>`
          : ''
      }

      <div class="sys-filters">
        ${PHOTO_CATEGORIES.map(
          (c) => `<button type="button" class="sys-cat ${activePhotoCat === c.id ? 'active' : ''}" data-photo-cat="${c.id}">${
            c.label[lang] || c.label.en
          }</button>`
        ).join('')}
      </div>

      ${
        active
          ? `
        <div class="viewfinder-stage" id="vf-stage">
          <div class="vf-hud-top">
            <span class="vf-rec"><i></i> RAW · AF-C</span>
            <span class="vf-meta">${active.cameraMeta || '50mm · f/2.8 · ISO 100'}</span>
            <button type="button" class="vf-open-btn" id="vf-fullscreen">${isAr ? 'عرض كامل ⤢' : 'Fullscreen ⤢'}</button>
          </div>

          <div class="vf-frame">
            <span class="vf-corner tl"></span><span class="vf-corner tr"></span>
            <span class="vf-corner bl"></span><span class="vf-corner br"></span>
            <svg class="vf-aperture" viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="8 6"/>
              <circle cx="60" cy="60" r="18" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <line x1="60" y1="2" x2="60" y2="26" stroke="currentColor" stroke-width="1.5"/>
              <line x1="60" y1="94" x2="60" y2="118" stroke="currentColor" stroke-width="1.5"/>
              <line x1="2" y1="60" x2="26" y2="60" stroke="currentColor" stroke-width="1.5"/>
              <line x1="94" y1="60" x2="118" y2="60" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            <div class="vf-shutter-flash" id="vf-flash" aria-hidden="true"></div>
            ${
              hasBeforeAfter
                ? `
              <div class="ba-slider inline-ba">
                <img class="ba-after" src="${active.afterSrc}" alt="${active.title[lang] || active.title.en}">
                <div class="ba-before-wrap" style="width:50%">
                  <img class="ba-before" src="${active.beforeSrc}" alt="Before Retouch">
                </div>
                <div class="ba-handle" style="left:50%"><span>⇄</span></div>
                <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Before and after comparison">
              </div>
            `
                : `<img class="vf-main-img" src="${active.coverImage}" alt="${active.title[lang] || active.title.en}">`
            }
          </div>

          <div class="vf-caption-bar">
            <div>
              <strong>${active.title[lang] || active.title.en}</strong>
              <p>${active.description[lang] || active.description.en}</p>
            </div>
            <span class="vf-ba-note">${
              hasBeforeAfter
                ? isAr ? 'مقارنة قبل / بعد مفعّلة' : 'Before / After Enabled'
                : isAr ? 'أضف صورتي قبل وبعد لتفعيل المقارنة' : 'Before/After activates when both raw & edited photos are set'
            }</span>
          </div>
        </div>

        <div class="contact-sheet" aria-label="${isAr ? 'شريط الصور' : 'Film Contact Sheet'}">
          ${items
            .map(
              (p, i) => `
            <button type="button" class="sheet-frame ${p.id === active.id ? 'active' : ''}" data-photo-pick="${p.id}">
              <span class="sheet-num">FRAME ${String(i + 1).padStart(2, '0')}</span>
              <img src="${p.coverImage}" alt="${p.title[lang] || p.title.en}" loading="lazy">
              <span class="sheet-title">${p.title[lang] || p.title.en}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `
          : `<div class="prod-empty">${isAr ? 'لا توجد صور في هذه المجموعة حالياً.' : 'No photos in this collection yet.'}</div>`
      }
    </div>
  `;

  host.querySelectorAll('[data-photo-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePhotoCat = btn.getAttribute('data-photo-cat');
      renderMissionControl(currentLang);
      window.__sfx && window.__sfx('click');
    });
  });

  host.querySelectorAll('[data-photo-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPhotoId = btn.getAttribute('data-photo-pick');
      renderMissionControl(currentLang);
      const flash = document.getElementById('vf-flash');
      if (flash) {
        flash.classList.remove('snap');
        void flash.offsetWidth;
        flash.classList.add('snap');
      }
      window.__sfx && window.__sfx('click');
    });
  });

  // Inline Before/After slider binding
  const range = host.querySelector('.inline-ba .ba-range');
  if (range) {
    const wrap = host.querySelector('.inline-ba .ba-before-wrap');
    const handle = host.querySelector('.inline-ba .ba-handle');
    range.addEventListener('input', () => {
      const pct = `${range.value}%`;
      if (wrap) wrap.style.width = pct;
      if (handle) handle.style.left = pct;
    });
  }

  document.getElementById('vf-fullscreen')?.addEventListener('click', () => {
    const viewerList = items.map((p) => ({
      type: 'image',
      src: p.coverImage,
      beforeSrc: p.beforeSrc || '',
      afterSrc: p.afterSrc || '',
      title: p.title[currentLang] || p.title.en,
      caption: `${p.cameraMeta ? p.cameraMeta + ' — ' : ''}${p.description[currentLang] || p.description.en}`,
    }));
    const idx = Math.max(0, items.findIndex((p) => p.id === active?.id));
    openMediaViewer(viewerList, idx);
  });
}

export function initMissionControl(getLang) {
  renderMissionControl(getLang());
}
