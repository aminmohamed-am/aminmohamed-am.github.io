/* Numbers strip: each figure counts up from zero the first time the strip
   scrolls into view. Values, markup and styling are untouched - only the
   digits change while it runs, and they land on the figure already in the page. */
(function () {
  var DURATION = 1600;
  var EASE = function (t) { return 1 - Math.pow(1 - t, 3); };

  function parts(el) {
    if (el.__cu) return el.__cu;
    var node = null;
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.textContent.trim() !== '') { node = n; break; }
    }
    if (!node) return null;
    var m = node.textContent.trim().match(/^(\d+(?:[.,]\d+)?)(.*)$/);
    if (!m) return null;
    var raw = m[1].replace(',', '.');
    var p = {
      node: node,
      value: parseFloat(raw),
      decimals: raw.indexOf('.') > -1 ? 1 : 0,
      suffix: m[2]
    };
    el.__cu = p;
    return p;
  }

  function draw(p, progress) {
    var v = p.value * progress;
    var text = p.decimals
      ? (Math.round(v * 10) / 10).toFixed(1)
      : String(Math.round(v));
    p.node.textContent = text + p.suffix;
  }

  function run(list) {
    var start = null;
    function step(now) {
      if (start === null) start = now;
      var progress = Math.min(1, (now - start) / DURATION);
      var eased = EASE(progress);
      for (var i = 0; i < list.length; i++) draw(list[i], eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function start() {
    var strip = document.querySelector('.pf-stats');
    if (!strip) { setTimeout(start, 120); return; }

    var list = [];
    var nodes = strip.querySelectorAll('.pf-stat b');
    for (var i = 0; i < nodes.length; i++) {
      var p = parts(nodes[i]);
      if (p) list.push(p);
    }
    if (!list.length) return;

    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) return;

    for (var j = 0; j < list.length; j++) draw(list[j], 0);

    var fired = false;
    var go = function () {
      if (fired) return;
      fired = true;
      run(list);
    };

    if (!('IntersectionObserver' in window)) { go(); return; }
    var io = new IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        if (entries[k].isIntersecting) { go(); io.disconnect(); return; }
      }
    }, { threshold: 0.35 });
    io.observe(strip);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
