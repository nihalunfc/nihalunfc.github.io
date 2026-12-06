---
title: "Results"
summary: "Phase 1 results from the full run: primes verified to 10¹², eleven prime formulas scored on where they fail, and the first tests of hypotheses H1 to H6, using mathematics, physics, statistics and machine learning."
status: In progress
order: 6
date: 2026-12-06T01:28:00-05:00
updated: 2026-12-06T02:27:00-05:00
links:
  - { label: "Code and raw results (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/docs/results" }
  - { label: "All figures", href: "/n-prime/gallery/" }
parts:
  - { name: "Pilot results (below 10 million)", done: true }
  - { name: "Ground truth verified to 10¹²", done: true, added: 2026-12-06 }
  - { name: "Comparison table of formula families", done: true }
  - { name: "First tests of hypotheses H1 to H5", done: true }
  - { name: "Machine-learning benchmark (H6)", done: true }
  - { name: "Full-scale tests (10⁵ zeros, LOS second-order term, permutation tests)", done: false, added: 2026-12-06 }
  - { name: "Paper", done: false }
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
| **H4** Gaps tend to exponential, with last-digit bias | Kolmogorov–Smirnov distance of *g*/ln *p* to Exp(1) by decade; consecutive last digits below 10<sup>9</sup> | KS *D* falls from 0.147 (10<sup>6</sup>) to 0.115 (10<sup>10</sup>); a prime's last digit repeats in the next prime 17.9% of the time, against 25% if independent | Partly supported: the bias is confirmed; the second-order comparison with Lemke Oliver–Soundararajan is still to do |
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

- H3's χ² statistic sits far below its degrees of freedom: the primes fit the residue model *better* than chance would. That fits the known "hyperuniformity" of the primes, but a permutation test is needed before the claim is final.
- H4's KS distance is inflated because gaps are even integers while the exponential is continuous. A discrete Cramér–Granville model comes next.
- H5 used 12,000 zeros; the proposal fixes 10<sup>5</sup>.
- H6 tested three model families on one split. More architectures (transformers on digit strings) and more ranges come in phase 2.
- H7 (designing new formulas) is phase 5 and not tested yet.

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
