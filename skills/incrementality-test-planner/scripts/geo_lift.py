#!/usr/bin/env python3
"""Read a geo experiment with difference in differences.

Usage: python3 geo_lift.py results.csv

CSV columns: geo, group, period, conversions, and optionally value, extra_cost
  group       exposed (had the ads or the extra spend) or withheld
  period      pre or test. Several rows per geo and period are added up
  extra_cost  test period spend that the withheld geos did not get

The pre and test periods can differ in length. Every geo must cover the same
dates. Only the Python standard library is needed.
"""
import csv
import itertools
import math
import random
import sys
from collections import defaultdict

MAX_PERMUTATIONS = 20000


def load(path):
    geos = {}
    with open(path, newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle)
        columns = set(reader.fieldnames or [])
        missing = {"geo", "group", "period", "conversions"} - columns
        if missing:
            raise ValueError("missing columns: " + ", ".join(sorted(missing)))
        for line, row in enumerate(reader, 2):
            geo = row["geo"].strip()
            group = row["group"].strip().lower()
            period = row["period"].strip().lower()
            if group not in ("exposed", "withheld") or period not in ("pre", "test"):
                raise ValueError(f"line {line}: check group and period")
            record = geos.setdefault(geo, {"group": group, "data": defaultdict(float), "seen": set()})
            if record["group"] != group:
                raise ValueError(f"line {line}: {geo} is in both groups")
            record["seen"].add(period)
            for field in ("conversions", "value", "extra_cost"):
                raw = (row.get(field) or "").strip()
                amount = float(raw.replace(",", "")) if raw else 0.0
                if not math.isfinite(amount) or amount < 0:
                    raise ValueError(f"line {line}: {field} must be zero or more")
                record["data"][field, period] += amount
    for geo, record in geos.items():
        if record["seen"] != {"pre", "test"}:
            raise ValueError(f"{geo}: needs both a pre and a test row")
    return geos, columns


def total(geos, names, field, period):
    return sum(geos[name]["data"][field, period] for name in names)


def effect(geos, exposed, withheld, field="conversions"):
    """Return (incremental amount, expected amount without the ads)."""
    pre = total(geos, withheld, field, "pre")
    if pre == 0:
        return None
    expected = total(geos, exposed, field, "pre") * total(geos, withheld, field, "test") / pre
    return total(geos, exposed, field, "test") - expected, expected


def log_ratio(geos, exposed, withheld):
    parts = [total(geos, exposed, "conversions", "test"), total(geos, exposed, "conversions", "pre"),
             total(geos, withheld, "conversions", "test"), total(geos, withheld, "conversions", "pre")]
    if min(parts) <= 0:
        return None
    return math.log(parts[0] / parts[1]) - math.log(parts[2] / parts[3])


def permutation_p(geos, exposed, withheld):
    """Share of all group assignments with an effect at least this large."""
    names = sorted(geos)
    observed = log_ratio(geos, exposed, withheld)
    if observed is None:
        return None, 0
    count = math.comb(len(names), len(exposed))
    if count <= MAX_PERMUTATIONS:
        picks, exact = itertools.combinations(names, len(exposed)), True
    else:
        rng = random.Random(1)
        picks = (rng.sample(names, len(exposed)) for _ in range(MAX_PERMUTATIONS))
        exact = False
    hits = used = 0
    for pick in picks:
        chosen = set(pick)
        value = log_ratio(geos, chosen, [n for n in names if n not in chosen])
        used += 1
        # An assignment that cannot be scored counts against the finding.
        if value is None or abs(value) >= abs(observed) - 1e-12:
            hits += 1
    return (hits / used if exact else (hits + 1) / (used + 1)), used


def analyse(geos, columns):
    exposed = sorted(n for n in geos if geos[n]["group"] == "exposed")
    withheld = sorted(n for n in geos if geos[n]["group"] == "withheld")
    if len(exposed) < 2 or len(withheld) < 2:
        raise ValueError("need at least 2 geos in each group")
    base = effect(geos, exposed, withheld)
    if base is None or base[1] <= 0:
        raise ValueError("both groups need conversions, or the lift cannot be calculated")
    incremental, expected = base
    out = {"exposed": exposed, "withheld": withheld, "incremental": incremental,
           "expected": expected, "lift": incremental / expected}
    lifts = []
    for name in exposed + withheld:
        part = effect(geos, [n for n in exposed if n != name], [n for n in withheld if n != name])
        if part and part[1] > 0:
            lifts.append((part[0] / part[1], name))
    out["low"], out["high"] = min(lifts), max(lifts)
    out["p"], out["assignments"] = permutation_p(geos, exposed, withheld)
    cost = total(geos, exposed, "extra_cost", "test")
    if "extra_cost" in columns and cost > 0:
        out["cost"] = cost
        out["icpa"] = cost / incremental if incremental > 0 else None
        value = effect(geos, exposed, withheld, "value") if "value" in columns else None
        if value:
            out["iroas"] = value[0] / cost
    return out


def report(r):
    print(f"Exposed geos: {len(r['exposed'])}   Withheld geos: {len(r['withheld'])}")
    print(f"Expected conversions without the ads: {r['expected']:.1f}")
    print(f"Incremental conversions: {r['incremental']:.1f}")
    print(f"Lift: {r['lift']:.1%}")
    print(f"Lift with one geo removed: {r['low'][0]:.1%} (without {r['low'][1]}) "
          f"to {r['high'][0]:.1%} (without {r['high'][1]})")
    if "cost" in r:
        print("Incremental CPA: " + (f"{r['icpa']:.2f}" if r["icpa"] else "none, no extra conversions"))
        if "iroas" in r:
            print(f"Incremental ROAS: {r['iroas']:.1%}")
    if r["p"] is None:
        print("Permutation p-value: not available, a group has zero conversions")
        return
    smallest = 2 if len(r["exposed"]) == len(r["withheld"]) else 1
    print(f"Permutation p-value: {r['p']:.3f} from {r['assignments']} group assignments")
    if smallest / r["assignments"] > 0.05:
        print("Note: with this few geos the p-value cannot go below about "
              f"{smallest / r['assignments']:.2f}.")
    if r["p"] > 0.10:
        print("Reading: not conclusive. This is not proof that the ads do nothing.")
    elif (r["low"][0] > 0) != (r["high"][0] > 0):
        print("Reading: the result depends on a single geo. Treat it as not conclusive.")
    else:
        print("Reading: a difference this large is unlikely from chance alone.")
    print("The p-value is only valid if geos were assigned to groups at random.")
    print("The range with one geo removed is a stability check, not a confidence interval.")


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    try:
        geos, columns = load(sys.argv[1])
        report(analyse(geos, columns))
    except (OSError, ValueError) as error:
        sys.exit(f"Error: {error}")


if __name__ == "__main__":
    main()
