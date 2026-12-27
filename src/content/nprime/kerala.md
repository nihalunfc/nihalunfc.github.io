---
title: "The Kerala school: Madhava's corrections taken to every depth"
summary: "Phase 7. Madhava, Nilakantha and the Yuktibhasa sped up the series π/4 = 1 − 1/3 + 1/5 − … with a correction after the last term. We take that idea to every depth, find one formula for how fast it converges, show that its best use is exactly Lagrange's 1776 continued fraction, and carry the idea to Euler's product over the primes, tested on every prime below 10¹¹. Nine pre-registered tests, eight pass. The link to Lagrange is now proven. Paper draft v1.1 (PDF and LaTeX)."
status: Live
order: 7.65
theme: indian
date: 2026-12-07T16:02:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper draft v1.1 (PDF)", href: "/downloads/science/n-prime/Madhava-Corrections-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Madhava-Corrections-Paper-v1.1-source.tar.gz" }
  - { label: "Code: nprime kerala (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/KERALA.md" }
  - { label: "Pre-registered tests", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/KERALA_PREREG.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/kerala/kerala.json" }
  - { label: "Ramanujan's open ends", href: "/n-prime/ramanujan/" }
versions:
  - version: "1.3"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Madhava-Corrections-Paper-v1.3.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Also credits Pouvreau (2015) for the continued fraction of the remainder at every order, whose convergents are the corrections at every depth (v1.2 credited only his error orders)."
      - "PDF SHA-256 d2e6825dc50089e3efb44099ae30ca68032af383f03c48800d718f02969a9f70"
  - version: "1.1"
    time: 2026-12-07T17:56:00-05:00
    pdf: /downloads/science/n-prime/Madhava-Corrections-Paper-v1.1.pdf
    changes:
      - "Proof that n terms plus an n-level Madhava correction equal Lagrange's continued fraction (Theorem 1), via a remainder integral at every depth and a shift relation in p. Denominators are Legendre values at i. Paper v1.1, 8 pages."
      - "PDF SHA-256 db464fee2836ae96ba1b89e110cda9f7b68b688d37eeaccf40d0a02cafacfa29"
      - "Source bundle SHA-256 6c1a2b21cc72a5f96611823946acc7f8dd5be743af0dddc535eca02504139f35"
  - version: "1.0"
    time: 2026-12-07T16:02:00-05:00
    pdf: /downloads/science/n-prime/Madhava-Corrections-Paper-v1.0.pdf
    changes:
      - "First version: 18-item catalogue, correction hierarchy at every depth, rate function, Lagrange identity, Euler product to 10^11. Paper draft v1.0, 7 pages."
      - "PDF SHA-256 e2d184d70e7f07976d7c8ccb59d9ba730095fb48f679d7200c21bfff230fbc05"
      - "Source bundle SHA-256 f2045aff545fa4d85ff1f4dfe1c694e6089b44207334dd657a86798ff94d3cd5"
parts:
  - { name: "Catalogue of 18 Kerala results, 13 checked by computer", done: true }
  - { name: "Literature check (Krishnachandran 2024, Pouvreau 2015, Hayashi–Kusuba–Yano 1990, Roy 1990)", done: true }
  - { name: "Correction terms at every depth: series of every order, with proof", done: true }
  - { name: "Rate function and best split (conjecture, tested)", done: true }
  - { name: "Madhava's best scheme = Lagrange's continued fraction: proven (v1.1)", done: true }
  - { name: "Kerala-style correction for Euler's prime product, primes to 10¹¹", done: true }
  - { name: "Proofs of the speed formula and the diagonal constant", done: true, note: "Proven by Laplace and saddle-point asymptotics, checked with computer algebra" }
  - { name: "arXiv submission (math.CA, cross-list math.HO, math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Phase 7.** Nihal Vellaramkallingal Sulaiman, 7 December 2026.

**The short answer.** About 250 years before Leibniz, Madhava of Sangamagrama (c. 1340–1425) in Kerala knew that π/4 = 1 − 1/3 + 1/5 − 1/7 + … . The series crawls: a thousand terms give only three digits. So Madhava added a *correction* after the last term, and the Kerala texts record three of them, each better than the last. This study asks what happens if you keep going. The answer is one formula for the speed at every depth, Φ(λ) = ∫₀^λ arcsinh(2/u) du. It says the best way to spend a fixed effort is to use as many correction levels as series terms. And that best scheme turns out to be, number for number, the continued fraction Lagrange published in Berlin in 1776. The Kerala route and the European route meet at exactly the same place.

The second half carries Madhava's idea to the primes: Euler's product 3/4 · 5/4 · 7/8 · 11/12 · 13/12 · … also tends to π/4, and we find the correction to add after its last prime. Tested on all 4.1 billion odd primes below 10¹¹, it cuts the typical error by a factor of 3.5.

**What is new, and what is not.** Labels: **Proven** (proof given or standard), **Verified** (exact computation, no proof yet), **Conjecture** (strong numerical evidence), **Known** (in the literature). That the corrections are steps of a continued fraction is known (Rajagopal and Rangachari 1978; Hayashi, Kusuba and Yano 1990). The fourth and fifth corrections, and the pattern that the sped-up series always has a constant numerator, were published by V. N. Krishnachandran (arXiv:2405.11134, 2024). What this study adds: a short proof of that pattern for every depth, the exact identity with Lagrange's fraction, the speed formula, the best split, and the prime-product correction.

## Start here: four ideas used on this page

- **Series:** an endless sum. Stopping after *n* terms leaves an error, the **remainder**.
- **Correction term:** a small extra amount added after the last term to cancel most of the remainder. Madhava's first one is 1/(2p), where *p* is the even number after the last odd denominator.
- **Continued fraction:** a fraction inside a fraction inside a fraction. Cutting it off at depth *k* gives the *k*-th correction.
- **Euler product:** a product with one factor per prime. For π/4 the factor for a prime *p* is p/(p − 1) if p leaves remainder 1 when divided by 4, and p/(p + 1) if it leaves 3.

## 1. What the Kerala school found, and what is still open

| | Result | Who | Europe | Status |
|---|---|---|---|---|
| K01 | π/4 = 1 − 1/3 + 1/5 − … | Madhava | Gregory 1671, Leibniz 1673 | Proven, checked |
| K02 | arctan series | Madhava | Gregory 1671 | Proven, checked |
| K03 | sine and cosine series | Madhava | Newton 1669 | Proven, checked |
| K04 | three correction terms | Madhava (Yuktidipika) | none | Proven, checked |
| K05 | π/√12 = 1 − 1/(3·3) + 1/(5·3²) − … | Madhava | Sharp 1699 | Proven, checked |
| K06 | π = 3.14159265359 (11 decimals) | Madhava | van Ceulen c. 1600 | Proven, checked |
| K07 | π = 3 + 4/(2·3·4) − 4/(4·5·6) + … | Nilakantha | none | Proven, checked |
| K08 | π/16 = Σ (−1)ʲ/(m⁵ + 4m), m odd | Yuktibhasa | none | Proven, checked |
| K09 | π is irrational | Nilakantha (stated) | Lambert 1761 (proof) | Proven by Lambert |
| K10 | circumradius of a cyclic quadrilateral | Paramesvara | Lhuilier 1782 | Proven, checked |
| K11 | a mean-value rule for sines | Paramesvara | mean value theorem | Proven |
| K12 | sine table, radius 3437′ 44″ 48‴ | Madhava | – | Proven, checked |
| K13 | π ≈ 355/113, 103993/33102, 104348/33215 | Putumana Somayaji | – | Continued-fraction steps of π, checked |
| K14 | 11+ digits from about 50 terms plus a correction | Sankara Variyar | – | Proven, checked |
| K15 | how Madhava found the corrections | – | – | Historical, open |
| K16 | whether the series reached Europe | – | – | Historical, open |
| K17 | Nilakantha's partly Sun-centred planet model | Nilakantha | Tycho Brahe 1588 | Astronomy, not checked here |
| K18 | how far the corrections can go | this study | – | Answered below |

**What to notice.** Every mathematical statement checks out. What is open is history (how, and whether it travelled), plus one mathematical question nobody had posed in full: what happens if you keep correcting.

## 2. Corrections at every depth

![A square heat map. Horizontal axis: depth k of Madhava's correction, 1 to 60. Vertical axis: number n of series terms, 1 to 60. Colour shows correct digits of π/4, from dark purple (few) to yellow (about 90). An orange diagonal line marks n = k. White dotted lines run from top left to bottom right, each joining choices with the same total effort n + k; along each one the colour is brightest where it crosses the orange line.](/n-prime/kerala/k01_error_map.jpg)

**What you see.** Every combination of *n* series terms and a depth-*k* correction, coloured by how many digits of π/4 it gets right.

**How to read it.** Brighter is better. Each white dotted line is a fixed budget: moving along it trades terms for correction levels.

**What to notice.** On every budget line the brightest point is on the orange diagonal, where terms and levels are equal.

**Why it matters.** It answers the Kerala question "how should the work be split?" exactly: half and half.

**Where it breaks.** The map shows n, k ≤ 60. Larger budgets (1,000 and 2,001) were checked separately and give the same answer.

**Every depth gives a new series for π (Proven).** Madhava's trick turns the slow series into faster ones. Depth 1 gives Nilakantha's series, depth 2 the Yuktibhasa series with m⁵ + 4m. We prove that every depth *k* gives a series whose terms all have the same numerator, 4(k!)², over a product of three polynomials:

```math
\frac{1}{m}-f_k(m-1)-f_k(m+1)=\frac{(-1)^k\,4\,(k!)^2}{m\,D_k(m-1)\,D_k(m+1)} .
```

The proof uses one fact: the exact remainders satisfy R(p − 1) + R(p + 1) = 1/p.

**The speed at every depth (Proven, 10 December 2026; tested before that).** If the depth is *k* and *p* = λk, the error shrinks like e^(−kΦ(λ)) with

```math
\Phi(\lambda)=\int_0^{\lambda}\operatorname{arcsinh}\frac{2}{u}\,du=2\operatorname{arcsinh}\frac{\lambda}{2}+\lambda\operatorname{arcsinh}\frac{2}{\lambda}.
```

At five values of λ fixed in advance, the measured speed matches Φ to better than 4 parts in 10 million. From Φ alone, the best split is λ = 2, which is *n* = *k*.

**Why the speed formula holds.** The error of *p* terms plus a depth-*k* correction is k!·I_k(p)/D_k(p): the integral above divided by the correction's denominator. Both are exponential in *k* when *p* = λ*k*. The integral is dominated by its largest point (Laplace's method), at x² = (√(λ² + 4) − 2)/λ. The denominator has a closed generating function, Σ D_k(p) t^k/k! = ((1 + t)/(1 − t))^(p/2) (1 − t²)^(−1/2), so its growth comes from a saddle point at t = (√(λ² + 4) − λ)/2 (the standard theorem for coefficients of large powers applies, because ((1 + t)/(1 − t))^(1/2) has positive coefficients). Subtracting the two rates and using two small identities, (2 + s − λ)(λ + s − 2) = (λ + 2 − s)(λ + 2 + s) = 4λ with s = √(λ² + 4), leaves exactly Φ(λ). The code checks the identity to 30 digits at seven values of λ.

![Line chart. Horizontal axis: total effort N from 10 to 200. Vertical axis: correct digits of π/4. Red line (Leibniz series alone) stays below 3 digits. Blue line (Madhava's third correction) rises to about 17 digits. Green line (Lagrange's continued fraction) and orange line (half terms, half correction) both rise straight to about 153 digits, almost on top of each other, along a dashed black prediction line.](/n-prime/kerala/k02_digits.jpg)

**What you see.** Digits of π/4 for the same effort, four ways.

**What to notice.** With effort 20, the plain series gives 1.9 digits, Madhava's third correction 9.5, and the balanced scheme 15.2. Each extra term-plus-level adds 1.53 digits.

**Why it matters.** Madhava could have had π to 15 digits from 10 terms. And the balanced scheme sits exactly on Lagrange's continued fraction, one step behind it.

**Madhava's best scheme is Lagrange's continued fraction (Proven, v1.1).** In exact fractions, *n* terms plus an *n*-level correction equal Lagrange's convergent number 2n − 1, and *n* + 1 terms plus an *n*-level correction equal number 2n, for every *n*. Version 1.0 had only checked the first 240. The proof has two steps. First, the leftover error at any depth *k* is an explicit integral,

```math
D_k(p)\,R(p)-N_k(p)=(-1)^k\,k!\int_0^1 x^p\Big(\frac{1-x^2}{1+x^2}\Big)^k\frac{dx}{1+x^2}.
```

Second, both the correction's denominators and these errors obey one simple rule that links *p* to *p* − 2. Together with the rule that builds the continued fraction, this forces the "staircase" (equal terms and levels) to follow exactly the rule that builds Lagrange's fraction, from the same starting values. A by-product: the denominators are values of Legendre polynomials at the imaginary unit, D_n(2n) = n!·(−1)ⁿ·P₂ₙ(i).

**The constant on the diagonal (Proven, 10 December 2026; tested to n = 5120).** The error of the balanced scheme is π(√2 − 1)^(4n+1) times (1 − 1/(8√2 n)). At n = 5120 the error is about 10^−7839, and the prediction holds to 5 parts in a million. **Why:** at λ = 2 the saddle sits at t = √2 − 1 and the peak of the integral at x² = √2 − 1. Taking both expansions one order further gives (√2 − 1)⁴ per step, the prefactor π(√2 − 1), and the correction −1/(8√2 *n*). These three values are checked exactly with computer algebra ([kerala_proofs.py](https://github.com/nihalunfc/nprime/blob/main/nprime/kerala_proofs.py)).

![Line chart with a logarithmic horizontal axis from n = 10 to n = 5120. Orange dots for n times one minus the ratio of the error to π(√2−1)^(4n+1) rise from 0.0858 and level off at 0.08838, just under a dashed line at 1/(8√2) = 0.08839.](/n-prime/kerala/k03_diagonal.jpg)

**One test failed.** At fixed *p*, the error should be close to Γ((p+1)/2)²/(2^(p+1)(k+½)^p). It holds to 3 parts in 10 million at p = 3.7, 9.1 and 17.5, but at p = 0.37 the even and odd depths still differ by 0.9% at k = 20,000, more than the 0.1% we allowed in advance. A second, slowly fading term is to blame. We report it as a failure.

## 3. Madhava's idea applied to the primes

Euler showed that π/4 = 3/4 · 5/4 · 7/8 · 11/12 · 13/12 · 17/16 · … , one factor per odd prime. Stopping at a prime *x* leaves an error, and Madhava's question is what to add. Theory (the Riemann hypothesis for this product's L-function plus a standard independence assumption) says the error is, on average,

```math
c(x)=-\tfrac12E_1\!\left(\tfrac12\log x\right)\approx-\frac{1}{\sqrt{x}\,\log x},
```

pulled up and down by the zeros of the L-function with a spread V = 0.1556 that we compute exactly. The cause is the same as Chebyshev's bias: primes that leave remainder 3 when divided by 4 tend to run ahead.

![Line chart with logarithmic horizontal axis from 1,000 to 100 billion. A blue line, the error divided by the correction term, wanders between about −0.4 and 2.5 around an orange line at 1. A red dashed line at 0 marks where the product falls below π/4; the blue line dips under it only briefly, a handful of times.](/n-prime/kerala/k04_euler_product.jpg)

**What you see.** The true error of Euler's product divided by the predicted average error, for every *x* up to 10¹¹.

**What to notice.** It wanders around 1, as predicted (measured mean 0.992). It drops below 0, where the product falls under π/4, only 0.9% of the time.

**Why it matters.** Multiplying the product by e^c(x) brings it closer to π/4 at 88% of points and cuts the typical error from 8.1 millionths to 2.3 millionths, a Kerala-style correction for a product over primes.

**Where it breaks.** The spread is 0.191, above the limiting value 0.156: at reachable *x* the slower correction terms still matter. The result is a heuristic built on the Rubinstein–Sarnak method and may be folklore; we did not find the π/4 case written down. The 59,038 sign changes below 10¹¹ come in 33 clusters, and they do not line up with Chebyshev's race, because each zero contributes with a shifted phase.

![Histogram of the error ratio for x from 10,000 to 100 billion, peaked near 1 and slightly wider than an orange bell curve with mean 1 and variance 0.156; a red dashed line at 0 cuts off a very small left tail.](/n-prime/kerala/k05_euler_hist.jpg)

## 4. Tests fixed in advance

| Test | What | Result |
|---|---|---|
| T1 | diagonal constant at n = 2560, 5120 | pass |
| T2 | best split at budgets 1,000 and 2,001 | pass (n = 500, 1001) |
| T3 | fixed-p law at k = 20,000 | **fail** at p = 0.37, pass at 3.7, 9.1, 17.5 |
| T4 | large-p law (known) | pass |
| T5 | constant numerator 4(k!)², k ≤ 14 | pass |
| T6 | Euler product: mean 1 and spread | pass (0.992; 0.191) |
| T7 | product above π/4 at ≥ 97% of points | pass (99.14%) |
| T8 | correction helps at ≥ 80% of points | pass (87.7%) |
| T9 | speed formula Φ at five new λ | pass |

All 26 computer checks rerun with `nprime kerala --out kerala/` (about 5 minutes on four cores).

## 5. Unexpected finds

- **U1.** The Kerala and European speed-ups are the same object: the best Madhava scheme reproduces Lagrange's 1776 fraction exactly (now proven).
- **U2.** The speed formula has a one-line derivative, Φ′(λ) = arcsinh(2/λ), which is what makes the best split exactly half and half.
- **U3.** The failed test shows a second, slowly fading term at small p, which the leading formula misses.

## 6. What is next

The speed formula and the diagonal constant are now proved (above). Find the second term at small *p*. Work out the exact limiting law of the corrected Euler product, and extend it to other L-functions.

**Credits and prior work.** Rajagopal and Rangachari (1978, 1986), Hayashi, Kusuba and Yano (1990), Roy (1990), Pouvreau (2015), Krishnachandran (2024), Sarma et al. (Ganita-Yukti-Bhasa, 2008), Lagrange (1776), Rubinstein and Sarnak (1994), Lamzouri (2016). Full references are in the paper.
