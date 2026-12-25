"""Expected results for the engine, worked out separately with Decimal. Shares no code with src/.

Run: python tests/unit/fixtures/expected.py   (writes expected.json beside this file)
"""
import json
from datetime import datetime
from decimal import Decimal
from pathlib import Path

HERE = Path(__file__).parent
raw = json.loads((HERE.parents[2] / "data/raw/filings.json").read_text(encoding="utf-8"), parse_float=Decimal)
UNIT = {"rupees": 1, "lakhs": 100_000, "crores": 10_000_000}


def day(text):
    return datetime.strptime(text, "%d/%m/%Y" if "/" in text else "%Y-%m-%d").date()


current = {}
for f in sorted((f for f in raw["filings"] if f["form"] == "Accounts"), key=lambda f: day(f["filed"])):
    current[f["financial_year"]] = f  # later filing replaces earlier

starts = [int(y[:4]) for y in current]
all_years = [f"{y}-{(y + 1) % 100:02d}" for y in range(min(starts), max(starts) + 1)]
money = {y: {k: int(Decimal(str(f[k])) * UNIT[f["unit"]]) for k in ("revenue", "profit")} for y, f in current.items()}

reported = [y for y in all_years if y in money]
flagged = [
    y for i, y in enumerate(reported[1:-1], 1)
    if all(money[y]["revenue"] * 10 <= money[n]["revenue"] for n in (reported[i - 1], reported[i + 1]))
]

years = []
for i, y in enumerate(all_years):
    entry = {"year": y, "filing": None, "revenue": None, "profit": None, "margin": None, "growth": None}
    if y in money:
        r, p = money[y]["revenue"], money[y]["profit"]
        entry.update(filing=current[y]["id"], revenue=r, profit=p, margin=float(Decimal(p) / Decimal(r)))
        previous = all_years[i - 1] if i else None
        if previous in money and y not in flagged and previous not in flagged:
            entry["growth"] = float(Decimal(r) / Decimal(money[previous]["revenue"]) - 1)
    years.append(entry)

first, last = "2022-23", "2024-25"
ratio = Decimal(money[last]["revenue"]) / Decimal(money[first]["revenue"])
expected = {
    "years": years,
    "flagged": flagged,
    "missing": [y for y in all_years if y not in money],
    "losses": [y for y in reported if money[y]["profit"] < 0],
    "profits": [y for y in reported if money[y]["profit"] > 0],
    "comparison": {"from": first, "to": last, "years": 2, "change": float(ratio - 1), "perYear": float(ratio.sqrt() - 1)},
}
(HERE / "expected.json").write_text(json.dumps(expected, indent=1) + "\n", encoding="utf-8")
print(f"{len(years)} years, flagged {flagged}, missing {expected['missing']}")
