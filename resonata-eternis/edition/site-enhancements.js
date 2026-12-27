(()=> {
  const groups = [
    { name: 'Start here', test: /^(home|the witness remains|about|who is barran dodger|meet canon)$/i },
    { name: 'Life & ministry', test: /man|journey|history|biograph|experience|legacy|church|ministry|human purpose/i },
    { name: 'Faith & writings', test: /gospel|prophe|scripture|declaration|philosop|theolog|narration|book|publication|complete works|manuscript/i },
    { name: 'Library & collections', test: /library|catalog|reading room|archive discovery|archive atlas|source archive|works|collection/i },
    { name: 'Evidence & examination', test: /evidence|documentary|independent|examination|investigation|correspondence|legal|rights|forensic|audit|verification|researcher|media|historical atlas|accountability/i },
    { name: 'Governance & methodology', test: /editorial|constitution|policy|mandate|sovereign|methodology|why evidence|terminology/i },
    { name: 'Connect', test: /support|contact|participation|enquir/i }
  ];
  const fallbackLinks = [
    ['Home','index.html'],['Profile','professional-profile.html'],['Journey','experience.html'],
    ['Ministry','ministry.html'],['Gospel Library','gospels.html'],['Books & Publications','publications.html'],
    ['Documentary Archive','evidence.html'],['Archive Atlas','archive-atlas.html'],
    ['Independent Examination','independent-examination.html'],['Meet Canon','/Barrandodger/resonata-eternis/edition/canon.html'],['Narrations','/Barrandodger/resonata-eternis/edition/narrations.html'],['Contact','contact.html']
  ];
  const clean = value => (value || '').replace(/\s+/g, ' ').trim();
  const ensureStyles = () => {
    if (document.querySelector('link[href$="site-enhancements.css"]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/Barrandodger/resonata-eternis/edition/site-enhancements.css';
    document.head.appendChild(link);
  };
  const buildGroups = nav => {
    if (!nav || nav.dataset.grouped === 'true') return;
    const anchors = [...nav.querySelectorAll(':scope > a')];
    const seen = new Set();
    const links = anchors.filter(a => {
      const key = (a.getAttribute('href') || '').trim() + '|' + clean(a.textContent).toLowerCase();
      if (seen.has(key)) { a.remove(); return false; }
      seen.add(key); return true;
    });
    const buckets = groups.map(g => ({ name:g.name, links:[] }));
    links.forEach(a => {
      const label = clean(a.textContent), href = (a.getAttribute('href') || '').toLowerCase();
      let index = groups.findIndex(g => g.test.test(label));
      if (/support|contact|participation|enquir/.test(label + ' ' + href)) index = 6;
      if (index < 0) index = /evidence|archive|audit|examination|legal|correspondence/.test(href) ? 4 :
        /gospel|prophe|scripture|book|publication|manuscript/.test(href) ? 2 : 1;
      buckets[index].links.push(a);
    });
    nav.replaceChildren();
    buckets.filter(b => b.links.length).forEach(b => {
      const details = document.createElement('details'); details.className = 'nav-group';
      const summary = document.createElement('summary'); summary.textContent = b.name;
      const panel = document.createElement('div'); panel.className = 'nav-group-panel';
      b.links.forEach(a => panel.appendChild(a));
      details.append(summary,panel);
      if (b.links.some(a => a.getAttribute('aria-current') === 'page')) details.open = true;
      nav.appendChild(details);
    });
    nav.dataset.grouped = 'true';
  };
  const ensureCanonLinks = nav => {
    const links = [
      ['Meet Canon','/Barrandodger/resonata-eternis/edition/canon.html'],
      ['Narrations','/Barrandodger/resonata-eternis/edition/narrations.html']
    ];
    links.forEach(([label,href]) => {
      if ([...nav.querySelectorAll('a')].some(a => (a.getAttribute('href') || '').replace(/\/$/,'') === href)) return;
      const a = document.createElement('a'); a.href = href; a.textContent = label; nav.appendChild(a);
    });
  };
  const ensureNavigation = () => {
    let nav = document.querySelector('.navlinks');
    if (!nav) {
      nav = document.querySelector('nav .links, .site-head .links, header .links, header nav');
      if (nav) nav.classList.add('navlinks');
    }
    if (!nav) {
      const header = document.createElement('header'); header.className = 'site-head canon-generated-head';
      const wrap = document.createElement('div'); wrap.className = 'wrap';
      const row = document.createElement('div'); row.className = 'nav';
      const brand = document.createElement('a'); brand.className = 'brand'; brand.href = 'index.html';
      brand.append(document.createTextNode('Resonata Eternis'));
      const small = document.createElement('small'); small.textContent = 'The Witness Remains'; brand.appendChild(small);
      nav = document.createElement('nav'); nav.className = 'navlinks'; nav.setAttribute('aria-label','Main navigation');
      fallbackLinks.forEach(([label,href]) => { const a=document.createElement('a');a.textContent=label;a.href=href;nav.appendChild(a); });
      row.append(brand,nav);wrap.appendChild(row);header.appendChild(wrap);
      const main = document.querySelector('main, [role="main"], article');
      document.body.insertBefore(header, main || document.body.firstChild);
    }
    ensureCanonLinks(nav);
    buildGroups(nav);
  };
  const run = () => {
    ensureStyles();
    ensureNavigation();
    const main = document.querySelector('main, [role="main"], article');
    if (main && !main.id) main.id = 'main-content';
    if (!document.querySelector('.skip-link')) {
      const skip=document.createElement('a');skip.className='skip-link';skip.href='#main-content';skip.textContent='Skip to main content';
      document.body.insertBefore(skip,document.body.firstChild);
    }
    const declaration=document.querySelector('.front-declaration .declaration-body');
    if (declaration && !declaration.parentElement.matches('details')) {
      const details=document.createElement('details');details.className='declaration-full-text';
      const summary=document.createElement('summary');summary.textContent='Read the complete author declaration';
      declaration.parentNode.insertBefore(details,declaration);details.append(summary,declaration);
    }
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();