/* Motion loops: play while on screen. With reduced motion, show the poster and controls instead. */
(function () {
  var vids = document.querySelectorAll('.motion video');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  vids.forEach(function (v) {
    v.muted = true;
    if (calm) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; return; }
    if (!('IntersectionObserver' in window)) { v.play(); return; }
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { var p = v.play(); if (p) p.catch(function () { v.controls = true; }); }
      else v.pause();
    }, { threshold: 0.25 }).observe(v);
  });
})();
