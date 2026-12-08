(function () {
  // Amin sends the quotes one at a time, 2 in English and 6 in Arabic, mixed in
  // this order. Real quotes are used verbatim; the rest stay visible placeholders.
  var QUOTES = [
    { en: 'Amin, I really appreciate how you managed our account You were always attentive to our needs quick to respond, and clear in your communication It made the whole experience much smoother and I always felt that our business was in good hands.', who: 'Yellow Pages Egypt' },
    { en: 'What I appreciated most about working with you Amin, was your ability to understand our business beyond the marketing requirements You always came up with thoughtful ideas and recommendations that aligned with our goals Your input was genuinely valuable to our team', who: 'Yellow Pages Egypt' },
    { ar: 'بصراحة يا أمين، التعامل معاك كان مريح جدًا كنت دايمًا فاهم إحنا محتاجين إيه وبتتابع معانا كل التفاصيل باستمرار و أكتر حاجة قدرتها فيك إنك بتسمع للعميل وبتحاول توصل معاه لأفضل نتيجة', who: 'Client, Yellow Pages Egypt' },
    { ar: 'أمين حابب أشكرك على مجهودك معانا كنت دايمًا بتقدم أفكار مختلفة وبتناقش معانا في أفضل طريقة نحقق بيها أهدافنا مش مجرد تنفيذ المطلوب وخلاص و واضح إن عندك فهم كويس للتسويق وطبيعة البيزنس', who: 'Royal Hills' },
    { ar: 'من الحاجات اللي فرقت معانا في الشغل معاك يا أمين هي قدرتك على تنظيم التيمات ومتابعة التنفيذ حتى لما كان بيحصل ضغط أو تغييرات في المطلوب كنت بتعرف ترتب الأولويات وتخلي الشغل مستمر بشكل منظم', who: 'Yellow Pages Egypt' },
    { ar: 'أمين يعطيك العافية على تعاونك معنا كنت دائمًا حريص على متابعة التفاصيل والتأكد إن كل شيء ماشي حسب المتفق عليه تواصلك واضح واهتمامك بالشغل كان ملحوظ، وسعدنا جدًا بالتعامل معك', who: 'Maraseel' },
    { ar: 'اللي ميّز تجربتنا معاك يا أمين هو اهتمامك بفهم احتياجاتنا قبل ما تقترح أي حلول كنت تسمع لنا وتشاركنا أفكار مناسبة لطبيعة نشاطنا وهذا خلّى التعاون بيننا أسهل وأكثر فاعلية شكرًا لك يا أمين', who: 'Maraseel' },
    { ar: 'أمين بصراحة ارتحنا كثير في التعامل معك كنت دائمًا قريب من احتياجاتنا وتحرص إن الصورة تكون واضحة لنا في كل مرحلة أكثر شيء نقدّره فيك إنك ما تكتفي بمتابعة الشغل لكن تهتم إن النتيجة النهائية تكون على مستوى توقعاتنا تجربة مميزة وشكرًا لك على احترافيتك', who: 'Client, Maraseel' }
  ];
  var PLACEHOLDER = 'This card is waiting for its quote.';

  var css = [
    '.pf-marquee{position:relative;margin-top:34px;overflow:hidden;cursor:pointer;contain:content;touch-action:pan-y;-webkit-user-select:none;user-select:none}',
    '.pf-marquee.is-dragging{cursor:grabbing}',
    '-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);',
    'mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}',
    '.pf-marquee:focus-visible{outline:2px solid #f5dabf;outline-offset:6px;border-radius:12px}',
    '.pf-mtrack{display:flex;width:max-content;animation-name:pf-marq;animation-timing-function:linear;',
    'animation-iteration-count:infinite;will-change:transform}',
    '@keyframes pf-marq{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}',
    '.pf-mrow{display:flex;align-items:stretch;gap:16px;padding-right:16px}',
    '.pf-tcard{width:470px;max-width:86vw;flex:0 0 auto;padding:24px 26px 22px;gap:8px;',
    'height:auto;justify-content:flex-start}',
    '.pf-tquote{font-size:38px;line-height:.8;color:#f5dabf;opacity:.5;font-weight:700}',
    '.pf-ttext{font-size:15px;line-height:1.62;letter-spacing:-.01em;color:#e2d8cd}',
    '.pf-ttext.ph{color:#a5a5b3}',
    '.pf-tph{margin-top:auto;align-self:flex-start;font-size:10px;font-weight:600;letter-spacing:.18em;',
    'text-transform:uppercase;color:#d98089;border:1px solid rgba(217,128,137,.5);padding:5px 9px;border-radius:999px}',
    '.pf-twho{margin-top:auto;align-self:flex-start;font-size:10px;font-weight:600;letter-spacing:.16em;',
    'text-transform:uppercase;color:#9aa3a1;line-height:1.35}',
    '.pf-tcard.has-who{padding-bottom:12px}',
    '.pf-tcard[dir="rtl"] .pf-twho{align-self:flex-start;text-align:right;direction:ltr;letter-spacing:.1em}',
    '.pf-tcard[dir="rtl"]{text-align:right}',
    '.pf-tcard[dir="rtl"] .pf-ttext{font-family:"Noto Sans Arabic","Segoe UI",Tahoma,sans-serif;',
    'font-size:16px;line-height:1.95;letter-spacing:0;color:#e6dcd1}',
    '.pf-tcard[dir="rtl"] .pf-tquote{color:#f5dabf}',
    '.pf-marquee:hover .pf-mtrack,.pf-marquee:focus-within .pf-mtrack{animation-play-state:paused}',
    '.pf-marquee.is-paused .pf-mtrack{animation-play-state:paused!important}',
    '@media(max-width:767px){.pf-links{gap:2px;justify-content:space-between;overflow-x:auto;',
    'scrollbar-width:none;-webkit-overflow-scrolling:touch}.pf-links::-webkit-scrollbar{display:none}',
    '.pf-links a{font-size:12px;letter-spacing:0;padding:8px 2px;white-space:nowrap}}',
    '@media(max-width:767px){.pf-marquee{-webkit-mask-image:linear-gradient(90deg,transparent,#000 3%,#000 97%,transparent);',
    'mask-image:linear-gradient(90deg,transparent,#000 3%,#000 97%,transparent)}',
    '.pf-tcard{width:330px;padding:16px 16px 15px;gap:5px}',
    '.pf-ttext{font-size:13px;line-height:1.5}.pf-tquote{font-size:24px}',
    '.pf-twho{font-size:9px;letter-spacing:.12em}.pf-tcard.has-who{padding-bottom:9px}',
    '.pf-tcard[dir="rtl"] .pf-ttext{font-size:12.5px;line-height:1.62}',
    '.pf-links a{font-size:11.5px}}',
    '@media(max-width:400px){.pf-links a{font-size:11px;padding:8px 2px}}',
    '@media(max-width:350px){.pf-sec{scroll-margin-top:150px}',
    '.pf-links{display:grid;grid-template-columns:repeat(3,auto);justify-content:center;gap:2px 14px}',
    '.pf-links a{font-size:11px;padding:6px 0;text-align:center}}',
    '@media(prefers-reduced-motion:reduce){.pf-marquee{overflow-x:auto;cursor:default}',
    '.pf-marquee .pf-mtrack{animation:none!important}}',
    '.pf-marquee .pf-glass.pf-tcard{position:relative;overflow:hidden;background:linear-gradient(152deg,rgba(255,255,255,.155),rgba(255,255,255,.055) 46%,rgba(255,255,255,.03)),radial-gradient(120% 90% at 78% 8%,rgba(126,208,196,.10),rgba(126,208,196,0) 62%),radial-gradient(120% 90% at 12% 96%,rgba(217,128,137,.09),rgba(217,128,137,0) 60%);-webkit-backdrop-filter:none;backdrop-filter:none;border:1px solid rgba(255,255,255,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 28px rgba(255,255,255,.075),inset 0 -1px 0 rgba(255,255,255,.07),0 18px 44px rgba(0,0,0,.42)}',
    '.pf-marquee .pf-glass.pf-tcard>*{position:relative;z-index:1}',
    '.pf-marquee .pf-glass.pf-tcard::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;background:radial-gradient(130% 78% at 20% -16%,rgba(255,255,255,.32),rgba(255,255,255,0) 60%)}',
    '.pf-marquee .pf-glass.pf-tcard::after{content:"";position:absolute;left:9%;right:9%;top:0;height:1px;pointer-events:none;z-index:0;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.85),rgba(255,255,255,0))}',
    '.pf-marquee .pf-glass.pf-tcard:hover{border-color:rgba(245,218,191,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 0 28px rgba(255,255,255,.1),0 22px 50px rgba(0,0,0,.45),0 0 0 1px rgba(245,218,191,.25)}',,
    '.pf-nav{position:sticky; background-color:rgba(11,21,20,.88)!important; background-image:linear-gradient(152deg,rgba(255,255,255,.18),rgba(255,255,255,.06) 46%,rgba(255,255,255,.03))!important; -webkit-backdrop-filter:blur(18px) saturate(175%);backdrop-filter:blur(18px) saturate(175%); border:1px solid rgba(255,255,255,.24); box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 24px rgba(255,255,255,.07),0 14px 34px rgba(0,0,0,.38)} #contact{position:relative; background:linear-gradient(152deg,rgba(255,255,255,.16),rgba(255,255,255,.055) 46%,rgba(255,255,255,.028)); -webkit-backdrop-filter:blur(18px) saturate(175%);backdrop-filter:blur(18px) saturate(175%); border-radius:26px; box-shadow:inset 0 0 0 1px rgba(255,255,255,.24),inset 0 1px 0 rgba(255,255,255,.5), inset 0 0 40px rgba(255,255,255,.07),0 22px 54px rgba(0,0,0,.42)} #contact::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0; background:radial-gradient(120% 70% at 18% -12%,rgba(255,255,255,.30),rgba(255,255,255,0) 62%)} #contact::after{content:"";position:absolute;left:6%;right:6%;top:0;height:1px;pointer-events:none;z-index:0; background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.8),rgba(255,255,255,0))} #contact>*{position:relative;z-index:1} #contact .pf-contacts a,#contact .pf-contacts span{ background:linear-gradient(152deg,rgba(255,255,255,.14),rgba(255,255,255,.05)); border:1px solid rgba(255,255,255,.28); box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 8px 20px rgba(0,0,0,.28)} #contact .pf-soc{ background:linear-gradient(152deg,rgba(255,255,255,.22),rgba(255,255,255,.08))!important; border:1px solid rgba(255,255,255,.3)!important; box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 16px rgba(255,255,255,.08),0 10px 22px rgba(0,0,0,.3)!important; -webkit-backdrop-filter:blur(10px) saturate(160%);backdrop-filter:blur(10px) saturate(160%)} #contact .pf-cta-btn span{ background:linear-gradient(152deg,rgba(255,255,255,.20),rgba(11,21,20,.88) 52%,rgba(11,21,20,.92))!important; box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 22px rgba(255,255,255,.07)} #contact .pf-contacts a,#contact .pf-contacts span{color:#f0edf6!important} .pf-links a{color:#f2f1f6!important}'
  ].join('');

  function addStyle() {
    if (document.getElementById('pf-testi-style')) return;
    var st = document.createElement('style');
    st.id = 'pf-testi-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function card(item, i) {
    var c = document.createElement('article');
    c.className = 'pf-glass pf-tcard';
    var text = item ? (item.ar || item.en) : null;
    if (item && item.ar) {
      c.setAttribute('dir', 'rtl');
      c.setAttribute('lang', 'ar');
    }
    var q = document.createElement('span');
    q.className = 'pf-tquote';
    q.setAttribute('aria-hidden', 'true');
    q.textContent = (item && item.ar) ? '\u201D' : '\u201C';
    c.appendChild(q);
    var p = document.createElement('p');
    p.className = 'pf-ttext' + (text ? '' : ' ph');
    p.textContent = text || PLACEHOLDER;
    c.appendChild(p);
    if (!text) {
      var b = document.createElement('span');
      b.className = 'pf-tph';
      b.textContent = 'Placeholder \u00B7 card ' + (i + 1) + ' of 8';
      c.appendChild(b);
    }
    if (item && item.who) {
      var at = document.createElement('span');
      at.className = 'pf-twho';
      at.textContent = item.who;
      c.appendChild(at);
      c.classList.add('has-who');
    }
    return c;
  }

  function row() {
    var r = document.createElement('div');
    r.className = 'pf-mrow';
    QUOTES.forEach(function (t, i) { r.appendChild(card(t, i)); });
    return r;
  }

  var durSec = 52;
  function setDuration(track) {
    var w = track.scrollWidth / 2;
    durSec = Math.max(28, Math.round(w / 55));
    track.style.animationDuration = durSec + 's';
  }

  function translateX(el, win) {
    var m = win.getComputedStyle(el).transform;
    if (!m || m === 'none') return 0;
    var inner = m.match(/matrix3?d?\(([^)]+)\)/);
    if (!inner) return 0;
    var v = inner[1].split(',').map(parseFloat);
    return v.length === 16 ? v[12] : v[4];
  }

  function build() {
    var sec = document.createElement('section');
    sec.className = 'pf-sec';
    sec.id = 'testimonials';

    var kick = document.createElement('p');
    kick.className = 'pf-kick';
    kick.textContent = 'Client testimonials';
    sec.appendChild(kick);

    var wrap = document.createElement('div');
    wrap.className = 'pf-marquee';
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'Client testimonials, scrolling. Press Enter to pause or resume.');

    var track = document.createElement('div');
    track.className = 'pf-mtrack';
    var r1 = row(), r2 = row();
    r2.setAttribute('aria-hidden', 'true');
    track.appendChild(r1);
    track.appendChild(r2);
    wrap.appendChild(track);
    sec.appendChild(wrap);

    var frac = 0, moved = 0;
    function half() { return (track.scrollWidth / 2) || 1; }
    function currentOffset() { return Math.min(1, Math.abs(translateX(track, window)) / half()); }
    function freeze(f) {
      frac = f;
      track.style.transform = 'translate3d(' + (-(frac * half())).toFixed(2) + 'px,0,0)';
      track.style.animation = 'none';
    }
    function thaw(f) {
      frac = f;
      track.style.animation = '';
      track.style.animationDuration = durSec + 's';
      track.style.animationDelay = '-' + (frac * durSec).toFixed(2) + 's';
      track.style.transform = '';
    }
    function setPaused(on) {
      wrap.classList.toggle('is-paused', on);
      wrap.setAttribute('data-paused', on ? 'true' : 'false');
      wrap.setAttribute('aria-label', on
        ? 'Client testimonials, paused. Press Enter to resume.'
        : 'Client testimonials, scrolling. Press Enter to pause or resume.');
    }
    function toggle() {
      var on = wrap.classList.contains('is-paused');
      if (on) { thaw(frac); setPaused(false); } else { freeze(currentOffset()); setPaused(true); }
    }
    var dragging = false, startX = 0, startOffset = 0, wasPaused = false;
    wrap.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true; moved = 0; startX = e.clientX;
      wasPaused = wrap.classList.contains('is-paused');
      startOffset = wasPaused ? frac : currentOffset();
      freeze(startOffset);
      wrap.classList.add('is-dragging');
      if (wrap.setPointerCapture) { try { wrap.setPointerCapture(e.pointerId); } catch (err) {} }
    });
    wrap.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > moved) moved = Math.abs(dx);
      if (moved > 3 && e.cancelable) e.preventDefault();
      var h = half();
      var off = startOffset - dx / h;
      off = ((off % 1) + 1) % 1;
      frac = off;
      track.style.transform = 'translate3d(' + (-(off * h)).toFixed(2) + 'px,0,0)';
      track.style.animation = 'none';
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      wrap.classList.remove('is-dragging');
      if (wasPaused) {
        setPaused(true);
        track.style.transform = 'translate3d(' + (-(frac * half())).toFixed(2) + 'px,0,0)';
      } else { thaw(frac); setPaused(false); }
    }
    wrap.addEventListener('pointerup', endDrag);
    wrap.addEventListener('pointercancel', endDrag);
    wrap.addEventListener('click', function () {
      if (moved > 6) { moved = 0; return; }
      toggle();
    });
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        toggle();
      }
    });

    setTimeout(function () { setDuration(track); }, 60);
    var t;
    window.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(function () { setDuration(track); }, 250);
    });
    return sec;
  }

  function addNav() {
    if (document.querySelector('.pf-links a[href="#testimonials"]')) return;
    var links = document.querySelector('.pf-links');
    if (!links) return;
    var a = document.createElement('a');
    a.setAttribute('href', '#testimonials');
    a.textContent = 'Testimonials';
    var contact = links.querySelector('a[href="#contact"]');
    if (contact) links.insertBefore(a, contact);
    else links.appendChild(a);
  }

  function ensure() {
    addNav();
    var anchor = document.getElementById('contact') || document.querySelector('.pf-foot');
    if (!anchor || !anchor.parentNode) return false;
    if (document.getElementById('testimonials')) return true;
    addStyle();
    anchor.parentNode.insertBefore(build(), anchor.nextSibling);
    return true;
  }

  var tries = 0;
  (function wait() {
    if (ensure()) return;
    if (++tries > 80) return;
    setTimeout(wait, 100);
  })();

  window.addEventListener('load', function () {
    ensure();
    var mo = new MutationObserver(function () {
      if (!document.getElementById('testimonials')) ensure();
    });
    try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    setTimeout(function () { mo.disconnect(); }, 20000);
  });
})();


(function () {
  var css = "#method .pf-steps{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important;max-width:760px;margin-left:auto;margin-right:auto}\n#method .pf-steps>.pf-glass{padding:18px 20px!important;border-radius:18px!important;gap:6px!important;\n background-color:rgba(11,21,20,.88)!important;\n background-image:linear-gradient(152deg,rgba(255,255,255,.18),rgba(255,255,255,.06) 46%,rgba(255,255,255,.03))!important;\n -webkit-backdrop-filter:blur(18px) saturate(175%);backdrop-filter:blur(18px) saturate(175%);\n border:1px solid rgba(255,255,255,.24)!important;\n box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 24px rgba(255,255,255,.07),0 14px 34px rgba(0,0,0,.38)!important}\n#method .pf-steps .pf-idx{display:none!important}\n#method .pf-steps>.pf-glass h3{font-size:19px!important;line-height:1.2}\n#method .pf-steps>.pf-glass p{font-size:14px!important;line-height:1.55!important;color:#c9c9d6!important}\n#method .pf-steps>.pf-glass:nth-child(5){grid-column:1/-1;align-items:center;justify-content:center;text-align:center}\n@media(max-width:520px){\n #method .pf-steps{gap:12px!important}\n #method .pf-steps>.pf-glass{padding:14px 14px!important;border-radius:16px!important}\n #method .pf-steps>.pf-glass h3{font-size:17px!important}\n #method .pf-steps>.pf-glass p{font-size:12.5px!important;line-height:1.5!important}\n}";
  function ensure() {
    if (document.getElementById('pf-method-style')) return;
    var st = document.createElement('style');
    st.id = 'pf-method-style';
    st.textContent = css;
    document.head.appendChild(st);
  }
  ensure();
  var mo = new MutationObserver(function () { ensure(); });
  try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setTimeout(function () { mo.disconnect(); }, 20000);
})();



(function () {
  var css = ".pf-stats{grid-template-columns:repeat(6,minmax(0,1fr))!important}\n.pf-stats>.pf-stat{grid-column:span 2!important}\n.pf-stats>.pf-stat:nth-child(7){grid-column:2/span 2!important}\n.pf-stats>.pf-stat:nth-child(8){grid-column:4/span 2!important}\n@media(max-width:767px){ .pf-stats{gap:10px!important} .pf-stat{padding:14px 6px!important;gap:4px!important} .pf-stat b{font-size:26px!important;letter-spacing:-.03em} .pf-stat b small{font-size:10px!important;letter-spacing:.1em} .pf-stat.pf-multi b{font-size:19px!important;gap:4px!important;flex-wrap:wrap} .pf-stat.pf-multi b small{font-size:10px!important} .pf-stat span{font-size:10.5px!important;line-height:1.3} .pf-stat em.pf-period{font-size:9px!important}}@media(max-width:360px){ .pf-stat b{font-size:22px!important} .pf-stat.pf-multi b{font-size:16px!important} .pf-stat span{font-size:10px!important}}";
  function ensure() {
    if (document.getElementById('pf-stats-style')) return;
    var st = document.createElement('style');
    st.id = 'pf-stats-style';
    st.textContent = css;
    document.head.appendChild(st);
  }
  ensure();
  var mo = new MutationObserver(function () { ensure(); });
  try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setTimeout(function () { mo.disconnect(); }, 20000);
})();




(function () {
  var css = ".pf-glass,.pf-soc{position:relative}\n.pf-glass>*:not(.pf-pulse),.pf-soc>*:not(.pf-pulse){position:relative;z-index:1}\n.pf-glass>.pf-pulse,.pf-soc>.pf-pulse{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;background:radial-gradient(130% 105% at 50% -14%,rgba(245,218,191,.26),rgba(245,218,191,.05) 46%,rgba(245,218,191,0) 70%);box-shadow:inset 0 0 0 1px rgba(245,218,191,.20),inset 0 0 30px rgba(245,218,191,.10);opacity:.14;animation:pf-breathe 4.6s ease-in-out infinite}\n@keyframes pf-breathe{0%,100%{opacity:.14}50%{opacity:1}}\n@media(prefers-reduced-motion:reduce){.pf-glass>.pf-pulse,.pf-soc>.pf-pulse{animation:none!important;opacity:.35}}";
  function addStyle() {
    if (document.getElementById('pf-pulse-style')) return;
    var st = document.createElement('style');
    st.id = 'pf-pulse-style';
    st.textContent = css;
    document.head.appendChild(st);
  }
  function addLayers() {
    var els = document.querySelectorAll('.pf-glass,.pf-soc');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.querySelector(':scope > .pf-pulse')) continue;
      var d = document.createElement('span');
      d.className = 'pf-pulse';
      d.setAttribute('aria-hidden', 'true');
      d.style.animationDelay = (-(i % 6) * 0.35) + 's';
      el.appendChild(d);
    }
  }
  function ensure() {
    addStyle();
    addLayers();
  }
  var tries = 0;
  (function wait() {
    ensure();
    if (document.querySelectorAll('.pf-pulse').length > 0) return;
    if (++tries > 80) return;
    setTimeout(wait, 100);
  })();
  var mo = new MutationObserver(function () { ensure(); });
  try { mo.observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  setTimeout(function () { mo.disconnect(); }, 25000);
})();



(function () {
  var css = ".pf-stats{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:0!important;align-items:stretch!important;border-top:1px solid rgba(245,218,191,.16)!important;border-bottom:1px solid rgba(245,218,191,.16)!important}\n.pf-stats>.pf-stat{grid-column:span 2!important;position:relative!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;gap:0!important;padding:20px 18px 18px!important;border-top:0!important;min-height:132px!important}\n.pf-stats>.pf-stat:nth-child(7){grid-column:1/span 3!important}\n.pf-stats>.pf-stat:nth-child(8){grid-column:4/span 3!important}\n.pf-stats>.pf-stat:nth-child(4)::after,.pf-stats>.pf-stat:nth-child(5)::after,.pf-stats>.pf-stat:nth-child(6)::after,.pf-stats>.pf-stat:nth-child(7)::after,.pf-stats>.pf-stat:nth-child(8)::after{content:\"\";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(245,218,191,.16)}\n.pf-stats>.pf-stat:nth-child(2)::before,.pf-stats>.pf-stat:nth-child(3)::before,.pf-stats>.pf-stat:nth-child(5)::before,.pf-stats>.pf-stat:nth-child(6)::before,.pf-stats>.pf-stat:nth-child(8)::before{content:\"\";position:absolute;left:0;top:14px;bottom:14px;width:1px;background:rgba(245,218,191,.16)}\n.pf-stats>.pf-stat>b{display:flex!important;flex-direction:column!important;justify-content:flex-end!important;height:62px!important;font-size:42px!important;line-height:1!important;letter-spacing:-.035em!important;padding-bottom:0!important;margin:0!important}\n.pf-stats>.pf-stat>b small{display:block!important;font-size:11px!important;line-height:1.3!important;letter-spacing:.14em!important;margin:0 0 7px 0!important;opacity:.72!important;font-weight:600!important}\n.pf-stats>.pf-stat>span{display:block!important;margin:11px 0 0 0!important;font-size:12.5px!important;line-height:1.35!important;color:#b9aea4!important;min-height:34px!important}\n.pf-stats>.pf-stat>em.pf-period{display:block!important;margin:3px 0 0 0!important;font-size:10px!important;line-height:1.3!important;letter-spacing:.12em!important;opacity:.7!important}\n.pf-stats>.pf-stat.pf-multi{display:grid!important;grid-template-columns:1fr 1fr!important;grid-template-rows:auto auto!important;column-gap:22px!important;row-gap:0!important;align-items:end!important}\n.pf-stats>.pf-stat.pf-multi>b{height:62px!important;font-size:42px!important;display:flex!important;flex-direction:column!important;justify-content:flex-end!important}\n.pf-stats>.pf-stat.pf-multi>b small{font-size:10px!important;line-height:1!important;margin-bottom:4px!important}\n.pf-stats>.pf-stat.pf-multi>span{grid-column:1/-1!important;margin-top:11px!important}\n@media(max-width:767px){\n.pf-stats>.pf-stat{padding:15px 11px 13px!important;min-height:112px!important}\n.pf-stats>.pf-stat>b{height:44px!important;font-size:25px!important}\n.pf-stats>.pf-stat>b small{font-size:8.5px!important;letter-spacing:.12em!important;margin-bottom:5px!important}\n.pf-stats>.pf-stat>span{font-size:10px!important;line-height:1.3!important;margin-top:9px!important;min-height:40px!important}\n.pf-stats>.pf-stat>em.pf-period{font-size:8.5px!important}\n.pf-stats>.pf-stat.pf-multi{display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:flex-start!important}\n.pf-stats>.pf-stat.pf-multi>b{display:flex!important;flex-direction:row!important;align-items:baseline!important;height:22px!important;font-size:15px!important;line-height:1.2!important}\n.pf-stats>.pf-stat.pf-multi>b small{display:inline!important;margin:0 5px 0 0!important;font-size:8.5px!important}\n.pf-stats>.pf-stat.pf-multi>b:last-of-type{margin-bottom:0!important}\n.pf-stats>.pf-stat.pf-multi>span{margin-top:9px!important;min-height:40px!important}\n}\n@media(max-width:360px){\n.pf-stats>.pf-stat{padding:13px 9px 11px!important;min-height:104px!important}\n.pf-stats>.pf-stat>b{height:40px!important;font-size:22px!important}\n.pf-stats>.pf-stat>span{font-size:9.5px!important;min-height:38px!important}\n.pf-stats>.pf-stat.pf-multi>b{font-size:14px!important;height:20px!important}\n}\n";
  function ensure() {
    if (document.getElementById('pf-stats2-style')) return;
    var st = document.createElement('style');
    st.id = 'pf-stats2-style';
    st.textContent = css;
    document.head.appendChild(st);
  }
  ensure();
  var mo = new MutationObserver(function () { ensure(); });
  try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setTimeout(function () { mo.disconnect(); }, 20000);
})();

(function () {
  var css = ".pf-about-text .pf-body{text-wrap:pretty}";
  function ensure() {
    if (document.getElementById('pf-about-wrap-style')) return;
    var st = document.createElement('style');
    st.id = 'pf-about-wrap-style';
    st.textContent = css;
    document.head.appendChild(st);
  }
  ensure();
  var mo = new MutationObserver(function () { ensure(); });
  try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setTimeout(function () { mo.disconnect(); }, 20000);
})();

/* WhatsApp icon in the Contact row (adds a fourth .pf-soc next to LinkedIn, Facebook, Instagram) */
(function(){
  var WA_PATH="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488";
  function add(){
    var row=document.querySelector('#contact .pf-social');
    if(!row) return false;
    if(row.querySelector('[data-pf-wa]')) return true;
    var src=row.querySelector('.pf-soc');
    var a=src?src.cloneNode(true):document.createElement('a');
    a.setAttribute('href','https://wa.me/201069392385');
    a.setAttribute('target','_blank');
    a.setAttribute('rel','noreferrer');
    a.setAttribute('aria-label','WhatsApp');
    a.setAttribute('data-pf-wa','1');
    var svg=a.querySelector('svg');
    if(!svg){svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');a.appendChild(svg);}
    while(svg.firstChild) svg.removeChild(svg.firstChild);
    var p=document.createElementNS('http://www.w3.org/2000/svg','path');
    p.setAttribute('d',WA_PATH); svg.appendChild(p);
    var pulse=a.querySelector('.pf-pulse');
    if(pulse){var d=parseFloat(getComputedStyle(pulse).animationDuration)||6;pulse.style.animationDelay=(-(d*0.62)).toFixed(2)+'s';}
    row.appendChild(a);
    return true;
  }
  if(!add()){var n=0,t=setInterval(function(){ if(add()||++n>48) clearInterval(t); },250);}
})();

/* Show the phone number with its country code in the Contact row (tel: link unchanged) */
(function(){
  var TEL="+201069392385";
  function fix(){
    var a=document.querySelector('#contact .pf-contacts a[href^="tel:"]');
    if(!a) return false;
    if(a.textContent.trim()!==TEL) a.textContent=TEL;
    return true;
  }
  if(!fix()){var n=0,t=setInterval(function(){ if(fix()||++n>48) clearInterval(t); },250);}
})();
