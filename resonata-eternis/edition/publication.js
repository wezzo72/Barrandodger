(()=> {
  const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const id=new URLSearchParams(location.search).get("id");
  const el=id=>document.getElementById(id);
  fetch("data/publications.json")
    .then(r=>{if(!r.ok)throw Error("Catalogue unavailable");return r.json();})
    .then(rows=>{
      const x=rows.find(r=>r.id===id);
      if(!x)throw Error("No publication matches this identifier.");
      document.title=x.title+" — Publication Reader | Resonata Eternis";
      el("workTitle").textContent=x.title;
      el("workId").textContent=x.id+" · "+(x.author||"Author metadata not supplied")+" · Repository catalogue record";
      const links=[
        x.web_url?'<a class="smallbtn" href="'+esc(x.web_url)+'">Read designed website edition</a>':"",
        x.pdf?'<a class="smallbtn" href="'+esc(x.pdf)+'" target="_blank" rel="noopener">Open / download PDF</a>':"",
        x.epub?'<a class="smallbtn" href="'+esc(x.epub)+'" target="_blank" rel="noopener">Open / download EPUB</a>':""
      ].filter(Boolean).join(" ");
      const cover=x.cover?'<p><img src="'+esc(x.cover)+'" alt="Cover for '+esc(x.title)+'" style="max-width:min(100%,360px);height:auto;border-radius:12px"></p>':"";
      const preview=x.pdf
        ?'<div class="reader-shell"><iframe title="PDF reader for '+esc(x.title)+'" src="'+esc(x.pdf)+'" style="width:100%;height:78vh;min-height:620px;border:1px solid rgba(180,160,120,.35);border-radius:12px;background:#fff"></iframe></div><p class="notice">If your browser does not display the PDF, use the PDF edition link above. This preview displays the preserved source PDF; it is not a reconstructed text.</p>'
        :'<p class="notice">No PDF preview is available for this record. Use the designed web edition or EPUB edition above, where available.</p>';
      el("workRecord").innerHTML=cover+
        '<h2>About this edition</h2><p>This page presents the available publication record and source edition links. The catalogue confirms that files are listed in the repository; it does not certify that the complete work has been independently examined, that this is the final edition, or that its historical or predictive claims have been verified.</p>'+
        '<p><strong>Identifier:</strong> '+esc(x.id)+'</p><p><strong>Author metadata:</strong> '+esc(x.author||"Not supplied")+'</p>'+
        '<h2>Read and access this work</h2><p>'+ (links||"No web, PDF or EPUB edition is listed for this record.")+'</p>'+preview+
        '<h2>Editorial status</h2><p>File presence is established by the repository catalogue. Content examination, edition comparison, page-level citation and substantive claim verification remain separate tasks. Consult the exact source edition before relying on a quotation or claim.</p>'+
        '<p><a href="https://github.com/wezzo72/witness-remains-books">Open source publication repository</a> · <a href="publications.html">Return to complete publication catalogue</a></p>';
    })
    .catch(e=>{el("workRecord").textContent=e.message;});
})();
