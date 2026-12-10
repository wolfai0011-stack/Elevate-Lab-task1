/* Elevate Lab – interactions */
(function () {
  'use strict';

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Hero slider ---------- */
  var slides = document.querySelectorAll('.slide');
  var dots = document.querySelectorAll('.dot');
  var current = 0, timer;

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) { s.classList.toggle('active', n === current); });
    dots.forEach(function (d, n) { d.classList.toggle('active', n === current); });
  }
  function start() { stop(); timer = setInterval(function () { show(current + 1); }, 5000); }
  function stop() { clearInterval(timer); }

  document.getElementById('next').addEventListener('click', function () { show(current + 1); start(); });
  document.getElementById('prev').addEventListener('click', function () { show(current - 1); start(); });
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); start(); }); });
  var hero = document.querySelector('.hero');
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', start);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { show(current + 1); start(); }
    if (e.key === 'ArrowLeft') { show(current - 1); start(); }
  });
  start();

  /* ---------- Active nav link on scroll ---------- */
  var links = document.querySelectorAll('.nav__link');
  var ids = ['home', 'services', 'about', 'portfolio', 'contact'];
  function setActive() {
    var y = window.scrollY + 120, found = 'home';
    if (window.scrollY > 40) {
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.offsetTop <= y) found = id;
      });
    }
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) found = 'contact';
    links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + found); });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ---------- Video modal ---------- */
  var modal = document.getElementById('modal');
  var video = document.getElementById('modalVideo');
  function openModal(e) {
    if (e) e.preventDefault();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    video.play && video.play().catch(function () {});
  }
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    video.pause();
  }
  document.querySelectorAll('[data-video]').forEach(function (b) { b.addEventListener('click', openModal); });
  document.getElementById('aboutVideo').addEventListener('click', openModal);
  document.getElementById('modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  /* ---------- Count-up stats ---------- */
  var counted = false;
  var statsEl = document.querySelector('.stats');
  new IntersectionObserver(function (entries, obs) {
    if (!entries[0].isIntersecting || counted) return;
    counted = true; obs.disconnect();
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var end = +el.dataset.count, suffix = el.dataset.suffix || '', t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(end * p) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 }).observe(statsEl);

  /* ---------- Newsletter form ---------- */
  var form = document.getElementById('newsletter');
  var msg = document.getElementById('formMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = document.getElementById('email').value.trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    msg.className = 'form-msg ' + (ok ? 'ok' : 'err');
    msg.textContent = ok ? 'Thanks for subscribing!' : 'Please enter a valid email address.';
    if (ok) form.reset();
  });
})();
