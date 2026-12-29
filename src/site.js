(() => {
  const brand = document.querySelector('[data-home-refresh]');
  if (!brand) return;
  brand.addEventListener('click', event => {
    event.preventDefault();
    if (location.pathname === '/' || location.pathname === '/index.html') {
      location.reload();
    } else {
      location.assign('/?refresh=' + Date.now());
    }
  });
})();
(() => {
  const stage = document.querySelector('.maju-preview-stage');
  const frame = stage?.querySelector('.maju-preview-frame');
  if (!stage || !frame) return;
  const resize = () => { frame.style.transform = 'scale(' + stage.clientWidth / 1258 + ')'; };
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);
  let started = false;
  let timer;
  const onReady = event => {
    if (event.origin !== 'https://maju-ai.vercel.app' || event.source !== frame.contentWindow || event.data?.type !== 'maju-preview-ready') return;
    clearTimeout(timer);
    stage.classList.add('is-ready');
  };
  window.addEventListener('message', onReady);
  const start = () => {
    if (started) return;
    started = true;
    frame.src = frame.dataset.src;
    timer = setTimeout(() => {
      if (!stage.classList.contains('is-ready')) {
        frame.removeAttribute('src');
        window.removeEventListener('message', onReady);
      }
    }, 30000);
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); start(); }
    }, {rootMargin:'200px'});
    observer.observe(stage);
  } else start();
})();
