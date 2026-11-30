// Universal Fullscreen Media Viewer: Zoom, Pan, Keyboard Nav, Mobile Swipe & Optional Before/After Comparison
let viewerItems = [];
let viewerIndex = 0;
let viewerZoom = 1;
let panX = 0;
let panY = 0;
let dragging = false;
let dragStartX = 0;
let dragStartY = 0;
let swipeStartX = 0;
let initialized = false;

function getEls() {
  return {
    lb: document.getElementById('media-lightbox'),
    stage: document.getElementById('lb-stage'),
    title: document.getElementById('lb-title'),
    cap: document.getElementById('lb-cap'),
    count: document.getElementById('lb-count'),
    zoomVal: document.getElementById('lb-zoom-val'),
  };
}

function applyTransform() {
  const { stage, zoomVal } = getEls();
  const target = stage?.querySelector('.lb-zoom-target');
  if (target) {
    target.style.transform = `translate(${panX}px, ${panY}px) scale(${viewerZoom})`;
    target.style.cursor = viewerZoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in';
  }
  if (zoomVal) zoomVal.textContent = `${Math.round(viewerZoom * 100)}%`;
}

function resetZoom() {
  viewerZoom = 1;
  panX = 0;
  panY = 0;
  applyTransform();
}

function setZoom(next) {
  viewerZoom = Math.max(1, Math.min(3.5, next));
  if (viewerZoom === 1) {
    panX = 0;
    panY = 0;
  }
  applyTransform();
}

function renderCurrent() {
  const { stage, title, cap, count } = getEls();
  if (!stage || !viewerItems.length) return;
  resetZoom();

  const item = viewerItems[viewerIndex];
  if (title) title.textContent = item.title || 'GALLERY';
  if (cap) cap.textContent = item.caption || '';
  if (count) count.textContent = `${viewerIndex + 1} / ${viewerItems.length}`;

  if (item.beforeSrc && item.afterSrc) {
    stage.innerHTML = `
      <div class="ba-slider" data-ba>
        <img class="ba-after lb-img-anim" src="${item.afterSrc}" alt="${item.title || ''}">
        <div class="ba-before-wrap" style="width:50%">
          <img class="ba-before lb-img-anim" src="${item.beforeSrc}" alt="Before">
        </div>
        <div class="ba-handle" style="left:50%"><span>⇄</span></div>
        <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Before and after comparison">
      </div>
    `;
    const range = stage.querySelector('.ba-range');
    const wrap = stage.querySelector('.ba-before-wrap');
    const handle = stage.querySelector('.ba-handle');
    range?.addEventListener('input', () => {
      const pct = `${range.value}%`;
      if (wrap) wrap.style.width = pct;
      if (handle) handle.style.left = pct;
    });
    stage.querySelectorAll('img').forEach((im) => {
      im.addEventListener('load', () => im.classList.add('ready'), { once: true });
      if (im.complete) im.classList.add('ready');
    });
    return;
  }

  if (item.type === 'video' && item.videoSrc) {
    stage.innerHTML = `<video controls autoplay playsinline poster="${item.posterSrc || item.src || ''}" src="${item.videoSrc}"></video>`;
    const vid = stage.querySelector('video');
    if (vid) {
      vid.addEventListener('play', () => window.__pause && window.__pause(true));
      vid.addEventListener('pause', () => window.__pause && window.__pause(false));
      vid.addEventListener('ended', () => window.__pause && window.__pause(false));
    }
    return;
  }

  stage.innerHTML = `<img class="lb-zoom-target lb-img-anim" src="${item.src}" alt="${item.title || ''}" draggable="false">`;
  const img = stage.querySelector('img');
  if (img) {
    img.addEventListener('load', () => img.classList.add('ready'), { once: true });
    if (img.complete) img.classList.add('ready');
    img.addEventListener('click', () => {
      if (!dragging) setZoom(viewerZoom > 1 ? 1 : 2);
    });
  }
}

export function closeMediaViewer() {
  const { lb, stage } = getEls();
  if (!lb) return;
  lb.classList.remove('show');
  if (stage) {
    const vid = stage.querySelector('video');
    if (vid) vid.pause();
    stage.innerHTML = '';
  }
  window.__pause && window.__pause(false);
}

export function stepMediaViewer(delta) {
  if (!viewerItems.length) return;
  viewerIndex = (viewerIndex + delta + viewerItems.length) % viewerItems.length;
  renderCurrent();
  window.__sfx && window.__sfx('click');
}

function bindViewerEvents() {
  if (initialized) return;
  initialized = true;

  const { lb, stage } = getEls();
  document.getElementById('lb-close')?.addEventListener('click', closeMediaViewer);
  document.getElementById('lb-prev')?.addEventListener('click', () => stepMediaViewer(-1));
  document.getElementById('lb-next')?.addEventListener('click', () => stepMediaViewer(1));
  document.getElementById('lb-zoom-in')?.addEventListener('click', () => setZoom(viewerZoom + 0.5));
  document.getElementById('lb-zoom-out')?.addEventListener('click', () => setZoom(viewerZoom - 0.5));
  document.getElementById('lb-zoom-reset')?.addEventListener('click', resetZoom);

  lb?.addEventListener('click', (e) => {
    if (e.target === lb) closeMediaViewer();
  });

  // Pan when zoomed + mobile swipe when at 1x
  stage?.addEventListener('pointerdown', (e) => {
    if (viewerZoom <= 1) {
      swipeStartX = e.clientX;
      return;
    }
    dragging = true;
    dragStartX = e.clientX - panX;
    dragStartY = e.clientY - panY;
    applyTransform();
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    panX = e.clientX - dragStartX;
    panY = e.clientY - dragStartY;
    applyTransform();
  });

  window.addEventListener('pointerup', (e) => {
    if (dragging) {
      dragging = false;
      applyTransform();
      return;
    }
    if (lb?.classList.contains('show') && viewerZoom === 1 && swipeStartX) {
      const dx = e.clientX - swipeStartX;
      swipeStartX = 0;
      if (Math.abs(dx) > 55) stepMediaViewer(dx < 0 ? 1 : -1);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lb?.classList.contains('show')) return;
    if (e.key === 'Escape') closeMediaViewer();
    if (e.key === 'ArrowRight') stepMediaViewer(1);
    if (e.key === 'ArrowLeft') stepMediaViewer(-1);
    if (e.key === '+' || e.key === '=') setZoom(viewerZoom + 0.5);
    if (e.key === '-') setZoom(viewerZoom - 0.5);
    if (e.key === '0') resetZoom();
  });
}

export function openMediaViewer(items, startIndex = 0) {
  bindViewerEvents();
  const { lb } = getEls();
  if (!lb || !Array.isArray(items) || !items.length) return;
  viewerItems = items;
  viewerIndex = Math.max(0, Math.min(items.length - 1, startIndex));
  renderCurrent();
  lb.classList.add('show');
  window.__sfx && window.__sfx('transition');
}
