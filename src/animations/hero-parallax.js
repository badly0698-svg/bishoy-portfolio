// 3D mouse-responsive portrait movement (#stage) and rotating role descriptors (#swap)
import { I18N } from '../data/i18n.js';

let currentRoles = I18N.en.hero.roles;
let roleIdx = 0;

export function updateHeroRoles(lang) {
  currentRoles = (I18N[lang] || I18N.en).hero.roles;
  const el = document.getElementById('swap');
  if (el) {
    roleIdx = roleIdx % currentRoles.length;
    el.textContent = currentRoles[roleIdx];
  }
}

export function initHeroParallax() {
  const el = document.getElementById('swap');
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (el) {
    el.textContent = currentRoles[0];
    if (!calm) {
      setInterval(() => {
        el.classList.add('flip');
        setTimeout(() => {
          roleIdx = (roleIdx + 1) % currentRoles.length;
          el.textContent = currentRoles[roleIdx];
          el.style.background = roleIdx % 2 ? 'var(--purple)' : 'var(--black)';
          el.style.color = roleIdx % 2 ? '#fff' : 'var(--lime)';
          el.classList.remove('flip');
        }, 230);
      }, 2100);
    }
  }

  const st = document.getElementById('stage');
  if (!st) return;
  const box = st.parentNode;
  box.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = box.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    st.classList.add('manual');
    st.style.setProperty('--ty', `${(x * 26).toFixed(2)}deg`);
    st.style.setProperty('--tx', `${(-y * 20).toFixed(2)}deg`);
  });
  box.addEventListener('pointerleave', () => {
    st.classList.remove('manual');
  });
}
