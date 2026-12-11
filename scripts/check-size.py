#!/usr/bin/env python3
"""Storage budget check for pull requests.

GitHub Pages limits: published site <= 1 GB, source repo recommended <= 1 GB.
Every binary committed stays in git history even after it is deleted, so the
repo only grows. This check reports what a pull request adds and warns early.

Usage: check-size.py BASE_SHA   (compares HEAD with BASE_SHA)
Warns (does not fail) for files over WARN_MB and when public/ passes SITE_WARN_MB.
Fails only for a single file over FAIL_MB or public/ over SITE_FAIL_MB.
"""
import os, subprocess, sys

WARN_MB, FAIL_MB = 1.0, 10.0
SITE_WARN_MB, SITE_FAIL_MB = 500.0, 850.0

def mb(n): return n / 1e6

def main():
    base = sys.argv[1] if len(sys.argv) > 1 else "origin/main"
    out = subprocess.run(["git", "diff", "--name-status", "--no-renames", base, "HEAD"],
                         capture_output=True, text=True, check=True).stdout
    added, big, bad = 0, [], []
    for line in out.splitlines():
        st, path = line.split("\t", 1)
        if st == "D" or not os.path.isfile(path):
            continue
        s = os.path.getsize(path)
        added += s
        if mb(s) > FAIL_MB: bad.append((path, s))
        elif mb(s) > WARN_MB: big.append((path, s))
    site = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk("public") for f in fs)
    lines = [f"Files added or changed by this PR: {mb(added):.1f} MB",
             f"Published folder public/: {mb(site):.0f} MB of the 1,000 MB GitHub Pages limit"]
    for p, s in big:
        print(f"::warning file={p}::{mb(s):.1f} MB file. Large files stay in git history forever; "
              "link papers to Zenodo or a release asset instead where you can.")
    for p, s in bad:
        print(f"::error file={p}::{mb(s):.1f} MB file is over the {FAIL_MB:.0f} MB limit for this repo.")
    if mb(site) > SITE_FAIL_MB:
        print(f"::error::public/ is {mb(site):.0f} MB, over the {SITE_FAIL_MB:.0f} MB budget.")
    elif mb(site) > SITE_WARN_MB:
        print(f"::warning::public/ is {mb(site):.0f} MB, past the {SITE_WARN_MB:.0f} MB early warning.")
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a") as f:
            f.write("### Storage\n\n" + "\n".join(f"- {l}" for l in lines) + "\n")
            for p, s in big + bad:
                f.write(f"- {p}: {mb(s):.1f} MB\n")
    print("\n".join(lines))
    sys.exit(1 if bad or mb(site) > SITE_FAIL_MB else 0)

if __name__ == "__main__":
    main()
