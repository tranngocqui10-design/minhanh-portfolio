/* ============================================================
   Portfolio — logic hiển thị. Nội dung nằm trong js/data.js.
   Không dùng thư viện ngoài, chạy trực tiếp khi mở index.html.
   ============================================================ */
(function () {
  'use strict';

  var D = window.PORTFOLIO;
  if (!D) { document.body.insertAdjacentHTML('afterbegin', '<p style="padding:20px">Không tải được js/data.js</p>'); return; }

  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Tiện ích ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // Tạo phần tử DOM an toàn (không dùng innerHTML với dữ liệu)
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c === null || c === undefined || c === false) continue;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return el;
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      if (val === null) localStorage.removeItem(key); else localStorage.setItem(key, val);
    } catch (e) { /* bộ nhớ bị chặn — bỏ qua */ }
    return null;
  }
  function initials(name) {
    var p = name.trim().split(/\s+/);
    return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
  }
  function chips(list, cls) {
    return h.apply(null, ['ul', { class: 'chips ' + (cls || '') }].concat(list.map(function (t) { return h('li', { class: 'chip', text: t }); })));
  }

  /* ---------- Hero & thông tin chung ---------- */
  var P = D.profile;
  document.title = P.name + ' — ' + P.title;
  $('#brand-name').textContent = P.name;
  $('#hero-badge').textContent = P.badge;
  $('#hero-title').textContent = P.name;
  $('#hero-role').textContent = P.title;
  $('#hero-tagline').textContent = P.tagline;
  $('#hero-meta').textContent = P.location + ' · hơn 9 năm kinh nghiệm';
  var heroImg = $('#hero-img');
  heroImg.src = P.photo;
  heroImg.alt = 'Chân dung ' + P.name;
  $('#cv-link').setAttribute('href', P.cv);
  $('#footer-note').textContent = D.disclaimer;

  /* ---------- Số liệu nổi bật ---------- */
  var statsGrid = $('#stats-grid');
  D.stats.forEach(function (s) {
    var num = h('span', { class: 'stat-num' });
    if (s.text) { num.textContent = s.text; }
    else {
      num.textContent = s.value + (s.suffix || '');
      num.setAttribute('data-count', s.value);
      num.setAttribute('data-suffix', s.suffix || '');
    }
    statsGrid.appendChild(h('li', { class: 'stat reveal' }, num, h('span', { class: 'stat-label', text: s.label })));
  });

  function runCounter(el) {
    var target = +el.getAttribute('data-count');
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion || !target) return;
    var dur = 1100, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step); else el.textContent = target + suffix;
    }
    el.textContent = '0' + suffix;
    requestAnimationFrame(step);
  }

  /* ---------- Giới thiệu ---------- */
  var aboutText = $('#about-text');
  P.summary.forEach(function (t) { aboutText.appendChild(h('p', { text: t })); });
  aboutText.appendChild(h('p', { class: 'approach', text: D.approach }));
  var pr = $('#principles');
  D.principles.forEach(function (p) {
    pr.appendChild(h('div', { class: 'principle reveal' }, h('h3', { text: p.title }), h('p', { text: p.text })));
  });

  /* ---------- Dự án: lọc + thẻ ---------- */
  var grid = $('#project-grid');
  var filtersEl = $('#filters');
  var emptyNote = $('#projects-empty');
  var activeFilter = 'all';

  function renderFilters() {
    clear(filtersEl);
    var items = [['all', 'Tất cả']].concat(Object.keys(D.tags).map(function (k) { return [k, D.tags[k]]; }));
    items.forEach(function (it) {
      filtersEl.appendChild(h('button', {
        type: 'button', class: 'filter', 'data-filter': it[0],
        'aria-pressed': String(activeFilter === it[0]), text: it[1],
        onclick: function () { activeFilter = it[0]; applyFilter(); }
      }));
    });
  }
  function applyFilter() {
    $$('.filter', filtersEl).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === activeFilter)); });
    var shown = 0;
    $$('.project-card', grid).forEach(function (c) {
      var tags = c.getAttribute('data-tags').split(' ');
      var ok = activeFilter === 'all' || tags.indexOf(activeFilter) !== -1;
      c.hidden = !ok;
      if (ok) shown++;
    });
    emptyNote.hidden = shown > 0;
  }

  D.projects.forEach(function (p, idx) {
    var card = h('button', {
      type: 'button', class: 'project-card reveal', 'data-tags': p.tags.join(' '),
      'aria-label': 'Xem chi tiết dự án ' + p.title,
      onclick: function () { openProject(idx); }
    },
      h('div', { class: 'pc-img' }, h('img', { src: p.image, alt: p.imageAlt, loading: 'lazy', width: 1200, height: 900 })),
      h('div', { class: 'pc-body' },
        h('div', { class: 'pc-meta', text: p.period + ' · ' + p.role }),
        h('h3', { class: 'pc-title', text: p.title }),
        h('p', { class: 'pc-highlight', text: p.highlight }),
        h('div', { class: 'pc-foot' },
          chips(p.tags.map(function (t) { return D.tags[t]; }), 'chips-tight'),
          h('span', { class: 'pc-more', text: 'Xem chi tiết →' })
        )
      )
    );
    grid.appendChild(card);
  });
  renderFilters();

  /* ---------- Chi tiết dự án (dialog) ---------- */
  var dlg = $('#project-dialog');
  var pdBody = $('#pd-body');
  var current = -1;
  var lastFocus = null;

  function section(title, node) { return h('div', { class: 'pd-sec' }, h('h3', { text: title }), node); }
  function list(arr) { return h.apply(null, ['ul', null].concat(arr.map(function (t) { return h('li', { text: t }); }))); }

  function renderProject(idx) {
    var p = D.projects[idx];
    current = idx;
    clear(pdBody);
    pdBody.appendChild(h('h2', { class: 'pd-title', id: 'pd-title', text: p.title }));
    pdBody.appendChild(h('div', { class: 'pd-meta' },
      h('span', null, h('strong', { text: 'Vai trò: ' }), p.role),
      h('span', null, h('strong', { text: 'Thời gian: ' }), p.period),
      h('span', null, h('strong', { text: 'Công ty: ' }), p.company)
    ));
    pdBody.appendChild(chips(p.tags.map(function (t) { return D.tags[t]; })));

    // Kết quả nổi bật (số lớn) lên đầu để người xem thấy ngay
    var res = h('div', { class: 'pd-results' });
    p.results.forEach(function (r) {
      res.appendChild(h('div', { class: 'pd-result' },
        h('b', null, r.value, r.unit ? h('small', { text: r.unit }) : null),
        h('span', { text: r.text })));
    });
    pdBody.appendChild(res);

    pdBody.appendChild(h('img', { class: 'pd-hero-img', src: p.image, alt: p.imageAlt }));
    pdBody.appendChild(h('p', { class: 'pd-cap', text: 'Hình minh họa' }));

    pdBody.appendChild(section('Bối cảnh', h('p', { text: p.context })));
    var cols = h('div', { class: 'pd-cols' },
      section(p.problemsTitle || 'Vấn đề', list(p.problems)),
      section('Vai trò của Minh Anh', list(p.myRole))
    );
    pdBody.appendChild(cols);
    if (p.goal) pdBody.appendChild(section('Mục tiêu', h('p', { text: p.goal })));
    pdBody.appendChild(section('Giải pháp', h('p', { text: p.solution })));
    if (p.resultNotes && p.resultNotes.length) pdBody.appendChild(section('Kết quả', list(p.resultNotes)));
    pdBody.appendChild(section('Kỹ năng & công cụ', chips(p.skills)));

    $('#pd-count').textContent = 'Dự án ' + (idx + 1) + ' / ' + D.projects.length;
    $('#pd-prev').disabled = idx === 0;
    $('#pd-next').disabled = idx === D.projects.length - 1;
    pdBody.scrollTop = 0;
  }

  function openProject(idx, fromHash) {
    renderProject(idx);
    if (!dlg.open) {
      lastFocus = document.activeElement;
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
    }
    if (!fromHash && window.history && history.replaceState) history.replaceState(null, '', '#project-' + D.projects[idx].id);
  }
  function closeProject() {
    if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  }
  dlg.addEventListener('close', function () {
    document.body.style.overflow = '';
    if (window.history && history.replaceState && /^#project-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#projects');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
  // bấm ra ngoài khung để đóng
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeProject(); });
  $('#pd-close').addEventListener('click', closeProject);
  $('#pd-prev').addEventListener('click', function () { if (current > 0) openProject(current - 1); });
  $('#pd-next').addEventListener('click', function () { if (current < D.projects.length - 1) openProject(current + 1); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' && current > 0 && !/INPUT|TEXTAREA/.test(e.target.tagName)) openProject(current - 1);
    if (e.key === 'ArrowRight' && current < D.projects.length - 1 && !/INPUT|TEXTAREA/.test(e.target.tagName)) openProject(current + 1);
  });

  function openFromHash() {
    var m = /^#project-(.+)$/.exec(location.hash);
    if (!m) return;
    for (var i = 0; i < D.projects.length; i++) if (D.projects[i].id === m[1]) { openProject(i, true); return; }
  }

  /* ---------- Kinh nghiệm ---------- */
  var tl = $('#timeline');
  D.experience.forEach(function (e) {
    var li = h('li', { class: 'tl-item card reveal' },
      h('div', { class: 'tl-head' }, h('h3', { text: e.role }), h('span', { class: 'tl-period', text: e.period })),
      h('div', { class: 'tl-company', text: e.company + ' — ' + e.note }),
      h('p', { text: e.summary }),
      list(e.highlights)
    );
    li.querySelector('ul').className = 'tl-list';
    if (e.responsibilities) li.appendChild(h('p', { class: 'tl-resp', text: e.responsibilities }));
    tl.appendChild(li);
  });

  /* ---------- Kỹ năng, học vấn, chứng chỉ ---------- */
  var sg = $('#skills-grid');
  D.skills.forEach(function (s) {
    sg.appendChild(h('div', { class: 'card skill-card reveal' }, h('h3', { text: s.group }), chips(s.items, 'chips-soft chips-tight')));
  });
  var E = D.education;
  $('#edu-card').appendChild(h('div', { class: 'edu-card' },
    h('h3', { text: 'Học vấn' }),
    h('p', null, h('strong', { text: E.degree }), h('br'), E.school + ' · ' + E.period, h('br'), h('span', { class: 'muted', text: E.note })),
    h('p', { class: 'muted', text: E.major + '. ' + E.courses })
  ));
  var cl = h('ul', { class: 'cert-list' });
  D.certifications.forEach(function (c) {
    cl.appendChild(h('li', null, h('span', { text: c.name }), h('span', { class: 'cert-year', text: c.year })));
  });
  $('#cert-card').appendChild(h('h3', { class: 'cert-list-title', text: 'Chứng chỉ' }));
  $('#cert-card').appendChild(cl);

  /* ---------- Testimonials ---------- */
  var tg = $('#testi-grid');
  D.testimonials.forEach(function (t) {
    tg.appendChild(h('figure', { class: 'card testi reveal' },
      h('blockquote', { text: t.quote }),
      h('figcaption', null,
        h('span', { class: 'avatar', 'aria-hidden': 'true', text: initials(t.name) }),
        h('span', null, h('span', { class: 'testi-name', text: t.name }), h('span', { class: 'testi-role', text: t.role + ', ' + t.company }))
      )
    ));
  });

  /* ---------- Quan tâm & cơ hội ---------- */
  $('#opp-chips').replaceWith(Object.assign(chips(D.opportunities), { id: 'opp-chips' }));
  $('#topic-chips').replaceWith(Object.assign(chips(D.topics, 'chips-soft'), { id: 'topic-chips' }));
  $('#opp-text').textContent = D.opportunityText;
  $('#outside-text').textContent = D.outsideWork;

  /* ---------- Liên hệ ---------- */
  $('#contact-lead').textContent = D.opportunityText;
  var cList = $('#contact-list');

  function copyText(text, btn) {
    function done(ok) {
      var old = btn.textContent;
      btn.textContent = ok ? 'Đã copy ✓' : 'Chọn & copy thủ công';
      setTimeout(function () { btn.textContent = old; }, 1800);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else { done(fallbackCopy(text)); }
  }
  function fallbackCopy(text) {
    var ta = h('textarea', { 'aria-hidden': 'true', style: 'position:fixed;left:-999px;top:0' });
    ta.value = text; document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  var copyBtn = h('button', { type: 'button', class: 'copy-btn', 'aria-label': 'Copy địa chỉ email', text: 'Copy', onclick: function () { copyText(P.email, copyBtn); } });
  cList.appendChild(h('li', null, h('span', { class: 'ci-label', text: 'Email' }), h('a', { class: 'ci-value', href: 'mailto:' + P.email, text: P.email }), copyBtn));
  cList.appendChild(h('li', null, h('span', { class: 'ci-label', text: 'LinkedIn' }), h('a', { class: 'ci-value', href: P.linkedin, target: '_blank', rel: 'noopener noreferrer', text: P.linkedinLabel })));
  if (P.showPhone) cList.appendChild(h('li', null, h('span', { class: 'ci-label', text: 'Điện thoại' }), h('a', { class: 'ci-value', href: 'tel:' + P.phone.replace(/\s/g, ''), text: P.phone })));
  cList.appendChild(h('li', null, h('span', { class: 'ci-label', text: 'Địa điểm' }), h('span', { class: 'ci-value', text: P.location })));
  cList.appendChild(h('li', null, h('span', { class: 'ci-label', text: 'CV' }), h('a', { class: 'ci-value', href: P.cv, download: true, text: 'Tải CV (PDF)' })));

  // Form: lưu nháp + mở email
  var form = $('#contact-form');
  var errEl = $('#cf-error');
  var DRAFT = 'pf-draft';
  var fields = { name: $('#cf-name'), email: $('#cf-email'), message: $('#cf-message') };

  try {
    var saved = JSON.parse(store(DRAFT) || '{}');
    Object.keys(fields).forEach(function (k) { if (saved[k]) fields[k].value = saved[k]; });
  } catch (e) {}
  function saveDraft() {
    var o = {}; Object.keys(fields).forEach(function (k) { o[k] = fields[k].value; });
    store(DRAFT, JSON.stringify(o));
  }
  Object.keys(fields).forEach(function (k) {
    fields[k].addEventListener('input', function () { fields[k].classList.remove('invalid'); errEl.hidden = true; saveDraft(); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    if (!fields.name.value.trim()) bad.push('họ tên');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) bad.push('email hợp lệ');
    if (!fields.message.value.trim()) bad.push('nội dung');
    Object.keys(fields).forEach(function (k) { fields[k].classList.remove('invalid'); });
    if (bad.length) {
      if (!fields.name.value.trim()) fields.name.classList.add('invalid');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) fields.email.classList.add('invalid');
      if (!fields.message.value.trim()) fields.message.classList.add('invalid');
      errEl.textContent = 'Vui lòng nhập ' + bad.join(', ') + '.';
      errEl.hidden = false;
      return;
    }
    var subject = 'Liên hệ từ portfolio — ' + fields.name.value.trim();
    var body = fields.message.value.trim() + '\n\n— ' + fields.name.value.trim() + '\n' + fields.email.value.trim();
    window.location.href = 'mailto:' + P.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    store(DRAFT, null);
    $('#cf-hint').textContent = 'Đã mở ứng dụng email của bạn. Nếu không có gì xuất hiện, hãy copy địa chỉ ' + P.email + ' và gửi trực tiếp.';
  });

  /* ---------- Giao diện sáng/tối ---------- */
  $('#theme-toggle').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store('pf-theme', next);
  });

  /* ---------- Menu di động ---------- */
  var nav = $('#main-nav');
  var menuBtn = $('#menu-toggle');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- In trang ---------- */
  $('#print-btn').addEventListener('click', function () { window.print(); });

  /* ---------- Cuộn: header, nút lên đầu, mục đang xem, hiệu ứng ---------- */
  var header = $('#top-header');
  var toTop = $('#to-top');
  function onScroll() {
    var y = window.pageYOffset;
    header.classList.toggle('scrolled', y > 8);
    toTop.hidden = y < 700;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  if ('IntersectionObserver' in window) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        var c = $('[data-count]', en.target);
        if (c) runCounter(c);
        revealIO.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    $$('.reveal').forEach(function (el) { revealIO.observe(el); });

    var links = {};
    $$('.main-nav a').forEach(function (a) { links[a.getAttribute('data-section')] = a; });
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('active', k === en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) navIO.observe(s); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  openFromHash();
})();
