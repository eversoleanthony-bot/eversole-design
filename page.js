/* About page: section reveal, table-of-contents highlight, mini contact form.
   Uses IntersectionObserver only (no scroll listeners). */
(function () {
  var sections = document.querySelectorAll('.about-sec');
  var links = document.querySelectorAll('.about-toc a');

  function setActive(id) {
    links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('data-target') === id); });
  }

  if (sections.length && 'IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    sections.forEach(function (s) { reveal.observe(s); });

    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { setActive(sections[i].id); return; }
      }
    }, { rootMargin: '-30% 0px -55% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
    setActive(sections[0].id);
  } else {
    sections.forEach(function (s) { s.classList.add('in'); });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.getElementById(link.getAttribute('data-target'));
      if (!target) return;
      e.preventDefault();
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    });
  });

  var form = document.getElementById('about-form');
  if (!form) return;
  var btn = document.getElementById('about-form-btn');
  var note = document.getElementById('about-form-note');
  var original = btn.textContent;

  function fail() {
    btn.textContent = original;
    btn.disabled = false;
    note.textContent = 'Something went wrong. Please try again or email eversole.anthony@gmail.com.';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    btn.textContent = 'Sending...';
    btn.disabled = true;
    fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success) {
          form.reset();
          btn.textContent = 'Sent';
          note.textContent = "Message received, I'll be in touch within 48 hours.";
        } else { fail(); }
      })
      .catch(fail);
  });
})();
