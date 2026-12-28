/* The Witness Remains — public site-wide page-view counter.
   Uses a simple public counter endpoint. Each page load that includes this
   script increments one shared total. This counts page views, not unique people. */
(function () {
  "use strict";

  var counterKey = "barrandodger_witness_remains_site_visits_2026";
  var hitUrl = "https://countapi.mileshilliard.com/api/v1/hit/" + counterKey;
  var readUrl = "https://countapi.mileshilliard.com/api/v1/get/" + counterKey;

  function installCounter() {
    if (document.getElementById("resonata-global-counter")) return;

    var bar = document.createElement("div");
    bar.id = "resonata-global-counter";
    bar.setAttribute("role", "status");
    bar.setAttribute("aria-label", "Public site-wide page visit counter for The Witness Remains");
    bar.innerHTML =
      '<span class="resonata-counter-label">TOTAL SITE VISITS</span>' +
      '<span class="resonata-counter-value" aria-live="polite">Loading…</span>' +
      '<span class="resonata-counter-note">Page visits recorded across pages using this counter.</span>' +
      '<a class="resonata-counter-about" href="' + readUrl + '" target="_blank" rel="noopener noreferrer">View public count</a>';

    var style = document.createElement("style");
    style.textContent =
      '#resonata-global-counter{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:7px 16px;background:#0b111b;border-bottom:1px solid rgba(213,190,145,.28);color:#eee5d1;font:12px/1.4 Arial,sans-serif;letter-spacing:.04em;text-align:center;min-height:42px;}' +
      '#resonata-global-counter .resonata-counter-label{font-weight:700;letter-spacing:.12em;color:#e4c990;}' +
      '#resonata-global-counter .resonata-counter-value{font-weight:700;color:#fff;font-size:15px;min-width:2ch;}' +
      '#resonata-global-counter .resonata-counter-note{color:#b9b4a8;font-size:10px;}' +
      '#resonata-global-counter .resonata-counter-about{color:#e4c990;text-decoration:underline;font-size:11px;}' +
      '#resonata-global-counter .resonata-counter-about:hover{color:#fff;}';

    (document.head || document.documentElement).appendChild(style);
    document.body.insertBefore(bar, document.body.firstChild);

    var value = bar.querySelector(".resonata-counter-value");
    fetch(hitUrl, { method: "GET", mode: "cors", cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("Counter service returned " + response.status);
        return response.json();
      })
      .then(function (data) {
        if (data && data.value !== undefined) {
          value.textContent = Number(data.value).toLocaleString() + " visits";
        } else {
          throw new Error("Counter response did not include a value");
        }
      })
      .catch(function () {
        value.textContent = "Temporarily unavailable";
      });
  }

  if (document.body) installCounter();
  else document.addEventListener("DOMContentLoaded", installCounter, { once: true });
})();