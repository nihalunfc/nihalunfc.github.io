---
title: "How big can a prime gap get? Maximal gaps to 10²⁰ and Cramér's conjecture"
summary: "Cramér guessed in 1936 that gaps between primes never grow faster than (log p)². We tested every probabilistic model of large gaps against all 85 known record gaps up to 10²⁰ and 1,400 new exact block maxima, with tests fixed in advance. Cramér's model puts the records far too early. Two independent routes, the Hardy–Littlewood singular series to third order and a pure extreme-value fit, describe the records, the new data and the four records found above 2⁶⁴, and agree that the next record (a gap of at least 1856) should appear near 4 × 10²⁰. Paper v1.0 (draft)."
status: In progress
order: 6.835
theme: primes
date: 2026-12-07T18:35:00-05:00
updated: 2026-12-10T07:23:00-05:00
links:
  - { label: "Paper v1.0 (PDF)", href: "/downloads/science/n-prime/Maximal-Prime-Gaps-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Maximal-Prime-Gaps-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MAXGAP_PREREG.md" }
  - { label: "Code and write-up: nprime maxgaps", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MAXGAP.md" }
  - { label: "All results (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/M1_maxgaps.json" }
versions:
  - version: "1.0"
    time: 2026-12-07T18:35:00-05:00
    pdf: /downloads/science/n-prime/Maximal-Prime-Gaps-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: Maximal prime gaps to 10^20: Cramér's model, the Hardy–Littlewood corrections and extreme values. 9 pages, 3 figures, 2 tables."
      - "PDF SHA-256 aa99caa32bf84f1c8fa9dc15ab3c5cf9ecc323f4634d6c3a989c3281eac9c06c"
      - "Source bundle SHA-256 7a393a81b4275cd5968b1121ef9ec08fec50ed44f27edf05f5471745793a1006"
parts:
  - { name: "Pre-registration committed before any model statistic", done: true }
  - { name: "85 record gaps re-verified (BPSW)", done: true }
  - { name: "14 fresh exact windows, 1,400 block maxima (3.99 billion primes)", done: true }
  - { name: "Hardy–Littlewood law to orders 2 (g ≤ 2400) and 3 (g ≤ 640)", done: true }
  - { name: "Granville-type sieved model, exact over full periods", done: true }
  - { name: "Extreme-value route", done: true }
  - { name: "Forecasts for the next records", done: true }
  - { name: "Prove the k₂ = −½ g log g law (end effects)", done: false, state: limit, note: "Open. The bulk term follows from the Montgomery–Soundararajan theorem for sums of the singular series; the part conditioned on both prime ends of the gap is a four-point singular-series sum whose error we could not bound. Exact values to g = 2,400 fit −0.49 g log g − 0.84 g, so the end effects are O(g) numerically" }
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study M1 of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026.

## The question

A *prime gap* is the distance from one prime to the next. Near 10²⁰ the average gap is about 46, but some gaps are far larger: the gap of 1854 that starts at 101,412,319,996,363,309,069 is the largest known. A gap that is larger than every gap before it is called a **maximal** (record) gap, and 85 are known.

In 1936 Harald Cramér treated primes as random events with chance 1/log n and conjectured that gaps never grow faster than (log p)². In 1995 Andrew Granville showed that Cramér's model ignores divisibility by small primes and argued that the true largest gaps should reach at least 2e^−γ ≈ 1.12 times (log p)². Neither statement can be proved or disproved by computation. What computation *can* decide is which model describes the large gaps we can actually see, and where the next record should be. That is this study.

## Data

- **All 85 record gaps** (OEIS A002386), each re-checked here: the start is prime, the next prime gives exactly that gap, and each is larger than the one before. Records 1–80 lie below 2⁶⁴ ≈ 1.8 × 10¹⁹; records 81–85 were found above it by the PGS search.
- **14 new windows** of 10 billion integers at 2 × 10¹² … 5 × 10¹⁸, sieved exactly, never used before. Each is cut into 100 blocks and the largest gap in each block recorded: **1,400 block maxima from 3,990,625,423 primes.**

## Models (none has a free parameter)

| Model | Idea |
|---|---|
| Cramér | every integer is prime with chance 1/log n |
| Gallagher | Cramér, reweighted by the Hardy–Littlewood twin-prime factor |
| Hardy–Littlewood order 1, 2, 3 | the chance that a gap is empty, from the singular series, to 1st, 2nd and 3rd order in 1/log x |
| Sieved model (Granville type) | numbers sharing a factor with 2·3·5·…·y are never prime, the rest are random; computed exactly over full periods for y ≤ 23 |

A record of size G found at p is the *first* gap at least G. If a model is right, the expected number of such gaps before p is a random number with mean 1, and its logarithm has mean −γ = −0.577. That gives a clean test for every record.

## Results

![Record gaps with model predictions, and the Cramér–Shanks–Granville ratio](/n-prime/maxgaps/m1_records.png)

| Model | Records 19–80: mean log U (target −0.58) | Frozen at 2⁶⁴: chance of the actual max 1724 by 10²⁰ | New block maxima (KS p) | Verdict |
|---|---|---|---|---|
| Cramér | 2.77 (z = 20.5) | below 10⁻⁶ | 10⁻³⁰⁰ | fails |
| Gallagher | 3.23 | below 10⁻⁶ | ≈ 0 | fails |
| Hardy–Littlewood order 1 | 3.37 | below 10⁻⁶ | ≈ 0 | fails |
| Sieved, y = 23 | 0.59 | 0.012 | 10⁻²⁶ | fails |
| Hardy–Littlewood order 2 | 0.34 (z = 5.6) | 0.16 | 6 × 10⁻¹³ | passes out of sample only |
| Hardy–Littlewood order 3 (post hoc) | −0.31 (z = 1.7) | 0.35 | 0.12 | **passes** |
| Extreme-value fit (post hoc) | −0.40 (z = 1.1) | 0.28 | 0.15 | **passes** |

![Left: the record test for six models. Right: predicted largest gap above 2^64, frozen at 2^64, against the observed 1724](/n-prime/maxgaps/m1_tests.png)

**1. Cramér's model is wrong at every height we can see.** It puts the records roughly 28 times too early. Frozen at 2⁶⁴, it predicted a largest gap near 1912 and seven new records by 10²⁰; the search found 1724 and four.

**2. Two independent routes reach the same answer.** The number-theory route carries the Hardy–Littlewood conjecture to third order, with sums of singular series computed exactly (no fitting to gap data). The statistics route uses no number theory at all: it fits extreme-value (Gumbel) laws to the new block maxima. The shape parameter is ξ = −0.05 ± 0.08, so the maxima are Gumbel, and the scale grows like 0.88 log x, not log x. Both routes pass all three tests, and their tail scales agree within a few per cent.

![Left: how well each model predicts the 1,400 block maxima (flat = perfect). Right: the Gumbel scale of the block maxima against log x](/n-prime/maxgaps/m1_evt.png)

**3. Why the tail is shorter than Cramér's.** The second-order correction is the variance of the singular series inside a gap. Computed exactly to g = 2400, it equals −½ g log g + O(g), the same law Montgomery and Soundararajan found for primes in short intervals. It shortens the tail's scale from log x to log x − ½ log g. For record gaps this gives G(x) ≈ L² − 2L log L with L = log x, the formula Wolf and Kourbatov–Wolf found by fitting data. The argument gives that formula a number-theoretic reason. It is a heuristic confirmed numerically, not a theorem.

## Where the next records should be

No gap of 1856 or more is known below about 1.014 × 10²⁰. Both passing routes predict:

| First gap at least | Median location | 80% range |
|---|---|---|
| 1856 | 4.0 × 10²⁰ | 1.8–7.4 × 10²⁰ |
| 1900 | 6.6–6.8 × 10²⁰ | 2.7–13 × 10²⁰ |
| 2000 | 2.1–2.3 × 10²¹ | 0.8–4.4 × 10²¹ |

A record of 1856+ below 1.5 × 10²⁰, or none below 8 × 10²⁰, would each be about a 5–7% event under both routes, so the ongoing search will test these forecasts.

## Tested above 10²⁰ (10 December 2026)

The models were frozen as they stood. They were then tested on 300 new blocks of 10⁸ integers in windows at 10²⁰, 10²¹, 10²², 10²³, 10²⁴ and 10²⁵, all above the exhaustive record search. The third-order Hardy–Littlewood law stays calibrated (KS p = 0.36). At 10²⁵ the median largest gap per block is 794, against 792 forecast. The extreme-value fit, which agreed with it up to 5 × 10¹⁸, now forecasts gaps that are too small (p = 10⁻⁷), and the miss grows with height. Of the two routes, only the one built on the singular series carries over. Cramér's model fails again. The record forecast (a first gap of at least 1856 near 4 × 10²⁰) is still open: no record above 1854 has been published. Details: [forecasts put to the test](/n-prime/forecasts/).

## What this says about Cramér's conjecture

Everything checked agrees with gaps staying below (log p)²: the largest ratio is 0.9206 (the gap of 1132 at 1.69 × 10¹⁵). The fixed-order Hardy–Littlewood law predicts the ratio creeps up towards 1. Granville's larger constant comes from very rare starting points divisible by many small primes, which no fixed-order expansion sees. At heights up to 10²⁰ nothing can separate "limsup = 1" from "limsup ≥ 1.12". This study makes no claim either way.

## Prior work

Cramér (1936); Granville (1995); Maier (1985); Banks, Ford and Tao (Invent. Math. 2023); Ford, Green, Konyagin, Maynard and Tao (2018) for proven lower bounds; Nicely, Oliveira e Silva–Herzog–Pardi (2014), Nyman and the PGS search for the record data; Kourbatov (2014) on Gumbel laws in Cramér's model; Wolf (2014) and Kourbatov–Wolf (2019) for empirical record formulas; Funkhouser, Goldston and Ledoan (2018) on Hardy–Littlewood and large gaps; Montgomery and Soundararajan (2004). New here: the pre-registered tests, the out-of-sample check above 2⁶⁴, the third-order law at the record frontier, the exact sieved model, the independent extreme-value route and the forecasts.

## Reproduce

`pip install nprime gmpy2`, then `nprime maxgaps --work DIR` (about 15 minutes on four cores). No prime data are stored; everything is regenerated.
