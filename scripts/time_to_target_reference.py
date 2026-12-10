"""Reference cases for UC-001 BR-003 (NFR-002), computed exactly with Python Decimal.

Independent of the TypeScript module: runs the BR-003 recurrence at 50 significant digits.
Writes src/calc/fixtures/time-to-target-reference.json. Run: python3 scripts/time_to_target_reference.py
"""
import json
import random
from decimal import Decimal as D, getcontext
from pathlib import Path

getcontext().prec = 50
HORIZON = 1200


def time_to_target(rate_hundredths, initial, monthly, target):
    if initial >= target:
        return 0
    growth = (1 + D(rate_hundredths) / D(10000)) ** (D(1) / D(12))
    invested = D(initial)
    for month in range(1, HORIZON + 1):
        invested = invested * growth + D(monthly)
        if invested >= target:
            return month
    return None


def amount(rng):
    return rng.randint(0, 10 ** rng.randint(1, 15) - 1)


rng = random.Random(20261210)
cases = []
while len(cases) < 300:
    rate = rng.choice([0, rng.randint(1, 3000), rng.randint(1, 9999999)])
    target = max(1, amount(rng))
    initial = amount(rng) if rng.random() < 0.1 else rng.randint(0, target - 1)
    case = {"annualRate": rate, "initialAmount": initial, "monthlyInvestment": amount(rng), "target": target}
    case["months"] = time_to_target(rate, case["initialAmount"], case["monthlyInvestment"], target)
    cases.append(case)

out = Path(__file__).resolve().parent.parent / "src/calc/fixtures/time-to-target-reference.json"
out.write_text(json.dumps(cases, indent=1) + "\n")
print(f"{len(cases)} cases, {sum(c['months'] is None for c in cases)} beyond the horizon, "
      f"{sum(c['months'] == 0 for c in cases)} already reached")
