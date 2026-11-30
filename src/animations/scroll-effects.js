// Scroll triggers: chapter reveals (.ch.in), active nav spy, progress bar, and .flyt portal scaling
export function updateFlyTitles(gaps) {
  const vh = window.innerHeight;
  gaps.forEach((el) => {
    const r = el.getBoundingClientRect();
    const t = el.firstElementChild;
    if (!t) return;
    if (r.bottom < -50 || r.top > vh + 50) {
      t.style.opacity = 0;
      return;
    }
    const g = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
    const o = g < 0.28 ? g / 0.28 : g > 0.74 ? (1 - g) / 0.26 : 1;
    t.style.opacity = o.toFixed(3);
    t.style.transform = `translate(0,-50%) scale(${(0.5 + g * g * (window.innerWidth < 760 ? 1.45 : 2.1)).toFixed(3)}) rotate(${((0.5 - g) * 8).toFixed(2)}deg)`;
  });
}

export function assignStaggerIndices() {
  document
    .querySelectorAll('.kinetic-rack, .masonry-grid, .editing-grid, .ad-cases-grid, .sys-grid, .campaigns-grid, .contact-grid')
    .forEach((container) => {
      [].forEach.call(container.children, (child, i) => {
        child.style.setProperty('--i', Math.min(i, 10));
      });
    });
}

export function initScrollEffects() {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            window.__sfx && window.__sfx('chapter');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );
    document.querySelectorAll('.ch').forEach((c) => io.observe(c));
  } else {
    document.documentElement.classList.add('noio');
  }

  assignStaggerIndices();

  const nav = document.getElementById('topnav');
  const links = [].slice.call(nav.querySelectorAll('.nav-links a'));
  const prog = document.getElementById('prog');
  const secs = links.map((a) => document.querySelector(a.getAttribute('href')));
  const gaps = [].slice.call(document.querySelectorAll('.fly'));

  function upd() {
    const y = window.scrollY + window.innerHeight * 0.36;
    let k = -1;
    secs.forEach((s, i) => {
      if (s && s.offsetTop <= y) k = i;
    });
    links.forEach((a, i) => {
      const on = i === k;
      a.classList.toggle('on', on);
      if (on && a.scrollIntoView) {
        const navLinks = a.parentNode;
        if (navLinks.scrollWidth > navLinks.clientWidth) {
          navLinks.scrollTo({
            left: a.offsetLeft - navLinks.clientWidth / 2 + a.offsetWidth / 2,
            behavior: 'smooth',
          });
        }
      }
    });

    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    if (!document.documentElement.classList.contains('gl')) {
      updateFlyTitles(gaps);
    }
  }

  let q = false;
  window.addEventListener(
    'scroll',
    () => {
      if (q) return;
      q = true;
      requestAnimationFrame(() => {
        q = false;
        upd();
      });
    },
    { passive: true }
  );
  window.addEventListener('resize', upd);
  upd();
}
