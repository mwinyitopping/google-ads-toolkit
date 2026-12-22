#!/usr/bin/env python3
"""Check a responsive search ad against Google's count and length limits.

Usage: python3 check_rsa.py ad.json
Input: {"headlines": [...], "descriptions": [...], "paths": [...]}
Exit code 0 when there are no errors, 1 when there are.
"""
import json
import re
import sys
import unicodedata

LIMITS = {  # name: (minimum count, maximum count, maximum length)
    "headlines": (3, 15, 30),
    "descriptions": (2, 4, 90),
    "paths": (0, 2, 15),
}


def ad_length(text):
    """Double-width characters (Chinese, Japanese, Korean) count as 2."""
    text = unicodedata.normalize("NFC", text)
    return sum(2 if unicodedata.east_asian_width(c) in "WF" else 1 for c in text)


def check(ad):
    errors, warnings = [], []
    for kind, (low, high, longest) in LIMITS.items():
        items = ad.get(kind, [])
        if not low <= len(items) <= high:
            errors.append(f"{kind}: {len(items)} given, allowed {low} to {high}")
        seen = {}
        for number, text in enumerate(items, 1):
            where = f"{kind} {number}"
            size = ad_length(text)
            if not text.strip():
                errors.append(f"{where}: empty")
                continue
            if size > longest:
                errors.append(f"{where}: {size} characters, limit {longest}: {text}")
            key = re.sub(r"[\W_]+", " ", text.casefold()).strip()
            if key in seen:
                errors.append(f"{where}: same as {kind} {seen[key]}: {text}")
            seen.setdefault(key, number)
            if re.search(r"\[[^\]]*\]|\{(?!(KeyWord|LOCATION|COUNTDOWN|CUSTOMIZER))", text, re.I):
                errors.append(f"{where}: placeholder left in: {text}")
            if re.search(r"([!?.,;:])\1", text):
                errors.append(f"{where}: repeated punctuation: {text}")
            if any(unicodedata.category(c) == "So" or c in "*•|~^<>" for c in text):
                warnings.append(f"{where}: symbol that may break policy: {text}")
            if re.search(r"\b[A-Z]{5,}\b", text):
                warnings.append(f"{where}: word in all capitals: {text}")
    return errors, warnings


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    with open(sys.argv[1], encoding="utf-8") as handle:
        ad = json.load(handle)
    for kind in LIMITS:
        for number, text in enumerate(ad.get(kind, []), 1):
            print(f"{kind} {number}: {ad_length(text)} | {text}")
    errors, warnings = check(ad)
    for line in errors:
        print("ERROR  ", line)
    for line in warnings:
        print("WARNING", line)
    print(f"{len(errors)} error(s), {len(warnings)} warning(s)")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
