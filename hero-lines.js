(function () {
  var LABEL = 'Amin Mohamed Amin \u00b7 Senior Account Manager';
  var SLOT = 5;           // seconds each headline holds
  var N = 3;
  var TOTAL = SLOT * N;   // full loop
  var MOBILE_SIZE = 34;   // approved phone size

  var PAIRS = [
    {
      l1: 'I run the account.', l1m: 'I run the account.',
      l2: 'I grow the numbers.',
      sub: 'Five years across Egypt and Saudi Arabia. 50+ brands, 100M+ people reached, and one owner for strategy, media buying, creative and the team that delivers it.'
    },
    {
      l1: '50+ brands.', l1m: '50+ brands.',
      l2: 'EGP 21M and SAR 11M in sales.',
      sub: 'Five years of account management in Egypt and Saudi Arabia: 40+ campaigns in Egypt, 20+ in Saudi, and the social, ads, creative and copywriting team managed on every Saudi account.'
    },
    {
      l1: 'The account stops slipping', l1m: 'Accounts don\'t slip',
      l2: 'when one person owns it.',
      sub: 'Five years across Egypt and Saudi Arabia, 50+ brands, 100M+ people reached. I take the brief, set the strategy, run the media and creative, and stay the single point of contact.'
    }
  ];

  function styleOnce() {
    if (document.getElementById('hero-lines-css')) return;
    var st = document.createElement('style');
    st.id = 'hero-lines-css';
    // same enter/exit motion as the page's own pf-cycle, retimed to a 10s slot inside a 30s loop
    st.textContent = [
      '.pf-line,.pf-sub-anim{animation-name:pf-hero3!important;animation-duration:' + TOTAL + 's!important;',
      'animation-timing-function:linear!important;animation-iteration-count:infinite!important;',
      'animation-fill-mode:both!important}',
      '@keyframes pf-hero3{',
      '0%{opacity:0;transform:translateY(24px) scale(.98)}',
      '4.27%,29.07%{opacity:1;transform:none}',
      '33.33%,to{opacity:0;transform:translateY(-24px) scale(.98)}}',
      '.pf-tag-name{display:block;font-weight:700}',
      '.pf-tag-role{display:block;font-weight:400}',
      '.pf-sub-wrap{position:relative;max-width:480px;margin-top:24px}',
      '.pf-sub-wrap .pf-sub{position:absolute;left:0;top:0;width:100%;margin:0}'
    ].join('');
    document.head.appendChild(st);
  }

  function lineCount(el) {
    // rects for one visual line can differ by a pixel (the inline-block .pf-g box),
    // so cluster tops instead of counting distinct values
    var r = document.createRange();
    r.selectNodeContents(el);
    var rects = r.getClientRects(), tops = [], i;
    for (i = 0; i < rects.length; i++) {
      if (rects[i].height < 1) continue;
      tops.push(rects[i].top);
    }
    tops.sort(function (a, b) { return a - b; });
    var tol = parseFloat(getComputedStyle(el).fontSize) * 0.6, n = 0;
    for (i = 0; i < tops.length; i++) {
      if (i === 0 || tops[i] - tops[i - 1] > tol) n++;
    }
    return n;
  }

  function lastLineWords(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, tops = [], maxTop = -1e9;
    while ((n = w.nextNode())) {
      var s = n.nodeValue, re = /\S+/g, m;
      while ((m = re.exec(s))) {
        var r = document.createRange();
        r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        var t = r.getBoundingClientRect().top;
        tops.push(t);
        if (t > maxTop) maxTop = t;
      }
    }
    var tol = parseFloat(getComputedStyle(el).fontSize) * 0.6, c = 0, i;
    for (i = 0; i < tops.length; i++) if (maxTop - tops[i] <= tol) c++;
    return c;
  }

  function fits(el, stage, maxLines) {
    return lineCount(el) <= maxLines && el.offsetHeight <= stage.clientHeight + 1;
  }

  function teardown() {
    var stage = document.querySelector('.pf-stage');
    var wrap = document.querySelector('.pf-sub-wrap');
    if (wrap && wrap.parentNode) {
      var p = document.createElement('p');
      p.className = 'pf-sub';
      p.textContent = PAIRS[0].sub;
      wrap.parentNode.insertBefore(p, wrap);
      wrap.parentNode.removeChild(wrap);
    }
    if (stage) {
      stage.innerHTML = '';
      stage.removeAttribute('data-hero-lines');
    }
  }

  function apply() {
    var stage = document.querySelector('.pf-stage');
    var sub = document.querySelector('.pf-sub');
    var tag = document.querySelector('.pf-tag');
    var cvRow = document.querySelector('.pf-cv-row');
    if (!stage || !sub || !cvRow) return false;
    if (stage.getAttribute('data-hero-lines') === 'done') return true;

    styleOnce();
    var beforeSubH = sub.offsetHeight;
    var wide = window.matchMedia('(min-width:768px)').matches;

    stage.innerHTML = '';
    var lines = [], i, j;
    for (i = 0; i < N; i++) {
      var h1 = document.createElement('h1');
      h1.className = 'pf-line';
      h1.style.animationDelay = (i * SLOT) + 's';
      h1.appendChild(document.createTextNode(wide ? PAIRS[i].l1 : PAIRS[i].l1m));
      h1.appendChild(document.createElement('br'));
      var g = document.createElement('span');
      g.className = 'pf-g';
      g.textContent = PAIRS[i].l2;
      h1.appendChild(g);
      stage.appendChild(h1);
      lines.push(h1);
    }

    if (wide) {
      // desktop: the approved sizes 76 / 66.5 / 75, kept in proportion.
      // if the visitor's font is wider and one headline would take a third line,
      // all three scale down together so the rotation keeps one consistent size.
      var bases = [76, 66.5, 75], sc = 1, ok = true, step;
      for (step = 0; step <= 40; step++) {
        sc = 1 - step * 0.01;
        ok = true;
        for (i = 0; i < N; i++) {
          lines[i].style.fontSize = (bases[i] * sc).toFixed(2) + 'px';
          if (!fits(lines[i], stage, 2)) { ok = false; break; }
        }
        if (ok) break;
      }
      for (i = 0; i < N; i++) lines[i].style.fontSize = (bases[i] * sc).toFixed(2) + 'px';
    } else {
      // phone: the approved 34px for all three, stepped down only if a headline
      // would take a fourth line or strand a single word, so nothing overflows
      var m = MOBILE_SIZE, okm;
      for (; m > 20; m -= 0.5) {
        okm = true;
        for (i = 0; i < N; i++) {
          lines[i].style.fontSize = m + 'px';
          if (lineCount(lines[i]) > 3 || lines[i].offsetHeight > stage.clientHeight + 1 || lastLineWords(lines[i]) < 2) { okm = false; break; }
        }
        if (okm) break;
      }
      for (i = 0; i < N; i++) lines[i].style.fontSize = m + 'px';
    }

    // sub: same slot timing, fixed reserved height so nothing below jumps
    var wrap = document.createElement('div');
    wrap.className = 'pf-sub-wrap';
    sub.parentNode.insertBefore(wrap, sub);
    var subs = [];
    for (j = 0; j < N; j++) {
      var p = document.createElement('p');
      p.className = 'pf-sub pf-sub-anim';
      p.style.animationDelay = (j * SLOT) + 's';
      p.textContent = PAIRS[j].sub;
      wrap.appendChild(p);
      subs.push(p);
    }
    sub.parentNode.removeChild(sub);
    var maxH = 0;
    for (j = 0; j < N; j++) maxH = Math.max(maxH, subs[j].offsetHeight);
    wrap.style.height = Math.max(maxH, beforeSubH) + 'px';

    if (tag) {
      // reset to the single-line label so the measurement is always from the same start
      tag.style.marginBottom = '';
      tag.style.marginTop = '';
      tag.textContent = LABEL;
      var h0 = tag.offsetHeight;
      var mb0 = parseFloat(getComputedStyle(tag).marginBottom) || 0;

      tag.textContent = '';
      var l1 = document.createElement('span');
      l1.className = 'pf-tag-name';
      l1.textContent = 'Amin Mohamed Amin';
      var l2 = document.createElement('span');
      l2.className = 'pf-tag-role';
      l2.textContent = 'Senior Account Manager';
      tag.appendChild(l1);
      tag.appendChild(l2);

      var h1 = tag.offsetHeight;
      // the extra line is absorbed half above and half below the label, so the
      // hero content keeps its exact height and nothing below the label moves
      var half = (h1 - h0) / 2;
      tag.style.marginTop = (-half) + 'px';
      tag.style.marginBottom = Math.max(0, mb0 - half) + 'px';
    }
    stage.setAttribute('data-hero-lines', 'done');
    return true;
  }

  var tries = 0;
  (function wait() {
    if (apply()) return;
    if (++tries > 80) return;
    setTimeout(wait, 100);
  })();

  // keep the hero if the bundle re-renders it, and re-fit when the breakpoint or width changes
  var lastW = window.innerWidth, lastWide = window.matchMedia('(min-width:768px)').matches, tmr = null;
  setInterval(function () {
    var stage = document.querySelector('.pf-stage');
    if (!stage) return;
    if (stage.getAttribute('data-hero-lines') === 'done' && stage.querySelectorAll('h1').length === N) return;
    teardown();
    apply();
  }, 1500);

  window.addEventListener('resize', function () {
    clearTimeout(tmr);
    tmr = setTimeout(function () {
      var wide = window.matchMedia('(min-width:768px)').matches;
      if (wide !== lastWide || Math.abs(window.innerWidth - lastW) > 40) {
        lastWide = wide; lastW = window.innerWidth;
        teardown();
        apply();
      }
    }, 250);
  });
})();
