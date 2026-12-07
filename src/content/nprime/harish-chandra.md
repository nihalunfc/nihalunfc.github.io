---
title: "Hearing the Riemann zeros in class numbers: Harish-Chandra's tools on the modular surface"
summary: "Phase 7H. Harish-Chandra's Plancherel theory, through the Selberg trace formula, links the quantum energies of the modular surface to its closed geodesics, whose counts are class numbers of quadratic forms. We count every geodesic exactly up to x = 3.6 billion and test the formula term by term. The quantum energies come back out of the class numbers, and so do the Riemann zeros, with the predicted size and phase. The count also runs 2√x below its main term on average. Paper v1.0 (draft)."
status: In progress
order: 7.65
date: 2026-12-07T16:00:00-05:00
updated: 2026-12-07T16:00:00-05:00
links:
  - { label: "Paper v1.0 (PDF, draft)", href: "/downloads/science/n-prime/Harish-Chandra-Zeros-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Harish-Chandra-Zeros-Paper-v1.0-source.tar.gz" }
  - { label: "Code: nprime harish (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/HARISH.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/harish-chandra/harish-results.json" }
  - { label: "Ramanujan's open ends", href: "/n-prime/ramanujan/" }
  - { label: "Where the primes enter physics", href: "/n-prime/zeta-physics/" }
versions:
  - version: "1.0"
    time: 2026-12-07T16:00:00-05:00
    pdf: /downloads/science/n-prime/Harish-Chandra-Zeros-Paper-v1.0.pdf
    changes:
      - "Paper v1.0 (draft, 7 pages): Hearing the Riemann zeros in class numbers: an exact test of the Selberg explicit formula for the modular surface to x = 3.6 × 10^9."
      - "PDF SHA-256 0d92cbc5a5f0f6a5139a81cb982bf41997e25196cc62e4665caf5863c778330f"
      - "Source bundle SHA-256 8be66fed3c55bf5a61dc575547f3d641cbf9640919bceb2b72dfed35a3401768"
parts:
  - { name: "Literature map: where Harish-Chandra's tools are used in physics and data", done: true }
  - { name: "Exact geodesic count of the modular surface to 3.6 × 10⁹ (audited)", done: true }
  - { name: "Explicit formula tested term by term with 50 Maass forms", done: true }
  - { name: "Riemann zeros found as resonances in the class-number data", done: true }
  - { name: "Bias of −2√x measured", done: true }
  - { name: "Derivation of the −2 from the trace formula", done: false }
  - { name: "Larger range (T = 200,000) to reach higher zeros", done: false }
---
**Phase 7H of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Part of the phase 7 series on under-used work by Indian mathematicians, after [Ramanujan](/n-prime/ramanujan/).

## Who, and what we used

**Harish-Chandra** (1923–1983, born in Kanpur) built the harmonic analysis of the symmetry groups that physics runs on. His *Plancherel formula* says how to break any wave on such a group into pure tones, and his *c-function* gives the weight of each tone. On a curved surface this becomes the **Selberg trace formula**: a sum over the surface's quantum energies equals a sum over its closed geodesics (loops a free particle can run forever). Physicists know it as the one case where Gutzwiller's periodic-orbit formula of quantum chaos is exact.

The surface here is the **modular surface**, the most studied example of arithmetic quantum chaos. Its closed geodesics behave like primes. Their lengths are fixed by whole numbers *t* = 3, 4, 5, …, and how many there are of each length is a **class number** of quadratic forms, an object from Gauss.

## Where his tools are already used, and the gap

| Tool | Used today in | Our verdict |
|---|---|---|
| Plancherel density *r* tanh(π*r*) | quantum chaos on hyperbolic billiards; hyperbolic lattices in superconducting circuits (Kollár 2019, Maciejko–Rayan 2021) | well used |
| c-function as a scattering amplitude | exactly solvable many-body models (Calogero–Sutherland) | well used |
| Spherical functions | heat kernels and machine learning on curved data spaces | in use, growing |
| HCIZ integral | random matrices, matrix models, statistical inference | well used |
| Trace formula with **exact class-number data** | proofs of the prime geodesic theorem | **almost no exact numerics** |

The last row is the gap. The theory is complete, but we could not find a computation that takes the exact arithmetic data, pushes it through the formula, and checks each term. That is what this study does.

## What we did

We listed every reduced quadratic form of discriminant *t*² − 4 for every *t* up to 60,000: 1.52 billion forms. Summing one logarithm per form gives the exact weighted count ψ(*x*) of closed geodesics up to *x* = 3.6 billion. A second, independent program that walks each cycle of forms by hand agrees for every *t* ≤ 60. The count matches its main term to 0.004% at the top of the range. *(Prime geodesic theorem: proven. Exact count to 3.6 × 10⁹: computed here.)*

![The exact count and its error](/n-prime/harish-chandra/h01_count_and_bias.png)

**How to read it.** Left: the count follows the straight line *x*. Right: the error divided by √*x*. The blue dots wobble, but their running average (orange) sits at −2, not 0.

## Result 1. The quantum energies come back out of the class numbers

The trace formula predicts that the error is a sum of waves, one for each quantum energy of the surface (the Maass forms, known from the LMFDB), each with coefficient exactly 1. We fitted the first 50. The first eight come out as 1.007, 1.006, 1.009, 1.018, 1.031, 1.013, 0.959 and 0.987. A blind Fourier transform of the error, which is told nothing, finds peaks at 9.535, 12.169, 13.767 and 14.369, against the true 9.5337, 12.1730, 13.7798 and 14.3585. *(Numerical confirmation.)*

![Blind spectrum](/n-prime/harish-chandra/h02_blind_spectrum.png)

**What to notice.** The green ticks are the known energies. Below the first one at 9.53 the spectrum should be empty. It is flat, except for **one small bump at 7.06**.

![Coefficients](/n-prime/harish-chandra/h03_explicit_formula_coefficients.png)

## Result 2 (unexpected). The Riemann zeros are in there too

The bump at 7.06 sits at half the first Riemann zero, 14.1347 / 2 = 7.0674. The modular surface has a cusp, an infinitely long horn through which waves can escape. Its scattering involves the Riemann zeta function, and the theory (Faddeev–Pavlov 1972, Gutzwiller 1983, Selberg) says the zeta zeros should appear as **resonances** at half their height, with a size that shrinks like *x*^(−1/4).

We tested this without fitting anything. We subtracted −2 and all 50 quantum-energy waves with their predicted coefficient 1, then compared what was left with the prediction from 40 Riemann zeros.

| Zero | γ | γ / 2 | measured / predicted | phase error | above control |
|---|---|---|---|---|---|
| 1 | 14.1347 | 7.067 | 0.978 | 0.0° | 30× |
| 2 | 21.0220 | 10.511 | 0.965 | −0.4° | 20× |
| 3 | 25.0109 | 12.505 | 1.063 | +1.9° | 18× |
| 4 | 30.4249 | 15.212 | 0.893 | −2.2° | 12× |
| 5 | 32.9351 | 16.468 | 1.017 | −0.3° | 12× |
| 6 | 37.5862 | 18.793 | 1.049 | +9.5° | 12× |

![Riemann zeros as resonances](/n-prime/harish-chandra/h05_riemann_zeros_resonances.png)

**How to read it.** Blue is what the exact geodesic count leaves over. Orange dashed is the prediction from the Riemann zeros. Red lines mark half of each zero. They lie on top of each other for six zeros.

**Why it matters.** The input is whole-number arithmetic on quadratic forms. The only outside input is the list of quantum energies. Out comes the Riemann zeta function's zeros, at their predicted size and phase. Run backwards, this reads ζ's first zero from geodesics as 2 × 7.063 = 14.126 (true 14.1347). *(The theory is classical. As far as we could find, this is the first time the zeros have been measured in the class-number data.)*

## Result 3. A bias: geodesics run 2√x short

On average the count sits 2.003 ± 0.020 times √*x* below *x*. This holds in every range from 10³ to 3.6 × 10⁹. For ordinary primes the Chebyshev count ψ(*x*) − *x* has no such term, so this bias belongs to the surface. It is what the Selberg zeta function would give with residue −1 at the centre point *s* = ½, where the surface's scattering phase equals −1. *(Measured. We did not find the constant −2 stated in the sources we checked. Its derivation is left open.)*

![Reconstruction](/n-prime/harish-chandra/h04_reconstruction.png)

## What did not work (also a result)

- **Fifty energies are not enough.** They explain only 12% of the error's variance. Infinitely many higher energies, each small, carry the rest, so no finite list predicts the count point by point.
- **Fitting the zeta part freely fails.** A free least-squares coefficient on the summed zeros comes out as −0.24 ± more than 1: undetermined. The zeros are 100 times weaker than the noise and appear only when tested at their known frequencies.
- **Zeros 7 and up are lost** among quantum energies closer together than the data can resolve.

## Status

| Claim | Status |
|---|---|
| Trace formula, prime geodesic theorem, zeros of Selberg's zeta at ρ/2 | Proven (background) |
| Exact count to 3.6 × 10⁹; explicit formula checked term by term | Numerical, new as far as we checked |
| Six Riemann zeros measured in class-number data, size and phase | Numerical, new as far as we checked |
| Bias −2.003 ± 0.020 √*x* | Measured; explanation proposed, derivation open |

**Reproduce it:** `nprime harish --out DIR` (about 4 minutes on 4 cores). Paper draft v1.0 on [Publications](/publications/).
