/* Exam screen: instructions, the timed test, section locking, submit and resume. */
(function () {
  'use strict';
  var G = window.GS, app = document.getElementById('app');
  var id = new URLSearchParams(location.search).get('t');
  var test = null, S = null, tickTimer = null, ticks = 0, finished = false;
  var UI = { pal: false, modal: null };

  /* ---------- helpers ---------- */
  function sec(si) { return test.sections[si]; }
  function key(si, qi) { return si + '-' + qi; }
  function curKey() { return key(S.si, S.qi); }
  function offset(si) { var n = 0; for (var i = 0; i < si; i++) n += test.sections[i].questions.length; return n; }
  function minutesOf(si) { var m = sec(si).minutes; return m || test.duration / test.sections.length; }
  function deadline(si) { return S.secStart[si] + minutesOf(si) * 60000; }
  function totalMarks() { var t = 0; test.sections.forEach(function (s) { t += s.questions.length * G.marking(test, s).c; }); return t; }
  function nQ() { var n = 0; test.sections.forEach(function (s) { n += s.questions.length; }); return n; }
  function status(si, qi) {
    var k = key(si, qi), a = S.answers[k] != null, m = !!S.marked[k];
    if (!S.visited[k]) return 'notvis';
    if (a && m) return 'ansmark';
    if (a) return 'ans';
    if (m) return 'mark';
    return 'notans';
  }
  function counts(si) {
    var c = { ans: 0, notans: 0, notvis: 0, mark: 0, ansmark: 0, total: sec(si).questions.length };
    for (var i = 0; i < c.total; i++) c[status(si, i)]++;
    return c;
  }
  function persist() { if (S && !finished) G.session.set(id, S); }
  function visit() { S.visited[curKey()] = 1; }
  function toast(msg) {
    var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function fail() {
    document.body.classList.remove('in-exam');
    app.innerHTML = '<div class="wrap"><div class="empty"><h2>' + G.t('not_found_test') + '</h2><p>' + G.t('load_err') + '</p><a class="btn" href="tests.html">' + G.t('back_to_tests') + '</a></div></div>';
  }

  /* ---------- instructions page ---------- */
  function rulesHtml() {
    var uniq = {}, parts = [];
    test.sections.forEach(function (s) { var m = G.marking(test, s); uniq[m.c + '/' + m.w] = 1; });
    var one = Object.keys(uniq).length === 1, items = [];
    items.push(G.t('i_timer'), G.t('i_palette'), G.t('i_jump'), G.t('i_save'), G.t('i_clear'));
    if (one) { var m0 = G.marking(test, sec(0)); items.push(G.t('i_mark', { c: G.num(m0.c), w: G.num(m0.w) })); }
    else test.sections.forEach(function (s) { var m = G.marking(test, s); items.push(G.pick(s.name) + ': ' + G.t('i_mark', { c: G.num(m.c), w: G.num(m.w) })); });
    items.push(G.t(test.sectionwise ? 'i_sec_lock' : 'i_sec_free'), G.t('i_resume'));
    return items.map(function (s) { return '<li>' + G.esc(s) + '</li>'; }).join('');
  }
  function legendHtml(c) {
    var rows = [['notvis', 'lg_notvis'], ['notans', 'lg_notans'], ['ans', 'lg_ans'], ['mark', 'lg_mark'], ['ansmark', 'lg_ansmark']];
    return '<ul class="legend">' + rows.map(function (r, i) {
      return '<li><span class="pq s-' + r[0] + '" aria-hidden="true">' + (c ? c[r[0]] : i + 1) + '</span><span>' + G.t(r[1]) + '</span></li>';
    }).join('') + '</ul>';
  }
  function intro() {
    document.body.classList.remove('in-exam');
    var run = G.session.get(id), nm = (run && run.name) || G.sget('gsmt_name', '');
    var h = '<div class="wrap intro"><div class="intro-grid"><div>' +
      '<h1>' + G.esc(G.pick(test.title)) + '</h1><p class="exam-line">' + G.esc((test.meta && test.meta.exam) || '') + '</p>' +
      '<dl class="facts"><div><dt>' + G.t('sum_dur') + '</dt><dd>' + test.duration + ' ' + G.t('min_short') + '</dd></div>' +
      '<div><dt>' + G.t('sum_q') + '</dt><dd>' + nQ() + '</dd></div><div><dt>' + G.t('sum_marks') + '</dt><dd>' + G.num(totalMarks()) + '</dd></div></dl>' +
      '<h2>' + G.t('instr_h') + '</h2><ol class="rules">' + rulesHtml() + '</ol>' +
      '<h2>' + G.t('palette_h') + '</h2>' + legendHtml(null) + '</div>' +
      '<aside>';
    if (run && !run.done) {
      h += '<div class="resume-box"><h2>' + G.t('resume_h') + '</h2><p>' + G.t('resume_p') + '</p><div class="row">' +
        '<button class="btn small" type="button" data-act="resume">' + G.t('resume_btn') + '</button>' +
        '<button class="btn small ghost" type="button" data-act="discard">' + G.t('discard_btn') + '</button></div></div>';
    }
    h += '<div class="start-box"><h2>' + G.t('read_h') + '</h2>' +
      '<div class="field"><label for="cname">' + G.t('cand_name') + '</label><input id="cname" type="text" maxlength="40" autocomplete="name" placeholder="' + G.esc(G.t('cand_name_ph')) + '" value="' + G.esc(nm) + '"></div>' +
      '<div class="field"><span class="lbl">' + G.t('cand_lang') + '</span><div class="seg" role="group"><button type="button" data-lang-btn="en" aria-pressed="' + (G.lang === 'en') + '">English</button><button type="button" data-lang-btn="hi" aria-pressed="' + (G.lang === 'hi') + '">हिन्दी</button></div></div>' +
      '<label class="declare"><input type="checkbox" id="agree"><span>' + G.t('declare') + '</span></label>' +
      '<button class="btn" id="begin" type="button" disabled>' + G.t('begin') + '</button></div></aside></div></div>';
    app.innerHTML = h;
    document.title = G.pick(test.title) + ' - GS Mock Test';
  }

  /* ---------- test screen ---------- */
  function shell() {
    app.innerHTML = '<div class="x-wrap"><div id="xHead"></div><div class="x-tabs" id="xTabs" role="tablist"></div>' +
      '<div class="x-main"><section class="x-q" aria-live="off"><div class="x-qhead" id="xQHead"></div><div class="x-qbody" id="xQBody"></div><div class="x-actions" id="xActions"></div></section>' +
      '<aside class="x-side" id="xSide" aria-label="' + G.esc(G.t('palette_h')) + '"></aside></div></div><div id="xModal"></div>';
  }
  function paintHead() {
    var nm = S.name || G.t('cand_default');
    document.getElementById('xHead').innerHTML = '<div class="x-head"><div class="x-title">' + G.esc(G.pick(test.title)) + '<small>' + G.esc((test.meta && test.meta.exam) || '') + '</small></div>' +
      '<div class="x-cand"><span class="x-av" aria-hidden="true">' + G.esc(nm.charAt(0).toUpperCase()) + '</span><span class="nm">' + G.esc(nm) + '</span></div>' +
      '<select id="xLang" aria-label="' + G.esc(G.t('cand_lang')) + '"><option value="en"' + (G.lang === 'en' ? ' selected' : '') + '>English</option><option value="hi"' + (G.lang === 'hi' ? ' selected' : '') + '>हिन्दी</option></select>' +
      '<div class="x-timer" id="xTimer"><small>' + G.t(test.sectionwise ? 'sec_time_left' : 'time_left') + '</small><b id="xTime">--:--</b></div></div>';
    paintTime();
  }
  function paintTabs() {
    document.getElementById('xTabs').innerHTML = test.sections.map(function (s, i) {
      var locked = test.sectionwise && i !== S.si;
      return '<button type="button" class="x-tab" role="tab" data-act="tab" data-i="' + i + '" aria-selected="' + (i === S.si) + '"' + (locked ? ' disabled title="' + G.esc(G.t('lock_note')) + '"' : '') + '>' + G.esc(G.pick(s.name)) + '</button>';
    }).join('');
  }
  function paintQ() {
    var s = sec(S.si), q = s.questions[S.qi], m = G.marking(test, s), k = curKey(), picked = S.answers[k];
    document.getElementById('xQHead').innerHTML = '<span>' + G.t('q_no', { n: offset(S.si) + S.qi + 1 }) + '</span><span class="x-mk"><span class="p">' + G.t('mk_line', { c: G.num(m.c) }) + '</span><span class="n">' + G.t('mk_neg', { w: G.num(m.w) }) + '</span></span>';
    var opts = G.pickList(q.o);
    var qtext = (q.q && (q.q[G.lang] || q.q.en)) || '';
    document.getElementById('xQBody').innerHTML = '<p class="x-qtext">' + G.multiline(qtext) + '</p><ul class="x-opts">' +
      opts.map(function (o, i) { return '<li><label class="x-opt' + (picked === i ? ' on' : '') + '"><input type="radio" name="xo" value="' + i + '"' + (picked === i ? ' checked' : '') + '><span>' + G.multiline(o) + '</span></label></li>'; }).join('') + '</ul>';
    document.getElementById('xQBody').scrollTop = 0;
    var first = S.si === 0 && S.qi === 0;
    document.getElementById('xActions').innerHTML = '<button class="xb mark" type="button" data-act="mark">' + G.t('btn_mark_next') + '</button>' +
      '<button class="xb" type="button" data-act="clear">' + G.t('btn_clear') + '</button>' +
      '<span class="sp"><button class="xb x-palbtn" type="button" data-act="pal">' + G.t('palette_open') + '</button>' +
      '<button class="xb" type="button" data-act="back"' + (first ? ' disabled' : '') + '>' + G.t('btn_back') + '</button>' +
      '<button class="xb" type="button" data-act="next">' + G.t('btn_next') + '</button>' +
      '<button class="xb save" type="button" data-act="save">' + G.t('btn_save_next') + '</button></span>';
  }
  function paintSide() {
    var s = sec(S.si), c = counts(S.si), h = '', last = S.si === test.sections.length - 1;
    for (var i = 0; i < s.questions.length; i++) {
      var st = status(S.si, i);
      h += '<button type="button" class="pq s-' + st + (i === S.qi ? ' current' : '') + '" data-act="goto" data-i="' + i + '" aria-label="' + (offset(S.si) + i + 1) + '">' + (offset(S.si) + i + 1) + '</button>';
    }
    var el = document.getElementById('xSide');
    el.className = 'x-side' + (UI.pal ? ' open' : '');
    el.innerHTML = '<div class="x-side-in"><button class="x-close" type="button" data-act="pal" aria-label="Close">&times;</button>' + legendHtml(c) +
      '<h3>' + G.t('palette_h') + ': ' + G.esc(G.pick(s.name)) + '</h3><div class="x-pal">' + h + '</div></div>' +
      '<div class="x-side-foot"><button class="xb submit" type="button" data-act="submit">' + G.t(test.sectionwise && !last ? 'btn_submit_sec' : 'btn_submit') + '</button></div>';
  }
  function paintAll() { paintHead(); paintTabs(); paintQ(); paintSide(); }
  function paintNav() { paintTabs(); paintQ(); paintSide(); }

  function remaining() {
    var now = Date.now();
    return Math.max(0, ((test.sectionwise ? deadline(S.si) : S.start + test.duration * 60000) - now) / 1000);
  }
  function paintTime() {
    var t = document.getElementById('xTime'); if (!t) return;
    var r = remaining(); t.textContent = G.fmtTime(r);
    document.getElementById('xTimer').classList.toggle('low', r <= 60);
  }

  /* ---------- navigation ---------- */
  function move(d) {
    var s = sec(S.si), n = S.qi + d;
    if (n >= 0 && n < s.questions.length) S.qi = n;
    else if (!test.sectionwise) {
      var ns = S.si + (d > 0 ? 1 : -1);
      if (ns >= 0 && ns < test.sections.length) { S.si = ns; S.qi = d > 0 ? 0 : sec(ns).questions.length - 1; }
    }
    visit(); persist(); paintNav();
  }
  function jump(si, qi) { S.si = si; S.qi = qi; visit(); persist(); paintNav(); UI.pal = false; paintSide(); }

  /* ---------- timer ---------- */
  function advanceSection(at) {
    S.si++; S.qi = 0; S.secStart[S.si] = at; visit(); persist(); paintAll();
  }
  function tick() {
    if (finished) return;
    var now = Date.now();
    if (now >= S.start + test.duration * 60000 + (test.sectionwise ? 1000 : 0)) { return finish(true); }
    if (test.sectionwise) {
      var moved = false;
      while (now >= deadline(S.si)) {
        if (S.si >= test.sections.length - 1) return finish(true);
        advanceSection(deadline(S.si)); moved = true;
      }
      if (moved) toast(G.t('sec_timeup'));
    }
    var k = curKey(); S.times[k] = (S.times[k] || 0) + 1;
    paintTime();
    if (++ticks % 5 === 0) persist();
  }
  function startTimer() { clearInterval(tickTimer); tickTimer = setInterval(tick, 1000); }

  /* ---------- submit ---------- */
  function summaryHtml(scope) {
    var rows = '', marked = 0;
    scope.forEach(function (si) {
      var c = counts(si);
      marked += c.mark + c.ansmark;
      rows += '<tr><td>' + G.esc(G.pick(sec(si).name)) + '</td><td>' + c.total + '</td><td>' + (c.ans + c.ansmark) + '</td><td>' + (c.notans + c.mark) + '</td><td>' + c.notvis + '</td></tr>';
    });
    return '<table class="x-table"><thead><tr><th>' + G.t('th_section') + '</th><th>' + G.t('th_total') + '</th><th>' + G.t('th_ans') + '</th><th>' + G.t('th_notans') + '</th><th>' + G.t('th_notvis') + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      (marked ? '<p>' + G.t('lg_mark') + ': <b>' + marked + '</b></p>' : '');
  }
  function openSubmit() {
    var last = S.si === test.sections.length - 1, perSec = test.sectionwise && !last;
    var scope = perSec ? [S.si] : test.sections.map(function (_, i) { return i; });
    UI.modal = perSec ? 'section' : 'test';
    document.getElementById('xModal').innerHTML = '<div class="x-modal" role="dialog" aria-modal="true" aria-labelledby="mh"><div class="x-dialog"><h2 id="mh">' + G.t(perSec ? 'sub_h_sec' : 'sub_h') + '</h2><p>' + G.t(perSec ? 'sub_p_sec' : 'sub_p') + '</p>' +
      summaryHtml(scope) + '<div class="row"><button class="xb" type="button" data-act="cancel">' + G.t('sub_no') + '</button><button class="xb save" type="button" data-act="confirm">' + G.t('sub_yes') + '</button></div></div></div>';
    var b = document.querySelector('#xModal [data-act="confirm"]'); if (b) b.focus();
  }
  function closeModal() { UI.modal = null; document.getElementById('xModal').innerHTML = ''; }
  function confirmSubmit() {
    var perSec = UI.modal === 'section';
    closeModal();
    if (perSec) advanceSection(Date.now()); else finish(false);
  }

  function finish(timeUp) {
    if (finished) return; finished = true; clearInterval(tickTimer);
    var res = G.score(test, S.answers, S.marked, S.times);
    var rec = {
      id: 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), testId: test.id, title: test.title, exam: (test.meta && test.meta.exam) || '',
      name: S.name, lang: G.lang, date: new Date().toISOString(), used: Math.min(test.duration * 60, Math.round((Date.now() - S.start) / 1000)),
      result: res, answers: S.answers, marked: S.marked, times: S.times
    };
    G.attempts.add(rec); G.session.clear(id);
    window.removeEventListener('beforeunload', warn);
    var go = function () { location.replace('result.html?a=' + encodeURIComponent(rec.id)); };
    if (timeUp) {
      document.getElementById('xModal').innerHTML = '<div class="x-modal" role="alertdialog" aria-modal="true"><div class="x-dialog"><h2>' + G.t('timeup_h') + '</h2><p>' + G.t('timeup_p') + '</p></div></div>';
      setTimeout(go, 1500);
    } else go();
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
  }

  /* ---------- start / resume ---------- */
  function warn(e) { e.preventDefault(); e.returnValue = G.t('leave_warn'); return e.returnValue; }
  function guard(e) { if (document.body.classList.contains('in-exam')) e.preventDefault(); }
  function run() {
    document.body.classList.add('in-exam');
    shell(); paintAll(); startTimer();
    window.addEventListener('beforeunload', warn);
    document.addEventListener('contextmenu', guard); document.addEventListener('copy', guard); document.addEventListener('cut', guard);
    tick();
  }
  function begin() {
    var name = document.getElementById('cname').value.trim() || G.t('cand_default');
    G.sset('gsmt_name', name === G.t('cand_default') ? '' : name);
    try { var el = document.documentElement; if (el.requestFullscreen) el.requestFullscreen().catch(function () {}); } catch (e) {}
    var now = Date.now();
    S = { v: 1, id: id, name: name, lang: G.lang, start: now, si: 0, qi: 0, answers: {}, marked: {}, visited: {}, times: {}, secStart: { 0: now } };
    visit(); G.session.set(id, S); run();
  }
  function resume() {
    S = G.session.get(id); if (!S) return intro();
    if (S.lang && S.lang !== G.lang) G.setLang(S.lang);
    try { var el = document.documentElement; if (el.requestFullscreen) el.requestFullscreen().catch(function () {}); } catch (e) {}
    run();
  }

  /* ---------- events ---------- */
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    var a = b.getAttribute('data-act');
    if (a === 'begin') return begin();
    if (!S || !document.body.classList.contains('in-exam')) {
      if (a === 'resume') resume();
      else if (a === 'discard') { G.session.clear(id); intro(); }
      return;
    }
    if (UI.modal && a !== 'cancel' && a !== 'confirm') return;
    var k = curKey();
    if (a === 'save') { S.marked[k] = 0; delete S.marked[k]; move(1); }
    else if (a === 'mark') { S.marked[k] = 1; move(1); }
    else if (a === 'clear') { delete S.answers[k]; delete S.marked[k]; persist(); paintQ(); paintSide(); }
    else if (a === 'back') move(-1);
    else if (a === 'next') move(1);
    else if (a === 'goto') jump(S.si, +b.getAttribute('data-i'));
    else if (a === 'tab') { var i = +b.getAttribute('data-i'); if (!test.sectionwise) jump(i, 0); }
    else if (a === 'pal') { UI.pal = !UI.pal; paintSide(); }
    else if (a === 'submit') openSubmit();
    else if (a === 'cancel') closeModal();
    else if (a === 'confirm') confirmSubmit();
  });
  app.addEventListener('change', function (e) {
    var t = e.target;
    if (t.name === 'xo' && S) {
      S.answers[curKey()] = +t.value; persist(); paintSide();
      var labs = document.querySelectorAll('.x-opt'); for (var i = 0; i < labs.length; i++) labs[i].classList.toggle('on', labs[i].querySelector('input').checked);
    }
    else if (t.id === 'xLang') { G.setLang(t.value); S.lang = t.value; persist(); }
    else if (t.id === 'agree') document.getElementById('begin').disabled = !t.checked;
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('#begin'); if (b && !b.disabled) begin();
    var l = e.target.closest('[data-lang-btn]');
    if (l && !document.body.classList.contains('in-exam') && test) {
      if (app.contains(l)) G.setLang(l.getAttribute('data-lang-btn'));
      var nm = document.getElementById('cname'), ag = document.getElementById('agree'), v = nm ? nm.value : '', c = ag ? ag.checked : false;
      setTimeout(function () {
        intro();
        var n2 = document.getElementById('cname'), a2 = document.getElementById('agree');
        if (n2) n2.value = v; if (a2) { a2.checked = c; document.getElementById('begin').disabled = !c; }
      }, 0);
    }
  });
  document.addEventListener('gs:lang', function () { if (S && document.body.classList.contains('in-exam') && !finished) { paintAll(); } });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S && !finished && document.body.classList.contains('in-exam')) tick(); });

  /* ---------- boot ---------- */
  G.chrome('tests');
  if (!id) { fail(); return; }
  G.fetchJSON('data/index.json').then(function (i) { for (var n = 0; n < i.tests.length; n++) if (i.tests[n].id === id) return i.tests[n].file; return 'data/tests/' + id + '.json'; })
    .catch(function () { return 'data/tests/' + id + '.json'; })
    .then(function (f) { return G.fetchJSON(f); })
    .then(function (t) { test = t; intro(); })
    .catch(fail);
})();
