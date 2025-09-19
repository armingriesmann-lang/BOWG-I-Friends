// Parcour’s: KEIN Service Worker (online-only), Menü-Logik + Offline-Banner
(() => {
  const $btn = document.getElementById('btn-menu-head');
  const $panel = document.getElementById('menu-panel-head');
  if ($btn && $panel) {
    $btn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const open = $panel.classList.toggle('open');
      $btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      $panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    }, { passive: true });
    document.addEventListener('click', () => {
      if ($panel.classList.contains('open')) {
        $panel.classList.remove('open');
        $btn.setAttribute('aria-expanded', 'false');
        $panel.setAttribute('aria-hidden', 'true');
      }
    }, { passive: true });
  }

  // Online-only Hinweis
  const banner = document.getElementById('online-banner');
  function updateBanner(){ if (!navigator.onLine) banner?.removeAttribute('hidden'); else banner?.setAttribute('hidden',''); }
  window.addEventListener('load', updateBanner);
  window.addEventListener('online', updateBanner);
  window.addEventListener('offline', updateBanner);
})();

