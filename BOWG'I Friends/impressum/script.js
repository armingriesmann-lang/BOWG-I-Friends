// Impressum: Menü-Logik + SW-Registrierung (offlinefähig)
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

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(console.warn);
    });
  }
})();
