/* v2.1 — original, generic animated visuals (HTML/CSS/SVG only; reduced-motion safe via CSS).
   Nothing here depicts real equipment, parameters, data or proprietary architecture. */
(function () {
  'use strict';
  var PF = window.PF;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tt(o, lang) { return o[lang] || o.en; }

  var MAT = {
    impl: { pt: 'Implementado', en: 'Implemented' },
    script: { pt: 'Scripts desenvolvidos', en: 'Scripts developed' },
    work: { pt: 'Processo funcional', en: 'Working process' },
    dev: { pt: 'Em desenvolvimento', en: 'In development' },
    future: { pt: 'Evolução futura', en: 'Future evolution' }
  };

  function pipe(lang) {
    var N = [
      ['impl', 'GitHub', { pt: 'Fonte única de verdade', en: 'Single source of truth' }],
      ['script', 'Python', { pt: 'Detecção de mudanças, JSON e atualização do Excel', en: 'Change detection, JSON and Excel update' }],
      ['script', 'JSON / Excel', { pt: 'Camada de dados estruturada', en: 'Structured data layer' }],
      ['work', 'HTML dashboard', { pt: 'Consome a camada de dados', en: 'Consumes the data layer' }],
      ['work', 'IIS', { pt: 'Hospeda apenas a aplicação HTML (VM, vSphere)', en: 'Hosts the HTML application only (VM, vSphere)' }],
      ['dev', 'Power BI', { pt: 'Outro consumidor da camada de dados; fora do IIS', en: 'A separate consumer of the data layer; not on IIS' }]
    ];
    var legend = ['impl', 'script', 'work', 'dev', 'future'].map(function (k) { return '<li><i class="vz-dot m-' + k + '"></i>' + esc(tt(MAT[k], lang)) + '</li>'; }).join('');
    return '<div class="vz vz-pipe" role="group" aria-label="' + (lang === 'pt' ? 'Maturidade por componente' : 'Maturity by component') + '">' +
      '<div class="vz-row">' + N.map(function (n, i) {
        return '<div class="vz-node m-' + n[0] + '" style="--d:' + (i * 0.9) + 's"><small aria-hidden="true">' + (i + 1) + '</small><b>' + esc(n[1]) + '</b><span>' + esc(tt(n[2], lang)) + '</span><em>' + esc(tt(MAT[n[0]], lang)) + '</em></div>';
      }).join('') + '</div>' +
      '<div class="vz-orch m-dev"><b>' + (lang === 'pt' ? 'Orquestração e publicação automática' : 'Orchestration & automatic publishing') + '</b><span>' + esc(tt(MAT.dev, lang)) + ' · ' + (lang === 'pt' ? 'ciclo completo ainda não é autônomo' : 'the full cycle is not autonomous yet') + '</span></div>' +
      '<ul class="vz-legend">' + legend + '</ul></div>';
  }

  function recon(lang) {
    var pt = lang === 'pt';
    var before = pt ? ['Extrair de fontes diferentes', 'Criar referência comum', 'Filtros, PROCV e tabelas dinâmicas', 'Investigar divergências manualmente', 'Meses sem solução adequada'] : ['Extract from different sources', 'Build a common reference', 'Filters, lookups and pivot tables', 'Investigate mismatches by hand', 'Months without an adequate solution'];
    var after = pt ? ['Duas extrações', 'Regras determinísticas', 'Um clique', 'Painel consolidado', 'Exceções para revisão humana'] : ['Two extractions', 'Deterministic rules', 'One click', 'Consolidated dashboard', 'Exceptions for human review'];
    return '<div class="vz vz-recon"><div class="vz-col vz-before"><p class="vz-h">' + (pt ? 'Antes' : 'Before') + '</p><ol>' + before.map(function (s, i) { return '<li style="--d:' + i * 0.6 + 's">' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
      '<div class="vz-mid" aria-hidden="true"><i></i></div>' +
      '<div class="vz-col vz-after"><p class="vz-h">' + (pt ? 'Depois' : 'After') + '</p><ol>' + after.map(function (s, i) { return '<li style="--d:' + i * 0.6 + 's"><s aria-hidden="true">✓</s>' + esc(s) + '</li>'; }).join('') + '</ol></div></div>';
  }

  function edge(lang) {
    var pt = lang === 'pt';
    var S = pt ? ['Equipamento', 'Sensores', 'Borda (local)', 'Machine learning', 'Insights', 'Limites validados'] : ['Equipment', 'Sensors', 'Edge (local)', 'Machine learning', 'Insights', 'Validated limits'];
    var svg = '<svg viewBox="0 0 760 210" role="img" aria-label="' + esc(pt ? 'Esquema conceitual e genérico: equipamento, sensores, computação na borda, machine learning, insights e ajustes dentro de limites validados' : 'Generic conceptual schematic: equipment, sensors, edge computing, machine learning, insights and adjustments within validated limits') + '" class="vz-svg">' +
      '<defs><marker id="vzA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#5a7aa8"/></marker></defs>' +
      /* equipment */
      '<g transform="translate(14,40)"><rect class="vz-s" x="0" y="20" width="96" height="88" rx="12"/><rect class="vz-s" x="14" y="0" width="68" height="26" rx="8"/><path class="vz-s" d="M96 64h26"/><circle class="vz-pulse" cx="48" cy="64" r="14"/><circle class="vz-f" cx="48" cy="64" r="6"/></g>' +
      /* sensor */
      '<g transform="translate(160,66)"><circle class="vz-s" cx="28" cy="28" r="22"/><circle class="vz-f" cx="28" cy="28" r="7"/><path class="vz-ray" d="M28 0v-8M56 28h8M28 56v8M0 28h-8"/></g>' +
      /* edge */
      '<g transform="translate(268,52)"><rect class="vz-s" x="0" y="0" width="92" height="64" rx="10"/><path class="vz-s" d="M14 18h64M14 32h64M14 46h40"/><circle class="vz-led" cx="78" cy="46" r="3.5"/></g>' +
      /* ml */
      '<g transform="translate(410,48)" class="vz-net"><circle cx="10" cy="14" r="6"/><circle cx="10" cy="46" r="6"/><circle cx="10" cy="78" r="6"/><circle cx="50" cy="30" r="6"/><circle cx="50" cy="62" r="6"/><circle cx="90" cy="46" r="6"/><path d="M16 14L44 30M16 46L44 30M16 46L44 62M16 78L44 62M16 14L44 62M56 30L84 46M56 62L84 46"/></g>' +
      /* insights */
      '<g transform="translate(548,62)"><rect class="vz-bar b1" x="0" y="30" width="16" height="30" rx="3"/><rect class="vz-bar b2" x="24" y="14" width="16" height="46" rx="3"/><rect class="vz-bar b3" x="48" y="38" width="16" height="22" rx="3"/><path class="vz-s" d="M-6 66h76"/></g>' +
      /* validated gate */
      '<g transform="translate(650,50)"><path class="vz-shield" d="M40 0l36 12v34c0 24-16 40-36 50C20 86 4 70 4 46V12z"/><path class="vz-ok" d="M24 46l12 12 22-26"/></g>' +
      /* arrows */
      ['M128 104H156', 'M236 94H264', 'M364 84H404', 'M508 92H540', 'M624 92H646'].map(function (d) { return '<path class="vz-flow" d="' + d + '" marker-end="url(#vzA)"/>'; }).join('') +
      S.map(function (s, i) { return '<text class="vz-t" x="' + [62, 188, 314, 456, 584, 688][i] + '" y="186" text-anchor="middle">' + esc(s) + '</text>'; }).join('') + '</svg>';
    var chips = pt ? ['Inferência local', 'Aprendizado offline', 'Atualização deliberada', 'Parâmetros dentro de limites'] : ['Local inference', 'Offline learning', 'Deliberate update', 'Bounded parameters'];
    return '<div class="vz vz-edge" tabindex="0" role="region" aria-label="' + esc(pt ? 'Esquema conceitual (rolável)' : 'Conceptual schematic (scrollable)') + '">' + svg + '<ul class="vz-chips">' + chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
      '<p class="vz-note">' + (pt ? 'Ilustração genérica e original; não representa nenhum equipamento, arquitetura ou dado real.' : 'Generic, original illustration; it does not represent any real equipment, architecture or data.') + '</p></div>';
  }

  PF.visHtml = function (kind, lang) { return ({ pipe: pipe, recon: recon, edge: edge }[kind] || function () { return ''; })(lang); };

  PF.e2eHtml = function (lang) {
    var E = PF.ui.e2e;
    return '<div class="e2e" role="group" aria-label="' + esc(tt(E.t, lang)) + '"><div class="e2e-line" aria-hidden="true"><i></i></div><ol>' + E.steps.map(function (s, i) {
      return '<li style="--i:' + i + '"><span class="e2e-n" aria-hidden="true">' + (i + 1) + '</span><b>' + esc(tt(s.h, lang)) + '</b><span>' + esc(tt(s.p, lang)) + '</span></li>';
    }).join('') + '</ol></div>';
  };
  PF.confHtml = function (lang, compact) {
    var C = PF.caseUI.conf;
    return '<div class="conf' + (compact ? ' sm' : '') + '" role="note"><svg viewBox="0 0 24 24" width="' + (compact ? 16 : 22) + '" height="' + (compact ? 16 : 22) + '" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>' + esc(tt(C.t, lang)) + '</b>' + (compact ? '' : '<p>' + esc(tt(C.p, lang)) + '</p>') + '</div></div>';
  };
})();
