/* Interactive layer: event tiles that play, round cursor, scrollable phones. */
(function () {
  var root = new URL('.', document.currentScript.src);
  var url = function (p) { return new URL(p, root).href; };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  /* Event tiles that play their loop, keyed by project page name */
  var L = { 'fintechxchange2026': 'fintech-reveal', 'ucua': 'ucua-slc' };
  if (!calm) document.querySelectorAll('.tile').forEach(function (tile) {
    var name = (tile.getAttribute('href') || '').split('/').pop().replace('.html', '');
    var img = tile.querySelector('img'), m = L[name];
    if (!img || !m) return;
    var shot = document.createElement('span'); shot.className = 'fx-shot';
    img.parentNode.insertBefore(shot, img); shot.appendChild(img);
    var layer, v;
    function play() {
      if (!layer) {
        layer = document.createElement('span'); layer.className = 'fx-peek fx-' + m; layer.setAttribute('aria-hidden', 'true');
        v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true;
        v.src = url('images/motion/' + m + '.mp4');
        layer.appendChild(v); shot.appendChild(layer); layer.offsetWidth;
      }
      shot.classList.add('on'); var p = v.play(); if (p) p.catch(function () {});
    }
    function stop() { shot.classList.remove('on'); if (v) v.pause(); }
    if (fine) {
      tile.addEventListener('mouseenter', play); tile.addEventListener('mouseleave', stop);
      tile.addEventListener('focus', play); tile.addEventListener('blur', stop);
    } else if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { e[0].intersectionRatio >= 0.85 ? play() : stop(); }, { threshold: [0, 0.85] }).observe(shot);
    }
  });

  /* Phones you can scroll */
  document.querySelectorAll('.phone .scroll').forEach(function (box) {
    var frame = box.querySelector('iframe'), touched = false, seen = false, pos = 0;
    if (touch && box.hasAttribute('data-still')) {
      /* The app demo needs taps and swipes, so a phone plays its screen recording instead */
      var v = document.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'metadata';
      v.poster = url('images/motion/unity-app.jpg');
      v.setAttribute('aria-label', 'Screen recording of the Unity Pointe app');
      ['webm', 'mp4'].forEach(function (x) { var so = document.createElement('source'); so.src = url('images/motion/unity-app.' + x); so.type = 'video/' + x; v.appendChild(so); });
      box.textContent = ''; box.appendChild(v); box.setAttribute('data-played', '');
      if (!calm) new IntersectionObserver(function (e) { e[0].isIntersecting ? v.play().catch(function () {}) : v.pause(); }, { threshold: 0.4 }).observe(box);
      return;
    }
    if (frame) {
      var fit = function () { frame.style.transform = 'scale(' + box.clientWidth / 390 + ')'; };
      fit(); window.addEventListener('resize', fit);
    }
    if (touch) {
      box.removeAttribute('tabindex'); box.removeAttribute('role');
      var hint = box.closest('.up-loop') && box.closest('.up-loop').querySelector('.up-hint');
      if (hint) hint.hidden = true;
    }
    if (calm || box.hasAttribute('data-still')) return;
    var stopDrift = function () { touched = true; };
    if (!touch) ['pointerenter', 'pointerdown', 'wheel', 'touchstart', 'focus'].forEach(function (t) { box.addEventListener(t, stopDrift, { passive: true }); });
    var dir = 1, hold = 0;
    function maxPos() {
      if (frame) {
        var w = frame.contentWindow;
        return w && w.document.documentElement ? Math.max(0, w.document.documentElement.scrollHeight - w.innerHeight) : 0;
      }
      return Math.max(0, box.scrollHeight - box.clientHeight);
    }
    function put(y) {
      if (frame) {
        var w = frame.contentWindow;
        if (w && w.document.documentElement) { w.document.documentElement.style.scrollBehavior = 'auto'; w.scrollTo(0, y); }
      } else box.scrollTop = y;
    }
    function step() {
      if (touched || !seen) return;
      if (hold > 0) { hold--; return requestAnimationFrame(step); }
      var max = maxPos();
      if (touch && max > 0) {
        pos += dir * (dir > 0 ? 0.7 : 4);
        if (pos >= max) { pos = max; dir = -1; hold = 70; }
        else if (pos <= 0) { pos = 0; dir = 1; hold = 70; }
      } else pos += 0.6;
      put(pos);
      requestAnimationFrame(step);
    }
    new IntersectionObserver(function (e) { var was = seen; seen = e[0].isIntersecting; if (seen && !was) requestAnimationFrame(step); }, { threshold: 0.5 }).observe(box);
  });

  /* Round cursor: mouse only */
  if (fine) document.documentElement.classList.add('fx-dot');
})();

/* Sticky header: it slides up with the page (top is negative) while the name and nav
   ride down and scale, all tied to scroll position, so nothing reflows or snaps */
(function () {
  var head = document.querySelector('header.top');
  if (!head) return;
  var brand = head.querySelector('.brand'), nav = head.querySelector('nav'), tag = head.querySelector('.tag');
  var root = document.documentElement, m = null;
  function measure() {
    var H = head.offsetHeight;
    var bc = brand.offsetTop + brand.offsetHeight / 2;
    var stacked = nav.offsetTop >= brand.offsetTop + brand.offsetHeight - 4;
    var scale = stacked ? 0.72 : 0.6, V, by, ny;
    if (stacked) {
      var bh = brand.offsetHeight * scale;
      V = Math.round(bh + nav.offsetHeight + 12);
      by = (H - V + 6 + bh / 2) - bc;
      ny = (H - 4) - (nav.offsetTop + nav.offsetHeight);
    } else {
      V = 60;
      by = (H - V / 2) - bc;
      ny = (H - V / 2) - (nav.offsetTop + nav.offsetHeight / 2);
    }
    m = { D: Math.max(1, H - V), by: by, ny: ny, scale: scale };
    head.style.top = -m.D + 'px';
    root.style.setProperty('--head-h', V + 'px');
    apply();
  }
  function apply() {
    var p = Math.min(1, Math.max(0, scrollY / m.D));
    brand.style.transform = 'translateY(' + p * m.by + 'px) scale(' + (1 - p * (1 - m.scale)) + ')';
    nav.style.transform = 'translateY(' + p * m.ny + 'px)';
    if (tag) tag.style.opacity = Math.max(0, 1 - p * 2.5);
  }
  addEventListener('scroll', apply, { passive: true }); addEventListener('resize', measure);
  addEventListener('load', measure);
  if (document.fonts) document.fonts.ready.then(measure);
  measure();
})();

/* Row galleries: pick row breaks so every row, including the last, fills the width */
(function () {
  var sets = document.querySelectorAll('.case-gallery:not(.masonry):not(.logos):not(.feature):not(.pair):not(.solo):not(.captures)');
  function lay(g) {
    var imgs = [].slice.call(g.querySelectorAll(':scope > img'));
    if (!imgs.length || imgs.length !== g.children.length) return;
    var cs = getComputedStyle(g), gap = parseFloat(cs.columnGap) || 0;
    var W = g.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var T = parseFloat(cs.getPropertyValue('--row')) * 16 || 240;
    var a = imgs.map(function (i) { return parseFloat(i.style.getPropertyValue('--ar')) || 1.333; });
    var n = a.length, best = [0], cut = [0];
    function height(i, j) { var s = 0; for (var k = i; k < j; k++) s += a[k]; return (W - gap * (j - i - 1)) / s; }
    for (var j = 1; j <= n; j++) {
      best[j] = Infinity;
      for (var i = j - 1; i >= 0; i--) {
        var h = height(i, j), c = best[i] + Math.pow((h - T) / T, 2);
        if (c < best[j]) { best[j] = c; cut[j] = i; }
      }
    }
    for (var end = n; end > 0; end = cut[end]) {
      var rh = Math.min(height(cut[end], end), T * 1.6);
      for (var k = cut[end]; k < end; k++) {
        imgs[k].style.flex = '0 0 ' + Math.floor((a[k] * rh - 0.5) * 100) / 100 + 'px';
        imgs[k].style.height = rh + 'px';
      }
    }
    g.classList.add('fx-just');
  }
  function all() { sets.forEach(lay); }
  addEventListener('resize', all); all();
})();

/* Gallery sections: wrap each group and shade every other one */
(function () {
  var first = document.querySelector('.case-gallery');
  if (!first || !document.querySelector('.gallery-label')) return;
  var groups = [], cur = null;
  [].slice.call(first.parentNode.children).forEach(function (el) {
    var label = el.classList.contains('gallery-label'), gal = el.classList.contains('case-gallery');
    if (label || (gal && !cur)) groups.push(cur = [el]);
    else if (gal) cur.push(el);
    else cur = null;
  });
  if (groups.length < 2) return;
  groups.forEach(function (g, i) {
    var band = document.createElement('section'); band.className = 'fx-band' + (i % 2 ? ' tone' : '');
    g[0].parentNode.insertBefore(band, g[0]);
    g.forEach(function (el) { band.appendChild(el); });
  });
  window.dispatchEvent(new Event('resize'));
})();
