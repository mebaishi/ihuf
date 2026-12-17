/* الصندوق الدولي للحج والعمرة — الحركة والعناصر المشتركة */
(function () {
  var D = document, H = D.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EN = H.lang === 'en';

  /* ---------- الأيقونات ---------- */
  var I = {
    coins: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 14.2c3 .1 5.5 2.4 5.5 5.8"/>',
    chart: '<path d="M4 20h16M7 20v-6M12 20V9M17 20V5"/><path d="M5 10l5-4 3 2 6-5"/>',
    leaf: '<path d="M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 8 8 7zM12 15c0-4 3-6 8-6 0 5-3 7-8 6z"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>',
    hands: '<path d="M3 12l4-4 4 2 3-2 7 4-6 6-3-1-2 2-4-3z"/><path d="M11 10l4 4M9 13l3 3"/>',
    hotel: '<path d="M4 21V6l8-3v18M12 9l8 2v10M3 21h18M7 9h2M7 13h2M7 17h2M15 14h2M15 18h2"/>',
    bus: '<rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8 21v-2M16 21v-2M7.500 14.500h.01M16.500 14.500h.01M6 19h12"/>',
    dish: '<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 7V5M10 5h4M4 20h16"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    dots: '<circle cx="6" cy="12" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="18" cy="12" r="1.600"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12l7-7M16 5h3v3"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    bank: '<path d="M3 9l9-5 9 5M5 9v9M9.500 9v9M14.500 9v9M19 9v9M3 20h18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V16c2 2 10 2 12 0v-4.500M22 9v6"/>',
    scale: '<path d="M12 4v16M6 20h12M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    route: '<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500"/>',
    key: '<circle cx="8" cy="14" r="4"/><path d="M11 11l9-8M16 6l3 3M14 8l2 2"/>',
    star: '<path d="M12 3l2.700 5.600 6.100.900-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.900z"/>',
    ticket: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    grow: '<path d="M4 20h16M6 16l4-4 3 3 6-7"/><path d="M15 8h4v4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
    stop: '<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
    scan: '<rect x="4" y="6" width="12" height="12" rx="2"/><path d="M8 10h4M8 14h2M19 9a4 4 0 0 1 0 6M21.500 7a7 7 0 0 1 0 10"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
    walk: '<circle cx="13" cy="4.500" r="2"/><path d="M13 8l-3 4 3 3v6M10 12l-3 1M13 8l4 3 2 1M10 21l1.500-4"/>',
    bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>',
    phone: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18h2"/>',
    pin: '<path d="M12 21s-6-5.500-6-10.500a6 6 0 0 1 12 0C18 15.500 12 21 12 21z"/><circle cx="12" cy="10.500" r="2.200"/>',
    swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
    signal: '<circle cx="12" cy="12" r="1.2"/><path d="M12 13.5V21M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.7 18.3a9 9 0 0 1 0-12.6M18.3 5.7a9 9 0 0 1 0 12.6"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    train: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l2-4M15 21l-2-4M9.5 14h.01M14.5 14h.01"/>',
    wrench: '<path d="M15 5a4.5 4.5 0 0 0-5.6 5.6L4 16l4 4 5.4-5.4A4.5 4.5 0 0 0 19 9l-3 1-2-2z"/>',
    drone: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8 8l8 8M16 8l-8 8"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5M9 9h6v6H9z"/>'
  };
  D.querySelectorAll('[data-i]').forEach(function (el) {
    var k = el.getAttribute('data-i');
    el.classList.add('ico');
    el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[k] || I.star).replace(/(\d)\.(\d)00/g, '$1.$2') + '</svg>';
  });
  D.querySelectorAll('[data-svg]').forEach(function (el) {
    el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[el.getAttribute('data-svg')] || I.star).replace(/(\d)\.(\d)00/g, '$1.$2') + '</svg>';
  });

  var KAABA = '<path d="M-26,-14 L0,-24 L26,-14 L26,20 L0,30 L-26,20Z" fill="#0b0b0b" stroke="#c9a55c" stroke-width=".8"/>' +
    '<path d="M-26,-14 L0,-4 L26,-14M0,-4V30" stroke="#3a3a3a" fill="none"/>' +
    '<path d="M-26,-7 L0,3 L26,-7 L26,-1 L0,9 L-26,-1Z" fill="#c9a55c"/>' +
    '<path d="M8,12 L16,9 L16,24 L8,27Z" fill="#c9a55c" opacity=".85"/>';
  var LOGO = '<svg viewBox="-34 -34 68 68" aria-hidden="true"><circle r="32" fill="#143a30" stroke="#c9a55c"/><g transform="scale(.72) translate(0,-3)">' + KAABA + '</g></svg>';

  /* ---------- الشريط العلوي والتذييل ---------- */
  var page = D.body.getAttribute('data-page') || 'home';
  var links = EN
    ? [['index.html', 'Home', 'home'], ['fund.html', 'The Fund', 'fund'], ['feasibility.html', 'Feasibility', 'feas'], ['permit.html', 'No Permit', 'permit'], ['campaign.html', 'No Campaign', 'campaign'], ['shuttle.html', 'Shuttle', 'shuttle'], ['apps.html', 'Apps', 'apps']]
    : [['index.html', 'الرئيسية', 'home'], ['fund.html', 'الصندوق', 'fund'], ['feasibility.html', 'الجدوى الاقتصادية', 'feas'], ['permit.html', 'الحاج بلا تصريح', 'permit'], ['campaign.html', 'الحاج بدون حملة', 'campaign'], ['shuttle.html', 'النقل الترددي', 'shuttle'], ['apps.html', 'التطبيقات', 'apps']];
  var T = EN
    ? { brand: '<i class="bl">International Hajj</i> <i class="bl">and Umrah Fund</i>', slogan: 'From the World to Makkah', menu: 'Menu', search: 'Search', lang: 'عربي', langTitle: 'النسخة العربية',
        ph: 'Search the site', close: 'Close', wait: 'Preparing search…', none: 'No results for', count: 'results', hint: 'Type at least two letters.', fail: 'Search could not load the pages. Please try again.' }
    : { brand: '<i class="bl">الصندوق الدولي</i> <i class="bl">للحج والعمرة</i>', slogan: 'من العالم إلى مكة', menu: 'القائمة', search: 'بحث', lang: 'English', langTitle: 'English version',
        ph: 'ابحث في الموقع', close: 'إغلاق', wait: 'جارٍ تجهيز البحث…', none: 'لا توجد نتائج عن', count: 'نتيجة', hint: 'اكتب حرفين على الأقل.', fail: 'تعذّر تحميل صفحات الموقع للبحث. حاول مرة أخرى.' };
  var file = location.pathname.split('/').pop() || 'index.html';
  var other = EN ? '../' + file : 'en/' + file;
  var nav = D.createElement('header'); nav.className = 'nav';
  nav.innerHTML = '<div class="wrap"><a class="brand" href="index.html">' + LOGO + '<span>' + T.brand + '<small>' + T.slogan + '</small></span></a><nav>' +
    links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] === page ? ' class="cur"' : '') + '>' + l[1] + '</a>'; }).join('') +
    '</nav><div class="tools"><button class="sbtn" type="button" aria-label="' + T.search + '" title="' + T.search + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg><span>' + T.search + '</span></button>' +
    '<a class="lang" href="' + other + '" title="' + T.langTitle + '" lang="' + (EN ? 'ar' : 'en') + '">' + T.lang + '</a></div>' +
    '<button class="burger" aria-label="' + T.menu + '"><i></i></button></div>';
  D.body.prepend(nav);
  var prog = D.createElement('div'); prog.className = 'progress'; D.body.prepend(prog);
  nav.querySelector('.burger').onclick = function () { H.classList.toggle('open'); };
  nav.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { H.classList.remove('open'); }); });

  var ft = D.createElement('footer');
  ft.innerHTML = EN
    ? '<div class="wrap"><div><div class="ar">From the World to Makkah</div><p style="margin-top:10px;max-width:44ch">The International Hajj and Umrah Fund initiative: one institution, multiple portfolios, and one purpose: serving the Guests of the Most Merciful and increasing capacity.</p></div>' +
      '<div><h4>The Fund</h4><a href="index.html">Home</a><a href="fund.html">Model and Governance</a><a href="feasibility.html">Economic Feasibility</a><a href="capital.html">Spiritually Rewarded Capital</a><a href="author.html">About the Author</a></div>' +
      '<div><h4>Operational Themes</h4><a href="permit.html">The Pilgrim Without a Permit</a><a href="campaign.html">The Pilgrim Without a Campaign</a><a href="shuttle.html">Shuttle Transport</a><a href="apps.html">Smartphone Apps</a></div>' +
      '<div class="cp"><span>Preliminary version for review. Content is still being completed. The Arabic version is the reference text.</span></div></div>'
    : '<div class="wrap"><div><div class="ar">من العالم إلى مكة</div><p style="margin-top:10px;max-width:44ch">مبادرة الصندوق الدولي للحج والعمرة: مؤسسة واحدة، محافظ متعددة، وغاية واحدة هي خدمة ضيوف الرحمن وزيادة الطاقة الاستيعابية.</p></div>' +
      '<div><h4>الصندوق</h4><a href="index.html">الرئيسية</a><a href="fund.html">النموذج والحوكمة</a><a href="feasibility.html">الجدوى الاقتصادية</a><a href="capital.html">رأس المال المأجور</a><a href="author.html">عن الكاتب</a></div>' +
      '<div><h4>المحاور التشغيلية</h4><a href="permit.html">الحاج بلا تصريح</a><a href="campaign.html">الحاج بدون حملة</a><a href="shuttle.html">النقل الترددي</a><a href="apps.html">تطبيقات الهواتف الذكية</a></div>' +
      '<div class="cp"><span>نسخة أولية للمراجعة — المحتوى قيد الاستكمال</span></div></div>';
  D.body.append(ft);

  /* ---------- البحث داخل الموقع ---------- */
  var PAGES = ['index.html', 'fund.html', 'feasibility.html', 'permit.html', 'campaign.html', 'shuttle.html', 'apps.html', 'capital.html', 'author.html', 'init-1996.html', 'init-2008.html', 'init-2011.html', 'init-2016.html'];
  /* توحيد الحروف: حذف التشكيل والتطويل وتوحيد صور الألف والياء والتاء المربوطة */
  function norm(str) {
    var o = '', map = [];
    for (var k = 0; k < str.length; k++) {
      var ch = str[k], c = ch.charCodeAt(0);
      if ((c >= 0x64B && c <= 0x65F) || c === 0x670 || c === 0x640) continue;
      if (ch === 'أ' || ch === 'إ' || ch === 'آ' || ch === 'ٱ') ch = 'ا';
      else if (ch === 'ى' || ch === 'ئ') ch = 'ي';
      else if (ch === 'ة') ch = 'ه';
      else if (ch === 'ؤ') ch = 'و';
      else ch = ch.toLowerCase();
      if (ch.length !== 1) ch = str[k];
      o += ch; map.push(k);
    }
    map.push(str.length);
    return { t: o, m: map };
  }
  function esc(x) { return x.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var sbox = D.createElement('div'); sbox.className = 'sbox'; sbox.setAttribute('role', 'dialog'); sbox.setAttribute('aria-label', T.search);
  sbox.innerHTML = '<div class="wrap"><div class="sbar"><input type="search" placeholder="' + T.ph + '" aria-label="' + T.ph + '" autocomplete="off"><button type="button" class="sclose">' + T.close + '</button></div><p class="sinfo"></p><div class="sres"></div></div>';
  D.body.append(sbox);
  var sin = sbox.querySelector('input'), sinfo = sbox.querySelector('.sinfo'), sres = sbox.querySelector('.sres'), INDEX = null, loading = null;
  function buildIndex() {
    if (loading) return loading;
    loading = Promise.all(PAGES.map(function (pg) {
      return fetch(pg).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html'), out = [], k = 0;
        doc.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
        doc.querySelectorAll('p,div,li,h1,h2,h3,h4,h5,small,br,td,th,dt,dd,figcaption,summary,b,time').forEach(function (el) { el.after(' '); });
        var pt = (doc.title || pg).split(' — ')[0].split(' | ')[0];
        doc.querySelectorAll('section').forEach(function (sec) {
          var id = sec.id || '', title = sec.getAttribute('data-title') || '';
          if (sec.hasAttribute('data-title')) { if (!id) id = 's' + k; k++; }
          var raw = sec.textContent.replace(/\s+/g, ' ').trim();
          if (raw) out.push({ pg: pg, pt: pt, id: id, title: title, raw: raw, n: norm(raw) });
        });
        return out;
      }).catch(function () { return []; });
    })).then(function (all) { INDEX = [].concat.apply([], all); return INDEX; });
    return loading;
  }
  function runSearch() {
    var q = sin.value.replace(/\s+/g, ' ').trim(), nq = norm(q).t;
    sres.innerHTML = '';
    if (nq.length < 2) { sinfo.textContent = T.hint; return; }
    if (!INDEX) { sinfo.textContent = T.wait; return; }
    if (!INDEX.length) { sinfo.textContent = T.fail; return; }
    var html = '', total = 0;
    INDEX.forEach(function (it) {
      var from = 0, hits = [], at;
      while ((at = it.n.t.indexOf(nq, from)) !== -1) { hits.push(at); from = at + nq.length; }
      if (!hits.length) return;
      total += hits.length;
      var a = it.n.m[hits[0]], b = it.n.m[hits[0] + nq.length];
      var st = Math.max(0, a - 70), en = Math.min(it.raw.length, b + 110);
      if (st > 0) { var sp = it.raw.indexOf(' ', st); if (sp !== -1 && sp < a) st = sp + 1; }
      if (en < it.raw.length) { var ep = it.raw.lastIndexOf(' ', en); if (ep > b) en = ep; }
      html += '<a class="sr" href="' + it.pg + (it.id ? '#' + it.id : '') + '"><small>' + esc(it.pt) + (it.title ? ' · ' + esc(it.title) : '') + (hits.length > 1 ? ' <b>' + hits.length + '</b>' : '') + '</small><span>' +
        (st > 0 ? '… ' : '') + esc(it.raw.slice(st, a)) + '<mark>' + esc(it.raw.slice(a, b)) + '</mark>' + esc(it.raw.slice(b, en)) + (en < it.raw.length ? ' …' : '') + '</span></a>';
    });
    sinfo.textContent = total ? total + ' ' + T.count : T.none + ' «' + q + '»';
    sres.innerHTML = html;
    sres.querySelectorAll('a').forEach(function (l) { l.addEventListener('click', function () { try { sessionStorage.setItem('hl', q); } catch (e) {} closeSearch(); }); });
  }
  function openSearch() {
    H.classList.remove('open'); H.classList.add('sopen'); sin.focus();
    if (!INDEX) { sinfo.textContent = T.wait; buildIndex().then(runSearch); } else runSearch();
  }
  function closeSearch() { H.classList.remove('sopen'); }
  nav.querySelector('.sbtn').onclick = openSearch;
  sbox.querySelector('.sclose').onclick = closeSearch;
  sbox.addEventListener('click', function (e) { if (e.target === sbox) closeSearch(); });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSearch(); });
  var st; sin.addEventListener('input', function () { clearTimeout(st); st = setTimeout(runSearch, 160); });

  /* تظليل كلمة البحث عند الوصول من نتيجة */
  var HL = null; try { HL = sessionStorage.getItem('hl'); sessionStorage.removeItem('hl'); } catch (e) {}
  function highlight(term) {
    var nq = norm(term).t, made = 0; if (nq.length < 2) return 0;
    var tw = D.createTreeWalker(D.body, NodeFilter.SHOW_TEXT, null), nodes = [], nd;
    while ((nd = tw.nextNode())) { var pe = nd.parentElement; if (pe && !pe.closest('script,style,svg,.nav,footer,.sbox,.dots')) nodes.push(nd); }
    nodes.forEach(function (node) {
      var n = norm(node.textContent), from = 0, at, parts = [];
      while ((at = n.t.indexOf(nq, from)) !== -1) { parts.push([n.m[at], n.m[at + nq.length]]); from = at + nq.length; }
      if (!parts.length) return;
      var txt = node.textContent, f = D.createDocumentFragment(), pos = 0;
      parts.forEach(function (pr) {
        if (pr[0] > pos) f.append(txt.slice(pos, pr[0]));
        var mk = D.createElement('mark'); mk.className = 'hit'; mk.textContent = txt.slice(pr[0], pr[1]); f.append(mk); pos = pr[1]; made++;
      });
      if (pos < txt.length) f.append(txt.slice(pos));
      node.replaceWith(f);
    });
    return made;
  }
  if (HL) {
    var got = highlight(HL);
    if (!got) HL.split(' ').forEach(function (w) { highlight(w); });
    setTimeout(function () {
      var sec = location.hash.length > 1 ? D.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      var first = (sec && sec.querySelector('mark.hit')) || D.querySelector('mark.hit');
      if (first) first.scrollIntoView({ block: 'center' });
    }, 500);
  }

  /* ---------- تقسيم العناوين إلى كلمات ---------- */
  D.querySelectorAll('[data-split]').forEach(function (el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = D.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { f.append(' '); return; }
            var s = D.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t; f.append(s);
          });
          n.replaceWith(f);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    })(el);
  });

  /* ---------- تتابع الظهور ---------- */
  D.querySelectorAll('[data-stagger]').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.classList.add('rv'); if (!c.style.getPropertyValue('--d')) c.style.setProperty('--d', i); });
  });

  /* ---------- العدّادات ---------- */
  function fmt(v, dec) { return v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
  function count(el) {
    if (el._c) return; el._c = 1;
    var to = parseFloat(el.getAttribute('data-count')), dec = +(el.getAttribute('data-dec') || 0), t0 = null, dur = 1800;
    var done = function () { el.textContent = fmt(to, dec); };
    if (reduce) return done();
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(to * e, dec); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step); setTimeout(done, dur + 400);
  }

  /* ---------- المراقبة ---------- */
  var seen = function (el) {
    el.classList.add('in');
    if (el.hasAttribute('data-count')) count(el);
    el.querySelectorAll && el.querySelectorAll('[data-count]').forEach(count);
  };
  var targets = D.querySelectorAll('.rv,[data-split],[data-io],[data-count],.stages,.decade,.bars');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { seen(e.target); io.unobserve(e.target); } }); }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  } else targets.forEach(seen);

  /* ---------- التمرير ---------- */
  var secs = Array.prototype.slice.call(D.querySelectorAll('section[data-title]'));
  var dots = D.createElement('div'); dots.className = 'dots';
  secs.forEach(function (s, i) { if (!s.id) s.id = 's' + i; dots.innerHTML += '<a href="#' + s.id + '" aria-label="' + s.dataset.title + '"><span>' + s.dataset.title + '</span></a>'; });
  if (secs.length > 2) D.body.append(dots);
  var da = dots.querySelectorAll('a'), tick = 0;
  function onScroll() {
    if (tick) return; tick = 1;
    requestAnimationFrame(function () {
      tick = 0;
      var y = scrollY, h = H.scrollHeight - innerHeight;
      prog.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
      nav.classList.toggle('stuck', y > 30);
      var mid = y + innerHeight * .45, cur = 0;
      secs.forEach(function (s, i) { if (s.offsetTop <= mid) cur = i; });
      da.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
      D.querySelectorAll('[data-speed]').forEach(function (el) { el.style.transform = 'translateY(' + (y * parseFloat(el.dataset.speed)) + 'px)'; });
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- رسم «من العالم إلى مكة» ---------- */
  D.querySelectorAll('[data-converge]').forEach(function (el) {
    var n = +(el.getAttribute('data-converge') || 9), c = 260, s = '', id = 'cg';
    s += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3c98d"/><stop offset="1" stop-color="#2f7d5f"/></linearGradient>' +
      '<radialGradient id="cc"><stop offset="0" stop-color="#1f6b52"/><stop offset="1" stop-color="#0a1c18"/></radialGradient></defs>';
    s += '<circle class="ring" cx="260" cy="260" r="238"/><circle class="ring b" cx="260" cy="260" r="176"/><circle class="ring" cx="260" cy="260" r="118"/>';
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 - Math.PI / 2 + .2, r = i % 2 ? 176 : 238;
      var x = c + r * Math.cos(a), y = c + r * Math.sin(a), ex = c + 70 * Math.cos(a), ey = c + 70 * Math.sin(a);
      var b = a + (i % 2 ? .55 : -.55), mx = c + r * .62 * Math.cos(b), my = c + r * .62 * Math.sin(b);
      var p = 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
      s += '<path class="arc" d="' + p + '" style="animation-delay:' + (i * .16 + .3) + 's"/>';
      s += '<circle class="node" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (i % 2 ? 4 : 5.5) + '"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11" fill="none" stroke="#c9a55c" opacity=".35"/>';
      if (!reduce) s += '<circle r="3.2" fill="#e3c98d"><animateMotion dur="' + (3 + (i % 3) * .8) + 's" begin="' + (i * .45) + 's" repeatCount="indefinite" path="' + p + '"/><animate attributeName="opacity" values="0;1;1;0" dur="' + (3 + (i % 3) * .8) + 's" begin="' + (i * .45) + 's" repeatCount="indefinite"/></circle>';
    }
    s += '<circle class="halo" cx="260" cy="260" r="70"/><circle cx="260" cy="260" r="70" fill="url(#cc)" stroke="#c9a55c" stroke-width="2"/><g transform="translate(260,258) scale(1.25)">' + KAABA + '</g>';
    el.innerHTML = '<svg class="converge" viewBox="0 0 520 520" role="img" aria-label="من العالم إلى مكة">' + s + '</svg>';
  });
  D.querySelectorAll('[data-kaaba]').forEach(function (el) { el.innerHTML = '<svg viewBox="-34 -34 68 68" aria-hidden="true"><g>' + KAABA + '</g></svg>'; });

  /* ---------- العجلة التراكمية ---------- */
  D.querySelectorAll('[data-wheel]').forEach(function (box) {
    var lis = box.querySelectorAll('.wsteps li'), n = lis.length, R = 204, c = 260, s = '';
    s += '<circle class="trk" cx="260" cy="260" r="' + R + '"/><circle class="run" cx="260" cy="260" r="' + R + '"/>';
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 - Math.PI / 2, x = c + R * Math.cos(a), y = c + R * Math.sin(a);
      s += '<g class="nd" data-k="' + i + '"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="21"/><text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '">' + (i + 1) + '</text></g>';
    }
    var w = box.querySelector('.wheel');
    w.innerHTML = '<svg viewBox="0 0 520 520" aria-hidden="true">' + s + '</svg><div class="mid"><div><small></small><b></b></div></div>';
    var nds = w.querySelectorAll('.nd'), mb = w.querySelector('.mid b'), ms = w.querySelector('.mid small'), cur = -1, timer, hold = false;
    function set(k) {
      cur = (k + n) % n;
      nds.forEach(function (g, i) { g.classList.toggle('on', i === cur); });
      lis.forEach(function (l, i) { l.classList.toggle('on', i === cur); });
      ms.textContent = (cur + 1) + ' / ' + n; mb.textContent = lis[cur].getAttribute('data-short') || lis[cur].textContent;
    }
    function play() { clearInterval(timer); if (reduce) return; timer = setInterval(function () { if (!hold) set(cur + 1); }, 2400); }
    lis.forEach(function (l, i) { l.addEventListener('mouseenter', function () { hold = true; set(i); }); l.addEventListener('mouseleave', function () { hold = false; }); l.addEventListener('click', function () { set(i); }); });
    nds.forEach(function (g, i) { g.addEventListener('click', function () { set(i); }); });
    set(0); play();
  });
})();
