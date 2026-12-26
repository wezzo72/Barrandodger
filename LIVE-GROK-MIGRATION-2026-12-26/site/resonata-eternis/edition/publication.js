(()=> {
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const el=id=>document.getElementById(id);
  const id=new URLSearchParams(location.search).get("id");
  const para=s=>'<p>'+esc(s)+'</p>';
  fetch("data/publications.json")
    .then(r=>{if(!r.ok)throw Error("Catalogue unavailable");return r.json();})
    .then(rows=>{
      const x=rows.find(r=>r.id===id);
      if(!x)throw Error("No publication matches this identifier.");
      document.title=x.title+" — Publication Reader | Resonata Eternis";
      el("workTitle").textContent=x.title;
      el("workId").textContent=x.id+" · "+(x.author||"Author metadata not supplied")+" · "+(x.classification||"Repository catalogue record");
      const links=[
        x.web_url?'<a class="smallbtn" href="'+esc(x.web_url)+'">Read designed website edition</a>':"",
        x.pdf?'<a class="smallbtn" href="'+esc(x.pdf)+'" target="_blank" rel="noopener">Open / download PDF</a>':"",
        x.epub?'<a class="smallbtn" href="'+esc(x.epub)+'" target="_blank" rel="noopener">Open / download EPUB</a>':""
      ].filter(Boolean).join(" ");
      const cover=x.cover?'<p><img src="'+esc(x.cover)+'" alt="Cover for '+esc(x.title)+'" style="max-width:min(100%,360px);height:auto;border-radius:12px"></p>':"";
      const preview=x.pdf
        ?'<div class="reader-shell"><iframe title="PDF reader for '+esc(x.title)+'" src="'+esc(x.pdf)+'" style="width:100%;height:78vh;min-height:620px;border:1px solid rgba(180,160,120,.35);border-radius:12px;background:#fff"></iframe></div><p class="notice">If your browser does not display the PDF, use the PDF edition link above. This preview displays the preserved source PDF; it is not a reconstructed text.</p>'
        :'<p class="notice">No PDF preview is available for this record. Use the EPUB edition above, where available.</p>';
      const sections=[
        ["Editorial examination",x.editorial_description],
        ["Biblical correspondence",x.biblical_correspondence],
        ["Documentary context",x.documentary_context],
        ["Legal and human-rights context",x.legal_context],
        ["Inspection and verification limits",x.verification_notes]
      ].filter(([h,v])=>v);
      const editorial=sections.map(([h,v])=>'<section class="prose"><h2>'+esc(h)+'</h2>'+para(v)+'</section>').join("");
      const status='<section class="prose"><h2>Editorial status</h2>'+
        para("Inspection status: "+(x.inspection_status||"not yet inspected").replaceAll("_"," ")+".")+
        (x.content_status?para(x.content_status):"")+
        (x.classification?para("Classification: "+x.classification+"."):"")+
        (x.word_count_claim?para("Word count stated in the edition colophon: "+x.word_count_claim.toLocaleString("en-AU")+"."):"")+
        (x.reading_markers?para("Numbered reading markers in the extracted text: "+x.reading_markers+"."):"")+
        (x.pdf_source_hash_match===false?para("PDF/EPUB version check: the current PDF hash does not match the PDF source hash printed in the EPUB production note; version equivalence is unresolved."):"")+
        (x.content_advisory?'<p class="notice">'+esc(x.content_advisory)+'</p>':"")+
        '</section>';
      const relatedSources=(x.related_sources||[]).length?'<section class="prose"><h2>Related source copies and reading editions</h2>'+(x.related_sources||[]).map(v=>'<p><a href="'+esc(v.url)+'" target="_blank" rel="noopener">'+esc(v.label)+'</a> — '+esc(v.status||"Related source path")+"</p>").join("")+'</section>':"";\n      const related=(x.related_editions||[]).length?'<section class="prose"><h2>Related editions of this work</h2>'+(x.edition_relation_note?para(x.edition_relation_note):"")+(x.related_editions||[]).map(v=>'<p><strong>'+esc(v.label||v.id)+'</strong> · <a href="'+esc(v.reader_url||("publication.html?id="+encodeURIComponent(v.id)))+'">Open edition record</a> · <a href="'+esc(v.pdf_url||"#")+'" target="_blank" rel="noopener">PDF</a> · <a href="'+esc(v.epub_url||"#")+'" target="_blank" rel="noopener">EPUB</a></p>').join("")+'</section>':"";\n      const hashes=(x.source_sha256_printed_in_epub||x.current_pdf_sha256_computed)?'<section class="prose"><h2>Source integrity details</h2>'+(x.source_sha256_printed_in_epub?para("PDF SHA-256 printed in EPUB: "+x.source_sha256_printed_in_epub):"")+(x.current_pdf_sha256_computed?para("SHA-256 calculated for current linked PDF: "+x.current_pdf_sha256_computed):"")+'</section>':"";
      el("workRecord").innerHTML=cover+relatedSources+related+
        '<section class="prose"><h2>Original publication record</h2>'+para("Identifier: "+x.id)+para("Author metadata: "+(x.author||"Not supplied"))+(x.alternative_title?para("Catalogue identifier / alternative title: "+x.alternative_title):"")+'</section>'+
        '<section class="prose"><h2>Read and access this work</h2><p>'+(links||"No web, PDF or EPUB edition is listed for this record.")+'</p></section>'+preview+editorial+status+hashes+
        '<p><a href="https://github.com/wezzo72/witness-remains-books">Open source publication repository</a> · <a href="gpw-series.html">Return to BD GPW review library</a> · <a href="publications.html">Return to complete publication catalogue</a></p>';
    })
    .catch(e=>{el("workRecord").textContent=e.message;});
})();