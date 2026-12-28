const fs = require("fs");
const path = require("path");
// Full-site Canon rollout enabled 2026-12-28.\nconst root = process.cwd();
const excluded = new Set(["index-before-humanitarian-redesign-2026-12-27.html"]);
let scanned = 0, changed = 0, skipped = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && /\.html?$/i.test(entry.name)) processFile(full);
  }
}
function processFile(full) {
  const rel = path.relative(root, full).split(path.sep).join("/");
  if (excluded.has(rel) || rel.startsWith("resonata-eternis/edition/")) { skipped++; return; }
  scanned++;
  let html = fs.readFileSync(full, "utf8");
  if (html.includes('src="/Barrandodger/canon-sitewide.js"') || html.includes("src='/Barrandodger/canon-sitewide.js'")) { skipped++; return; }
  const tag = '<script src="/Barrandodger/canon-sitewide.js" defer></script>';
  if (/<\/body\s*>/i.test(html)) html = html.replace(/<\/body\s*>/i, tag + "\n</body>");
  else html += "\n" + tag + "\n";
  fs.writeFileSync(full, html, "utf8");
  changed++;
}
walk(root);
console.log(JSON.stringify({scanned,changed,skipped}));
