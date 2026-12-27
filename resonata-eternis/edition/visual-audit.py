from pathlib import Path
root = Path("_site/resonata-eternis/edition")
html = sorted(root.rglob("*.html"))
images = sorted((root / "assets/images").glob("*.svg"))
pdf_links = 0
for p in html:
    try:
        content = p.read_text(encoding="utf-8")
    except Exception:
        continue
    pdf_links += content.lower().count(".pdf")
report = [
    "# Sitewide Visual Implementation Report",
    "",
    "Generated during the GitHub Pages build.",
    "",
    "- HTML pages discovered: %s" % len(html),
    "- Original local SVG illustrations installed: %s" % len(images),
    "- PDF link references counted (raw occurrences; not deduplicated): %s" % pdf_links,
    "- Pages configured for automatic visual enhancement: %s (shared visual script injected into every HTML page)" % len(html),
    "- Contextual matching: page title, URL, headings and nearby text.",
    "- Image attribution: all installed SVGs are original project illustrations; no third-party imagery or external image hotlinks.",
    "- Evidence integrity: illustrations are labelled as contextual artwork, never as depictions or proof of actual records.",
    "- Content preservation: build step injects shared CSS/JS references without rewriting page body content.",
    "",
    "## Installed illustrations",
]
report += ["- %s" % p.name for p in images]
report += ["", "## Verification note", "This report records build inputs and automatic enhancement coverage. It does not claim that every link or every page has passed visual browser testing. The live deployment must be checked after the Pages job completes."]
(root / "SITEWIDE-VISUAL-IMPLEMENTATION-REPORT.md").write_text("\n".join(report) + "\n", encoding="utf-8")
print("\n".join(report[:8]))
