---
title: "The Clay Millennium problems, with data"
summary: "Four of the seven Millennium Prize problems, probed with real data and simulations: the Birch and Swinnerton-Dyer conjecture on all 1.28 million elliptic curves below conductor 200,000, P vs NP through random 3-SAT and factoring written as a puzzle, the Yang-Mills mass gap on small lattices, and the Hodge conjecture by exact counting. Nothing here solves any of them. What it does is reproduce the known evidence from scratch, add a few new measurements, and record honestly what did not work."
status: In progress
order: 6.75
theme: clay
date: 2026-12-07T16:56:00-05:00
updated: 2026-12-07T18:35:00-05:00
links:
  - { label: "Paper draft (PDF)", href: "/downloads/science/n-prime/Clay-Data-Paper-v1.1.pdf" }
  - { label: "Code and technical write-ups (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/docs/research" }
  - { label: "All numbers (JSON)", href: "/n-prime/clay/results.json" }
  - { label: "The Hodge census (deeper Hodge study)", href: "/n-prime/hodge/" }
  - { label: "Why primes resist a formula", href: "/n-prime/resist/" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "BSD: own point counts and L-values, checked against 1.28 million curves", done: true }
  - { name: "BSD: Sha statistics, Goldfeld's √2 constant, rank from primes, murmuration onset", done: true }
  - { name: "P vs NP: 3-SAT threshold, easy-hard-easy, solution entropy, factoring as SAT", done: true }
  - { name: "Yang-Mills: SU(2) glueball gap in 2+1D, U(1) gap vs no gap in 4D", done: true }
  - { name: "Hodge: exact counts on Fermat varieties (cross-check of the Hodge census)", done: true }
  - { name: "Riemann and Navier-Stokes (separate studies)", done: true, note: "Done as their own studies: /n-prime/zero-entropy/, /n-prime/zero-clock/ and /n-prime/navier-stokes/" }
versions:
  - version: "1.1"
    time: 2026-12-07T18:35:00-05:00
    pdf: /downloads/science/n-prime/Clay-Data-Paper-v1.1.pdf
    changes:
      - "Hodge: the residual fourfold characters counted by 144(m − 5) are Aoki's standard characters, and the conjecture for these fourfolds is known (da Silva Jr. for gcd(m,6) = 1, m ≤ 100; Jumagulov 2026 for every odd m ≤ 199); the count is what is new. Fermat-surface degrees listed exactly; semiprime SAT rate compared with study C1; the Sha square check and the entropy bound described as consistency checks. Rank census, Delaunay shares, U(1) photon energies re-derived; unchanged. Part of the verification pass of 7 December 2026 (see /n-prime/verification-applied/)."
      - "PDF SHA-256 e01c1b2101909fcabdd253e2b0310bea60663eb8955035d99ccaec6903269be5"
      - "Source bundle SHA-256 6a3b8f226313004f0cd9dd585a2ec7ab90c47d480520f5977ec7d40fb699035f"
---
**Clay problem track of N Prime.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First version, 7 December 2026.

**The question.** The Clay Mathematics Institute named seven Millennium Prize problems in 2000. One is solved (Poincaré, Perelman 2003). Riemann and Navier-Stokes have their own studies in this project. This page takes the other four and asks: what can data and simulation honestly say about each one today?

**The short answer.** No computer can prove any of them, and nothing here claims to. But each one makes predictions that can be checked, and each check either holds or fails in a way you can see. All four held up wherever we looked. Along the way the data gave a few things we had not seen measured before: how many curves you need before "murmurations" appear (about 400), how far prime counts alone get you in reading a curve's rank (about 63%, then a wall), that the √2 in Goldfeld's constant really is visible in the data, and an exact pattern in the Hodge classes of Fermat fourfolds.

## Start here: words used on this page

- **Elliptic curve:** an equation like y² + y = x³ − x² − 10x − 20. Its rational points form a group; the **rank** is how many independent points of infinite order it has.
- **N_p, a_p:** the number of solutions of the curve when you only keep remainders after dividing by a prime p, and its deviation a_p = p + 1 − N_p.
- **L-function L(E,s):** one function built from all the a_p. BSD says its behaviour at s = 1 encodes the rank and the size of a mysterious group Sha.
- **SAT:** a puzzle of on/off switches and rules. Checking an answer is quick; finding one may not be. P vs NP asks whether that gap is real.
- **Mass gap:** the lightest particle a force field can make has a mass above zero. For the strong force this is why its effects are short-range.
- **Hodge class:** a special kind of shape-measurement on a complex geometric space; the conjecture says each is built from actual curves and surfaces inside it.
- **Proven / exact / empirical / reproduction / open:** a published theorem; computed here with no error; measured on a seeded sample; our measurement of a known published result; nobody knows.

**The colour key.** Blue, orange, green and red are the four groups compared in each figure (for curves: rank 0, 1, 2, 3). Grey is reference or chance. A dashed red line is a prediction that the data is tested against.

## 1. Birch and Swinnerton-Dyer: 1.28 million curves

Data: John Cremona's tables of **every** elliptic curve over the rationals with conductor below 200,000 (1,282,361 curves in 876,914 isogeny classes). On top of the tables we count points ourselves, so the main checks are independent.

### 1a. How common each rank is

![Two panels. Left: share of isogeny classes of rank 0, 1, 2 and 3 in 20 conductor bins up to 200,000. Rank 1 is about half, rank 0 about 38 percent, rank 2 grows from a few percent to about 13 percent, rank 3 stays near zero. Right: average rank rises to about 0.78, far above the dashed red line at 0.5](/n-prime/clay/b01_rank_census.jpg)

**Reproduction.** Average rank 0.745 overall and 0.779 in the last bin, while the leading conjecture says it should settle at 1/2 with rank 2 eventually vanishing. The data are still moving the "wrong" way at this size, as Bektemirov, Mazur, Stein and Watkins found in 2007. This is a known tension between data and theory, not a contradiction: the limit is about conductors far larger than any table.

### 1b. Our L-values match the table to 15 digits

![Left: scatter of our L-values against Cremona's for 300 rank-0 and 300 rank-1 curves, all on the diagonal. Right: histogram of relative differences, all between 10 to the minus 16 and 10 to the minus 14](/n-prime/clay/b02_lvalue_check.jpg)

**Exact.** For 600 random curves we counted points modulo every prime up to 20,000 (2.7 million counts, every one inside Hasse's bound), built the L-series and summed it. The worst disagreement with the published value is 4.7 × 10⁻¹⁵. The left-hand side of BSD is reproduced from scratch.

### 1c. The BSD formula gives a perfect square every time

![Left: histogram of how far the BSD quotient is from a whole number: all within 10 to the minus 5, most within 10 to the minus 12. Right: bar chart of the non-trivial Sha sizes, at square roots 2, 3, 4 up to 75, falling steeply](/n-prime/clay/b03_bsd_quotient.jpg)

**Exact over the table.** Put the measured numbers into BSD's formula and solve for #Sha. On all 1,282,361 curves the answer is a whole number, and it is always a **perfect square** (1, 4, 9, … up to 5625 = 75²). BSD itself does not say "square"; that comes from a separate theorem (Cassels) that only works if Sha is finite. Seeing both agree on a million curves is strong evidence, not a proof.

### 1d. How often Sha is non-trivial

![Two panels, log scale. Share of curves with p squared dividing Sha for p = 2, 3, 5, 7 across conductor, for rank 0 (left) and rank 1 (right). Every curve sits far below its dotted Delaunay limit and is still rising](/n-prime/clay/b04_sha_stats.jpg)

**Empirical, and a negative result.** Delaunay's heuristic predicts, for example, that 58% of rank-0 curves eventually have an even-sized Sha. The table shows 12%, still rising. The gap is larger for bigger primes (21%, 11%, 3%, 1% of the predicted value for p = 2, 3, 5, 7), because Sha cannot yet be large at these conductors. **This test cannot fail at this size**, so it says little either way. We keep it because it shows where the heuristic is not yet testable.

### 1e. The original picture, and the √2

![Many lines, one per curve, plotting the log of the product of N_p over p for primes up to x against log log x. Blue rank-0 lines stay flat or fall, orange rank-1 lines rise with slope about 1, green rank 2 about 2, red rank 3 about 3](/n-prime/clay/b05_euler_products.jpg)

**Reproduction.** This is the plot that led Birch and Swinnerton-Dyer to their conjecture in the 1960s, redone with our own counts. A curve with more rational points has more points modulo every prime, and the product of N_p/p grows like (log x) to the power of the rank.

![Left: for each rank, the median ratio of the partial product to Goldfeld's predicted constant, against x. All four medians end near zero, between minus 0.1 and plus 0.12; a grey dashed line at minus 0.35 marks where they would sit without the square root of 2. Right: percentage of curves whose rank is read correctly from the slope, rising from 37 percent at x = 100 to a plateau of 63 percent at x = 10,000 and 20,000](/n-prime/clay/b06_sqrt2_test.jpg)

**Empirical, new as a large-sample check as far as we know.** Goldfeld proved in 1982 that *if* the product behaves like C (log x)^r, then the Riemann hypothesis holds for that curve and C = √2 · e^{rγ} · r! / L^{(r)}(1). The √2 is surprising: it comes from the squares of primes. On 1,200 curves (300 per rank) the median log-ratio to Goldfeld's constant is −0.08, +0.12, −0.02, −0.05 for ranks 0 to 3. Without the √2 the ratios would be +0.27 to +0.47; without e^{rγ} up to +1.7. The data pick out the theorem's constant, √2 included. Each single curve still wobbles by about ±0.35, so this supports the constant but does not measure it better than about 10%.

### 1f. Can you read the rank from primes alone?

![Histograms of fitted slopes for true ranks 0, 1, 2, 3. They cluster near 0 (but shifted to minus 0.5), 1.3, 2.0 and 3.4, with wide overlaps](/n-prime/clay/b07_rank_readout.jpg)

**Empirical, new observation.** Using primes up to 20,000, the rounded slope gives the right rank for only **63%** of curves, and the accuracy stops improving after about x = 3,000. Rank 0 is the hardest and is pulled low. The approach to the true slope is controlled by the zeros of the L-function close to the centre, and it improves only like 1/log x. This is why BSD is tested through L-values and not raw point counts.

### 1g. Murmurations, and when they appear

![Left: average of a_p over root p against p over N for all 20,728 classes with conductor 5,000 to 10,000, split by rank; rank 0 and rank 1 oscillate as mirror images, crossing zero near 0.11, 0.31, 0.67 and 1.11. Right: signal to noise of the even-odd gap against the number of curves averaged, crossing the red 3-sigma line at about 400 curves](/n-prime/clay/b08_murmurations.jpg)

**Reproduction plus an empirical onset.** In 2022 He, Lee, Oliver and Pozdnyakov found that averaged a_p values swing in waves like a flock of starlings, with opposite signs for even and odd rank; Zubrilina proved the analogue for modular forms in 2023. We computed 36 million a_p values for every class with 5,000 ≤ N < 10,000 and see the same waves. **New:** the pattern needs about **400 curves** before it stands 3σ above the noise (signal-to-noise 0.6 at 25 curves, 3.9 at 400, 8.3 at 3,200). No single curve shows it. It is a property of the crowd, the same "emergence at a scale" seen in the project's [emergence study](/n-prime/emergence/).

## 2. P vs NP: where hard puzzles live

P vs NP asks whether every problem whose answer is quick to check is also quick to solve. Measurements on one solver can never settle it. They can show where hardness lives.

![P(SAT) against clause density for n = 25, 50, 100, 200: each curve drops from 1 to 0, sharper for larger n, crossing one half near 4.3](/n-prime/clay/s01.jpg)

**Reproduction.** Random 3-SAT formulas switch from almost always solvable to almost never as the ratio of rules to switches passes about 4.27. Our 50% points drift down to it (4.59, 4.40, 4.31, 4.28 for n = 25 to 200), and the width of the switch shrinks like n^{−0.67}, giving the known small-size exponent ν ≈ 1.5 (Kirkpatrick and Selman 1994).

![Median solver work against clause density for four sizes: a peak just above 4.3 that grows quickly with n](/n-prime/clay/s03.jpg)

**Reproduction.** The solver struggles most right at the switch. At α = 4.26 work grows like e^{0.043n} (doubling every 16 variables); far below the switch it grows only like n^{0.85}.

![Exact entropy per variable of solution sets for small formulas, below the proven average bound ln 2 plus alpha ln 7/8](/n-prime/clay/s05.jpg)

**Exact.** We counted every solution of formulas with up to 24 variables. The typical number of solutions is below the proven average, and the gap grows with α: hard formulas are the ones whose solutions are thinning out. Fewer solutions means more work (Spearman ρ = −0.66 between log solutions and solver work at α = 4.2).

![Left: solver work to factor numbers written as a multiplication circuit puzzle, for primes and semiprimes from 8 to 34 bits, rising exponentially. Right: seconds for the SAT proof that a number is prime against Miller-Rabin, a gap of five orders of magnitude at 34 bits](/n-prime/clay/s07.jpg)

**Empirical, linked to primes.** Write "find p × q = N" as a SAT puzzle. When N is prime, the solver must prove there are no factors: its work doubles every **2.0 bits**. For balanced semiprimes it doubles every 2.8 bits. Yet primality is in P (AKS 2002): Miller–Rabin answers in 40 microseconds what the SAT proof takes 10 seconds to do at 34 bits. Encoding throws the structure away. This is the same lesson as on [Why primes resist a formula](/n-prime/resist/): the hardness of a question depends on how you ask it, and the open problem is whether some questions are hard however you ask.

## 3. Yang-Mills: is there a mass gap?

The Clay problem asks for a mathematically rigorous quantum Yang-Mills theory in four dimensions with a positive mass gap. Physicists have computed the gap numerically for decades. We rebuilt a small version from scratch.

![Effective glueball mass against time separation for SU(2) in 2+1 dimensions at three couplings, flat plateaus well above zero](/n-prime/clay/y03.jpg)

**Reproduction.** In SU(2) gauge theory in 2+1 dimensions (heat-bath and over-relaxation on 12³ to 20³ lattices), the lightest "glueball" has mass m/√σ = 4.64 ± 0.18, 4.82 ± 0.12, 4.80 ± 0.09 at β = 5, 6, 7.5, in string-tension units. Teper's 1998 continuum value is 4.718 ± 0.043. The ratio does not drift towards zero as the lattice gets finer: the gap is there.

![Left: lightest energy against one over box size for compact U(1) in 4D. In the Coulomb phase the points fall on the free massless photon line and head to zero; in the confined phase they stay near 3.5 to 3.8. Right: correlators: slow decay without a gap, fast decay with one](/n-prime/clay/y06.jpg)

**Reproduction: a gap is not automatic.** Compact U(1) in 4D (electromagnetism on a lattice) has two phases with a jump near β ≈ 1.01. In the Coulomb phase the lightest energy follows the free massless photon exactly (1.347, 0.958, 0.753, 0.620 against 1.317, 0.962, 0.748, 0.609 for L = 4 to 10): **no gap**. In the confined phase it stays near 3.5 to 3.8. The Clay problem asks to prove that non-abelian SU(N) is always of the second kind.

![Signal to noise of the glueball correlator against time separation, and the gap estimate against number of measurements](/n-prime/clay/y09.jpg)

**Empirical.** The gap signal is visible only to about 3 lattice steps before noise wins, and needs about 160 measurements to stand 3σ above zero. Our √σ/g² extrapolates 9% below Teper's continuum value because our lattices are coarse (flagged in the write-up).

## 4. Hodge: exact counts on Fermat varieties

The [Hodge census](/n-prime/hodge/) is the main Hodge study in this project. As an independent cross-check we counted Hodge classes on Fermat surfaces and fourfolds x₀^m + … = 0 with separate code.

![Bar chart, log scale: for each degree m up to 150, the number of Hodge characters on the Fermat fourfold not reached by simple reductions. Every prime degree is zero. Composite degrees coprime to 6 (green) are either zero or sit exactly on a dashed line 144 times (m minus 5). Degrees divisible by 2 or 3 (orange) are irregular](/n-prime/clay/h06.jpg)

**Reproduction.** Hodge numbers of hypersurfaces (K3: 1, 20, 1; quintic threefold: h^{2,1} = 101; cubic fourfold: 1, 21, 1) and Picard numbers of Fermat surfaces (7, 20, 37, 86, 91, … for m = 3 to 13) all match the literature. For every **prime** degree m, every Hodge class on the Fermat fourfold is built from pairs, so the Hodge conjecture holds there (Shioda 1979, Ran 1980).

**New observation (exact count, not a proof).** For all 66 degrees m ≤ 199 coprime to 6, the number of Hodge characters on the Fermat fourfold that are not reached by one-step reductions (pairs, a pair plus a surface class, or a split into two halves) is exactly **144(m − 5) when 5 divides m (m > 5), and 0 otherwise**. The [Hodge census](/n-prime/hodge/) has since explained this count: each such class is an explicit coset pattern, 144 = 6!/5, the lower bound is proven, and it extends to (p+1)!(m − p)/p for every prime p ≥ 5, with equality in all 108 cases tested up to degree 255. These classes are not counterexamples: the Hodge conjecture is proven for m = 25 (Aoki), and a 2021 preprint announces it for all m coprime to 6. They mark where simple constructions stop. The deeper analysis of where they stop is on the [Hodge census](/n-prime/hodge/) page.

## What did not work

- **Sha statistics** cannot test Delaunay's heuristic below conductor 200,000 (1d).
- **Extrapolating Goldfeld's constant** in 1/log x is unstable; only the plateau level is meaningful (1e).
- **Primes alone** read the rank of a curve only 63% of the time, and more primes stop helping early (1f).
- **SAT with a default solver** solved "3 × prime" instantly at every size; that is a solver habit (it tries small factors first), not insight.
- **Coarse lattices** give √σ/g² 9% low; a real continuum limit needs much finer lattices than one core allows.

## What this does not say

None of the four problems is closer to a proof because of this page. BSD is proven only for rank 0 and 1 (Gross–Zagier, Kolyvagin). P vs NP cannot be settled by measuring one algorithm. A lattice gap is not a rigorous four-dimensional construction. Hodge is known only in special families. What the page adds is a reproducible, open, from-scratch version of the evidence, with a few new measurements on top.

**Reproduce:** `pip install -e .` in [nprime](https://github.com/nihalunfc/nprime), then `nprime clay --out clay/` (about 35 minutes; `--quick` in about a minute). The BSD part downloads Cremona's tables (about 130 MB) to a local cache. Technical write-ups: [BSD](https://github.com/nihalunfc/nprime/blob/main/docs/research/CLAY_BSD.md), [P vs NP](https://github.com/nihalunfc/nprime/blob/main/docs/research/CLAY_SAT.md), [Yang-Mills](https://github.com/nihalunfc/nprime/blob/main/docs/research/CLAY_YM.md), [Hodge](https://github.com/nihalunfc/nprime/blob/main/docs/research/CLAY_HODGE.md).
