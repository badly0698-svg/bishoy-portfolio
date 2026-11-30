// EP04: THE EDITING ROOM — Dedicated Exclusively to Video Production, Editing, Motion/VFX & BTS Editing
// Zero general skill cards. Supports 9:16 Reels, 16:9 Cinema, Interactive NLE Timeline, Fullscreen Video Player, Motion/VFX, and BTS Editing Photos.
import { VIDEO_CATEGORIES, VIDEOS } from '../data/videos.js';
import { filterByMode, getBrandById, isProductionMode } from '../data/content-config.js';
import { openMediaViewer } from './media-viewer.js';

let activeFormat = 'all';
let selectedClipId = VIDEOS[0]?.id || '';
let currentLang = 'en';

function pauseOtherVideos(except) {
  document.querySelectorAll('#team-cards video').forEach((v) => {
    if (v !== except && !v.paused) v.pause();
  });
}

export function renderTeamCards(lang) {
  currentLang = lang;
  const host = document.getElementById('team-cards');
  if (!host) return;

  const isAr = lang === 'ar';
  const prod = isProductionMode();
  const all = filterByMode(VIDEOS);
  const items = activeFormat === 'all' ? all : all.filter((v) => v.aspect === activeFormat || v.category === activeFormat);

  if (prod && !items.length && activeFormat === 'all') {
    host.innerHTML = `<div class="prod-empty">${
      isAr ? 'جاري إضافة أعمال الفيديو والمونتاج والموشن جرافيك في assets/videos/.' : 'Verified video edits, Reels, and motion graphics will appear here once added to assets/videos/.'
    }</div>`;
    return;
  }

  host.innerHTML = `
    <div class="editing-room">
      ${
        !prod
          ? `<div class="dev-badge">${
              isAr
                ? 'غرفة المونتاج (assets/videos/ فارغ حالياً) — أضف ملفات MP4 وصور كواليس المونتاج في src/data/videos.js'
                : 'EDITING ROOM (assets/videos/ EMPTY) — ADD 9:16 REELS, 16:9 FILMS, MOTION/VFX & BTS PHOTOS IN src/data/videos.js'
            }</div>`
          : ''
      }

      <div class="nle-timeline-bar" aria-label="${isAr ? 'خط زمني تفاعلي للمونتاج' : 'Interactive Editing Timeline'}">
        <div class="nle-head">
          <span class="nle-tc">NLE TIMELINE · 00:01:24:18</span>
          <span class="nle-tracks">${isAr ? 'اضغط على أي مقطع لتحديده' : 'CLICK A TIMELINE CLIP TO FOCUS'}</span>
        </div>
        <div class="nle-track-lanes">
          <div class="nle-lane">
            ${all
              .map(
                (v) => `<button type="button" class="clip ${v.id === selectedClipId ? 'c1' : ''}" data-nle-clip="${v.id}">${
                  v.timelineClipLabel || v.aspect
                }</button>`
              )
              .join('')}
          </div>
          <div class="nle-playhead"></div>
        </div>
      </div>

      <div class="sys-filters">
        ${VIDEO_CATEGORIES.map(
          (c) => `<button type="button" class="sys-cat ${activeFormat === c.id ? 'active' : ''}" data-vid-fmt="${c.id}">${
            c.label[lang] || c.label.en
          }</button>`
        ).join('')}
      </div>

      <div class="editing-grid">
        ${items
          .map((v) => {
            const brand = getBrandById(v.brandId);
            const isVertical = v.aspect === '9:16';
            const hasVideo = v.mediaType !== 'image' && Boolean(v.videoSrc);
            const isFocused = v.id === selectedClipId;
            return `
              <article class="video-studio-card ${isVertical ? 'is-916' : 'is-169'} ${isFocused ? 'nle-focused' : ''}" id="vid-card-${v.id}">
                <div class="vs-frame-wrap">
                  <div class="vs-screen ${isVertical ? 'phone-916' : 'cinema-169'}">
                    ${
                      hasVideo
                        ? `<video class="lazy-vid" preload="none" playsinline poster="${v.posterImage || v.coverImage}" data-src="${v.videoSrc}"></video>`
                        : `<img src="${v.posterImage || v.coverImage}" alt="${v.title[lang] || v.title.en}" loading="lazy">`
                    }
                    <span class="vs-duration">${v.duration} · ${v.category.toUpperCase()}</span>
                  </div>
                </div>
                <div class="vs-meta">
                  <div class="vs-top-row">
                    <span class="vs-brand">${brand ? brand.title[lang] || brand.title.en : isAr ? 'الاستوديو الشخصي' : 'Editing Suite'}</span>
                    <span class="vs-fps">${v.fps || '30 FPS'}</span>
                  </div>
                  <h3>${v.title[lang] || v.title.en}</h3>
                  <p>${v.description[lang] || v.description.en}</p>
                  <div class="vs-controls">
                    ${
                      hasVideo
                        ? `
                      <button type="button" class="vs-btn vs-play" data-vid-toggle="${v.id}">▶ ${isAr ? 'تشغيل' : 'Play'}</button>
                      <button type="button" class="vs-btn" data-vid-mute="${v.id}">🔊</button>
                    `
                        : `<span class="vs-slot-note">${
                            v.mediaType === 'image'
                              ? isAr ? 'مساحة صورة كواليس المونتاج' : 'BTS Editing Photo Slot'
                              : isAr ? 'مساحة فيديو MP4 في assets/videos/' : 'MP4 Slot in assets/videos/'
                          }</span>`
                    }
                    <button type="button" class="vs-btn vs-fs" data-vid-fs="${v.id}">⤢ ${isAr ? 'ملء الشاشة' : 'Fullscreen'}</button>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    </div>
  `;

  host.querySelectorAll('[data-nle-clip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedClipId = btn.getAttribute('data-nle-clip');
      activeFormat = 'all';
      renderTeamCards(currentLang);
      document.getElementById(`vid-card-${selectedClipId}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      window.__sfx && window.__sfx('click');
    });
  });

  host.querySelectorAll('[data-vid-fmt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFormat = btn.getAttribute('data-vid-fmt');
      renderTeamCards(currentLang);
      window.__sfx && window.__sfx('click');
    });
  });

  host.querySelectorAll('.video-studio-card').forEach((card) => {
    const vid = card.querySelector('video');
    const playBtn = card.querySelector('.vs-play');
    const muteBtn = card.querySelector('[data-vid-mute]');
    if (!vid) return;

    const ensureSrc = () => {
      if (!vid.src && vid.dataset.src) vid.src = vid.dataset.src;
    };

    playBtn?.addEventListener('click', () => {
      ensureSrc();
      if (vid.paused) {
        pauseOtherVideos(vid);
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });

    muteBtn?.addEventListener('click', () => {
      vid.muted = !vid.muted;
      muteBtn.textContent = vid.muted ? '🔇' : '🔊';
    });

    vid.addEventListener('play', () => {
      pauseOtherVideos(vid);
      window.__pause && window.__pause(true);
      if (playBtn) playBtn.textContent = currentLang === 'ar' ? '⏸ إيقاف' : '⏸ Pause';
    });

    const onStop = () => {
      window.__pause && window.__pause(false);
      if (playBtn) playBtn.textContent = currentLang === 'ar' ? '▶ تشغيل' : '▶ Play';
    };
    vid.addEventListener('pause', onStop);
    vid.addEventListener('ended', onStop);
  });

  host.querySelectorAll('[data-vid-fs]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-vid-fs');
      const idx = Math.max(0, items.findIndex((v) => v.id === id));
      const viewerItems = items.map((v) => ({
        type: v.mediaType !== 'image' && v.videoSrc ? 'video' : 'image',
        src: v.posterImage || v.coverImage,
        videoSrc: v.videoSrc || '',
        posterSrc: v.posterImage || v.coverImage,
        title: `${v.title[currentLang] || v.title.en} (${v.aspect})`,
        caption: v.description[currentLang] || v.description.en,
      }));
      openMediaViewer(viewerItems, idx);
    });
  });
}

export function initTeamCards(getLang) {
  renderTeamCards(getLang());
}
