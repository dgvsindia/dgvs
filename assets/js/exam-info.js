/* Exam page: overview, pattern, syllabus, mock tests and FAQs for one exam. */
(function () {
  'use strict';
  var G = window.GS, data = null, id = new URLSearchParams(location.search).get('e'), tab = location.hash === '#tests' ? 'tests' : 'overview';
  function sub(d, k) { return d.subjects[k] ? G.pick(d.subjects[k]) : k; }
  function val(v, fmt) { return v == null ? '<span style="color:var(--muted)">' + G.t('per_notif') + '</span>' : (fmt ? fmt(v) : v); }
  function overview(d, e, body, tests) {
    var stages = e.pattern ? e.pattern.map(function (s) { return G.pick(s.n); }) : G.pickList(d.stages[e.cat]);
    return '<div class="panel"><h2>' + G.t('x_about_h', { n: G.esc(G.pick(e.n)) }) + '</h2><p>' + G.t('x_about_p', { full: G.esc(e.full), body: G.esc(G.pick(body)) }) + '</p>' +
      (e.subj.length ? '<h3>' + G.t('x_subjects') + '</h3><div class="subj">' + e.subj.map(function (k) { return '<span>' + G.esc(sub(d, k)) + '</span>'; }).join('') + '</div>' : '') +
      '<h3>' + G.t('x_mode') + '</h3><ol>' + stages.map(function (s) { return '<li>' + G.esc(s) + '</li>'; }).join('') + '</ol></div>' +
      '<div class="panel"><h2>' + G.t('x_prep_h') + '</h2><ol><li>' + G.t('x_prep1') + '</li><li>' + G.t('x_prep2') + '</li><li>' + G.t('x_prep3') + '</li><li>' + G.t('x_prep4') + '</li></ol></div>';
  }
  function pattern(d, e) {
    var out = '<div class="info" style="margin-bottom:16px">' + G.t('x_warn') + '</div>';
    if (!e.pattern) {
      return out + '<div class="panel"><p style="margin-bottom:12px">' + G.t('none_pattern') + '</p><ol>' + G.pickList(d.stages[e.cat]).map(function (s) { return '<li>' + G.esc(s) + '</li>'; }).join('') + '</ol></div>';
    }
    out += '<div class="panel"><div class="tablewrap"><table class="ptable"><thead><tr><th>' + G.t('th_stage') + '</th><th>' + G.t('th_questions') + '</th><th>' + G.t('th_marks_c') + '</th><th>' + G.t('th_time') + '</th><th>' + G.t('th_neg') + '</th><th>' + G.t('th_secs') + '</th></tr></thead><tbody>';
    e.pattern.forEach(function (s) {
      out += '<tr><td><b>' + G.esc(G.pick(s.n)) + '</b></td><td>' + val(s.q) + '</td><td>' + val(s.m) + '</td><td>' + val(s.t, function (v) { return G.t('min_u', { n: v }); }) + '</td><td>' + val(s.neg, function (v) { return v === 'None' ? G.t('no_neg') : G.esc(v); }) + '</td><td>' +
        (s.sec.length ? s.sec.map(function (x) { return G.esc(sub(d, x[0])) + (x[1] ? ' <small>' + x[1] + ' ' + G.t('q_short') + '</small>' : ''); }).join('<br>') : '-') + '</td></tr>';
    });
    return out + '</tbody></table></div></div>';
  }
  function syllabus(d, e) {
    var seen = {}, items = [];
    e.subj.forEach(function (k) { if (!seen[k] && k !== 'physical') { seen[k] = 1; items.push(k); } });
    var out = '<div class="info" style="margin-bottom:16px">' + G.t('x_syl_note') + '</div><div class="panel acc">';
    items.forEach(function (k, i) {
      var s = d.subjects[k], tp = s && s.topics ? G.pickList(s.topics) : null;
      out += '<details' + (i === 0 ? ' open' : '') + '><summary>' + G.esc(sub(d, k)) + '</summary>' + (tp ? '<ul>' + tp.map(function (x) { return '<li>' + G.esc(x) + '</li>'; }).join('') + '</ul>' : '<p style="padding-bottom:12px;color:var(--muted)">' + G.t('x_syl_none') + '</p>') + '</details>';
    });
    return out + '</div>';
  }
  function tests(d, e) {
    var own = G.testsFor(d, e.id);
    if (own.length) return '<div class="cards">' + own.map(G.testCard).join('') + '</div>';
    var more = d.tests.filter(function (t) { return t.cat === e.cat || t.cat === 'other'; }).slice(0, 4);
    return '<div class="panel"><p>' + G.t('x_no_tests') + '</p></div>' + (more.length ? '<h3 style="margin:22px 0 12px">' + G.t('x_more_cat') + '</h3><div class="cards">' + more.map(G.testCard).join('') + '</div>' : '');
  }
  function faq(d, e, body) {
    var n = G.esc(G.pick(e.n)), b = G.esc(G.pick(body));
    return '<div class="faq">' + [1, 2, 3, 4].map(function (i) { return '<details><summary>' + G.t('x_faq' + i + '_q', { n: n }) + '</summary><p>' + G.t('x_faq' + i + '_a', { n: n, body: b }) + '</p></details>'; }).join('') + '</div>';
  }
  function render() {
    var root = document.getElementById('xroot');
    if (!data) return;
    var e = data.byId[id];
    if (!e) { root.innerHTML = '<div class="wrap"><div class="empty"><h2>' + G.t('x_not_found') + '</h2><a class="btn" href="exams.html">' + G.t('x_all_exams') + '</a></div></div>'; return; }
    var cat = G.catOf(data, e.cat), body = data.bodies[e.body], q = data.quals[e.qual], own = G.testsFor(data, e.id);
    document.title = G.pick(e.n) + ' - GS Mock Test';
    var tabs = [['overview', 'x_overview'], ['pattern', 'x_pattern'], ['syllabus', 'x_syllabus'], ['tests', 'x_tests'], ['faq', 'x_faq']];
    var panel = tab === 'overview' ? overview(data, e, body, own) : tab === 'pattern' ? pattern(data, e) : tab === 'syllabus' ? syllabus(data, e) : tab === 'tests' ? tests(data, e) : faq(data, e, body);
    var related = G.examsIn(data, e.cat).filter(function (x) { return x.id !== e.id; }).slice(0, 8);
    var site = body.site ? '<a href="https://' + G.esc(body.site) + '" target="_blank" rel="noopener noreferrer">' + G.esc(body.site) + '</a>' : '<span style="color:var(--muted)">' + G.t('per_notif') + '</span>';
    root.innerHTML = '<div class="xhero"><div class="wrap"><div class="crumbs"><a href="index.html">' + G.t('nav_home') + '</a> / <a href="exams.html?cat=' + cat.id + '">' + G.esc(G.pick(cat.name)) + '</a> / ' + G.esc(G.pick(e.n)) + '</div>' +
      '<div class="xhead">' + G.logo(data, e, 'lg') + '<div><h1>' + G.esc(G.pick(e.n)) + '</h1><p>' + G.esc(e.full) + '</p></div></div></div></div>' +
      '<div class="wrap xlayout"><div><div class="xtabs" role="tablist">' + tabs.map(function (t) { return '<button type="button" role="tab" data-xtab="' + t[0] + '" aria-selected="' + (t[0] === tab ? 'true' : 'false') + '">' + G.t(t[1]) + (t[0] === 'tests' && own.length ? ' (' + own.length + ')' : '') + '</button>'; }).join('') + '</div>' + panel + '</div>' +
      '<aside class="side"><div class="panel"><dl class="kv"><div><dt>' + G.t('x_body') + '</dt><dd>' + G.esc(G.pick(body)) + '</dd></div><div><dt>' + G.t('x_qual') + '</dt><dd>' + G.esc(G.pick(q)) + '</dd></div><div><dt>' + G.t('x_cat') + '</dt><dd>' + G.esc(G.pick(cat.name)) + '</dd></div><div><dt>' + G.t('x_site') + '</dt><dd>' + site + '</dd></div></dl>' +
      (own.length ? '<a class="btn" style="width:100%;margin-top:16px" href="exam.html?t=' + encodeURIComponent(own[0].id) + '">' + G.t('hero_cta1') + '</a>' : '') + '</div>' +
      (related.length ? '<div class="panel"><h2 style="font-size:1rem">' + G.t('x_related') + '</h2><ul style="list-style:none;padding:0">' + related.map(function (x) { return '<li><a href="' + G.examUrl(x.id) + '" style="text-decoration:none">' + G.esc(G.pick(x.n)) + '</a></li>'; }).join('') + '</ul></div>' : '') + '</aside></div>';
  }
  G.chrome('exams');
  document.addEventListener('click', function (ev) { var b = ev.target.closest('[data-xtab]'); if (b) { tab = b.getAttribute('data-xtab'); render(); } });
  document.addEventListener('gs:lang', render);
  G.loadExams().then(function (d) { data = d; render(); }).catch(function () { document.getElementById('xroot').innerHTML = '<div class="wrap"><p class="notice">' + G.t('load_err') + '</p></div>'; });
})();
