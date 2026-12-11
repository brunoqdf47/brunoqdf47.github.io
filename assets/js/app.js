/* Bruno Queiroz — Professional Portfolio v2.0 · application shell
   Rendering, bilingual state, routing, modal (focus-managed), filters, timeline, map. No dependencies. */
(function () {
  'use strict';
  var PF = window.PF;
  var state = {
    lang: 'en', order: 'recent', filterOpen: false, labExpanded: false,
    filters: { domains: [], stages: [] },
    exp: {}, pil: {}, geo: 'br', method: { open: {}, problem: 'rules' },
    sub: {}, tab: 'story', openCase: null
  };
  var modalEl = null, lastFocus = null, aboutOpen = false, pagePosition = null, focusKey = null, closingHistory = false;
  function tr(pt, en) { return state.lang === 'pt' ? pt : en; }
  function firstSentence(value) {
    var text = t(value).split(/\n/)[0].trim();
    var found = /^(.{24,}?[.!?])(?:\s|$)/.exec(text);
    text = found ? found[1] : text;
    return text.length > 156 ? text.slice(0, 156).replace(/\s+\S*$/, '') + '…' : text;
  }

  /* ------------------------------------------------------------ helpers */
  function t(o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[state.lang] || o.en || ''; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function caseById(id) { return PF.cases.filter(function (c) { return c.id === id; })[0]; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function badge(stage) { return '<span class="badge b-' + stage + '" title="' + esc(t(PF.caseUI.stageHelp[stage])) + '">' + esc(t(PF.caseUI.stages[stage])) + '</span>'; }

  function keyOf(el) { if (!el || !el.dataset) return null; return (el.dataset.action || '') + '|' + (el.dataset.k || el.dataset.id || el.dataset.v || el.dataset.n || ''); }
  function refocus(key, root) {
    if (!key) return;
    var found = $$('[data-action]', root || document).filter(function (e) { return keyOf(e) === key; })[0];
    if (found) found.focus({ preventScroll: true });
  }

  /* --------------------------------------------------------------- init */
  function detectLang() {
    var q = /[?&]lang=(pt|en)/.exec(location.search);
    if (q) return q[1];
    var s = store('bq.language-choice');
    if (s === 'pt' || s === 'en') return s;
    return 'en'; /* English is the default; Portuguese is chosen with the language switch */
  }

  function init() {
    state.lang = detectLang();
    buildHeader();
    buildSkeleton();
    modalEl = $('#modal-root');
    bindEvents();
    setLang(state.lang);
    scrollSpy();
    route(true);
  }

  /* ------------------------------------------------------------ header */
  var NAV = ['home', 'cases', 'expertise', 'journey', 'lab', 'method', 'creds', 'contact'];
  function buildHeader() {
    var nav = $('#nav'), panel = $('#menu-panel');
    nav.innerHTML = NAV.map(function (k) { return '<a href="#' + k + '" data-nav="' + k + '"></a>'; }).join('');
    panel.innerHTML = NAV.map(function (k) { return '<a href="#' + k + '" data-nav="' + k + '"></a>'; }).join('') + '<a class="btn btn-primary" id="menu-cv" href="' + PF.contact.cv + '" target="_blank" rel="noopener"></a>';
  }
  function labelHeader() {
    $$('[data-nav]').forEach(function (a) { a.textContent = t(PF.ui.nav[a.dataset.nav]); });
    $('#menu-cv').textContent = t(PF.ui.cv);
    $('#cv-link').textContent = t(PF.ui.cv);
    $('.skip-link').textContent = t(PF.ui.skip);
    $('#menu-btn-label').textContent = t(PF.ui.menu);
    $$('.lang-switch button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === state.lang ? 'true' : 'false'); });
    $('.lang-switch').setAttribute('aria-label', t(PF.ui.langLabel));
    $('#nav').setAttribute('aria-label', state.lang === 'pt' ? 'Navegação principal' : 'Main navigation');
  }

  function buildSkeleton() {
    var m = $('#main');
    m.innerHTML =
      '<section id="home" class="hero on-dark" aria-labelledby="h-title"><div class="container" id="hero-root"></div></section>' +
      '<section id="cases" class="section" aria-labelledby="t-cases"><div class="container" id="cases-root"></div></section>' +
      '<section id="expertise" class="section alt" aria-labelledby="t-expertise"><div class="container" id="expertise-root"></div></section>' +
      '<div class="band"><div class="container" id="band-root"></div></div>' +
      '<section id="journey" class="section" aria-labelledby="t-journey"><div class="container" id="journey-root"></div></section>' +
      '<section id="lab" class="section alt" aria-labelledby="t-lab"><div class="container" id="lab-root"></div></section>' +
      '<section id="method" class="section dark on-dark" aria-labelledby="t-method"><div class="container" id="method-root"></div></section>' +
      '<section id="creds" class="section" aria-labelledby="t-creds"><div class="container" id="creds-root"></div></section>' +
      '<section id="contact" class="section alt" aria-labelledby="t-contact"><div class="container" id="contact-root"></div></section>';
  }

  function head(id, kicker) {
    var s = PF.ui.sections[id];
    return '<div class="section-head"><span class="kicker">' + esc(kicker) + '</span><h2 id="t-' + id + '">' + esc(t(s.t)) + '</h2><p>' + esc(t(s.s)) + '</p></div>';
  }

  /* -------------------------------------------------------------- setLang */
  function setLang(l) {
    state.lang = l;
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
    var title = 'Bruno Queiroz — Business Analysis | Enterprise IT | Digital Transformation | AI & Automation';
    document.title = title;
    var desc = l === 'pt'
      ? 'Portfólio profissional de Bruno Queiroz: trajetória, cases, simulações interativas e metodologia em análise de negócios, TI corporativa, transformação digital, IA e automação.'
      : 'Professional portfolio of Bruno Queiroz: journey, cases, interactive simulations and methodology in business analysis, enterprise IT, digital transformation, AI and automation.';
    $('meta[name="description"]').setAttribute('content', desc);
    $('meta[property="og:description"]').setAttribute('content', desc);
    $('meta[property="og:locale"]').setAttribute('content', l === 'pt' ? 'pt_BR' : 'en_US');
    labelHeader();
    renderHero(); renderBand(); renderJourney(); renderExpertise(); renderCases(); renderLabSection(); renderMethod(); renderCreds(); renderContact(); renderFooter();
    if (window.Lab) window.Lab.setLang(l);
    if (modalEl && modalEl.classList.contains('open')) renderModal();
  }

  /* ----------------------------------------------------------------- hero */
  function renderHero() {
    var h = PF.ui.hero;
    $('#hero-root').innerHTML =
      '<div class="hero-overview"><div class="hero-copy">' +
      '<span class="eyebrow">' + esc(tr('Negócios e tecnologia', 'Business & technology')) + '</span>' +
      '<h1 id="h-title">Bruno Queiroz</h1>' +
      '<p class="hero-role">' + tr('Análise de Negócios de TI Sênior', 'Senior IT Business Analysis') + '</p>' +
      '<p class="hero-rolesub">' + tr('TI corporativa e industrial · IA e automação · Transformação digital', 'Industrial & Enterprise IT · AI & Automation · Digital Transformation') + '</p>' +
      '<p class="hero-now"><b>' + esc(t(h.nowL)) + '</b> ' + esc(t(h.now)) + '</p>' +
      '<p class="hero-sub">' + esc(t(h.subtitle)) + '</p>' +
      '<p class="hero-intro">' + esc(tr('Traduzo desafios de negócio em soluções que funcionam: do mapeamento de processos e da priorização à arquitetura, implantação e adoção.', 'I turn business problems into working solutions: from process discovery and prioritization to architecture, rollout and adoption.')) + '</p>' +
      '<p class="hero-proof">' + tr('Mais de 6 anos liderando equipes de TI · Escopo LATAM e global', '6+ years leading IT teams · LATAM and global scope') + '</p>' +
      '<div class="hero-cta"><a class="btn btn-primary" href="#cases">' + tr('Ver os cases', 'Explore case studies') + ' →</a><a class="btn btn-ghost" href="#journey">' + esc(t(h.ctaJourney)) + '</a><button class="link-btn" data-action="about">' + esc(t(h.readMore)) + '</button></div>' +
      '</div>' + heroProcess() + '</div>' +
      '<ul class="stats">' + PF.ui.stats.map(function (s) {
        return '<li class="stat"><div class="stat-v">' + s.v + '</div><div class="stat-l">' + esc(t(s.l)) + '</div><details><summary>' + esc(t(PF.ui.statsBasis)) + '</summary><p>' + esc(t(s.n)) + '</p></details></li>';
      }).join('') + '</ul>';
  }

  function heroProcess() {
    var steps = [
      { x: 64, label: tr('Descobrir', 'Discover') },
      { x: 200, label: tr('Desenhar', 'Design') },
      { x: 336, label: tr('Entregar', 'Deliver') }
    ];
    return '<div class="hero-process" aria-hidden="true"><div class="process-kicker"><span></span>' +
      tr('Da análise à entrega', 'From analysis to delivery') +
      '</div><svg viewBox="0 0 400 122" focusable="false"><path class="process-base" d="M64 46H336"/>' +
      '<path class="process-trace" d="M64 46H336" pathLength="100"/>' +
      '<circle class="process-node" cx="64" cy="46" r="14"/><path class="process-icon" d="M58 46h12m-6-6v12"/>' +
      '<path class="process-node" d="M200 28l18 18-18 18-18-18z"/><path class="process-icon" d="M195 46h10"/>' +
      '<rect class="process-node" x="320" y="32" width="32" height="28" rx="6"/><path class="process-icon" d="M329 46l4 4 9-9"/>' +
      steps.map(function (n) { return '<text x="' + n.x + '" y="100">' + esc(n.label) + '</text>'; }).join('') +
      '</svg></div>';
  }

  function renderBand() {
    var d = PF.ui.diff;
    $('#band-root').innerHTML =
      '<div class="diff" role="list" aria-label="' + esc(t(d.title)) + '">' + d.items.map(function (i) {
        return '<div class="diff-item" role="listitem"><p class="diff-h">' + esc(t(i.h)) + '</p><p>' + esc(t(i.p)) + '</p></div>';
      }).join('') + '</div>' +
      (PF.e2eHtml ? PF.e2eHtml(state.lang) : '');
  }

  /* -------------------------------------------------------------- journey */
  var LAND = [
    [[-168, 66], [-140, 70], [-95, 72], [-65, 62], [-55, 50], [-70, 42], [-76, 35], [-81, 25], [-97, 22], [-88, 16], [-83, 9], [-78, 8], [-86, 11], [-92, 15], [-105, 20], [-117, 32], [-124, 40], [-125, 49], [-135, 58], [-150, 60]],
    [[-81, -5], [-78, 1], [-72, 12], [-62, 10.5], [-52, 5], [-50, 0], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -40], [-65, -45], [-68, -52], [-70, -55], [-74, -50], [-73, -40], [-71, -30], [-70, -18], [-76, -14]],
    [[-10, 36], [-9, 43], [-1, 46], [-5, 48], [4, 51], [8, 54], [10, 58], [5, 62], [15, 69], [30, 71], [60, 69], [100, 77], [140, 72], [170, 69], [180, 65], [160, 58], [142, 52], [135, 43], [122, 40], [122, 30], [110, 20], [105, 10], [100, 2], [98, 15], [92, 22], [80, 15], [73, 20], [68, 24], [57, 25], [50, 30], [36, 36], [28, 36], [24, 38], [20, 40], [14, 38], [8, 44], [-5, 36]],
    [[-17, 21], [-10, 35], [10, 37], [32, 31], [35, 28], [43, 12], [51, 12], [40, -5], [40, -15], [35, -25], [20, -35], [15, -28], [12, -15], [9, -1], [8, 4], [-8, 4], [-17, 14]],
    [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [140, -38], [130, -32], [115, -34]]
  ];
  function px(lon, lat) { return [(lon + 180) / 360 * 1000, (90 - lat) / 180 * 500]; }

  function mapSvg() {
    var g = '';
    for (var lo = -150; lo <= 180; lo += 30) { var a = px(lo, 0)[0]; g += '<line class="grat" x1="' + a + '" y1="40" x2="' + a + '" y2="415"/>'; }
    for (var la = -60; la <= 60; la += 30) { var y = px(0, la)[1]; g += '<line class="grat" x1="0" y1="' + y + '" x2="1000" y2="' + y + '"/>'; }
    var land = LAND.map(function (poly) { return '<polygon class="land" points="' + poly.map(function (p) { var q = px(p[0], p[1]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '"/>'; }).join('');
    var home = PF.geo[0], hp = px(home.lon, home.lat), arcs = '', pts = '';
    PF.geo.forEach(function (c) {
      var p = px(c.lon, c.lat);
      if (c.id !== 'br') {
        var mx = (hp[0] + p[0]) / 2, my = (hp[1] + p[1]) / 2, dist = Math.hypot(p[0] - hp[0], p[1] - hp[1]);
        arcs += '<path class="arc" d="M' + hp[0].toFixed(1) + ',' + hp[1].toFixed(1) + ' Q' + mx.toFixed(1) + ',' + (my - dist * 0.28).toFixed(1) + ' ' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + '"/>';
      }
    });
    PF.geo.forEach(function (c) {
      var p = px(c.lon, c.lat), sel = state.geo === c.id;
      var label = t(c.n) + ' — ' + t(PF.journeyUI.kinds[c.kind]) + ' (' + c.y + ')';
      var lx = p[0] > 800 ? -14 : 14, anchor = p[0] > 800 ? 'end' : 'start';
      pts += '<g class="pt' + (sel ? ' sel' : '') + '" tabindex="0" role="button" aria-pressed="' + sel + '" aria-label="' + esc(label) + '" data-action="geo" data-id="' + c.id + '" transform="translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ')">' +
        '<circle class="ring" r="13"/><circle class="dot k-' + c.kind + '" r="' + (c.kind === 'home' ? 8 : 6) + '"/>' +
        (sel ? '<text x="' + lx + '" y="4" text-anchor="' + anchor + '">' + esc(t(c.n)) + '</text>' : '') + '</g>';
    });
    return '<svg class="map-svg" viewBox="0 42 1000 372" role="group" aria-label="' + esc(t(PF.journeyUI.mapTitle)) + '">' + g + land + arcs + pts + '</svg>';
  }

  function renderJourney() {
    var J = PF.journeyUI, items = PF.journey.slice();
    if (state.order === 'recent') items.reverse();
    var h = head('journey', '03');
    var arc = '<ol class="arc" aria-label="' + esc(t(J.arc)) + '">' + PF.stages.map(function (s) { return '<li><b>' + s.id + '</b>' + esc(t(s.t)) + '</li>'; }).join('') + '</ol>';
    var tools = '<div class="tl-tools"><span class="sr-only">' + esc(t(J.order)) + '</span><div class="seg" role="group" aria-label="' + esc(t(J.order)) + '"><button data-action="order" data-v="recent" aria-pressed="' + (state.order === 'recent') + '">' + esc(t(J.recent)) + '</button><button data-action="order" data-v="chrono" aria-pressed="' + (state.order === 'chrono') + '">' + esc(t(J.chrono)) + '</button></div></div>';
    var list = '<ol class="tl">' + items.map(function (e) {
      var open = !!state.exp[e.id];
      var stages = e.stages.map(function (n) { return J.stageWord[state.lang] + ' ' + n + ' · ' + t(PF.stages[n - 1].t); }).join('  →  ');
      var skills = e.skills ? '<ul class="chips">' + e.skills.map(function (s) { return '<li class="chip">' + esc(t(s)) + '</li>'; }).join('') + '</ul>' : '';
      var body = '<dl>';
      function f(k, v, list) { if (!v) return; body += '<div><dt>' + esc(t(J.fields[k])) + '</dt><dd>' + (list ? '<ul>' + v.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('') + '</ul>' : esc(t(v))) + '</dd></div>'; }
      f('resp', e.resp, true); f('ctx', e.ctx || e.ctxText); f('geo', e.geo); f('stake', e.stake); f('proj', e.proj, true);
      body += '<div><dt>' + esc(t(J.fields.results)) + '</dt><dd>' + esc(t(J.noResults)) + (e.link ? '' : '') + '</dd></div>';
      body += '</dl>';
      if (e.link) body += '<div class="tl-link"><button class="btn btn-ghost btn-sm" data-action="open-case" data-id="' + e.link.replace('case-', '') + '">' + esc(t(J.seeCase)) + ' →</button></div>';
      return '<li class="tl-item' + (e.current ? ' current' : '') + '" id="tl-' + e.id + '"><div class="card tl-card">' +
        '<button class="tl-head" data-action="toggle-tl" data-id="' + e.id + '" aria-expanded="' + open + '" aria-controls="tlb-' + e.id + '">' +
        '<div class="tl-stage">' + esc(stages) + '</div>' +
        '<div class="tl-top"><span class="tl-org">' + esc(t(e.org)) + (e.khs ? '<span class="khs-tag">' + (state.lang === 'pt' ? 'fase ' : 'phase ') + e.khs + '/3</span>' : '') + '</span><span class="tl-period">' + esc(t(e.period)) + '</span></div>' +
        '<div class="tl-role">' + esc(t(e.role)) + '</div><p class="tl-scope">' + esc(t(e.scope)) + '</p>' + skills +
        '<span class="tl-cta"><span>' + esc(t(open ? PF.ui.collapse : PF.ui.expand)) + '</span><span class="arrow" aria-hidden="true">▾</span></span></button>' +
        '<div class="tl-body" id="tlb-' + e.id + '"' + (open ? '' : ' hidden') + '>' + body + '</div></div></li>';
    }).join('') + '</ol>';
    var geoList = '<ul class="geo-list">' + PF.geo.map(function (c) {
      return '<li><button class="geo-btn" data-action="geo" data-id="' + c.id + '" aria-pressed="' + (state.geo === c.id) + '"><b>' + esc(t(c.n)) + '</b><span>' + esc(t(J.kinds[c.kind])) + ' · ' + esc(c.y) + '</span></button></li>';
    }).join('') + '</ul>';
    var cur = PF.geo.filter(function (c) { return c.id === state.geo; })[0];
    var legend = '<div class="legend">' + ['home', 'delivered', 'engage', 'lived'].map(function (k) { return '<span><i class="k-' + k + '" style="background:' + ({ home: 'var(--gold-500)', delivered: 'var(--navy-800)', engage: '#fff', lived: '#2f8f83' }[k]) + ';border-color:' + (k === 'engage' ? 'var(--navy-800)' : 'transparent') + '"></i>' + esc(t(J.kinds[k])) + '</span>'; }).join('') + '</div>';
    var geo = '<div class="geo"><div><h3>' + esc(t(J.mapTitle)) + '</h3><p style="color:var(--muted)">' + esc(t(J.mapSub)) + '</p><div class="card map-card" id="map-wrap">' + mapSvg() + legend + '</div></div>' +
      '<div><h3 class="sr-only">' + esc(t(J.mapTitle)) + '</h3>' + geoList + '<div class="card geo-detail" aria-live="polite"><h3>' + esc(t(cur.n)) + ' <span class="chip">' + esc(cur.y) + '</span></h3><p style="margin:0"><b>' + esc(cur.c) + '</b> · ' + esc(t(J.kinds[cur.kind])) + '</p><p style="margin:6px 0 0;color:var(--muted)">' + esc(t(cur.d)) + '</p></div><p style="font-size:.82rem;color:var(--muted);margin-top:10px">' + esc(t(J.mapNote)) + '</p></div></div>';
    $('#journey-root').innerHTML = h + arc + tools + list + geo;
  }

  /* ------------------------------------------------------------- expertise */
  function evidBtn(l) {
    var type = l[0], id = l[1], txt;
    if (type === 'case') { var c = caseById(id); txt = 'Case ' + id + ' · ' + t(c.title); return '<button class="btn btn-ghost btn-sm" data-action="open-case" data-id="' + id + '">' + esc(txt) + '</button>'; }
    if (type === 'journey') { var j = PF.journey.filter(function (x) { return x.id === id; })[0]; txt = (state.lang === 'pt' ? 'Trajetória · ' : 'Journey · ') + j.org + ' ' + t(j.period); return '<button class="btn btn-ghost btn-sm" data-action="goto-journey" data-id="' + id + '">' + esc(txt) + '</button>'; }
    return '<button class="btn btn-ghost btn-sm" data-action="goto-lab" data-id="' + id + '">' + esc((state.lang === 'pt' ? 'Laboratório · ' : 'Lab · ') + t(window.Lab.title(id))) + '</button>';
  }
  function renderExpertise() {
    var U = PF.pillarUI;
    $('#expertise-root').innerHTML = head('expertise', '02') + '<div class="pillars">' + PF.pillars.map(function (p, i) {
      var open = !!state.pil[p.id];
      return '<div class="card pillar"><button class="pillar-head" data-action="toggle-pillar" data-id="' + p.id + '" aria-expanded="' + open + '" aria-controls="pb-' + p.id + '"><span class="pillar-n">' + (i + 1) + '</span><span><span class="pillar-t">' + esc(t(p.n)) + '</span><span class="pillar-a" style="display:block">' + esc(t(p.approach)) + '</span></span><span class="pillar-tg" aria-hidden="true">▾</span></button>' +
        '<div class="pillar-body" id="pb-' + p.id + '"' + (open ? '' : ' hidden') + '>' +
        '<p class="sub-h">' + esc(t(U.skills)) + '</p><ul class="chips">' + p.skills.map(function (s) { return '<li class="chip">' + esc(t(s)) + '</li>'; }).join('') + '</ul>' +
        '<p class="sub-h">' + esc(t(U.examples)) + '</p><ul>' + p.examples.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('') + '</ul>' +
        (p.dev ? '<p class="sub-h">' + esc(t(U.dev)) + '</p><ul>' + p.dev.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('') + '</ul>' : '') +
        '<p class="sub-h">' + esc(t(U.evidence)) + '</p><div class="evid">' + p.links.map(evidBtn).join('') + '</div></div></div>';
    }).join('') + '</div>';
  }

  /* ----------------------------------------------------------------- cases */
  function visibleCases() {
    var f = state.filters;
    return PF.cases.filter(function (c) {
      var okD = !f.domains.length || f.domains.some(function (d) { return c.domains.indexOf(d) > -1; });
      var okS = !f.stages.length || f.stages.some(function (s) { return c.stages.indexOf(s) > -1; });
      return okD && okS;
    }).sort(function (a, b) {
      var order = ['03', '07', '09', '10', '01', '02', '04', '05', '06', '08'];
      return order.indexOf(a.id) - order.indexOf(b.id);
    });
  }
  function renderCases() {
    var U = PF.caseUI, vis = visibleCases(), f = state.filters;
    var dchips = Object.keys(U.domains).map(function (k) { return '<button class="fchip" data-action="filter-domain" data-k="' + k + '" aria-pressed="' + (f.domains.indexOf(k) > -1) + '">' + esc(t(U.domains[k])) + '</button>'; }).join('');
    var schips = Object.keys(U.stages).map(function (k) { return '<button class="fchip" data-action="filter-stage" data-k="' + k + '" aria-pressed="' + (f.stages.indexOf(k) > -1) + '" title="' + esc(t(U.stageHelp[k])) + '">' + esc(t(U.stages[k])) + '</button>'; }).join('');
    var any = f.domains.length || f.stages.length;
    var filters = '<div class="case-tools"><div class="case-tools-top">' +
      '<span class="fcount" role="status" aria-live="polite">' + (any ? tr('Filtro ativo · ', 'Filters active · ') : tr('Todos os cases · ', 'All cases · ')) + vis.length + ' / ' + PF.cases.length + '</span>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="clear-filters" aria-pressed="' + !any + '">' + tr('Mostrar todos', 'Show all') + '</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="toggle-filters" aria-expanded="' + state.filterOpen + '" aria-controls="case-filters">' + tr('Filtrar cases', 'Filter cases') + '</button></div>' +
      '<div class="filters" id="case-filters"' + (state.filterOpen ? '' : ' hidden') + '><div><div class="fgroup-t" id="fd">' + esc(t(U.filtersT)) + '</div><div class="fchips" role="group" aria-labelledby="fd">' + dchips + '</div></div>' +
      '<div><div class="fgroup-t" id="fs">' + esc(t(U.stageFiltersT)) + '</div><div class="fchips" role="group" aria-labelledby="fs">' + schips + '</div></div></div></div>';
    var grid = vis.length ? '<div class="case-grid">' + vis.map(function (c) {
      return '<article class="card case-card' + (c.spotlight ? ' spot' : '') + '"><div class="case-top"><span class="case-id">CASE ' + c.id + '</span>' + badge(c.stages[0]) + '</div>' +
        '<h3>' + esc(t(c.title)) + '</h3>' + (c.conf ? PF.confHtml(state.lang, true) : '') + '<p class="problem">' + esc(t(c.short)) + '</p>' +
        '<dl class="case-snapshot"><div><dt>' + tr('Solução', 'Solution') + '</dt><dd>' + esc(firstSentence(c.solution)) + '</dd></div>' +
        '<div><dt>' + tr('Minha contribuição', 'My contribution') + '</dt><dd>' + esc(firstSentence(c.contrib)) + '</dd></div></dl>' +
        '<div class="case-metric"><small>' + esc(t(U.outcome)) + ' · ' + esc(t(U.stages[c.stages[0]])) + '</small>' + esc(t(c.metric)) + '</div>' +
        '<ul class="chips">' + c.skills.slice(0, 4).map(function (s) { return '<li class="chip">' + esc(t(s)) + '</li>'; }).join('') + '</ul>' +
        '<div class="case-foot"><span class="dom-tags">' + c.domains.map(function (d) { return esc(t(U.domains[d])); }).join(' · ') + '</span><button class="btn btn-dark btn-sm" data-action="open-case" data-id="' + c.id + '" aria-label="' + esc(t(U.open) + ' ' + c.id + ': ' + t(c.title)) + '">' + esc(t(U.open)) + ' →</button>' + (c.labs.length ? '<button class="lnk-test" data-action="open-case" data-jump="1" data-id="' + c.id + '" aria-label="' + esc((state.lang === 'pt' ? 'Testar a simulação do case ' : 'Try the simulation for case ') + c.id) + '">' + esc(state.lang === 'pt' ? 'Testar a simulação' : 'Try the simulation') + ' →</button>' : '') + '</div></article>';
    }).join('') + '</div>' : '<div class="empty">' + esc(t(U.empty)) + '</div>';
    $('#cases-root').innerHTML = head('cases', '01') + filters + grid;
  }

  /* ------------------------------------------------------------- lab section */
  function renderLabSection() {
    var u = PF.ui.sections.lab;
    $('#lab-root').innerHTML = '<div class="lab-gateway">' +
      '<div><span class="kicker">05</span><h2 id="t-lab">' + esc(t(u.t)) + '</h2><p>' + esc(tr(
        'Explore simulações de decisões reais de negócio, da priorização de demandas ao cálculo de ROI. Os dados são fictícios.',
        'Explore simulations of real business decisions, from demand prioritization to ROI. All data is fictional.')) + '</p></div>' +
      '<button type="button" class="btn btn-dark" data-action="toggle-lab-page" aria-controls="lab-body"></button></div>' +
      '<div id="lab-body" hidden></div>';
    setLabExpanded(state.labExpanded);
  }

  function setLabExpanded(open) {
    state.labExpanded = open;
    var b = $('#lab-body'), control = $('[data-action="toggle-lab-page"]');
    control.setAttribute('aria-expanded', String(open));
    control.textContent = open ? tr('Fechar simulações', 'Close simulations') : tr('Explorar simulações', 'Explore simulations');
    b.hidden = !open;
    if (open && !b.__bound) window.Lab.mount(b, state.lang);
  }

  /* ----------------------------------------------------------------- method */
  function renderMethod() {
    var U = PF.methodUI, prob = PF.problems.filter(function (p) { return p.id === state.method.problem; })[0];
    var steps = '<ol class="steps">' + PF.method.map(function (s) {
      var open = !!state.method.open[s.n], hl = prob.steps.indexOf(s.n) > -1;
      return '<li class="step ' + (hl ? 'hl' : 'dim') + '"><button class="step-btn" data-action="method-step" data-n="' + s.n + '" aria-expanded="' + open + '"><span class="step-n">' + s.n + '</span><span><span class="step-t">' + esc(t(s.t)) + '</span><span class="step-p" style="display:' + (open ? 'block' : 'none') + '">' + esc(t(s.p)) + '</span><span class="art" style="display:' + (open ? 'block' : 'none') + '">' + esc(t(U.artifacts)) + ': ' + esc(t(s.a)) + '</span></span></button></li>';
    }).join('') + '</ol>';
    var sel = '<div class="selector"><h3>' + esc(t(U.selT)) + '</h3><p style="color:#b5c3de">' + esc(t(U.selS)) + '</p><div class="sel-row" role="group" aria-label="' + esc(t(U.selT)) + '">' +
      PF.problems.map(function (p) { return '<button class="fchip" data-action="method-problem" data-id="' + p.id + '" aria-pressed="' + (p.id === prob.id) + '">' + esc(t(p.t)) + '</button>'; }).join('') + '</div>' +
      '<div class="sel-out" aria-live="polite"><h4>' + esc(t(U.emph)) + '</h4><p>' + prob.steps.map(function (n) { return n + ' · ' + t(PF.method[n - 1].t); }).join(' → ') + '</p><h4>' + esc(t(U.approach)) + '</h4><p>' + esc(t(prob.a)) + '</p><h4>' + esc(t(U.tooling)) + '</h4><p>' + esc(prob.tools) + '</p><h4>' + esc(t(U.evidence)) + '</h4><p><button class="btn btn-ghost btn-sm" data-action="open-case" data-id="' + prob.ev.replace('case-', '') + '">Case ' + prob.ev.replace('case-', '') + ' →</button></p></div></div>';
    $('#method-root').innerHTML = head('method', '06') + '<p class="msg">' + esc(t(U.msg)) + '</p><h3>' + esc(t(U.stepsT)) + '</h3><p style="color:#b5c3de">' + esc(t(U.stepsS)) + '</p>' + steps + sel +
      '<h3 style="margin-top:40px">' + esc(t(U.principlesT)) + '</h3><ol class="principles">' + U.principles.map(function (p) { return '<li>' + esc(t(p)) + '</li>'; }).join('') + '</ol>';
  }

  /* ------------------------------------------------------------ credentials */
  function renderCreds() {
    var U = PF.credUI;
    $('#creds-root').innerHTML = head('creds', '07') + '<div class="cred-note">' + esc(t(U.note)) + '</div>' +
      '<div class="cred-legend" aria-label="' + esc(t(U.legend)) + '">' + Object.keys(U.status).map(function (k) { return '<span class="badge b-' + k + '">' + esc(t(U.status[k])) + '</span>'; }).join('') + '</div>' +
      '<div class="cred-grid">' + PF.creds.map(function (g) {
        return '<div class="card cred"><h3>' + esc(t(g.c)) + '</h3><ul>' + g.items.map(function (i) { return '<li><span class="cred-n">' + esc(t(i.n)) + (i.o ? '<small>' + esc(i.o) + '</small>' : '') + '</span><span class="badge b-' + i.s + '">' + esc(t(U.status[i.s])) + '</span></li>'; }).join('') + '</ul></div>';
      }).join('') + '<div class="card cred langs"><h3>' + esc(t(U.langT)) + '</h3><ul>' + PF.languages.map(function (l) { return '<li><b>' + esc(t(l.n)) + '</b><span>' + esc(t(l.l)) + '</span></li>'; }).join('') + '</ul></div></div>';
  }

  /* ---------------------------------------------------------------- contact */
  function renderContact() {
    var C = PF.contact;
    $('#contact-root').innerHTML = head('contact', '08') +
      '<div class="card contact-card"><div><h3>' + esc(t(C.t)) + '</h3><p style="color:var(--muted);margin:0">' + esc(t(C.loc)) + '</p></div><div class="contact-rows">' +
      '<div class="contact-row"><b>E-mail</b><a href="mailto:' + C.email + '">' + C.email + '</a><button class="btn btn-ghost btn-sm" data-action="copy-email">' + esc(t(C.copy)) + '</button></div>' +
      '<div class="contact-row"><b>LinkedIn</b><a href="' + C.linkedin + '" target="_blank" rel="noopener">linkedin.com/in/bruno-queiroz-281125125</a></div>' +
      '<div class="contact-row"><b>CV</b><a class="btn btn-dark btn-sm" href="' + C.cv + '" target="_blank" rel="noopener">' + esc(t(C.cvLabel)) + '</a></div></div></div>';
  }
  function renderFooter() {
    var F = PF.ui.footer;
    $('#footer-root').innerHTML = '<p><b>' + F.v + '</b></p><p>' + esc(t(F.a)) + '</p><p>' + esc(t(F.b)) + '</p>';
  }

  /* ------------------------------------------------------------------ modal */
  function focusables() {
    return $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', modalEl.firstElementChild).filter(function (e) { return e.offsetParent !== null; });
  }
  function showModal() {
    pagePosition = { x: window.scrollX, y: window.scrollY };
    focusKey = keyOf(lastFocus);
    document.body.style.setProperty('--modal-scroll-top', '-' + pagePosition.y + 'px');
    document.body.classList.add('modal-open');
    ['.site-header', '#menu-panel', '#main', '.site-footer', '.skip-link'].forEach(function (sel) { $(sel).inert = true; });
    modalEl.classList.add('open');
    modalEl.firstElementChild.setAttribute('aria-hidden', 'false');
    $('#m-title').focus({ preventScroll: true });
  }
  function restorePosition(pos) {
    if (pos) window.scrollTo({ left: pos.x, top: pos.y, behavior: 'instant' });
  }
  function hideModal() {
    var pos = pagePosition;
    modalEl.classList.remove('open');
    document.body.classList.remove('modal-open');
    document.body.style.removeProperty('--modal-scroll-top');
    ['.site-header', '#menu-panel', '#main', '.site-footer', '.skip-link'].forEach(function (sel) { $(sel).inert = false; });
    if (window.Lab) window.Lab.release();
    clearInterval(flowTimer);
    modalEl.innerHTML = '';
    state.openCase = null; state.labOpen = null; aboutOpen = false;
    if (lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus({ preventScroll: true });
    else if (focusKey) refocus(focusKey);
    restorePosition(pos);
    lastFocus = null; focusKey = null; pagePosition = null;
  }

  function renderModal() {
    var b0 = $('.modal-body', modalEl), sy = b0 ? b0.scrollTop : 0;
    if (window.Lab) window.Lab.release();
    renderModalCore();
    if (window.Lab && state.labOpen && !aboutOpen) { var h0 = $('#lab-embed-' + state.labOpen); if (h0) window.Lab.embed(h0, state.labOpen, state.lang); }
    var b1 = $('.modal-body', modalEl); if (b1 && sy) b1.scrollTop = sy;
  }
  function renderModalCore() {
    var U = PF.caseUI;
    if (aboutOpen) {
      var h = PF.ui.hero;
      modalEl.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title"><div class="modal-head"><div><h2 id="m-title" tabindex="-1">' + esc(t(h.aboutTitle)) + '</h2></div><div class="modal-tools"><div class="lang-switch" role="group" aria-label="' + esc(t(PF.ui.langLabel)) + '"><button type="button" data-lang="en" aria-pressed="' + (state.lang === 'en') + '" lang="en">EN</button><button type="button" data-lang="pt" aria-pressed="' + (state.lang === 'pt') + '" lang="pt">PT</button></div><button class="modal-x" data-action="modal-close" aria-label="' + esc(t(PF.ui.closeWindow)) + '">✕ <span>' + esc(t(PF.ui.close)) + '</span></button></div></div><div class="modal-body">' +
        h.about.map(function (p) { return '<p>' + esc(t(p)) + '</p>'; }).join('') + '</div></div>';
      return;
    }
    var c = caseById(state.openCase); if (!c) return;
    var V = PF.viz[c.id] || {}, X = PF.viz.ui, pt = state.lang === 'pt';
    var idx = PF.cases.indexOf(c), prev = PF.cases[idx - 1], next = PF.cases[idx + 1];
    var S = U.sections, tt = function (o) { return esc(t(o)); };
    function first(s) { s = String(s); if (/\n/.test(s)) s = s.split('\n')[0]; var m = /^(.{40,}?[.!?])(\s|$)/.exec(s); return m ? m[1] : s; }
    function fmt(s) {
      var lines = String(s).split('\n'), out = '', ul = '';
      lines.forEach(function (ln) { if (/^•\s/.test(ln)) ul += '<li>' + esc(ln.replace(/^•\s/, '')) + '</li>'; else { if (ul) { out += '<ul>' + ul + '</ul>'; ul = ''; } if (ln.trim()) out += '<p>' + esc(ln) + '</p>'; } });
      if (ul) out += '<ul>' + ul + '</ul>';
      return out;
    }
    function row(label, html, cls) { return '<div class="cv-row' + (cls ? ' ' + cls : '') + '"><div class="cv-label">' + esc(label) + '</div><div class="cv-text">' + html + '</div></div>'; }
    var dom = c.domains.slice(0, 2).map(function (d) { return t(U.domains[d]); }).join(' · ');
    /* summary card */
    var sum = '<div class="cv-summary" role="group" aria-label="' + esc(t(X.summary.p)) + '">' +
      [[X.summary.p, esc(first(t(c.challenge)))], [X.summary.c, esc(first(t(c.contrib)))], [X.summary.o, esc(t(c.metric)) + ' <span class="cv-badges inline">' + c.stages.map(badge).join('') + '</span>'], [X.summary.r, V.rel ? tt(V.rel) : '']].map(function (r) { return '<div class="cv-srow"><b>' + esc(t(r[0])) + '</b><span>' + r[1] + '</span></div>'; }).join('') + '</div>';
    /* flow */
    var flow = '';
    if (V.flow) {
      flow = '<div class="cv-flow-wrap"><div class="cv-flow" id="cv-flow" data-hl="' + V.hl + '">' + V.flow.map(function (n, i) { return (i ? '<span class="cv-arrow" aria-hidden="true">→</span>' : '') + '<span class="cv-node' + (i === V.hl ? ' hl' : '') + '" data-i="' + i + '">' + (typeof n === 'string' ? esc(n) : tt(n)) + '</span>'; }).join('') + '</div>' +
        '<button type="button" class="cv-play" data-action="flow-play">▶ ' + (pt ? 'Ver funcionando' : 'Watch it work') + '</button></div>';
    }
    var call = V.call ? '<div class="cv-callout">' + tt(V.call) + (V.callLink ? ' <button type="button" class="cv-xlink" data-action="nav-case" data-id="' + V.callLink + '">Case ' + V.callLink + ' →</button>' : '') + '</div>' : '';
    var layers = '';
    if (V.layers) {
      layers = V.layers.map(function (l, i) { return (i ? '<div class="cv-down" aria-hidden="true">↓</div>' : '') + '<div class="cv-layer ly-' + l.k + '"><div class="cv-layer-h"><b>' + tt(l.t) + '</b><span>' + tt(l.d) + '</span></div>' + l.rows.map(function (r) { return '<div class="cv-lrow"><b>' + tt(r[0]) + '</b><span>' + tt(r[1]) + '</span></div>'; }).join('') + '</div>'; }).join('');
    }
    var steps = '';
    if (V.steps) {
      steps = '<div class="cv-steps">' + V.steps.map(function (s, i) { return '<div class="cv-step"><small>' + (i + 1) + '</small><b>' + tt(s[0]) + '</b><p>' + tt(s[1]) + '</p><span class="tchip t-' + s[2] + '">' + tt(s[3]) + '</span></div>'; }).join('') + '</div>';
    }
    /* trust cards */
    var trust = '<div class="cv-trust">' + c.trust.map(function (x) { return '<div class="cv-tcard"><span class="tchip t-' + x[0] + '">' + esc(t(U.trust[x[0]])) + '</span><p>' + esc(t(x[1])) + '</p></div>'; }).join('') + '</div>';
    /* sub-cases explorer (case 05) */
    var sub = '';
    if (c.sub) {
      var sid = state.sub[c.id] || c.sub[0].id, sc = c.sub.filter(function (x) { return x.id === sid; })[0];
      sub = '<div class="subtabs" role="group" aria-label="' + esc(t(X.subT)) + '">' + c.sub.map(function (x) { return '<button class="fchip" data-action="sub" data-id="' + x.id + '" aria-pressed="' + (x.id === sid) + '">' + esc(t(x.t)) + '</button>'; }).join('') + '</div>' +
        '<div class="sub-card"><h3 style="margin:0">' + esc(t(sc.t)) + '</h3><ul class="chips" style="margin-top:8px"><li class="chip">' + esc(t(sc.area)) + '</li><li class="chip">' + esc(t(sc.mode)) + '</li><li class="chip">' + esc(sc.sys) + '</li></ul><dl>' +
        '<div><dt>' + (pt ? 'Problema' : 'Problem') + '</dt><dd>' + esc(t(sc.problem)) + '</dd></div><div><dt>' + (pt ? 'O que a automação faz' : 'What the bot does') + '</dt><dd>' + esc(t(sc.does)) + '</dd></div><div><dt>' + (pt ? 'Exceções' : 'Exceptions') + '</dt><dd>' + esc(t(sc.exc)) + '</dd></div><div><dt>' + (pt ? 'Governança' : 'Governance') + '</dt><dd>' + esc(t(sc.gov)) + '</dd></div></dl></div>';
    }
    /* test section */
    var test = '';
    if (c.labs.length) {
      var cur = state.labOpen || c.labs[0];
      test = '<section class="cv-test" id="cv-test" aria-labelledby="cv-test-h"><p class="cv-eyebrow" id="cv-test-h">' + tt(X.test) + '</p>' +
        (c.labs.length > 1 ? '<div class="seg" role="group" aria-label="' + esc(t(U.lab)) + '">' + c.labs.map(function (l) { return '<button data-action="pick-lab" data-id="' + l + '" aria-pressed="' + (l === cur) + '">' + esc(t(window.Lab.title(l))) + '</button>'; }).join('') + '</div>' : '<h3 class="cv-test-t">' + esc(t(window.Lab.title(cur))) + '</h3>') +
        '<div class="lab-embed" id="lab-embed-' + cur + '"></div></section>';
    }
    var tn = 0, deepHtml = t(c.deep).replace(/<h4/g, '<h3').replace(/<\/h4>/g, '</h3>').replace(/<div class="tbl">/g, function () { tn++; return '<div class="tbl" tabindex="0" role="region" aria-label="' + (pt ? 'Tabela ' : 'Table ') + tn + '">'; });
    var deepOpen = !!state.deepOpen;
    var body = '<div class="cv-wrap">' +
      '<p class="cv-eyebrow">CASE ' + c.id + ' · ' + esc(dom.toUpperCase()) + (c.experience ? ' · ' + esc(t(U.type.exp)).toUpperCase() : '') + '</p>' +
      '<h2 id="m-title" class="cv-title" tabindex="-1">' + esc(t(c.title)) + '</h2>' +
      '<p class="cv-lead">' + esc(t(c.short)) + '</p>' + (c.conf ? PF.confHtml(state.lang) : '') +
      (V.quote ? '<blockquote class="cv-quote">' + tt(V.quote) + '</blockquote>' : '') +
      sum + (V.kpis ? '<div class="cv-kpis" role="list">' + V.kpis.map(function (k, i) { return '<div class="cv-kpi" role="listitem" style="--i:' + i + '"><b>' + esc(t(k.v)) + '</b><span>' + esc(t(k.l)) + '</span></div>'; }).join('') + '</div>' : '') +
      row(t(S.ctx), fmt(t(c.ctx))) +
      row(t(S.challenge), fmt(t(c.challenge))) +
      row(t(S.analysis), fmt(t(c.analysis))) +
      row(t(S.contrib), fmt(t(c.contrib))) +
      (V.layers ? row(pt ? 'Como foi desenhado' : 'How it is designed', layers) : '') +
      row(t(S.decisions), fmt(t(c.decisions))) +
      row(t(S.solution), fmt(t(c.solution))) +
      (V.flow ? row(t(V.flowT || X.how), flow + call) : (call ? row(t(X.key), call) : '')) +
      (V.vis ? row(t(V.vis.t), PF.visHtml(V.vis.k, state.lang)) : '') +
      (sub ? row(t(X.subT), sub) : '') +
      (V.steps ? row(t(V.stepsT), steps) : '') +
      row(t(X.status), trust) +
      test +
      row(t(S.impact), fmt(t(c.impact))) +
      row(t(S.lessons), fmt(t(c.lessons))) +
      '<div class="cv-deep"><button type="button" class="cv-deep-btn" data-action="deep-toggle" aria-expanded="' + deepOpen + '" aria-controls="cv-deep-body"><span>' + tt(X.deepT) + '</span><i aria-hidden="true">' + (deepOpen ? '−' : '+') + '</i></button>' +
      '<div class="deep" id="cv-deep-body"' + (deepOpen ? '' : ' hidden') + '>' + deepHtml + '</div></div>' +
      (V.related ? row(t(X.relatedT), '<div class="cv-rel">' + V.related.map(function (id) { var rc = caseById(id); return rc ? '<button type="button" class="cv-relcard" data-action="nav-case" data-id="' + id + '"><small>CASE ' + id + '</small><b>' + esc(t(rc.title)) + '</b></button>' : ''; }).join('') + '</div>') : '') +
      '<div class="cv-end"><button type="button" class="cv-copy" data-action="copy-link" data-id="' + c.id + '">' + (state.lang === 'pt' ? 'Copiar link do case' : 'Copy case link') + '</button><span class="cv-copied" role="status" aria-live="polite"></span><button class="cv-close big" data-action="modal-close">' + tt(X.closeBig) + '</button><div class="cv-pn">' + (prev ? '<button class="btn btn-ghost btn-sm" data-action="nav-case" data-id="' + prev.id + '">← ' + esc(t(U.prev)) + '</button>' : '') + (next ? '<button class="btn btn-ghost btn-sm" data-action="nav-case" data-id="' + next.id + '">' + esc(t(U.next)) + ' →</button>' : '') + '</div></div></div>';
    modalEl.innerHTML = '<div class="modal cv" role="dialog" aria-modal="true" aria-labelledby="m-title">' +
      '<div class="cv-bar"><button class="cv-close" data-action="modal-close" aria-label="' + esc(t(PF.ui.closeWindow)) + '">' + tt(X.close) + '</button>' +
      '<span class="cv-crumb">CASE ' + c.id + ' · ' + esc(t(c.title)) + '</span>' +
      '<div class="modal-tools"><div class="lang-switch" role="group" aria-label="' + esc(t(PF.ui.langLabel)) + '"><button type="button" data-lang="en" aria-pressed="' + (state.lang === 'en') + '" lang="en">EN</button><button type="button" data-lang="pt" aria-pressed="' + (state.lang === 'pt') + '" lang="pt">PT</button></div>' +
      (c.labs.length ? '<button type="button" class="cv-jump" data-action="jump-test">' + tt(X.jump) + ' ↓</button>' : '') + '</div></div>' +
      '<div class="modal-body" id="panel-story" tabindex="0">' + body + '</div></div>';
  }
  var flowTimer = null;
  function flowPlay() {
    var fl = $('#cv-flow', modalEl); if (!fl) return;
    var nodes = Array.prototype.slice.call(fl.querySelectorAll('.cv-node')); clearInterval(flowTimer);
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    nodes.forEach(function (n) { n.classList.remove('on', 'done'); });
    if (reduce) { nodes.forEach(function (n) { n.classList.add('done'); }); return; }
    var i = 0;
    flowTimer = setInterval(function () {
      nodes.forEach(function (n, k) { n.classList.toggle('on', k === i); n.classList.toggle('done', k < i); });
      i++; if (i > nodes.length) { clearInterval(flowTimer); nodes.forEach(function (n) { n.classList.remove('on'); n.classList.add('done'); }); }
    }, 650);
  }
  function openCase(id, trigger, fromPop, keepTab) {
    if (!caseById(id)) return;
    if (!fromPop && !modalEl.classList.contains('open')) directEntry = false;
    if (!modalEl.classList.contains('open')) lastFocus = trigger || document.activeElement;
    var wasOpen = modalEl.classList.contains('open');
    state.openCase = id; aboutOpen = false; state.deepOpen = false; state.labOpen = (caseById(id).labs || [])[0] || null;
    state.tab = 'story';
    renderModal();
    if (!wasOpen) showModal(); else { $('#m-title').focus({ preventScroll: true }); }
    if (!fromPop) {
      if (wasOpen) history.replaceState(history.state && history.state.m ? { m: id } : null, '', '#case-' + id);
      else history.pushState({ m: id }, '', '#case-' + id);
    }
    $('.modal-body', modalEl).scrollTop = 0;
  }
  function caseUrl(id) { return location.origin + location.pathname + '#case-' + id; }
  function copyCaseLink(id, btn) {
    var url = caseUrl(id), note = btn.parentNode.querySelector('.cv-copied');
    function done(okk) { if (note) { note.textContent = okk ? (state.lang === 'pt' ? 'Link copiado' : 'Link copied') : (state.lang === 'pt' ? 'Não foi possível copiar: ' + url : 'Could not copy: ' + url); clearTimeout(done.t); done.t = setTimeout(function () { note.textContent = ''; }, 3500); } }
    function fallback() { var ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); var okk = false; try { okk = document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); btn.focus({ preventScroll: true }); done(okk); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { done(true); }, fallback); else fallback();
  }
  function openAbout(trigger) {
    lastFocus = trigger || document.activeElement; aboutOpen = true; state.openCase = null;
    renderModal(); showModal();
  }
  var directEntry = false;
  function closeModal(fromPop) {
    if (!modalEl.classList.contains('open')) return;
    if (closingHistory && !fromPop) return;
    var hadHistory = history.state && history.state.m, wasCase = !!state.openCase;
    if (directEntry && wasCase) {
      directEntry = false;
      hideModal();
      if (!fromPop) {
        history.replaceState(null, '', '#cases');
        scrollToId('cases', 'instant');
        $('#t-cases').setAttribute('tabindex', '-1');
        $('#t-cases').focus({ preventScroll: true });
      }
      return;
    }
    if (!fromPop && wasCase && hadHistory) {
      // Keep the backdrop in place until browser Back has actually changed the URL.
      closingHistory = true;
      history.back();
      return;
    }
    hideModal();
  }
  function route(initial) {
    var m = /^#case-(\d\d)$/.exec(location.hash);
    if (m && caseById(m[1])) {
      if (initial || (!modalEl.classList.contains('open') && !(history.state && history.state.m))) directEntry = true;
      openCase(m[1], null, true);
    } else if (modalEl.classList.contains('open') && !aboutOpen) closeModal(true);
    else if (initial && location.hash && $(location.hash)) { /* native anchor handles it */ }
  }

  /* ------------------------------------------------------------------ events */
  function scrollToId(id, behavior) {
    var el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: behavior || 'smooth', block: 'start' });
  }
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-action]');
      if (a) { handleAction(a, e); return; }
      var lang = e.target.closest('.lang-switch button');
      if (lang) {
        var selected = lang.dataset.lang, inDialog = modalEl.contains(lang);
        store('bq.language-choice', selected);
        var explicit = new URL(location.href);
        if (/^(en|pt)$/.test(explicit.searchParams.get('lang') || '')) {
          explicit.searchParams.set('lang', selected);
          history.replaceState(history.state, '', explicit);
        }
        setLang(selected);
        var replacement = $('.lang-switch button[data-lang="' + selected + '"]', inDialog ? modalEl : $('.site-header'));
        if (replacement) replacement.focus({ preventScroll: true });
        return;
      }
      if (e.target === modalEl) { closeModal(); return; }
      var nav = e.target.closest('a[href^="#"]');
      if (nav) { $('#menu-panel').classList.remove('open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); }
    });
    $('#menu-btn').addEventListener('click', function () {
      var p = $('#menu-panel'), open = !p.classList.contains('open');
      p.classList.toggle('open', open); this.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (modalEl.classList.contains('open')) { e.preventDefault(); closeModal(); }
        else if ($('#menu-panel').classList.contains('open')) { $('#menu-panel').classList.remove('open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); $('#menu-btn').focus(); }
        return;
      }
      if (modalEl.classList.contains('open') && e.key === 'Tab') {
        var f = focusables(); if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (!modalEl.firstElementChild.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && (document.activeElement === first || document.activeElement.id === 'm-title')) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      var tab = e.target.closest && e.target.closest('[role="tab"]');
      if (tab && tab.closest('.modal-tabs') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        state.tab = state.tab === 'story' ? 'deep' : 'story'; renderModal(); $('#tab-' + state.tab).focus();
      }
      var pt = e.target.closest && e.target.closest('.pt');
      if (pt && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); handleAction(pt, e); }
    });
    history.scrollRestoration = 'manual';
    window.addEventListener('popstate', function () {
      closingHistory = false;
      route(false);
    });
  }

  function handleAction(el, e) {
    var act = el.dataset.action, id = el.dataset.id, k = el.dataset.k, v = el.dataset.v, n = el.dataset.n;
    var key = keyOf(el);
    switch (act) {
      case 'about': openAbout(el); break;
      case 'open-case': openCase(id, el); if (el.dataset.jump) { setTimeout(function () { var tb = $('#cv-test', modalEl), mb = $('.modal-body', modalEl); if (tb && mb) mb.scrollTo({ top: mb.scrollTop + tb.getBoundingClientRect().top - mb.getBoundingClientRect().top - 12 }); }, 60); } break;
      case 'nav-case': openCase(id, null, false, false); break;
      case 'modal-close': closeModal(); break;
      case 'copy-link': copyCaseLink(id, el); break;
      case 'modal-tab': state.tab = id; renderModal(); $('#tab-' + id).focus(); $('.modal-body', modalEl).scrollTop = 0; break;
      case 'sub': state.sub[state.openCase] = id; renderModal(); refocus(key, modalEl); break;
      case 'pick-lab': state.labOpen = id; renderModal(); refocus(key, modalEl); break;
      case 'deep-toggle': state.deepOpen = !state.deepOpen; renderModal(); refocus(key, modalEl); break;
      case 'jump-test': { var tb = $('#cv-test', modalEl), mb2 = $('.modal-body', modalEl); if (tb) mb2.scrollTo({ top: mb2.scrollTop + tb.getBoundingClientRect().top - mb2.getBoundingClientRect().top - 12, behavior: 'smooth' }); break; }
      case 'flow-play': flowPlay(); break;
      case 'toggle-lab-old': state.labOpen = state.labOpen === id ? null : id; renderModal(); refocus(key, modalEl); if (state.labOpen) { var eb = $('#lab-embed-' + id, modalEl); if (eb) { var mb = $('.modal-body', modalEl), bt = eb.getBoundingClientRect().top - mb.getBoundingClientRect().top; if (bt > mb.clientHeight * 0.5 || bt < 0) mb.scrollTo({ top: mb.scrollTop + bt - 70, behavior: 'smooth' }); } } break;
      case 'toggle-tl': state.exp[id] = !state.exp[id]; renderJourney(); refocus(key, $('#journey-root')); break;
      case 'toggle-pillar': state.pil[id] = !state.pil[id]; renderExpertise(); refocus(key, $('#expertise-root')); break;
      case 'order': state.order = v; renderJourney(); refocus(key, $('#journey-root')); break;
      case 'geo': state.geo = id; renderJourney(); refocus(key, $('#journey-root')); break;
      case 'toggle-filters':
      case 'filter-domain':
      case 'filter-stage':
      case 'clear-filters':
        var currentPos = { x: scrollX, y: scrollY };
        if (act === 'toggle-filters') state.filterOpen = !state.filterOpen;
        if (act === 'filter-domain') toggleIn(state.filters.domains, k);
        if (act === 'filter-stage') toggleIn(state.filters.stages, k);
        if (act === 'clear-filters') { state.filters.domains = []; state.filters.stages = []; }
        renderCases(); refocus(key, $('#cases-root')); restorePosition(currentPos);
        break;
      case 'method-step': state.method.open[n] = !state.method.open[n]; renderMethod(); refocus(key, $('#method-root')); break;
      case 'method-problem': state.method.problem = id; renderMethod(); refocus(key, $('#method-root')); break;
      case 'goto-journey':
        state.exp[id] = true; renderJourney(); history.replaceState(null, '', '#journey'); scrollToId('tl-' + id); break;
      case 'toggle-lab-page': setLabExpanded(!state.labExpanded); break;
      case 'goto-lab':
        setLabExpanded(true); window.Lab.show(id);
        history.replaceState(null, '', '#lab'); scrollToId('lab');
        var selectedLab = $('#lab-body [role="tab"][aria-selected="true"]');
        if (selectedLab) selectedLab.focus({ preventScroll: true });
        break;
      case 'copy-email': copyEmail(); break;
    }
  }
  function toggleIn(arr, v) { var i = arr.indexOf(v); if (i > -1) arr.splice(i, 1); else arr.push(v); }
  function toast(msg) {
    var d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg; document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2200);
  }
  function copyEmail() {
    var C = PF.contact;
    function done() { toast(t(C.copied)); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(C.email).then(done, function () { fallback(); });
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = C.email; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) { } ta.remove(); done();
    }
  }

  /* ---------------------------------------------------------------- scroll spy */
  function scrollSpy() {
    var secs = NAV.map(function (k) { return document.getElementById(k); }).filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.id;
          $$('[data-nav]').forEach(function (a) { if (a.dataset.nav === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    secs.forEach(function (s) { io.observe(s); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.PFApp = { setLang: setLang, state: state };
})();
