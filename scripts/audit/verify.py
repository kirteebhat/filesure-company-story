"""Independent check of docs/DATASET_AUDIT.md. Shares no code with generate.mjs.

Recomputes from data/raw/filings.json with Decimal and datetime, then asserts that the
document states the same figures. Run: python scripts/audit/verify.py
"""
import json
import re
import sys
from collections import Counter
from datetime import date, datetime
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
data = json.loads((ROOT / "data/raw/filings.json").read_text(encoding="utf-8"), parse_float=Decimal)
doc = (ROOT / "docs/DATASET_AUDIT.md").read_text(encoding="utf-8")
F = data["filings"]
UNIT = {"rupees": 1, "lakhs": 10**5, "crores": 10**7}
checks, failures = 0, []


def check(name, condition):
    global checks
    checks += 1
    if not condition:
        failures.append(name)


def indian(n):
    s, sign = str(abs(int(n))), "-" if n < 0 else ""
    head, tail = s[:-3], s[-3:]
    head = re.sub(r"(?<=\d)(?=(\d\d)+$)", ",", head)
    return f"{sign}₹{head + ',' if head else ''}{tail}"


def percent(a, b):
    return f"{(Decimal(a) * 100 / Decimal(b)).quantize(Decimal('0.1'), ROUND_HALF_UP)}%"


def change(a, b):
    return ("+" if b >= a else "") + percent(b - a, a)


def day(s):
    return datetime.strptime(s, "%d/%m/%Y" if "/" in s else "%Y-%m-%d").date()


# Counts
check("19 records", len(F) == 19)
check("18 unique ids", len({f["id"] for f in F}) == 18)
check("only S1081 repeats", [k for k, v in Counter(f["id"] for f in F).items() if v > 1] == ["S1081"])
check("form counts", Counter(f["form"] for f in F) == Counter({"Accounts": 10, "Annual return": 3, "Incorporation": 1, "Share allotment": 1, "Loan registered": 1, "Loan repaid": 1, "Director left": 1, "Director joined": 1}))
check("one slash date", sum("/" in f["filed"] for f in F) == 1)
dupes = [f for f in F if f["id"] == "S1081"]
check("S1081 differs only in date text", {k for k in dupes[0] if dupes[0][k] != dupes[1][k]} == {"filed"} and day(dupes[0]["filed"]) == day(dupes[1]["filed"]))
accounts = [f for f in F if f["form"] == "Accounts"]
check("accounts complete", all(f.get(k) is not None for f in accounts for k in ("unit", "revenue", "profit", "financial_year")))
check("no 2020-21", all(f.get("financial_year") != "2020-21" for f in F))
check("null year only on event forms", {f["form"] for f in F if f["financial_year"] is None}.isdisjoint({"Accounts", "Annual return"}))

# Every account row: money, margin and filing lag as printed in its inventory block
blocks = re.split(r"^### Row ", doc, flags=re.M)[1:]
check("19 inventory blocks", len(blocks) == 19)
for f, block in zip(F, blocks):
    check(f"{f['id']} heading", block.split("\n")[0].endswith(f"{f['id']}, {f['form']}"))
    check(f"{f['id']} date", f"date {day(f['filed']).isoformat()}" in block)
    if f["form"] == "Accounts":
        r, p = (Decimal(str(f[k])) * UNIT[f["unit"]] for k in ("revenue", "profit"))
        lag = (day(f["filed"]) - date(int(f["financial_year"][:4]) + 1, 3, 31)).days
        want = f"revenue {indian(r)}; profit {indian(p)}; margin {percent(p, r)}; filed {lag} days after year end"
        check(f"{f['id']} figures: {want}", want in block)

# Comparisons
money = {f["id"]: tuple(Decimal(str(f[k])) * UNIT[f["unit"]] for k in ("revenue", "profit")) for f in accounts}
rev = {k: v[0] for k, v in money.items()}
for a, b in [("S1014", "S1042"), ("S1042", "S1081"), ("S1081", "S1129"), ("S1129", "S1171"), ("S1171", "S1204"), ("S1204", "S1239"), ("S1239", "S1266"), ("S1204", "S1266"), ("S1166", "S1171")]:
    check(f"change {a}->{b} {change(rev[a], rev[b])}", change(rev[a], rev[b]) in doc)
check("revision profit change", change(money["S1166"][1], money["S1171"][1]) in doc)
check("revision differences", indian(rev["S1171"] - rev["S1166"]) == "₹10,00,000" and indian(money["S1171"][1] - money["S1166"][1]) == "-₹1,70,000")
for a, b in [("S1129", "S1171"), ("S1204", "S1266")]:
    yearly = ((rev[b] / rev[a]).sqrt() - 1) * 100
    check(f"compound {a}->{b}", f"+{yearly.quantize(Decimal('0.1'), ROUND_HALF_UP)}%" in doc)
check("crores hypothesis", indian(rev["S1239"] * 100) in doc and change(rev["S1204"], rev["S1239"] * 100) in doc and change(rev["S1239"] * 100, rev["S1266"]) in doc)
check("loan gap 204 days", (day("2020-01-20") - day("2019-06-30")).days == 204 and "204 days" in doc)
check("price per share", 4500000 / 15000 == 300 and "₹300 per share" in doc)

print(f"{checks - len(failures)}/{checks} checks passed")
for name in failures:
    print("FAIL:", name)
sys.exit(1 if failures else 0)
