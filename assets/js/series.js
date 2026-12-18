/* Test series: one card per exam that has mock tests. */
(function () {
  'use strict';
  var G = window.GS, data = null, cat = '';
  function render() {
    if (!data) return;
    var groups = {};
    data.tests.forEach(function (t) { var k = t.examId || ('cat-' + t.cat); (groups[k] = groups[k] || []).push(t); });
    var keys = Object.keys(groups).filter(function (k) { var t0 = groups[k][0]; return !cat || t0.cat === cat; });
    var cats = data.categories.filter(function (c) { return data.tests.some(function (t) { return t.cat === c.id; }); });
    document.getElementById('catChips').innerHTML = '<button type="button" class="chip" data-cat="" aria-pressed="' + (!cat) + '">' + G.t('all') + '</button>' + cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="' + (cat === c.id) + '">' + G.esc(G.pick(c.name)) + '</button>'; }).join('');
    document.getElementById('series').innerHTML = keys.map(function (k) {
      var list = groups[k], e = data.byId[k], c = G.catOf(data, list[0].cat);
      var qs = list.reduce(function (a, t) { return a + t.questions; }, 0);
      var title = e ? G.pick(e.n) : G.pick(c.name);
      var href = e ? G.examUrl(e.id) + '#tests' : 'tests.html?cat=' + c.id;
      return '<a class="ccard" href="' + href + '" data-x="' + (e ? e.id : '') + '"><div class="top">' + (e ? G.logo(data, e) : '<span class="logo" style="--c:' + c.color + '">' + G.esc(c.icon) + '</span>') + '<div><b>' + G.esc(title) + ' ' + G.t('series_pg_h') + '</b><div class="names">' + (list.length === 1 ? G.t('series_count1') : G.t('series_count', { n: list.length })) + ' · ' + qs + ' ' + G.t('q_short') + '</div></div></div><div><span class="badge free">' + G.t('series_free') + '</span> <span class="badge">' + G.esc(G.pick(c.name)) + '</span></div><span style="font-weight:600;color:var(--brand-d)">' + G.t('series_view') + ' &rarr;</span></a>';
    }).join('');
  }
  G.chrome('series');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (b && data) { cat = b.getAttribute('data-cat'); render(); return; }
    var a = e.target.closest('a[data-x]'); if (a && a.getAttribute('data-x')) { e.preventDefault(); location.href = G.examUrl(a.getAttribute('data-x')) + '#tests'; }
  });
  document.addEventListener('gs:lang', render);
  G.loadExams().then(function (d) { data = d; render(); }).catch(function () { G.fail(); });
})();
