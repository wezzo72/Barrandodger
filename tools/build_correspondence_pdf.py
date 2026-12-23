from pathlib import Path
import re, html
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak

ROOT = Path("Correspondence/2026-06-23_to-2026-12-23")
OUT = ROOT / "PUBLIC-CORRESPONDENCE-ARCHIVE-2026-06-23_to-2026-12-23.pdf"

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="CoverTitle", parent=styles["Title"], fontName="Helvetica-Bold", fontSize=22, leading=28, alignment=TA_CENTER, spaceAfter=16))
styles.add(ParagraphStyle(name="CoverSub", parent=styles["Normal"], fontSize=11, leading=16, alignment=TA_CENTER, textColor=colors.HexColor("#444444")))
styles.add(ParagraphStyle(name="DocH1", parent=styles["Heading1"], fontSize=15, leading=19, spaceBefore=12, spaceAfter=8, keepWithNext=True))
styles.add(ParagraphStyle(name="DocH2", parent=styles["Heading2"], fontSize=11, leading=14, spaceBefore=8, spaceAfter=5, keepWithNext=True))
styles.add(ParagraphStyle(name="DocBody", parent=styles["BodyText"], fontSize=8.2, leading=11, spaceAfter=4, wordWrap="CJK"))
styles.add(ParagraphStyle(name="DocMeta", parent=styles["BodyText"], fontSize=7.5, leading=9.5, textColor=colors.HexColor("#444444"), spaceAfter=2))

def inline_markup(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)', r'<i>\1</i>', s)
    s = re.sub(r'\[([^\]]+)\]\((https?://[^)]+)\)', r'<link href="\2" color="blue">\1</link> (\2)', s)
    return s

def add_page(canvas, doc):
    canvas.saveState()
    w, h = A4
    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(colors.grey)
    canvas.drawString(18*mm, 12*mm, "PUBLIC CORRESPONDENCE ARCHIVE · 23 JUN 2026 – 23 DEC 2026")
    canvas.drawRightString(w-18*mm, 12*mm, f"Page {doc.page}")
    canvas.restoreState()

story = [
    Spacer(1, 48*mm),
    Paragraph("PUBLIC CORRESPONDENCE ARCHIVE", styles["CoverTitle"]),
    Paragraph("23 June 2026 – 23 December 2026", styles["CoverSub"]),
    Spacer(1, 8*mm),
    Paragraph("Compiled from sender-authored Gmail correspondence preserved in the public GitHub archive.", styles["CoverSub"]),
    Spacer(1, 5*mm),
    Paragraph("Source accounts: richarddrawsstuff@gmail.com and barrandodger@gmail.com", styles["CoverSub"]),
    Spacer(1, 10*mm),
    Paragraph("This compilation preserves the message records as exported. A sender-side Sent record does not by itself establish successful delivery, receipt, reading or agreement. Automated delivery failures and replies are not evidence that the original recipient received or read a message.", styles["DocBody"]),
    PageBreak()
]

files = sorted(p for p in ROOT.glob("*.md") if p.name != "README.md")
readme = ROOT / "README.md"
if readme.exists():
    files = [readme] + files

for file in files:
    text = file.read_text(encoding="utf-8", errors="replace")
    story.append(Paragraph(inline_markup(file.stem.replace("_", " ")), styles["DocH1"]))
    lines = text.splitlines()
    paragraph = []
    def flush():
        if paragraph:
            joined = " ".join(x.strip() for x in paragraph if x.strip())
            if joined:
                story.append(Paragraph(inline_markup(joined), styles["DocBody"]))
            paragraph.clear()
    for line in lines:
        raw = line.strip()
        if not raw:
            flush()
            continue
        if raw == "---":
            flush()
            story.append(Spacer(1, 3))
        elif raw.startswith("# "):
            flush()
            story.append(Paragraph(inline_markup(raw[2:]), styles["DocH1"]))
        elif raw.startswith("## "):
            flush()
            story.append(Paragraph(inline_markup(raw[3:]), styles["DocH2"]))
        elif raw.startswith("### "):
            flush()
            story.append(Paragraph(inline_markup(raw[4:]), styles["Heading3"]))
        elif raw.startswith("- ") or raw.startswith("* "):
            flush()
            story.append(Paragraph("• " + inline_markup(raw[2:]), styles["DocMeta"]))
        elif re.match(r'^\d+\. ', raw):
            flush()
            story.append(Paragraph(inline_markup(raw), styles["DocMeta"]))
        else:
            paragraph.append(raw)
    flush()
    story.append(PageBreak())

doc = SimpleDocTemplate(str(OUT), pagesize=A4, rightMargin=18*mm, leftMargin=18*mm, topMargin=17*mm, bottomMargin=19*mm, title="Public Correspondence Archive 23 June 2026 to 23 December 2026", author="Barran Dodger")
doc.build(story, onFirstPage=add_page, onLaterPages=add_page)
print(f"Built {OUT} from {len(files)} Markdown files; {OUT.stat().st_size} bytes")
