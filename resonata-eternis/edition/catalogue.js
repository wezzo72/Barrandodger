(()=> {
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeHref=u=>{const s=String(u||"");return /^(https:\/\/|\.\.?\/|[a-zA-Z0-9_/-]+\.html(?:[?#]|$))/.test(s)?s:"#"};
let all=[];
const formatOf=f=>String(f.format||f.path||"").toLowerCase();
const sourceLinks=x=>[...(x.source_files||[]),...(x.related_sources||[]).flatMap(s=>[...(s.source_files||[]).map(f=>({...f,sourceTitle:s.title||s.id})),...(s.source_url?[{label:"Related original source page",format:"source page",url:s.source_url,sourceTitle:s.title||s.id}]:[])])];
const hasFormat=(x,ext)=>Boolean(x[ext]||sourceLinks(x).some(f=>formatOf(f).includes(ext)));
const dest=x=>x.web_url||("publication.html?id="+encodeURIComponent(x.id));
const render=()=>{
 const q=$("pubSearch").value.trim().toLowerCase(),type=$("pubType").value,sort=$("pubSort").value;
 let rows=all.filter(x=>{
  const hay=[x.title,x.id,x.key,x.classification,x.folder,x.source_path,...sourceLinks(x).flatMap(f=>[f.label,f.path,f.sourceTitle])].join(" ").toLowerCase();
  return (!q||hay.includes(q))&&(type==="all"||(type==="pdf"&&hasFormat(x,".pdf"))||(type==="epub"&&hasFormat(x,".epub"))||(type==="both"&&hasFormat(x,".pdf")&&hasFormat(x,".epub")));
 });
 rows.sort((a,b)=>sort==="title"?a.title.localeCompare(b.title):String(a.key||a.id).localeCompare(String(b.key||b.id)));
 $("pubStatus").textContent=rows.length+" matching catalogue records · primary records and separately identified supplemental source records.";
 $("pubResults").innerHTML=rows.map(x=>{
  const links=sourceLinks(x);
  const primary=(x.pdf?'<a class="smallbtn" href="'+esc(safeHref(x.pdf))+'" target="_blank" rel="noopener">PDF</a>':"")+(x.epub?'<a class="smallbtn" href="'+esc(safeHref(x.epub))+'" target="_blank" rel="noopener">EPUB</a>':"");
  const related=links.map(f=>'<a class="smallbtn" href="'+esc(safeHref(f.url))+'" target="_blank" rel="noopener">'+esc(f.label||f.format||"Source file")+'</a>').join("");
  const cover=x.cover?'<img loading="lazy" src="'+esc(safeHref(x.cover))+'" alt="Cover for '+esc(x.title)+'">':'<div></div>';
  const provenance=x.source_repository?'<p class="notice">Source: '+esc(x.source_repository)+(x.source_path?' · '+esc(x.source_path):"")+'</p>':"";
  const source=x.source_url?'<a class="smallbtn" href="'+esc(safeHref(x.source_url))+'" target="_blank" rel="noopener">Original source</a>':"";
  return '<article class="result">'+cover+'<div><div class="num">'+esc(x.id||"Publication")+(x.folder?' · '+esc(x.folder):"")+'</div><h3><a href="'+esc(dest(x))+'">'+esc(x.title)+'</a></h3><p>'+esc(x.author||"Author attribution retained in source record")+'</p>'+provenance+'<p class="notice">Catalogue entry · source editions are linked individually; multiple versions are retained as separate source links.</p><a href="'+esc(dest(x))+'">'+(x.web_url?"Read web edition":"Open publication record")+'</a></div><div class="result-actions">'+primary+related+source+'</div></article>';
 }).join("")||'<p class="notice">No matching publications.</p>';
};
Promise.all([
 fetch("data/publications.json").then(r=>{if(!r.ok)throw Error("Primary catalogue unavailable");return r.json()}),
 fetch("data/supplemental-publications.json").then(r=>{if(!r.ok)throw Error("Supplemental source register unavailable");return r.json()})
]).then(([primary,supp])=>{
 const byId=new Map(primary.map(x=>[x.id,{...x,related_sources:[]}]));
 const extra=[];
 (supp.items||[]).forEach(s=>{
  if(byId.has(s.id)){byId.get(s.id).related_sources.push(s);}
  else extra.push({...s,key:s.id,author:s.author||"Barran Resonance Dodger — Dr Richard William McLean",related_sources:[],web_url:(s.source_files||[]).find(f=>formatOf(f).includes(".html"))?.url||s.source_url||"",pdf:"",epub:""});
 });
 all=[...byId.values(),...extra];
 const pdfRecords=all.filter(x=>hasFormat(x,".pdf")).length;
 const epubRecords=all.filter(x=>hasFormat(x,".epub")).length;
 $("pubCount").textContent=all.length;
 $("pdfCount").textContent=pdfRecords;
 $("epubCount").textContent=epubRecords;
 render();
}).catch(e=>$("pubStatus").textContent="Catalogue could not load: "+e.message);
["pubSearch","pubType","pubSort"].forEach(id=>$(id).addEventListener(id==="pubSearch"?"input":"change",render));
})();