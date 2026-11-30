// Episode 06: Configurable Contact & CV Placeholders (no fabricated links or fake contact info)
import { CONTACT_LINKS } from '../data/config.js';
import { I18N } from '../data/i18n.js';
import { assignStaggerIndices } from '../animations/scroll-effects.js';

export function renderContactHub(lang) {
  const host = document.getElementById('contact-hub');
  if (!host) return;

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
