"""Import honors from the source spreadsheet into content/honors.json + public/honors images.

Usage:
    python scripts/import_honors.py "C:/Users/14374/Desktop/喻花花获奖统计 (1).xlsx"

The spreadsheet is the single source of truth for the honors wall. Re-run this
whenever the sheet changes; the site reads content/honors.json only.
"""
import io
import json
import re
import sys
import unicodedata
import zipfile
from collections import Counter
from datetime import datetime
from pathlib import Path
from xml.etree import ElementTree as ET

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = ROOT / "content" / "honors.json"
IMG_DIR = ROOT / "public" / "honors"
IMG_DIR.mkdir(parents=True, exist_ok=True)

CATEGORY_RULES = [
    ("competition", ["ICPC", "CCPC", "蓝桥杯", "程序设计", "天梯赛", "计算机设计", "开源", "数学建模", "RAICOM", "睿智机器人", "ican", "ICAN"]),
    ("research", ["论文", "专利", "软著", "大创", "WTIPPTD", "一种基于"]),
    ("scholarship", ["奖学金", "三好学生", "五好学生", "优秀毕业生", "优秀共青团员"]),
    ("certificate", ["普通话", "英语四级", "CET"]),
]


def clean(value):
    if value is None:
        return ""
    s = unicodedata.normalize("NFKC", str(value))
    return re.sub(r"\s+", " ", s).strip()


def classify(name):
    for cat, keys in CATEGORY_RULES:
        if any(k in name for k in keys):
            return cat
    return "other"


def level_of(name):
    if "金牌" in name:
        return "gold"
    if "银牌" in name:
        return "silver"
    if "铜牌" in name:
        return "bronze"
    if "一等奖" in name:
        return "first"
    if "二等奖" in name:
        return "second"
    if "三等奖" in name:
        return "third"
    if "优秀" in name:
        return "merit"
    return "record"


def score(name):
    best = 0.0
    if "金牌" in name: best = max(best, 6)
    elif "一等奖" in name: best = max(best, 4)
    elif "银牌" in name: best = max(best, 3)
    elif "二等奖" in name: best = max(best, 2.6)
    elif "铜牌" in name: best = max(best, 2)
    elif "三等奖" in name: best = max(best, 1.6)
    elif "优秀奖" in name: best = max(best, 1.2)
    elif "优秀" in name: best = max(best, 1.0)
    if "国家" in name or "全国" in name: best += 0.5
    if "ICPC" in name or "CCPC" in name or "国际" in name: best += 0.3
    return best


def load_row_images(xlsx_path):
    """Map 1-based Excel row numbers to embedded image bytes via drawing XML."""
    anchors = {}
    ns = {
        "xdr": "http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing",
        "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
        "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    }
    try:
        with zipfile.ZipFile(xlsx_path) as zf:
            rel_map = {}
            for rel in ET.fromstring(zf.read("xl/drawings/_rels/drawing1.xml.rels")):
                rel_map[rel.get("Id")] = rel.get("Target").replace("../", "xl/")
            root = ET.fromstring(zf.read("xl/drawings/drawing1.xml"))
            anchors_el = root.findall("xdr:twoCellAnchor", ns) + root.findall("xdr:oneCellAnchor", ns)
            for anchor in anchors_el:
                frm = anchor.find("xdr:from", ns)
                blip = anchor.find(".//a:blip", ns)
                if frm is None or blip is None:
                    continue
                row = int(frm.findtext("xdr:row", namespaces=ns)) + 1
                rid = blip.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed")
                if rid in rel_map:
                    anchors.setdefault(row, []).append(zf.read(rel_map[rid]))
    except Exception as exc:  # best effort: the wall still works without images
        print("image map failed:", exc)
    return anchors


def save_jpeg(blob, dest):
    from PIL import Image
    im = Image.open(io.BytesIO(blob)).convert("RGB")
    im.thumbnail((1400, 1400))
    im.save(dest, "JPEG", quality=80, optimize=True, progressive=True)


def main(xlsx_path):
    wb = openpyxl.load_workbook(xlsx_path)
    ws = wb["获奖记录"]
    row_images = load_row_images(xlsx_path)

    records = []
    for r in range(2, ws.max_row + 1):
        name = clean(ws.cell(r, 1).value)
        if not name or name.startswith("学校已经发过"):
            continue
        date = ws.cell(r, 2).value
        date_str = date.strftime("%Y-%m") if isinstance(date, datetime) else clean(date)[:7]
        idx = len(records) + 1
        images = []
        for j, blob in enumerate(row_images.get(r, [])):
            fname = f"h-{idx:02d}-{j + 1}.jpg"
            try:
                save_jpeg(blob, IMG_DIR / fname)
                images.append(f"/honors/{fname}")
            except Exception as exc:
                print("image save failed", r, exc)
        records.append({
            "id": f"H-{idx:02d}",
            "title": name,
            "date": date_str,
            "issuer": clean(ws.cell(r, 4).value),
            "category": classify(name),
            "level": level_of(name),
            "rank": score(name),
            "images": images,
        })

    records.sort(key=lambda x: (x["date"], x["rank"]), reverse=True)
    payload = {
        "source": Path(xlsx_path).name,
        "generated": datetime.now().strftime("%Y-%m-%d"),
        "note": "由 scripts/import_honors.py 从获奖统计表生成；重跑脚本即可更新。",
        "records": records,
    }
    OUT_JSON.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print("records:", len(records), dict(Counter(x["category"] for x in records)))
    print("with images:", sum(1 for x in records if x["images"]))
    print("wrote", OUT_JSON)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    main(sys.argv[1])
