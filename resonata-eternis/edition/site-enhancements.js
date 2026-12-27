(()=>{
 const run=()=>{
  const nav=document.querySelector('.navlinks');
  if(nav&&!nav.dataset.grouped){
    const rawLinks=[...nav.querySelectorAll(':scope > a')];\n    const seen=new Set();\n    const links=rawLinks.filter(a=>{const key=(a.getAttribute('href')||'').trim()+'|'+(a.textContent||'').replace(/\\s+/g,' ').trim().toLowerCase();if(seen.has(key)){a.remove();return false;}seen.add(key);return true;});
    const groups=[
      {name:'Start here',test:/^(home|the witness remains|about|who is barran dodger|meet canon)$/i},
      {name:'Life & ministry',test:/man|journey|history|biograph|experience|legacy|church|ministry|human purpose|support|contact/i},
      {name:'Faith & writings',test:/gospel|prophe|scripture|declaration|philosophy|theolog|narration|book|publication|complete works|manuscript/i},
      {name:'Library & collections',test:/library|catalog|reading room|archive discovery|archive atlas|source archive|works|collection/i},
      {name:'Evidence & examination',test:/evidence|documentary|independent|examination|investigation|correspondence|legal|rights|forensic|audit|verification|researcher|media|historical atlas|accountability/i},
      {name:'Governance & methodology',test:/editorial|constitution|policy|mandate|sovereign|methodology|why evidence|terminology/i},
      {name:'Connect',test:/support|contact|participation|enquir/i}
    ];
    const buckets=groups.map(g=>({name:g.name,links:[]}));
    links.forEach(a=>{
      const label=(a.textContent||'').replace(/\\s+/g,' ').trim();
      let i=groups.findIndex(g=>g.test.test(label));
      if(i<0){const href=(a.getAttribute('href')||'').toLowerCase();i=/support|contact/.test(href)?6:/evidence|archive|audit|examination|legal|correspondence/.test(href)?4:/gospel|prophe|scripture|book|publication|manuscript/.test(href)?2:1;}
      buckets[i].links.push(a);
    });
    nav.replaceChildren();
    buckets.filter(b=>b.links.length).forEach((b,i)=>{
      const d=document.createElement('details');d.className='nav-group';
      const s=document.createElement('summary');s.textContent=b.name;d.appendChild(s);
      const panel=document.createElement('div');panel.className='nav-group-panel';
      b.links.forEach(a=>panel.appendChild(a));d.appendChild(panel);
      if(b.links.some(a=>a.getAttribute('aria-current')==='page'))d.open=true;
      nav.appendChild(d);
    });
    nav.dataset.grouped='true';
  }
  if(!document.querySelector('.skip-link')){
    const skip=document.createElement('a');skip.className='skip-link';skip.href='#main-content';skip.textContent='Skip to main content';
    document.body.insertBefore(skip,document.body.firstChild);
    const main=document.querySelector('main');if(main&&!main.id)main.id='main-content';
  }
  const declaration=document.querySelector('.front-declaration .declaration-body');
  if(declaration&&!declaration.parentElement.matches('details')){
    const details=document.createElement('details');details.className='declaration-full-text';
    const summary=document.createElement('summary');summary.textContent='Read the complete author declaration';
    declaration.parentNode.insertBefore(details,declaration);details.append(summary,declaration);
  }
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();
})();
