---
title: "The abc conjecture by three routes: every triple to a billion, why simple probability gets the count wrong, and what cubes and squares say"
summary: "The abc conjecture says that when a + b = c, the primes in a, b and c can't all be few and small. A pre-registered study comes at it three ways. An exhaustive search for every abc hit up to 10⁹ matches the published ABC@Home counts exactly. Three prime-by-prime probability models all miss the count, which is an honest negative result, but all of them get the shape of its growth right. Near-collisions of cubes and squares turn out to be only weak abc triples. Paper v1.0 (draft)."
status: In progress
order: 7.66
theme: conjectures
date: 2026-12-07T18:12:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v1.3 (PDF, draft)", href: "/downloads/science/n-prime/ABC-Three-Routes-Paper-v1.3.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/ABC-Three-Routes-Paper-v1.3-source.tar.gz" }
  - { label: "Code: nprime abc (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ABC.md" }
  - { label: "Pre-registration, with dated amendments", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ABC_PREREG.md" }
  - { label: "All numbers (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/ABC1_abc.json" }
  - { label: "OEIS A216370 (number of abc hits below 10ⁿ)", href: "https://oeis.org/A216370" }
  - { label: "Robert, Stewart, Tenenbaum: A refinement of the abc conjecture", href: "https://uwaterloo.ca/pure-mathematics/sites/default/files/uploads/documents/refinement-abc-conjecture.pdf" }
  - { label: "Pillai study (P8), the companion on perfect powers", href: "/n-prime/pillai/" }
versions:
  - version: "1.3"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/ABC-Three-Routes-Paper-v1.3.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 a21deed838fdee90c2893482441957d2f3b1148505f93e684d05bc54fc538045"
  - version: "1.0"
    time: 2026-12-07T18:42:00-05:00
    pdf: /downloads/science/n-prime/ABC-Three-Routes-Paper-v1.0.pdf
    changes:
      - "Paper v1.0 (draft): The abc conjecture by three routes: exhaustive triples to 10⁹, the failure of prime-by-prime heuristics, and the Hall–Pillai side."
      - "PDF SHA-256 318b543266df96a1829deb15fcf2e9883de450b466a5fe8fbcc023852bbf3340"
      - "Source bundle SHA-256 301976bc2218ace76f044a52c625f0c3d991585b7e43eb48504a9f52b25a3430"
parts:
  - { name: "Literature and status check (Mochizuki, Scholze–Stix, Joshi, Stewart–Yu, Pasten, Robert–Stewart–Tenenbaum)", done: true }
  - { name: "Tests written down and committed before each computation", done: true }
  - { name: "Every abc hit up to 10⁹", done: true }
  - { name: "Three probability models against the counts to 10¹⁸", done: true }
  - { name: "Cubes and squares (Hall, Pillai) up to x = 10⁹", done: true }
  - { name: "Check the growth-law prediction against counts above 10¹⁸", done: false, state: limit, note: "No complete count above 10¹⁸ exists: ABC@Home's search to 2⁶³ does not claim completeness, and a complete count to 10¹⁹ is a multi-year volunteer-computing job. The prediction stays registered (see the page)" }
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study ABC1 of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Part of phase 7, testing open problems next to the prime work, each by more than one method.

## The question

Take three whole numbers with a + b = c and no common factor, like 1 + 8 = 9. Write down every prime that divides any of them (here 2 and 3) and multiply those primes together. That product is called the **radical**, rad(abc); here it is 6. Usually the radical is far bigger than c. When it is smaller, as with 1 + 8 = 9 (6 < 9), the triple is called an **abc hit**. Its **quality** measures how extreme it is:

```math
q=\frac{\ln c}{\ln \operatorname{rad}(abc)} .
```

The **abc conjecture** (Masser and Oesterlé, 1985) says that for any margin above 1, only finitely many triples have quality above it. So hits exist, but very high quality is rare and eventually stops. The conjecture would settle a long list of other problems at once, including Pillai's conjecture on perfect powers, which this project [studied separately](/n-prime/pillai/).

**Is it proved?** S. Mochizuki published a claimed proof in 2021 (inter-universal Teichmüller theory, in *Publ. RIMS*). P. Scholze and J. Stix argued in 2018 that a key step (Corollary 3.12) does not hold. Mochizuki disputes this, and K. Joshi has posted more work on the dispute since. Most number theorists do not accept the proof, so this page treats abc as **open**. A computer can't settle it either way. What it can do is test what the conjecture and its heuristics predict, by routes that don't depend on each other.

Every test below was committed to GitHub *before* its computation. When a model failed, the change of plan was committed as a dated amendment before the next model ran. Failures are reported as failures.

## Route 1: every abc hit up to a billion

A sieve gives the radical of every number up to 10⁹. For each c the search then checks only the partners with a small enough radical, which takes 3 minutes on four cores. It finds **22,316 hits** with c < 10⁹, and the count below every power of ten matches the published count from the distributed projects ABC@Home and Reken mee met ABC (OEIS A216370) **exactly**, from 10¹ to 10⁹. The best triples are the famous ones: Reyssat's 2 + 3¹⁰·109 = 23⁵ (quality 1.6299, the best known anywhere) and de Weger's 11² + 3²·5⁶·7³ = 2²¹·23 (1.6260).

![Left: the number of abc hits below each quality. Most hits have quality just above 1, and only 34 of the 22,316 hits up to a billion have quality above 1.4. Right: how many triples pass each quality threshold, exact against two models.](/n-prime/abc/a04_quality.png)

## Route 2: can probability predict how many hits there are?

The natural way to guess the count is to treat each prime separately. A random number is divisible by 4 half the time it is even, by 9 one time in nine, and so on, so the chance that a, b and c together carry a lot of repeated prime factors can be computed. **None of these models is fitted to abc data.** We built three, each fixed in writing before it ran:

1. **Primes independent.** This version is correct for ordinary triples (checked on 4 million random ones) but over-predicts hits about **15 times**.
2. **Add sizes.** No number may hold a power bigger than itself. Now the prediction drifts from 4 times too low to 7 times too high.
3. **Add exclusivity.** Only one of a, b, c can be even, as in a real triple, and likewise for 3. This one starts 7 times too low and climbs to 0.93 by 10¹⁸.

![Left: the exact counts (black, and our own search as green squares, matching) against the three models, from 10 to 10¹⁸. Right: each model's count divided by the true count. None stays inside the green band that was fixed in advance.](/n-prime/abc/a01_counts.png)

**All three fail their pre-registered test.** That is a real result. Changing nothing but how two primes and the sizes are handled moves the predicted count by a factor of 15 to 100, so prime-by-prime reasoning can bracket the number of abc hits but cannot pin it down. The data also show where the models go wrong. Very large hits (a above 100,000) are rarer than independent primes suggest, and hits with a tiny special a (1, 9, 27, 32) are more common.

## What all routes agree on: the count grows more and more slowly

The three models disagree on the level, but they agree on the **shape**. In every one, and in the real counts, the growth exponent (how fast the count rises per power of ten) keeps falling. For the real counts it goes from 0.78 to 0.27 over 18 powers of ten, and the models end at 0.26 to 0.33.

![The growth exponent of the number of abc hits for each power of ten. Black: real counts. Dotted blue: model 3. Green: the law exp(κ√(ln X / ln ln X)), fitted only on the white part. Red: the best power law, which is flat and misses.](/n-prime/abc/a03_growth.png)

A hold-out test was fixed in advance: fit on 10⁴ to 10¹² and compare with the counts for 10¹³ to 10¹⁸. Those counts were published years ago, so this is a retrodiction on known data, not a forecast. The law

```math
N(X)\approx e^{-13.49}\,\exp\!\Big(8.99\sqrt{\ln X/\ln\ln X}\Big)
```

reproduces all six hold-out counts within **0.5%**, while the best power law is off by a factor of 6.6. **Pass.** The same shape appears in the refined abc conjecture of Robert, Stewart and Tenenbaum. **Prediction, open to check:** about 26.5 million hits with c below 10¹⁹ and 47.5 million below 10²⁰. ABC@Home has found at least 23.8 million below 2⁶³, where the law gives 26.0 million: either that search is incomplete (it does not claim completeness) or the law runs about 9% high there.

**Why this cannot be checked yet (10 December 2026).** No complete count of abc hits above 10¹⁸ has been published. ABC@Home's search to 2⁶³ does not claim to be complete, and a complete search to 10¹⁹ would need roughly 10 times the work of the whole 10¹⁸ effort, which took a volunteer computing network years. Sampling does not help either: hits are about one in 10¹² numbers near 10¹⁸, so a random sample finds none. The prediction (26.5 million below 10¹⁹, 47.5 million below 10²⁰) stays registered for whoever completes the count.

## Route 3: cubes and squares

When a cube and a square are very close, as in 5234³ and 378661² (they differ by 17), the three numbers 17 + 5234³ = 378661² form an abc triple. We proved a short lower bound for its quality. Then we searched every x up to 10⁹ for |x³ − y²| ≤ √x and found 13 cases, 8 of them with no common factor, including the records 5234 and 28,187,351. Every one meets the bound. Their qualities fall towards 1 as x grows (1.06, then 1.03, then 1.005). So the closest calls between cubes and squares, the kind that would break Hall's conjecture, give only weak abc triples. This is the same fact the Pillai study measured from the other side, where the gaps between perfect powers grow like size^0.159 against the predicted 1/6.

![Left: the quality of each close cube–square pair (orange) sits on or above the proven bound (black). Right: the best quality found in each power of ten. There is no upward trend.](/n-prime/abc/a06_hall.png)

## Summary

| Test (fixed in advance) | Result |
|---|---|
| Every hit up to 10⁹ matches ABC@Home | **Pass**: 22,316, exact at every decade |
| Model 1, primes independent | **Fail**: 15× too many |
| Model 2, sizes | **Fail**: drifts ×12.7 |
| Model 3, sizes + exclusivity | **Fail**: drifts ×4.5 |
| Growth law, hidden decades 10¹³–10¹⁸ | **Pass**: within 0.5% |
| Quality tail against model 2 | **Pass**: within a factor 2 |
| Cube–square triples meet the proven bound | **Pass**: all 8 |
| Refined conjecture (Robert–Stewart–Tenenbaum) | No triple within a factor 2 of the bound (largest ratio 0.46) |

**What this does not show:** it does not prove abc, and it says nothing about whether Mochizuki's proof is right. **What it does show:** three independent routes agree that abc hits grow more slowly than any power, that high quality does not pile up, and that simple probability gets the shape right but not the number.
