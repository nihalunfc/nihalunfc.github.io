---
title: "Meaning for maths with no known use"
summary: "Phase 7M. Twelve experiments that take celebrated but 'useless' mathematics (the Monster, the Banach–Tarski rotations, primes as knots, p-adic numbers, octonions, sporadic groups, irregular primes, unprovable theorems, Ramanujan's tau) and test one physical meaning for each through emergence, networks and entropy. Three candidate-new measurements, three honest negatives, and a draft paper."
status: Live
order: 7.65
theme: physics
date: 2026-12-07T16:10:00-05:00
updated: 2026-12-10T03:42:00-05:00
links:
  - { label: "Draft paper v1.2 (PDF)", href: "/downloads/science/n-prime/Meaning-Without-Use-Paper-v1.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Meaning-Without-Use-Paper-v1.2-source.tar.gz" }
  - { label: "Code: nprime meaning (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MEANING.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/meaning/results.json" }
  - { label: "Ramanujan's open ends and maths without a known use", href: "/n-prime/ramanujan/" }
  - { label: "Where emergence begins", href: "/n-prime/emergence/" }
versions:
  - version: "1.2"
    time: 2026-12-07T18:35:00-05:00
    pdf: /downloads/science/n-prime/Meaning-Without-Use-Paper-v1.2.pdf
    changes:
      - "E9: a discrepancy rate N^(−1/2+o(1)) would imply RH for all symmetric powers of Δ (Akiyama–Tanigawa); the converse is not known, and the fitted −0.548 is read as pre-asymptotic. E1: the Monster module is within 10% of the Cardy entropy from level 1 (5% from level 18, unchanged). E6 explanation stated as an untested hypothesis. Banach–Tarski spectrum to degree 58 (max 0.8652 at ℓ = 30) and the Pythagorean pair (5 breaks, max 0.890) recomputed independently: identical. Part of the verification pass of 7 December 2026 (see /n-prime/verification-applied/)."
      - "PDF SHA-256 55887757a7b51be8bc9267dbfee22c1fc644403e3557edaa29c0119be9de700e"
      - "Source bundle SHA-256 831dc9453fb313863835825ee81ff1536afe33e180d4a0274ed88ca07219e7b7"
  - version: "1.1"
    time: 2026-12-07T16:20:00-05:00
    pdf: /downloads/science/n-prime/Meaning-Without-Use-Paper-v1.2.pdf
    changes:
      - "New E12: the Banach–Tarski rotations are 2 of the 10 generators of the norm-3 Hecke operator over Z[√2]; the full operator is Ramanujan on every degree 1–40 (max 0.582 ≤ 0.6), as theory predicts. Paper v1.1, 9 pages."
      - "PDF SHA-256 354358893bfd7d0862228aeeb2808c00f122f7b82804d46519d8ad49ec707055"
      - "Source bundle SHA-256 21efb9ce90e9aa82a8eff5c04411669102bdf7f6a8c3326f3b41d46b13bba475"
  - version: "1.0"
    time: 2026-12-07T16:10:00-05:00
    pdf: /downloads/science/n-prime/Meaning-Without-Use-Paper-v1.0.pdf
    changes:
      - "First version: 11 experiments (E1–E11), 12 computer checks (all pass), draft paper v1.0 (Nihal Vellaramkallingal Sulaiman), 8 pages."
      - "PDF SHA-256 4dd215af0c2609b79f1533d5303dd11ed75ab695c56574cefe1d06d374610603"
      - "Source bundle SHA-256 d1047a04e5a0c49864409c794a9e41c379e339d485a167fa776880d3fc556b36"
parts:
  - { name: "Monster, partitions and mock theta as thermodynamics (E1)", done: true }
  - { name: "Banach–Tarski rotations as a network, with controls (E2, E10)", done: true }
  - { name: "Primes as knots: the linking matrix, with a non-prime control (E3, E11)", done: true }
  - { name: "p-adic entropy clock, octonions, sporadic groups, irregular primes, Goodstein, Sato–Tate (E4–E9)", done: true }
  - { name: "Draft paper v1.0", done: true }
  - { name: "Find the Hecke operator behind the Banach–Tarski pair (E12)", done: true }
  - { name: "Explain why the two-rotation walk inherits the bound", done: false, state: limit, note: "Known theorems (Bourgain and Gamburd; Benoist and de Saxcé, 2016) prove that rotations with algebraic entries like these have a spectral gap, but they give no constant, so they cannot show that the gap reaches the Ramanujan value. The full Hecke operator is Ramanujan by Blasius' theorem, and nothing known passes that down to two of its ten generators" }
  - { name: "Edge deficit of quadratic-symbol matrices to n = 20,000", done: true }
---
**Phase 7M of N Prime.** Nihal Vellaramkallingal Sulaiman, Principal Investigator. 7 December 2026, 4:10 PM ET; updated 4:20 PM ET (E12). It follows [Ramanujan's open ends and maths without a known use](/n-prime/ramanujan/), which listed the structures, and asks the next question: can each of them be given a *meaning* that a measurement can confirm or refute?

**The short answer.** Yes for six of the nine structures, in the sense that each behaves measurably differently from a random object of the same size; no for three. The clearest results:

1. **The Monster becomes thermodynamics at level 18.** The number of states in the Monster's module follows the black-hole entropy formula to within 5% from level 18 on. A system of 24 free particles with the same "size" (central charge 24) needs level 11,239: about 600 times later.
2. **The Banach–Tarski rotations are an optimal mixer.** The two rotations used to "double a ball" stir the sphere as fast as theory allows (inside the Ramanujan bound) at every one of the 58 wave patterns tested. Random rotations, and even a closely related arithmetic pair, do not.
3. **Primes, read as knots, form a link that is slightly too rigid for chance.** The "linking matrix" of primes looks random in the bulk but its extreme values sit about 4% inside the random range. A control shows this comes from quadratic symbols, not from the primes themselves.

The other results are a logarithmic clock in p-adic numbers, a worse-than-random network from sporadic groups, the Sato–Tate law for Ramanujan's tau settling faster than chance, and three honest negatives (octonions, Goodstein, and structures for which no test could be built).

## Start here: four ideas used on this page

- **Onset (emergence):** a limit law, such as "entropy = Cardy's formula", is only true for large systems. The onset is the size from which it holds to within, say, 5%. The same question as on [Where emergence begins](/n-prime/emergence/).
- **Ramanujan bound (networks):** a network or a set of moves *mixes* things. There is a best possible mixing speed, set by an eigenvalue. A network that reaches it is called Ramanujan. Random networks almost reach it.
- **Entropy as a clock (time):** a process that spreads produces entropy. How entropy grows with time tells you what kind of clock the process keeps, as in [entropy-based time](/n-prime/entropic-time/).
- **Null model:** every result is compared with a random object of the same size. A structure "means" something only where it differs from random.

**Labels.** **Proven**: a theorem. **Established**: known in the literature, re-measured here. **Empirical**: measured here, no proof. **Speculative**: an interpretation. **Negative**: the reading failed or nothing testable was found.

## Summary table

| # | Structure | Meaning tested | Result | Label |
|---|---|---|---|---|
| E1 | Monster module, partitions, mock theta | When does counting become thermodynamics? | Monster level 18; free bosons 11,239; partitions 8,030; mock theta 7,058 | Empirical (asymptotics Proven) |
| E2 | Banach–Tarski rotations | Optimal mixer on the sphere? | 0 of 58 degrees above the Ramanujan bound; random pairs 6–19 of 40 | Empirical |
| E10 | Other rotation sets (control) | Is it because the rotations are arithmetic? | LPS control passes; Pythagorean pair breaks 5 of 40 | Empirical |
| E12 | The Hecke operator behind the pair | Is the pair part of a known optimal mixer? | Yes: 2 of 10 generators of the norm-3 Hecke operator over Z[√2], which is Ramanujan (max 0.582 ≤ 0.6) | Proven by theorem, measured |
| E3 | Primes as knots | Is the link of primes random? | Bulk random, edge 4% inside random | Empirical, **unexpected** |
| E11 | Square-free integers (control) | Is the E3 edge about primes? | No: square-free gives 1.877 vs primes 1.923 | Empirical |
| E4 | p-adic numbers | What clock does p-adic diffusion keep? | Entropy grows as (1/α) ln t for every p | Established; reading Speculative |
| E5 | Octonions | Does non-associativity randomise? | Partly: coherence drops 20% per factor, far above random | Negative (no physical meaning) |
| E6 | Sporadic groups M11, M12, A8 | Good networks? | Expanders, but worse than random (10 of 12 break the bound) | Empirical |
| E7 | Irregular primes (exotic spheres) | Maximum-entropy process? | 0.3944 vs Siegel 0.3935; entropy 1.334 vs 1.336 bits | Established |
| E8 | Goodstein / large cardinals | A physical clock? | Ends after ~10^(1.2×10⁸) steps; no physical reading | Negative |
| E9 | Ramanujan's tau (Sato–Tate) | Onset of the angle law | 5% from p ≈ 2,297; decays N^-0.548 vs N^-0.503 random | Empirical |

## E1. When does a state count become thermodynamics?

A quantum system with many states has an entropy: the logarithm of how many states it has at a given energy. For two-dimensional systems with "central charge" c, Cardy's formula predicts it, `$S(n) = 2\pi\sqrt{c\,(n - c/24)/6}$`, but only for high levels n. For c = 24, Witten proposed that this is the entropy of a black hole in a three-dimensional universe whose quantum states are the **Monster module**, the structure behind monstrous moonshine. We counted states exactly (integer arithmetic to level 2,000) for the Monster (the coefficients of j(q): 196884, 21493760, …), for 1 to 24 free bosons (the partition numbers p(n) are the case c = 1) and for Ramanujan's mock theta function f(q).

![Relative error of the Cardy entropy against level](/n-prime/meaning/m01_thermal_onset.jpg)

**What you see.** Each curve is how far the true count is from Cardy's formula. Below the dotted line the formula is right to 5%.
**What to notice.** The red Monster curve is below 5% from level 18. The orange curve (24 free bosons, the same c) needs about level 11,239. Ramanujan's mock theta function behaves like a system with c = 1/4.
**Why.** The fitted correction terms are `$n^{-3/4}$` for the Monster and `$n^{-27/4}$` for free bosons, matching theory to four digits. Every "holomorphic" c = 24 theory (the Leech lattice, E8³ and the other 69 of Schellekens' list) has the same counts above level 0, so the early onset belongs to modular symmetry, and the Monster is the member with no extra currents. This is the small-size face of a 2014 result by Hartman, Keller and Stoica.
**Meaning.** If quantum gravity in three dimensions is the Monster theory, black-hole thermodynamics already holds for microstates at level 18.

## E2 and E10. The Banach–Tarski rotations stir a sphere optimally

The Banach–Tarski paradox cuts a ball into pieces and reassembles two balls. Its engine is a pair of rotations by `$\arccos\tfrac13 \approx 70.5°$` about two perpendicular axes: no sequence of them ever returns to the start (we checked all 39,365 sequences up to length 9). The paradox is called useless because the pieces cannot exist physically. We instead ask how well these rotations *mix*: apply them at random to a pattern on a sphere (a spherical harmonic of degree l) and measure how fast it fades. The best possible rate for two rotations is the Ramanujan bound `$\sqrt3/2 = 0.866$`.

![Largest eigenvalue for the Banach–Tarski pair and random rotations](/n-prime/meaning/m02_banach_tarski.jpg)

**What you see.** Blue: the Banach–Tarski pair, degree by degree. Grey: four random pairs. Red line: the best possible.
**What to notice.** Blue never crosses the line (maximum 0.8652 at degree 30, and 0 crossings up to degree 58). Random pairs cross it at 6, 9, 19 and 19 of 40 degrees. The right panel shows that the eigenvalues follow the law of a perfect tree network.

**E10, the control.** Is it because the rotations come from arithmetic? A set that is proven Ramanujan (Lubotzky–Phillips–Sarnak, p = 5) passes our test, as it must. But the **Pythagorean pair** (rotations by `$\arccos\tfrac35$`, also arithmetic) breaks the bound at 5 of 40 degrees, and moving the Banach–Tarski angle by 0.01 radian gives 3 breaks.

![Five rotation sets against the Ramanujan bound](/n-prime/meaning/m10_rotation_sets.jpg)

**E12, where the pair comes from.** The two rotations are the quaternions √2 + i and √2 + k, whose "size" (norm) is 3 in the number system Z[√2]. All quaternions of norm 3 there give 40 rotations, which together form a *Hecke operator*: a 10-way branching network on the sphere whose best possible rate is 0.6. Averaged over all 40, the largest eigenvalue is at most 0.582 on every degree from 1 to 40, so the full operator is Ramanujan, just as deep theorems (Jacquet–Langlands and the Ramanujan conjecture for Hilbert modular forms, proven by Blasius in 2006) predict. The Banach–Tarski pair is 2 of its 10 generators. What no theorem covers is why the pair *on its own* also stays under its bound, when the Pythagorean pair does not.

![The pair alone and the full Hecke operator](/n-prime/meaning/m12_hecke.jpg)

**Meaning (Empirical).** The rotations used only for a paradox are, as far as we can measure, as good a mixer as the "golden gates" used to compile quantum-computer gates. Why this pair and not the Pythagorean one is not explained. Each random step creates `$\tfrac12\ln 3 = 0.549$` nats of information (exact).

## E3 and E11. Primes as knots: a link slightly too rigid for chance

In arithmetic topology, primes behave like knots, and the Legendre symbol (q/p), +1 or −1, plays the part of how two knots are linked. We wrote the symbols for the first n primes into a table (a matrix) and compared it with a table of random ±1 signs.

![Spectral edge of the Legendre matrix vs random](/n-prime/meaning/m03_prime_links.jpg)

**What you see.** Left: the largest eigenvalue divided by `$\sqrt n$`, for primes (solid) and random tables (dashed). Right: all eigenvalues, against the semicircle law of random tables.
**What to notice.** The bulk is exactly random (semicircle). Half the pairs are "linked", and triangles balance to 1 part in 100,000. But the edge sits inside the random edge at every size: 1.920 vs 1.996 at n = 4,000 (1.923 at n = 8,000).

**E11, the control.** The same table built from square-free integers (not primes) has an even lower edge (1.877 at n = 8,000). So the rigidity belongs to quadratic symbols in general, not to the primes.

![Primes vs square-free integers](/n-prime/meaning/m11_jacobi_control.jpg)

**Meaning (Empirical, flagged as unexpected).** Read as knots, the primes form a link that is random pair by pair but a little more rigid than chance as a whole. No theorem we know predicts the edge.

**Larger sizes (10 December 2026).** The edge was followed to n = 20,000 (primes up to about 490,000), using Lanczos iteration for the extreme eigenvalues so that the 20,000 × 20,000 table fits in memory.

| n | Primes ≡ 1 (mod 4) | Square-free ≡ 1 (mod 4) | Random ±1 |
|---|---|---|---|
| 4,000 | 1.920 | 1.868 | 1.994 |
| 8,000 | 1.923 | 1.877 | – |
| 12,000 | 1.922 | 1.885 | – |
| 16,000 | 1.927 | 1.892 | – |
| 20,000 | 1.928 | 1.896 | 1.997 |

The deficit against random shrinks, but slowly: from 0.074 to 0.069 for primes over a fivefold increase in n, and faster for square-free numbers (0.126 to 0.101). A power law fitted to the prime deficit has exponent only about 0.05, which is hard to tell apart from a decay like 1/ln n. So the rigidity is real at every size we can reach, but these data cannot decide whether it survives as n grows without bound. *(Empirical; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/M13_edge_deficit.json).)*

## E4. p-adic numbers keep a logarithmic clock

In the p-adic numbers, two numbers are close when their difference is divisible by a high power of p. A random walk in this world (Vladimirov diffusion) jumps short p-adic distances fast and long ones slowly, like a landscape of valleys inside valleys.

![Entropy of p-adic diffusion against time](/n-prime/meaning/m04_padic_clock.jpg)

**What to notice.** Entropy grows as `$S(t) = \tfrac1\alpha \ln t$` + constant for every prime p tested (2, 3, 5, 7): slopes 0.985–0.989 for α = 1 and 0.500–0.508 for α = 2. Ordinary diffusion along a line gives 1/2.
**Meaning.** The exponent is known (spectral dimension 2/α). The new reading: a hierarchy keeps time on a logarithmic scale, the "aging" clock of glasses and folding proteins, for which p-adic models were proposed. In the language of [entropy-based time](/n-prime/entropic-time/), each tick takes e times longer than the last.

## E5–E9 in brief

![Octonion bracketing](/n-prime/meaning/m05_octonions.jpg)

**E5 Octonions (Negative).** Multiplying n octonions in every possible bracketing order gives different answers. The spread grows by about 20% per factor, but the answers stay far more alike than independent ones (coherence 0.16 vs 0.008 at n = 11). No physical meaning survived.

![Sporadic-group networks](/n-prime/meaning/m06_group_networks.jpg)

**E6 Sporadic groups as networks (Empirical).** Networks built from the Mathieu groups M11 and M12 and from A8 with two random generators are good expanders, but worse than random networks of the same size: 10 of 12 break the Ramanujan bound, random ones sit on it.

![Irregular primes vs Poisson](/n-prime/meaning/m07_irregular.jpg)

**E7 Irregular primes (Established).** The primes that divide Bernoulli numbers also count exotic spheres. Among the 781 primes up to 6,000, 39.44% are irregular, against Siegel's 39.35%; their pattern has the maximum entropy a Poisson law allows.

![Goodstein sequence](/n-prime/meaning/m08_goodstein.jpg)

**E8 Goodstein (Negative).** The Goodstein sequence from 4 ends after about `$10^{1.2\times10^8}$` steps, and ordinary arithmetic cannot prove that it ends. We found no physical clock this time scale measures.

![Sato–Tate onset for tau](/n-prime/meaning/m09_sato_tate.jpg)

**E9 Sato–Tate for Ramanujan's tau (Empirical).** We computed τ(n) exactly to 60,000. The angles of τ(p) settle to the Sato–Tate law to within 5% from p ≈ 2,297, and faster than independent random samples (error falls as `$N^{-0.548}$` vs `$N^{-0.503}$`). A rate near `$N^{-1/2}$` is equivalent to the Riemann hypothesis for a whole family of L-functions, so the data are consistent with it.

## The pattern

- **Arithmetic often beats randomness, but not always.** The Banach–Tarski pair, the quadratic-symbol matrices and tau's angles all sit on the *ordered* side of their random comparison. Random rotations and random sporadic-group networks sit on the *disordered* side. The Pythagorean pair is an arithmetic exception, so this is a tendency in four of five cases, not a law.
- **Symmetry brings thermodynamics early.** Modular symmetry makes the Monster's state count thermal 600 times earlier than free particles with the same size.
- **Hierarchy gives logarithmic time.** p-adic structure turns diffusion into a log-time clock.

## What is new, and what is not

No new theorems are claimed. Candidate-new measurements (no prior report found in a literature search, December 2026): the thermal onset level of the Monster module against free bosons; the Ramanujan property of the Banach–Tarski pair to degree 58 and its failure for the Pythagorean pair; the edge deficit of quadratic-symbol matrices over primes and square-free integers. The rest re-measures known results (Cardy asymptotics, spectral dimension of p-adic diffusion, Siegel's heuristic, Sato–Tate) and is labelled so. Exotic 4-space, the smooth 4-D Poincaré conjecture, Calabi–Yau manifolds and Kervaire invariant one manifolds got no testable meaning in this pass. Geometric shapes (polytopes, tilings, packings) are studied separately.

Key references: Cardy (1986); Witten (2007); Hartman, Keller & Stoica (2014); Świerczkowski (1958); Lubotzky, Phillips & Sarnak (1986); Gamburd, Jakobson & Sarnak (1999); Bourgain & Gamburd (2008); Parzanchevski & Sarnak (2018); Morishita, *Knots and Primes* (2012); Vladimirov, Volovich & Zelenov (1994); Avetisov et al. (1999); Breuillard, Green, Guralnick & Tao (2015); Siegel (1964); Hart, Harvey & Ong (2017); Kirby & Paris (1982); Barnet-Lamb, Geraghty, Harris & Taylor (2011); Akiyama & Tanigawa (1999). Full list in the paper.

## Paper

**Draft v1.1:** *Meaning for mathematics without a known use: emergence onset, spectral gaps and entropy clocks in nine structures*, Nihal Vellaramkallingal Sulaiman (Independent Researcher), 9 pages. [PDF](/downloads/science/n-prime/Meaning-Without-Use-Paper-v1.1.pdf) · [LaTeX source](/downloads/science/n-prime/Meaning-Without-Use-Paper-v1.1-source.tar.gz) · earlier [v1.0](/downloads/science/n-prime/Meaning-Without-Use-Paper-v1.0.pdf). Suggested arXiv category: math.NT, cross-list math-ph and hep-th. Listed on [Publications](/publications/) as a draft.

## Reproduce

```
pip install git+https://github.com/nihalunfc/nprime
nprime meaning --out meaning/      # about 6 minutes on 4 cores; --quick 15 s
```

Every figure on this page and every number in the table come from that command; `results.json` holds them all.
