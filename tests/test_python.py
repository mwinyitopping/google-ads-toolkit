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


if __name__ == "__main__":
    unittest.main()
