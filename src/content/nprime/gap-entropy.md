---
title: "How much order is in a prime gap? The entropy deficit to 10³⁰"
summary: "Gaps between primes carry less entropy than random gaps with the same average. The shortfall tends to a limit, D = 0.1004 bits per gap, first published by J. C. Kerr (his κ − ln 2). This study proves the limit for the Hardy–Littlewood model, gives a conditional result for the primes, explains why the limit is approached so slowly, counts every gap in windows up to 10³⁰, and fits them with a parameter-free three-point model. Paper v1.0 (PDF and LaTeX source)."
status: In progress
order: 6.805
theme: primes
date: 2026-12-07T14:10:00-05:00
updated: 2026-12-07T14:10:00-05:00
links:
  - { label: "Paper v1.0 (PDF)", href: "/downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.0-source.tar.gz" }
  - { label: "Code: nprime gapentropy (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/GAP_ENTROPY.md" }
  - { label: "All numbers and gap histograms (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/T1c_gap_entropy.json" }
  - { label: "Kerr (2026), The entropy deficit of prime gaps", href: "https://doi.org/10.5281/zenodo.24866488" }
  - { label: "Where it started: study T1, experiment E12", href: "/n-prime/time-entropy/" }
versions:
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
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study T1c of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. A follow-up to experiment E12 of [study T1](/n-prime/time-entropy/), where we measured the entropy of prime gaps up to 10¹⁸ and found a limiting value D.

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

**Why so slow.** The model approaches D only like (ln *L*)/*L*. At 10³⁰ (*L* ≈ 69) the model is still 13% short, and it stays more than 1% short until about *x* = 10¹⁴⁰⁰. The limit has to be inferred; no computer will reach it.

## A three-point model that fits

The simple model says the chance of no prime inside a gap is a plain exponential. The Hardy–Littlewood conjecture for *three* numbers corrects it. Given two primes *g* apart, the expected number of primes between them is not *g*/*L* but about (*g* − ln *g*)/*L*: each end of the gap pushes neighbours away a little.

![Left: A(g) − g against the gap g on a log scale: the points fall along a straight line −2.37 − 1.007 ln g. Right: frequency of each gap near 10³⁰ divided by the simple model with the same mean: the primes (dots) dip below 1 for small gaps and beyond about 250; the three-point model (green line) follows both dips.](/n-prime/gap-entropy/fig3_threepoint.png)

This **three-point model has no adjustable parameter**. We wrote its predictions for all ten new windows to a time-stamped file before any of them had been counted. It then matched all ten within 0.0002 bits (χ² = 17.9 for 10 points), against χ² = 2322 for the simple model. *(Numerical. The model was formulated with the data up to 10¹⁸ only.)*

## Unexpected: Kerr's version of the deficit overshoots

![Left: distance of the model from D against the scale L, on log axes, falling like (0.537 ln L − 2.03)/L. Right: the all-integer deficit minus κ against the mean gap: data from 10⁴ to 10¹⁷ fall toward zero from above, data from 10¹⁸ to 10³⁰ cross zero near 10²³ and go below; the model curve dips to a minimum near L ≈ 143 and returns to zero from below.](/n-prime/gap-entropy/fig2_approach.png)

Kerr's deficit falls steadily from 10⁶ to 10¹⁶, which suggests it approaches κ from above. Converted to his normalisation, our windows at 10⁶ and 10¹⁶ reproduce his two end values, 0.7888 and 0.7656 nats, which checks both computations. Further out, the deficit **crosses κ between 10²³ and 10²⁴** and is 12 standard errors below it at 10³⁰. The model predicts a minimum near 10⁶², after which it climbs back to κ from below. Our even-gap version does not overshoot. *(Numerical.)*

## Status

| Result | Label |
|---|---|
| D as a sum over primes, 30 digits, D = κ − ln 2 | Proven |
| Hardy–Littlewood model → D | Proven |
| Primes → D | Conditional / Conjecture |
| Rate (ln *L*)/*L*; A(*g*) = *g* − ln *g* + O(1); three-point fit; overshoot in Kerr's normalisation | Numerical |

**Next.** Prove the rate. Add the next term to the three-point model. Measure the extra order carried by *pairs* of consecutive gaps.
