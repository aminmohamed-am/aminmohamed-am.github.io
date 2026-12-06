(function () {
  var CARDS = [
    ['Account & Client Management', ['Strategic Account Management', 'Client Relationship Management', 'Client Retention & Satisfaction', 'Stakeholder Management']],
    ['Strategy & Business Growth', ['Marketing Strategy Development', 'Business Development', 'Upselling & Cross-selling', 'Account Growth & Revenue Management']],
    ['Project & Team Management', ['Team Leadership', 'Project Management', 'Resource Allocation', 'Cross-functional Team Coordination']],
    ['Performance & Marketing', ['KPI Setting & Performance Tracking', 'Campaign Performance Analysis', 'Budget Planning & Management', 'Marketing Strategy & Execution']]
  ];

  var css = [
    '.pf-skills-grid{display:grid;gap:14px;margin-top:32px;grid-template-columns:1fr}',
    '@media(min-width:640px){.pf-skills-grid{grid-template-columns:repeat(2,1fr)}}',
    '@media(min-width:1100px){.pf-skills-grid{grid-template-columns:repeat(4,1fr)}}',
    '.pf-skills-card{padding:24px;display:flex;flex-direction:column;gap:14px}',
    '.pf-skills-card h3{font-size:20px;font-weight:700;letter-spacing:-.03em;line-height:1.18;color:#f4f4f8}',
    '.pf-skills-list{list-style:none;margin:0;padding:0}',
    '.pf-skills-list li{font-size:14px;line-height:1.35;color:#cdbfb2;padding:9px 0;border-top:1px solid rgba(255,255,255,.09)}'
  ].join('\n');

  function addStyle() {
    if (document.getElementById('pf-skills-style')) return;
    var st = document.createElement('style');
    st.id = 'pf-skills-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function build() {
    var sec = document.createElement('section');
    sec.className = 'pf-sec';
    sec.id = 'skills';

    var h2 = document.createElement('h2');
    h2.className = 'pf-h2';
    var g = document.createElement('span');
    g.className = 'pf-g';
    g.textContent = 'Skills';
    h2.appendChild(g);
    sec.appendChild(h2);

    var grid = document.createElement('div');
    grid.className = 'pf-skills-grid';
    CARDS.forEach(function (c) {
      var card = document.createElement('div');
      card.className = 'pf-glass pf-skills-card';
      var h = document.createElement('h3');
      h.textContent = c[0];
      card.appendChild(h);
      var ul = document.createElement('ul');
      ul.className = 'pf-skills-list';
      c[1].forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      card.appendChild(ul);
      grid.appendChild(card);
    });
    sec.appendChild(grid);
    return sec;
  }

  function addNav() {
    var aboutLink = document.querySelector('.pf-links a[href="#about"]');
    if (!aboutLink) return;
    if (document.querySelector('.pf-links a[href="#skills"]')) return;
    var sk = document.createElement('a');
    sk.setAttribute('href', '#skills');
    sk.textContent = 'Skills';
    aboutLink.parentNode.insertBefore(sk, aboutLink.nextSibling);
  }

  var reinserts = 0;
  function ensure() {
    addNav();
    var about = document.getElementById('about');
    if (!about || !about.parentNode) return false;
    if (document.getElementById('skills')) return true;
    if (reinserts > 5) return false;
    reinserts++;
    addStyle();
    about.parentNode.insertBefore(build(), about.nextSibling);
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
      if (!document.getElementById('skills')) ensure();
    });
    try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    setTimeout(function () { mo.disconnect(); }, 20000);
  });
})();
