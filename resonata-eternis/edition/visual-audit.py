from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
import re
import xml.etree.ElementTree as ET

root = Path("_site/resonata-eternis/edition")
site_root = Path("_site")
html = sorted(root.rglob("*.html"))
images = sorted((root / "assets/images").glob("*.svg"))
pdf_links = 0
missing = []
injection_counts = {"canon-sitewide.js": 0, "visual-system.js": 0, "visual-system.css": 0, "site-enhancements.css": 0}

class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src"):
            value = attrs.get(key)
            if value:
                self.targets.append((tag, key, value.strip()))

def local_target(page, raw):
    parsed = urlparse(raw)
    if parsed.scheme or parsed.netloc or raw.startswith("#") or raw.startswith("//"):
        return None
    path = unquote(parsed.path)
    if not path:
        return None
    if path.startswith("/Barrandodger/"):
        path = path[len("/Barrandodger/"):]
        target = site_root / path
    elif path.startswith("/"):
        target = site_root / path.lstrip("/")
    else:
        target = page.parent / path
    target = target.resolve()
    if target.is_dir():
        target = target / "index.html"
    return target

for page in html:
    try:
        content = page.read_text(encoding="utf-8")
    except Exception as exc:
        missing.append((str(page.relative_to(root)), "READ ERROR: " + str(exc)))
        continue
    pdf_links += content.lower().count(".pdf")
    for key in injection_counts:
        if key in content:
            injection_counts[key] += 1
    parser = LinkParser()
    parser.feed(content)
    for tag, attr, raw in parser.targets:
        if raw.startswith(("mailto:", "tel:", "javascript:", "data:")):
            continue
        target = local_target(page, raw)
        if target is not None and not target.exists():
            missing.append((str(page.relative_to(root)), "%s %s=%s" % (tag, attr, raw)))

sitemap_path = root / "sitemap.xml"
sitemap_urls = []
sitemap_error = None
try:
    xml = ET.parse(sitemap_path).getroot()
    sitemap_urls = [node.text.strip() for node in xml.iter() if node.tag.endswith("loc") and node.text]
except Exception as exc:
    sitemap_error = str(exc)

page_names = {p.name for p in html}
sitemap_names = {urlparse(u).path.rsplit("/", 1)[-1] for u in sitemap_urls}
missing_from_sitemap = sorted(page_names - sitemap_names)
extra_in_sitemap = sorted(sitemap_names - page_names)

visual_js = (root / "visual-system.js").read_text(encoding="utf-8") if (root / "visual-system.js").exists() else ""
referenced_svgs = sorted(set(re.findall(r'file:"([^"]+\.svg)"', visual_js)))
available_svgs = {p.name for p in images}
missing_svgs = sorted(set(referenced_svgs) - available_svgs)

report = [
    "# Sitewide Implementation and Link Audit",
    "",
    "Generated automatically during the GitHub Pages build from the assembled publication.",
    "",
    "## Coverage",
    "- HTML pages discovered: %s" % len(html),
    "- Local SVG illustrations available: %s" % len(images),
    "- PDF filename/link references (raw occurrences; not deduplicated): %s" % pdf_links,
    "- Pages containing Canon script reference: %s of %s" % (injection_counts["canon-sitewide.js"], len(html)),
    "- Pages containing visual-system script reference: %s of %s" % (injection_counts["visual-system.js"], len(html)),
    "- Pages containing visual-system stylesheet reference: %s of %s" % (injection_counts["visual-system.css"], len(html)),
    "- Pages containing navigation-enhancement stylesheet reference: %s of %s" % (injection_counts["site-enhancements.css"], len(html)),
    "",
    "## Sitemap verification",
    "- Sitemap URLs: %s" % len(sitemap_urls),
    "- HTML pages absent from sitemap: %s" % len(missing_from_sitemap),
    "- Sitemap entries without a matching HTML filename: %s" % len(extra_in_sitemap),
    "- Sitemap parse error: %s" % (sitemap_error or "None"),
    "",
    "## Local link verification",
    "- Missing local file targets: %s" % len(missing),
    "- This check excludes external URLs, email/telephone links and fragment-only links. It checks local file targets, not the availability or truth of external sources.",
    "",
    "## Illustration verification",
    "- Contextual SVGs referenced by visual-system.js: %s" % len(referenced_svgs),
    "- Referenced SVGs missing from assets/images: %s" % len(missing_svgs),
    "- Artwork is contextual illustration, not a depiction or proof of an actual event or evidentiary record.",
    "",
    "## Detailed findings",
]
if missing_from_sitemap:
    report += ["### Pages absent from sitemap"] + ["- " + x for x in missing_from_sitemap]
if extra_in_sitemap:
    report += ["### Sitemap entries without matching HTML"] + ["- " + x for x in extra_in_sitemap]
if missing:
    report += ["### Missing local targets (first 200)"] + ["- %s — %s" % x for x in missing[:200]]
if missing_svgs:
    report += ["### Missing illustration files"] + ["- " + x for x in missing_svgs]
if not (missing_from_sitemap or extra_in_sitemap or missing or missing_svgs or sitemap_error):
    report.append("- No missing local targets, sitemap mismatches or missing referenced SVGs were detected by this static check.")

report += [
    "",
    "## Limits",
    "This is a static file-target audit. It does not certify external links, document authenticity, legal conclusions, accessibility compliance, visual appearance on every device or successful browser rendering. Those require separate review.",
]
(root / "SITEWIDE-VISUAL-IMPLEMENTATION-REPORT.md").write_text("\n".join(report) + "\n", encoding="utf-8")
print("\n".join(report[:24]))
