---
title: "Constants and primes"
summary: "Phase 6. Do the universal constants (π, e, φ, γ, the fine-structure constant, the proton/electron mass ratio and more) connect to each other, and do the primes take part? A map of every proven link, the physical laws that join the measured constants under stated conditions, and a brute-force search of 123 formula families scored against random numbers so that coincidence cannot pass as discovery."
status: In progress
order: 6.5
theme: primes
date: 2026-12-06T14:07:00-05:00
updated: 2026-12-10T04:02:00-05:00
links:
  - { label: "Code: nprime constants (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/CONSTANTS.md" }
  - { label: "Explore the interactive map", href: "/n-prime/constants-map/" }
  - { label: "All numbers (JSON)", href: "/n-prime/constants/results.json" }
  - { label: "Seeing primes: π, e, γ from the primes", href: "/n-prime/seeing/" }
  - { label: "Where the primes enter physics (K5 catalogue)", href: "/n-prime/zeta-physics/" }
parts:
  - { name: "Catalogue: 10 maths, 5 prime-defined, 12 physical constants", done: true }
  - { name: "Every proven link through the primes checked to 10⁸", done: true }
  - { name: "Formula search (123 tests) against a random-number baseline", done: true }
  - { name: "Constants that change with energy (running couplings)", done: true }
  - { name: "Primes inside the digits and continued fractions", done: true }
  - { name: "Search over sums and nested formulas (larger null run)", done: true }
  - { name: "More conditions: temperature, density, gravity (Planck scale)", done: true }
  - { name: "Interactive constants map", done: true }
---
**Phase 6 of N Prime**, added to the proposal in v1.1. Nihal Sulaiman, Principal Investigator. Started 6 December 2026. It runs alongside the other phases: its number marks when it was added.

**The question.** Constants such as π or the strength of electricity are called universal, but each one holds only under certain conditions. This phase maps how the constants connect where they meet, tries every combination of one or more of them, and asks whether the primes, the building blocks of all whole numbers, take part in any of those connections.

**The short answer.** Yes, but only in a few precise, proven ways. The primes build π, *e*, γ, ζ(3) and several other constants through products and sums that are theorems. One of those constants, ζ(3), then turns up inside a measured property of the electron. (The full list of laws that contain prime-built numbers, from blackbody light to superconductors, is on [Where the primes enter physics](/n-prime/zeta-physics/).) Beyond that, every "connection" a computer search finds between the physical constants is the kind that random numbers produce just as often. We show both, side by side, and say which is which.

## Start here: five words used on this page

- **Constant:** a number that stays the same, such as π = 3.14159… (any circle's distance round divided by its width).
- **Dimensionless:** a constant with no units. The speed of light is 299,792,458 metres per second, but change metres to feet and the digits change, so its digits mean nothing. A ratio such as "the proton is 1,836.15 times heavier than the electron" stays the same in any units. Only dimensionless constants can carry a real pattern, so only they are tested here.
- **Proven:** shown true by a mathematical proof, for every case, forever.
- **Numerology:** finding a formula that matches a number, without any reason why. With enough formulas to try, you can always find one.
- **p-value:** the chance that pure luck would give a result at least this good. Small (below 0.05) means luck is a poor explanation.

**The colour key.** Cream is the primes and constants defined by primes. **Blue** is pure mathematics. **Green** is measured physics. **Orange** is a condition (such as energy) that makes a constant change. **Red** is numerology that fails the test.

## 1. The map of connections

![A network of constants. Mathematical constants (blue circles) on the left, prime constants (cream) around a central PRIMES node, physical constants (green) on the right. Cream lines from PRIMES reach π, e, γ, φ, ζ(2), ζ(3) and Catalan's G. Green lines join ζ(3), ln 2 and π to the electron's magnetic anomaly aₑ, and aₑ to α. Orange lines join an Energy node to α, αs and sin²θ. Red dashed lines mark numerology: 6π⁵ for μ, 4π³+π²+π for α, 3/(2α) for the muon mass.](/n-prime/constants/c01_network.jpg)

**What you see.** Every constant studied, as a circle. A line joins two constants when something links them. The colour of the line says what kind of link it is.

**How to read it.** Cream lines from the big PRIMES circle are theorems where the primes build the constant (for example, a product over all primes equals π²/6). Blue lines are proven identities that do not need primes (*e*<sup>iπ</sup> = −1). Green lines are laws of physics. Orange lines go to a condition: the constant's value depends on it. Red dashed lines are famous formulas that match a constant by luck.

**What to notice.** The primes connect to almost all of mathematics' famous constants, but to physics through only one door: ζ(3) (and π, ln 2) inside the electron's magnetism. The physical constants are linked to each other by laws, and to energy, but to π only by red, dashed numerology. Feigenbaum's δ (from chaos theory) has no known link to anything here.

**Explore it.** The [interactive constants map](/n-prime/constants-map/) lets you click every circle and line, filter by kind of link, and move energy and temperature sliders.

**Why it matters.** It separates what is known from what is wished for. Every line on this map is either a theorem, a tested law, or a failed claim, and the rest of this page shows the test for each.

**Where it breaks.** A map can only show links someone has found. A missing line means "no link known", not "no link exists".

## 2. How the primes build π, e and γ

![Error curves on a log–log chart, all falling as more primes are used: products over primes approaching π²/6, ζ(3), π/4, Catalan's G, e^−γ, e, the twin-prime constant and the Landau–Ramanujan constant](/n-prime/constants/c02_products.jpg)

**What you see.** Ten recipes that use every prime up to some limit *x*. Each line shows how far the recipe's answer is from a famous constant, as *x* grows from 10 to 100 million.

**How to read it.** Down is better. A line that keeps falling means the recipe really does approach the constant. The steeper the line, the faster it gets there.

**What to notice.** Every line falls. Using all primes below 100 million: the product of *p*²/(*p*² − 1) gives π²/6 to 10 decimal places; the product for ζ(3) to 13; multiplying the primes together and taking the *x*-th root gives *e* to 4 places. The squarefree numbers (numbers no square divides) make up 60.79291% of numbers below 10 million, and 6/π² = 60.79271%.

**Why it matters.** These are real, proven connections: Euler (1737), Mertens (1874), the prime number theorem (1896). They are why π and *e* turn up in questions about primes at all. The [Seeing primes](/n-prime/seeing/) page draws the same idea in pictures.

**Where it breaks.** Some recipes are slow. The route to *e* is still 1 part in 10,000 off at 100 million, and the product for π/4 wobbles because primes alternate between 4*k* + 1 and 4*k* + 3. And every one of these links goes from the primes to the constant: none lets you get the primes back out of π.

<details><summary>For the maths-curious</summary>

Euler product ζ(*s*) = ∏<sub>*p*</sub> (1 − *p*<sup>−*s*</sup>)<sup>−1</sup> with ζ(2) = π²/6; *L*(1, χ₄) = ∏(1 − χ₄(*p*)/*p*)<sup>−1</sup> = π/4 (conditionally convergent); *L*(2, χ₄) = *G*. Mertens: ln *x* ∏<sub>*p*≤*x*</sub>(1 − 1/*p*) → *e*<sup>−γ</sup>; Σ<sub>*p*≤*x*</sub> 1/*p* − ln ln *x* → *M* = γ + Σ[ln(1 − 1/*p*) + 1/*p*]. PNT: θ(*x*)/*x* → 1, so (*x*#)<sup>1/*x*</sup> → *e*. The golden ratio enters through Lucas's law: for every prime *p* ≠ 2, 5, *p* divides the Fibonacci number *F*(*p* − (5|*p*)), where *F*(*n*) = (φ<sup>*n*</sup> − (−φ)<sup>−*n*</sup>)/√5. Checked here for all 2,260 primes below 20,000, no exceptions.
</details>

## 3. The big test: can formulas connect the physical constants?

![A grid with 21 constants as rows and 6 sets of building blocks as columns. Each cell gives the best formula's error. Only the row for ζ(2) is lit up blue and ticked, in five columns; every physical constant's row stays dark](/n-prime/constants/c03_heatmap.jpg)

**What you see.** The computer tried millions of formulas for each constant: a small fraction (like 6/7) times powers of π, *e*, φ, γ, √2, √3, ζ(3), ln 2, or of the primes 2 to 13. Each cell shows how close the best formula came. A lit-up, ticked cell means the match is too good to be luck.

**How to read it.** Rows are the constants we tried to explain. Green rows are measured physics, blue rows are maths, cream rows are constants defined by primes. Columns are the building blocks allowed.

**What to notice.** Only one row lights up: ζ(2) = π²/6, which is a theorem, so the method works. **No physical constant lights up.** The best formula for the fine-structure constant gets within 9 parts in 100 million, which sounds impressive, but random numbers of the same size get formulas that close about 3% of the time. Before correcting for the number of tests, 5 of the 118 non-theorem tests looked "significant", and chance alone predicts about 6.

**Why it matters.** This is the look-elsewhere effect. Try 123 tests and about 1 in 20 will look special by luck. The correction (Holm's method) raises the bar to account for every test tried, and only the proven identity clears it.

**Where it breaks.** The search only tries products of powers. It misses ζ(4) = π⁴/90 because 90 is bigger than the largest fraction allowed (12): a search can only find what its building blocks can say.

<details><summary>For the maths-curious</summary>

Formulas: (*p*/*q*)·∏ *b*<sub>*i*</sub><sup>*e*<sub>*i*</sub></sup>, *p*, *q* ≤ 12, six alphabets up to 10.7 million formulas. Score: best relative error, floored at the measurement's relative uncertainty. Null: 20,000 numbers drawn log-uniformly within ±½ decade of the target; p = share that get a fit at least as close (Poisson estimate below 10 hits). Holm correction over 123 tests. Constants from CODATA 2022 and PDG 2024. Full table in the [results file](https://github.com/nihalunfc/nprime/blob/main/docs/results/P6_constants.md).
</details>

### Sums and nested formulas (10 December 2026)

A second search allowed sums and differences of two products, m₁ ± m₂, built from π, *e*, φ, 2 and 3 with powers up to ±2 and small fractions up to 4/4: 161 million values in all. Square roots, cube roots and reciprocals of such sums were covered by also matching each target's square, cube and inverse, so every target had four tests (84 tests in all), each against 20,000 random look-alike numbers, with Holm's correction.

Only four tests passed: ζ(2) = π²/6 (found as a sum and as a reciprocal) and the two planted controls, π²/6 + 1 and *e* − φ, each found exactly. **No physical constant passed.** The best sum for 1/α comes within 6 parts in 100 million, yet 24% of random numbers of the same size get as close. (For large targets such as 1/α³ the space has no values that big, so those tests cannot pass.) Larger formula spaces make near-misses cheaper, not rarer. *(Measured; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/K3_sums.json).)*

## 4. Why "137 equals a formula in π" means nothing

![Two histograms. Left: for 20,000 random numbers near 137, how close the best formula gets; the real 1/α sits inside the left tail, not beyond it. Right: the same for the proton/electron mass ratio, which sits well inside the random spread. A dashed line far to the left marks the measurement precision](/n-prime/constants/c04_baseline.jpg)

**What you see.** For 1/α ≈ 137.036 (left) and the proton/electron mass ratio ≈ 1836.15 (right): blue bars are 20,000 random numbers of the same size, and how well 10.7 million formulas fit each one. The green line is the real constant. The dashed orange line is how precisely the constant is measured.

**How to read it.** If the green line sat far to the left of all the blue, the real constant would be special. It does not: it sits inside the blue.

**What to notice.** The famous formulas fail anyway. Lenz noticed in 1951 that the proton/electron mass ratio is close to 6π⁵ (1836.118 vs 1836.153). Today's measurement is so precise that 6π⁵ is 1.1 million standard deviations away. Wyler's 1969 formula for α is 4,000 standard deviations off; Eddington's "exactly 137" is 1.7 million.

**Why it matters.** A real law has to keep matching as measurements improve. Numerology matches only until the next decimal place.

**Where it breaks.** This test says "no evidence", which is not the same as "proof that no formula exists". A theory that *predicts* a constant, as quantum electrodynamics predicts the electron's magnetism (next section), is evidence of a stronger kind.

## 5. Where the primes really reach physics

![Bar chart, log scale: the sizes of the pieces that add up to the electron's magnetic anomaly aₑ. 1 loop (α/2π) is largest; 2 loops (containing π², ln 2 and ζ(3)) and 3 loops (ζ(3), ζ(5)) are cream; then 4 loops, 5 loops, and a small orange bar for muons, taus, hadrons and weak effects. The sum matches the measured value to 0.2 times its uncertainty](/n-prime/constants/c07_qed.jpg)

**What you see.** The electron is a tiny magnet, slightly stronger than the simplest theory says. The extra part, *a*<sub>e</sub> ≈ 0.00116, is computed as a sum of pieces, each about 1,000 times smaller than the last.

**How to read it.** Each bar is one piece. Cream bars are pieces whose exact formula contains ζ(3) = 1.202…, which is the product over all primes of *p*³/(*p*³ − 1).

**What to notice.** Adding the pieces gives 0.00115965218050; the measurement is 0.00115965218046. They agree to within a fifth of the measurement's uncertainty.

**Why it matters.** This is the one place on the map where a product over the primes sits inside a tested law of nature. The primes do not appear because nature "uses" primes: ζ(3) appears because of the shape of a two-loop integral in quantum field theory, and ζ(3) happens to be an Euler product.

**Where it breaks.** The value of α used here comes partly from this same measurement, so the agreement is a consistency check, not an independent test.

## 6. Universal, under conditions: constants that change

![Left: 1/α falling from 137.036 at low energy to about 128 at the Z boson mass (91 GeV). Right: the inverse strengths of the three forces (hypercharge, weak, strong) against energy up to 10^19 GeV: they approach each other near 10^13 to 10^17 GeV but never meet at one point](/n-prime/constants/c05_running.jpg)

**What you see.** Left: the strength of electricity (as 1/α) at different collision energies. Right: the strengths of the three forces of the Standard Model as energy rises towards the Big Bang scale.

**How to read it.** Higher energy means looking at shorter distances. Each line shows the constant's value there.

**What to notice.** "137" is the value at everyday energies only. At the Z boson's energy, 1/α is about 128. The three forces get close at around 10<sup>14</sup> GeV but are still 3.7 apart: they do not meet at one point.

**Why it matters.** This makes "universal, under conditions" exact. The constants mingle where energies are high: electricity and the weak force merge into one electroweak force near 100 GeV, which is why sin²θ and the W/Z mass ratio are tied (*m*<sub>W</sub>/*m*<sub>Z</sub> = cos θ). Any formula claiming to "explain 137" has to say which energy it means.

**Where it breaks.** The right chart uses the simplest (one-loop) running and no new particles. Whether the forces unify with new physics (such as supersymmetry) is an open question.

### Other conditions: temperature, density and gravity (10 December 2026)

![The inverse strengths of the three forces and of gravity against energy. Gravity's line falls steeply and crosses the three force lines between 10^18.2 and 10^18.3 GeV. Dotted lines mark the electroweak epoch and the Planck temperature](/n-prime/constants/c09_conditions.jpg)

Temperature and density act through the same running. A hot plasma probes couplings at about 2π times its temperature, and dense quark matter at about its quark chemical potential. Gravity has a strength too, α<sub>G</sub> = (E/E<sub>Planck</sub>)², tiny at everyday energies and equal to 1 at the Planck energy, 1.22 × 10<sup>19</sup> GeV.

| Condition | Scale probed | What changes |
|---|---|---|
| Room temperature, centre of the Sun | 10<sup>−10</sup> to 10<sup>−5</sup> GeV | nothing measurable: 1/α = 137.036; α<sub>G</sub> ≈ 10<sup>−58</sup> to 10<sup>−49</sup> |
| QCD crossover (156 MeV), quark–gluon plasma at the LHC (300 MeV) | 1 to 2 GeV | α<sub>s</sub> ≈ 0.36 and 0.27 (one-loop): strong but no longer confining |
| Neutron-star core (quark chemical potential ≈ 0.45 GeV) | 0.45 GeV | α<sub>s</sub> is not perturbative here: no reliable value from running alone |
| Electroweak epoch (160 GeV) | 1 TeV | 1/α<sub>1,2,3</sub> = 57.5, 30.8, 11.1 |
| Planck temperature (1.4 × 10<sup>32</sup> K) | 7.7 × 10<sup>19</sup> GeV | gravity is the strongest force (α<sub>G</sub> ≈ 39) |

**What to notice.** Gravity does not meet the three forces at one point either: it crosses the strong, weak and hypercharge lines at 10<sup>18.24</sup>, 10<sup>18.24</sup> and 10<sup>18.32</sup> GeV, about 2 × 10<sup>18</sup> GeV, one sixth of the Planck energy. *(Established physics, one-loop estimates; code `nprime.constants_conditions`.)*

## 7. Are the primes hiding in the digits?

![Left: bars for the share of continued-fraction terms that are prime, for π, e, φ, γ, ζ(3), ln 2, √2, Catalan's G and the cube root of 2, with a dashed line at the typical 36.6%. e, φ and √2 are red and far from the line; the rest sit on it. Right: the number of prime prefixes (3, 31, 314159, …) in the first 500 digits of each constant, around the 3 expected for random digits](/n-prime/constants/c06_cf_digits.jpg)

**What you see.** Left: every number can be written as a chain of whole numbers called a continued fraction (π = 3 + 1/(7 + 1/(15 + …))). The bars show what share of those whole numbers are prime. Right: how many of the leading pieces of each constant's digits are prime numbers (for π: 3, 31, 314159 and a 38-digit one).

**How to read it.** The dashed lines show what a typical random number gives. Bars near the line mean "nothing special".

**What to notice.** π, γ, ζ(3), ln 2, Catalan's G and ∛2 sit right on the line. Three constants are far off, and each for a reason that has nothing to do with primes: φ's chain is 1, 1, 1, … (no primes at all), √2's is 2, 2, 2, … (all prime), and *e*'s follows the pattern 1, 2*k*, 1. Prime prefixes appear about as often as in random digits.

**Why it matters.** It rules out a popular idea: that the primes are "encoded" in the digits of π or *e*. They are not, as far as 3,000 terms and 500 digits can tell.

**Where it breaks.** Nobody has proved that π's digits are random (π is not even proved to be "normal"). This is evidence, not proof.

## What phase 6 found

1. **Real:** the primes build π, *e*, γ, ζ(2), ζ(3), Catalan's G and the golden ratio's Fibonacci numbers through proven theorems. All ten recipes were checked to 100 million.
2. **Real:** one of those, ζ(3), sits inside a measured property of the electron, through quantum electrodynamics.
3. **Real:** the physical constants change with energy, and some of them (α, sin²θ, the W/Z mass ratio) merge into one law at high energy.
4. **Not real:** every formula that "connects" the physical constants to π, *e*, φ or the primes is matched just as well by random numbers. The famous ones are excluded by today's measurements.

**Done since:** the search over sums and nested formulas (section 3) and the other conditions (section 6). This phase is part of the [proposal](/n-prime/proposal/) from v1.1 and the [roadmap](/n-prime/roadmap/) from v1.1 (track K).

All figures are made by the open tool [`nprime`](https://github.com/nihalunfc/nprime) with `nprime constants` (about 15 seconds). CC BY 4.0: free to use with credit to Nihal Sulaiman, N Prime, nihalsulaiman.com.
