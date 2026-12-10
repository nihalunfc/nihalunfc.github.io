---
title: "Results"
summary: "Results from the full runs: primes verified to 10¹², eleven prime formulas scored on where they fail, tests of hypotheses H1 to H6, and a phase 2a pass over all 37.6 billion primes below 10¹² (twin primes, record gaps, Chebyshev races, Goldbach), and phase 2b past 10¹²: every prime to 10¹³, exact counts to 10¹⁶ and exact windows up to 10¹⁸."
status: In progress
order: 6
theme: primes
date: 2026-12-06T01:28:00-05:00
updated: 2026-12-10T03:48:00-05:00
links:
  - { label: "Code and raw results (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/docs/results" }
  - { label: "All figures", href: "/n-prime/gallery/" }
parts:
  - { name: "Pilot results (below 10 million)", done: true }
  - { name: "Ground truth verified to 10¹²", done: true, added: 2026-12-06 }
  - { name: "Comparison table of formula families", done: true }
  - { name: "First tests of hypotheses H1 to H5", done: true }
  - { name: "Machine-learning benchmark (H6)", done: true }
  - { name: "Phase 2a: twin primes, record gaps, races and Goldbach to 10¹²", done: true, added: 2026-12-06 }
  - { name: "Calibrated permutation test for H3; Cramér vs Granville gap models for H4", done: true, added: 2026-12-06 }
  - { name: "Phase 2b: every prime to 10¹³, exact π to 10¹⁶, windows to 10¹⁸", done: true, added: 2026-12-06 }
  - { name: "Full-scale tests (10⁵ zeros, LOS second-order term)", done: true, added: 2026-12-06, note: "Zeros: 1.7 million zeros in 13 windows up to height 10¹³ in the zero-entropy study. Last digits: second-order term fitted at ten heights to 10¹⁸ (table below)" }
  - { name: "Paper", done: true, note: "Done: the phase 1 results are part of the synthesis paper (/n-prime/paper/)" }
---
Every number on this page comes from one run of `nprime atlas`, the open tool in [github.com/nihalunfc/nprime](https://github.com/nihalunfc/nprime), on a 4-core cloud machine on 6 December 2026. The raw results are JSON files in the repository's [`docs/results`](https://github.com/nihalunfc/nprime/tree/main/docs/results) folder, and anyone can regenerate them with one command.

## 1. Ground truth: every prime to 10¹², verified

The study's own segmented sieve of Eratosthenes counted every prime up to one trillion and matched every published value of π(10<sup>k</sup>) (OEIS A006880):

| *x* | π(*x*) computed | Published | Match |
|---|---:|---:|---|
| 10<sup>9</sup> | 50,847,534 | 50,847,534 | ✓ |
| 10<sup>10</sup> | 455,052,511 | 455,052,511 | ✓ |
| 10<sup>11</sup> | 4,118,054,813 | 4,118,054,813 | ✓ |
| 10<sup>12</sup> | 37,607,912,018 | 37,607,912,018 | ✓ |

The sieve lists all 455 million primes below 10<sup>10</sup> in about 2.3 seconds and reaches 10<sup>12</sup> in about 5 minutes. A second, independent exact method (Lucy–Legendre dynamic counting, O(*x*<sup>3/4</sup>)) agrees at every power of ten up to 10<sup>11</sup>.

![Run time of the segmented sieve and the Lucy–Legendre counting method up to 10^10](/n-prime/atlas/fig01_ground_truth.png)

## 2. The fault table (hypothesis H1)

Each formula is scored on the same axes. **Purity** is the share of its outputs that are prime. **Coverage** is the share of all primes up to its largest output that it actually produces. **First failure** is the first input that gives a composite.

| Formula | Family | Purity | Coverage | First failure | How it fails |
|---|---|---:|---:|---:|---|
| Segmented sieve | Sieve (ground truth) | 1 | 1 | none | It doesn't. But it is an algorithm, not a formula |
| Euler *n*² + *n* + 41 | Prime-rich polynomial | 0.320 | 7.0 × 10<sup>−5</sup> | *n* = 40 (41²) | Emits composites |
| Shifted Euler *n*² − 79*n* + 1601 | Prime-rich polynomial | 0.320 | 7.0 × 10<sup>−5</sup> | *n* = 80 | Emits composites; its first 80 primes are only 40 distinct ones |
| Legendre 2*n*² + 29 | Prime-rich polynomial | 0.275 | 3.1 × 10<sup>−5</sup> | *n* = 29 | Emits composites |
| Fung–Ruby \|47*n*² − 1701*n* + 10181\| | Prime-rich polynomial | 0.306 | 1.7 × 10<sup>−6</sup> | *n* = 43 | Emits composites |
| Jones–Sato–Wada–Wiens (26 variables) | Prime-only polynomial | 0 of 200,000 | 0 | every input tried | Too costly: positive values are exactly the primes, but none appeared in 200,000 random inputs |
| Mills' constant ⌊*A*<sup>3<sup>*n*</sup></sup>⌋ | Prime-representing constant | 1 | 10<sup>−251</sup> by *n* = 7 | none | Misses almost every prime, and *A* can only be written down after the primes are known (circular) |
| Willans' formula | Exact formula via Wilson's theorem | 1 | 1 | none | Too costly: 2<sup>*n*</sup> factorial tests for the *n*-th prime (0.35 s for *p*<sub>14</sub> = 43, against microseconds for a sieve) |
| Rowland's recurrence | Recurrence generator | 9 × 10<sup>−6</sup> | 6.8 × 10<sup>−5</sup> | step 1 | Misses: 36 distinct primes in 10 million steps, mostly 1s and repeats |
| Mersenne 2<sup>*p*</sup> − 1 | Special form | 0.040 | — | *p* = 11 | Emits composites: 17 primes among the first 430 prime exponents |
| Fermat 2<sup>2<sup>*n*</sup></sup> + 1 | Special form | 5 of 14 | — | *n* = 5 | Emits composites: only *F*<sub>0</sub> to *F*<sub>4</sub> are prime |

**Verdict on H1: supported so far.** Every closed-form family fails in at least one of the four ways (impurity, incompleteness, circularity or cost, approximation). Only the sieve is both pure and complete.

![The fault map: purity and coverage of every formula on log scales](/n-prime/atlas/fig04_fault_map.png)

![Running purity of four prime-rich polynomials](/n-prime/atlas/fig03_polynomial_purity.png)

![Mills digits needed, Willans run time and Rowland first appearances](/n-prime/atlas/fig05_constants_indicators_recurrences.png)

## 3. Counting the primes without listing them

At *x* = 10<sup>12</sup> (π = 37,607,912,018):

| Estimate | Error | Relative error |
|---|---:|---:|
| *x* / ln *x* | −1,416,705,193 | −3.8% |
| Legendre's *x* / (ln *x* − 1.08366) | +60,615,397 | +0.16% |
| li(*x*) | +38,263 | +0.0001% |
| Riemann's *R*(*x*) | −1,476 | −0.000004% |

*x*/ln *x* and Legendre's formula drift away as *x* grows. li(*x*) and *R*(*x*) stay within the √*x*/ln *x* band that the Riemann hypothesis predicts. **Riemann's explicit formula**, run with the first 12,000 zeros of ζ(*s*), rebuilds the prime staircase: its mean error for 2.5 ≤ *x* ≤ 100 falls from 0.34 (no zeros) to 0.073 (100 zeros) to 0.020 (1,000 zeros), but it never reaches zero for a finite number of zeros.

![Relative error of four counting estimates up to 10^12](/n-prime/atlas/fig02_counting_errors.png)

## 4. Hypothesis tests H2 to H6

| Hypothesis | Test | Result | Verdict |
|---|---|---|---|
| **H2** Ulam diagonals follow Bateman–Horn | Observed primes on 1,005 quadratic diagonals 4*n*² + *bn* + *c* (values to 10<sup>10</sup>) against the Bateman–Horn prediction | Pearson *r* = 0.99989 (threshold 0.95); median error 0.8% | Supported |
| **H3** Polar-plot rays are residue classes | χ² of prime angles (*p* mod 2π, 7,100 bins) against a model of integers coprime to all primes ≤ 71 | Residue model *p* = 1.00; model without residues *p* = 10<sup>−273</sup>; 0 primes in the 844 empty rays | Supported |
| **H4** Gaps tend to exponential, with last-digit bias | Kolmogorov–Smirnov distance of *g*/ln *p* to Exp(1) by decade; consecutive last digits below 10<sup>9</sup> | KS *D* falls from 0.147 (10<sup>6</sup>) to 0.115 (10<sup>10</sup>); a prime's last digit repeats in the next prime 17.9% of the time, against 25% if independent | Partly supported: the bias is confirmed, and the second-order comparison with Lemke Oliver–Soundararajan is in the "Last-digit bias" row of section 7 below |
| **H5** Zeta zeros behave like random-matrix eigenvalues | Normalised spacings of the first 12,000 zeros against GUE, GOE and Poisson | Best fit GUE: ΔlogL(GUE − GOE) = 900, ΔlogL(GUE − Poisson) = 6,398; pair correlation follows Montgomery's 1 − (sin π*x* / π*x*)² | Supported |
| **H6** Machine learning cannot learn primality beyond divisibility | Train on *n* in [10<sup>6</sup>, 3 × 10<sup>6</sup>), test on [10<sup>9</sup>, 10<sup>9</sup> + 2 × 10<sup>6</sup>), all *n* coprime to 210 | Binary digits: logistic 0.499, gradient boosting 0.500, neural net 0.500 ROC AUC. Residues mod 11 to 37: 0.721 | Supported |

**Physics: primes diffract.** Treated as a 1-D "crystal", the prime indicator on [10<sup>8</sup>, 10<sup>8</sup> + 2<sup>22</sup>) scatters into sharp Bragg-like peaks at the rationals *k* = 1/2, 1/3, 1/6, 1/5, 3/10 and 2/5, with heights falling as the denominator grows. This is the "effective limit-periodic" order found by Torquato, Zhang and de Courcy-Ireland (2018), reproduced here from the raw primes.

![Ulam diagonals: Bateman–Horn prediction against observed counts](/n-prime/atlas/fig06_H2_ulam_diagonals.png)

![Prime angles in the polar plot against the residue model](/n-prime/atlas/fig07_H3_polar_arms.png)

![Prime gaps against the exponential, and the last-digit transition matrix](/n-prime/atlas/fig08_H4_gaps_last_digits.png)

![Zeta zero spacings against GUE, GOE and Poisson, and the pair correlation](/n-prime/atlas/fig09_H5_zeta_spacings.png)

![Structure factor of the primes with Bragg peaks at small rationals](/n-prime/atlas/fig10_structure_factor.png)

![ROC AUC of models predicting primality on a held-out range](/n-prime/atlas/fig11_H6_ml.png)

## 5. Limits of these results

- *Corrected at 2:52 AM.* An earlier version of this page said H3's low χ² might point to extra order ("hyperuniformity"). The calibrated permutation test in section 6 rules that out: the low χ² is what the residue model itself produces (*p* = 0.088). H3 stands, with no extra order.
- H4's KS distance against the exponential is inflated because gaps are even integers while the exponential is continuous. Section 6 compares them with discrete Cramér and Granville models instead.
- H5 used 12,000 zeros here; the full-scale test, with 1.7 million zeros up to height 10<sup>13</sup>, is the [zero-spacing entropy study](/n-prime/zero-entropy/), and it supports GUE with a measured finite-height correction.
- H6 tested three model families on one split. More architectures (transformers on digit strings) and more ranges come in phase 2.
- H7 (designing new formulas) is phase 5 and not tested yet.

## 6. Phase 2a: every prime to 10¹², counted in one pass (2:52 AM)

One parallel pass of the study's sieve over all 37,607,912,018 primes below 10<sup>12</sup> took 9.4 minutes on 4 cores and recorded twin primes, every record gap, the race between residue classes and last digits. `nprime atlas2 --upto 1e12` reproduces everything below; raw numbers are in [`docs/results/P2_*.json`](https://github.com/nihalunfc/nprime/tree/main/docs/results).

| Question | Result | Check |
|---|---|---|
| **Twin primes** (*p*, *p* + 2) | 1,870,585,220 pairs below 10<sup>12</sup>. The Hardy–Littlewood prediction 2*C*<sub>2</sub>∫d*t*/ln²*t* is off by −25,353, only −0.0014% | Matches OEIS A007508 at every power of ten from 10<sup>7</sup> to 10<sup>12</sup> |
| **Record (maximal) gaps** | All 50 record gaps below 10<sup>12</sup>; the largest is 540, after 738,832,927,927. Cramér's ratio *g* / ln²*p* peaks at 0.795 (gap 456 after 25,056,082,087), below the 1 his model predicts | Matches OEIS A005250 and A002386 exactly |
| **Chebyshev's bias** | Primes ≡ 3 (mod 4) lead primes ≡ 1 (mod 4) by 63,337 at 10<sup>12</sup>. The lead first flips at 26,861. *(Corrected 6 Dec, 5:55 PM: the 13,306 "flips" first reported counted every crossing between a tie and a 1 mod 4 lead. By the standard definition, where a tie keeps the old leader (OEIS A007350), the lead changes 5,948 times below 10<sup>12</sup>; see section 7.)* Primes ≡ 2 (mod 3) lead by 44,976 | First flip 26,861 matches Leech (1957) |
| **Goldbach's comet** | Every even number from 4 to 2 × 10<sup>6</sup> is a sum of two primes. The number of ways, divided by the Hardy–Littlewood prediction, averages 0.965 ± 0.011 | No counterexample; known to hold to 4 × 10<sup>18</sup> |
| **H4, revisited** | Gaps of the 964,787 primes in [10<sup>9</sup>, 1.02 × 10<sup>9</sup>) against random models. KS distance: Granville's model 0.0046, Cramér's 0.092, exponential 0.124. Share of gaps divisible by 6: primes 44.7%, Granville 44.8%, Cramér 14.7% | Granville's model (Cramér with small primes sieved out) fits; Cramér's does not |
| **H3, calibrated** | 500 random "prime-like" sets drawn from integers coprime to all primes ≤ 71, with probability ∝ 1/ln *n*. Primes' χ² = 1,987; random sets 2,046 ± 35 | Two-sided *p* = 0.088: the polar rays are fully explained by residues |

**What this shows.** At 10<sup>12</sup> the classical conjectures (Hardy–Littlewood for twins and Goldbach, Cramér's bound on gaps) agree with the data to a few parts per hundred thousand, and the one random model that respects divisibility by small primes reproduces the gaps. Every regularity tested so far is arithmetic: residues and small primes. This sets the bar for phase 5: a new formula has to beat these models, not just match them.

![Twin primes counted to 10¹² against Hardy–Littlewood](/n-prime/atlas/fig13_twin_primes.png)

![All 50 record gaps below 10¹² against Cramér's ln² p](/n-prime/atlas/fig14_maximal_gaps.png)

![Chebyshev's bias: residue races mod 4 and mod 3 to 10¹²](/n-prime/atlas/fig15_chebyshev_races.png)

![Goldbach's comet to 2 × 10⁶ with the Hardy–Littlewood prediction](/n-prime/atlas/fig16_goldbach_comet.png)

![Prime gaps against Cramér's and Granville's random models](/n-prime/atlas/fig17_H4_cramer_granville.png)

![H3 permutation test: the primes' χ² against 500 random residue-model sets](/n-prime/atlas/fig18_H3_permutation.png)

## 7. Phase 2b: past 10¹² (5:55 PM)

Three exact methods, each checked against published values, take the statistics past 10<sup>12</sup>:

1. **A full sieve pass to 10<sup>13</sup>.** All 346,065,536,839 primes below ten trillion, every one generated and counted. This took 2 h 14 min on 4 cores.
2. **Exact counting without a sieve, to 10<sup>16</sup>.** Lucy's recursion, from the Legendre–Meissel–Lehmer family, finds π(*x*) from about 2√*x* numbers and never lists a prime above √*x*. That makes it a second method, independent of the sieve. π(10<sup>16</sup>) took 20 minutes on one core.
3. **Exact windows up to 10<sup>18</sup>.** Every integer in [10<sup>k</sup>, 10<sup>k</sup> + 10<sup>10</sup>) is sieved for *k* = 9 to 18, using only the primes up to √(10<sup>k</sup> + 10<sup>10</sup>). Nothing is sampled: at 10<sup>18</sup> the window holds exactly 241,272,176 primes and took 105 seconds.

`nprime atlas3 --upto 1e13` reproduces everything below. The numbers are in [`docs/results/P2b_SUMMARY.md`](https://github.com/nihalunfc/nprime/blob/main/docs/results/P2b_SUMMARY.md).

| Question | Result | Check |
|---|---|---|
| **π(10<sup>13</sup>) … π(10<sup>16</sup>)** | 346,065,536,839 (sieve and Lucy agree); 3,204,941,750,802; 29,844,570,422,669; 279,238,341,033,925 | All equal OEIS A006880 |
| **Twin primes to 10<sup>13</sup>** | 15,834,664,872 pairs. Hardy–Littlewood is off by 0.0004% | Equal to OEIS A007508 |
| **Record gaps to 10<sup>13</sup>** | 55 record gaps; the largest is 674, after 7,177,162,611,713. Cramér's ratio *g* / ln²*p* stays below 0.8, and the biggest gap in each window falls from 0.60 at 10<sup>12</sup> to 0.43 at 10<sup>18</sup> | All 55 equal the published list (Nicely, Oliveira e Silva) |
| **Chebyshev's bias, mod 4** | 1 mod 4 leads in exactly 8 zones below 10<sup>13</sup>. The last runs from 9,103,362,505,801 to 9,543,313,015,309. A007350 has 194,367 terms below 10<sup>13</sup>: the first, 3, starts the race and the rest are leader changes. The race stands at exactly −1 at 418,933 primes | Both counts equal OEIS A007350 and A051025, which come from Bays–Hudson and later searches |
| **Local densities to 10<sup>18</sup>** | In every window, primes ÷ li and twins ÷ Hardy–Littlewood equal 1 to within 0.06% (twins at 10<sup>10</sup>: 0.11%), and the mean gap ÷ ln *x* = 1.0000 | Windows at 10<sup>13</sup>, 10<sup>14</sup> and 10<sup>15</sup> equal π(*H*+*W*) − π(*H*) from Lucy exactly |
| **Last-digit bias** | Consecutive primes end in the same digit 18.27% of the time at 10<sup>9</sup> and 21.14% at 10<sup>18</sup>, against 25% if digits were independent. The first-order Lemke Oliver–Soundararajan formula overshoots by 0.5 to 1.2 points; adding one second-order term (fitted *c*<sub>2</sub> = −0.92) fits all ten heights | Direction and rate as Lemke Oliver and Soundararajan (2016) predict |

**What this shows.** Past 10<sup>12</sup> nothing changes character. The classical predictions (li for primes, Hardy–Littlewood for twins, Cramér's ln²*p* bound for gaps) hold to a few parts in ten thousand all the way to 10<sup>18</sup>. The two biases that break naive randomness, Chebyshev's and the last-digit bias, are exactly where theory says they are. They are both still fading, and only like 1/ln *x*. Phase 5 has to beat this, at heights where a 4-core machine can still check the result exactly.

![π(10^k) to 10^22 against li and Riemann's R, and the cost of two exact methods](/n-prime/atlas/fig19_counts_past_1e12.png)

![Twin primes: Hardy–Littlewood's error to 10^18, and local densities in windows up to 10^18](/n-prime/atlas/fig20_twins_past_1e12.png)

![Record gaps to 2^64 against Cramér and Granville, and gap statistics by height](/n-prime/atlas/fig21_gaps_past_1e12.png)

![Chebyshev's bias to 10^13, with the 8 zones where 1 mod 4 leads](/n-prime/atlas/fig22_race_past_1e12.png)

![Gap distributions at every height from 10^9 to 10^18](/n-prime/atlas/fig23_gap_distribution_heights.png)

![The last-digit bias from 10^9 to 10^18 against Lemke Oliver–Soundararajan](/n-prime/atlas/fig24_last_digit_bias.png)

## Pilot results (6 December 2026, 1:18 AM)

From all primes below 10<sup>7</sup>, computed for the proposal before the tools existed:

| Quantity | Value |
|---|---|
| Primes below 10<sup>7</sup> | 664,579 |
| First composite from Euler's *n*² + *n* + 41 | *n* = 40 (1,681 = 41²) |
| Purity of Euler's polynomial for *n* < 3,000 | 48.3% |
| Error of *x*/ln *x* at 10<sup>7</sup> | −44,158 |
| Error of Li(*x*) at 10<sup>7</sup> | +338 |
| Error of Riemann's *R*(*x*) at 10<sup>7</sup> | about 88 |
| Largest prime gap below 10<sup>7</sup> | 154 |
