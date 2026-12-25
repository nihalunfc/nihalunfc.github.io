---
title: "How many instants do the Riemann zeros tell apart?"
summary: "The flagship paper counts time as the number of instants a clock can tell apart. Used as a clock, the primes tell apart e^(γ−1) ≈ 0.655 instants per tick. The zeros of the Riemann zeta function, which repel each other like the energy levels of a random matrix, tell apart 0.9126 per tick in the limit: 39% more. In the simplest random-matrix model the value is (2/√π)·e^((γ−1)/2), the square root of the primes' constant, a mirror of the quantum clock that squares it. At finite height the count rises by Λ/log²(T/2π), with Λ the Bogomolny constant built from γ and a sum over primes. Tested, after a stored prediction, on 3 million zeros from the 1st to the 10²²nd."
status: Live
order: 0.635
theme: time
date: 2026-12-08T16:40:00-05:00
updated: 2026-12-08T16:40:00-05:00
links:
  - { label: "Code: nprime.zeroclock (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/zeroclock.py" }
  - { label: "Predictions stored before the run (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ZEROCLOCK_PREREG.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/zero-clock/results.json" }
  - { label: "Flagship: how much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Study Z2: entropy of zero gaps", href: "/n-prime/zero-entropy/" }
parts:
  - { name: "Exact clock rate of Poisson, GOE, GUE, GSE and finite CUE(N)", done: true }
  - { name: "Pre-registered test on Odlyzko's tables and own zeros to 10¹³", done: true }
  - { name: "First-principles value of the c₃ correction", done: false, state: limit, note: "No published theory gives the 1/N³ term. Bogomolny and Keating's effective-matrix method fixes the 1/N² term; the next order needs the arithmetic corrections to the triple correlation, which this pass did not derive. The fitted c₃ = 0.103 still predicts all 7 test windows" }
---

## The question

The flagship paper [How much time is there?](/n-prime/quantity-of-time/) measures time by counting the instants a clock can tell apart: N_T = exp I(t; X_t), where t is a moment drawn at random from the clock's history and X_t is what the clock shows then. For a clock that ticks at the points of a sequence, X_t is the number of ticks so far, and

  ln N_T = ln T − (1/T) Σ g ln g,

summed over the gaps g between ticks. Per tick, r = N_T / n = exp(−E[S ln S]), with S the gap divided by the mean gap. A clock with equal gaps reaches the ceiling r = 1. The primes reach e^(γ−1) = 0.6552, because their gaps are as random as gaps can be (study Q1).

The zeros of the Riemann zeta function are a much more orderly sequence. Since Montgomery (1973) and Odlyzko (1987), their gaps are known to follow the gap law of large random Hermitian matrices (GUE): zeros repel each other. This study asks how much time that order buys.

## Answer

**The zeros tell apart 0.912589 instants per tick in the limit, 1.393 times as many as the primes.** The number is exact to about nine digits (Gaudin's gap law, computed as a Fredholm determinant with Bornemann's method).

![How many instants each clock tells apart per tick](/n-prime/zero-clock/zc1_ladder.png)

| clock | instants per tick r | gap entropy (nats) |
|---|---|---|
| ideal quantum clock, per level (study Q1b) | e^(2(γ−1)) = 0.4293 | |
| primes (Poisson gaps) | e^(γ−1) = 0.6552 | 1 |
| GOE (real symmetric matrices) | 0.8656 | 0.731 |
| **GUE (Riemann zeros)** | **0.9126** | 0.533 |
| GSE (quaternion matrices) | 0.9486 | 0.275 |
| equal gaps (ceiling) | 1 | |

Stronger repulsion buys more instants. It also spends its entropy well: at the same gap entropy, the best possible clock (the time–entropy frontier of the optimal-clock study) reaches only 0.03% more than GUE (0.08% for GOE, 0.005% for GSE). Random-matrix repulsion is a near-optimal way to turn order into time.

## A square root of the primes' constant

Wigner's surmise, the two-level approximation to the GUE gap law, p(s) ∝ s² e^(−4s²/π), gives the count in closed form:

  r = (2/√π) · e^((γ−1)/2) = 0.913374,

within 0.09% of the exact value. The γ is the same Euler constant as in the primes' e^(γ−1). It enters through ψ(2) = 1 − γ, the same digamma value that gives the primes their constant. So the three clocks sit on one ladder: the ideal quantum clock squares e^(γ−1), the primes have it once, and the zeros (in Wigner's approximation) have its square root, times 2/√π. For general repulsion β the surmise gives r_β = Γ(1+β/2)/Γ((1+β)/2) · e^(−ψ(1+β/2)/2); the clean square root appears only at β = 2, the case of the zeros. For the exact GUE value no closed form was found among simple combinations of γ, ln π and ln 2.

## Finite height: Λ/log² (T/2π)

Forrester and Shen (2025) showed that the leading finite-size correction to the spacing law of N×N circular random matrices is −(1/(6βN²))·(s² p(s))″. A consequence for the time count, worked out here: whatever p is, the correction moves E[S ln S] by exactly −1/(6βN²)·E[S] = −1/(6βN²), so

  ln r_N = ln r_∞ + 1/(6βN²) + O(N⁻⁴).

Our Fredholm computation for CUE gives the coefficient 0.08333342 (1/12 = 0.08333333). Bogomolny, Bohigas, Leboeuf and Monastra (2006) showed the zeros at height T match CUE of size N_eff = log(T/2π)/√(12Λ), with Λ = γ² + 2γ₁ + Σ_p log²p/(p−1)² = 1.57314. Together:

  **ln r(T) = ln r_GUE + Λ / log²(T/2π) + …**

The zeros' clock runs slightly faster than its limit at every finite height, and the excess is set by Euler's constant, a Stieltjes constant and a sum over the primes. The primes' own clock approaches its limit far more slowly, at a rate of order log log x / log x (Q1 prime-clock section); the zeros' clock converges like 1/log².

## The test

Predictions were stored on GitHub before the run ([pre-registration](https://github.com/nihalunfc/nprime/blob/main/docs/research/ZEROCLOCK_PREREG.md), 2026-12-08T20:50:08+00:00 UTC). Data: Odlyzko's tables (first 2,001,052 zeros; 10,000 zeros each after zero 10¹², 10²¹ and 10²²), and windows from zero 10⁷ to 10¹³ computed with the Riemann–Siegel solver of study Z2. Model A is the formula above. Model C adds one term c₃/N_eff³, fitted only on the windows up to zero 10⁹, and had to predict the 7 windows above.

![Clock rate by height](/n-prime/zero-clock/zc2_height.png)

| window | spacings | N_eff | measured r | model A | model C | z (C) | role |
|---|---|---|---|---|---|---|---|
| Odlyzko low, from zero 1,001 | 9,000 | 1.55 | 0.92464 ± 0.00062 | 0.94789 | 0.92195 | -4.4 | too low, not fitted |
| from zero 1e4 | 49,999 | 1.93 | 0.92181 ± 0.00034 | 0.93457 | 0.92120 | -1.8 | too low, not fitted |
| Odlyzko low, from zero 10,001 | 90,000 | 2.01 | 0.92129 ± 0.00026 | 0.93268 | 0.92091 | -1.5 | fit |
| from zero 1e5 | 99,999 | 2.24 | 0.92020 ± 0.00026 | 0.92854 | 0.92008 | -0.5 | fit |
| Odlyzko low, from zero 100,001 | 200,000 | 2.29 | 0.91999 ± 0.00019 | 0.92776 | 0.91989 | -0.5 | fit |
| Odlyzko low, from zero 300,001 | 700,000 | 2.54 | 0.91901 ± 0.00012 | 0.92488 | 0.91907 | +0.6 | fit |
| from zero 1e6 | 199,999 | 2.66 | 0.91859 ± 0.00021 | 0.92374 | 0.91870 | +0.5 | fit |
| Odlyzko low, from zero 1,000,001 | 1,001,051 | 2.72 | 0.91843 ± 0.00009 | 0.92323 | 0.91852 | +1.0 | fit |
| from zero 1e7 | 200,154 | 3.13 | 0.91734 ± 0.00022 | 0.92056 | 0.91748 | +0.6 | fit |
| from zero 1e8 | 200,030 | 3.62 | 0.91646 ± 0.00025 | 0.91851 | 0.91652 | +0.2 | fit |
| from zero 1e9 | 200,020 | 4.12 | 0.91581 ± 0.00028 | 0.91714 | 0.91579 | -0.1 | fit |
| from zero 1e10 | 200,019 | 4.62 | 0.91506 ± 0.00028 | 0.91619 | 0.91524 | +0.7 | test |
| from zero 1e11 | 100,017 | 5.13 | 0.91462 ± 0.00039 | 0.91551 | 0.91481 | +0.5 | test |
| Odlyzko 10¹² | 9,999 | 5.63 | 0.91399 ± 0.00119 | 0.91501 | 0.91448 | +0.4 | test |
| from zero 1e12 | 50,018 | 5.63 | 0.91439 ± 0.00058 | 0.91501 | 0.91448 | +0.2 | test |
| from zero 1e13 | 50,019 | 6.14 | 0.91404 ± 0.00055 | 0.91462 | 0.91421 | +0.3 | test |
| Odlyzko 10²¹ | 9,999 | 10.26 | 0.91266 ± 0.00133 | 0.91331 | 0.91323 | +0.4 | test |
| Odlyzko 10²² | 9,999 | 10.78 | 0.91451 ± 0.00123 | 0.91324 | 0.91317 | -1.1 | test |

* **The limit holds.** At heights 10²¹ and 10²², r = 0.9127 and 0.9145, against GUE 0.9126 (z = -0.1, -1.6).
* **The finite-height gain is real but smaller than model A.** Measured r exceeds the GUE limit in every window up to 10¹³, as predicted, but by only 42–75% of the Λ/log² term. The same shortfall, closed by one 1/N³ term, appeared for the gap entropy in study Z2.
* **Model C predicts out of sample.** Fitted on the low windows (c₃ = 0.103 ± 0.001), it misses 0 of the 7 out-of-sample windows at 2 standard errors. The hypothesis survives its pre-registered test (it would have failed at 3 or more misses). The error of c₃ is optimistic because some calibration windows overlap; at the out-of-sample heights that error is negligible next to the windows' own errors.
* **Whole history.** The first 2,001,052 zeros as one clock: N_T/n = 0.91463; model A 0.92070, model C 0.91465 (model C was fitted on this range, so this agreement checks the history formula, not the model). At the same number of ticks the primes give 0.7372.

![Zeros and primes as clocks, whole history](/n-prime/zero-clock/zc3_running.png)

Checks: random CUE matrices of size 10 and 40 reproduce the Fredholm values (N=10: 0.09097 ± 0.00021 vs 0.09063, N=40: 0.09111 ± 0.00021 vs 0.09142); equal ticks give r = 1 and exponential ticks give e^(γ−1) (unit tests).

## What this means for the time count

* Order buys time, but not much: from the most random gaps (primes) to the GUE repulsion of the zeros, the count per tick rises by 39%. Even perfect regularity adds only 10% more.
* The Euler constant γ, which fixes the primes' clock, also fixes the zeros' clock, in the limit (through Wigner's surmise, as a square root) and at finite height (through Λ).
* Nothing here bears on the truth of the Riemann Hypothesis.

## Credits and prior work

Odlyzko's tables of zeros (via a GitHub mirror); Gaudin and Mehta (GUE gap law); Bornemann (2010, Fredholm determinants); Bogomolny, Bohigas, Leboeuf and Monastra (2006, N_eff and Λ); Forrester and Shen (arXiv:2505.09865, the (s²p)″ correction); Bornemann, Forrester and Mays (2017, finite-size corrections and Riemann zeros); Montgomery (1973) and Odlyzko (1987). The time count is from the flagship paper; the optimal-clock frontier from its Q1 section; the Riemann–Siegel solver from study Z2. The new parts here are the time count of the zeros and random-matrix ensembles, the universal 1/(6βN²) shift, the Λ/log² law for the zeros' clock, and the pre-registered test.
