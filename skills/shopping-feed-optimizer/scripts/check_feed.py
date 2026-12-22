#!/usr/bin/env python3
"""Check a Merchant Center product feed file (CSV or TSV) for common problems.

Usage: python3 check_feed.py feed.tsv
Limits come from Google's product data specification, checked December 2026.
It reads the file only. It does not open links or images.
Exit code 0 when there are no errors, 1 when there are.
"""
import csv
import re
import sys
from collections import Counter

REQUIRED = ("id", "link", "image_link", "availability", "price")
AVAILABILITY = {"in_stock", "out_of_stock", "preorder", "backorder"}
CONDITIONS = {"new", "refurbished", "used"}
LIMITS = {"id": 50, "title": 150, "description": 5000, "brand": 70, "mpn": 70, "product_type": 750,
          **{f"custom_label_{n}": 100 for n in range(5)}}
PRICE = re.compile(r"\d+(\.\d+)? [A-Z]{3}")


def valid_gtin(value):
    digits = re.sub(r"[\s-]", "", value)
    if not digits.isdigit() or len(digits) not in (8, 12, 13, 14):
        return False
    body = [int(d) for d in reversed(digits[:-1])]
    total = sum(d * (3 if i % 2 == 0 else 1) for i, d in enumerate(body))
    return (10 - total % 10) % 10 == int(digits[-1])


def load(path):
    with open(path, encoding="utf-8-sig", newline="") as handle:
        header = handle.readline()
        handle.seek(0)
        reader = csv.DictReader(handle, delimiter="\t" if "\t" in header else ",")
        names = [re.sub(r"\s+", "_", (n or "").strip().lower()) for n in reader.fieldnames or []]
        reader.fieldnames = names
        return names, [{k: (v or "").strip() for k, v in row.items() if isinstance(v, (str, type(None))) and k}
                       for row in reader]


def money(text):
    return float(text.split()[0]) if PRICE.fullmatch(text) else None


def check_row(row):
    errors, warnings = [], []
    get = lambda name: row.get(name, "")
    for name in REQUIRED:
        if not get(name):
            errors.append(f"{name} missing")
    for name in ("title", "description"):
        if not get(name) and not get(f"structured_{name}"):
            errors.append(f"{name} missing")
    for name, limit in LIMITS.items():
        if len(get(name)) > limit:
            errors.append(f"{name} over {limit} characters")
    for name in ("link", "image_link"):
        if get(name) and not re.match(r"https?://", get(name)):
            errors.append(f"{name} must start with http or https")
    for name in ("price", "sale_price"):
        if get(name) and money(get(name)) is None:
            errors.append(f"{name} not in the form 15.00 USD")
    price, sale = money(get("price")), money(get("sale_price"))
    if price is not None and sale is not None and sale >= price:
        warnings.append("sale_price is not lower than price")
    stock = get("availability").lower().replace(" ", "_")
    if stock and stock not in AVAILABILITY:
        errors.append("availability value not allowed")
    if stock in ("preorder", "backorder") and not get("availability_date"):
        errors.append("availability_date missing for preorder or backorder")
    if get("condition") and get("condition").lower() not in CONDITIONS:
        errors.append("condition value not allowed")
    if get("gtin"):
        if not all(valid_gtin(g) for g in get("gtin").split(",")):
            errors.append("gtin has a wrong length or check digit")
    elif get("identifier_exists").lower() not in ("no", "false"):
        if not get("mpn"):
            warnings.append("no gtin and no mpn")
    if not get("brand") and get("identifier_exists").lower() not in ("no", "false"):
        warnings.append("brand missing")
    title = get("title")
    if re.search(r"free shipping|sale\b|% off|best price|buy now", title, re.I):
        warnings.append("title looks promotional")
    if len(re.findall(r"\b[A-Z]{5,}\b", title)) >= 2:
        warnings.append("title has several words in capitals")
    if title and len(title) < 30:
        warnings.append("title under 30 characters, room for more detail")
    return errors, warnings


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    names, rows = load(sys.argv[1])
    if "id" not in names:
        sys.exit("No id column found. Is this a product feed in CSV or TSV?")
    error_count, warning_count, bad, examples = Counter(), Counter(), 0, {}
    repeats = Counter(row.get("id", "") for row in rows)
    for number, row in enumerate(rows, 1):
        errors, warnings = check_row(row)
        if row.get("id") and repeats[row["id"]] > 1:
            errors.append("id used more than once")
        bad += bool(errors)
        for counter, found in ((error_count, errors), (warning_count, warnings)):
            for text in found:
                counter[text] += 1
                examples.setdefault(text, []).append(row.get("id") or f"product {number}")
    print(f"{len(rows)} products, {bad} with errors")
    for label, counter in (("ERROR  ", error_count), ("WARNING", warning_count)):
        for text, count in counter.most_common():
            print(f"{label} {text}: {count} (for example {', '.join(examples[text][:3])})")
    if any(name not in names for name in ("gtin", "brand")):
        print("NOTE    gtin or brand column not in the file")
    print("NOTE    Images are not opened. Check for 500 x 500 pixels or more before 31 January 2027")
    sys.exit(1 if error_count else 0)


if __name__ == "__main__":
    main()
