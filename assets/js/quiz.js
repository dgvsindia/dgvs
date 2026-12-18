/* Free quiz: random questions from every test, grouped by subject, with instant feedback. */
(function () {
  'use strict';
  var G = window.GS, pool = [], subj = '', run = null;
  var MAP = { reasoning: 'reasoning', quant: 'maths', maths: 'maths', english: 'english', hindi: 'hindi', gk: 'gk', awareness: 'gk', ga: 'gk', gs1: 'gk', polity: 'polity', science: 'science', evs: 'science', cdp: 'teaching' };
  var SUBJ = ['reasoning', 'maths', 'english', 'hindi', 'gk', 'polity', 'science', 'teaching'];
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function chips() {
    var have = SUBJ.filter(function (s) { return pool.some(function (q) { return q.s === s; }); });
    document.getElementById('subj').innerHTML = ['' ].concat(have).map(function (s) { return '<button type="button" class="chip" data-s="' + s + '" aria-pressed="' + (subj === s) + '">' + G.t(s ? 'sub_' + s : 'quiz_all') + '</button>'; }).join('');
    var n = pool.filter(function (q) { return !subj || q.s === subj; }).length;
    document.getElementById('pool').textContent = G.t('quiz_pool', { n: n });
  }
  function start() {
    var src = pool.filter(function (q) { return !subj || q.s === subj; });
    run = { qs: shuffle(src).slice(0, 10), i: 0, score: 0, done: false, picked: null };
    paint();
  }
  function paint() {
    var box = document.getElementById('quiz');
    if (!run) { box.innerHTML = '<button class="btn" id="go" type="button">' + G.t('quiz_start') + '</button>'; return; }
    if (run.i >= run.qs.length) {
      box.innerHTML = '<div class="qcard"><h2>' + G.t('quiz_score', { a: run.score, b: run.qs.length }) + '</h2><p style="margin:12px 0 18px"><button class="btn" id="go" type="button">' + G.t('quiz_again') + '</button></p></div>'; return;
    }
    var q = run.qs[run.i], opts = G.pickList(q.o), p = run.picked;
    box.innerHTML = '<div class="qcard"><div class="qprog"><i style="width:' + (100 * run.i / run.qs.length) + '%"></i></div><p style="color:var(--muted);font-size:.85rem">' + G.t('quiz_q', { a: run.i + 1, b: run.qs.length }) + '</p>' +
      '<h2 style="font-size:1.1rem;margin:6px 0 10px">' + G.esc(G.pick(q.q)) + '</h2>' +
      opts.map(function (o, k) { var cls = p == null ? '' : (k === q.a ? ' right' : (k === p ? ' wrong' : '')); return '<button type="button" class="qopt' + cls + '" data-o="' + k + '"' + (p != null ? ' disabled' : '') + '>' + G.esc(o) + '</button>'; }).join('') +
      (p != null ? '<div class="qexp"><b>' + G.t(p === q.a ? 'quiz_ok' : 'quiz_bad') + '</b> ' + G.esc(G.pick(q.e)) + '</div><p style="margin-top:14px"><button class="btn" id="next" type="button">' + G.t(run.i + 1 >= run.qs.length ? 'quiz_finish' : 'quiz_next') + '</button></p>' : '') + '</div>';
  }
  G.chrome('quiz');
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-s]'); if (s) { subj = s.getAttribute('data-s'); run = null; chips(); paint(); return; }
    var o = e.target.closest('[data-o]'); if (o && run && run.picked == null) { run.picked = +o.getAttribute('data-o'); if (run.picked === run.qs[run.i].a) run.score++; paint(); return; }
    if (e.target.id === 'next') { run.i++; run.picked = null; paint(); }
    if (e.target.id === 'go') start();
  });
  document.addEventListener('gs:lang', function () { chips(); paint(); });
  G.loadCatalog().then(function (c) {
    return Promise.all(c.tests.map(function (t) { return G.fetchJSON(t.file); }));
  }).then(function (tests) {
    tests.forEach(function (t) { t.sections.forEach(function (s) { var k = MAP[s.id]; if (k) s.questions.forEach(function (q) { pool.push({ q: q.q, o: q.o, a: q.a, e: q.e, s: k }); }); }); });
    chips(); paint();
  }).catch(function () { G.fail(); });
})();
