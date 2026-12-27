---
title: "Lehmer's totient problem: billions of prime factors, and why Carmichael numbers stop short"
summary: "Could a composite n have φ(n) dividing n − 1? Lehmer asked in 1932 and nobody knows. New rigorous bounds: if the 'Lehmer index' is 3 or more, n needs at least 14,547 prime factors (refereed record 1,991, Hagis 1988; an unrefereed 2026 preprint claims 16,001, which this does not reach); if 3 divides n, at least 4.76 billion (refereed record 40 million; the same preprint claims more than 100 million). Each bound is checked a second, independent way. All 8,241 Carmichael numbers up to 10¹² checked; the closest miss is 1729. Paper v1.3."
status: In progress
order: 7.76
theme: conjectures
date: 2026-12-07T18:56:00-05:00
updated: 2026-12-27T14:30:00-05:00
links:
  - { label: "Paper v1.3 (PDF)", href: "/downloads/science/n-prime/Lehmer-Totient-Paper-v1.3.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Lehmer-Totient-Paper-v1.3-source.tar.gz" }
  - { label: "Code: nprime.lehmer (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/nprime/lehmer" }
  - { label: "All numbers (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/lehmer.json" }
  - { label: "Pre-registered checks", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/LEHMER_PREREG.md" }
versions:
  - version: "1.3"
    time: 2026-12-27T14:30:00-05:00
    pdf: /downloads/science/n-prime/Lehmer-Totient-Paper-v1.3.pdf
    changes:
      - "Compares the index-3 bound with Bhattacharjee's unrefereed 2026 preprint (Zenodo, v1.5.0 of 24 October 2026), which claims 16,001 prime factors for index 3 or more and more than 10⁸ when 3 divides n. Version 1.2 described that preprint only as a sixteen-factor bound. The index-3 result improves on the refereed literature only; the bounds for 3 ∣ n and for index 4 or more exceed every value found."
      - "States the branch-and-bound value 14,547 (small primes to 557), rerun on 27 December 2026."
      - "PDF SHA-256 fa3b1f4a2a8ead901824269118a1e9870a39166e9769e1b9b58f2eb486d8bcd6"
  - version: "1.0"
    time: 2026-12-07T18:56:00-05:00
    pdf: /downloads/science/n-prime/Lehmer-Totient-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0: Lehmer's totient problem (Nihal Vellaramkallingal Sulaiman), 8 pages."
      - "PDF SHA-256 606420c356b3bcbc82656b42e22ba401744672109bf7c36241046d502aa82dc4"
      - "Source bundle SHA-256 35bf53e58a5dc14b7cc7813444c40e4ed63993812451d47ed7a350e7f7084e34"
parts:
  - { name: "Literature check (1932 to the unrefereed 2026 claims)", done: true }
  - { name: "Structure lemmas: cyclic, index mod 3, two-adic, closing identity", done: true }
  - { name: "Cyclic-set bound: index ≥ 3, index ≥ 4, case 3 | n, with exact cross-check", done: true }
  - { name: "All Carmichael numbers to 10¹² by an independent sieve", done: true }
  - { name: "Near-miss statistics and two heuristic models, pre-registered", done: true }
  - { name: "Paper draft v1.0", done: true }
  - { name: "Branch-and-bound to push the index ≥ 3 bound toward 100,470", done: true, note: "Pushed from 5,370 to 14,547 (small primes to 557). The bound grows roughly in proportion to the cutoff, so 100,470 needs small primes into the thousands, beyond this method" }
  - { name: "Index-2 exhaustive search with the two-adic filter", done: true, note: "None with 13 or fewer prime factors, matching Cohen and Hagis by a separate route" }
---
**N Prime, phase 7.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. For a prime p, Euler's totient is φ(p) = p − 1, so φ(p) always divides p − 1. In 1932 D. H. Lehmer asked whether a **composite** number can do the same. Nobody has found one, and nobody has proved there are none. This study does not settle the question. It proves that any counterexample outside one narrow case must be astronomically large, reaches each conclusion by two independent routes, and measures how close real candidates come.

## What is new (short version)

1. **Index 3 or more needs at least 14,547 prime factors.** The *Lehmer index* is k = (n − 1)/φ(n), a whole number for a counterexample. If k ≥ 3, then n has at least **14,547** different prime factors and is bigger than 10<sup>68,607</sup> (5,370 by the first method, 14,547 by a branch-and-bound search over small primes up to 557). The best refereed bound for index 3 is 1,991 prime factors (Hagis, 1988); the same code returns exactly that number when the small primes are limited to 5–53. An unrefereed preprint by D. Bhattacharjee (Zenodo, October 2026) claims 16,001, which is more than this bound; it has not been checked here. *(Proven; computer-assisted, checked a second way in exact arithmetic.)*
2. **If 3 divides n, it needs at least 4,763,097,946 prime factors** and is bigger than 10<sup>50,433,243,899</sup>. The best refereed bound was 40,000,000 (Burcsi, Czirbusz and Farkas, 2011); the same 2026 preprint claims more than 100,000,000, still far below this bound. *(Proven; computer-assisted.)*
3. **So a "small" counterexample has a rigid shape.** Any counterexample with fewer than 14,547 prime factors must satisfy **n = 2φ(n) + 1** exactly, must not be divisible by 3, and its power of 2 in n − 1 is fixed by its primes. *(Proven.)*
4. **No Carmichael number up to 10¹² comes close.** An independent sieve finds all 8,241 Carmichael numbers up to 10<sup>12</sup>, the same count as Pinch's published tables. None is a counterexample (as expected: one would have to exceed 10<sup>30</sup>). The closest miss is **1729**, the Hardy–Ramanujan taxicab number. *(Exact computation.)*
5. **What stops them is size, not divisibility.** A divisibility-only model predicts 2.5 counterexamples below 10<sup>12</sup>; there are none. Adding the size condition n/φ(n) > 2 makes the model fit all 13 test events. *(Heuristic, pre-registered and tested.)*

## Start here: words used on this page

- **φ(n), Euler's totient:** how many numbers from 1 to n share no factor with n. For a prime p, φ(p) = p − 1. For n = p·q·…, φ(n) = (p − 1)(q − 1)….
- **Lehmer number:** a composite n with φ(n) dividing n − 1. None is known.
- **Lehmer index k:** (n − 1)/φ(n). It must be a whole number, at least 2.
- **Euler index:** n/φ(n) = (p/(p − 1))·(q/(q − 1))·…. For a Lehmer number it is just above k.
- **Carmichael number:** a composite n with p − 1 dividing n − 1 for every prime p dividing it (561 = 3·11·17 is the smallest). Every Lehmer number is one; most Carmichael numbers fail Lehmer's test.
- **Cyclic:** no prime factor of n is 1 more than a multiple of another prime factor. Every Lehmer number is cyclic.
- **ω(n):** the number of different prime factors of n.
- **Proven / exact / heuristic:** proven = a proof is given; exact = computed with no error over the stated range; heuristic = a probability argument, not a proof.

**The colour key** (all figures). **Blue** is the data or the main result. **Orange** is a comparison or earlier result. **Green** is a second model. **Red** marks the target a Lehmer number must reach. **Grey** is a naive baseline.

## 1. Why a Lehmer number must have many prime factors

Write a Lehmer number as n = p₁·p₂·…·pᵣ. Then n/φ(n) = k + 1/φ(n), so the product of p/(p − 1) over its primes must be **above k, which is at least 2**. Each factor p/(p − 1) is close to 1 for large p (5/4, 7/6, 11/10, …), so many primes are needed.

The second ingredient is **cyclicity**. If 5 divides n, then no prime of the form 5m + 1 (11, 31, 41, 61, …) can divide n: it would put a factor 5 into φ(n), and so into n − 1, which cannot share a factor with n. Including 5 therefore throws away a quarter of all later primes. Including 7 throws away a sixth, and so on. Small primes give a big boost to n/φ(n) but they close off many later options.

**The method (proven).** Take every possible cyclic choice T of the small primes below a cutoff. For each choice, fill up with the smallest primes still allowed, and count how many are needed before the product passes the target. The smallest count over all choices is a lower bound for ω(n), because the real primes of n can only do worse than the smallest allowed ones. With the cutoff at 101 there are 783,360 cyclic choices to check.

![How fast n/φ(n) can grow with the number of prime factors, for four choices of small primes. Grey, the naive case with no exclusions, passes 3 after about 35 primes. Blue, the best cyclic choice, needs thousands. Orange, using no prime below 53, starts lowest. Red dashed lines at 2 and 3](/n-prime/lehmer/l2_products.png)

**What you see.** The largest value n/φ(n) can have for a given number of prime factors, for four choices of small primes. **How to read it.** A Lehmer number with index k must get above the red line at k. **What to notice.** Without cyclicity (grey) about 35 primes would be enough to pass 3. With it, even the best choice (blue) needs thousands. **Why it matters.** This gap is the whole new bound: cyclicity, not the count of primes, is what keeps n/φ(n) low.

**Two checks.** (a) The main code adds logarithms with every rounding pushed in the safe direction. A second program written separately uses exact fractions and no floating point; at cutoff 53 both give **1,991** for index 3 and **11** for index 2. (b) The same kind of code, run as a "greedy" sequence from 3, reproduces Pinch's published 153,903-term sequence ending at 10,853,963 exactly.

**Results.**

| Case | Previous bound | This study |
|---|---|---|
| 3 ∤ n, index 2 | 15 (Renze; Pinch) | 11 (this method alone; not new) |
| 3 ∤ n, index ≥ 3 | 1,991 for index 3 (Hagis 1988); claimed 16,001 (unrefereed, 2026) | **14,547**, n > 10<sup>68,607</sup> (branch-and-bound, small primes to 557; 5,370 with the cutoff at 101) |
| 3 ∤ n, index ≥ 4 | 1,000 for index 4 (Pinch 2006) | **951,980**, n > 10<sup>6,378,106</sup> |
| 3 ∣ n | 40,000,000 (Burcsi et al. 2011); claimed > 10⁸ (unrefereed, 2026) | **4,763,097,946**, n > 10<sup>50,433,243,899</sup> |

### Branch and bound: small primes up to 557

Listing every cyclic choice stops working past a cutoff of about 101: the number of choices grows like 2 to the number of small primes. A depth-first search avoids listing them. It decides prime by prime, in increasing order, whether p is in T, and at each step computes a lower bound for every completion below that step: the primes already chosen, plus the fewest primes, taken from the smallest still allowed, that can lift n/φ(n) past 3. A branch whose bound is already above the best complete choice is cut. The bound only rounds in the safe direction, so the minimum it returns is rigorous.

| Small primes up to | Search nodes | Bound on ω(n) for index ≥ 3 |
|---|---|---|
| 53 | 153 | 1,991 (Hagis 1988, reproduced) |
| 101 | 1,107 | 5,370 (the listing above, reproduced) |
| 313 | 8,448 | 10,294 |
| **557** | 95,189 | **14,547**, so n > 10<sup>68,607</sup> |

The run to 557 takes 19 seconds; at about 860 (150 small primes) it did not finish in an hour, because the best choices then contain about 40 primes and the cuts weaken. The bound keeps rising with the cutoff but slowly (roughly in proportion to it), so the published target of 100,470 would need small primes into the thousands, out of reach for this method. *(Proven; computer-assisted.)*

### Index 2: exhaustive search

For index exactly 2 the cyclic bound is only 11, because the product only has to pass 2. Here a direct search over all cyclic sets of odd primes p₁ < p₂ < … < pᵣ with ∏ p/(p − 1) just above 2 works instead. Each next prime is bounded above by the room left to reach 2, and the last two primes are fixed by an exact divisor identity, (Aq − B)(Ap − B) = B² − A(B + 1), so no search over them is needed. Every candidate is checked exactly for φ(n) | n − 1.

| Prime factors r | Search nodes | Lehmer numbers of index 2 |
|---|---|---|
| up to 11 | ≤ 86 | none |
| 12 | 212 | none |
| 13 | 1,149 | none (54 s) |

This reproduces the published result that a Lehmer number has at least 14 prime factors (Cohen and Hagis, 1980), by a separate route. The known bound for index 2 is 15; each further step costs about 15 times more, so r = 14 takes hours and later steps are out of reach for this method. *(Exact computation.)*

## 2. The case 3 | n

If 3 divides a Lehmer number, every other prime factor must leave remainder 2 when divided by 3, and a short calculation shows the index k must leave remainder 1, so **k ≥ 4** (proven). Reaching n/φ(n) > 4 with primes of the form 3m + 2 only, while staying cyclic, takes an enormous number of primes.

![The proven lower bound for the number of prime factors when 3 divides n, against how far the prime scan went. A straight rising blue line on log axes; it crosses the orange 2011 bound of 40 million at a scan limit of about 2.8 billion, and reaches 4.76 billion at 398 billion](/n-prime/lehmer/l1_three_divides.png)

**What you see.** The proven bound (blue) as the scan of primes goes further. **What to notice.** The line crosses the 2011 value (orange) at a scan limit of about 2.8 × 10<sup>9</sup>, which is consistent with the 2011 computation having stopped there. It keeps rising: at 3.98 × 10<sup>11</sup> it is 4,763,097,946. **Why it matters.** Every point on the line is a theorem. The bound is limited only by computing time.

## 3. All Carmichael numbers up to 10¹², and their near misses

A sieve marks n when it is 1 more than a multiple of p − 1 for each of its primes p. It finds all **8,241** Carmichael numbers up to 10<sup>12</sup>, matching Pinch's counts at every power of ten (1, 7, 16, 43, 105, 255, 646, 1,547, 3,605, 8,241).

For each one we measured the **Lehmer defect** D = φ(n)/gcd(φ(n), n − 1); D = 1 would be a Lehmer number.

- **The closest miss is 1729 = 7·13·19**, with D = 3: its index is exactly 4/3. No larger Carmichael number up to 10<sup>12</sup> does as well.
- **n/φ(n) never reaches 2.** The largest is 1.9375 at 62,745 = 3·5·47·89, where the defect is 16, a pure power of 2. The ten largest all contain the prime 3, which means they would really need to pass 4. Among Carmichael numbers not divisible by 3 the largest is 1.7907.
- **The power of 2 is the usual failure.** For 96.8% of Carmichael numbers the defect has a factor 2: n − 1 does not have enough factors of 2.

![Euler index n/φ(n) of Carmichael numbers up to 10 to the 12 (blue dots) and the largest value in each decade (orange). All stay below the red line at 2](/n-prime/lehmer/l3_euler_index.png)

**What you see.** Every dot is a Carmichael number. **What to notice.** None reaches the red line at 2, which a Lehmer number must pass. **Why it matters.** Carmichael numbers already satisfy the "for each prime" part of Lehmer's condition; what they lack is enough small prime factors to make n/φ(n) large.

## 4. A probability model, tested before the big run

**Model M (divisibility only).** Treat n − 1, given that it is a multiple of lcm(p − 1), as random. This predicts **2.46** Lehmer numbers and 4.9 cases of D = 2 below 10<sup>12</sup>. There are **0** and **0**.

**Model M′ (divisibility + size).** The same, but n − 1 must also keep (n − 1)/φ(n) below n/φ(n). This predicts **0** Lehmer numbers and fits all thirteen tested events "D divides c" (c = 1 to 5040) within 2.5 standard deviations.

![Bar chart: for each c from 1 to 5040, observed count of Carmichael numbers with defect dividing c (blue), model M (grey) and model M prime (green). For small c grey is far too high and green matches; for large c all three agree](/n-prime/lehmer/l4_models.png)

**What to notice.** For small c the divisibility-only model is far too high; adding the size condition fixes it. For large c both agree with the data. These six expectations were written down and committed before the 10<sup>12</sup> run finished; all six held. **Why it matters.** In every range we can compute, what stops Carmichael numbers from being Lehmer numbers is size, not divisibility.

## What this does not show

Lehmer's problem is still open. The main remaining case is index exactly 2 with 3 not dividing n; for that case the best bound is still the known 15 prime factors (2026 claims of 16 factors and of no counterexample below 10<sup>34</sup> exist but are unrefereed). The models are heuristics. The 10<sup>12</sup> search is far below the known 10<sup>30</sup>; its value is the near-miss data.

## Credits and prior work

Lehmer (1932); Cohen and Hagis (1980); Hagis (1988); Pomerance (1977); Renze (2004); Pinch (2006 poster, and the Carmichael tables to 10<sup>21</sup>, Zenodo 2024); Burcsi, Czirbusz and Farkas (2011); Luca and Pomerance (2011); Burek and Żmija (2019). Full references in the paper.
