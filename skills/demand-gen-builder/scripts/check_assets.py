#!/usr/bin/env python3
"""Check Performance Max, Demand Gen or App campaign assets against Google's limits.

Usage: python3 check_assets.py pmax|demandgen|app assets.json

Input, all keys optional unless the campaign type needs them:
{"headlines": [...], "long_headlines": [...], "descriptions": [...],
 "business_name": "...", "paths": [...],
 "images": [{"name": "a.jpg", "width": 1200, "height": 628, "logo": false}],
 "videos": [{"name": "v", "seconds": 20, "width": 1080, "height": 1920}]}
Exit code 0 when there are no errors, 1 when there are.
"""
import json
import re
import sys
import unicodedata

# text: (minimum, maximum, length, one item must fit in this length or None, aim for)
# images: shape: (minimum, maximum, smallest width, smallest height, aim for)
SPECS = {
    "pmax": {
        "text": {"headlines": (3, 15, 30, 15, 11), "long_headlines": (1, 5, 90, None, 2),
                 "descriptions": (2, 5, 90, None, 4), "paths": (0, 2, 15, None, 0)},
        "business_name": 25,
        "images": {"landscape 1.91:1": (1, 20, 600, 314, 4), "square 1:1": (1, 20, 300, 300, 4),
                   "portrait 4:5": (0, 20, 480, 600, 2), "square logo 1:1": (1, 5, 128, 128, 1),
                   "wide logo 4:1": (0, 5, 512, 128, 0)},
        "videos": {"max": 15, "shortest": 10},
    },
    "demandgen": {
        "text": {"headlines": (1, 5, 40, 30, 5), "descriptions": (1, 5, 90, None, 3)},
        "business_name": 25,
        "images": {"landscape 1.91:1": (1, 20, 600, 314, 3), "square 1:1": (1, 20, 300, 300, 3),
                   "portrait 4:5": (0, 20, 480, 600, 3), "square logo 1:1": (1, 5, 144, 144, 1)},
        "videos": {"max": None, "shortest": None},
    },
    "app": {
        "text": {"headlines": (1, 5, 30, None, 5), "descriptions": (1, 5, 90, None, 5)},
        "business_name": None,
        "images": {"landscape 1.91:1": (0, 20, 600, 314, 1), "square 1:1": (0, 20, 200, 200, 1),
                   "portrait 4:5": (0, 20, 320, 400, 1)},
        "videos": {"max": 60, "shortest": None},
    },
}
SHAPES = {"landscape 1.91:1": 1.91, "square 1:1": 1.0, "portrait 4:5": 0.8}
LOGOS = {"square logo 1:1": 1.0, "wide logo 4:1": 4.0}


def ad_length(text):
    """Double-width characters (Chinese, Japanese, Korean) count as 2."""
    text = unicodedata.normalize("NFC", text)
    return sum(2 if unicodedata.east_asian_width(c) in "WF" else 1 for c in text)


def shape_of(width, height, logo):
    ratio = width / height
    for name, wanted in (LOGOS if logo else SHAPES).items():
        if abs(ratio - wanted) / wanted <= 0.02:
            return name
    return None


def check_text(kind, items, rule, errors, warnings):
    low, high, longest, short_one, aim = rule
    if not low <= len(items) <= high:
        errors.append(f"{kind}: {len(items)} given, allowed {low} to {high}")
    elif len(items) < aim:
        warnings.append(f"{kind}: {len(items)} given, Google recommends {aim} or more")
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
        if re.search(r"\[[^\]]*\]", text):
            errors.append(f"{where}: placeholder left in: {text}")
        if re.search(r"([!?.,;:])\1", text):
            errors.append(f"{where}: repeated punctuation: {text}")
        if any(unicodedata.category(c) == "So" or c in "*•|~^<>" for c in text):
            warnings.append(f"{where}: symbol that may break policy: {text}")
        if re.search(r"\b[A-Z]{5,}\b", text):
            warnings.append(f"{where}: word in all capitals: {text}")
    if short_one and items and not any(0 < ad_length(t) <= short_one for t in items):
        errors.append(f"{kind}: at least one must be {short_one} characters or fewer")


def check(kind, assets):
    spec, errors, warnings = SPECS[kind], [], []
    for name, rule in spec["text"].items():
        check_text(name, assets.get(name, []), rule, errors, warnings)

    business = assets.get("business_name", "")
    if spec["business_name"]:
        if not business.strip():
            errors.append("business_name: missing")
        elif ad_length(business) > spec["business_name"]:
            errors.append(f"business_name: {ad_length(business)} characters, limit {spec['business_name']}")

    counts = dict.fromkeys(spec["images"], 0)
    for image in assets.get("images", []):
        label, w, h = image.get("name", "image"), image.get("width") or 0, image.get("height") or 0
        if w <= 0 or h <= 0:
            errors.append(f"image {label}: width and height in pixels are needed")
            continue
        shape = shape_of(w, h, image.get("logo", False))
        if shape not in counts:
            errors.append(f"image {label}: {w} x {h} does not fit a shape used here")
            continue
        counts[shape] += 1
        low, high, min_w, min_h, _ = spec["images"][shape]
        if w < min_w or h < min_h:
            errors.append(f"image {label}: {w} x {h}, {shape} needs at least {min_w} x {min_h}")
    for shape, count in counts.items():
        low, high, _, _, aim = spec["images"][shape]
        if not low <= count <= high:
            errors.append(f"images, {shape}: {count} given, allowed {low} to {high}")
        elif count < aim:
            warnings.append(f"images, {shape}: {count} given, Google recommends {aim} or more")

    videos, rule = assets.get("videos", []), spec["videos"]
    if rule["max"] and len(videos) > rule["max"]:
        errors.append(f"videos: {len(videos)} given, limit {rule['max']}")
    if not videos:
        warnings.append("videos: none given")
    for video in videos:
        seconds, label = video.get("seconds"), video.get("name", "video")
        if not seconds:
            errors.append(f"video {label}: length in seconds is needed")
            continue
        if rule["shortest"] and seconds < rule["shortest"]:
            errors.append(f"video {label}: {seconds} seconds, needs {rule['shortest']} or more")
        elif not 10 <= seconds <= 60:
            warnings.append(f"video {label}: {seconds} seconds, Google recommends 10 to 60")
    return errors, warnings


def main():
    if len(sys.argv) != 3 or sys.argv[1] not in SPECS:
        sys.exit(__doc__)
    with open(sys.argv[2], encoding="utf-8") as handle:
        assets = json.load(handle)
    for name in SPECS[sys.argv[1]]["text"]:
        for number, text in enumerate(assets.get(name, []), 1):
            print(f"{name} {number}: {ad_length(text)} | {text}")
    errors, warnings = check(sys.argv[1], assets)
    for line in errors:
        print("ERROR  ", line)
    for line in warnings:
        print("WARNING", line)
    print(f"{len(errors)} error(s), {len(warnings)} warning(s)")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
