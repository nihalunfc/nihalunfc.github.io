---
title: "How much order is in a prime gap? The entropy deficit to 10³⁰"
summary: "Gaps between primes carry less entropy than random gaps with the same average. The shortfall tends to a limit, D = 0.1004 bits per gap, first published by J. C. Kerr (his κ − ln 2). This study proves the limit for the Hardy–Littlewood model, gives a conditional result for the primes, proves how fast the model approaches it (like ln L · ln ln L / 2L), counts every gap in windows up to 10³⁰, and fits them with a parameter-free three-point model. Paper v1.1 (PDF and LaTeX source)."
status: In progress
order: 6.805
theme: primes
date: 2026-12-07T14:10:00-05:00
updated: 2026-12-27T14:30:00-05:00
links:
  - { label: "Paper v1.3 (PDF)", href: "/downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.3.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.3-source.tar.gz" }
  - { label: "Rate check: nprime gaprate (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/T1c_gap_rate.json" }
  - { label: "Lean proofs of the elementary steps", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/GapRate.lean" }
  - { label: "Code: nprime gapentropy (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/GAP_ENTROPY.md" }
  - { label: "All numbers and gap histograms (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/T1c_gap_entropy.json" }
  - { label: "Kerr (2026), The entropy deficit of prime gaps", href: "https://doi.org/10.5281/zenodo.24866488" }
  - { label: "Where it started: study T1, experiment E12", href: "/n-prime/time-entropy/" }
versions:
  - version: "1.3"
    time: 2026-12-27T14:30:00-05:00
    pdf: /downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.3.pdf
    changes:
      - "Title and text now describe the large-x data as complete gap counts in ten windows of 10⁹ integers up to 10³⁰, with BPSW probable primes above 2⁶⁴ (earlier wording: exact counts to 10³⁰)."
      - "The range beyond earlier data is stated as ln x = 69 against 37 at 10¹⁶ (earlier wording: an order of magnitude in ln x)."
      - "PDF SHA-256 4ad8181344051b851c2fda8215deb33150c3307eb03014030f7bb44309182be4"
  - version: "1.1"
    time: 2026-12-10T02:55:00-05:00
    pdf: /downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.1.pdf
    changes:
      - "New Theorem 4 (rate of approach): D − Δ₁(L) = [ℓ ln ℓ + c₁ℓ + ln(4π) ln ℓ + c₀ + O(1/ℓ)]/(2L), ℓ = ln(L/2), with c₁ = γ − 2 − ln 2 − D and c₀ in closed form. Leading term ln L · ln ln L/(2L)."
      - "Closed form Z_L = 1 − (ln(2πL) − 2)/(2L) for the normalising constant of the model."
      - "Corollary: in Kerr's normalisation the model returns to κ from below. Proposition: the same expansion holds for the primes up to the constant c₀, under a quantitative Hardy–Littlewood hypothesis."
      - "Checked against the exact model to L = 2 × 10⁶; elementary steps machine-checked in Lean 4 + Mathlib."
      - "PDF SHA-256 2bbf72089c3cbe3efe6be593d2fa2da85e0d411521cf10abc5922dbb5f76ed18"
      - "Source bundle SHA-256 6842e2cd266d9b10a96fbf4954d9c41d7c415f98c86cd9c9d0e2c29e9531b012"
  - version: "1.0"
    time: 2026-12-07T14:10:00-05:00
    pdf: /downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: The entropy deficit of prime gaps: the even-gap limit, a three-point correction, and exact counts to 10^30. 10 pages. Companion to Kerr (Zenodo, 5 Dec 2026)."
      - "PDF SHA-256 dec03cdd367db90775f1cef583a8d2df1880e9dfd03c363392175df140e8d3dc"
      - "Source bundle SHA-256 b80e6da52325416084916f82a61933c4f118b05512c1384699746ff227876700"
parts:
  - { name: "Literature check: the limit was published first by J. C. Kerr (5 Dec 2026)", done: true }
  - { name: "The constant to 30 digits, as a sum over primes", done: true }
  - { name: "Proof that the Hardy–Littlewood model reaches D", done: true }
  - { name: "Conditional result for the primes", done: true }
  - { name: "Exact gap counts at 10¹⁸ … 10³⁰", done: true }
  - { name: "Three-point model, tested on predictions stored before counting", done: true }
  - { name: "Rate of approach to D, with all constants (v1.1)", done: true }
  - { name: "Rate for the primes up to the constant term (conditional, v1.1)", done: true }
  - { name: "Compare with the registered windows at 10³⁵ … 10¹⁰⁰ (study F1)", done: true }
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study T1c of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026; version 1.1 (the rate of approach) 10 December 2026. A follow-up to experiment E12 of [study T1](/n-prime/time-entropy/), where we measured the entropy of prime gaps up to 10¹⁸ and found a limiting value D.

**Credit first.** The limit was published two days before our T1 note by **J. C. Kerr, ["The entropy deficit of prime gaps"](https://doi.org/10.5281/zenodo.24866488), Zenodo, 5 December 2026**. Kerr compares prime gaps with random gaps spread over all whole numbers and finds the limit κ = 0.762747 nats. We compare them with random *even* gaps. Our D is exactly κ − ln 2, and the paper proves that. Kerr deserves the credit for the quantity. This page and the paper report what our route adds.

## The question in one paragraph

Near a number *x* the gaps between primes average about ln *x*. If primes were scattered at random with that density, the gaps would follow a geometric law, the most unpredictable (highest-entropy) law with that average. Real gaps are a little more predictable: gaps divisible by 3 are favoured, gaps like 2 or 4 are rarer than chance at large *x*, and so on. The **deficit** is how many bits of predictability each gap carries beyond its size:

```math
\Delta = H(\text{random even gaps with the same mean}) - H(\text{prime gaps}).
```

It is also the Kullback–Leibler divergence between the two laws.

## The limit D

The Hardy–Littlewood conjecture says how strongly each gap *g* is favoured: by a factor that is a product of one term for each odd prime *p*, depending only on whether *p* divides *g*. Those terms behave like independent coin flips, so the limit splits into one contribution per prime:

```math
D=\sum_{p\ge 3}\Big[\tfrac{1}{p-1}\ln\tfrac{p}{p-1}+\tfrac{p-2}{p-1}\ln\tfrac{p(p-2)}{(p-1)^2}\Big]
```

D = 0.069600211921971544411784792564… nats = **0.100411880584649255687150314131… bits**. The prime 3 alone gives 85% of it, and the contribution of each prime falls like 1/(2*p*³). *(Proven: Theorem 1. The equality D = κ − ln 2 is exact.)*

## What the paper proves

1. **The model reaches D.** If gaps follow the Hardy–Littlewood model at scale *L*, their deficit tends to D as *L* grows. *(Proven: Theorem 2.)*
2. **The primes reach D, if the gap law behaves.** Under an explicit hypothesis on how prime gaps are distributed, the deficit of the real primes tends to D. *(Conditional: Theorem 3.)* Nothing here is unconditional: even the twin prime conjecture is part of the assumption.

## Why you never see the limit

![Left: deficit in bits against the height 10^k from 10⁴ to 10³⁰. The primes (black) fall from 0.107 to a flat 0.083 around 10⁹–10¹², then rise slowly to 0.088 at 10³⁰. The first-order Hardy–Littlewood model (dashed blue) lies well below; the three-point model (green) runs through the points from 10¹⁸ on; a dotted line at 0.1004 marks D. Right: residuals at 10¹⁸–10³⁰: the first-order model misses by 1.1–2.5 thousandths of a bit, the three-point model is within about 0.2 thousandths everywhere.](/n-prime/gap-entropy/fig1_deficit.png)

**What you see.** Every prime gap in windows of a billion numbers starting at 10¹⁸, 10¹⁹, …, 10²⁴, 10²⁶, 10²⁸ and 10³⁰: 193 million new gaps, found by sieving with small primes and then testing each survivor with the strong Baillie–PSW test (exact below 2⁶⁴, no known failure above). At 10³⁰ the deficit is 0.0882 bits, still **12% short of D**.

**Why so slow.** The model approaches D only like (ln *L* · ln ln *L*)/(2*L*), proved below. At 10³⁰ (*L* ≈ 69) the model is still 13% short, and it stays more than 1% short until about *x* = 10¹⁴⁰⁰. The limit has to be inferred; no computer will reach it.

## How fast the limit is approached (new in v1.1)

![Left: 2L times the distance of the model from D, against the scale L from 10 to 2 million on a log axis. Black dots (exact model) rise from about 0 to 13.5; three curves show the proved formula with 2, 4 and 6 terms; the 6-term curve runs through the dots from L ≈ 100 on. Right: the local slope that a straight-line fit in ln L would measure, rising from 0.50 at L = 1000 to 0.78 at L = 1 million; the theorem's curve runs through the dots; a dotted line marks the old fitted value 0.537.](/n-prime/gap-entropy/fig4_rate.png)

**What you see.** How far the Hardy–Littlewood model still is from D, multiplied by 2*L* so that the slow part becomes visible. The black dots are computed exactly. The coloured curves are the formula proved in version 1.1.

**The result.** Writing ℓ = ln(*L*/2),

```math
D-\Delta_1(L)=\frac{1}{2L}\Big[\ell\ln\ell+c_1\ell+\ln(4\pi)\ln\ell+c_0+O(1/\ell)\Big],\qquad c_1=\gamma-2-\ln 2-D=-2.18553\ldots,\quad c_0=0.57540\ldots
```

with γ Euler's constant. *(Proven: Theorem 4.)* So the distance shrinks like ln *L* · ln ln *L* / (2*L*). Version 1.0 had fitted (0.537 ln *L* − 2.03)/*L* and asked whether the 0.537 was really ½. It is not a constant at all: the slope a fit measures creeps up like ½ ln ln *L* (0.50 at *L* = 1000, 0.78 at a million), and 0.537 was its average over the fitted range. The exact ½ sits in front of ln *L* · ln ln *L*.

**Why the double logarithm.** If a gap is known to be divisible by a prime *p*, what is left behaves like a gap at the smaller scale *L*/*p*. Each prime up to *L* therefore adds a small correction, and adding them up over all primes (Mertens' theorem) gives the extra ln ln *L*. In the proof this shows up as a factor ln ζ(1 + *z*) in a Dirichlet series. The constant −ln 2 that appears along the way is the parity of gaps: every odd prime's local factor equals exactly 1, and only the missing factor for 2 survives.

**Also proved.** The model's normalising constant is *Z_L* = 1 − (ln(2π*L*) − 2)/(2*L*), the gap form of a known average of the singular series. In Kerr's normalisation the model must return to κ from below, which explains the overshoot found in the data (next section). *(Proven: Corollary.)*

**For the real primes.** If the primes' gap law differs from the model only by relative corrections of size about (ln *g*)/*L*, which is what the three-point model below predicts, the same formula holds for the primes except for the constant *c*₀. *(Conditional: Proposition.)* The ln *g* correction itself moves the deficit by less than 0.05/*L*.

**Checks.** The formula agrees with the exact model to 0.02% at *L* = 10⁶. The elementary steps of the proof (divisibility under the geometric law, the local identities behind −ln 2, the sign of every term of the constant *R*₁, and the second-order reduction) are machine-checked in Lean 4 with Mathlib. The contour integral at the heart of the proof is beyond what Mathlib formalises today. At the heights where primes can be counted (ℓ ≈ 3.5–4) the series is not yet accurate, so the data are compared with the exact model, as before. **Test at 10³⁵ … 10¹⁰⁰ (study F1, 10 December).** Six new windows of a billion numbers each, at 10³⁵, 10⁴⁰, 10⁵⁰, 10⁶², 10⁷⁵ and 10¹⁰⁰ (49 million gaps), were counted after their predictions had been registered. The deficit keeps rising, from 0.0888 to 0.0941 bits, and the three-point model passes all six (χ² = 9.0 for 6 points; the simple model gives 48.9). They also test the transfer to the primes: the theorem says the primes and the model may differ only by a term of size 1/*L*. Across all 16 windows from 10¹⁸ to 10¹⁰⁰ (*L* from 41 to 230), *L* × (primes − model) stays between 0.03 and 0.07 nats, with no trend, while *L* × (distance to D) grows with ln *L* · ln ln *L*, as proved. In Kerr's normalisation the deficit stays below κ, by 1.75 to 2.18 thousandths of a nat, and has nearly levelled off by 10¹⁰⁰. That matches the model's predicted turning point near 10⁶², after which it must come back to κ from below. *(Numerical.)*

## A three-point model that fits

The simple model says the chance of no prime inside a gap is a plain exponential. The Hardy–Littlewood conjecture for *three* numbers corrects it. Given two primes *g* apart, the expected number of primes between them is not *g*/*L* but about (*g* − ln *g*)/*L*: each end of the gap pushes neighbours away a little.

![Left: A(g) − g against the gap g on a log scale: the points fall along a straight line −2.37 − 1.007 ln g. Right: frequency of each gap near 10³⁰ divided by the simple model with the same mean: the primes (dots) dip below 1 for small gaps and beyond about 250; the three-point model (green line) follows both dips.](/n-prime/gap-entropy/fig3_threepoint.png)

This **three-point model has no adjustable parameter**. We wrote its predictions for all ten new windows to a time-stamped file before any of them had been counted. It then matched all ten within 0.0002 bits (χ² = 17.9 for 10 points), against χ² = 2322 for the simple model. *(Numerical. The model was formulated with the data up to 10¹⁸ only.)*

## Unexpected: Kerr's version of the deficit overshoots

![Left: distance of the model from D against the scale L, on log axes, with the version 1.0 fit (0.537 ln L − 2.03)/L, now replaced by the proved formula above. Right: the all-integer deficit minus κ against the mean gap: data from 10⁴ to 10¹⁷ fall toward zero from above, data from 10¹⁸ to 10³⁰ cross zero near 10²³ and go below; the model curve dips to a minimum near L ≈ 143 and returns to zero from below.](/n-prime/gap-entropy/fig2_approach.png)

Kerr's deficit falls steadily from 10⁶ to 10¹⁶, which suggests it approaches κ from above. Converted to his normalisation, our windows at 10⁶ and 10¹⁶ reproduce his two end values, 0.7888 and 0.7656 nats, which checks both computations. Further out, the deficit **crosses κ between 10²³ and 10²⁴** and is 12 standard errors below it at 10³⁰. The model predicts a minimum near 10⁶², after which it climbs back to κ from below; version 1.1 proves that it must come back from below. Our even-gap version does not overshoot. *(Numerical.)*

## Tested far out: 10³⁵ to 10¹⁰⁰ (10 December 2026)

The three-point model's values for six new windows of 10⁹ integers, at 10³⁵, 10⁴⁰, 10⁵⁰, 10⁶², 10⁷⁵ and 10¹⁰⁰, were committed to GitHub before any of them was counted. All six land within two standard errors: χ² = 9.0 for six windows, while the first-order model gives 48.9. The deficit rises from 0.08882 to 0.09413 bits and is still about 6% short of D at 10¹⁰⁰. In Kerr's normalisation it stays below κ in all six windows, as the model says. Details and the full table: [forecasts put to the test](/n-prime/forecasts/).

## Status

| Result | Label |
|---|---|
| D as a sum over primes, 30 digits, D = κ − ln 2 | Proven |
| Hardy–Littlewood model → D | Proven |
| Primes → D | Conditional / Conjecture |
| Rate ln *L* ln ln *L*/(2*L*) with all constants; *Z_L* formula; model returns to κ from below | Proven |
| Same rate for the primes, up to the constant | Conditional |
| A(*g*) = *g* − ln *g* + O(1); three-point fit; overshoot in the data | Numerical |

**Next.** Find the constant *c*₀ for the primes (the data put it roughly at 0.46, against 0.575 for the model). Add the next term to the three-point model. Measure the extra order carried by *pairs* of consecutive gaps.
