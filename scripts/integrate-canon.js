#!/usr/bin/env node
"use strict";
/*
 * Canon integration for the published visitor-facing website (build v2).
 * This script runs against the assembled _site artifact, not the source tree.
 * It therefore adds the narrator to the deployed visitor copy without
 * rewriting historical source HTML, original mirror files or repository records.
 */
const fs = require("fs");
const path = require("path");
const root = path.resolve(process.argv[2] || "_site");
const excludedRoots = new Set(["site-mirror", "rendered-html", "gmail-drive-sweep", "rendered-recoveries"]);
const excludedFiles = new Set([
  "index-before-humanitarian-redesign-2026-12-27.html",
  "tabs/_template.html"
]);
const scriptTag = '<script src="/Barrandodger/canon-sitewide.js" defer></script>';
let scanned = 0, changed = 0, alreadyIntegrated = 0, preserved = 0, noBody = 0;
const byDirectory = Object.create(null);

function walk(dir, relDir = "") {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "_site") continue;
    const full = path.join(dir, entry.name);
    const rel = relDir ? relDir + "/" + entry.name : entry.name;
    if (entry.isDirectory()) {
      if (excludedRoots.has(rel.split("/")[0])) {
        preserved += countHtml(full);
      } else {
        walk(full, rel);
      }
    } else if (entry.isFile() && /\.html?$/i.test(entry.name)) {
      if (excludedFiles.has(rel)) { preserved++; continue; }
      integrate(full, rel);
    }
  }
}
function countHtml(dir) {
  let n = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) n += countHtml(p);
    else if (e.isFile() && /\.html?$/i.test(e.name)) n++;
  }
  return n;
}
function integrate(full, rel) {
  scanned++;
  const top = rel.includes("/") ? rel.split("/")[0] : "(root)";
  byDirectory[top] = (byDirectory[top] || 0) + 1;
  let html = fs.readFileSync(full, "utf8");
  if (/src=["'][^"']*canon-sitewide\.js["']/i.test(html)) {
    alreadyIntegrated++;
    return;
  }
  if (/<\/body\s*>/i.test(html)) {
    html = html.replace(/<\/body\s*>/i, scriptTag + "\n</body>");
  } else {
    html += "\n" + scriptTag + "\n";
    noBody++;
  }
  fs.writeFileSync(full, html, "utf8");
  changed++;
}
if (!fs.existsSync(path.join(root, "index.html"))) {
  throw new Error("Published site root is missing index.html: " + root);
}
if (!fs.existsSync(path.join(root, "canon-sitewide.js"))) {
  throw new Error("Canon asset is missing from the assembled publication.");
}
walk(root);
const result = {
  publicationRoot: path.relative(process.cwd(), root) || ".",
  visitorFacingHtmlScanned: scanned,
  pagesUpdatedInPublishedArtifact: changed,
  pagesAlreadyIntegrated: alreadyIntegrated,
  historicalOrTemplateHtmlPreserved: preserved,
  pagesWithoutBodyTagHandled: noBody,
  visitorPagesByTopLevelDirectory: byDirectory,
  sourceFilesModified: 0,
  policy: "Canon is injected into the Pages artifact only; source HTML, historical mirrors, rendered snapshots and source captures remain unchanged."
};
console.log(JSON.stringify(result, null, 2));
if (scanned < 300 || changed + alreadyIntegrated !== scanned) {
  throw new Error("Canon integration count check failed.");
}
