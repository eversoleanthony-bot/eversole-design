/* Case-study lightbox. Every .case-gallery image on the page joins one
   sequence in document order. Built on <dialog> for focus trapping and Esc.
   Arrow keys, on-screen buttons and horizontal swipes move between images. */
(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.case-gallery img'));
  if (!imgs.length || typeof HTMLDialogElement !== 'function') return;

  // Auto-generated alts ("Project, image 4") read as noise in a caption.
  function caption(img) {
    var alt = img.getAttribute('alt') || '';
    return /, image \d+$/.test(alt) ? '' : alt;
  }

  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML =
    '<figure class="lb-stage"><img class="lb-img" alt=""><figcaption class="lb-cap"></figcaption></figure>' +
    '<div class="lb-bar">' +
      '<span class="lb-count" aria-live="polite"></span>' +
      '<button type="button" class="lb-prev" aria-label="Previous image">&larr;</button>' +
      '<button type="button" class="lb-next" aria-label="Next image">&rarr;</button>' +
      '<button type="button" class="lb-close">Close</button>' +
    '</div>';
  document.body.appendChild(box);

  var big = box.querySelector('.lb-img');
  var cap = box.querySelector('.lb-cap');
  var count = box.querySelector('.lb-count');
  var prev = box.querySelector('.lb-prev');
  var next = box.querySelector('.lb-next');
  var index = 0, opener = null;

  if (imgs.length < 2) { prev.hidden = true; next.hidden = true; }

  function preload(i) {
    var img = imgs[(i + imgs.length) % imgs.length];
    new Image().src = img.currentSrc || img.src;
  }

  function show(i) {
    index = (i + imgs.length) % imgs.length;
    var img = imgs[index];
    big.src = img.currentSrc || img.src;
    big.alt = img.getAttribute('alt') || '';
    cap.textContent = caption(img);
    cap.hidden = !cap.textContent;
    count.textContent = (index + 1) + ' / ' + imgs.length;
    preload(index + 1); preload(index - 1);
  }

  function open(i) {
    opener = imgs[i];
    show(i);
    document.documentElement.classList.add('lb-open');
    box.showModal();
    box.querySelector('.lb-close').focus();
  }

  box.addEventListener('close', function () {
    document.documentElement.classList.remove('lb-open');
    // The close event fires after a tick; skip cleanup if it was reopened meanwhile.
    if (!box.open) big.removeAttribute('src');
    if (opener) opener.focus();
  });

  imgs.forEach(function (img, i) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'View larger' + (caption(img) ? ': ' + caption(img) : ', image ' + (i + 1)));
    img.addEventListener('click', function () { open(i); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });

  prev.addEventListener('click', function () { show(index - 1); });
  next.addEventListener('click', function () { show(index + 1); });
  box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });

  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });

  // Clicking the empty area around the image (not the image or the bar) closes.
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lb-stage')) box.close();
  });

  var startX = null, startY = 0;
  box.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    startX = e.clientX; startY = e.clientY;
  });
  box.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX, dy = e.clientY - startY;
    startX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
  });
})();
