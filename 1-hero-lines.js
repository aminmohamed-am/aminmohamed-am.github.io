(function () {
  var LABEL = 'Amin Mohamed Amin \u00b7 Senior Account Manager';
  var SLOT = 10;          // seconds each headline holds
  var N = 3;
  var TOTAL = SLOT * N;   // 30s loop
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
      '2.13%,31.2%{opacity:1;transform:none}',
      '33.33%,to{opacity:0;transform:translateY(-24px) scale(.98)}}',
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
      // desktop: per headline size, each fills the fixed 230px box in two lines
      for (i = 0; i < N; i++) {
        var f = parseFloat(getComputedStyle(lines[i]).fontSize);
        lines[i].style.fontSize = f + 'px';
        while (f > 28 && !fits(lines[i], stage, 2)) { f -= 0.5; lines[i].style.fontSize = f + 'px'; }
      }
    } else {
      // phone: the approved 34px for all three; only shrink if it cannot fit the 150px box
      for (i = 0; i < N; i++) {
        var m = MOBILE_SIZE;
        lines[i].style.fontSize = m + 'px';
        while (m > 20 && lines[i].offsetHeight > stage.clientHeight + 1) { m -= 0.5; lines[i].style.fontSize = m + 'px'; }
      }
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

    if (tag) tag.textContent = LABEL;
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
