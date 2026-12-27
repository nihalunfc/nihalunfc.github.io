---
title: "Is anything in the primes not yet predicted? A pre-registered search to 3 × 10¹⁸"
summary: "We wrote down 316 tests in advance, counted 4.8 billion primes exactly in 16 windows up to 3 × 10¹⁸, and compared every statistic with the best Hardy–Littlewood predictions, with multiple-comparison control and held-out replication. Prime pairs, triples and quadruples match to 1 part in 10,000. The consecutive-prime statistics deviate from the usual first-order model by hundreds of standard errors, but the deviations vanish when the same conjecture is carried to fourth order, with no fitted parameter. Result: negative, and documented. Paper v1.0 (draft)."
status: In progress
order: 6.83
theme: primes
date: 2026-12-07T16:35:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v2.2 (PDF, draft)", href: "/downloads/science/n-prime/Prime-Gaps-Paper-v2.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Prime-Gaps-Paper-v2.2-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ANOMALY_PREREG.md" }
  - { label: "Code and write-up: nprime anomaly", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ANOMALY.md" }
  - { label: "Every test and residual (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/A1_anomaly_search.json" }
versions:
  - version: "2.2"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Prime-Gaps-Paper-v2.2.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 baa5a7c0640ec883cb517533571a290a7c26bbe81d9014e664b7f9df03ffa381"
  - version: "1.2"
    time: 2026-12-07T18:30:00-05:00
    pdf: /downloads/science/n-prime/Prime-Anomaly-Search-Paper-v1.2.pdf
    changes:
      - "The data reach about four orders of magnitude beyond the largest published comparison of gap formulas with counts (Wolf, to 2⁴⁸). Part of the verification pass of 7 December 2026 (see /n-prime/verification-b/)."
      - "PDF SHA-256 161f1b2b6693c0cb19758c3060e51ba261919990be34e20d4df5c958c6f600c4"
      - "Source bundle SHA-256 a8b7d9337336eb09ebfa9cc151ac06d4733587d49f09c06f717dcfb2da03a670"
  - version: "1.1"
    time: 2026-12-07T17:30:00-05:00
    pdf: /downloads/science/n-prime/Prime-Anomaly-Search-Paper-v1.1.pdf
    changes:
      - "Gap pairs carried to fourth order: no replicated deviation remains in any of the three consecutive-prime families except a uniform offset below 0.13% in small-gap counts."
      - "New section: the largest gap in each window against Cramér and the Hardy–Littlewood gap law."
      - "PDF SHA-256 9ad32c87aaafb0d46fbcba40f913165d607b1ec83da4d7f84097f6638266f617"
      - "Source bundle SHA-256 2d05662dfaa36be8b034081a26923bd1b9962206eceb79ffc027fa3b8b8a7f7e"
  - version: "1.0"
    time: 2026-12-07T16:35:00-05:00
    pdf: /downloads/science/n-prime/Prime-Anomaly-Search-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: A pre-registered search for deviations from the Hardy–Littlewood conjectures in 4.8 billion primes up to 3·10^18. 7 pages, 4 figures."
      - "PDF SHA-256 55e25534c9ab31d8a39ff78ab71388a968bdfc531126f8c313b589789f2349ba"
      - "Source bundle SHA-256 d9c10161fa6395241e15b36ddb4c37528eef2e497a3bb656e9bb0430e5442f37"
parts:
  - { name: "Pre-registration committed before any data", done: true }
  - { name: "16 exact windows, 10¹¹ to 3 × 10¹⁸ (4.8 billion primes)", done: true }
  - { name: "316 tests with Benjamini–Hochberg control and held-out replication", done: true }
  - { name: "Literature check", done: true }
  - { name: "Higher-order Hardy–Littlewood model (post hoc)", done: true }
  - { name: "Gap pairs to fourth order", done: true }
  - { name: "Largest gaps against Cramér and Hardy–Littlewood", done: true }
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study A1 of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026.

## The question

Prime numbers are easy to search for patterns, and that is the trouble: with billions of primes and countless ways to slice them, something always looks odd. So this study fixed the rules first. Before counting a single prime, we published the list of tests, the data windows, how noise would be measured and what would count as a discovery ([pre-registration](https://github.com/nihalunfc/nprime/blob/main/docs/research/ANOMALY_PREREG.md), time-stamped by its commit). The question was simple: **does any statistic in this list disagree with the best existing prediction by more than chance, and does the disagreement repeat in data we kept aside?**

The prediction being tested is the **Hardy–Littlewood conjecture** (1923). It says how often patterns such as twin primes (p, p + 2) or prime triples occur, through a correction factor called the *singular series*. Almost everything we believe about the fine structure of primes comes from it.

## The data

Sixteen windows of 10 billion consecutive integers each, sieved exactly (every number checked, nothing sampled):

- **Discovery:** starting at 10¹¹, 10¹², …, 10¹⁸.
- **Held out:** starting at 3 × 10¹¹, …, 3 × 10¹⁸, opened only after the list of discoveries was frozen.

That is **4,834,016,652 primes**. Each window was cut into 100 blocks, and the spread from block to block measures the noise. A window at 10¹⁸ takes about 35 seconds on four cores, so nothing is stored: the code regenerates it.

## The 316 tests

| Family | What is counted | Tests |
|---|---|---|
| Prime pairs | n and n + h both prime, h = 2, 4, …, 100 | 50 |
| Triples and quadruples | six patterns such as (0, 2, 6) and (0, 2, 6, 8) | 6 |
| Consecutive gaps | the gap to the next prime is g, g = 2 … 80 | 40 |
| Last-digit transitions | residue of a prime and of the next prime, mod 3, 4, 5, 7, 8, 10, 12 | 108 |
| Gap pairs | two consecutive gaps (g₁, g₂), each up to 24 | 112 |

A test counts as a **discovery** only if it survives the Benjamini–Hochberg correction (false-discovery rate 1%) across all 316, and as **replicated** only if the held-out windows show the same sign at 1% significance.

## Result 1: Hardy–Littlewood holds for every pattern

![Tier 1 z-scores](/n-prime/anomaly/a1_tier1.png)

None of the 56 pair, triple and quadruple tests is a discovery. The 896 window z-scores follow the bell curve expected from pure noise. In the window at 10¹⁸ there are **7,687,050** twin-prime pairs; the prediction is **7,686,064**. Across all pair tests the typical difference is about **1 part in 10,000**.

## Result 2: the usual model for consecutive primes fails

Statistics of *consecutive* primes (gaps, last-digit transitions) need one more step: the chance that no prime falls inside a gap. The standard first-order model, used in our [gap-entropy study](/n-prime/gap-entropy/), takes that chance to be exp(−A(g)/ln x). Against it, **236 of 260** consecutive-prime tests deviate and replicate, many by hundreds of standard errors. At 10¹¹ the data have 10.5% more gaps of size 2 and 26% fewer gaps of size 80 than this model; at 10¹⁸ the misfit is still ±7%. The last-digit biases first noticed by Lemke Oliver and Soundararajan (2016) are also stronger than the model says, by about 1% of each cell at 10¹⁸.

## Result 3: the deviations disappear at higher order

This part was not pre-registered, so it is labelled post hoc. The chance of an empty gap can be written exactly as a series, one term per order (the *factorial cumulants* of the number of primes inside the gap). Each term is a finite sum of Hardy–Littlewood singular series, so the series has **no free parameter**. The first-order model keeps only the first term. The second term turns out to be as large as the effect being measured, which is why the first-order model fails.

![Gap residuals by order](/n-prime/anomaly/a1_gaps.png)

![Misfit by order and height](/n-prime/anomaly/a1_orders.png)

| Gap-shape misfit (χ² per cell) | order 1 | order 2 | order 3 | order 4 |
|---|---|---|---|---|
| window at 10¹¹ | 77,518 | 2,132 | 84 | 5.1 |
| window at 10¹⁸ | 11,247 | 123 | 4.7 | 2.5 |

Running the full decision rule again with the higher-order model:

![Families before and after](/n-prime/anomaly/a1_families.png)

| Family | Replicated deviations, first order | After higher order | Typical z, first → higher |
|---|---|---|---|
| Consecutive gaps (order 4) | 40 of 40 | 16 (all under 0.13%) | 196 → 1.8 |
| Last-digit transitions (order 4) | 107 of 108 | 0 | 50 → 1.0 |
| Gap pairs (order 4) | 89 of 112 | 0 | 5.6 → 1.0 |

A typical z of 1.0 is pure noise: the last-digit biases and the pairs of consecutive gaps are fully accounted for by Hardy–Littlewood at fourth order, all the way to 3 × 10¹⁸.

## Result 4: the largest gaps

The biggest gap in each window is a classic test: Cramér's random model predicts larger maximal gaps than are seen at reachable heights. We compared each window's largest gap with the typical maximum of that many gaps under three laws (post hoc). Cramér's model and the first-order model are about **80 too high** on average, and the observed maxima are very unlikely under both. The second-order Hardy–Littlewood law is only **14 too high**. At 10¹⁸ the largest gap is 746; Cramér's typical maximum is 816, the second-order law's is 748. So the shortfall of maximal gaps against Cramér is, in these windows, the same singular-series effect seen everywhere else.

## What this means

**The answer is no.** In this family of 316 statistics, at heights up to 3 × 10¹⁸, nothing in the primes departs from the Hardy–Littlewood conjecture once its consequences are worked out far enough. Every apparent anomaly was an approximation in the *model*, not a feature of the primes.

That is a useful negative result for anyone hunting for patterns: a deviation from a first-order prediction, even at hundreds of standard errors, is expected and says nothing new. It has to survive the higher-order terms first.

**Credit and prior work.** Turning Hardy–Littlewood into predictions for consecutive primes by inclusion–exclusion is classical: Brent (1974), Odlyzko, Rubinstein and Wolf (1999), Goldston and Ledoan (2012), and Lemke Oliver and Soundararajan (2016), who explained the last-digit bias this way. Wolf (2018) compared simple gap formulas with data to 2⁴⁸, and Freiberg (2026) gave the second-order law for primes in short intervals. What this study adds is the pre-registered design with held-out replication, exact data to 3 × 10¹⁸, and the measurement that four orders of the series fit the whole gap shape and the last-digit biases at the noise level.

**Not tested here:** long-range correlations, Chebyshev races and the zeros of the zeta function (zeta zeros are a separate study).

## Reproduce it

```
pip install -e .            # in github.com/nihalunfc/nprime
nprime anomaly --out A1/    # 16 windows + both analyses, about 20 min on 4 cores
nprime anomaly-paper --data A1/
```
