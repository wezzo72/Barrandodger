#!/usr/bin/env python3
"""Read-only Dropbox inventory. Does not download, move, modify, or share files."""
import csv
import json
import os
import urllib.request
from collections import Counter, defaultdict
from pathlib import Path

TOKEN = os.environ["DROPBOX_ACCESS_TOKEN"]
API = "https://api.dropboxapi.com/2/files/"
headers = {"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"}

def api_call(endpoint, payload):
    req = urllib.request.Request(API + endpoint, data=json.dumps(payload).encode(), headers=headers)
    with urllib.request.urlopen(req, timeout=90) as response:
        return json.loads(response.read().decode())

result = api_call("list_folder", {"path": "", "recursive": True, "include_deleted": False, "include_non_downloadable_files": True, "limit": 2000})
entries = list(result.get("entries", []))
while result.get("has_more"):
    result = api_call("list_folder/continue", {"cursor": result["cursor"]})
    entries.extend(result.get("entries", []))

files = []
folders = 0
for item in entries:
    tag = item.get(".tag")
    if tag == "folder":
        folders += 1
    elif tag == "file":
        path = item.get("path_display") or item.get("path_lower") or item.get("name", "")
        size = int(item.get("size", 0))
        ext = Path(item.get("name", "")).suffix.lower() or "[no extension]"
        files.append({
            "path": path,
            "name": item.get("name", ""),
            "size_bytes": size,
            "extension": ext,
            "server_modified": item.get("server_modified", ""),
            "client_modified": item.get("client_modified", ""),
            "rev": item.get("rev", ""),
            "id": item.get("id", ""),
            "content_hash": item.get("content_hash", ""),
        })

files.sort(key=lambda x: x["path"].casefold())
with open("dropbox-inventory.csv", "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.DictWriter(f, fieldnames=list(files[0].keys()) if files else ["path","name","size_bytes","extension","server_modified","client_modified","rev","id","content_hash"])
    writer.writeheader()
    writer.writerows(files)

by_ext = Counter()
by_size_hash = defaultdict(list)
total_bytes = 0
large_files = []
for item in files:
    by_ext[item["extension"]] += 1
    total_bytes += item["size_bytes"]
    if item["content_hash"]:
        by_size_hash[item["content_hash"]].append(item["path"])
    if item["size_bytes"] >= 100 * 1024 * 1024:
        large_files.append({"path": item["path"], "size_bytes": item["size_bytes"]})

duplicates = [{"content_hash": h, "count": len(paths), "paths": paths} for h, paths in by_size_hash.items() if len(paths) > 1]
report = {
    "scan_complete": True,
    "scan_scope": "Dropbox root and all recursively listed descendants",
    "files": len(files),
    "folders": folders,
    "total_size_bytes": total_bytes,
    "total_size_gib": round(total_bytes / (1024 ** 3), 3),
    "extensions": dict(sorted(by_ext.items())),
    "duplicate_content_hash_groups": duplicates,
    "files_at_least_100MiB": large_files,
    "important_limit": "This is a metadata inventory only. No file contents were downloaded or published.",
}
with open("dropbox-inventory-summary.json", "w", encoding="utf-8") as f:
    json.dump(report, f, indent=2, ensure_ascii=False)
with open("dropbox-inventory-summary.md", "w", encoding="utf-8") as f:
    f.write("# Dropbox inventory summary\n\n")
    f.write(f"- Scan complete: **yes**\n- Files: **{len(files):,}**\n- Folders: **{folders:,}**\n")
    f.write(f"- Total listed file size: **{total_bytes / (1024 ** 3):.3f} GiB**\n")
    f.write(f"- Duplicate content-hash groups: **{len(duplicates):,}**\n")
    f.write(f"- Files at least 100 MiB: **{len(large_files):,}**\n\n")
    f.write("## Formats\n\n")
    for ext, count in sorted(by_ext.items(), key=lambda x: (-x[1], x[0])):
        f.write(f"- {ext}: {count:,}\n")
    f.write("\n**Read-only scan:** no Dropbox file was changed, moved, deleted, downloaded, or published.\n")
print(json.dumps({"files": len(files), "folders": folders, "bytes": total_bytes, "duplicate_groups": len(duplicates), "large_files": len(large_files)}))
