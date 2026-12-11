/* LHSM Technologies Limited – site behaviour
   Navigation toggle, footer year and the enquiry form on the contact page.
   No cookies, local storage or third-party requests are used here. */
(function () {
  'use strict';

  /* ---------- Navigation ---------- */
  var toggle = document.getElementById('toggle');
  var links = document.getElementById('links');

  function setNav(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    toggle.textContent = open ? '×' : '☰';
  }

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      setNav(!links.classList.contains('open'));
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Motion effects ----------
     Scroll reveal, magnetic buttons and a cursor spotlight.
     All are skipped when the visitor prefers reduced motion; the last two only run with a mouse. */
  var mq = function (q) { return window.matchMedia && window.matchMedia(q).matches; };
  var reduceMotion = mq('(prefers-reduced-motion: reduce)');
  var hasMouse = mq('(hover: hover) and (pointer: fine)');

  if (!reduceMotion) {
    /* Scroll reveal: content fades up as it enters the screen. */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      var targets = document.querySelectorAll(
        'main section:not(.hero):not(.pagehero) :is(.heading, .copy, .statement, .card, .step, .callout, .featurephoto, .range-img, .details), main .contact .container'
      );
      Array.prototype.forEach.call(targets, function (el) {
        var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.classList.add('reveal');
        el.style.transitionDelay = Math.min(idx, 4) * 70 + 'ms';
        io.observe(el);
      });
    }

    if (hasMouse) {
      /* Cursor spotlight: a soft light that follows the pointer. */
      var spot = document.createElement('div');
      spot.className = 'spotlight';
      spot.setAttribute('aria-hidden', 'true');
      document.body.appendChild(spot);

      /* Magnetic buttons: buttons lean slightly towards a nearby pointer. */
      var buttons = Array.prototype.slice.call(document.querySelectorAll('.btn'));
      buttons.forEach(function (b) { b.classList.add('magnetic'); });
      var PULL = 0.18, REACH = 24, MAX = 5;

      var px = 0, py = 0, queued = false;
      function frame() {
        queued = false;
        spot.style.transform = 'translate3d(' + (px - 300) + 'px,' + (py - 300) + 'px,0)';
        buttons.forEach(function (b) {
          var r = b.getBoundingClientRect();
          var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          var near = px > r.left - REACH && px < r.right + REACH && py > r.top - REACH && py < r.bottom + REACH;
          var dx = near ? Math.max(-MAX, Math.min(MAX, (px - cx) * PULL)) : 0;
          var dy = near ? Math.max(-MAX, Math.min(MAX, (py - cy) * PULL)) : 0;
          b.style.transform = near ? 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)' : '';
        });
      }
      document.addEventListener('pointermove', function (e) {
        px = e.clientX; py = e.clientY;
        spot.classList.add('on');
        if (!queued) { queued = true; requestAnimationFrame(frame); }
      }, { passive: true });
      document.documentElement.addEventListener('pointerleave', function () {
        spot.classList.remove('on');
        buttons.forEach(function (b) { b.style.transform = ''; });
      });
    }
  }

  /* ---------- Back to top button: a front-on PC tower with RGB fans ---------- */
  function fan(cx, cy, r, hub, cls, arrow) {
    var off = (hub + r - 1.5) / 2, ry = (r - 1.5 - hub) / 2, blades = '';
    for (var i = 0; i < 7; i++) {
      blades += '<ellipse cx="' + cx + '" cy="' + (cy - off).toFixed(1) + '" rx="' + (ry * 0.8).toFixed(1) +
        '" ry="' + ry.toFixed(1) + '" transform="rotate(' + (i * 360 / 7).toFixed(1) + ' ' + cx + ' ' + cy + ')"/>';
    }
    /* Rainbow ring: 36 coloured arcs, rotated as a whole so the colours travel round (same timing on every fan). */
    function ring(extra) {
      var rr = r - 0.8, arcs = '';
      for (var k = 0; k < 36; k++) {
        var a1 = (k * 10) * Math.PI / 180, a2 = (k * 10 + 11) * Math.PI / 180;
        arcs += '<path stroke="hsl(' + (k * 10) + ',100%,58%)" d="M' + (cx + rr * Math.sin(a1)).toFixed(2) + ' ' + (cy - rr * Math.cos(a1)).toFixed(2) +
          'A' + rr + ' ' + rr + ' 0 0 1 ' + (cx + rr * Math.sin(a2)).toFixed(2) + ' ' + (cy - rr * Math.cos(a2)).toFixed(2) + '"/>';
      }
      return '<g class="ring ' + extra + cls + '">' + arcs + '</g>';
    }
    var out = ring('glow ') + ring('') +
      '<g class="blades ' + cls + '">' + blades + '</g>' +
      '<circle class="hub" cx="' + cx + '" cy="' + cy + '" r="' + hub + '"/>';
    if (arrow) {
      var L = hub * 0.65, w = L * 0.86;
      out += '<path class="arrow" d="M' + cx + ' ' + (cy + L).toFixed(1) + 'V' + (cy - L).toFixed(1) +
        'M' + (cx - w).toFixed(1) + ' ' + (cy - L + w).toFixed(1) + 'L' + cx + ' ' + (cy - L).toFixed(1) +
        'L' + (cx + w).toFixed(1) + ' ' + (cy - L + w).toFixed(1) + '"/>';
    }
    return out;
  }

  var toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'totop';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<svg viewBox="0 0 44 80" aria-hidden="true" focusable="false">' +
    '<rect class="case" x="2" y="2" width="40" height="76" rx="4"/>' +
    fan(22, 17, 11, 5.5, 'a', true) + fan(22, 41, 11, 3.6, 'b', false) + fan(22, 65, 11, 3.6, 'c', false) + '</svg>';
  toTop.hidden = true;
  document.body.appendChild(toTop);
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Word-by-word light-up (elements marked data-lightup) ----------
     Words light up top to bottom, and left to right along a line, as they scroll up the screen. */
  var words = [];
  if (!reduceMotion) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-lightup]'), function (el) {
      var parts = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      parts.forEach(function (w, i) {
        var sp = document.createElement('span');
        sp.className = 'w';
        sp.textContent = w;
        el.appendChild(sp);
        if (i < parts.length - 1) el.appendChild(document.createTextNode(' '));
        words.push(sp);
      });
    });
  }

  var tick = false;
  function onScroll() {
    tick = false;
    toTop.hidden = window.scrollY < 600;
    var line = window.innerHeight * 0.72, vw = window.innerWidth;
    words.forEach(function (sp) {
      var r = sp.getBoundingClientRect();
      sp.classList.toggle('lit', r.top + (r.left / vw) * 80 < line);
    });
  }
  window.addEventListener('scroll', function () {
    if (!tick) { tick = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Enquiry form ---------- */
  var form = document.getElementById('enquiry-form');
  if (!form) return;

  var EMAIL = 'hello@lhsmtech.com';
  var TYPES = {
    'custom-pc': 'Custom PC build',
    'upgrade': 'PC upgrade',
    'advice': 'Hardware selection and advice',
    'it': 'IT support and solutions',
    'web': 'Website design and development',
    'future': 'Future opportunities (careers)',
    'other': 'Something else'
  };
  var RANGES = ['Essential', 'Performance', 'Professional'];

  var typeEl = form.elements['type'];
  var rangeEl = form.elements['range'];
  var budgetEl = form.elements['budget'];
  var nameEl = form.elements['name'];
  var messageEl = form.elements['message'];
  var rangeField = document.getElementById('field-range');
  var budgetField = document.getElementById('field-budget');
  var status = document.getElementById('form-status');

  function syncFields() {
    var t = typeEl.value;
    rangeField.hidden = t !== 'custom-pc';
    budgetField.hidden = !(t === 'custom-pc' || t === 'upgrade' || t === 'web');
  }

  /* Pre-fill from links such as /contact?enquiry=web or /contact?range=Essential.
     Values are only ever matched against known options, never inserted as HTML. */
  (function prefill() {
    var p = new URLSearchParams(window.location.search);
    var legacy = { 'website project': 'web', 'future opportunities': 'future' };
    var type = p.get('enquiry');
    var topic = (p.get('topic') || '').toLowerCase();
    var range = p.get('range');

    if (range && RANGES.indexOf(range) !== -1) {
      type = 'custom-pc';
      rangeEl.value = range;
    }
    if (!type && legacy[topic]) type = legacy[topic];
    if (type && Object.prototype.hasOwnProperty.call(TYPES, type)) typeEl.value = type;
    syncFields();
  })();

  typeEl.addEventListener('change', syncFields);

  function buildBody() {
    var lines = [];
    lines.push('Enquiry type: ' + (TYPES[typeEl.value] || typeEl.value));
    if (!rangeField.hidden && rangeEl.value) lines.push('PC range: ' + rangeEl.value);
    if (!budgetField.hidden && budgetEl.value.trim()) lines.push('Approximate budget: ' + budgetEl.value.trim());
    lines.push('');
    lines.push(messageEl.value.trim());
    lines.push('');
    lines.push('Kind regards,');
    lines.push(nameEl.value.trim());
    return lines.join('\n');
  }

  function showStatus(subject, body) {
    status.hidden = false;
    status.textContent = '';

    var p1 = document.createElement('p');
    p1.textContent = 'Your email app should now open with this enquiry ready to review and send. Nothing has been sent yet.';
    var p2 = document.createElement('p');
    p2.textContent = 'If nothing opened, copy the text below into an email to ' + EMAIL + '.';

    var preview = document.createElement('textarea');
    preview.readOnly = true;
    preview.setAttribute('aria-label', 'Enquiry text to copy');
    preview.value = 'To: ' + EMAIL + '\nSubject: ' + subject + '\n\n' + body;

    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'btn ghost';
    copy.textContent = 'Copy enquiry';
    copy.addEventListener('click', function () {
      function done(ok) {
        copy.textContent = ok ? 'Copied' : 'Press Ctrl/Cmd+C to copy';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(preview.value).then(function () { done(true); }, function () {
          preview.select();
          done(false);
        });
      } else {
        preview.select();
        done(false);
      }
    });

    status.appendChild(p1);
    status.appendChild(p2);
    status.appendChild(preview);
    status.appendChild(copy);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var subject = 'LHSM enquiry: ' + (TYPES[typeEl.value] || 'General');
    var body = buildBody();
    showStatus(subject, body);
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
