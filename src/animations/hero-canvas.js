// 2D Canvas fallback grid & flowing operational signals (#fx) when WebGL is inactive
export function initHeroCanvas() {
  const c = document.getElementById('fx');
  if (!c || !c.getContext) return;
  const x = c.getContext('2d');
  let W = 0;
  let H = 0;
  let t = 0;
  let vis = true;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  function size() {
    W = c.clientWidth;
    H = c.clientHeight;
    c.width = W * dpr;
    c.height = H * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame() {
    x.clearRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) {
      x.beginPath();
      for (let px = 0; px <= W; px += 10) {
        const y =
          H * (0.24 + 0.16 * i) +
          Math.sin(px * 0.005 + t * (1 + i * 0.25) + i) * H * 0.04 +
          Math.cos(px * 0.011 - t * 1.1 + i) * H * 0.018;
        px ? x.lineTo(px, y) : x.moveTo(px, y);
      }
      x.strokeStyle = i % 2 === 0 ? 'rgba(112, 71, 235, 0.28)' : 'rgba(16, 18, 27, 0.18)';
      x.lineWidth = 2.4 - i * 0.35;
      x.stroke();
    }
  }

  size();
  window.addEventListener('resize', () => {
    size();
    frame();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((e) => {
      vis = e[0].isIntersecting;
    }).observe(c);
  }

  if (still) {
    frame();
    return;
  }

  (function loop() {
    requestAnimationFrame(loop);
    if (!vis) return;
    t += 0.012;
    frame();
  })();
}
