(() => {
  const brand = document.querySelector('[data-home-refresh]');
  if (brand) {
    brand.addEventListener('click', event => {
      event.preventDefault();
      if (location.pathname === '/' || location.pathname === '/index.html') {
        location.reload();
      } else {
        location.assign('/?refresh=' + Date.now());
      }
    });
  }
  const preview = document.querySelector('[data-service-preview]');
  if (preview) {
    fetch('/service-preview.b64', {cache:'force-cache'})
      .then(response => { if (!response.ok) throw new Error('Image source unavailable'); return response.text(); })
      .then(encoded => { preview.src = 'data:image/webp;base64,' + encoded.trim(); })
      .catch(() => { preview.alt = '3D 프린팅 자동견적 프로그램 화면'; });
  }
})();