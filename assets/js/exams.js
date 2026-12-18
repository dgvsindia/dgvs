/* Exam directory: search and category filter, grouped by category. */
(function () {
  'use strict';
  var G = window.GS, data = null, params = new URLSearchParams(location.search);
  var F = { cat: params.get('cat') || '', q: params.get('q') || '' };
  function sync() { var p = new URLSearchParams(); if (F.cat) p.set('cat', F.cat); if (F.q) p.set('q', F.q); var s = p.toString(); try { history.replaceState(null, '', location.pathname + (s ? '?' + s : '')); } catch (e) {} }
  function chip(label, val, on) { return '<button type="button" class="chip" data-cat="' + G.esc(val) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + G.esc(label) + '</button>'; }
  function match(e) {
    if (!F.q) return true;
    var hay = (e.n.en + ' ' + e.n.hi + ' ' + e.full + ' ' + e.id.replace(/-/g, ' ')).toLowerCase();
    return F.q.toLowerCase().split(/\s+/).filter(Boolean).every(function (w) { return hay.indexOf(w) >= 0; });
  }
  function render() {
    if (!data) return;
    var cats = data.categories.filter(function (c) { return G.examsIn(data, c.id).length; });
    document.getElementById('catChips').innerHTML = chip(G.t('all'), '', !F.cat) + cats.map(function (c) { return chip(G.pick(c.name), c.id, F.cat === c.id); }).join('');
    document.getElementById('q').value = F.q;
    var out = '', total = 0;
    cats.forEach(function (c) {
      if (F.cat && F.cat !== c.id) return;
      var list = G.examsIn(data, c.id).filter(match); if (!list.length) return;
      total += list.length;
      out += '<section id="c-' + c.id + '" style="margin-bottom:34px"><div class="sec-head row" style="margin-bottom:14px"><div><h2 style="font-size:1.25rem">' + G.esc(G.pick(c.name)) + '</h2><p>' + G.esc(G.pick(c.desc)) + ' · ' + G.t('count_exams', { n: list.length }) + '</p></div></div><div class="egrid">' + list.map(function (e) { return G.examCard(data, e); }).join('') + '</div></section>';
    });
    document.getElementById('groups').innerHTML = out;
    document.getElementById('empty').hidden = total > 0;
  }
  G.chrome('exams');
  document.getElementById('q').addEventListener('input', function (e) { F.q = e.target.value.trim(); sync(); render(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (b && data) { F.cat = b.getAttribute('data-cat'); sync(); render(); }
    if (e.target.id === 'clear') { F = { cat: '', q: '' }; sync(); render(); }
  });
  document.addEventListener('gs:lang', render);
  G.loadExams().then(function (d) { data = d; render(); }).catch(function () { G.fail(); });
})();
