"""Check published PAX breakdowns against an authorized local split library."""

import csv
import json
import sys
from pathlib import Path

if len(sys.argv) != 2:
    raise SystemExit("Usage: python3 scripts/check-pax-shot-sources.py /path/to/split")

catalog = Path(__file__).resolve().parents[1] / "published/motion-library/pax-shot-breakdowns"
split = Path(sys.argv[1])
seen = set()
for group, stage in [("workflow", "solution"), ("solution-a", "solution"),
                     ("solution-b", "solution"), ("problem", "hook-problem")]:
    with (split / stage / "manifest.csv").open() as file:
        manifest = {(row["source_video"], row["shot_id"]): row for row in csv.DictReader(file)}
    for entry in json.loads((catalog / f"{group}.json").read_text()):
        key = (entry["source"], entry["shotId"])
        row = manifest.get(key)
        if row is None or key in seen:
            raise ValueError(f"Unknown or duplicate shot: {key}")
        seen.add(key)
        first, last = float(row["in_sec"]), float(row["out_sec"])
        start, end = entry["in"], entry["out"]
        if start < first - .001 or end > last + .001 or start >= end:
            raise ValueError(f"Invalid source range: {key}: {start}–{end} vs {first}–{last}")
        for field in ["clip_path", "keyframe_path"]:
            if not Path(row[field]).is_file():
                raise FileNotFoundError(row[field])
print(f"Checked source IDs, time ranges and local evidence for {len(seen)} unique shots.")
