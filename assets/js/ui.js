/* Shared card renderers. Loaded after common.js and strings2.js. */
(function () {
  var G = window.GS;
  G.testCard = function (t) {
    var run = G.session.get(t.id);
    return '<article class="tcard"><div><div class="meta">' + (t.free ? '<span class="badge free">' + G.t('free') + '</span>' : '') + '<span class="badge">' + G.typeLabel(t.type) + '</span>' + (t.sectionwise ? '<span class="badge hot">' + G.t('sectional') + '</span>' : '') + '</div>' +
      '<h3 style="margin-top:8px">' + G.esc(G.pick(t.title)) + '</h3></div>' +
      '<div class="facts"><span><b>' + t.questions + '</b>' + G.t('q_short') + '</span><span><b>' + t.minutes + '</b>' + G.t('min_short') + '</span><span><b>' + G.num(t.marks) + '</b>' + G.t('marks_short') + '</span></div>' +
      '<div class="row"><span style="color:var(--muted);font-size:.84rem">' + G.esc(t.exam) + '</span><a class="btn small" href="exam.html?t=' + encodeURIComponent(t.id) + '">' + G.t(run && !run.done ? 'resume' : 'start') + '</a></div></article>';
  };
  G.examCard = function (d, e) {
    var n = G.testsFor(d, e.id).length;
    return '<a class="ecard" href="' + G.examUrl(e.id) + '">' + G.logo(d, e) + '<span><b>' + G.esc(G.pick(e.n)) + '</b><small>' +
      (n ? '<span class="cnt">' + (n === 1 ? G.t('exam_tests1') : G.t('exam_tests', { n: n })) + '</span>' : G.esc(G.t('exam_syl'))) + '</small></span></a>';
  };

  /* Category rows of mock-test cards in a horizontal carousel (home page). */
  var IC = {
    q: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/></svg>',
    t: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
    n: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 12h14"/></svg>',
    p: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>'
  };
  G.mockCard = function (d, t) {
    var c = G.catOf(d, t.cat) || { color: '#2563eb', name: { en: '', hi: '' }, icon: 'GS' }, run = G.session.get(t.id);
    var neg = t.wrong > 0 ? G.t('neg_marking', { n: '-' + G.num(t.wrong) }) : G.t('no_negative');
    return '<article class="mcard"><div class="mbanner" style="--c:' + c.color + '"><span class="badge free">' + G.t('free') + '</span><span class="mexam">' + G.esc(t.exam || G.pick(c.name)) + '</span><span class="mstyle">' + G.typeLabel(t.type) + '</span></div>' +
      '<div class="mbody"><div class="mcat">' + G.esc(G.pick(c.name)) + '</div><h3>' + G.esc(G.pick(t.title)) + '</h3>' +
      '<p class="mfacts"><span>' + IC.q + ' ' + t.questions + ' ' + G.t('q_short') + '</span><span>' + IC.t + ' ' + t.minutes + ' ' + G.t('min_short') + '</span></p>' +
      '<p class="mneg">' + IC.n + ' ' + neg + '</p>' +
      '<div class="mtags"><span>' + G.esc(t.exam) + '</span><span>' + G.t('both_lang') + '</span>' + (t.level ? '<span>' + G.esc(t.level) + '</span>' : '') + '</div>' +
      '<a class="mstart" href="exam.html?t=' + encodeURIComponent(t.id) + '">' + IC.p + ' ' + G.t(run && !run.done ? 'resume_test' : 'start_test') + '</a></div></article>';
  };
  G.mockRows = function (d) {
    return d.categories.filter(function (c) { return d.tests.some(function (t) { return t.cat === c.id; }); }).map(function (c) {
      var list = d.tests.filter(function (t) { return t.cat === c.id; });
      return '<section class="mrow"><div class="mhead"><span class="logo sm" style="--c:' + c.color + '">' + G.esc(c.icon) + '</span><h3>' + G.esc(G.pick(c.name)) + '</h3><a href="tests.html?cat=' + c.id + '">' + G.t('all_in_cat', { n: G.esc(G.pick(c.name)) }) + ' &rarr;</a></div>' +
        '<div class="mwrap"><button type="button" class="marrow l" data-dir="-1" aria-label="' + G.t('scroll_l') + '">&#8249;</button><div class="mtrack">' + list.map(function (t) { return G.mockCard(d, t); }).join('') + '</div><button type="button" class="marrow r" data-dir="1" aria-label="' + G.t('scroll_r') + '">&#8250;</button></div></section>';
    }).join('');
  };
  G.bindCarousels = function (root) {
    var upd = function (w) { var tr = w.querySelector('.mtrack'), l = w.querySelector('.l'), r = w.querySelector('.r'); l.hidden = tr.scrollLeft < 8; r.hidden = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 8; };
    root.addEventListener('click', function (e) { var b = e.target.closest('.marrow'); if (!b) return; var w = b.parentNode, tr = w.querySelector('.mtrack'); tr.scrollBy({ left: tr.clientWidth * 0.8 * +b.getAttribute('data-dir'), behavior: 'smooth' }); });
    [].forEach.call(root.querySelectorAll('.mwrap'), function (w) { w.querySelector('.mtrack').addEventListener('scroll', function () { upd(w); }, { passive: true }); upd(w); });
    window.addEventListener('resize', function () { [].forEach.call(root.querySelectorAll('.mwrap'), upd); });
  };
  G.fail = function (id) { var n = document.getElementById(id || 'loadErr'); if (n) { n.hidden = false; n.textContent = G.t('load_err'); } };
})();
