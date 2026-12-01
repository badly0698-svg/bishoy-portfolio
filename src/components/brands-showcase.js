// BRANDS I'VE WORKED WITH — Smooth opposite-direction interactive marquee + drag/swipe + View All + Brand Profiles
import { WORKED_WITH_BRANDS } from '../data/brands.js';
import { DESIGNS } from '../data/designs.js';
import { PHOTOGRAPHY_ITEMS } from '../data/photography.js';
import { VIDEOS } from '../data/videos.js';
import { ADVERTISING_CAMPAIGNS } from '../data/advertising.js';
import { AI_PROJECTS } from '../data/ai-projects.js';
import { CASE_STUDIES } from '../data/case-studies.js';

let currentLang = 'en';
let showAllGrid = false;
let marqueeRaf = null;

function getBrandLinkedAssets(brandId) {
  const realOnly = (arr) => arr.filter((x) => !x.isPlaceholder && x.visible !== false && x.brandId === brandId);
  return {
    designs: realOnly(DESIGNS),
    photography: realOnly(PHOTOGRAPHY_ITEMS),
    videos: realOnly(VIDEOS),
    advertising: realOnly(ADVERTISING_CAMPAIGNS),
    ai: realOnly(AI_PROJECTS),
    campaigns: realOnly(CASE_STUDIES),
  };
}

function openBrandProfile(brand) {
  const modal = document.getElementById('case-modal');
  const titleEl = document.getElementById('case-modal-title');
  const bodyEl = document.getElementById('case-modal-body');
  if (!modal || !bodyEl) return;

  const isAr = currentLang === 'ar';
  const linked = getBrandLinkedAssets(brand.brandId);
  const totalAssets =
    linked.designs.length +
    linked.photography.length +
    linked.videos.length +
    linked.advertising.length +
    linked.ai.length +
    linked.campaigns.length;

  if (titleEl) {
    titleEl.textContent = `${brand.title[currentLang] || brand.title.en} · ${
      isAr ? 'ملف البراند' : 'Brand Profile'
    }`;
  }

  const slotLabels = [
    { key: 'designs', label: isAr ? 'التصاميم الجرافيكية' : 'Graphic Designs', count: linked.designs.length },
    { key: 'photography', label: isAr ? 'التصوير الفوتوغرافي' : 'Photography', count: linked.photography.length },
    { key: 'videos', label: isAr ? 'الفيديو والريلز والمونتاج' : 'Reels, Video & Editing', count: linked.videos.length },
    { key: 'advertising', label: isAr ? 'الإعلانات الممولة' : 'Paid Advertising', count: linked.advertising.length },
    { key: 'ai', label: isAr ? 'الإنتاج بالذكاء الاصطناعي' : 'AI Creative Production', count: linked.ai.length },
    { key: 'campaigns', label: isAr ? 'الحملات التسويقية' : 'Marketing Campaigns', count: linked.campaigns.length },
  ];

  bodyEl.innerHTML = `
    <div class="brand-profile-modal">
      <div class="brand-profile-head">
        <div class="brand-profile-logo">
          <img src="${encodeURI(brand.logoSrc)}" alt="${brand.title[currentLang] || brand.title.en}">
        </div>
        <div class="brand-profile-info">
          <span class="brand-collab-pill">${
            isAr ? 'مشاركة ضمن فرق تسويق وإبداع متخصصة' : 'Creative & Marketing Team Collaboration'
          }</span>
          <h4>${brand.title[currentLang] || brand.title.en}</h4>
          <p>${
            brand.contribution?.[currentLang] ||
            (isAr
              ? 'ملف مخصص لتوثيق المساهمات الإبداعية والتسويقية الفعلية لهذا البراند فور إضافة أعماله.'
              : 'Dedicated brand profile ready to connect verified designs, shoots, videos, ads, and actual contributions.')
          }</p>
        </div>
      </div>

      <div class="brand-profile-slots">
        ${slotLabels
          .map(
            (s) => `
          <div class="brand-slot-chip ${s.count > 0 ? 'has-items' : ''}">
            <b>${s.label}</b>
            <span>${s.count > 0 ? s.count : isAr ? 'جاهز للربط' : 'Ready'}</span>
          </div>
        `
          )
          .join('')}
      </div>

      ${
        totalAssets > 0
          ? `<div class="brand-linked-grid">
              ${[...linked.designs, ...linked.photography, ...linked.videos, ...linked.advertising, ...linked.ai, ...linked.campaigns]
                .map(
                  (it) => `
                <div class="brand-linked-item">
                  <img src="${encodeURI(it.coverImage || it.posterImage || '')}" alt="${it.title?.[currentLang] || it.title?.en || ''}">
                  <span>${it.title?.[currentLang] || it.title?.en || ''}</span>
                </div>
              `
                )
                .join('')}
            </div>`
          : `<div class="brand-empty-note">${
              isAr
                ? 'سيتم تفعيل معرض أعمال هذا البراند تلقائياً فور ربط ملفات المشاريع الحقيقية بـ brandId الخاص به.'
                : 'The detailed brand gallery activates automatically once verified project assets are linked to this brandId.'
            }</div>`
      }
    </div>
  `;

  modal.classList.add('show');
  window.__sfx && window.__sfx('transition');
}

function renderMarqueeRow(brands, dir, lang) {
  const doubled = [...brands, ...brands];
  return `
    <div class="brand-marquee-row" data-marquee-dir="${dir}">
      <div class="brand-track">
        ${doubled
          .map(
            (b, i) => `
          <button type="button" class="brand-logo-card" data-worked-brand="${b.id}" aria-label="${b.title[lang] || b.title.en}" tabindex="${
              i >= brands.length ? '-1' : '0'
            }">
            <img src="${encodeURI(b.logoSrc)}" alt="${b.title[lang] || b.title.en}" decoding="async" draggable="false">
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

function startInteractiveMarquee(host) {
  if (marqueeRaf) cancelAnimationFrame(marqueeRaf);
  const rows = [...host.querySelectorAll('.brand-marquee-row')];
  if (!rows.length) return;

  const state = rows.map((el) => {
    const dir = el.getAttribute('data-marquee-dir') === 'right' ? -1 : 1;
    const initPos = dir === -1 ? el.scrollWidth / 2 : 0;
    el.scrollLeft = initPos;
    const item = { el, dir, pos: initPos, paused: false, dragging: false, startX: 0, startScroll: 0, moved: false };

    el.addEventListener('pointerenter', () => { item.paused = true; });
    el.addEventListener('pointerleave', () => { item.pos = el.scrollLeft; item.paused = false; item.dragging = false; });
    el.addEventListener('focusin', () => { item.paused = true; });
    el.addEventListener('focusout', () => { item.pos = el.scrollLeft; item.paused = false; });

    el.addEventListener('pointerdown', (e) => {
      item.dragging = true;
      item.paused = true;
      item.moved = false;
      item.startX = e.clientX;
      item.startScroll = el.scrollLeft;
    });
    el.addEventListener('pointermove', (e) => {
      if (!item.dragging) return;
      const dx = e.clientX - item.startX;
      if (Math.abs(dx) > 5) item.moved = true;
      el.scrollLeft = item.startScroll - dx;
      item.pos = el.scrollLeft;
    });
    el.addEventListener('pointerup', () => {
      item.dragging = false;
      item.pos = el.scrollLeft;
      setTimeout(() => { item.pos = el.scrollLeft; item.paused = false; }, 1200);
    });
    el.addEventListener('scroll', () => {
      if (item.paused || item.dragging) item.pos = el.scrollLeft;
    }, { passive: true });
    el.addEventListener('click', (e) => {
      if (item.moved) {
        e.stopPropagation();
        e.preventDefault();
        item.moved = false;
      }
    }, true);

    return item;
  });

  function step() {
    state.forEach((s) => {
      if (s.paused || s.dragging) return;
      const half = s.el.scrollWidth / 2;
      if (half <= 0) return;
      s.pos += s.dir * 0.9;
      if (s.dir > 0 && s.pos >= half) {
        s.pos -= half;
      } else if (s.dir < 0 && s.pos <= 0) {
        s.pos += half;
      }
      s.el.scrollLeft = s.pos;
    });
    marqueeRaf = requestAnimationFrame(step);
  }
  marqueeRaf = requestAnimationFrame(step);
}

export function renderBrandsShowcase(lang) {
  currentLang = lang;
  const host = document.getElementById('brands-showcase');
  if (!host) return;
  if (marqueeRaf) {
    cancelAnimationFrame(marqueeRaf);
    marqueeRaf = null;
  }

  const visibleBrands = WORKED_WITH_BRANDS.filter((b) => b.visible !== false).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  if (!visibleBrands.length) {
    host.innerHTML = '';
    return;
  }

  const isAr = lang === 'ar';
  const mid = Math.ceil(visibleBrands.length / 2);
  const row1 = visibleBrands.slice(0, mid);
  const row2 = visibleBrands.slice(mid);

  host.innerHTML = `
    <div class="brands-worked-wrap reveal">
      <div class="brands-worked-head">
        <div class="brands-top-bar">
          <span class="brands-counter-pill">${visibleBrands.length} ${isAr ? 'براند' : 'BRANDS'}</span>
          <button type="button" class="sys-cat ${showAllGrid ? 'active' : ''}" id="brands-toggle-all">${
            showAllGrid
              ? isAr ? 'عرض الشريط المتحرك ↔' : 'Marquee View ↔'
              : isAr ? `عرض كل البراندات (${visibleBrands.length})` : `View All (${visibleBrands.length})`
          }</button>
        </div>
        <h3 class="brands-worked-title">${isAr ? 'براندات كنت جزء من رحلتها' : "BRANDS I'VE WORKED WITH"}</h3>
        <p class="brands-worked-desc">${
          isAr
            ? 'مجموعة من البراندات اللي شاركت في تنفيذ أعمالها التسويقية والإبداعية ضمن فرق عمل متخصصة. اسحب للتحريك أو اضغط على أي براند.'
            : "A selection of brands I've contributed to through my professional experience within creative and marketing teams. Drag to explore or click any brand."
        }</p>
      </div>

      ${
        showAllGrid
          ? `
        <div class="brands-all-grid">
          ${visibleBrands
            .map(
              (b) => `
            <button type="button" class="brand-logo-card" data-worked-brand="${b.id}" aria-label="${b.title[lang] || b.title.en}">
              <img src="${encodeURI(b.logoSrc)}" alt="${b.title[lang] || b.title.en}" decoding="async">
            </button>
          `
            )
            .join('')}
        </div>
      `
          : `
        <div class="brand-marquee-shell" dir="ltr">
          ${renderMarqueeRow(row1, 'left', lang)}
          ${renderMarqueeRow(row2.length ? row2 : row1, 'right', lang)}
        </div>
      `
      }
    </div>
  `;

  document.getElementById('brands-toggle-all')?.addEventListener('click', () => {
    showAllGrid = !showAllGrid;
    renderBrandsShowcase(currentLang);
    window.__sfx && window.__sfx('click');
  });

  if (!showAllGrid) {
    startInteractiveMarquee(host);
  }

  host.querySelectorAll('[data-worked-brand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-worked-brand');
      const brand = visibleBrands.find((b) => b.id === id);
      if (brand) openBrandProfile(brand);
    });
  });
}

export function initBrandsShowcase(getLang) {
  renderBrandsShowcase(getLang());
}
