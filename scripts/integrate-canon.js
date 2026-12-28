/*
 * Sitewide Canon integration for visitor-facing authored pages.
 *
 * Deliberately included:
 *   - HTML pages at the publication root
 *   - tabs/
 *   - the-witness-remains-ministry/
 *   - gods-witness-remains/
 *
 * Deliberately preserved without modification:
 *   - site-mirror/ historical source snapshots
 *   - rendered-html/ preserved source/rendered material
 *   - resonata-eternis/edition/ (separately integrated and verified in its own edition)
 *   - gmail-drive-sweep/ source captures
 *   - the pre-redesign homepage and tabs/_template.html
 *
 * Canon is an AI editorial guide, not an independent investigator or verifier.
 */
const fs = require("fs");
const path = require("path");
const root = process.cwd();
const excluded = new Set([
  "index-before-humanitarian-redesign-2026-12-27.html",
  "tabs/_template.html"
]);
const includedDirectories = [
  "tabs/",
  "the-witness-remains-ministry/",
  "gods-witness-remains/",
  "evidence/",
  "ai-essays/"
];
const scriptTag = '<script src="/Barrandodger/canon-sitewide.js" defer></script>';
let scanned = 0, changed = 0, alreadyIntegrated = 0, preserved = 0;

function isVisitorFacing(rel) {
  if (excluded.has(rel)) return false;
  if (!rel.includes("/")) return true;
  return includedDirectories.some(prefix => rel.startsWith(prefix));
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const relDir = path.relative(root, full).split(path.sep).join("/") + "/";
      if (relDir === "tabs/" || relDir === "the-witness-remains-ministry/" || relDir === "gods-witness-remains/" || relDir === "evidence/" || relDir === "ai-essays/") {
        walk(full);
      }
    } else if (entry.isFile() && /\.html?$/i.test(entry.name)) {
      const rel = path.relative(root, full).split(path.sep).join("/");
      if (!isVisitorFacing(rel)) { preserved++; continue; }
      processFile(full, rel);
    }
  }
}

function processFile(full, rel) {
  scanned++;
  let html = fs.readFileSync(full, "utf8");
  if (html.includes('src="/Barrandodger/canon-sitewide.js"') ||
      html.includes("src='/Barrandodger/canon-sitewide.js'")) {
    alreadyIntegrated++;
    return;
  }
  if (/<\/body\s*>/i.test(html)) {
    html = html.replace(/<\/body\s*>/i, scriptTag + "\n</body>");
  } else {
    html += "\n" + scriptTag + "\n";
  }
  fs.writeFileSync(full, html, "utf8");
  changed++;
}

walk(root);
console.log(JSON.stringify({
  visitorFacingHtmlScanned: scanned,
  pagesUpdated: changed,
  alreadyIntegrated: alreadyIntegrated,
  preservedArchiveOrTemplateFiles: preserved,
  policy: "Historical snapshots and preserved rendered source files are not modified."
}, null, 2));
