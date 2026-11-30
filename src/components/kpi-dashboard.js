// EP05: BEHIND THE NUMBERS — Complete Advertising Case Studies & Verified Metrics
// Displays ONLY verified metrics supplied by the portfolio owner. Never fabricates budgets, ROAS, or client numbers.
import { AD_PLATFORMS, ADVERTISING_CAMPAIGNS } from '../data/advertising.js';
import { filterByMode, isProductionMode } from '../data/content-config.js';
import { openMediaViewer } from './media-viewer.js';

let activePlatform = 'all';
let currentLang = 'en';

function buildSparklineSvg(points, isPlaceholder) {
  if (!Array.isArray(points) || !points.length) return '';
  const w = 220;
  const h = 54;
  const max = Math.max(...points, 100);
  const step = w / Math.max(1, points.length - 1);
  const coords = points.map((v, i) => `${Math.round(i * step)},${Math.round(h - (v / max) * (h - 10) - 5)}`);
  return `
    <svg class="ad-sparkline" viewBox="0 0 ${w} ${h}" aria-hidden="true">
      <polyline fill="none" stroke="${isPlaceholder ? '#7047EB' : '#D6FF35'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${coords.join(' ')}"/>
    </svg>
  `;
}

function animateMetricCounters(host) {
  host.querySelectorAll('[data-count-to]').forEach((el) => {
    const target = Number(el.getAttribute('data-count-to'));
    const unit = el.getAttribute('data-count-unit') || '';
    if (!Number.isFinite(target)) return;
    const start = performance.now();
    const dur = 750;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const val = target % 1 === 0 ? Math.round(target * p).toLocaleString() : (target * p).toFixed(2);
      el.textContent = `${val}${unit}`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

export function renderKpiDashboard(lang) {
  currentLang = lang;
  const host = document.getElementById('kpi-dashboard');
  if (!host) return;

  const isAr = lang === 'ar';
  const prod = isProductionMode();
  const all = filterByMode(ADVERTISING_CAMPAIGNS);
  const list = activePlatform === 'all' ? all : all.filter((c) => c.category === activePlatform);

  if (prod && !list.length && activePlatform === 'all') {
    host.innerHTML = `<div class="prod-empty">${
      isAr ? 'سيتم عرض نتائج الحملات الإعلانية الموثّقة هنا فور إضافتها.' : 'Verified advertising case studies and metrics will appear here once finalized.'
    }</div>`;
    return;
  }

  host.innerHTML = `
    <div class="ads-showcase">
      ${
        !prod
          ? `<div class="kpi-banner">${
              isAr
                ? 'وضع التطوير — قوالب حملات إعلانية جاهزة لإضافة الأرقام الموثّقة في src/data/advertising.js (تُخفى تلقائياً في وضع الإنتاج)'
                : 'DEVELOPMENT MODE — ADVERTISING CASE TEMPLATES READY IN src/data/advertising.js (NO FABRICATED METRICS; AUTO-HIDDEN IN PRODUCTION)'
            }</div>`
          : ''
      }

      <div class="kpi-controls">
        ${AD_PLATFORMS.map(
          (p) => `<button type="button" class="kpi-filter ${activePlatform === p.id ? 'active' : ''}" data-ad-plat="${p.id}">${
            p.label[lang] || p.label.en
          }</button>`
        ).join('')}
      </div>

      <div class="ad-cases-grid">
        ${list
          .map((c) => {
            const brand = c.brandName[lang] || c.brandName.en;
            return `
              <article class="ad-case-card reveal">
                <div class="ad-case-head">
                  <div>
                    <span class="ad-platform-pill">${c.platform[lang] || c.platform.en}</span>
                    <h3>${c.title[lang] || c.title.en}</h3>
                    <p class="ad-brand-meta">${brand} · ${c.period[lang] || c.period.en}</p>
                  </div>
                  <div class="ad-chart-box">
                    ${buildSparklineSvg(c.chartPoints, c.isPlaceholder)}
                    <span>${c.isPlaceholder ? (isAr ? 'منحنى توضيحي' : 'Template Curve') : isAr ? 'اتجاه الأداء' : 'Performance Trend'}</span>
                  </div>
                </div>

                <div class="ad-details-grid">
                  <div><b>${isAr ? 'هدف الحملة:' : 'Objective:'}</b><p>${c.objective[lang] || c.objective.en}</p></div>
                  <div><b>${isAr ? 'الجمهور المستهدف:' : 'Target Audience:'}</b><p>${c.audience[lang] || c.audience.en}</p></div>
                  <div><b>${isAr ? 'الاستراتيجية:' : 'Strategy:'}</b><p>${c.strategy[lang] || c.strategy.en}</p></div>
                  <div><b>${isAr ? 'دوري الفعلي:' : 'My Contribution:'}</b><p>${c.contribution[lang] || c.contribution.en}</p></div>
                </div>

                <div class="kpi-grid ad-metrics-grid">
                  ${(c.metrics || [])
                    .map(
                      (m) => `
                    <div class="kpi-card">
                      <div class="kpi-top">
                        <span class="kpi-cat">${m.label[lang] || m.label.en}</span>
                        <span class="kpi-tag ${m.value !== null ? 'verified' : 'pending'}">${
                          m.value !== null ? (isAr ? 'رقم موثّق' : 'VERIFIED') : isAr ? 'قيد التوثيق' : 'PENDING'
                        }</span>
                      </div>
                      <div class="kpi-val" ${
                        m.value !== null ? `data-count-to="${m.value}" data-count-unit="${m.unit || ''}"` : ''
                      }>${m.value !== null ? `${m.value}${m.unit || ''}` : m.pending[lang] || m.pending.en}</div>
                    </div>
                  `
                    )
                    .join('')}
                </div>

                <div class="ad-proof-actions">
                  <button type="button" class="sys-open-btn" data-ad-media="${c.id}">${
                    isAr ? 'معاينة التصميم ولقطة النتائج ⤢' : 'Inspect Creative & Results Screenshot ⤢'
                  }</button>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    </div>
  `;

  animateMetricCounters(host);

  host.querySelectorAll('[data-ad-plat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePlatform = btn.getAttribute('data-ad-plat');
      renderKpiDashboard(currentLang);
      window.__sfx && window.__sfx('click');
    });
  });

  host.querySelectorAll('[data-ad-media]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-ad-media');
      const c = ADVERTISING_CAMPAIGNS.find((x) => x.id === id);
      if (!c) return;
      const media = [
        {
          type: 'image',
          src: c.creativeImage || c.coverImage,
          title: `${c.title[currentLang] || c.title.en} — ${currentLang === 'ar' ? 'التصميم الإعلاني' : 'Ad Creative'}`,
          caption: c.objective[currentLang] || c.objective.en,
        },
        {
          type: 'image',
          src: c.screenshotImage || c.coverImage,
          title: `${c.title[currentLang] || c.title.en} — ${currentLang === 'ar' ? 'لقطة النتائج' : 'Performance Screenshot'}`,
          caption: c.contribution[currentLang] || c.contribution.en,
        },
      ];
      if (c.adVideoSrc) {
        media.push({
          type: 'video',
          src: c.coverImage,
          videoSrc: c.adVideoSrc,
          posterSrc: c.coverImage,
          title: `${c.title[currentLang] || c.title.en} — ${currentLang === 'ar' ? 'فيديو الإعلان' : 'Ad Video'}`,
          caption: c.platform[currentLang] || c.platform.en,
        });
      }
      openMediaViewer(media, 0);
    });
  });
}

export function initKpiDashboard(getLang) {
  renderKpiDashboard(getLang());
}
