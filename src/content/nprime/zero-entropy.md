---
title: "How much information is in a gap between Riemann zeros?"
summary: "The zeros of the Riemann zeta function repel each other like the energy levels of a large random matrix. At finite height they repel a little more, and their gaps carry less information. This study computes the information (Shannon entropy) of the gaps, derives how much it should fall short at each height, and measures it on 1,701,855 zeros computed here from zero number 10⁴ to 10¹³ and stress-tested. The shortfall is real (up to 29 standard errors), but smaller than random-matrix theory with Bogomolny's effective size predicts, by a term that falls like 1/N³. Paper v1.2 (Draft, PDF and LaTeX source)."
status: In progress
order: 6.81
theme: zeros
date: 2026-12-07T16:35:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v1.3 (PDF)", href: "/downloads/science/n-prime/Zero-Spacing-Entropy-Paper-v1.3.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Zero-Spacing-Entropy-Paper-v1.3-source.tar.gz" }
  - { label: "Code: nprime rzeros (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ZERO_ENTROPY.md" }
  - { label: "All numbers and histograms (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/Z2_zero_entropy.json" }
  - { label: "Predictions stored before analysis (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/Z2_preregistration.json" }
  - { label: "Companion: the entropy deficit of prime gaps", href: "/n-prime/gap-entropy/" }
versions:
  - version: "1.5"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Zero-Spacing-Entropy-Paper-v1.5.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Also credits Bornemann, Forrester and Mays (2017) for adding the O(N⁻³) kernel correction of Bogomolny et al. to the spacing law, which improves its fit; this paper's N⁻³ comparison is with the same rescaling."
      - "PDF SHA-256 fd94e8ad451cbfcb8731107dbcc6ebf833cdf2a5e8c628143d03a0eb3ff73095"
  - version: "1.3"
    time: 2026-12-07T18:30:00-05:00
    pdf: /downloads/science/n-prime/Zero-Spacing-Entropy-Paper-v1.3.pdf
    changes:
      - "The integral formula for the constant reads κ = ∫ r₂ log p∞ ds; its value 0.41007 is unchanged and was confirmed with independent code. Part of the verification pass of 7 December 2026 (see /n-prime/verification-b/)."
      - "PDF SHA-256 3f0a763ee253e50efbb066cb5d4c1e2b4338dea081b1db031adc2a86f398e6e6"
      - "Source bundle SHA-256 89134966e34c4f3dacf3d31c47c8ded4b511339799aa0bef6b7c7f59a78cbca9"
  - version: "1.2"
    time: 2026-12-07T18:15:00-05:00
    pdf: /downloads/science/n-prime/Zero-Spacing-Entropy-Paper-v1.2.pdf
    changes:
      - "Stress tests: three new windows (3×10⁹, 3×10¹⁰, 3×10¹¹) predicted before computing, all within 1σ of the fit; Arb's certified zeros match ours one to one; leave-one-window-out c₃ 0.466–0.486; error bars, unfolding and bin width checked. 13 windows, 1.7 million zeros."
      - "PDF SHA-256 b2302641eda99ecce349d102e70ec238df186c4e85e106643fd033e05839178c"
      - "Source bundle SHA-256 a3adf22ba992002ffb9ffc9e3d9889709b8d12b776ee5d3f4f393d1b1f7c2563"
  - version: "1.1"
    time: 2026-12-07T16:52:00-05:00
    pdf: /downloads/science/n-prime/Zero-Spacing-Entropy-Paper-v1.1.pdf
    changes:
      - "Added a tenth window of 50,000 zeros at the 10¹³-th zero, analysed after its predictions were stored: measured shortfall 0.0084 ± 0.0030 nats, fitted model 0.0091, first-order theory 0.0112. Check that the result does not depend on the bin width (0.01 to 0.05)."
      - "PDF SHA-256 6d0371a52555d80d640a43e818ea58e634be5f31339895165e4d7072698b7dbc"
      - "Source bundle SHA-256 f56b9b72e7fed0caa3d9c36d8b01bbfd1e7fccf01b98c0c6fa7e4e614b0262d4"
  - version: "1.0"
    time: 2026-12-07T16:35:00-05:00
    pdf: /downloads/science/n-prime/Zero-Spacing-Entropy-Paper-v1.0.pdf
    changes:
      - "Paper v1.0 (Draft): The entropy of Riemann zero spacings at finite height."
      - "PDF SHA-256 b832ed93ea5cd72240b1a1558659a028064a6f188288226a70fa79cb6b38168e"
      - "Source bundle SHA-256 e1d27a7e2e055f06d3dc458338b0b3591775368b227e163517865169c490eb44"
parts:
  - { name: "Literature check (Bogomolny 2006, Forrester–Mays 2015, Bornemann–Forrester–Mays 2017, Nishigaki 2025)", done: true }
  - { name: "Entropy of the GUE spacing law and its finite-size constant κ", done: true }
  - { name: "Zeros computed at 13 heights (Arb + Riemann–Siegel, cross-checked)", done: true }
  - { name: "Predictions stored before analysing 10⁸–10¹², and the fit tested on a new window at 10¹³", done: true }
  - { name: "Entropy deficit, close pairs, gap ratio, neighbour information", done: true }
  - { name: "Stress tests: 3 new heights predicted first, independent Arb zeros, leave-one-out, error bars", done: true }
  - { name: "Test at 10²³ on Odlyzko's zeros (needs his data set)", done: false, state: limit, note: "Odlyzko's tables are not reachable from the computing environment used here, and computing zeros at 10²³ directly needs about 1.3·10¹¹ terms of the Riemann–Siegel sum per point, beyond this budget (his own run used the Odlyzko–Schönhage algorithm on a supercomputer). The prediction stays registered: ΔH = −0.00289" }
  - { name: "Derive the 1/N³ coefficient from theory", done: false, state: limit, note: "Not derived. The same missing next order of the Bogomolny–Keating expansion as on the zero-clock page; the fitted c₃ = 0.469 ± 0.017 predicted the three later windows within 1 standard error" }
  - { name: "arXiv submission (math.NT, cross-list math-ph)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study Z2 of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Part of the work on famous open problems with data. Subject: the zeros of the Riemann zeta function, the objects behind the Riemann Hypothesis. **This study does not claim anything about the truth of the Riemann Hypothesis.** It measures a new statistic of the zeros and tests a theory of how they behave.

## The question in one paragraph

The Riemann zeta function has infinitely many zeros of the form ½ + *i*γ. Since the 1970s (Montgomery, Dyson, Odlyzko) we know that the gaps between consecutive γ's, rescaled to average 1, behave like the gaps between energy levels of a large random quantum system (the GUE of random-matrix theory): zeros avoid each other, and very small or very large gaps are rare. How much **information** does one gap carry? The Shannon entropy answers that with one number. For the GUE limit it is **H = 0.53303100 nats**. At any real height the zeros are not yet at the limit. How far short is their entropy, and why?

## The prediction

Bogomolny, Bohigas, Leboeuf and Monastra (2006) showed that at height *T* the zeros look like eigenvalues of a random unitary matrix of a **non-integer size**

```math
N_{\rm eff}=\frac{\log(T/2\pi)}{\sqrt{12\Lambda}},\qquad \Lambda=1.57314\ldots
```

(at the 10¹²-th zero, *N*<sub>eff</sub> ≈ 5.6). We computed how the entropy of such a matrix's gaps depends on its size:

```math
H(N)=H_{\rm GUE}-\frac{\kappa}{N^2}+\dots,\qquad \kappa=0.41007.
```

*(Numerical: κ from Fredholm determinants, checked against 1.2 million simulated spacings per size.)* Put together, the zeros should fall short of the GUE entropy by **κ/N<sub>eff</sub>² = 7.741/log²(T/2π)** nats. A refined version (Bogomolny's own next-order rescaling) predicts a slightly smaller shortfall. Both predictions have no free parameter, and for the heights 10⁸ to 10¹² they were written to a time-stamped file before those zeros were analysed.

## The zeros

We computed **1,701,855 consecutive zeros** in 13 windows that start at the 10⁴-th, 10⁵-th, …, 10¹³-th zero. The two lowest windows use Arb's certified zeros. The others use a Riemann–Siegel solver written for this study; it finds the same zeros as Arb, and at the 10¹²-th zero agrees with Arb to within the precision of ordinary double-precision numbers (a ten-thousandth of a gap). Nothing is downloaded and no zero list is stored: `nprime rzeros` recomputes everything in about 45 minutes on a laptop-class 4-core machine.

## What we found

![Left: entropy shortfall against effective size. Black points (the zeros) lie between zero and the dashed blue curve of the first prediction, closer to zero; orange squares (refined prediction) lie between. A green curve, prediction plus a 1/N³ term, runs through the black points. Right: the same data multiplied by N² against 1/N lie on a straight line that ends at −κ at the left edge.](/n-prime/zero-entropy/fig1_entropy.png)

1. **The shortfall is real.** In every window from the 10⁶-th zero up, the gaps carry less information than the GUE limit, by 3 to 29 standard errors. *(Numerical.)*
2. **It is smaller than predicted.** The zeros fall short by only 58%–91% of κ/N<sub>eff</sub>², and the ratio climbs towards 1 with height. The refined prediction closes less than half of the gap. All pre-stored predictions missed in the same direction. *(Numerical.)*
3. **One extra term fits everything.** Shortfall = κ/N² − c₃/N³ with **c₃ = 0.47 ± 0.02** fits all windows with χ² = 2.0 for 10 degrees of freedom. On the right panel this is the straight line that meets −κ at infinite height: the data are consistent with the theory in the limit, with a correction twice as large as the known one. *(Fit; not yet derived from theory.)* The fit was made on the windows up to 10¹² and then tested on a new window at the 10¹³-th zero, analysed only after its predictions were stored: measured 0.0084 ± 0.0030 nats, fit 0.0091, first-order theory 0.0112.

![Two panels: the scaled difference between the measured gap density and the GUE law at the 10⁶-th and the highest window, with the two theory curves. The measured bump near s ≈ 1 to 1.5 is lower than both curves at 10⁶.](/n-prime/zero-entropy/fig3_density.png)

**Where the difference sits.** The measured gap law matches the theory for tiny and for large gaps. The excess sits in the typical gaps around 1 to 1.5 times the average, exactly where entropy weighs most.

## Three more tests

![Left: the rate of close pairs of zeros relative to GUE follows the curve 1 − 1/N². Middle: the average ratio of neighbouring gaps follows Nishigaki's 2025 fit. Right: the information shared by neighbouring gaps for the zeros stays far below that of small random matrices.](/n-prime/zero-entropy/fig2_other.png)

- **Close pairs (Lehmer pairs).** Theory says close pairs of zeros should be rarer than in GUE by exactly the factor 1 − 1/N<sub>eff</sub>². They are, at every height, within the 2–3% precision our counts allow. *(Numerical; confirms the theory.)*
- **Gap ratios.** The average ratio of neighbouring gaps follows the 1/N³ law found by Nishigaki (2025) from Odlyzko's zeros. Our independent zeros reproduce it, which also checks our zero lists. *(Numerical; replication.)*
- **Information between neighbours.** How much one gap tells about the next: 0.067 nats at the 10⁶-th zero, 0.057 at the 10¹³-th, slowly approaching the random-matrix limit of 0.051. *(Numerical.)*

## Unexpected: neighbouring gaps forget each other slowly

The extra information shared by neighbouring gaps (above the limit) shrinks like **1/N<sub>eff</sub>**, while in random matrices it shrinks like 1/N^2.4 (right panel above). At our heights the zeros are much closer to the limit than random matrices of the same effective size, yet they approach it more slowly. Extrapolated, the two laws meet near N ≈ 10, close to the size where Nishigaki found the two agree at the 10²³-th zero. Theory for pairs of zeros has no 1/N term, so if this holds it has to come from triples of zeros. *(Empirical; flagged for checking.)*

## Stress tests

After the first version we tried to break the result.

- **New heights, predicted first.** For three new windows (zero numbers 3 × 10⁹, 3 × 10¹⁰, 3 × 10¹¹) we stored the predictions, then computed the zeros. The fitted law predicted shortfalls of 0.0168, 0.0139 and 0.0117 nats; we measured 0.0162 ± 0.0012, 0.0137 ± 0.0022 and 0.0135 ± 0.0031. First-order theory predicted 0.0225 at the first of them, 5 standard errors away. With the 10¹³ window, four out-of-sample tests agree with the fit.
- **Independent zeros.** 30,000 zeros from Arb's certified computation match ours one to one (largest difference 9 millionths) and give the same entropy to every digit.
- **No single window drives it.** Leaving out any one window gives c₃ between 0.466 and 0.486.
- **Error bars and method.** Changing the bootstrap block size, unfolding the zeros locally, or changing the histogram bins moves nothing beyond its error bar. With all 13 windows, c₃ = 0.47 ± 0.02 (χ² = 2.0 for 10 degrees of freedom).

## What would settle it

Odlyzko's billion zeros near the 10²³-th zero (*N*<sub>eff</sub> ≈ 11.3) would decide whether the extra term is a true 1/N³ law, and test the 1/N law for neighbouring gaps: our fit predicts a shortfall of **0.0029** nats there, the first-order theory **0.0032**, a difference about ten times the statistical error of that data set. Deriving c₃ from the Hardy–Littlewood conjectures is the open theoretical step.

## Honest limits

- The heights are low (*N*<sub>eff</sub> from 2.7 to 5.6), so a 1/N³ and a 1/N⁴ term are hard to tell apart; with both free, c₃ = 0.52 ± 0.13.
- κ is computed numerically (no closed form found; it is close to, but not, π²/24).
- Everything assumes the computed zeros are on the critical line, as all computed zeros are. Nothing here proves or disproves the Riemann Hypothesis.

## Credits and prior work

E. Bogomolny, O. Bohigas, P. Leboeuf, A. G. Monastra, J. Phys. A 39 (2006) 10743 (effective size, Λ, the rescaling α); P. J. Forrester, A. Mays, Proc. R. Soc. A 471 (2015); F. Bornemann, P. J. Forrester, A. Mays, Stud. Appl. Math. 138 (2017) (finite-size CUE corrections, Odlyzko's 10²³ data); S. M. Nishigaki, arXiv:2507.10193 (2025) (gap ratios); A. M. Odlyzko, Math. Comp. 48 (1987); H. L. Montgomery (1973); F. Bornemann, Math. Comp. 79 (2010) (Fredholm determinants); F. Johansson, Arb/FLINT; D. J. Platt, Math. Comp. 86 (2017).
