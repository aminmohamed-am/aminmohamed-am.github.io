(function () {
  // periods exactly as Amin gave them
  var PERIODS = { 'Saudi sales': '2026', 'Egypt sales': '2023 \u2013 2025' };

  function styleOnce() {
    if (document.getElementById('np-css')) return;
    var st = document.createElement('style');
    st.id = 'np-css';
    st.textContent = [
      '.pf-period{display:block;margin-top:6px;font-style:normal;font-weight:400;',
      'font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8d8d99;',
      'line-height:1.3}'
    ].join('');
    document.head.appendChild(st);
  }

  function apply() {
    var stats = document.querySelector('.pf-stats');
    if (!stats) return false;
    styleOnce();
    var cells = stats.querySelectorAll('.pf-stat');
    for (var i = 0; i < cells.length; i++) {
      var cell = cells[i];
      var label = cell.querySelector('span');
      if (!label) continue;
      var key = label.textContent.trim();
      if (!PERIODS.hasOwnProperty(key)) continue;
      if (cell.querySelector('.pf-period')) continue;
      var em = document.createElement('em');
      em.className = 'pf-period';
      em.textContent = PERIODS[key];
      cell.appendChild(em);
    }
    return true;
  }

  var tries = 0;
  (function wait() {
    if (apply()) return;
    if (++tries > 80) return;
    setTimeout(wait, 100);
  })();
  setInterval(apply, 1500);
})();
