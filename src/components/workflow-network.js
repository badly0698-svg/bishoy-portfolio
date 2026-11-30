// EP02: THE DESIGN LAB — Virtual Creative Exhibition
// Features: Floating 3D posters, brand & 8-category filters, editorial masonry, brand-specific project viewer, and zoom/pan fullscreen viewer.
import { BRANDS } from '../data/brands.js';
import { DESIGN_CATEGORIES, DESIGNS } from '../data/designs.js';
import { filterByMode, getBrandById, isProductionMode } from '../data/content-config.js';
import { openMediaViewer } from './media-viewer.js';

let activeBrand = 'all';
let activeCat = 'all';
let currentLang = 'en';

function getVisibleDesigns() {
  return filterByMode(DESIGNS).filter((d) => {
    const brandOk = activeBrand === 'all' || d.brandId === activeBrand;
    const catOk =
      activeCat === 'all' ||
      d.category === activeCat ||
      (Array.isArray(d.mediaPaths) && d.mediaPaths.some((m) => m.category === activeCat));
    return brandOk && catOk;
  });
}

function openBrandDesignViewer(designId) {
  const project = DESIGNS.find((d) => d.id === designId);
  if (!project) return;
  const brand = getBrandById(project.brandId);
  const brandName = brand ? brand.title[currentLang] || brand.title.en : '';
  const items = (project.mediaPaths || []).map((m) => ({
    type: 'image',
    src: m.src,
    title: `${brandName ? brandName + ' · ' : ''}${m.title?.[currentLang] || m.title?.en || project.title[currentLang]}`,
    caption: project.description[currentLang] || project.description.en,
  }));
  if (!items.length) {
    items.push({
      type: 'image',
      src: project.coverImage,
      title: project.title[currentLang] || project.title.en,
      caption: project.description[currentLang] || project.description.en,
    });
  }
  openMediaViewer(items, 0);
}

export function renderWorkflowNetwork(lang) {
  currentLang = lang;
  const host = document.getElementById('wf-network');
  if (!host) return;

  const isAr = lang === 'ar';
  const prod = isProductionMode();
  const visibleBrands = filterByMode(BRANDS);
  const items = getVisibleDesigns();

  if (prod && !items.length && activeBrand === 'all' && activeCat === 'all') {
    host.innerHTML = `<div class="prod-empty">${
      isAr ? 'جاري إضافة مشاريع التصميم الجرافيكي والهوية البصرية الموثّقة.' : 'Verified graphic design & branding projects are being curated.'
    }</div>`;
    return;
  }

  const featuredPosters = filterByMode(DESIGNS).slice(0, 3);

  host.innerHTML = `
    <div class="design-exhibition">
      ${
        !prod
          ? `<div class="dev-badge">${
              isAr
                ? 'معمل الإبداع — قوالب جاهزة لإضافة تصاميمك حسب البراند والفئة في src/data/designs.js'
                : 'CREATIVE EXHIBITION READY — ADD BRAND-GROUPED DESIGNS IN src/data/designs.js (AUTO-HIDDEN IN PRODUCTION)'
            }</div>`
          : ''
      }

      <div class="floating-posters-rail" aria-label="${isAr ? 'بوسترات إعلانية ثلاثية الأبعاد' : 'Floating 3D Advertising Posters'}">
        ${featuredPosters
          .map((p, idx) => {
            const brand = getBrandById(p.brandId);
            return `
              <button type="button" class="poster-3d-card" data-design-open="${p.id}" style="--p-rot:${idx === 0 ? '-3deg' : idx === 1 ? '2deg' : '-2deg'}">
                <span class="poster-3d-frame">
                  <img src="${p.coverImage}" alt="${p.title[lang] || p.title.en}" loading="lazy">
                </span>
                <span class="poster-3d-meta">
                  <span class="poster-brand">${brand ? brand.title[lang] || brand.title.en : ''}</span>
                  <strong>${p.title[lang] || p.title.en}</strong>
                  <span class="swatch-row">${(p.swatches || [])
                    .map((c) => `<i style="background:${c}"></i>`)
                    .join('')}</span>
                </span>
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="exhibit-filters">
        <div class="filter-group">
          <span class="filter-label">${isAr ? 'تصفية حسب البراند:' : 'BRAND FILTER:'}</span>
          <div class="sys-filters">
            <button type="button" class="sys-cat ${activeBrand === 'all' ? 'active' : ''}" data-des-brand="all">${
              isAr ? 'كل البراندات' : 'All Brands'
            }</button>
            ${visibleBrands
              .map(
                (b) => `<button type="button" class="sys-cat ${activeBrand === b.id ? 'active' : ''}" data-des-brand="${b.id}">${
                  b.title[lang] || b.title.en
                }</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="filter-group">
          <span class="filter-label">${isAr ? 'فئة التصميم:' : 'CATEGORY:'}</span>
          <div class="sys-filters">
            ${DESIGN_CATEGORIES.map(
              (c) => `<button type="button" class="sys-cat ${activeCat === c.id ? 'active' : ''}" data-des-cat="${c.id}">${
                c.label[lang] || c.label.en
              }</button>`
            ).join('')}
          </div>
        </div>
      </div>

      <div class="masonry-grid">
        ${
          items.length
            ? items
                .map((d, i) => {
                  const brand = getBrandById(d.brandId);
                  const count = (d.mediaPaths || []).length || 1;
                  return `
                    <article class="masonry-card reveal ${i % 3 === 0 ? 'tall' : ''}" data-design-open="${d.id}">
                      <div class="masonry-thumb">
                        <img src="${d.coverImage}" alt="${d.title[lang] || d.title.en}" loading="lazy">
                        <span class="masonry-count">${count} ${isAr ? 'تصميمات' : count === 1 ? 'Design' : 'Designs'}</span>
                      </div>
                      <div class="masonry-body">
                        <span class="masonry-brand">${brand ? brand.title[lang] || brand.title.en : ''}</span>
                        <h3>${d.title[lang] || d.title.en}</h3>
                        <p>${d.description[lang] || d.description.en}</p>
                        <div class="masonry-foot">
                          <span class="swatch-row">${(d.swatches || []).map((c) => `<i style="background:${c}"></i>`).join('')}</span>
                          <button type="button" class="sys-open-btn" data-design-open="${d.id}">${
                            isAr ? 'استعراض المجموعة ⤢' : 'Open Suite ⤢'
                          }</button>
                        </div>
                      </div>
                    </article>
                  `;
                })
                .join('')
            : `<div class="prod-empty">${isAr ? 'لا توجد تصاميم مطابقة لهذا الفلتر.' : 'No designs match this filter yet.'}</div>`
        }
      </div>
    </div>
  `;

  host.querySelectorAll('[data-des-brand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBrand = btn.getAttribute('data-des-brand');
      renderWorkflowNetwork(currentLang);
      window.__sfx && window.__sfx('click');
    });
  });

  host.querySelectorAll('[data-des-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-des-cat');
      renderWorkflowNetwork(currentLang);
      window.__sfx && window.__sfx('click');
    });
  });

  host.querySelectorAll('[data-design-open]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openBrandDesignViewer(el.getAttribute('data-design-open'));
    });
  });

  // 3D tilt on floating posters
  host.querySelectorAll('.poster-3d-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${nx * 14}deg) rotateX(${-ny * 12}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

export function initWorkflowNetwork(getLang) {
  renderWorkflowNetwork(getLang());
}
