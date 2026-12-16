(function () {
  var btns = document.querySelectorAll('[data-filter]');
  var tiles = document.querySelectorAll('#grid .tile');
  function set(cat) {
    tiles.forEach(function (t) { t.hidden = cat !== 'all' && t.getAttribute('data-cat') !== cat; });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === cat)); });
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-filter')); }); });
})();
