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
  G.fail = function (id) { var n = document.getElementById(id || 'loadErr'); if (n) { n.hidden = false; n.textContent = G.t('load_err'); } };
})();
