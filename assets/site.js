// site.js — comportamiento compartido en todas las páginas de JCEM
// 1) Sombra sutil en la cabecera fija al hacer scroll
// 2) Fade-in de secciones/tarjetas al entrar en el viewport

(function () {
  var header = document.querySelector('header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var selectors = [
    '.hero > div', '.hero-photo',
    '.section-head', '.cat-card', '.entry-card', '.pillar',
    '.about-strip', '.about-hero > div', '.about-photo',
    '.story-header', '.story-photo', '.media-audio', '.media-video', '.story-body',
    '.mid-row > div', '.stories .s-card', '.projects .p-card',
    'footer'
  ];
  var targets = document.querySelectorAll(selectors.join(','));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('reveal', 'revealed'); });
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
    io.observe(el);
  });
})();
