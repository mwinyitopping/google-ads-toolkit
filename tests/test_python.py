"""Run with: python3 tests/test_python.py"""
import csv
import random
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "skills/incrementality-test-planner/scripts"))
sys.path.insert(0, str(ROOT / "skills/rsa-copy-builder/scripts"))
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / "shared"))
sys.path.insert(0, str(ROOT / "skills/shopping-feed-optimizer/scripts"))
import check_assets  # noqa: E402
import check_feed  # noqa: E402
import check_rsa  # noqa: E402
import geo_lift  # noqa: E402

HEAD = ["geo", "group", "period", "conversions", "value", "extra_cost"]


def geo_file(rows):
    f = tempfile.NamedTemporaryFile("w", suffix=".csv", delete=False, newline="")
    with f:
        w = csv.writer(f)
        w.writerow(HEAD)
        w.writerows(rows)
    return f.name


class GeoLift(unittest.TestCase):
    def test_example_in_skill(self):
        rows = [["a", "exposed", "pre", 600, 0, ""], ["b", "exposed", "pre", 400, 0, ""],
                ["a", "exposed", "test", 690, 0, 12000], ["b", "exposed", "test", 460, 0, 8000],
                ["c", "withheld", "pre", 500, 0, ""], ["d", "withheld", "pre", 400, 0, ""],
                ["c", "withheld", "test", 450, 0, ""], ["d", "withheld", "test", 360, 0, ""]]
        r = geo_lift.analyse(*geo_lift.load(geo_file(rows)))
        self.assertAlmostEqual(r["expected"], 900)
        self.assertAlmostEqual(r["incremental"], 250)
        self.assertAlmostEqual(r["lift"], 0.2778, 4)
        self.assertAlmostEqual(r["icpa"], 80)

    def test_three_per_group_floor(self):
        rows = []
        for i in range(6):
            g = "exposed" if i < 3 else "withheld"
            rows += [[i, g, "pre", 100 + i, 0, ""], [i, g, "test", (200 if i < 3 else 100) + i, 0, ""]]
        r = geo_lift.analyse(*geo_lift.load(geo_file(rows)))
        self.assertAlmostEqual(r["p"], 0.1)

    def test_false_positive_rate(self):
        rng, hits, runs = random.Random(7), 0, 300
        for _ in range(runs):
            rows = []
            for i in range(10):
                g, base = ("exposed" if i % 2 else "withheld"), rng.uniform(80, 400)
                rows += [[i, g, "pre", base, 0, ""], [i, g, "test", base * rng.gauss(1, 0.08), 0, ""]]
            hits += geo_lift.analyse(*geo_lift.load(geo_file(rows)))["p"] <= 0.10
        self.assertLess(hits / runs, 0.15)
        self.assertGreater(hits / runs, 0.05)

    def test_bad_files_are_refused(self):
        for rows in ([["a", "test", "pre", 1, 0, 0]], [["a", "exposed", "pre", 1, 0, 0]],
                     [["a", "exposed", "pre", -1, 0, 0]]):
            with self.assertRaises(ValueError):
                geo_lift.analyse(*geo_lift.load(geo_file(rows)))


class Rsa(unittest.TestCase):
    ok = {"headlines": ["Quotes in 24 Hours", "Licensed Local Crew", "Book Online Today"],
          "descriptions": ["Tell us the job. Get a clear price in one day.", "Fixed prices. No surprises."]}

    def test_good_ad(self):
        self.assertEqual(check_rsa.check(self.ok), ([], []))

    def test_problems(self):
        for bad in ("x" * 31, "漢" * 16, "Save Now!!", "Quotes In 24 Hours!", "[Brand] Offers", ""):
            ad = dict(self.ok, headlines=self.ok["headlines"] + [bad])
            self.assertTrue(check_rsa.check(ad)[0], bad)
        self.assertEqual(check_rsa.ad_length("漢" * 15), 30)
        self.assertTrue(check_rsa.check(dict(self.ok, headlines=["a", "b"]))[0])
        self.assertTrue(check_rsa.check(dict(self.ok, headlines=["A | B", "c", "d"]))[1])

    def test_keyword_insertion_is_not_a_placeholder(self):
        ad = dict(self.ok, headlines=self.ok["headlines"] + ["{KeyWord:Plumbers}"])
        self.assertEqual(check_rsa.check(ad)[0], [])


class Package(unittest.TestCase):
    def test_reference_copies_match(self):
        facts = (ROOT / "shared/google-facts.md").read_text()
        skills = [p.parent for p in ROOT.glob("skills/*/SKILL.md")]
        self.assertEqual(len(skills), 8)
        for s in skills:
            self.assertEqual((s / "references/google-facts.md").read_text(), facts, s.name)
        book = (ROOT / "shared/campaign-playbook.md").read_text()
        for name in ("google-ads-strategy-generator", "google-ads-account-audit"):
            self.assertEqual((ROOT / "skills" / name / "references/campaign-playbook.md").read_text(), book)

    def test_command_line(self):
        run = subprocess.run([sys.executable, str(ROOT / "skills/incrementality-test-planner/scripts/geo_lift.py"),
                              "nope.csv"], capture_output=True, text=True)
        self.assertNotEqual(run.returncode, 0)
        self.assertIn("Error", run.stderr)


def pmax_assets():
    return {"headlines": ["Short one"] + [f"Headline number {i}" for i in range(10)],
            "long_headlines": ["A longer headline that explains it", "Another long headline that differs"],
            "descriptions": [f"Description number {i}." for i in range(4)], "business_name": "Acme",
            "images": [{"width": 1200, "height": 628}] * 4 + [{"width": 1200, "height": 1200}] * 4
            + [{"width": 960, "height": 1200}] * 2 + [{"width": 1200, "height": 1200, "logo": True}],
            "videos": [{"seconds": 20}]}


class Assets(unittest.TestCase):
    def test_good_pmax_group_is_clean(self):
        self.assertEqual(check_assets.check("pmax", pmax_assets()), ([], []))

    def test_pmax_problems_are_found(self):
        a = pmax_assets()
        a["headlines"] = ["Sixteen letters!", "Sixteen letters!", "x" * 31]
        a["images"] = [{"width": 500, "height": 262}, {"width": 100, "height": 700}]
        a["videos"] = [{"seconds": 6}]
        a["business_name"] = ""
        text = "\n".join(check_assets.check("pmax", a)[0])
        for part in ("31 characters", "same as", "15 characters or fewer", "needs at least 600 x 314",
                     "does not fit", "square 1:1: 0 given", "square logo 1:1: 0", "6 seconds", "business_name"):
            self.assertIn(part, text)

    def test_demand_gen_headline_rule(self):
        a = {**pmax_assets(), "headlines": ["x" * 40, "y" * 31]}
        self.assertEqual(check_assets.check("demandgen", a)[0],
                         ["headlines: at least one must be 30 characters or fewer"])

    def test_app_needs_only_text(self):
        errors, warnings = check_assets.check("app", {"headlines": ["Track time"], "descriptions": ["Send the invoice."]})
        self.assertEqual(errors, [])
        self.assertTrue(warnings)

    def test_missing_sizes_are_reported(self):
        a = {**pmax_assets(), "images": [{"width": 0, "height": 0}, {}], "videos": [{}]}
        text = "\n".join(check_assets.check("pmax", a)[0])
        self.assertIn("width and height", text)
        self.assertIn("length in seconds", text)

    def test_double_width_counts_twice(self):
        self.assertEqual(check_assets.ad_length("\u5e83\u544a"), 4)


class Feed(unittest.TestCase):
    good = {"id": "1", "title": "Acme Trail Shoe Blue Size 10 Waterproof", "description": "A shoe.",
            "link": "https://example.com/1", "image_link": "https://example.com/1.jpg",
            "availability": "in_stock", "price": "120.00 USD", "brand": "Acme", "gtin": "4006381333931"}

    def test_good_product_is_clean(self):
        self.assertEqual(check_feed.check_row(self.good), ([], []))

    def test_gtin_check_digit(self):
        self.assertTrue(check_feed.valid_gtin("4006381333931"))
        self.assertTrue(check_feed.valid_gtin("036000291452"))
        self.assertFalse(check_feed.valid_gtin("4006381333932"))
        self.assertFalse(check_feed.valid_gtin("12345"))

    def test_bad_product(self):
        bad = {**self.good, "title": "x" * 151, "price": "$120", "availability": "yes", "gtin": "1", "link": "example.com"}
        text = "\n".join(check_feed.check_row(bad)[0])
        for part in ("title over 150", "price not in", "availability value", "gtin has", "link must start"):
            self.assertIn(part, text)

    def test_structured_title_is_enough(self):
        row = {**self.good, "title": "", "structured_title": "trained_algorithmic_media:Acme Trail Shoe"}
        self.assertEqual(check_feed.check_row(row)[0], [])

    def test_file_with_duplicates(self):
        for mark in ("\t", ","):
            with tempfile.TemporaryDirectory() as folder:
                path = Path(folder) / "feed.txt"
                with open(path, "w", newline="") as f:
                    w = csv.writer(f, delimiter=mark)
                    w.writerow([k.replace("_", " ") for k in self.good])
                    w.writerow(self.good.values())
                    w.writerow(self.good.values())
                run = subprocess.run([sys.executable, ROOT / "skills/shopping-feed-optimizer/scripts/check_feed.py", path],
                                     capture_output=True, text=True)
                self.assertIn("id used more than once: 2", run.stdout)
                self.assertEqual(run.returncode, 1)


class Package(unittest.TestCase):
    def test_copies_match_shared_files(self):
        for source in (ROOT / "shared").iterdir():
            if source.is_file():
                for copy in (ROOT / "skills").glob(f"*/*/{source.name}"):
                    self.assertEqual(copy.read_text(), source.read_text(), copy)

    def test_files_named_in_skills_exist(self):
        import re
        for skill in (ROOT / "skills").glob("*/SKILL.md"):
            text = skill.read_text()
            self.assertIn(f"name: {skill.parent.name}\n", text)
            if skill.parent.name != "business-setup":
                self.assertIn("business-models.md", text)
            for name in re.findall(r"(?:references|scripts)/[\w.-]+\.(?:md|py|js)", text):
                self.assertTrue((skill.parent / name).exists(), f"{skill}: {name}")

    def test_campaign_id_page(self):
        text = (ROOT / "shared/campaign-id.md").read_text(encoding="utf-8")
        for name in ("conversion-tracking-planner", "campaign-naming-convention-builder"):
            self.assertEqual((ROOT / "skills" / name / "references/campaign-id.md").read_text(encoding="utf-8"), text, name)

    def test_form_tools_copy_and_sources(self):
        """The guide sits in the tracking skill, and its links are the tools' and platforms' own pages."""
        import re
        text = (ROOT / "shared/form-tools.md").read_text(encoding="utf-8")
        self.assertEqual((ROOT / "skills/conversion-tracking-planner/references/form-tools.md").read_text(encoding="utf-8"), text)
        own = ("google.com", "linkedin.com", "facebook.com", "hubspot.com", "typeform.com", "calendly.com",
               "contactform7.com", "wpforms.com", "wordpress.org", "adobe.com",
               "microsoft.com", "zapier.com")
        for host in re.findall(r"\]\(https://([^/)]+)", text):
            self.assertTrue(host.endswith(own), host)

    def test_gemini_and_copilot_zips(self):
        """Both apps want SKILL.md at the top level of the ZIP."""
        import zipfile
        root = Path(ROOT)
        for skill in root.glob("skills/*/SKILL.md"):
            self.assertLess(len(skill.read_text(encoding="utf-8")), 20000, skill)
            with zipfile.ZipFile(root / "downloads/gemini-copilot" / f"{skill.parent.name}.zip") as archive:
                self.assertEqual(archive.read("SKILL.md"), skill.read_bytes())

    def test_business_file(self):
        """Every skill reads the business file with the same words, and only the setup skill writes it."""
        lines = set()
        for path in ROOT.glob("skills/*/SKILL.md"):
            text = path.read_text(encoding="utf-8")
            if path.parent.name == "business-setup":
                self.assertEqual([p.name for p in path.parent.iterdir()], ["SKILL.md"])
                continue
            found = [line for line in text.split("\n") if "about-business.md" in line]
            self.assertEqual(len(found), 1, path)
            self.assertLess(text.index(found[0]), text.index("\n## "), path)
            lines.add(found[0])
        self.assertEqual(len(lines), 1)

    def test_downloads_are_up_to_date(self):
        run = subprocess.run([sys.executable, ROOT / "build-zips.py", "--check"], capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stderr)


if __name__ == "__main__":
    unittest.main()
