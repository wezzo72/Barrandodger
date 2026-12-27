(()=> {
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let all=[],page=0,perPage=50;
const matches=()=>{
 const q=$("evSearch").value.trim().toLowerCase(),kind=$("evClass").value;
 return all.filter(x=>{
  const t=(x.title+" "+x.path+" "+x.source+" "+x.classification+" "+x.status).toLowerCase();
  return (!q||t.includes(q))&&(kind==="all"||(kind==="date"&&/20\d{2}[-_. ]\d{2}[-_. ]\d{2}/.test(x.path))||(kind==="government"&&/comcare|ombudsman|afp|police|ndis|oaic|pm.?c|trustee|government|agency|department/i.test(t))||(kind==="court"&&/court|tribunal|ncat|federal|legal brief/i.test(t))||(kind==="ndis"&&/ndis|sda|sil|anglicare|disability/i.test(t)));
 });
};
const render=()=>{
 const rows=matches(),pages=Math.max(1,Math.ceil(rows.length/perPage));page=Math.min(page,pages-1);
 const hashes=new Set(rows.map(x=>x.sha).filter(Boolean));
 $("evShown").textContent=rows.length.toLocaleString("en-AU");
 $("evUnique").textContent=hashes.size.toLocaleString("en-AU");
 $("evStatus").textContent=rows.length.toLocaleString("en-AU")+" matching source files · showing "+(rows.length?page*perPage+1:0)+"–"+Math.min((page+1)*perPage,rows.length)+". These are repository inventory records, not individually authenticated findings.";
 $("evRows").innerHTML=rows.slice(page*perPage,(page+1)*perPage).map(x=>'<tr><td><strong>'+esc(x.title)+'</strong><br><span class="notice">'+esc(x.path)+'</span></td><td>'+esc(x.source)+'</td><td><span class="notice">'+esc(x.status||x.classification||"Inventory only")+'</span></td><td><a href="'+esc(x.url||("#"))+'" target="_blank" rel="noopener">Open original file ↗</a></td></tr>').join("")||'<tr><td colspan="4">No matching files.</td></tr>';
 $("evPage").textContent="Page "+(page+1)+" of "+pages;
 $("evPrev").disabled=page===0;$("evNext").disabled=page>=pages-1;
};
fetch("data/evidence-inventory.json").then(r=>{if(!r.ok)throw Error("Inventory unavailable");return r.json()}).then(rows=>{
 all=rows;
 $("evCount").textContent=rows.length.toLocaleString("en-AU");
 $("evAllUnique").textContent=new Set(rows.map(x=>x.sha).filter(Boolean)).size.toLocaleString("en-AU");
 $("evDuplicatePaths").textContent=(rows.length-new Set(rows.map(x=>x.sha).filter(Boolean)).size).toLocaleString("en-AU");
 render();
 ["evSearch","evClass"].forEach(id=>$(id).addEventListener(id==="evSearch"?"input":"change",()=>{page=0;render()}));
 $("evPrev").addEventListener("click",()=>{page=Math.max(0,page-1);render()});
 $("evNext").addEventListener("click",()=>{page++;render()});
}).catch(e=>$("evStatus").textContent="Inventory could not load: "+e.message);
})();