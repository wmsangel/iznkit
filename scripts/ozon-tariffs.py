#!/usr/bin/env python3
"""Turn Ozon's two published tariff tables into the JSON the calculators load.

usage: python3 -I scripts/ozon-tariffs.py commission.xlsx logistics.xlsx YYYY-MM-DD(checked)

The files are linked from the Ozon seller help page (see SOURCE). Only XML is read
from them. When Ozon publishes new tables, update the URLs and dates below.
"""
import json, re, sys, zipfile
import xml.etree.ElementTree as ET

NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
CDN = "https://cdn.ozone.ru/s3/ozon-disk-api/Seller-edu/files/commissions-tariffs/commissions/"
SOURCE = "https://seller-edu.ozon.ru/commissions-tariffs/legal-information/full-actual-commissions"
COMMISSION = {"file": CDN + "Tablica_kategoriy_dlya_rascheta_voznagrazhdeniya_07102026_1791447755.xlsx", "since": "2026-10-07"}
LOGISTICS = {"file": CDN + "logistika-fbo-fbs-24122026_-wK7S-G4rZ.xlsx", "since": "2026-12-24"}


def column(ref):
    n = 0
    for c in re.match(r"[A-Z]+", ref).group(0):
        n = n * 26 + ord(c) - 64
    return n - 1


def rows(path, sheet):
    z = zipfile.ZipFile(path)
    shared = ["".join(t.text or "" for t in si.iter(NS + "t")) for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall(NS + "si")]
    with z.open(f"xl/worksheets/{sheet}.xml") as f:
        for _, el in ET.iterparse(f):
            if el.tag != NS + "row":
                continue
            r = {}
            for c in el.findall(NS + "c"):
                v = c.find(NS + "v")
                if v is None:
                    continue
                r[column(c.get("r"))] = shared[int(v.text)] if c.get("t") == "s" else v.text
            el.clear()
            if r:
                yield [r.get(i, "") for i in range(max(r) + 1)]


def pct(x):
    return round(float(x) * 100, 2)


def upper(label):
    """Upper bound in litres of a band such as '0,201-0,4 л'; None for the open last band."""
    if "-" not in label:
        return None
    return float(label.split("-")[1].replace("л", "").strip().replace(",", "."))


def commission(path):
    table = list(rows(path, "sheet1"))
    assert table[0][3].startswith("FBO") and table[0][12].startswith("FBS") and table[0][15].startswith("RFBS"), "layout changed"
    groups, rates, types = [], [], []
    for r in table[2:]:
        group = f"{r[0]} · {r[1]}"
        rate = [pct(r[i]) for i in (3, 4, 5, 12, 13, 14, 15)]
        if group not in groups:
            groups.append(group)
        if rate not in rates:
            rates.append(rate)
        types.append([r[2], groups.index(group), rates.index(rate)])
    return {"source": SOURCE, **COMMISSION, "groups": groups, "rates": rates, "types": types}


def logistics(path):
    main = list(rows(path, "sheet1"))
    assert main[1][4].endswith("300 руб.") and main[1][5].startswith("Для товаров свыше"), "layout changed"
    volumes, froms, tos, cells = [], [], [], {}
    for r in main[2:]:
        for items, x in ((volumes, r[1]), (froms, r[2]), (tos, r[3])):
            if x not in items:
                items.append(x)
        cells[(froms.index(r[2]), tos.index(r[3]), volumes.index(r[1]))] = [int(r[4]), int(r[5])]
    pairs = [[[cells.get((f, t, v)) for v in range(len(volumes))] for t in range(len(tos))] for f in range(len(froms))]
    default = list(rows(path, "sheet2"))[2:]
    assert [r[1] for r in default] == volumes, "default sheet has other bands"
    return {
        "source": SOURCE,
        **LOGISTICS,
        "volumes": volumes,
        "upTo": [upper(v) for v in volumes],
        "from": froms,
        "to": tos,
        "pairs": pairs,
        "default": [[int(r[2]), int(r[3])] for r in default],
    }


if __name__ == "__main__":
    commission_path, logistics_path, checked = sys.argv[1:4]
    for name, data in (("commission", commission(commission_path)), ("logistics", logistics(logistics_path))):
        data["checked"] = checked
        with open(f"public/data/ozon/{name}.json", "w", encoding="utf-8") as out:
            json.dump(data, out, ensure_ascii=False, separators=(",", ":"))
