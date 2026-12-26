(() => {
  const toggle = document.querySelector('.nav-toggle');
  const navigation = document.querySelector('.main-nav');
  const closeNav = () => { toggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open);
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeNav(); toggle.focus(); } });
  // Galería directa: desplazamiento táctil, rueda/trackpad o teclado, sin flechas.
  const mobile = matchMedia('(max-width: 560px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const bands = [...document.querySelectorAll('.photo-band')];
  let frame = 0;
  const updateBands = () => {
    frame = 0;
    if (!mobile.matches || reducedMotion.matches) {
      bands.forEach(band => band.style.removeProperty('--parallax-shift'));
      return;
    }
    bands.forEach(band => {
      const rect = band.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const progress = (innerHeight / 2 - rect.top - rect.height / 2) / (innerHeight / 2 + rect.height / 2);
      band.style.setProperty('--parallax-shift', `${Math.max(-45, Math.min(45, progress * 45))}px`);
    });
  };
  const scheduleBands = () => { if (!frame) frame = requestAnimationFrame(updateBands); };
  addEventListener('scroll', scheduleBands, {passive: true});
  addEventListener('resize', scheduleBands, {passive: true});
  reducedMotion.addEventListener('change', scheduleBands);
  scheduleBands();
  const dialog = document.querySelector('.menu-lightbox');
  const image = dialog.querySelector('img');
  let trigger;
  document.querySelectorAll('[data-menu-image]').forEach(button => button.addEventListener('click', () => {
    trigger = button;
    const source = button.querySelector('img');
    image.src = source.currentSrc || source.src; image.alt = source.alt;
    dialog.querySelector('.image-original').href = image.src;
    dialog.querySelector('.lightbox-toolbar p').textContent = source.alt;
    dialog.showModal();
    dialog.querySelector('.lightbox-scroll').scrollTop = 0;
  }));
  dialog.querySelector('[data-menu-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => trigger?.focus());
})();
