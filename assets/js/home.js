/* Home page: exam index, latest tests and the live palette demo. */
(function () {
  'use strict';
  var G = window.GS, cat = null;

  /* ---------- demo: a one-question taste of the test screen ---------- */
  var DEMO_OPTS = {
    en: ['Article 14', 'Article 15', 'Article 17', 'Article 21'],
    hi: ['अनुच्छेद 14', 'अनुच्छेद 15', 'अनुच्छेद 17', 'अनुच्छेद 21']
  };
  var N = 15, STATUS = {}, cur = 1, picked = null;
  STATUS[1] = 'notans';

  function demoPaint() {
    var q = document.getElementById('demoQ'), ol = document.getElementById('demoOpts'), pal = document.getElementById('demoPal');
    if (!q) return;
    q.textContent = G.t('demo_q');
    ol.innerHTML = DEMO_OPTS[G.lang].map(function (o, i) {
      return '<li><label class="opt' + (picked === i ? ' on' : '') + '"><input type="radio" name="demo" value="' + i + '"' + (picked === i ? ' checked' : '') + '><span>' + G.esc(o) + '</span></label></li>';
    }).join('');
    var h = '';
    for (var n = 1; n <= N; n++) {
      var s = STATUS[n] || '';
      h += '<button type="button" class="pq' + (s ? ' s-' + s : '') + (n === cur ? ' current' : '') + '" data-n="' + n + '" aria-label="' + n + '">' + n + '</button>';
    }
    pal.innerHTML = h;
    document.getElementById('demoNo').textContent = G.t('q_no', { n: cur });
  }
  function demoGo(save, mark) {
    if (picked != null) STATUS[cur] = mark ? 'ansmark' : 'ans'; else STATUS[cur] = mark ? 'mark' : 'notans';
    cur = cur % N + 1; picked = null;
    if (!STATUS[cur]) STATUS[cur] = 'notans';
    demoPaint();
  }
  function demoInit() {
    var d = document.getElementById('demo'); if (!d) return;
    d.addEventListener('change', function (e) { if (e.target.name === 'demo') { picked = +e.target.value; demoPaint(); } });
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-n')) {
        if (picked != null && !(STATUS[cur] === 'ans' || STATUS[cur] === 'ansmark')) STATUS[cur] = 'ans';
        cur = +b.getAttribute('data-n'); picked = null; if (!STATUS[cur]) STATUS[cur] = 'notans'; demoPaint();
      } else if (b.id === 'demoSave') demoGo(true, false);
      else if (b.id === 'demoMark') demoGo(true, true);
      else if (b.id === 'demoClear') { picked = null; STATUS[cur] = 'notans'; demoPaint(); }
    });
    demoPaint();
  }

  /* ---------- catalogue ---------- */
  var data = null, tab = 'ssc';
  function stats(d) {
    var qs = d.tests.reduce(function (a, t) { return a + t.questions; }, 0);
    var cats = d.categories.filter(function (c) { return G.examsIn(d, c.id).length; }).length;
    document.getElementById('stats').innerHTML = [[d.exams.length, 'stat_exams'], [cats, 'stat_cats'], [d.tests.length, 'stat_tests'], [qs, 'stat_qs']].map(function (x) { return '<div><b>' + x[0] + '</b><span>' + G.t(x[1]) + '</span></div>'; }).join('');
  }
  function tabs(d) {
    var cats = d.categories.filter(function (c) { return G.examsIn(d, c.id).length; });
    document.getElementById('catTabs').innerHTML = cats.map(function (c) { return '<button type="button" class="chip" role="tab" data-tab="' + c.id + '" aria-pressed="' + (c.id === tab ? 'true' : 'false') + '">' + G.esc(G.pick(c.name)) + '</button>'; }).join('');
    var list = G.examsIn(d, tab);
    list.sort(function (a, b) { return (b.pop ? 1 : 0) - (a.pop ? 1 : 0); });
    document.getElementById('examGrid').innerHTML = list.map(function (e) { return G.examCard(d, e); }).join('');
  }
  function render() {
    if (!data) { demoPaint(); return; }
    stats(data); tabs(data);
    var lt = document.getElementById('latest'); lt.innerHTML = G.mockRows(data); G.bindCarousels(lt);
    document.getElementById('popular').innerHTML = data.exams.filter(function (e) { return e.pop; }).slice(0, 12).map(function (e) { return G.examCard(data, e); }).join('');
    var cta = document.getElementById('heroStart'); if (cta && data.tests.length) cta.href = 'exam.html?t=' + encodeURIComponent(data.tests[0].id);
    demoPaint();
  }
  G.chrome('home');
  demoInit();
  document.getElementById('catTabs').addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b && data) { tab = b.getAttribute('data-tab'); tabs(data); } });
  G.loadExams().then(function (d) { data = d; render(); G.bindSearch(document.getElementById('heroQ'), document.getElementById('heroSugg'), function () { return Promise.resolve(data); }); }).catch(function () { G.fail(); });
  document.addEventListener('gs:lang', render);
})();
