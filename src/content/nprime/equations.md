---
title: "New equations"
summary: "Phase 5, the final phase of N Prime: my own candidate equations, each designed from a fault the atlas found in a classic formula, tested to large numbers, scored against the classics and drawn where it fails. First draft: four candidates, N1 to N4, with an honest label on what is new and what is not."
status: In progress
order: 7
theme: primes
date: 2026-12-06T01:28:00-05:00
updated: 2026-12-10T04:57:00-05:00
links:
  - { label: "Code and write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/CANDIDATES.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/equations/results.json" }
  - { label: "Fault atlas: why the classics fail", href: "/n-prime/results/" }
  - { label: "Proposal (H7, Section 13)", href: "/n-prime/proposal/" }
  - { label: "N Prime Bench: the test for new equations", href: "/n-prime/bench/" }
parts:
  - { name: "Fault catalogue complete", done: true }
  - { name: "First candidates designed and scored (N1–N4)", done: true }
  - { name: "Candidates drawn where they fail", done: true }
  - { name: "Wider search: general quadratics, cubics, symbolic regression", done: true, note: "Section 'A wider search': every quadratic and cubic in a large box; the best is Fung and Ruby's 45-prime quadratic, nothing beats it there. Symbolic regression is on the bench page." }
  - { name: "Principal Investigator chooses which candidates to adopt (all four kept)", done: true }
  - { name: "Benchmark for machine-learning search (N Prime Bench)", done: true }
  - { name: "Released on GitHub", done: true }
---
**Phase 5 of N Prime.** Nihal Sulaiman, Principal Investigator. First draft, 6 December 2026.

**The idea.** The [fault atlas](/n-prime/results/) showed exactly how every famous prime formula fails: Euler's polynomial starts giving composite numbers, Mills' constant skips almost every prime, Willans' formula is exact but takes forever, and the smooth counting formulas cannot follow the step-by-step count of the primes. Each failure is a design brief. This page takes four of them and asks: if we change one thing to fix that fault, how far does the fix get, and where does it break?

**The short answer.** Every candidate beats the classic it was aimed at, on the measure it was aimed at. None of them escapes its family's deeper limit, and three of the four turn out to be known mathematics rediscovered by the search. The fourth, a constant that stores the primes through their gaps (N4), is the one we could not find in the literature. **Adopted.** On 6 December 2026 the Principal Investigator kept all four candidates, N1 to N4, under these names. A fifth, **N5**, came out of the [N Prime Bench](/n-prime/bench/) the same evening: n² + n + 231,112,550,010,887, which beats N1 by 19% on numbers it never saw. It is still a candidate. A sixth, **N6** (a crystal sieve combined with the zeta zeros), came from [Primes in nature](/n-prime/nature/) and was adopted on 7 December 2026.

## Start here: words used on this page

- **Purity:** the share of a formula's outputs that are prime. 1 means every output is prime.
- **Coverage:** the share of all primes in a range that the formula produces.
- **Circular:** a formula that needs the primes to be known before it can produce them.
- **Proven / exact / empirical / known:** proven = follows from a published theorem; exact = computed with no error over the stated range; empirical = measured on a sample and could change elsewhere; known = the idea is already in the literature, and we only measure it.

**The colour key** (all figures). Cream is the classic formula or the true primes. **Blue** and **green** are the new candidates. **Orange** is a variant. **Red** marks where a formula fails.

## The scorecard

| | Candidate | Aimed at the fault of | Beats the classic | Where it fails | Status |
|---|---|---|---|---|---|
| **N1** | n² + n + 247,757 | Euler's n² + n + 41 | **24% more primes** for n below 10 million | composite already at n = 0 | exact; polynomial known |
| **N1s** | N1, skipping inputs a small prime divides | the same | purity 0.41 vs 0.26, loses no prime | still sinks like 1/ln n | exact |
| **N2** | Riemann's formula with 1,000 zeta zeros | R(x) and li(x) | error **34** at 10¹² vs 1,476 for R(x) | needs more zeros as x grows; damping did not help | formula known (1859) |
| **N3** | nearest prime to the inverse of N2 | Willans (exact but 2ⁿ steps) and Cipolla | exact **41%** of the time vs 0.3% | 289 primes off at the billionth prime | approach known |
| **N4** | gap-coded constant 0.759067099254590… | Mills' constant | every prime, **2.4–2.8× fewer digits** than the best all-primes constant | still circular | **proven** (N4u); not found in the literature we searched |

## N1. A better quadratic

![Line chart of the share of outputs that are prime, against n on a log scale. Euler's polynomial (cream) starts at 1 and falls to 0.21 by n = 10 million. N1 (blue) starts lower but stays above Euler from a few hundred on, ending near 0.26. Two sieved variants (orange, green) sit higher, the green one near 0.39. Dashed lines show the Bateman–Horn prediction, which the real curves follow closely](/n-prime/equations/e01_quadratics.jpg)

**What you see.** For each formula, the share of its outputs that are prime, in blocks of inputs from n = 10 to 10 million.

**How to read it.** Higher is better. The dashed lines are a prediction made before counting (the Bateman–Horn formula); the solid lines are the real count.

**What to notice.** Euler's polynomial is perfect up to n = 39 and then sinks. N1 is worse at the start (its very first value, 247,757 = 109 × 2,273, is not prime) but better for every block from a few hundred on, ending with 2,742,499 primes against Euler's 2,208,197. Skipping the inputs where a prime up to 1,000 divides the output (green) lifts purity to 0.41 and throws away no primes at all. The predictions match the real counts to within 0.1%.

**Why it matters.** It shows that the "magic" of Euler's polynomial is measurable: it comes from small primes being unable to divide its values, and a search can find polynomials where even more small primes are locked out.

![Histogram of the Hardy–Littlewood constant for a sample of odd A. Most A lie between 0.4 and 2.5; Euler's A = 41 sits at 3.32 near the right tail; three red dashed lines at about 4.0 to 4.1 mark the best A found, led by 247,757](/n-prime/equations/e02_search.jpg)

**How the search works.** Each of the 10 million polynomials n² + n + A gets a score, the Hardy–Littlewood constant *C*, from a quick calculation with small primes: no primality tests needed. Euler's 41 scores 3.32; the best A below 10 million scores 4.12. Only the leaders are then counted exactly.

**Where it breaks.** Every curve still falls like 1/ln n, because a larger *C* only multiplies the curve, it cannot change its shape. Goldbach proved in 1752 that no polynomial can give only primes: f(n) always divides f(n + f(n)). And a long perfect start like Euler's is only possible for six values of A (2, 3, 5, 11, 17, 41).

**Honest status.** 247,757 is already recorded as the A that gives the most primes for inputs 0 to 999 ([Prime Curios](https://t5k.org/curios/page.php/247757.html)), and [Jacobson and Williams (2003)](https://www.ams.org/mcom/2003-72-241/S0025-5718-02-01418-7/) found higher scores with A of up to 70 digits. N1 is a rediscovery. It proves the search works.

### A wider search: every quadratic and cubic in a box (10 December 2026)

We tried every quadratic an² + bn + c with 1 ≤ a ≤ 50, |b| ≤ 2,000 and |c| ≤ 20,000 (about 900 million with c prime), and every cubic with 1 ≤ a ≤ 3, |b| ≤ 30, |c| ≤ 300 and |d| ≤ 3,000. The score is the classic one: how many n = 0, 1, 2, … in a row give a prime |f(n)|, all different.

| Polynomial | Primes in a row (all different) | Share prime, n < 1,000 |
|---|---|---|
| 36n² − 810n + 2753 | **45** | 0.525 |
| 36n² − 738n + 1979 | 44 | 0.524 |
| 47n² − 1701n + 10181 (Fung–Ruby) | 43 | 0.504 |
| n² + n + 41 (Euler) | 40 | 0.581 |
| best cubic: n³ − 26n² + 291n − 1699 | 27 | 0.448 |

The winner is already known: 36n² − 810n + 2753 is Fung and Ruby's record of 45 distinct primes ([MathWorld](https://mathworld.wolfram.com/Prime-GeneratingPolynomial.html), [OEIS A050268](https://oeis.org/A050268)). The search adds that nothing in this box beats it, and that no cubic in its box gets past 27. Two more things stand out. Most of the top quadratics are the same polynomial shifted (n → n − 1 turns one into the next, losing one prime at the start), so the list holds very few truly different shapes. And the long runs do not mean more primes later: Euler's polynomial, with the shortest run of the four, has the most primes below n = 1,000, because the run measures a lucky start while the share is set by the Hardy–Littlewood constant, as in N1. *(Data: `docs/results/EQ_poly_search.json`, code `nprime/poly_search.py`. Symbolic regression on the prime count is on the [benchmark page](/n-prime/bench/).)*

## N2. Counting the primes with the zeta zeros

![Two panels for x from 2 to 60. Top: the true prime count as a white staircase, with three smooth curves hugging it. Bottom: each curve's error. The orange sharp version wobbles quickly around zero; the blue and green damped versions are smoother but swing to ±0.5 at every step](/n-prime/equations/e03_counting_small.jpg)

**What you see.** The number of primes up to x (white staircase), rebuilt from Riemann's formula using the first 100 zeros of the zeta function. Bottom panel: how far each version is from the truth.

**How to read it.** Inside the grey band, rounding the formula gives the exact count. Orange uses every zero fully ("sharp"); blue and green fade the higher zeros out ("damped"), a standard trick in signal processing.

**What to notice.** Damping makes the curve smoother but blurs every step, so it lands in the wrong half of the step more often. Over 1,500 test points up to 10⁶, the sharp version's typical error is 0.94 with 1,000 zeros; Fejér damping gives 1.29 and Gaussian 1.15. **The damping idea is rejected.**

![Log–log chart of the size of the error at x = 10³ to 10¹². li(x) (grey) climbs to 38,000; R(x) (cream) to about 1,500. Riemann's formula with 10, 100 and 1,000 zeros (orange, blue, green) sits lower, and with 1,000 zeros stays below 100 all the way to 10¹²](/n-prime/equations/e04_counting_large.jpg)

**What to notice.** Each zero buys accuracy. With 1,000 zeros the count at one trillion is off by 34, against 1,476 for Riemann's R(x) and 38,263 for Gauss's li(x). Fejér damping happens to land within 6 there, but that is luck: it loses on average.

**Where it breaks.** As x grows, the primes get closer together relative to x, and the formula needs ever more zeros to see them: roughly √x of them for an exact count, as a rough rule. Past 10¹⁰ the 1,000-zero curve stops improving.

**Honest status.** This is Riemann's own formula (1859). What is new here is only the measurement: how many zeros buy how much accuracy, and the test that rules damping out.

## N3. Finding the n-th prime without listing the ones before it

![Scatter of how many primes away each method's answer lands, for n from 10 to 660,000. Cipolla's formula (grey) drifts up to about 100 primes away. N3 with 1,000 zeros (blue) mostly sits on the bottom rows: exact or one prime off](/n-prime/equations/e05_locator.jpg)

**What you see.** Ask for the n-th prime; each dot shows how many primes away the answer landed. The bottom row is a perfect hit.

**What to notice.** Cipolla's classic formula is exact 0.3% of the time and typically 10 primes off. N3 with 1,000 zeros is exact 41% of the time and typically 1 prime off, in milliseconds. Willans' exact formula would need 2ⁿ steps: more than the atoms in the universe by the 266th prime.

**Where it breaks.** Its error is N2's error, so it grows: 3 primes off at the millionth prime, 29 at the ten-millionth, 289 at the billionth. To be exact every time it needs a final local count, which is how real n-th-prime programs already work. **Honest status:** known approach, measured here.

## N4. A constant that holds every prime in its digits

**The equation.** Start with p = 3 and x = c, where c is the constant below. Then repeat:

> next prime = p + 2 × ⌊M × x⌋, then x becomes M × x − ⌊M × x⌋

where ⌊ ⌋ means "round down" and M is a known limit on how far away the next prime can be. In N4c, M = ⌈(ln p)²⌉. Its constant begins

**c = 0.75906709925459010812921672645873050105922775982208…**

and these digits spell out 3, 5, 7, 11, 13, 17, … in order. N4u uses a proven limit on the gaps instead (Dusart 2010: beyond 396,738 there is always a prime within x/(25 (ln x)²) of x), so it is **proven to work for every prime, forever**.

![Left: digits a constant needs to produce the first n primes, log–log. Mills (red) shoots up after 7 primes. Fridman 2019 (cream) climbs to 6.7 million digits for a million primes. N4u (orange) and N4c (blue) lie lower, N4c at 2.4 million. A dashed green line, the information in the gaps, lies lowest at 1.3 million. Right: bars of the largest gap-to-limit ratio in each decade up to 10¹⁰, all between 0.30 and 0.37 apart from 0.5 for the primes 3 and 7, far below the red failure line at 1](/n-prime/equations/e06_constant.jpg)

**What you see.** Left: how many digits each constant needs to produce the first n primes. Right: how close the primes ever come to breaking N4c.

**What to notice.** Mills' famous constant needs 259 digits for just 7 primes and skips all the others. The best all-primes constant before this (Fridman and others, 2019) stores each prime in full: 6.7 million digits for the first million primes. N4 stores only the gap to the next prime, which is small, so it needs 2.4 million (N4c) or 2.8 million (N4u). Per prime, the saving keeps growing. On the right, no prime up to 10¹⁰ uses more than 37% of the room N4c allows, and the closest call known anywhere below 18 quintillion (2⁶⁴) uses 46%.

**Where it breaks.** (1) It is circular, like every prime constant: you need the primes to compute c, so it produces nothing a sieve does not already know. Its value is as a measurement of how much information the primes carry. (2) N4c could fail if, somewhere beyond 2⁶⁴, a prime gap reached twice (ln p)²; no theory predicts that, but none rules it out (N4u has no such risk). (3) No constant can use fewer digits than the information in the gaps (green dashed line), about 1.3 digits per prime here.

**Honest status.** Checked by building both constants from the first 10,002 primes and decoding them back exactly. It is a small change to Fridman et al. (2019), who use the primes themselves as the "M". The prime gap constant [OEIS A255311](https://oeis.org/A255311) writes the gaps as digits, but cannot be decoded by a formula. We did not find this construction in the literature we searched; that claim must be checked by an expert before any publication.

<details><summary>For the maths-curious</summary>

N1: C(f) = ∏<sub>p</sub> (1 − ω(p)/p)/(1 − 1/p), ω(p) = 1 + ((1 − 4A)|p) for odd p, ranked over primes ≤ 3,000 for all odd A ≤ 10⁷, re-scored to 10⁶, counted exactly for n < 10⁷ (deterministic Miller–Rabin). Prediction Σ C/ln f(n). N1s: n with p ∤ f(n) for all p ≤ B (a periodic set).

N2: π<sub>N</sub>(x) = Σ<sub>m: x<sup>1/m</sup>≥2</sub> μ(m)/m [li(x<sup>1/m</sup>) − Σ<sub>k≤K</sub> w<sub>k</sub> 2Re li(x<sup>ρ<sub>k</sub>/m</sup>) − ln 2 + ∫<sub>x<sup>1/m</sup></sub><sup>∞</sup> dt/(t(t²−1)ln t)], li(x<sup>ρ</sup>) = Ei(ρ ln x), w<sub>k</sub> = 1 (sharp), 1 − γ<sub>k</sub>/γ<sub>K+1</sub> (Fejér), exp(−2γ<sub>k</sub>²/γ<sub>K+1</sub>²) (Gaussian). Zeros from mpmath.

N3: Newton on π<sub>N</sub>(x) = n with slope 1/ln x, then nearest prime; rank error from the sieve.

N4: c = Σ<sub>n≥2</sub> h<sub>n</sub>/(M<sub>2</sub>⋯M<sub>n</sub>), h<sub>n</sub> = (p<sub>n+1</sub> − p<sub>n</sub>)/2, valid iff 0 ≤ h<sub>n</sub> < M<sub>n</sub>. N4c: M = ⌈ln² p⌉; maximal gaps below 2⁶⁴ have g/ln² p ≤ 0.9206 for p ≥ 11, so h/M ≤ 0.461. N4u: M = ⌊(1 + (p+1)/(25 ln²(p+1)))/2⌋ + 1 for p + 1 ≥ 396,738, else M = p. Digits per prime: log₁₀ M ≈ 2 log₁₀ ln p (N4c) vs log₁₀ p (Fridman).
</details>

## How a new equation is judged

- It is scored on the same harness as the classics: coverage, purity, cost and accuracy, on stated ranges.
- A claim of improvement must beat a named classic on at least one metric (hypothesis H7 in the [proposal](/n-prime/proposal/)). N1–N4 all do; that alone does not make them new.
- It is checked against the literature and the OEIS before any claim, and must not contradict a known impossibility result.
- Every equation is released on GitHub with the code that scores it: `nprime candidates --out candidates/` rebuilds every number and figure on this page in about 6 minutes.

## What comes next

1. Done (10 December 2026): the wider search over general quadratics and cubics, in section N1.
2. Symbolic regression on what N2 leaves over, to test whether anything beyond the zeta zeros is hiding there (expected: no).
3. An exact n-th-prime routine (N3 plus a local count), timed against the best software.
4. An interactive N4 decoder on this site, and a smaller proven radix from stronger gap theorems.
5. Done: all four kept. Next search work happens on the [N Prime Bench](/n-prime/bench/), which tests new equations on numbers far beyond their training data.
