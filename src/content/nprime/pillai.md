---
title: "Pillai's conjecture with data: gaps between perfect powers, and which numbers are differences of them"
summary: "S. S. Pillai conjectured that each number is a difference of two perfect powers (like 3² − 2³ = 1) in only finitely many ways. A pre-registered computation over 16 exponent pairs and every c up to 4·10⁸ tests a counting law for near-misses, the growth of the gaps, and a new picture of which numbers are differences at all: they cluster by the arithmetic of the curves y² = x³ + c. Failures reported alongside passes. Paper v1.1 (draft)."
status: In progress
order: 7.65
theme: conjectures
date: 2026-12-07T16:25:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v1.2 (PDF, draft)", href: "/downloads/science/n-prime/Pillai-Paper-v1.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Pillai-Paper-v1.2-source.tar.gz" }
  - { label: "Code: nprime pillai (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PILLAI.md" }
  - { label: "Pre-registration, with dated amendments", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PILLAI_PREREG.md" }
  - { label: "All numbers (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/P8_pillai.json" }
  - { label: "Waldschmidt, Perfect powers: Pillai's works and their developments", href: "https://arxiv.org/abs/0908.4031" }
  - { label: "OEIS A074981 (numbers with no known representation)", href: "https://oeis.org/A074981" }
versions:
  - version: "1.4"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Pillai-Paper-v1.4.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 b8984ec5826f2d80a0e662da7afcec6fd804a2705be8196d7f8d3dfa3aafa64e"
  - version: "1.2"
    time: 2026-12-07T18:22:00-05:00
    pdf: /downloads/science/n-prime/Pillai-Paper-v1.2.pdf
    changes:
      - "I(2,3) = 3.13981; block-minimum fit described as compatible at the pre-registered level; Luca (2002) and Guy (D9) added as related work. Part of the verification pass of 7 December 2026 (see /n-prime/verification/)."
      - "PDF SHA-256 3a50f1da392b88cfe4dfc8af5047cb247d2ab96e02338f36c428049c96f92670"
      - "Source bundle SHA-256 af5ef9b8afb272cafd62b6c4361ee07bf26ee854480cecd9de9e7c118645c99b"
  - version: "1.1"
    time: 2026-12-07T17:12:00-05:00
    pdf: /downloads/science/n-prime/Pillai-Paper-v1.1.pdf
    changes:
      - "Second hold-out, fixed before counting: every number 4k + 2 in a window of 4·10⁸ at 10¹⁰ (2.87 million pairs). The rule \"primes up to c^(1/6)\" fits (+1.7σ, +1.9σ); fixed cutoffs at 13 and 19 fail. No fixed cutoff fits every range, so the cutoff has to grow with c."
      - "New residual figure for the occupancy law."
      - "PDF SHA-256 8fb2de1e14369240edf3799544802da6ae3924ca0dbf1ef321ea26595ec82724"
      - "Source bundle SHA-256 b28220acdb52ba75d89c082e0530e0e6615cbc1edff68874a605add9d9b711c6"
  - version: "1.0"
    time: 2026-12-07T16:25:00-05:00
    pdf: /downloads/science/n-prime/Pillai-Paper-v1.0.pdf
    changes:
      - "Paper v1.0 (draft): Differences of perfect powers in data: a counting law for Pillai's equation across exponent pairs, and the arithmetic clustering of c = a^x − b^y."
      - "PDF SHA-256 76963497eda12265f393505070a1d629d0f72094cb4d835a06df3c3d5374cb57"
      - "Source bundle SHA-256 af8355b76c5d8a6f65721339ea2a07489acafa40095e2ce073b876321a177be6"
parts:
  - { name: "Literature check (Elkies, Aanderaa–Kristensen–Ruud, Waldschmidt, Bennett–Siksek, OEIS A074981)", done: true }
  - { name: "Tests written down and committed before each count", done: true }
  - { name: "Census of every c up to 4·10⁸; counting law on 16 exponent pairs to 10⁴⁰", done: true }
  - { name: "Occupancy law with hold-out ranges up to 10¹⁰", done: true }
  - { name: "Derive the c^(1/6) cutoff instead of fitting it", done: false, state: limit, note: "Open. Heuristic for the exponent: the bases a that produce a difference near c span about c^(1/3) values, and a pattern mod p² only shows once that span covers p² residues, so p ≲ c^(1/6). Turning this into a parameter-free prediction (finite-range local densities) was attempted and not finished" }
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study P8 of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Part of phase 7, the hunt for overlooked structure in the work of Indian mathematicians.

## The question

S. S. Pillai (1901–1950) noticed that perfect powers (squares, cubes, fifth powers and so on: 4, 8, 9, 16, 25, 27, 32, …) almost never sit close together. Sometimes they do: 9 − 8 = 1, 27 − 25 = 2, 128 − 125 = 3, and, much higher up, 378661² − 5234³ = 17. **Pillai's conjecture** (1931, 1945) says that each number *c* can be written as a difference a^x − b^y of perfect powers in only finitely many ways, so the gaps between consecutive perfect powers eventually grow without bound. Only *c* = 1 is settled: 9 − 8 is the only way (Mihăilescu, 2004, which proved Catalan's conjecture). For every other *c* it is open.

A computer cannot prove "finitely many". It can test the laws that should govern the near-misses, and it can ask a question Pillai's conjecture raises but does not answer: **which numbers are differences of perfect powers at all?**

Every test below was written down and committed to GitHub *before* its count was run, and every change of plan was added as a dated amendment. Where a test failed by its own rule, it says so.

## 1. A counting law for near-misses

Take two different primes *p* and *q* (every perfect power is a *p*-th power for some prime *p*). How often does a *q*-th power land close to a *p*-th power? Measure closeness on the natural scale, u = |a^q − b^p| / max^(1 − 1/p − 1/q). If each power sat at a random place between its neighbours, the number of pairs with u ≤ U up to size X would be

```math
N_{p,q}(X;U)\approx \frac{2U}{pq}\,\ln X .
```

For cubes against squares this is N. Elkies' heuristic (2000); the general form for every pair of primes is the natural extension, and we did not find it written down.

![Left: observed against expected number of near-misses for 16 pairs of exponents; the points lie on the diagonal inside the grey noise band. Right: the count of near-misses grows in straight lines against log X for cubes vs squares, fifth powers vs squares, fifth powers vs cubes and seventh powers vs squares, each with slope 2U/(pq).](/n-prime/pillai/p02_counting_law.png)

**Result.** Across 16 exponent pairs, with values up to 10²¹ for cubes against squares and up to 10⁴⁰ for the rest, 1,214 near-misses were found where the law expects 1,223 (ratio 0.992). The spread across pairs is ordinary chance (χ² = 22.8 for 16 pairs), and the closeness *u* is spread evenly, as the law says. *(Numerical.)* **But the pre-registered test failed** by its own rule: it also asked every pair to land within ±15% of its expectation, and for the smaller pairs (20 to 60 expected events) that is tighter than chance allows. Five pairs fell outside the band; none disagrees with the law statistically. Cubes against squares run about 15% low (188 found against 221 expected up to 10²⁴), which is not significant once 16 pairs are tested.

## 2. The gaps do grow, like X^(1/6)

![Left: the smallest gap between consecutive perfect powers in each range [X, 2X), on log axes, against X from 10 to 10²¹; the points follow the line X^(1/6) with scatter; from about 10¹³ on every minimum is a cube next to a square. Right: the scaled minima follow the predicted exponential law.](/n-prime/pillai/p03_gap_growth.png)

The smallest gap between consecutive perfect powers in each range [X, 2X) grows like X^0.159, against the predicted X^(1/6) (pre-registered window 0.14 to 0.19: **pass**). From about 10¹³ on, every record is a cube next to a square; below that a fifth power next to a square sometimes wins. The same law explains a known subtlety: for any fixed constant there are infinitely many gaps below that constant times X^(1/6), so Hall's conjecture (the cube–square case of Pillai's) needs its small "ε" in the exponent. *(Numerical; the heuristic is known.)*

## 3. Which numbers are differences of perfect powers?

Every odd number from 5 on, and every multiple of 4 from 8 on, is a difference of two squares, so only numbers of the form 4k + 2 (6, 10, 14, …) can fail. Many do: 6, 14, 34, 42, 50, … (OEIS A074981). We counted every *c* up to 4·10⁸ that is a difference of perfect powers below 10²¹.

**The represented ones thin out.** Counting lattice points gives the number of pairs of perfect powers less than *C* apart (with the difference 4k + 2): about (1/8)·3.13976·C^(5/6) plus smaller terms. At C = 10⁸ that predicts 1,937,753 pairs; the census found 1,960,479 (1.2% apart). There are 25 million numbers 4k + 2 below 10⁸, and only 1.8 million of them are differences of perfect powers. This supports a clean statement that we did not find in the literature: **the numbers that are not a difference of two perfect powers make up exactly one quarter of all integers** in the limit. *(Conjecture. Proving it seems to need control of integral points on all Mordell curves y² = x³ + c at once.)*

## 4. Unexpected: the differences cluster by arithmetic

![Left: for each range of c from 10³ to 10¹⁰, how far the data sit from three models, in standard errors. Orange (primes up to 13) stays near zero up to 10⁷ and then drops to −6. Blue (primes up to 31) runs at +3 to +4 between 4·10⁶ and 6·10⁷. Green (primes up to c^(1/6)) stays inside the ±3 band everywhere, including two shaded hold-out ranges counted after the rule was fixed. Independent placement is off the scale, down to −33. Right: how often each remainder mod 9 is hit: remainders 0, 1 and 8 about 5/3 as often as average, the others about 2/3, matching the local density of y² = x³ + c.](/n-prime/pillai/p05_occupancy.png)

If the differences landed independently, the share of numbers 4k + 2 that are hit would be 1 − e^(−λ), with λ the number of pairs per number. They are not: the data sit up to 33 standard errors below that line (**pre-registered test failed**). Some numbers are hit several times and others never, more than chance allows.

The reason is arithmetic. Most differences are b² − a³, and whether b² − a³ can equal *c* depends on *c* modulo small numbers. Cubes modulo 9 are only 0, 1 and 8, so numbers that are 0, 1 or 8 mod 9 are hit **5/3 times** as often as average and the rest 2/3 as often. The same happens, more weakly, modulo 13, 25 and 49. These are the local densities of the elliptic curves y² = x³ + c.

**Only small primes count, and the cutoff grows.** Using the local densities from every prime up to 151 overshoots by up to 19 standard errors. Primes up to 13 fit everything to 4·10⁶ (a hold-out fixed in advance: **pass**), then drift off by 10⁸ (second hold-out: **fail**). A scan over the cutoff shows the right cutoff rising with *c*, and the rule **"primes up to c^(1/6)"** fits every range. We fixed that rule, committed it, and only then counted the new range 10⁸ to 4·10⁸: the four new ranges sit at +0.3, −0.0, −0.6 and −1.4 standard errors: **pass**. A fixed cutoff at 13 misses them by up to 6.4 standard errors; a fixed cutoff at 31 stays within 2.9, so a somewhat larger cutoff is not yet ruled out. So we counted again, further out.

**Second hold-out at 10¹⁰.** With the rule fixed and committed first, we counted every number 4k + 2 between 10¹⁰ and 10¹⁰ + 4·10⁸: 2.87 million pairs of perfect powers. The rule (primes up to 43 here) lands at +1.7 and +1.9 standard errors: **pass**. Fixed cutoffs at 13 and 19 now miss by −6.7 and −3.7. Over all ranges, **no fixed cutoff fits**: 13 fails above 10⁷, 19 fails at 10¹⁰, 31 fails between 4·10⁶ and 6·10⁷, and larger ones overshoot. The number of primes that matter has to grow with *c*, and c^(1/6) fits every range from 10³ to 10¹⁰. *(Numerical, unexpected. The cutoff is fitted, not derived. A plausible reason: the differences near c come from bases a up to about c^(1/3), and a pattern modulo p² can only show once that range covers p² remainders, that is p ≤ c^(1/6).)*

## 5. Pillai and Waring's problem

Pillai also worked on Waring's problem: how many k-th powers are needed to write every number. He and Dickson showed g(k) = 2^k + ⌊(3/2)^k⌋ − 2 whenever a condition on the fractional part of (3/2)^k holds. Exact arithmetic confirms it for every k ≤ 10,000 (closest call at k = 8,093). This only reproduces a check known to hold beyond 471 million (Kubina and Wunderlich, 1990).

## Scorecard

| Test (fixed in advance) | Outcome |
|---|---|
| Census of c ≤ 10⁴ | 1,683 numbers with no solution, all 4k + 2; matches OEIS A074981 |
| Counting law, 16 exponent pairs | **Fail** (per-pair ±15% band); pooled ratio 0.992 |
| Gaps grow like X^(1/6) | **Pass** (exponent 0.159) |
| Pillai's Waring condition, k ≤ 10⁴ | **Pass** (reproduction) |
| Independent occupancy | **Fail** (up to 33σ) |
| Local densities, primes ≤ 13, hold-out to 4·10⁶ | **Pass** |
| Same, hold-out to 10⁸ | **Fail** (drift to 3.8σ) |
| Primes ≤ c^(1/6), hold-out 10⁸ to 4·10⁸ | **Pass** |
| Same rule, hold-out window at 10¹⁰ | **Pass** (+1.7σ, +1.9σ) |

## What this does not show

No finite search can confirm Pillai's conjecture. The model itself predicts that some solutions hide above the 10²¹ search bound: about 0.06 for differences up to 100 and about 6 for differences up to 10,000. Elkies searched cubes against squares far higher by lattice reduction, and Fiorentini checked A074981 to 10²⁷. What this study adds is breadth (every exponent pair, every *c* to 4·10⁸), the counting law across exponent pairs, the density-¼ conjecture with its explicit pair count, and the clustering with its growing cutoff.

**Reproduce:** `pip install -e . && nprime pillai --out pillai/` (about 7 minutes on 4 cores; `--quick` takes 20 seconds). No data set needed.
