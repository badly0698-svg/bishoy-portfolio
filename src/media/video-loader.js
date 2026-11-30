// Lazy video loader for gallery & case study <video data-src="...">
export function initVideoLoader() {
  const vs = [].slice.call(document.querySelectorAll('video[data-src]'));
  if (!vs.length) return;

  function load(v) {
    if (v._l) return;
    const u = v.getAttribute('data-src');
    if (!u) return;
    v._l = 1;
    v.src = u;
    v.load();
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            load(e.target);
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '600px' }
    );
    vs.forEach((v) => io.observe(v));
  } else {
    vs.forEach(load);
  }
}
