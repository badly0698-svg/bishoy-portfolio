// Comic confetti burst (__boom) on CTA and interactive actions
export function initMicroFx() {
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  window.__boom = function (el) {
    if (calm || !el || !el.animate) return;
    const r = el.getBoundingClientRect();
    const cols = ['#D6FF35', '#7047EB', '#10121B', '#F4F1E8'];
    for (let i = 0; i < 14; i++) {
      const d = document.createElement('i');
      d.style.cssText =
        `position:fixed;z-index:95;pointer-events:none;width:10px;height:${i % 3 ? 10 : 15}px;` +
        `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;` +
        `background:${cols[i % 4]};border:1.5px solid #10121B;border-radius:${i % 2 ? '50%' : '2px'}`;
      document.body.appendChild(d);
      const a = Math.random() * 6.28;
      const v = 55 + Math.random() * 100;
      d.animate(
        [
          { transform: 'translate(0,0) rotate(0)', opacity: 1 },
          {
            transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 65}px) rotate(${Math.random() * 720 - 360}deg)`,
            opacity: 0,
          },
        ],
        { duration: 750 + Math.random() * 350, easing: 'cubic-bezier(.2,.8,.3,1)' }
      ).onfinish = () => d.remove();
    }
  };

  document.addEventListener('click', (e) => {
    const g = e.target.closest && e.target.closest('.cta-primary, .wf-sync-btn, .mc-btn');
    if (g) window.__boom(g);
  });
}
