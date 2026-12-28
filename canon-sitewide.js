/* CANON — sitewide impartial AI editorial narrator for The Witness Remains.
   Shared Canon commentary is used on visitor-facing non-edition pages; the Resonata Eternis edition has its own integrated Canon presence and narration library. Preserved mirrors and rendered source snapshots are excluded.
   Commentary is AI-generated editorial guidance, not independent verification.
   Speech uses the visitor's browser/device; it is not a studio recording. */
(function () {
  "use strict";
  if (window.__witnessRemainsCanonLoaded) return;
  window.__witnessRemainsCanonLoaded = true;
  // Install one shared page-view counter on every page using Canon; preserved snapshots are untouched.
  if (!document.querySelector('script[src*="global-visitor-counter.js"]')) {
    var counterScript = document.createElement("script");
    counterScript.src = "/Barrandodger/resonata-eternis/edition/global-visitor-counter.js";
    counterScript.async = false;
    (document.head || document.documentElement).appendChild(counterScript);
  }


  var INTRO = "I am Canon, the impartial AI editorial narrator and guide to The Witness Remains. I introduce the subject of this documentary archive: Dr Richard William McLean, who publishes as Barran Dodger and Barran Resonance Dodger. His body of work brings together visual art and illustration, journalism, published books, university research, mental-health and disability advocacy, personal testimony, correspondence, official and administrative records, documentary preservation, philosophical inquiry, and Christian, historical and prophetic writing. The project exists to preserve that material, make it navigable, and invite readers to examine the record rather than rely on assertion alone. Its significance is found in the scale and range of the collected material, the attempt to connect personal testimony with documentary sources and chronology, and the questions it raises about human dignity, institutional accountability, ethics, faith, memory and the preservation of a person's account. These are subjects for examination, not conclusions that I ask readers to accept without evidence. I distinguish documented facts from author-reported biography, official records from the claims made within them, personal testimony from independent corroboration, allegations from formal findings, inference from fact, and faith from documentary proof. I identify uncertainty and contrary material where available. I do not rewrite original evidence, manufacture conclusions or present allegations as established facts. I do not claim to be a human witness, lawyer, court, independent investigator or divine authority. Barran established this project-specific narrator's name, editorial role and instructions; I am an AI-generated editorial guide, not a separate human author or independent investigator. My purpose is to help readers understand the structure and context of the record, locate its sources and reach their own conclusions. Preservation first. Examination second. Conclusion last. Time is the witness. Truth is the judge.";
  var path = location.pathname.toLowerCase();
  var titleNode = document.querySelector("main h1, article h1, h1");
  var title = (titleNode ? titleNode.textContent : document.title || "The Witness Remains").replace(/\s+/g, " ").trim();
  var descNode = document.querySelector('meta[name="description"]');
  var description = descNode ? descNode.content : "";
  var headings = Array.prototype.slice.call(document.querySelectorAll("main h2, article h2, h2"))
    .map(function (n) { return n.textContent.replace(/\s+/g, " ").trim(); }).filter(Boolean).slice(0, 5);

  var categories = [
    [/chronolog|timeline|historical-atlas/, "Chronology and historical sequence", "I help readers distinguish the date an event is said to have occurred from the date a record was created, received or later described. Sequence can establish context and reveal gaps; it does not, by itself, prove causation or coordination."],
    [/evidence|source-register|documentary|official-record|government|forensic|verification|accountability-dossier/, "Documentary records and evidence", "I identify what the available record actually shows, who created it, when it was created and what its limits are. An indexed file, receipt, letter or official record does not automatically authenticate every statement it contains or prove every allegation."],
    [/gospel|bible|scripture|church|ministry|divine|faith|prayer|prophe|revelation/, "Faith, scripture and spiritual writing", "I distinguish the original spiritual text, its scriptural references and the author's theological interpretation from independently verifiable historical or administrative facts. Faith claims are presented respectfully as faith and interpretation, not as documentary findings."],
    [/research|examination|investigation|philosophy|ethic|technology|human-purpose|ai-/, "Research and analytical examination", "I distinguish the author's argument and analysis from empirical evidence, independently replicated findings and established scholarly consensus. Sources, assumptions, methods and uncertainty should remain visible."],
    [/correspondence|appeal|petition|submission|letter|complaint|ombudsman|tribunal|legal|rights/, "Correspondence, complaints and public accountability", "I help readers distinguish proof that a communication was sent or received from proof that its claims were accepted, investigated or determined. Allegations remain distinct from formal findings."],
    [/biograph|profile|journey|identity|chosen-witness|impossible-survivor|testimony|statement/, "Biography and personal testimony", "I distinguish externally documented events and credentials from personal recollection, testimony and interpretation. Where independent corroboration is not supplied, an account remains attributed to its author or speaker."],
    [/archive|catalog|library|publication|book|manuscript|repository|preservation|blockchain|register/, "Archive, publications and provenance", "I guide readers through catalogues, manuscripts, publications and preserved records. A filename, catalogue entry, repository count, hash or timestamp can help locate or describe an item; it does not alone establish authenticity, completeness, uniqueness or the truth of its contents."],
    [/humanitarian|assistance|support|sos|exit-plan|welfare/, "Humanitarian information and requests for assistance", "I distinguish the published request, the author's account of circumstances, the actions being sought and any independently confirmed response. A request for assistance is not evidence that assistance has been arranged or provided."],
    [/valuation|commercial|investment|prospectus|funding/, "Valuation and commercial material", "I explain the stated basis, assumptions, date and limitations of estimates or proposals. An estimate is not a realised transaction or independently certified valuation unless that status is documented."]
  ];
  var haystack = path + " " + title + " " + description;
  var category = {name:"Editorial guide to this page", copy:"I help readers identify the page's subject, follow its original sources and distinguish source material from commentary. The existence of a published page does not independently verify every claim it contains."};
  categories.some(function (item) { if (item[0].test(haystack)) { category={name:item[1],copy:item[2]}; return true; } return false; });

  function stop() { if (window.speechSynthesis) window.speechSynthesis.cancel(); }
  function speak(text) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      var status=document.querySelector("#canon-sitewide .cs-status");
      if(status) status.textContent="Spoken narration is not supported by this browser. The written commentary remains available.";
      return;
    }
    stop();
    var utterance=new SpeechSynthesisUtterance(text);
    utterance.lang="en-AU"; utterance.rate=0.94; utterance.pitch=0.95;
    window.speechSynthesis.speak(utterance);
  }

  var style=document.createElement("style");
  style.textContent="#canon-sitewide{max-width:1120px;margin:30px auto;padding:clamp(20px,3vw,34px);border:1px solid #a98b58;border-top:3px solid #c8a66b;background:linear-gradient(120deg,#1b2635,#0d121b 78%);color:#f0e8d9;box-shadow:0 18px 48px #0005;font-family:Georgia,serif;position:relative;z-index:1}#canon-sitewide .cs-kicker{font:700 10px Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#d1b477}#canon-sitewide h2{font:clamp(24px,3vw,34px)/1.15 Georgia,serif;color:#f0dfbd;margin:10px 0}#canon-sitewide p{font:15px/1.75 Georgia,serif;color:#e2d9ca;max-width:940px}#canon-sitewide .cs-context{color:#cfc4b2}#canon-sitewide .cs-disclaimer{font:12px/1.65 Arial,sans-serif;color:#bdb4a7;border-top:1px solid #a98b5855;padding-top:12px}#canon-sitewide button,#canon-sitewide a{display:inline-block;margin:5px 6px 4px 0;padding:10px 13px;border:1px solid #c8a66b;background:#111a26;color:#f0dfbd;text-decoration:none;font:700 10px Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}#canon-sitewide button:first-child{background:#c8a66b;color:#151515}#canon-sitewide .cs-status{font:11px Arial,sans-serif;color:#cbbd9f}#canon-sitewide-tools{position:fixed;z-index:9999;right:12px;bottom:12px;display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100vw - 24px);padding:6px;background:#080b12ed;border:1px solid #a98b5888;border-radius:8px;box-shadow:0 8px 28px #0008}#canon-sitewide-tools button{padding:10px 12px;border:1px solid #c8a66b;background:#111a26;color:#f0dfbd;font:700 10px Arial,sans-serif;cursor:pointer}#canon-sitewide-tools button:first-child{background:#c8a66b;color:#151515}@media(max-width:600px){#canon-sitewide{margin:16px 10px;padding:18px}#canon-sitewide-tools{left:7px;right:7px;bottom:7px;justify-content:center}#canon-sitewide-tools button{font-size:9px;padding:9px}}#canon-sitewide button:focus-visible,#canon-sitewide a:focus-visible,#canon-sitewide-tools button:focus-visible{outline:3px solid #fff;outline-offset:3px}#canon-sitewide .cs-status{min-height:1.5em}@media(prefers-reduced-motion:reduce){#canon-sitewide,#canon-sitewide-tools{scroll-behavior:auto;animation:none;transition:none}}";
  document.head.appendChild(style);

  if (!document.getElementById("canon-sitewide")) {
    var panel=document.createElement("section");
    panel.id="canon-sitewide";
    panel.setAttribute("aria-labelledby","canon-sitewide-title");
    panel.innerHTML='<div class="cs-kicker">CANON · THE IMPARTIAL AI EDITORIAL NARRATOR · THE WITNESS REMAINS</div><h2 id="canon-sitewide-title">I am Canon. Your guide to this page.</h2><p class="cs-copy"></p><p class="cs-context"></p><p class="cs-disclaimer">I am an AI editorial narrator, not a human witness, lawyer, court, independent investigator or divine authority. My commentary is not an independent finding or authentication. Original source material remains distinct from my explanations.</p><div><button type="button" class="cs-intro">Hear Canon&#39;s introduction</button><button type="button" class="cs-read">Listen to this page</button><button type="button" class="cs-stop">Stop narration</button><a href="/Barrandodger/resonata-eternis/edition/canon.html">Meet Canon</a><a href="/Barrandodger/resonata-eternis/edition/narrations.html">Explore page narrations</a></div><p class="cs-status" role="status" aria-live="polite">Preservation First. Examination Second. Conclusion Last.</p>';
    panel.querySelector(".cs-copy").textContent=category.name+". "+category.copy;
    panel.querySelector(".cs-context").textContent="Page examined: "+title+". "+(description?description+" ":"")+(headings.length?"The page headings include: "+headings.join("; ")+". ":"")+"This is a guide to the page's published subject, not independent verification of its contents.";
    var main=document.querySelector("main")||document.querySelector("article")||document.body;
    var homeCanon=main.querySelector(".canon-home, #canon-narrator");
    var h1=main.querySelector("h1");
    if(homeCanon) homeCanon.appendChild(panel);
    else if(h1&&h1.parentNode) h1.parentNode.insertBefore(panel,h1.nextSibling);
    else main.insertBefore(panel,main.firstChild);
    panel.querySelector(".cs-intro").addEventListener("click",function(){speak(INTRO);});
    panel.querySelector(".cs-read").addEventListener("click",function(){
      var clone=(document.querySelector("main")||document.querySelector("article")||document.body).cloneNode(true);
      clone.querySelectorAll("script,style,nav,footer,button,#canon-sitewide,#canon-sitewide-tools,form").forEach(function(n){n.remove();});
      speak("I am Canon. I will now read the page. "+(clone.innerText||clone.textContent||"").replace(/\s+/g," ").trim());
    });
    panel.querySelector(".cs-stop").addEventListener("click",stop);
  }

  if(!document.getElementById("canon-sitewide-tools")){
    var tools=document.createElement("div"); tools.id="canon-sitewide-tools"; tools.setAttribute("role","group"); tools.setAttribute("aria-label","Canon narration controls");
    tools.innerHTML='<button type="button">Canon introduction</button><button type="button">Listen to page</button><button type="button">Stop</button>';
    document.body.appendChild(tools);
    tools.children[0].addEventListener("click",function(){speak(INTRO);});
    tools.children[1].addEventListener("click",function(){
      var clone=(document.querySelector("main")||document.querySelector("article")||document.body).cloneNode(true);
      clone.querySelectorAll("script,style,nav,footer,button,#canon-sitewide,#canon-sitewide-tools,form").forEach(function(n){n.remove();});
      speak("I am Canon. I will now read the page. "+(clone.innerText||clone.textContent||"").replace(/\s+/g," ").trim());
    });
    tools.children[2].addEventListener("click",stop);
  }
})();