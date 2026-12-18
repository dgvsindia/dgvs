(function () {
  'use strict';
  var G = window.GS, notes = null;
  function render() {
    if (!notes) return;
    document.getElementById('notes').innerHTML = notes.map(function (n) {
      return '<article class="note"><span class="badge hot">' + G.esc(n.tag) + '</span><h3>' + G.esc(G.pick(n.title)) + '</h3><ul>' + n.points.map(function (p) { return '<li>' + G.esc(G.pick(p)) + '</li>'; }).join('') + '</ul></article>';
    }).join('');
  }
  G.chrome('notes');
  document.addEventListener('gs:lang', render);
  G.fetchJSON('data/notes.json').then(function (d) { notes = d.notes; render(); }).catch(function () { G.fail(); });
})();
