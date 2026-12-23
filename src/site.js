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