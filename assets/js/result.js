/* Result page: score, section analysis and solutions for one saved attempt. */
(function () {
  'use strict';
  var G = window.GS, out = document.getElementById('out');
  var aid = new URLSearchParams(location.search).get('a');
  var A = null, T = null, filter = 'all';

  function missing() {
    out.innerHTML = '<div class="empty"><h2>' + G.t('res_missing') + '</h2><p></p><a class="btn" href="tests.html">' + G.t('more_tests') + '</a></div>';
  }
  function head() {
    var r = A.result, pct = r.max ? r.score / r.max : 0;
    var verdict = G.t(pct >= .7 ? 'verdict_hi' : pct >= .4 ? 'verdict_mid' : 'verdict_lo');
    var pc = function (n) { return r.total ? (100 * n / r.total).toFixed(2) : 0; };
    return '<div class="res-head"><h1>' + G.t('res_h') + ': ' + G.esc(G.pick(A.title)) + '</h1><p class="who">' + G.esc(A.name || '') + ' &middot; ' + G.fmtDate(A.date) + '</p></div>' +
      '<div class="res-top"><div><div class="big">' + G.num(r.score) + '<small>' + G.t('res_total') + ' ' + G.num(r.max) + '</small></div><p class="verdict">' + verdict + '</p>' +
      '<div class="split" role="img" aria-label="' + r.correct + ' / ' + r.wrong + ' / ' + r.unattempted + '"><i class="c" style="width:' + pc(r.correct) + '%"></i><i class="w" style="width:' + pc(r.wrong) + '%"></i><i class="u" style="width:' + pc(r.unattempted) + '%"></i></div></div>' +
      '<dl class="stats"><div><dt>' + G.t('res_correct') + '</dt><dd class="g">' + r.correct + '</dd></div><div><dt>' + G.t('res_wrong') + '</dt><dd class="r">' + r.wrong + '</dd></div><div><dt>' + G.t('res_un') + '</dt><dd>' + r.unattempted + '</dd></div>' +
      '<div><dt>' + G.t('accuracy') + '</dt><dd>' + r.accuracy + '%</dd></div><div><dt>' + G.t('res_attempted') + '</dt><dd>' + r.attempted + '/' + r.total + '</dd></div><div><dt>' + G.t('res_time') + '</dt><dd>' + G.fmtTime(A.used) + '</dd></div></dl></div>';
  }
  function sections() {
    var rows = A.result.sections.map(function (s, i) {
      return '<tr><td>' + G.esc(G.pick(T.sections[i].name)) + '</td><td class="n">' + G.num(s.score) + ' / ' + G.num(s.max) + '</td><td class="n">' + s.correct + '</td><td class="n">' + s.wrong + '</td><td class="n">' + s.unattempted + '</td><td class="n">' + s.accuracy + '%<span class="mini"><i style="width:' + s.accuracy + '%"></i></span></td></tr>';
    }).join('');
    return '<section class="res-sec"><h2>' + G.t('res_sections') + '</h2><div class="tbl-wrap"><table class="rtable"><thead><tr><th>' + G.t('th_section') + '</th><th class="n">' + G.t('th_score') + '</th><th class="n">' + G.t('th_correct') + '</th><th class="n">' + G.t('th_wrong') + '</th><th class="n">' + G.t('th_un') + '</th><th class="n">' + G.t('th_acc') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>' +
      '<div class="res-actions"><a class="btn" href="exam.html?t=' + encodeURIComponent(A.testId) + '">' + G.t('retake') + '</a><button class="btn ghost" type="button" id="print">' + G.t('print') + '</button><a class="btn ghost" href="tests.html">' + G.t('more_tests') + '</a></div>';
  }
  function review() {
    var h = '<section class="review"><div class="review-head"><h2>' + G.t('res_review') + '</h2></div><div class="chips" id="filters" role="group">' +
      [['all', 'f_all'], ['correct', 'f_correct'], ['wrong', 'f_wrong'], ['un', 'f_un'], ['marked', 'f_marked']].map(function (f) {
        return '<button type="button" class="chip" data-f="' + f[0] + '" aria-pressed="' + (filter === f[0]) + '">' + G.t(f[1]) + '</button>';
      }).join('') + '</div><div id="qs"></div></section>';
    return h;
  }
  function qs() {
    var h = '', n = 0, shown = 0;
    T.sections.forEach(function (sec, si) {
      sec.questions.forEach(function (q, qi) {
        n++;
        var k = si + '-' + qi, a = A.answers[k], st = a == null ? 'u' : a === q.a ? 'c' : 'w';
        if (filter === 'correct' && st !== 'c') return;
        if (filter === 'wrong' && st !== 'w') return;
        if (filter === 'un' && st !== 'u') return;
        if (filter === 'marked' && !A.marked[k]) return;
        shown++;
        var opts = G.pickList(q.o);
        var qt = (q.q && (q.q[G.lang] || q.q.en)) || '';
        var ex = q.e && (q.e[G.lang] || q.e.en);
        h += '<article class="rq"><div class="rq-top"><span>' + G.t('q_no', { n: n }) + '</span><span>' + G.esc(G.pick(sec.name)) + '</span>' +
          '<span class="st ' + st + '">' + G.t(st === 'c' ? 'f_correct' : st === 'w' ? 'f_wrong' : 'not_attempted') + '</span>' +
          '<span>' + G.t('spent') + ': ' + G.fmtTime((A.times && A.times[k]) || 0) + '</span></div>' +
          '<p class="rq-text">' + G.multiline(qt) + '</p><ul class="ro">' +
          opts.map(function (o, i) {
            var cls = i === q.a ? 'ok' : (i === a ? 'bad' : ''), tag = i === q.a ? G.t('right_ans') : (i === a ? G.t('your_ans') : '');
            if (i === q.a && i === a) tag = G.t('your_ans') + ' = ' + G.t('right_ans');
            return '<li class="' + cls + '"><span>' + G.multiline(o) + '</span><span class="tag">' + G.esc(tag) + '</span></li>';
          }).join('') + '</ul>' + (ex ? '<div class="expl"><b>' + G.t('expl') + '</b>' + G.multiline(ex) + '</div>' : '') + '</article>';
      });
    });
    document.getElementById('qs').innerHTML = h || '<p class="empty">' + G.t('empty_filter') + '</p>';
  }
  function render() {
    out.innerHTML = head() + sections() + review();
    qs();
    document.title = G.t('res_h') + ' - ' + G.pick(A.title);
  }

  G.chrome('attempts');
  A = aid && G.attempts.get(aid);
  if (!A) { missing(); return; }
  G.fetchJSON('data/index.json').then(function (i) { for (var n = 0; n < i.tests.length; n++) if (i.tests[n].id === A.testId) return i.tests[n].file; return 'data/tests/' + A.testId + '.json'; })
    .catch(function () { return 'data/tests/' + A.testId + '.json'; })
    .then(function (f) { return G.fetchJSON(f); })
    .then(function (t) { T = t; render(); })
    .catch(function () { out.innerHTML = '<p class="notice">' + G.t('load_err') + '</p>'; });

  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-f]');
    if (f && T) { filter = f.getAttribute('data-f'); var chips = document.querySelectorAll('#filters .chip'); for (var i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', chips[i].getAttribute('data-f') === filter); qs(); }
    if (e.target.id === 'print') window.print();
  });
  document.addEventListener('gs:lang', function () { if (T) render(); });
})();
