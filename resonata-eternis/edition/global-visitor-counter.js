/* Resonata Eternis global public visitor counter.
   One shared namespace + key makes every page using this script contribute to one site-wide total.
   CounterAPI counts page views, not verified individual human beings. */
(function () {
  var editionBase = "/Barrandodger/resonata-eternis/edition/";
  function addStyle(file) {
    if (document.querySelector('link[href="' + editionBase + file + '"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = editionBase + file;
    document.head.appendChild(link);
  }
  function addScript(file) {
    if (document.querySelector('script[src="' + editionBase + file + '"]')) return;
    var script = document.createElement("script");
    script.src = editionBase + file;
    script.async = false;
    document.head.appendChild(script);
  }
  if (document.head) {
    addStyle("visual-system.css");
    addStyle("site-enhancements.css");
    addScript("canon-sitewide.js");
    addScript("visual-system.js");
  }
  if (document.getElementById("resonata-global-counter")) return;

  var bar = document.createElement("div");
  bar.id = "resonata-global-counter";
  bar.setAttribute("role", "status");
  bar.setAttribute("aria-label", "Public site-wide page visit counter for The Witness Remains");
  bar.innerHTML =
    '<span class="resonata-counter-label">TOTAL SITE VISITS</span>' +
    '<div class="counterapi" ns="wezzo72.github.io" action="view" key="resonata-eternis-global" label="views" noicon="true" style="min-height:28px"></div>' +
    '<span class="resonata-counter-note">Each page visit is counted once when the page loads.</span>' +
    '<a class="resonata-counter-about" href="https://counterapi.com/wezzo72.github.io/view/resonata-eternis-global" target="_blank" rel="noopener">View public count</a>';

  var style = document.createElement("style");
  style.textContent =
    '#resonata-global-counter{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:7px 16px;background:#0b111b;border-bottom:1px solid rgba(213,190,145,.28);color:#eee5d1;font:12px/1.4 Arial,sans-serif;letter-spacing:.04em;text-align:center;min-height:42px;}' +
    '#resonata-global-counter .resonata-counter-label{font-weight:700;letter-spacing:.12em;color:#e4c990;}' +
    '#resonata-global-counter .counterapi{display:inline-flex;align-items:center;min-height:28px;color:#fff;}' +
    '#resonata-global-counter .resonata-counter-note{color:#b9b4a8;font-size:10px;}'+
    '#resonata-global-counter .resonata-counter-about{color:#e4c990;text-decoration:underline;font-size:11px;}' +
    '#resonata-global-counter .resonata-counter-about:hover{color:#fff;}';

  (document.head || document.documentElement).appendChild(style);
  if (document.body) document.body.insertBefore(bar, document.body.firstChild);
  else document.addEventListener("DOMContentLoaded", function () {
    document.body.insertBefore(bar, document.body.firstChild);
  }, { once: true });

  var counterScript = document.createElement("script");
  counterScript.src = "https://counterapi.com/c.js?ns=wezzo72.github.io";
  counterScript.async = true;
  document.head.appendChild(counterScript);
})();