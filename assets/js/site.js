/* LVJST site behaviour: nav, reveal, gallery filter + lightbox, before/after, forms. No dependencies. */
(function () {
  document.documentElement.classList.remove('no-js');

  // Sticky header shadow
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile nav
  var nav = document.getElementById('mobile-nav');
  var openBtn = document.querySelector('[data-open-nav]');
  var closeBtn = document.querySelector('[data-close-nav]');
  function setNav(open) {
    if (!nav) return;
    nav.classList.toggle('is-open', open);
    nav.setAttribute('aria-hidden', String(!open));
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeBtn) closeBtn.focus();
    if (!open && openBtn) openBtn.focus();
  }
  if (openBtn) openBtn.addEventListener('click', function () { setNav(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setNav(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) setNav(false); });
  if (nav) nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Gallery filters
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var target = document.getElementById(group.getAttribute('data-filter-group'));
    if (!target) return;
    group.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      var f = btn.getAttribute('data-filter');
      group.querySelectorAll('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      target.querySelectorAll('.pin').forEach(function (p) {
        var cats = (p.getAttribute('data-cat') || '').split(' ');
        p.classList.toggle('is-hidden', f !== 'all' && cats.indexOf(f) === -1);
      });
    });
  });

  // Lightbox
  var lb = document.getElementById('lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('p');
    document.addEventListener('click', function (e) {
      var z = e.target.closest('button.zoom');
      if (!z) return;
      var pin = z.closest('.pin');
      var img = pin.querySelector('img');
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      var cap = pin.querySelector('figcaption');
      lbCap.textContent = cap ? cap.textContent : img.alt;
      lb.showModal();
    });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.close')) lb.close(); });
  }

  // Before / after
  document.querySelectorAll('.ba input[type=range]').forEach(function (r) {
    var ba = r.closest('.ba');
    var set = function () { ba.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set);
    set();
  });

  // Forms (Netlify Forms, AJAX submit with validation)
  document.querySelectorAll('form[data-netlify]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var btn = form.querySelector('button[type=submit]');
    function validate() {
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (inp) {
        var field = inp.closest('.field');
        var valid = inp.checkValidity();
        if (field) field.classList.toggle('is-invalid', !valid);
        if (!valid && ok) { inp.focus(); ok = false; }
      });
      return ok;
    }
    form.querySelectorAll('[required]').forEach(function (inp) {
      inp.addEventListener('blur', function () { var f = inp.closest('.field'); if (f) f.classList.toggle('is-invalid', !inp.checkValidity()); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) { if (status) { status.textContent = 'Please complete the highlighted fields.'; status.className = 'form-status bad'; } return; }
      var data = new URLSearchParams(new FormData(form)).toString();
      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Sending…'; }
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data })
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          form.reset();
          if (status) { status.textContent = 'Thank you. The LVJST team has received your message and will be in touch.'; status.className = 'form-status ok'; }
        })
        .catch(function () {
          if (status) { status.innerHTML = 'We could not send this just now. Please try again, or write to <a href="mailto:info@labdhivikram.org">info@labdhivikram.org</a>.'; status.className = 'form-status bad'; }
        })
        .finally(function () { if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label; } });
    });
  });

  // Year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
