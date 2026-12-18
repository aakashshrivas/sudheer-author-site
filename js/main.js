/* Shelf logic. No libraries: plain CSS 3D and one animation loop.
   Reads window.AUTHOR and window.BOOKS from data.js. */
(function () {
  'use strict';

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var books = window.BOOKS || [];
  /* Books with a buy link sit in the middle of the row, the rest flank them on both sides */
  var feat = books.filter(function (b) { return b.featured; });
  var rest = books.filter(function (b) { return feat.indexOf(b) < 0; });
  var half = Math.ceil(rest.length / 2);
  books = rest.slice(0, half).concat(feat, rest.slice(half));
  var startIdx = feat.length ? books.indexOf(feat[Math.min(1, feat.length - 1)]) : 0;
  var F = Math.max(0, (window.AUTHOR && window.AUTHOR.fillerSpines) | 0);
  var n = books.length;
  if (!n) return;

  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage'), shelf = $('shelf'), detail = $('detail');

  /* ---------- build the row: filler spines, your books, filler spines ---------- */
  var FILL = ['#c9c6d6', '#b9b6cb', '#d6d2c4', '#a9adc4', '#cbbfae', '#bfc9c4'];
  var items = [];
  function filler(k) { items.push({ filler: true, color: FILL[k % FILL.length] }); }
  var k;
  for (k = 0; k < F; k++) filler(k);
  books.forEach(function (b, i) { items.push({ book: b, index: i }); });
  for (k = 0; k < F; k++) filler(k + 3);

  items.forEach(function (it) {
    var el = document.createElement('div');
    el.className = 'book' + (it.filler ? ' filler' : '');
    var color = it.filler ? it.color : it.book.spine;
    el.style.setProperty('--c', color);
    el.style.setProperty('--st', it.filler ? '#0000' : it.book.spineText || '#fff');
    if (!it.filler) el.style.setProperty('--ac', it.book.accent || it.book.spineText || '#fff');
    if (it.filler) {
      el.innerHTML = '<div class="face front"></div><div class="face back"></div><div class="face spine"></div><div class="face pages"></div>';
    } else {
      el.dataset.i = it.index;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', it.book.title);
      el.innerHTML =
        '<div class="face front"><img alt="" draggable="false" src="' + it.book.cover + '"></div>' +
        '<div class="face back"></div>' +
        '<div class="face spine"><span></span></div>' +
        '<div class="face pages"></div>';
      var sp = el.querySelector('.spine span');
      sp.textContent = it.book.spineTitle || it.book.title;
      if (sp.textContent.length > 14) el.querySelector('.spine').classList.add('long');
    }
    stage.appendChild(el);
    it.el = el;
  });

  /* ---------- timeline ---------- */
  var tl = $('timeline'), dot = document.createElement('span');
  dot.className = 'dot';
  books.forEach(function (b, i) {
    var li = document.createElement('li'), btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = b.year || String(i + 1).padStart(2, '0');
    btn.setAttribute('aria-label', b.title);
    btn.addEventListener('click', function () { go(i); });
    li.appendChild(btn);
    tl.appendChild(li);
  });
  tl.appendChild(dot);

  /* ---------- state ---------- */
  var cur = books.findIndex(function (b) { return ('#' + b.id) === location.hash; });
  if (cur < 0) cur = 0;
  if (!location.hash) cur = startIdx;
  var pos = F + cur, target = pos;
  var intro = reduce ? 1 : 0;
  var running = false;
  var W = 240, H = 360, T = 50;

  function layout() {
    var vh = stage.clientHeight || innerHeight * .6, vw = innerWidth;
    H = Math.max(180, Math.min(vh * .72, 430));
    W = H * .66;
    if (W > vw * .5) { W = vw * .5; H = W / .66; }
    T = Math.max(26, H * .14);
    GAP = Math.max(10, T * .45);
    /* keep the row clear of the big SUDHEER / CHERUKU side text */
    var half = vw / 2 - (vw > 700 ? Math.min(180, vw * .13) : 8);
    VIS = Math.max(2, Math.floor((half - (W / 2 + T / 2 + 30)) / (T + GAP)) + 1);
    stage.style.setProperty('--W', W + 'px');
    stage.style.setProperty('--H', H + 'px');
    stage.style.setProperty('--T', T + 'px');
    kick();
  }

  var GAP = 14, VIS = 6;
  var smooth = function (t) { return t * t * (3 - 2 * t); };

  function draw() {
    for (var i = 0; i < items.length; i++) {
      var d = i - pos, a = Math.abs(d), s = d < 0 ? -1 : 1, c = Math.min(a, 1);
      var x = s * (smooth(c) * (W / 2 + T / 2 + 30) + Math.max(a - 1, 0) * (T + GAP) + (a > 1 ? 0 : 0)) * intro;
      var z = (1 - c) * 70 - c * 40 - Math.max(a - 1, 0) * 70 - (1 - intro) * 500;
      var r = 80 * smooth(c) + (1 - intro) * 40;
      var el = items[i].el;
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + z.toFixed(1) + 'px) rotateY(' + r.toFixed(2) + 'deg)';
      var o = Math.max(0, Math.min(1, 1 - (a - VIS) / 1.2)) * Math.min(1, intro * 1.4);
      el.style.opacity = o >= 1 ? '' : o.toFixed(2);
      el.style.zIndex = String(100 - Math.round(a * 4));
    }
    var span = Math.max(1, n - 1), f = (pos - F) / span;
    var cells = tl.querySelectorAll('li');
    if (cells.length) {
      var first = cells[0], last = cells[cells.length - 1];
      var a0 = first.offsetLeft + first.offsetWidth / 2, a1 = last.offsetLeft + last.offsetWidth / 2;
      var fx = Math.max(0, Math.min(1, f));
      dot.style.left = (a0 + (a1 - a0) * (n > 1 ? fx : 0)) + 'px';
    }
  }

  var last = 0;
  function frame(ts) {
    var dt = Math.min(48, last ? ts - last : 16); last = ts;
    var k1 = reduce ? 1 : 1 - Math.exp(-dt / (150 / (1 + Math.abs(target - pos) * .9)));
    pos += (target - pos) * k1;
    if (Math.abs(target - pos) < .0006) pos = target;
    intro += (1 - intro) * (reduce ? 1 : .05);
    if (1 - intro < .002) intro = 1;
    draw();
    if (pos !== target || intro !== 1) requestAnimationFrame(frame);
    else { running = false; last = 0; }
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }

  /* ---------- caption ---------- */
  var cap = $('cap'), capTitle = $('cap-title'), capMeta = $('cap-meta');
  function setCaption(first) {
    var b = books[cur];
    function apply() {
      capTitle.textContent = b.title;
      capMeta.textContent = [b.genre, b.year].filter(Boolean).join('  /  ');
      cap.classList.remove('swap');
    }
    if (first || reduce) apply();
    else { cap.classList.add('swap'); setTimeout(apply, 220); }
    $('count').textContent = (cur + 1) + ' / ' + n;
    $('prev').disabled = cur === 0;
    $('next').disabled = cur === n - 1;
    tl.querySelectorAll('button').forEach(function (btn, i) {
      if (i === cur) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
    });
  }

  function go(i) {
    i = Math.max(0, Math.min(n - 1, i));
    if (i === cur) return;
    cur = i; target = F + cur;
    setCaption(false); kick();
  }

  $('prev').addEventListener('click', function () { go(cur - 1); });
  $('next').addEventListener('click', function () { go(cur + 1); });

  /* ---------- wheel, keys, drag ---------- */
  /* Scrolling moves the row continuously (trackpad and mouse wheel alike),
     then eases to the nearest book once the wheel goes quiet. */
  var snapTimer = 0, minT = F, maxT = F + n - 1;
  function syncCur() {
    var i = Math.max(0, Math.min(n - 1, Math.round(target) - F));
    if (i !== cur) { cur = i; setCaption(false); }
  }
  function nudge(dv) {
    target = Math.max(minT - .35, Math.min(maxT + .35, target + dv));
    syncCur(); kick();
    clearTimeout(snapTimer);
    snapTimer = setTimeout(function () { target = Math.max(minT, Math.min(maxT, Math.round(target))); kick(); }, 170);
  }
  shelf.addEventListener('wheel', function (e) {
    if (detail.classList.contains('open')) return;
    var v = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (e.deltaMode === 1) v *= 32; else if (e.deltaMode === 2) v *= 400;
    e.preventDefault();
    var av = Math.min(Math.abs(v), 400);
    nudge((v < 0 ? -1 : 1) * av / 420 * (1 + av / 55));
  }, { passive: false });

  addEventListener('keydown', function (e) {
    var open = detail.classList.contains('open');
    if (e.key === 'Escape' && open) { hideDetail(); return; }
    if (e.key === 'ArrowRight') { open ? stepDetail(1) : go(cur + 1); }
    if (e.key === 'ArrowLeft') { open ? stepDetail(-1) : go(cur - 1); }
    if (!open && (e.key === 'Enter') && document.activeElement === document.body) showDetail(cur);
  });

  var sx = 0, down = false, moved = false, t0 = 0, lx = 0, lt = 0, vel = 0;
  stage.addEventListener('pointerdown', function (e) {
    down = true; moved = false; sx = lx = e.clientX; t0 = target; lt = performance.now(); vel = 0;
  });
  addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - sx, now = performance.now();
    if (Math.abs(dx) > 8) { moved = true; stage.classList.add('drag'); }
    if (moved) {
      var unit = Math.max(70, W * .55);
      target = Math.max(minT - .35, Math.min(maxT + .35, t0 - dx / unit));
      vel = (e.clientX - lx) / Math.max(1, now - lt);
      lx = e.clientX; lt = now;
      syncCur(); kick();
    }
  });
  function endDrag() {
    if (!down) return;
    down = false; stage.classList.remove('drag');
    if (moved) {
      target = Math.max(minT, Math.min(maxT, Math.round(target - vel * 1.2)));
      syncCur(); kick();
    }
  }
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);

  stage.addEventListener('click', function (e) {
    if (moved) return;
    var el = e.target.closest('.book');
    if (!el || el.classList.contains('filler')) return;
    var i = +el.dataset.i;
    if (i === cur) showDetail(i); else go(i);
  });

  /* ---------- detail panel ---------- */
  var dImg = $('d-img'), lastFocus = null;
  var A = window.AUTHOR || {}, aboutMode = false;
  var ICONS = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/>',
    facebook: '<path fill="currentColor" d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3C16.7 2.3 15.7 2.2 14.6 2.2 12.2 2.2 10.6 3.7 10.6 6.400v2.100H8v3.500h2.600V22H14v-10h2.700l.4-3.500z"/>',
    linkedin: '<path fill="currentColor" d="M4.5 8.700h3.600V20H4.500zM6.3 3.300a2.1 2.1 0 110 4.2 2.1 2.1 0 010-4.200zM10.2 8.700h3.400v1.600c.5-.9 1.700-1.9 3.500-1.9 3.7 0 4.4 2.4 4.4 5.600V20h-3.600v-5.300c0-1.3 0-2.900-1.800-2.900s-2 1.400-2 2.800V20h-3.600z"/>',
    substack: '<path fill="currentColor" d="M4 4h16v2.500H4zM4 8.500h16V11H4zM4 13h16v9l-8-4.500L4 22z"/>',
    behance: '<path fill="currentColor" d="M3 6h5.400c2.3 0 3.6 1.1 3.6 2.9 0 1.200-.6 2-1.6 2.4 1.300.4 2.1 1.4 2.1 2.9 0 2.200-1.6 3.300-4 3.300H3zm2.4 4.500h2.600c.9 0 1.400-.4 1.400-1.100s-.5-1.100-1.400-1.100H5.400zm0 4.900h2.900c1 0 1.600-.5 1.600-1.300s-.6-1.300-1.600-1.300H5.400zM14.5 6.500h5.500v1.400h-5.500zM17.2 10.200c2.6 0 4 1.7 4 4.200v.6h-5.700c.1 1.100.8 1.7 1.9 1.700.8 0 1.400-.3 1.700-.9h2c-.5 1.700-1.9 2.700-3.7 2.700-2.4 0-4.100-1.600-4.100-4.100s1.700-4.2 3.900-4.200zm-1.7 3.100h3.500c-.1-1-.7-1.500-1.700-1.500s-1.700.5-1.8 1.500z"/>'
  };
  function socialLinks(box) {
    (A.social || []).forEach(function (s) {
      var a = document.createElement('a'); a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', s.label); a.title = s.label;
      var p = ICONS[s.label.toLowerCase()];
      if (p) a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; else a.textContent = s.label;
      box.appendChild(a);
    });
  }
  socialLinks($('social'));
  function fillAbout() {
    aboutMode = true;
    detail.classList.remove('contact'); detail.classList.add('about');
    $('d-meta').textContent = A.role || 'About the author';
    $('d-title').textContent = A.name || '';
    $('d-blurb').textContent = '';
    $('d-quote').textContent = '';
    var ab = $('d-about'); ab.textContent = '';
    (A.about || [A.bio || '']).forEach(function (t) { var p = document.createElement('p'); p.textContent = t; ab.appendChild(p); });
    if (A.signature) { var sg = document.createElement('p'); sg.className = 'sig'; sg.textContent = '\u2014 ' + A.signature; ab.appendChild(sg); }
    var so = document.createElement('p'); so.className = 'social'; socialLinks(so); ab.appendChild(so);
    $('d-buy').textContent = '';
    detail.scrollTop = 0;
    dImg.src = A.photo || ''; dImg.alt = 'Portrait of ' + (A.name || 'the author');
    $('d-prev').style.visibility = 'hidden'; $('d-next').style.visibility = 'hidden';
  }
  var SUBJECTS = ['Book Enquiry', 'Author Collaboration', 'Publishing Opportunities', 'Ads in Our Future Books', 'Interview / Media', 'Speaking Engagements', 'General Enquiry'];
  var ROLES = ['Reader', 'Author', 'Publisher', 'Media / Journalist', 'Organisation', 'Other'];
  function fld(label, req, input) {
    var l = document.createElement('label'); l.className = 'f';
    var s = document.createElement('span'); s.textContent = label + (req ? ' *' : ''); l.appendChild(s); l.appendChild(input); return l;
  }
  function inp(name, type, req, ph) {
    var i = document.createElement('input'); i.name = name; i.type = type; i.required = !!req; if (ph) i.placeholder = ph; i.autocomplete = name === 'name' ? 'name' : name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'off'; return i;
  }
  function sel(name, opts, req) {
    var s = document.createElement('select'); s.name = name; s.required = !!req;
    var o0 = document.createElement('option'); o0.value = ''; o0.textContent = 'Select'; o0.disabled = true; o0.selected = true; s.appendChild(o0);
    opts.forEach(function (o) { var e = document.createElement('option'); e.value = o; e.textContent = o; s.appendChild(e); });
    return s;
  }
  function fillContact() {
    aboutMode = true;
    detail.classList.add('about', 'contact');
    $('d-meta').textContent = 'Get in touch';
    $('d-title').textContent = 'Contact';
    $('d-blurb').textContent = ''; $('d-quote').textContent = ''; $('d-buy').textContent = '';
    $('d-prev').style.visibility = 'hidden'; $('d-next').style.visibility = 'hidden';
    var ab = $('d-about'); ab.textContent = '';
    var f = document.createElement('form'); f.className = 'cform'; f.noValidate = false;
    f.appendChild(fld('Full Name', true, inp('name', 'text', true)));
    f.appendChild(fld('Email Address', false, inp('email', 'email', false)));
    f.appendChild(fld('Phone / WhatsApp Number', true, inp('phone', 'tel', true)));
    f.appendChild(fld('I am a', true, sel('role', ROLES, true)));
    f.appendChild(fld('Subject', true, sel('subject', SUBJECTS, true)));
    var ta = document.createElement('textarea'); ta.name = 'message'; ta.required = true; ta.rows = 5;
    f.appendChild(fld('Your Message', true, ta));
    var hp = document.createElement('input'); hp.type = 'text'; hp.name = '_honey'; hp.className = 'hp'; hp.tabIndex = -1; hp.setAttribute('autocomplete', 'off'); f.appendChild(hp);
    var btn = document.createElement('button'); btn.type = 'submit'; btn.className = 'submit'; btn.textContent = 'Submit Message'; f.appendChild(btn);
    var st = document.createElement('p'); st.className = 'fstatus'; st.setAttribute('role', 'status'); f.appendChild(st);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(f); if (d.get('_honey')) return;
      var email = A.contactEmail || 'authorsudheer@gmail.com';
      var payload = { name: d.get('name'), email: d.get('email') || '(not given)', phone: d.get('phone'), role: d.get('role'), subject: d.get('subject'), message: d.get('message'),
        _subject: 'Website enquiry: ' + d.get('subject') + ' (' + d.get('name') + ')', _template: 'table', _captcha: 'false' };
      if (d.get('email')) payload._replyto = d.get('email');
      btn.disabled = true; btn.textContent = 'Sending...'; st.className = 'fstatus'; st.textContent = '';
      fetch('https://formsubmit.co/ajax/' + encodeURIComponent(email), { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) === 'false') throw new Error(j.message || 'failed'); }); })
        .then(function () { f.reset(); btn.textContent = 'Submit Message'; btn.disabled = false; st.className = 'fstatus ok'; st.textContent = 'Thank you! Your message has been sent. I will get back to you soon.'; })
        .catch(function () {
          btn.textContent = 'Submit Message'; btn.disabled = false; st.className = 'fstatus err';
          st.textContent = 'Could not send right now. ';
          var a = document.createElement('a');
          a.href = 'mailto:' + email + '?subject=' + encodeURIComponent(payload._subject) + '&body=' + encodeURIComponent('Name: ' + payload.name + '\nPhone: ' + payload.phone + '\nEmail: ' + payload.email + '\nI am a: ' + payload.role + '\n\n' + payload.message);
          a.textContent = 'Send by email instead'; st.appendChild(a);
        });
    });
    ab.appendChild(f);
    detail.scrollTop = 0;
  }
  function showContact() {
    if (detail.classList.contains('open')) return;
    lastFocus = document.activeElement;
    fillContact();
    detail.removeAttribute('inert'); detail.classList.add('open');
    try { location.hash = 'contact'; } catch (e) {}
    setTimeout(function () { $('back').focus({ preventScroll: true }); }, 60);
  }
  function fillDetail(i) {
    aboutMode = false; detail.classList.remove('about', 'contact'); $('d-about').textContent = '';
    var b = books[i];
    $('d-meta').textContent = [b.genre, b.year, 'by ' + (window.AUTHOR && window.AUTHOR.name || '')].filter(Boolean).join('  /  ');
    $('d-title').textContent = b.title;
    $('d-blurb').textContent = b.blurb || '';
    $('d-quote').textContent = b.quote || '';
    dImg.src = b.cover; dImg.alt = 'Cover of ' + b.title;
    var buy = $('d-buy'); buy.textContent = '';
    var wa = A.whatsapp;
    (b.links || []).concat(wa ? [{ label: 'Buy on WhatsApp', url: 'https://wa.me/' + wa.number + '?text=' + encodeURIComponent(wa.message.replace('{title}', b.title)), wa: true }] : []).forEach(function (l) {
      if (!l.url || l.url === '#') {
        var sp = document.createElement('span'); sp.className = 'soon'; sp.textContent = l.label; buy.appendChild(sp); return;
      }
      var a = document.createElement('a');
      a.textContent = l.label; a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
      if (l.wa) a.className = 'wa';
      buy.appendChild(a);
    });
    $('d-prev').style.visibility = i > 0 ? 'visible' : 'hidden';
    $('d-next').style.visibility = i < n - 1 ? 'visible' : 'hidden';
  }
  function showAbout() {
    if (detail.classList.contains('open')) return;
    lastFocus = document.activeElement;
    fillAbout();
    detail.removeAttribute('inert'); detail.classList.add('open');
    try { location.hash = 'about'; } catch (e) {}
    setTimeout(function () { $('back').focus({ preventScroll: true }); }, 60);
  }
  function showDetail(i) {
    if (detail.classList.contains('open')) return;
    lastFocus = document.activeElement;
    cur = i; target = F + cur; setCaption(true);
    fillDetail(i);
    detail.removeAttribute('inert');
    detail.classList.add('open');
    try { location.hash = books[i].id; } catch (e) {}
    setTimeout(function () { $('back').focus({ preventScroll: true }); }, 60);
  }
  function hideDetail() {
    if (!detail.classList.contains('open')) return;
    detail.classList.remove('open');
    detail.setAttribute('inert', '');
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { try { location.hash = ''; } catch (e2) {} }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    kick();
  }
  function stepDetail(dir) {
    if (aboutMode) return;
    var i = cur + dir;
    if (i < 0 || i >= n) return;
    cur = i; target = F + cur; setCaption(true);
    fillDetail(i); kick();
    try { location.hash = books[i].id; } catch (e) {}
  }
  $('back').addEventListener('click', hideDetail);
  $('d-logo').addEventListener('click', function (e) { e.preventDefault(); hideDetail(); });
  $('about-link').addEventListener('click', showAbout);
  $('contact-link').addEventListener('click', showContact);
  $('d-prev').addEventListener('click', function () { stepDetail(-1); });
  $('d-next').addEventListener('click', function () { stepDetail(1); });
  $('brand').addEventListener('click', function (e) { e.preventDefault(); hideDetail(); });

  addEventListener('hashchange', function () {
    var i = books.findIndex(function (b) { return ('#' + b.id) === location.hash; });
    if (location.hash === '#contact') showContact();
    else if (location.hash === '#about') showAbout();
    else if (i >= 0) showDetail(i); else hideDetail();
  });

  /* ---------- cursor ring ---------- */
  var cursor = $('cursor');
  if (matchMedia('(hover:hover)').matches && !reduce) {
    var cx = 0, cy = 0, tx = 0, ty = 0, on = false;
    addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; cx = tx; cy = ty; cursor.classList.add('on'); }
      var over = e.target.closest && e.target.closest('.book:not(.filler), button, a');
      cursor.classList.toggle('big', !!over);
    });
    document.addEventListener('pointerleave', function () { cursor.classList.remove('on'); on = false; });
    (function loop() {
      cx += (tx - cx) * .2; cy += (ty - cy) * .2;
      cursor.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- start ---------- */
  addEventListener('resize', layout);
  layout();
  setCaption(true);
  if (location.hash === '#contact') showContact();
  else if (location.hash === '#about') showAbout();
  else if (location.hash && books.some(function (b) { return '#' + b.id === location.hash; })) showDetail(cur);
  kick();
})();
