(function () {
  'use strict';
  var S = {};
  var $ = function (s) { return document.querySelector(s); };
  var main = $('#work');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var isVid = function (u) { return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u || ''); };
  var web = function (u) { return /^https?:\/\//.test(u || ''); };
  var ICON_OFF = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor"/><path d="m16 9 5 6M21 9l-5 6"/></svg>';
  var ICON_ON = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var canHover = !!(window.matchMedia && window.matchMedia('(hover: hover)').matches);
  var media = function (u) { return !u ? '' : isVid(u) ? '<video class="media" src="' + esc(u) + '" autoplay muted loop playsinline></video>' : '<img class="media" src="' + esc(u) + '" alt="">'; };

  function thumbInner(c, ph) {
    if (c.video) return '<video muted loop playsinline preload="metadata"' + (c.thumb ? ' poster="' + esc(c.thumb) + '"' : '') + ' src="' + esc(c.video) + (c.thumb ? '' : '#t=0.1') + '"></video>';
    if (c.thumb) return '<img class="media" src="' + esc(c.thumb) + '" alt="' + esc(c.title) + '">';
    return '<span class="ph">' + ph + '</span>';
  }
  function card(c, cat, g, j, cls, ph, more) {
    return '<article class="card ' + (cls || '') + '"' + (web(c.link) ? ' data-link="' + esc(c.link) + '"' : '') + '>' +
      '<div class="thumb" style="--g:linear-gradient(' + (120 + j * 40) + 'deg,' + esc(g) + ')">' + thumbInner(c, ph) + '<i class="play"></i></div>' +
      '<div class="meta"><b>' + esc(c.title) + '</b><span>' + esc(cat) + '</span></div>' +
      (web(c.link) ? '<a class="more" href="' + esc(c.link) + '" target="_blank" rel="noopener">' + more + ' ↗</a>' : '') + '</article>';
  }
  function head(eyebrow, title) {
    var w = title.split(' '), last = w.pop();
    return '<div class="eyebrow">' + eyebrow + '</div><h2>' + (w.length ? esc(w.join(' ')) + ' ' : '') + '<em>' + esc(last) + '</em></h2>';
  }

  var COLORS = { short: '#ff6a4d,#e8271f', cine: '#2a8fa3,#14323a', motion: '#f7c6bd,#e8271f', comm: '#3b3a40,#e8271f' };
  function init() {
    var pr = function (k) { return (S[k] || {}).projects || []; };
    S.sections = [
      { title: 'Short-form Content', label: 'Short-form', format: 'reel', colors: COLORS.short, projects: pr('shortForm') },
      { title: 'Cinematic Video Edits', label: 'Cinematic', colors: COLORS.cine, projects: pr('cinematic') },
      { title: 'Before & After', type: 'compare', raw: (S.beforeAfter || {}).raw, edited: (S.beforeAfter || {}).edited },
      { title: 'Motion Graphics', label: 'Motion', colors: COLORS.motion, projects: pr('motion') },
      { title: 'Commercial Edits', label: 'Commercial', colors: COLORS.comm, projects: pr('commercial') }
    ];
    S.skills = (S.skills || []).map(function (k) { return [k.name, k.label]; });
  var html = '';
  var r = S.showreel || {};
  html += '<section class="s rv" id="showreel"><div class="eyebrow">Showreel</div><h2>The <em>reel</em></h2>' +
    card({ title: r.title || 'Showreel', video: r.video, thumb: r.thumb, link: r.link }, 'Showreel', '#e8271f,#ff6a4d 55%,#2a8fa3', 0, 'reel', 'Showreel placeholder', 'Watch full showreel') + '</section>';

  (S.sections || []).forEach(function (s, i) {
    html += '<section class="s rv">' + head('0' + (i + 1), s.title);
    if (s.type === 'compare') {
      html += '<div class="ba"><div class="l raw">' + (s.raw ? media(s.raw) : 'Raw footage') + '</div><div class="l edit">' + (s.edited ? media(s.edited) : 'Edited') + '</div>' +
        '<span class="tag a">Raw</span><span class="tag b">Edited</span><div class="bar"></div>' +
        '<input type="range" min="0" max="100" value="50" aria-label="Compare raw and edited footage"></div>';
    } else {
      var reel = s.format === 'reel';
      html += (reel ? '<div class="rail"><button class="arr l" data-arr="-1" aria-label="Previous" hidden>←</button>' : '') +
        '<div class="grid' + (reel ? ' reels' : '') + '">' +
        (s.projects || []).map(function (c, j) { return card(c, s.label || '', s.colors || '#ff6a4d,#e8271f', j, '', 'Video placeholder', 'Watch full video'); }).join('') + '</div>' +
        (reel ? '<button class="arr r" data-arr="1" aria-label="Next">→</button></div>' : '');
    }
    html += '</section>';
  });
  main.innerHTML = html;

  /* cards: hover/tap preview, or open link when there is no video */
  main.querySelectorAll('.card').forEach(function (c) {
    var v = c.querySelector('video');
    if (!v) {
      if (c.dataset.link) { c.style.cursor = 'pointer'; c.onclick = function (e) { if (!e.target.closest('.more')) window.open(c.dataset.link, '_blank', 'noopener'); }; }
      return;
    }
    /* every video: hover = muted preview; click/tap = plays WITH sound (one video at a time) */
    v.muted = true;
    var s = document.createElement('button');
    s.type = 'button'; s.className = 'snd'; s.innerHTML = ICON_OFF; s.setAttribute('aria-label', 'Turn sound on');
    c.querySelector('.thumb').appendChild(s);
    var sync = function () { s.innerHTML = v.muted ? ICON_OFF : ICON_ON; s.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); };
    c._sync = sync;
    var stopOthers = function () {
      main.querySelectorAll('.card.on').forEach(function (o) {
        if (o === c) return;
        var ov = o.querySelector('video');
        o.classList.remove('on');
        if (ov) { ov.pause(); ov.muted = true; }
        if (o._sync) o._sync();
      });
    };
    if (canHover) {
      c.onmouseenter = function () { if (!c.classList.contains('on')) v.play().catch(function () {}); };
      c.onmouseleave = function () { if (!c.classList.contains('on')) v.pause(); };
    }
    c.onclick = function (e) {
      if (e.target.closest('.more,.snd')) return;
      var on = c.classList.toggle('on');
      if (on) { stopOthers(); v.muted = false; v.play().catch(function () {}); }
      else { v.pause(); v.muted = true; }
      sync();
    };
    s.onclick = function (e) {
      e.stopPropagation();
      if (v.paused || !c.classList.contains('on')) { stopOthers(); c.classList.add('on'); v.muted = false; v.play().catch(function () {}); }
      else { v.muted = !v.muted; }
      sync();
    };
  });

  /* before / after slider */
  main.querySelectorAll('.ba').forEach(function (b) {
    var i = b.querySelector('input'), e = b.querySelector('.edit'), bar = b.querySelector('.bar');
    i.addEventListener('input', function () { e.style.clipPath = 'inset(0 0 0 ' + i.value + '%)'; bar.style.left = i.value + '%'; });
  });

  /* short-form row arrows */
  var rail = main.querySelector('.rail');
  if (rail) {
    var g = rail.querySelector('.grid'), L = rail.querySelector('.arr.l'), R = rail.querySelector('.arr.r');
    var arrs = function () { L.hidden = g.scrollLeft < 8; R.hidden = g.scrollLeft + g.clientWidth >= g.scrollWidth - 8; };
    rail.addEventListener('click', function (e) { var b = e.target.closest('[data-arr]'); if (b) g.scrollBy({ left: +b.dataset.arr * g.clientWidth * 0.8, behavior: 'smooth' }); });
    g.addEventListener('scroll', arrs); window.addEventListener('resize', arrs); window.addEventListener('load', arrs); arrs();
  }

  /* static content */
  var A = S.about || {}, C = S.contact || {};
  if (S.portrait) { var p = $('#photo'); p.src = S.portrait; p.hidden = false; $('.portrait span').hidden = true; }
  $('#lead').textContent = A.lead || ''; $('#bio').textContent = A.bio || '';
  $('#stats').innerHTML = (A.stats || []).map(function (s) { return '<div><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></div>'; }).join('');
  $('#skillList').innerHTML = (S.skills || []).map(function (s) { return '<li>' + esc(s[0]) + '<span>' + esc(s[1]) + '</span></li>'; }).join('');
  function row(id, href, text) { var a = $(id); if (!text) { a.style.display = 'none'; return; } a.href = href; a.querySelector('span').textContent = text; }
  row('#em', 'mailto:' + C.email, C.email);
  row('#ph', 'tel:' + String(C.phone || '').replace(/[^\d+]/g, ''), C.phone);
  row('#ig', C.instagram, (C.instagram || '').replace(/^https?:\/\/(www\.)?/, ''));
  row('#fv', C.fiverr, (C.fiverr || '').replace(/^https?:\/\/(www\.)?/, ''));
  $('#yr').textContent = new Date().getFullYear();

  /* scroll reveal */
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  }

  fetch('content/site.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) { S = d; init(); }).catch(function () {
    main.innerHTML = '<p style="padding:80px 0">Could not load content/site.json. If you opened index.html directly, run a local server instead (see README).</p>';
  });
})();
