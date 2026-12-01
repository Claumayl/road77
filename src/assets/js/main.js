// Road77 - menu, active section highlight, hero animation, scroll reveal, quote form.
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
    var current = null; // at the top of the page (the hero) no entry is lit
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

  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- hero: scrolling drives the trucks ---
  // On computers the stage is pinned while .hero-track scrolls past (see style.css), and
  // the progress p (0..1) runs over that stretch; elsewhere p runs while the stage scrolls
  // out of view. CSS reads --p (truck positions, route drawing), --lane (road markings)
  // and --roll (wheels); the marker on the map is moved along the main route here.
  var stage = document.querySelector('.hero-stage');
  var track = document.querySelector('.hero-track');
  if (stage && track) {
    var route = stage.querySelector('#mr');
    var runner = stage.querySelector('.runner');
    var stops = Array.prototype.slice.call(stage.querySelectorAll('[data-at]'));
    var routeLen = route && route.getTotalLength ? route.getTotalLength() : 0;
    var bigTruck = stage.querySelector('.slot-35 .truck');
    var SPEED = 1.8; // road travelled per pixel scrolled
    var DASH = 128; // length of one lane marking plus its gap, as in style.css
    var wheelPx = 20;
    var onScreen = true;
    var ticking = false;

    var measure = function () {
      // wheels are 32 units in a drawing whose viewBox width is known
      if (bigTruck) wheelPx = Math.max(6, (32 * bigTruck.getBoundingClientRect().width) / bigTruck.viewBox.baseVal.width);
    };

    var frame = function () {
      ticking = false;
      var r = track.getBoundingClientRect();
      var h = stage.offsetHeight;
      var top = header ? header.offsetHeight : 0;
      var range = r.height - h > 10 ? r.height - h : h;
      var p = Math.min(1, Math.max(0, (top - r.top) / range));
      var dist = Math.max(0, window.scrollY) * SPEED;
      stage.style.setProperty('--p', p.toFixed(4));
      stage.style.setProperty('--lane', (-(dist % DASH)).toFixed(1) + 'px');
      stage.style.setProperty('--roll', ((dist / wheelPx) * 57.2958).toFixed(1) + 'deg');
      if (routeLen && runner) {
        var at = route.getPointAtLength(p * routeLen);
        runner.setAttribute('transform', 'translate(' + at.x.toFixed(1) + ' ' + at.y.toFixed(1) + ')');
      }
      stops.forEach(function (s) {
        s.classList.toggle('reached', p > 0.002 && parseFloat(s.getAttribute('data-at')) <= p + 0.002);
      });
    };

    var request = function () {
      if (!ticking && onScreen) {
        ticking = true;
        window.requestAnimationFrame(frame);
      }
    };

    if (!calm) {
      measure();
      frame();
      window.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', function () {
        measure();
        request();
      });
    }

    // nothing runs while the stage is off screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        stage.classList.toggle('is-paused', !onScreen);
        if (onScreen) request();
      }).observe(stage);
    }
  }

  // --- sections fade in as they are scrolled to ---
  // Only what starts below the screen is hidden, so nothing visible ever flickers.
  if (!calm && 'IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          reveal.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    var groups = '.section-head, .caps > li, .cards > li, .depots > li, .sub-title, .regions > li, .steps > li, ' +
      '.route-line > li, .route-foot, .fleet > li, .faq details, ' +
      '.story-side, .story-text, .contact-info, .quote-form, .stats > div';
    Array.prototype.forEach.call(document.querySelectorAll(groups), function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      // items of the same row come in one after another
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      if (el.tagName === 'LI' || el.parentNode.classList.contains('stats')) {
        el.style.setProperty('--rd', (i % 4) * 0.08 + 's');
      }
      el.classList.add('reveal');
      reveal.observe(el);
    });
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
    Array.prototype.forEach.call(form.querySelectorAll('.check input:checked'), function (box) {
      lines.push('[x] ' + box.parentNode.textContent.trim());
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
