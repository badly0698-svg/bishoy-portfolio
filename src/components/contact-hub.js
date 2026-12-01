// Episode 08: Personal Contact Portrait + Configurable Contact & CV Hub
import { CONTACT_LINKS, PERSONAL_INFO } from '../data/config.js';
import { I18N } from '../data/i18n.js';
import { assignStaggerIndices } from '../animations/scroll-effects.js';

export function renderContactHub(lang) {
  const host = document.getElementById('contact-hub');
  if (!host) return;

  // Render personal contact portrait above the contact grid once
  let portraitEl = document.getElementById('contact-portrait-banner');
  if (!portraitEl && PERSONAL_INFO.contactPortraitSrc) {
    portraitEl = document.createElement('div');
    portraitEl.id = 'contact-portrait-banner';
    portraitEl.className = 'contact-portrait-banner';
    host.parentNode?.insertBefore(portraitEl, host);
  }
  if (portraitEl && PERSONAL_INFO.contactPortraitSrc) {
    portraitEl.innerHTML = `
      <div class="contact-portrait-ring">
        <img src="${encodeURI(PERSONAL_INFO.contactPortraitSrc)}" alt="${PERSONAL_INFO.fullName}" loading="lazy" decoding="async">
      </div>
      <div class="contact-portrait-id">
        <strong>${PERSONAL_INFO.fullName}</strong>
        <span>${PERSONAL_INFO.jobTitle[lang] || PERSONAL_INFO.jobTitle.en}</span>
      </div>
    `;
  }

  host.innerHTML = CONTACT_LINKS.map((item, idx) => {
    const configured = !item.isPlaceholder && item.configuredUrl;
    return `
      <article class="contact-card" style="--i:${idx}">
        <h3>${item.label[lang]}</h3>
        <p class="contact-val ltr-inline">${configured ? item.configuredUrl : item.valuePlaceholder[lang]}</p>
        ${
          configured
            ? `<a class="contact-btn" href="${item.configuredUrl}" target="_blank" rel="noopener">${item.label[lang]}</a>`
            : `<button type="button" class="contact-btn is-placeholder" data-contact-ph="${item.id}">${item.action[lang]}</button>`
        }
      </article>
    `;
  }).join('');
  assignStaggerIndices();
}

export function initContactHub(getLang) {
  const host = document.getElementById('contact-hub');
  const modal = document.getElementById('ops-modal');
  const mTitle = document.getElementById('ops-modal-title');
  const mBody = document.getElementById('ops-modal-body');
  const mClose = document.getElementById('ops-modal-close');
  if (!host || !modal) return;

  renderContactHub(getLang());

  function closeModal() {
    modal.classList.remove('show');
  }

  host.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('[data-contact-ph]');
    if (!btn) return;
    const lang = getLang();
    const item = CONTACT_LINKS.find((x) => x.id === btn.getAttribute('data-contact-ph'));
    const dict = (I18N[lang] || I18N.en).ep6;
    mTitle.textContent = `${dict.placeholderModalTitle} · ${item ? item.label[lang] : ''}`;
    mBody.textContent = dict.placeholderModalBody;
    mClose.textContent = dict.modalClose;
    modal.classList.add('show');
    mClose.focus();
    window.__sfx && window.__sfx('click');
  });

  mClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
  });
}
