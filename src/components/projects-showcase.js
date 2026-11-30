// EP06: THE AI PLAYGROUND — Interactive AI Creative Production Showcase
// Visualizes: IDEA -> PROMPT -> GENERATION -> REFINEMENT -> FINAL RESULT with procedural particle morphing & prompt panel.
import { AI_CATEGORIES, AI_WORKFLOW_STEPS, AI_PROJECTS } from '../data/ai-projects.js';
import { filterByMode, isProductionMode } from '../data/content-config.js';
import { openMediaViewer } from './media-viewer.js';

let activeAiCat = 'all';
let activeProjectId = AI_PROJECTS[0]?.id || '';
let activeStepId = 'idea';
let currentLang = 'en';
let morphRaf = null;

function startProceduralMorph(canvas) {
  if (morphRaf) cancelAnimationFrame(morphRaf);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  const count = 42;
  const nodes = Array.from({ length: count }, (_, i) => ({
    ax: Math.random(),
    ay: Math.random(),
    angle: (i / count) * Math.PI * 2,
    r: 0.22 + (i % 4) * 0.06,
  }));

  function draw(now) {
    const w = (canvas.width = canvas.clientWidth || 320);
    const h = (canvas.height = canvas.clientHeight || 120);
    ctx.clearRect(0, 0, w, h);

    const stepIdx = Math.max(0, AI_WORKFLOW_STEPS.findIndex((s) => s.id === activeStepId));
    const order = stepIdx / Math.max(1, AI_WORKFLOW_STEPS.length - 1);
    const t = calm ? 0 : now * 0.0012;

    nodes.forEach((n, idx) => {
      const cx = n.ax * w;
      const cy = n.ay * h;
      const gx = w * 0.5 + Math.cos(n.angle + t * 0.5) * (w * n.r);
      const gy = h * 0.5 + Math.sin(n.angle * 2 + t * 0.4) * (h * n.r);
      const x = cx + (gx - cx) * order;
      const y = cy + (gy - cy) * order;

      ctx.fillStyle = idx % 3 === 0 ? '#D6FF35' : idx % 3 === 1 ? '#7047EB' : '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x, y, 2.2 + order * 1.4, 0, Math.PI * 2);
      ctx.fill();

      if (idx > 0 && order > 0.25) {
        const prev = nodes[idx - 1];
        const px = prev.ax * w + (w * 0.5 + Math.cos(prev.angle + t * 0.5) * (w * prev.r) - prev.ax * w) * order;
        const py = prev.ay * h + (h * 0.5 + Math.sin(prev.angle * 2 + t * 0.4) * (h * prev.r) - prev.ay * h) * order;
        ctx.strokeStyle = 'rgba(214,255,53,0.18)';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    });

    if (!calm) morphRaf = requestAnimationFrame(draw);
  }

  morphRaf = requestAnimationFrame(draw);
}

export function renderProjectsShowcase(lang) {
  currentLang = lang;
  const host = document.getElementById('systems-showcase');
  if (!host) return;

  const isAr = lang === 'ar';
  const prod = isProductionMode();
  const all = filterByMode(AI_PROJECTS);
  const list = activeAiCat === 'all' ? all : all.filter((p) => p.category === activeAiCat);

  if (prod && !list.length && activeAiCat === 'all') {
    host.innerHTML = `<div class="prod-empty">${
      isAr ? 'جاري إضافة مشاريع الإنتاج الإبداعي بالذكاء الاصطناعي.' : 'AI creative projects are being curated.'
    }</div>`;
    return;
  }

  let activeProj = list.find((p) => p.id === activeProjectId) || list[0] || null;
  if (activeProj) activeProjectId = activeProj.id;
  const stageText = activeProj?.stages?.[activeStepId]?.[lang] || activeProj?.stages?.[activeStepId]?.en || '';

  host.innerHTML = `
    <div class="ai-playground">
      ${
        !prod
          ? `<div class="dev-badge">${
              isAr
                ? 'مختبر الذكاء الاصطناعي — تجارب توضيحية للمنهجية الإبداعية في src/data/ai-projects.js (ليست حملات عملاء تجارية)'
                : 'AI PLAYGROUND — ILLUSTRATIVE WORKFLOW DEMOS IN src/data/ai-projects.js (NOT CLAIMED AS REAL CLIENT CAMPAIGNS)'
            }</div>`
          : ''
      }

      <div class="ai-workflow-bar" role="tablist" aria-label="${isAr ? 'مراحل الإنتاج بالذكاء الاصطناعي' : 'AI Creative Workflow'}">
        ${AI_WORKFLOW_STEPS.map(
          (st) => `
          <button type="button" class="ai-step-btn ${activeStepId === st.id ? 'active' : ''}" data-ai-step="${st.id}">
            <span>${st.step}</span>
            <b>${st.label[lang] || st.label.en}</b>
          </button>
        `
        ).join('')}
      </div>

      ${
        activeProj
          ? `
        <div class="ai-stage-panel">
          <div class="ai-morph-wrap">
            <canvas id="ai-morph-canvas" aria-hidden="true"></canvas>
            <div class="ai-stage-readout">
              <span class="ai-exp-pill">${isAr ? 'تجربة توضيحية · EXPERIMENTAL' : 'ILLUSTRATIVE · EXPERIMENTAL'}</span>
              <h4>${activeProj.title[lang] || activeProj.title.en}</h4>
              <p>${stageText}</p>
            </div>
          </div>
          <div class="ai-prompt-box">
            <span class="ai-prompt-label">${isAr ? 'نموذج الأمر الهندسي (PROMPT):' : 'PROMPT ARCHITECTURE:'}</span>
            <code>${activeProj.promptSnippet}</code>
            <button type="button" class="sys-open-btn" data-ai-view="${activeProj.id}">${
              isAr ? 'معاينة النتيجة البصرية ⤢' : 'Inspect Visual Reveal ⤢'
            }</button>
          </div>
        </div>
      `
          : ''
      }

      <div class="sys-filters">
        ${AI_CATEGORIES.map(
          (c) => `<button type="button" class="sys-cat ${activeAiCat === c.id ? 'active' : ''}" data-sys-cat="${c.id}">${
            c.label[lang] || c.label.en
          }</button>`
        ).join('')}
      </div>

      <div class="sys-grid">
        ${list
          .map(
            (p) => `
          <article class="sys-project-card reveal ${p.id === activeProjectId ? 'active-ai' : ''}" data-ai-pick="${p.id}">
            <div class="sys-mockup">
              <img src="${p.coverImage}" alt="${p.title[lang] || p.title.en}" loading="lazy">
            </div>
            <div class="sys-meta">
              <span class="sys-code">${isAr ? 'تجربة AI' : 'AI LAB'}</span>
              <h3>${p.title[lang] || p.title.en}</h3>
              <p>${p.description[lang] || p.description.en}</p>
            </div>
            <button type="button" class="sys-open-btn" data-ai-pick="${p.id}">${
              isAr ? 'تفعيل في المختبر →' : 'Load in Playground →'
            }</button>
          </article>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  startProceduralMorph(document.getElementById('ai-morph-canvas'));

  host.querySelectorAll('[data-ai-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStepId = btn.getAttribute('data-ai-step');
      renderProjectsShowcase(currentLang);
      window.__sfx && window.__sfx('click');
    });
  });

  host.querySelectorAll('[data-sys-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAiCat = btn.getAttribute('data-sys-cat');
      renderProjectsShowcase(currentLang);
      window.__sfx && window.__sfx('click');
    });
  });

  host.querySelectorAll('[data-ai-pick]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      activeProjectId = el.getAttribute('data-ai-pick');
      renderProjectsShowcase(currentLang);
      window.__sfx && window.__sfx('transition');
    });
  });

  host.querySelectorAll('[data-ai-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-ai-view');
      const p = AI_PROJECTS.find((x) => x.id === id);
      if (!p) return;
      openMediaViewer(
        [
          {
            type: 'image',
            src: p.coverImage,
            beforeSrc: p.beforeSrc || '',
            afterSrc: p.afterSrc || '',
            title: p.title[currentLang] || p.title.en,
            caption: p.promptSnippet,
          },
        ],
        0
      );
    });
  });
}

export function initProjectsShowcase(getLang) {
  renderProjectsShowcase(getLang());
}
