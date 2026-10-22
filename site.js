/* Hero name: accent spotlight follows the cursor, fine pointers only */
(function () {
  var name = document.querySelector('.hero h1');
  if (!name || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var raf = 0, mx = 0, my = 0;
  function place() {
    raf = 0;
    name.style.setProperty('--mx', mx + 'px');
    name.style.setProperty('--my', my + 'px');
  }
  name.addEventListener('mousemove', function (e) {
    var r = name.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
    if (!raf) raf = requestAnimationFrame(place);
  });
})();

/* Index filter, list/grid toggle, cursor-follow preview. No scroll listeners. */
(function () {
  var index = document.getElementById('index');
  if (!index) return;

  var items = Array.prototype.slice.call(index.querySelectorAll('li'));
  var filterBtns = document.querySelectorAll('[data-filter]');
  var viewBtns = document.querySelectorAll('[data-view]');

  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function setFilter(cat) {
    var n = 0;
    items.forEach(function (li) {
      var show = cat === 'all' || li.getAttribute('data-cat') === cat;
      li.hidden = !show;
      if (show) { n += 1; li.querySelector('.n').textContent = (n < 10 ? '0' : '') + n; }
    });
    filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === cat)); });
  }

  function setView(view) {
    index.classList.toggle('is-grid', view === 'grid');
    viewBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === view)); });
    safeSet('ed-view', view);
  }

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () { setFilter(b.getAttribute('data-filter')); });
  });
  viewBtns.forEach(function (b) {
    b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
  });

  var narrow = window.matchMedia('(max-width: 760px)').matches;
  setView(safeGet('ed-view') || (narrow ? 'grid' : 'list'));
  setFilter('all');

  /* Cursor-follow preview, fine pointers only, reduced-motion friendly */
  var peek = document.getElementById('peek');
  var peekImg = document.getElementById('peekImg');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!peek || !fine) return;

  var x = 0, y = 0, raf = 0;
  function place() {
    raf = 0;
    peek.style.transform = 'translate3d(' + (x + 24) + 'px,' + (y - 90) + 'px,0) rotate(-3deg) scale(1)';
  }
  index.addEventListener('mousemove', function (e) {
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(place);
  });
  index.addEventListener('mouseover', function (e) {
    if (index.classList.contains('is-grid')) return;
    var a = e.target.closest('.item');
    if (!a) return;
    peekImg.src = a.getAttribute('data-img');
    peek.classList.add('show');
  });
  index.addEventListener('mouseleave', function () { peek.classList.remove('show'); });
})();
