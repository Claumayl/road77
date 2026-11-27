// Road77 - menu, active section highlight, quote form.
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var nav = document.getElementById('nav');
  var toggle = document.querySelector('.nav-toggle');

  // --- mobile menu ---
  function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // --- header border once the page is scrolled ---
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }
  if (header) {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // --- highlight the menu entry of the section in view ---
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
  var targets = links
    .map(function (a) {
      var id = a.getAttribute('href').slice(1);
      var el = id === 'top' ? document.querySelector('.hero') : document.getElementById(id);
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);

  function markActive() {
    var line = window.innerHeight * 0.35;
    var current = targets[0];
    targets.forEach(function (t) {
      if (t.el.getBoundingClientRect().top <= line) current = t;
    });
    // At the very bottom of the page the last section wins, even if it is short.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = targets[targets.length - 1];
    }
    targets.forEach(function (t) {
      t.link.classList.toggle('active', t === current);
    });
  }
  if (targets.length) {
    markActive();
    window.addEventListener('scroll', markActive, { passive: true });
    window.addEventListener('resize', markActive);
  }

  // --- quote form ---
  var form = document.getElementById('quote-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  var buttonHtml = button.innerHTML;

  function show(message, ok) {
    status.textContent = message;
    status.classList.toggle('ok', !!ok);
    status.hidden = false;
  }

  // No working mail script on the server: open the visitor's own e-mail app instead.
  function mailFallback() {
    var lines = [];
    Array.prototype.forEach.call(form.querySelectorAll('.field'), function (field) {
      var input = field.querySelector('input, textarea');
      var label = field.querySelector('label');
      if (!input || !input.value.trim()) return;
      var name = label.firstChild.textContent.trim();
      lines.push(name + ': ' + input.value.trim());
    });
    window.location.href =
      'mailto:' + form.dataset.email +
      '?subject=' + encodeURIComponent(form.dataset.subject) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    show(form.dataset.fallback, false);
  }

  form.addEventListener('submit', function (e) {
    if (!window.fetch || !window.FormData) return; // very old browser: normal form post
    e.preventDefault();
    status.hidden = true;
    button.disabled = true;
    button.textContent = form.dataset.sending;

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { status: res.status, data: data };
        });
      })
      .then(function (r) {
        if (r.data && r.data.ok) {
          form.reset();
          show(form.dataset.success, true);
        } else if (r.status === 422) {
          show(form.dataset.error, false); // the server rejected the input
        } else {
          mailFallback();
        }
      })
      .catch(mailFallback) // no PHP, network error, or a non-JSON answer
      .then(function () {
        button.disabled = false;
        button.innerHTML = buttonHtml;
      });
  });

  // Result of a normal (non-JavaScript) form post, passed back as ?sent=1 or ?sent=0.
  var sent = /[?&]sent=([01])/.exec(window.location.search);
  if (sent) {
    show(sent[1] === '1' ? form.dataset.success : form.dataset.error, sent[1] === '1');
    form.scrollIntoView({ block: 'center' });
  }
})();
