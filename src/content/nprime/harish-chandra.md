---
title: "Hearing the Riemann zeros in class numbers: Harish-Chandra's tools on the modular surface"
summary: "Phase 7H. Harish-Chandra's Plancherel theory, through the Selberg trace formula, links the quantum energies of the modular surface to its closed geodesics, whose counts are class numbers of quadratic forms. We count every geodesic exactly up to x = 3.6 billion and test the formula term by term. The quantum energies come back out of the class numbers, and so do the Riemann zeros, with the predicted size and phase. The count also runs exactly 2√x below its main term on average, and v1.1 derives why: the scattering coefficient of the surface at its centre is −1. Paper v1.1 (draft)."
status: In progress
order: 7.65
theme: zeros
date: 2026-12-07T16:00:00-05:00
updated: 2026-12-07T18:30:00-05:00
links:
  - { label: "Paper v1.2 (PDF, draft)", href: "/downloads/science/n-prime/Harish-Chandra-Zeros-Paper-v1.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Harish-Chandra-Zeros-Paper-v1.2-source.tar.gz" }
  - { label: "Code: nprime harish (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/HARISH.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/harish-chandra/harish-results.json" }
  - { label: "Ramanujan's open ends", href: "/n-prime/ramanujan/" }
  - { label: "Where the primes enter physics", href: "/n-prime/zeta-physics/" }
versions:
  - version: "1.2"
    time: 2026-12-07T18:30:00-05:00
    pdf: /downloads/science/n-prime/Harish-Chandra-Zeros-Paper-v1.2.pdf
    changes:
      - "Sarnak (1982) credited for the correspondence between geodesics and classes of indefinite forms; Kaneko's proven exponent 9/13 stated. Part of the verification pass of 7 December 2026 (see /n-prime/verification-b/)."
      - "PDF SHA-256 24a71494e46d694b2b0731dc99ff4f8ff7173a68f9f97546318fd50572e87f2c"
      - "Source bundle SHA-256 ff8b1eade2f082a2ef0da3b28cdda58b0fe44e3b885e646b2f33525b7891712f"
  - version: "1.1"
    time: 2026-12-07T18:05:00-05:00
    pdf: /downloads/science/n-prime/Harish-Chandra-Zeros-Paper-v1.1.pdf
    changes:
      - "The bias constant derived: B = −(1 − φ(½)) = −2, from the h(0) term of the trace formula, with φ(½) = −1 for the modular surface."
      - "Second route: the integrated count gives B = −2.0009 (prediction −2), noise 100 times lower than the direct count."
      - "Arithmetic form: the class-number L-values average to N − log N + O(1)."
      - "PDF SHA-256 3c3602fb714cfc6e6989ab06063e74d7b3bca40cadd885c462024b03c48969d5"
      - "Source bundle SHA-256 afbf096bcdc3cf21035cef762c4f71b0764efaa318cc44e34c2f64bf0341c1da"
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
  - { name: "Derivation of the −2 from the trace formula", done: true }
  - { name: "Second route: integrated count confirms B = −2.0009", done: true }
  - { name: "Test B = −(cusps − Tr Φ(½)) on congruence groups", done: true, note: "B = −4 on Γ₀(p) and −8 on Γ₀(6), measured on eight levels to x = 1.6 × 10⁹" }
  - { name: "Larger range (T = 200,000) to reach higher zeros", done: false, state: limit, note: "The exact count factors every number up to T²/4 with a lookup table; at T = 200,000 that table needs about 40 GB of memory, more than the 16 GB this project runs on. It needs a segmented rewrite (sieving the quadratic t² − 4 − b² prime by prime), which is planned but not done" }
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

## Result 3. A bias: geodesics run 2√x short, and why

On average the count sits 2.003 ± 0.020 times √*x* below *x*. This holds in every range from 10³ to 3.6 × 10⁹. For ordinary primes the Chebyshev count ψ(*x*) − *x* has no such term, so this bias belongs to the surface.

**Where the −2 comes from (added in v1.1).** The trace formula has one small term that the pure tones cannot account for. It sits at the centre of the spectrum, *s* = ½, and has the size ¼ · *h*(0) · (1 − φ(½)). Here φ is the **scattering coefficient** of the cusp, the factor by which a wave coming in through the horn returns:

```math
\varphi(s)=\sqrt{\pi}\,\frac{\Gamma(s-\tfrac12)\,\zeta(2s-1)}{\Gamma(s)\,\zeta(2s)},\qquad \varphi(\tfrac12)=-1 .
```

At the centre, the infinity of the Γ-function cancels the infinity of ζ(2*s*), and ζ(0) = −½ leaves exactly −1: the wave comes back inverted. For the test function that turns the geodesic side into our count, *h*(0) grows like 4√*x*. So the term contributes

```math
-\tfrac14\,(1-\varphi(\tfrac12))\cdot 4\sqrt{x} \;=\; -2\sqrt{x}.
```

No other term is that large. Harish-Chandra's Plancherel term and the elliptic terms grow only like log *x*, and the scattering integral's nearest singularities are the Riemann-zero resonances of Result 2, which are of size *x*^¼. *(Derivation: the standard sharp-cutoff argument, with the trace formula as in Iwaniec, Theorem 10.2. A fully rigorous version adds the usual smoothing.)*

**A second route.** If the count carries −2√*x*, then its running integral ∫ψ must carry −2 · *x*^(3/2) / (3/2) = −(4/3) *x*^(3/2). Integrating also damps the quantum-energy noise by a factor of about *r*², so this is a much sharper test. Measured: **−1.33393 ± 0.0002**, against **−4/3 = −1.33333**. In terms of the original count this is B = −2.0009. *(Confirmed to 0.05%.)*

**The same fact in arithmetic.** Written in class-number L-values, the result says their running sum up to *N* is *N* − log *N* + O(1). The fitted coefficient of log *N* is −0.984. This uses the same data, so it is a restatement, not a third test.

**A prediction anyone can check.** For a surface with several cusps the same argument gives B = −(number of cusps − trace of the scattering matrix at ½). The congruence surfaces Γ₀(*N*) are the next test.

**The test on congruence surfaces (added 10 December 2026).** For Γ₀(*N*) the geodesic count is the same class-number sum, with each class weighted by how many of the *N* + 1 "directions mod *N*" its matrix fixes (the trace formula for a subgroup is the trace formula of the whole group with this weight). That weight is exact and cheap: for a prime *p* it is *p* + 1 when the matrix is ±1 mod *p*, and otherwise 1 plus the Legendre symbol of *t*² − 4. For squarefree *N* with *k* prime factors the surface has 2^*k* cusps, and its scattering matrix at the centre is −1 times the identity, so the prediction is **B = −(2^k + 2^k) = −2^(k+1)**: −4 for every prime level, −8 for *N* = 6 and 10. Measured by the integrated count to *x* = 1.6 × 10⁹:

| N | cusps | predicted B | measured B |
|---|---|---|---|
| 1 | 1 | −2 | −2.005 ± 0.006 |
| 2 | 2 | −4 | −4.034 ± 0.025 |
| 3 | 2 | −4 | −4.006 ± 0.030 |
| 5 | 2 | −4 | −4.08 ± 0.07 |
| 6 | 4 | −8 | −8.11 ± 0.14 |
| 7 | 2 | −4 | −3.57 ± 0.18 |
| 10 | 4 | −8 | −8.72 ± 0.30 |
| 11 | 2 | −4 | −4.30 ± 0.15 |

The count follows *x* to within 0.04% at every level. Levels 2, 3, 5 and 6 agree within about one standard error. Levels 7, 10 and 11 are off by 2 to 2.4 standard errors, in both directions. Their first quantum energies are lower, so the oscillations are slower and larger, and a range of 1.6 × 10⁹ holds fewer of them, which the error bar does not fully capture. **Prediction confirmed on four levels, consistent on the other three; derivation as above.** [Code](https://github.com/nihalunfc/nprime/blob/main/nprime/harish_level.py) · [numbers](https://github.com/nihalunfc/nprime/blob/main/docs/results/H7_harish_levels.json).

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
| Bias −2.003 ± 0.020 √*x*; B = −(1 − φ(½)) = −2 | Derived from the trace formula; confirmed by a second route (−2.0009) |

**Reproduce it:** `nprime harish --out DIR` (about 4 minutes on 4 cores). Paper draft v1.1 on [Publications](/publications/).
