(function () {
  var btns = document.querySelectorAll('[data-filter]');
  var tiles = document.querySelectorAll('#grid .tile');
  function set(cat) {
    tiles.forEach(function (t) { t.hidden = cat !== 'all' && t.getAttribute('data-cat').split(' ').indexOf(cat) < 0; });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === cat)); });
  }
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  tiles.forEach(function (t, i) { t.style.viewTransitionName = 'tile-' + i; });
  btns.forEach(function (b) { b.addEventListener('click', function () {
    var cat = b.getAttribute('data-filter');
    if (document.startViewTransition && !calm) document.startViewTransition(function () { set(cat); });
    else set(cat);
  }); });
})();
