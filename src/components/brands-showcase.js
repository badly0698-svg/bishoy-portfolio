// BRANDS I'VE WORKED WITH — Two opposite-direction animated logo rows + Interactive Brand Profiles
import { WORKED_WITH_BRANDS } from '../data/brands.js';
import { DESIGNS } from '../data/designs.js';
import { PHOTOGRAPHY_ITEMS } from '../data/photography.js';
import { VIDEOS } from '../data/videos.js';
import { ADVERTISING_CAMPAIGNS } from '../data/advertising.js';
import { AI_PROJECTS } from '../data/ai-projects.js';
import { CASE_STUDIES } from '../data/case-studies.js';

let currentLang = 'en';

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

function renderMarqueeRow(brands, directionClass, lang) {
  const doubled = [...brands, ...brands];
  return `
    <div class="brand-marquee-row ${directionClass}">
      <div class="brand-track">
        ${doubled
          .map(
            (b, i) => `
          <button type="button" class="brand-logo-card" data-worked-brand="${b.id}" aria-label="${b.title[lang] || b.title.en}" tabindex="${
              i >= brands.length ? '-1' : '0'
            }">
            <img src="${encodeURI(b.logoSrc)}" alt="${b.title[lang] || b.title.en}" decoding="async">
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderBrandsShowcase(lang) {
  currentLang = lang;
  const host = document.getElementById('brands-showcase');
  if (!host) return;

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
        <div>
          <span class="brands-counter-pill">${visibleBrands.length} ${isAr ? 'براند' : 'BRANDS'}</span>
          <h3 class="brands-worked-title">${isAr ? 'براندات كنت جزء من رحلتها' : "BRANDS I'VE WORKED WITH"}</h3>
          <p class="brands-worked-desc">${
            isAr
              ? 'مجموعة من البراندات اللي شاركت في تنفيذ أعمالها التسويقية والإبداعية ضمن فرق عمل متخصصة.'
              : "A selection of brands I've contributed to through my professional experience within creative and marketing teams."
          }</p>
        </div>
      </div>

      <div class="brand-marquee-shell" dir="ltr">
        ${renderMarqueeRow(row1, 'dir-left', lang)}
        ${renderMarqueeRow(row2.length ? row2 : row1, 'dir-right', lang)}
      </div>
    </div>
  `;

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
