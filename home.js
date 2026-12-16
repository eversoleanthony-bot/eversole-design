/* Homepage behavior shared by all three directions.
   1. Discipline filter (no layout library, just the hidden attribute).
   2. Hover/focus clip on grid tiles that carry data-clip. The video element
      is created on first hover, so phones and reduced-motion visitors never
      download a clip.
   3. Name video: plays once unless the visitor asked for less motion. */
(function () {
  var tiles = document.getElementById('tiles');
  var filterBtns = document.querySelectorAll('[data-filter]');

  function setFilter(cat) {
    if (tiles) tiles.querySelectorAll('li').forEach(function (li) {
      li.hidden = !(cat === 'all' || li.getAttribute('data-cat') === cat);
    });
    filterBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === cat));
    });
    markLead();
  }
  /* The first visible tile gets .lead so a layout can feature it. */
  function markLead() {
    if (!tiles) return;
    var first = true;
    tiles.querySelectorAll('li').forEach(function (li) {
      var lead = first && !li.hidden;
      li.classList.toggle('lead', lead);
      if (lead) first = false;
    });
  }
  markLead();
  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () { setFilter(b.getAttribute('data-filter')); });
  });

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var lean = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));

  if (tiles && fine && !calm && !lean) {
    var active = null;
    function start(a) {
      var src = a.getAttribute('data-clip');
      if (!src) return;
      var media = a.querySelector('.media');
      var v = a._clip;
      if (!v) {
        v = document.createElement('video');
        v.src = src; v.muted = true; v.loop = true; v.playsInline = true;
        v.preload = 'auto'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
        v.addEventListener('playing', function () { a.classList.add('is-playing'); });
        media.appendChild(v);
        a._clip = v;
      }
      active = a;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    }
    function stop(a) {
      if (!a || !a._clip) return;
      a._clip.pause(); a._clip.currentTime = 0; a.classList.remove('is-playing');
    }
    tiles.addEventListener('pointerover', function (e) {
      var a = e.target.closest('.tile'); if (!a || a === active) return;
      stop(active); start(a);
    });
    tiles.addEventListener('pointerleave', function () { stop(active); active = null; });
    tiles.addEventListener('focusin', function (e) {
      var a = e.target.closest('.tile'); if (a) { stop(active); start(a); }
    });
    tiles.addEventListener('focusout', function (e) {
      var a = e.target.closest('.tile'); if (a) { stop(a); if (active === a) active = null; }
    });
  }

  var nameVideo = document.getElementById('nameVideo');
  if (nameVideo) {
    if (calm) { nameVideo.removeAttribute('autoplay'); nameVideo.pause(); }
    else {
      var q = nameVideo.play(); if (q && q.catch) q.catch(function () {});
      nameVideo.addEventListener('pointerenter', function () {
        if (nameVideo.ended) { nameVideo.currentTime = 0; nameVideo.play(); }
      });
    }
  }
})();
