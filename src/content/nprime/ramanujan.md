---
title: "Ramanujan's open ends, and maths without a known use"
summary: "Phase 7. Every Ramanujan result we could find that was left unproven, incomplete or unexplained, with its status today (proven, open, wrong, or hanging on the Riemann hypothesis) and whether anyone knows why it holds. Then the pure mathematics that exists with no known use (exotic spheres, exotic 4-space, the Monster, moonshine, E8), asking which could have physical or prime meaning. 47 entries, 56 computer checks, all pass."
status: Live
order: 7.6
theme: indian
date: 2026-12-07T00:10:00-05:00
updated: 2026-12-10T05:29:00-05:00
links:
  - { label: "Code: nprime ramanujan (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/RAMANUJAN.md" }
  - { label: "All entries and check results (JSON)", href: "/n-prime/ramanujan/catalogue.json" }
  - { label: "Where the primes enter physics", href: "/n-prime/zeta-physics/" }
  - { label: "Survey of prime research", href: "/n-prime/survey/" }
  - { label: "Paper draft v1.1: six open problems (PDF)", href: "/downloads/science/n-prime/Ramanujan-Open-Problems-Paper-v1.1.pdf" }
  - { label: "Open-problem run results (JSON)", href: "/n-prime/ramanujan/open.json" }
versions:
  - version: "1.1"
    time: 2026-12-07T15:50:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Ramanujan-v1.1.pdf
    changes:
      - "New section 12: the six open problems pushed by computer (exact tau to 8 million, zeros of L(Delta, s), Robin to 10^(7.7 x 10^7), Brocard to 10^9, parity to 2 x 10^7), random-model tests, and a paper draft."
      - "PDF SHA-256 7799f50bdaa9ea5584d34fec03d0a5f7bdd46ffde2a5e2c7ba93c79938bd3e4f"
  - version: "1.0"
    time: 2026-12-07T00:10:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Ramanujan-v1.0.pdf
    changes:
      - "First version: 33 Ramanujan items, 14 structures without a known use, 3 unexpected finds, 56 numerical checks."
      - "PDF SHA-256 2863c9e5941a916ce82e7a15b9c54397a15d85e03ae16cc116eafa29081038e3"
parts:
  - { name: "Ramanujan catalogue: 33 items with status and 'why'", done: true }
  - { name: "Structures with no known use: 14, with physics and prime links", done: true }
  - { name: "56 computer checks (all pass)", done: true }
  - { name: "Unexpected finds, incl. a measured onset of emergence", done: true }
  - { name: "The six open problems pushed by computer, with a paper draft", done: true }
  - { name: "Page-by-page audit of entries Berndt marks unproven", done: false, state: limit, note: "Berndt's Notebooks Parts I-V and Andrews-Berndt's Lost Notebook I-V are printed Springer volumes with no open text; an entry-by-entry audit needs the books in hand. The open items that matter most are covered on this page" }
  - { name: "Same emergence-onset test on prime data (gaps, Sato–Tate)", done: true, note: "Section 6: Sato–Tate reaches 5% at 168 primes, as random draws do; the gap law has no onset at any fixed height." }
---
**Phase 7.** Nihal Sulaiman, Principal Investigator. Compiled 7 December 2026.

**The short answer.** Ramanujan left about 3,900 results without proof. A century of work (Berndt's five volumes on the notebooks, 1985–1998, and Andrews and Berndt's five on the lost notebook, 2005–2018) has now proved nearly all of them. What is still open is mostly the *questions his work raised*: whether his tau function ever hits zero, whether infinitely many primes are "special" for it, and a statement from the half of his 1915 paper that was cut to save paper, which turned out to be equivalent to the Riemann hypothesis. Where Ramanujan was plainly wrong, it was about counting primes: he did not know about the zeros of the zeta function, which control exactly those errors.

The second half looks at maths that exists with no known use. The honest finding: the only *proven* bridges from these structures to the primes all pass through one door, the Bernoulli numbers and modular forms, and the same prime, **691**, from Ramanujan's tau function, turns up in exotic 23-dimensional spheres and in the densest packing of balls in 24 dimensions. The only *measured* physical appearance is E8, seen in a magnet in 2010.

Ramanujan graphs (networks built from primes) and the link between zeta zeros and nuclear energy levels are covered in the phase on deriving primes from nature, so they are only listed here.

## Start here: five ideas used on this page

- **Partition:** a way to write a number as a sum. 4 = 4 = 3+1 = 2+2 = 2+1+1 = 1+1+1+1, so p(4) = 5.
- **Tau function τ(n):** the numbers in Ramanujan's 1916 series q(1−q)²⁴(1−q²)²⁴… = q − 24q² + 252q³ − … . They behave as if built from the primes.
- **Riemann hypothesis (RH):** the unproved claim that all the zeta function's zeros lie on one line. GRH is the same for related functions. Some results here are proved *only if* RH or GRH is true.
- **Manifold:** a shape that looks flat close up, like the Earth's surface. A sphere can be "smooth" in more than one way; the odd ones are called exotic.
- **Emergence:** a pattern that only appears when many parts act together, like temperature from many molecules.

**Status labels.** **Proven**: an accepted published proof. **Proven if RH/GRH**: proved only assuming the hypothesis. **Open**: no proof, no counterexample. **False**: wrong as Ramanujan wrote it. **Vague**: too loose to be true or false. Every entry also says whether anyone knows *why* it holds. Physics links carry the project's labels: **law** (tested by experiment), **theory** (no experiment yet), **model** (a solvable toy), **speculative**.

## 1. Where Ramanujan stands today

![A grid of coloured tiles, one per Ramanujan item, grouped by area (partitions, tau, mock theta, q-series, notebooks, primes, quadratic forms, diophantine, pi, arithmetic, analysis, graphs, geometry). Most tiles are green (proven). Orange tiles (open) are R04, R08, R10, R32, R18 and R21. Red tiles (false) are R02 and R17. Blue tiles (proven if RH or GRH holds) are R16 and R20. One grey tile (vague) is R31.](/n-prime/ramanujan/r07_status.jpg)

**What you see.** Every Ramanujan item in the catalogue below as one tile, in rows by subject.

**How to read it.** Green is proven. Orange is still open. Red means Ramanujan's statement was wrong. Blue means proven only if the Riemann hypothesis (or its general form) is true.

**What to notice.** Almost everything open is about the tau function or the primes. Both red tiles are about primes or prime powers.

**Why it matters.** It answers "is Ramanujan's work unfinished?" with a count: mostly no, and the unfinished part is exactly where primes come in.

**Where it breaks.** We list the items that matter most and every one we could check; Berndt's volumes contain a small number of further entries marked unproven or incorrect that we have not yet audited page by page.

## 2. Partitions: congruences that needed 70 years for a reason

![Three grids of 40 rows. In each, the cells where p(n) is divisible by 5, 7 or 11 are lit. In every grid exactly one column is lit from top to bottom: column 4 for 5, column 5 for 7, column 6 for 11. The other cells are lit irregularly.](/n-prime/ramanujan/r01_partition_congruences.jpg)

**What you see.** The number of partitions p(n), laid out in rows of 5, 7 and 11. A lit cell means p(n) is divisible by that prime.

**How to read it.** Each column is one remainder. A full column means "always divisible" for every n in that column.

**What to notice.** One column is always full: p(5n+4), p(7n+5) and p(11n+6). We checked every n up to one million, and also the square versions (25, 49, 121). We also checked every prime from 13 to 31: none has a full column, which is what Ahlgren and Boylan proved in 2003.

**Why it matters.** These are Ramanujan's most famous unexplained facts. He proved 5 and 7; the reason was found much later.

**Where it breaks.** Ramanujan also claimed the same for every power of 7. It fails: p(243) is not divisible by 343 (Chowla 1934), and our check confirms it.

![Three bar charts. For 5 and 7, orange bars (rank) and green bars (crank) are all the same height. For 11, the green crank bars are all 338, but the orange rank bars vary from 332 to 344.](/n-prime/ramanujan/r02_rank_crank.jpg)

**What you see.** All partitions of 14, 19 and 28, sorted into piles by two numbers you can compute from a partition: Dyson's **rank** (largest part minus number of parts) and the **crank** (Andrews and Garvan, 1988).

**How to read it.** Equal bars mean the piles are the same size, which forces p(n) to be divisible.

**What to notice.** The rank gives equal piles for 5 and 7 but not 11 (344, 344, 340, …). The crank gives equal piles for all three. This is the "why" Ramanujan never had.

**Why it matters.** It shows how an unexplained pattern became explained: by finding a hidden statistic that splits the objects fairly.

**Where it breaks.** Equal piles explain these three primes only. Ono (2000) proved congruences for every prime from 5 on, but in far more complicated patterns with no simple pile-splitting known.

## 3. The tau function: proven bounds, open questions

![Left: about 2,262 blue dots, τ(p)/p^5.5 for primes up to 20,000, all between two red lines at +2 and −2. Right: a histogram of angles between 0 and π, shaped like a hump, closely following an orange curve (2/π)sin²θ.](/n-prime/ramanujan/r03_tau.jpg)

**What you see.** Left: the tau function at each prime, scaled. Right: the same values turned into angles, as a histogram.

**How to read it.** On the left, Ramanujan guessed no dot ever leaves the band between the red lines. On the right, the orange curve is the predicted shape.

**What to notice.** No dot leaves the band (Deligne proved this in 1974, using the deepest geometry of his time). The angles follow the sin² law (Kolmogorov–Smirnov p = 0.68; proved in 2011).

**Why it matters.** Ramanujan's guesses about τ(p) turned out to be facts about every prime, and needed some of the 20th century's biggest theorems.

**Where it breaks.** Still **open**: does τ(n) ever equal 0? (Lehmer's question; no zero below 8.2 × 10²³.) Are there infinitely many primes with τ(p) divisible by p? Only six are known: 2, 3, 5, 7, 2411 and 7,758,337,633. Our run finds the first five, which is all there are below 20,000.

## 4. Ramanujan and the primes: one wrong, one open, one proven

![Left: dots for record values of σ(n)/(n log log n), from n = 30 to 10 million, against a red line at 1.781. A few dots before 5,040 are above the line; every dot after 5,040 is below it. Right: an orange line for R_n / p_2n falling from about 1.5 toward 1.07 as n grows to 20,000.](/n-prime/ramanujan/r04_robin_rprimes.jpg)

**What you see.** Left: a test from Ramanujan's suppressed 1915 manuscript. Right: Ramanujan primes compared with ordinary primes.

**How to read it.** Left: if any dot after n = 5,040 ever rises above the red line, the Riemann hypothesis is false (Robin 1984). Right: the line shows the n-th Ramanujan prime divided by the 2n-th prime.

**What to notice.** Every dot from 5,041 to 10 million stays under the line. Ramanujan primes (2, 11, 17, 29, 41, …), from his 1919 proof that there is always a prime between x and 2x, sit about 7% above the 2n-th prime by n = 20,000.

**Why it matters.** The part of Ramanujan's paper that the London Mathematical Society cut for paper shortage in wartime 1915 contains, in disguise, an equivalent of the Riemann hypothesis. It was printed only in 1997.

**Where it breaks.** Ramanujan also wrote that π(x)² < (e x / log x) π(x/e) "for large x". We found it fails at 1,684,504 of the primes below 200 million, and using exact prime counts it still fails at 38,358,837,677 and holds at 38,358,837,683. It is proved true beyond about 7.9 × 10¹⁸ (2024 preprint), and true beyond 3.8 × 10¹⁰ only if RH holds. His 1913 claim that his formula R(x) counts primes with a tiny error is **false**: the error reaches +327,052 at 10¹⁶ and changes sign.

## 5. Mock theta functions, and Ramanujan's prime inside topology

![Left: green dots, the ratio of a mock theta coefficient to Ramanujan's formula, starting at 1.0035 at n = 50 and settling on 1.0000 by n = 300. Right: bars for the number of exotic spheres in dimensions 7 to 39, on a log scale, with the bar for dimension 23 in red labelled 691, and others labelled 3617, 43867 and 283, 617.](/n-prime/ramanujan/r05_mock_exotic.jpg)

**What you see.** Left: Ramanujan's last-letter guess (1920) for the size of the coefficients of his mock theta function f(q), compared with the real values. Right: how many exotic spheres exist in each dimension (one part of the count, called bP).

**How to read it.** Left: 1.0 means his formula is exact. Right: taller bars mean more exotic spheres; the labels are the large primes inside each count.

**What to notice.** By n = 800 his formula is right to 8 digits (his asymptotic was proved by Dragonette in 1952; the exact formula by Bringmann and Ono in 2006). On the right, the count for 23-dimensional spheres is 1,448,424,448 = 2¹⁰ × 2,047 × **691**: the same prime as in Ramanujan's τ(n) ≡ σ₁₁(n) (mod 691).

**Why it matters.** Mock theta functions had no definition anyone could use for 82 years (until Zwegers, 2002). Today they count black-hole states in string theory (a **theory** link, not tested). The 691 coincidence is not a coincidence: both come from the Bernoulli number B₁₂ = −691/2730.

**Where it breaks.** The black-hole link is inside string theory, which has no experimental test. The topology link is proven maths, with no known physical use.

## 6. Unexpected: an emergent law whose onset you can measure

nihal asked us to keep anything new and unexpected, even if it has nothing to do with primes, and wondered at what scale emergent behaviour begins. This one has nothing to do with primes.

![Left: staircase outlines of random partitions of 10, 100, 10,000 and 1,000,000, shrunk to the same size, closing in on a white dashed curve. Right: on log–log axes, the gap between the staircase and the curve falls in a straight line from 0.80 at n = 10 to 0.022 at n = 10 million, crossing a dotted 5% line near one million.](/n-prime/ramanujan/r06_emergence.jpg)

**What you see.** Left: random partitions drawn as staircases (a part of size k is a row of k boxes) and shrunk by √n. Right: how far each staircase is from the smooth curve e^(−πx/√6) + e^(−πy/√6) = 1.

**How to read it.** Left: the bigger n is, the closer the staircase hugs the dashed curve. Right: each point is the average of 24 random partitions; down means closer.

**What to notice.** The curve is invisible at n = 10, rough at 10,000, and within 5% of the staircase at about one million. The distance falls as n^−0.24, close to the theoretical n^−1/4.

**Why it matters.** This is an emergent law (Vershik, 1996), like temperature or a crystal shape: it does not exist for one partition, only for huge ones. Here the onset has a formula: to make the shape twice as sharp, you need 16 times more parts. That gives one concrete answer to "at what scale does a new phenomenon appear": it depends on how sharp you need it, through a power law you can measure.

**Where it breaks.** The 5% threshold is our choice; another threshold moves the onset by the same power law. We used a fast sampler whose size wanders slightly around n; the scaling is unaffected.

### The same test on two laws of the primes (10 December 2026)

The partition shape has an onset: a size beyond which the limit law is within 5%. We asked the same of two limit laws of the primes, with the same yardstick (the largest gap between the measured and the limiting distribution, the Kolmogorov distance) and the same 5% line.

**Sato–Tate (proven, 2011).** For the elliptic curve y² + y = x³ − x, counting its points modulo each prime p gives an angle θ_p, and these angles follow the law (2/π) sin²θ. Over the 25,995 primes from 3 to 300,000 (leaving out 37, where the curve is singular) the distance falls as N^−0.55 and stays below 5% from N = 168 primes on. Random angles drawn from the same law do the same: the distance falls as N^−0.57, and over 200 random runs the onset has median 307 and 5% quantile 168. So the primes sit at the early edge of chance, but not outside it. The final distance, 0.0044 at 25,995 primes, is inside the random band (median 0.0050). *(Measured.)* Here the emergent law behaves like a law of large numbers, and its onset is set by sample size alone.

**Prime gaps (conjectured: Gallagher, under Hardy–Littlewood).** Gaps divided by log p should follow the exponential law. They do not reach it. For two million consecutive primes from 10⁹ the distance stays at 0.124 however many gaps are used (slope −0.004 against N), while exponential random numbers fall as N^−0.50 and cross 5% at 584. The distance is set by the height, not the sample: 0.142, 0.144, 0.124, 0.107 and 0.093 at 10⁵, 10⁷, 10⁹, 10¹¹ and 10¹³ (200,000 gaps each). Two things hold it up: gaps are even, so the measured law is a staircase with steps of 2/log p, and the Hardy–Littlewood corrections that favour multiples of 6 shrink only like 1/log p. Extrapolating the last three heights, the 5% line would be crossed only near 10²⁹. *(Measured; the extrapolation is a guess.)*

**What this adds.** The two laws are emergent in different ways. Sato–Tate appears once enough primes are counted, and the count needed (about 170 to 300) does not depend on where the primes are. The gap law has no onset in the number of primes at all; it appears only as the primes themselves grow, and very slowly. For the partition shape the onset was at about a million parts. *(Data: `docs/results/RA_prime_onset.json`, code `nprime/prime_onset.py`.)*

## 7. "Useless" maths and the wait for a use

![Horizontal bars, on a log scale, for 14 pieces of mathematics and the years until their first use: conic sections to planetary orbits 1,809 years, complex numbers to AC circuits 348, prime number theory to RSA 176, quaternions to 3-D graphics 142, down to Radon transform to CT scanner 54 and Ramanujan–Nagell to perfect codes 46. Ramanujan's own three (Ramanujan sums 96, mock theta 92, Ramanujan–Nagell 46) are green.](/n-prime/ramanujan/r08_lag.jpg)

**What you see.** How long each piece of "pure" mathematics waited for its first practical or physical use.

**How to read it.** Longer bar, longer wait. The scale is logarithmic, so each step is ten times longer.

**What to notice.** The waits run from 46 years to 1,809. Ramanujan's own work has already found uses: his 1918 sums now find hidden periods in signals and DNA; his 1913 equation decides which perfect error-correcting codes exist.

**Why it matters.** "No known use" has always meant "no use *yet*" for a large share of mathematics. It does not tell you which structure will be next.

**Where it breaks.** This is a hand-picked list of famous cases; maths that never found a use is not on it, so it cannot give odds.

## 8. Unexpected finds

- **U1. One Bernoulli number links three worlds** (prime-related). The prime 691 (numerator of B12) controls Ramanujan's tau congruence, the number of exotic 23-dimensional spheres, and the vector counts of the Leech lattice. All three are proven and all three trace back to the same Eisenstein series E12. The Leech constant 65520 is also the order of the image of J in stem 23, from the same B12. Known to specialists, but it is a clean example of one number governing tau-arithmetic, topology and sphere packing.
- **U2. Emergence with a measurable onset: the shape of a random partition** (not about primes). A random partition of n, drawn as a staircase and shrunk by sqrt(n), converges to the curve e^(-pi x/sqrt6) + e^(-pi y/sqrt6) = 1 (Vershik 1996). This is an emergent law (it appears only in large numbers, like temperature) with a known scale: we measure the distance to the curve against n and find the onset size where the shape is within 5% of the limit.
- **U3. Rank fails at 11, crank does not** (prime-related). Dyson's rank splits partitions into 5 and 7 equal classes but not 11; the crank does all three. A combinatorial statistic that is 'blind' to one prime and not others.

## 9. Catalogue A: Ramanujan

| ID | Result | Status | Do we know why? |
|---|---|---|---|
| R01 | Partition congruences mod 5, 7, 11 | Proven | yes |
| R02 | Congruences for every power 5^a 7^b 11^c | **False** | yes |
| R03 | Hardy-Ramanujan formula for p(n) | Proven | yes |
| R04 | Parity of p(n) (related, not Ramanujan's) | **Open** | no |
| R05 | tau(n) is multiplicative | Proven | yes |
| R06 | Ramanujan conjecture \|tau(p)\| <= 2 p^(11/2) | Proven | yes |
| R07 | Congruences of tau mod 2, 3, 5, 7, 23, 691 | Proven | yes |
| R08 | Lehmer: tau(n) is never 0 | **Open** | no |
| R09 | Distribution of tau(p): Sato-Tate | Proven | yes |
| R10 | Primes with tau(p) = 0 mod p | **Open** | no |
| R11 | Mock theta functions (last letter, 1920) | Proven | yes since 2002, after 82 years without one |
| R12 | Rogers-Ramanujan identities and continued fraction | Proven | partly |
| R13 | The lost notebook as a whole | Proven | mostly |
| R14 | The earlier notebooks | Proven | mostly |
| R15 | Ramanujan primes and Bertrand's postulate | Proven | yes |
| R16 | Ramanujan's prime-counting inequality | Proven if RH/GRH | yes |
| R17 | Ramanujan's prime-counting claims in the 1913 letter | **False** | yes |
| R18 | Highly composite numbers, the suppressed part | **Open** | yes |
| R19 | Normal number of prime factors | Proven | yes |
| R20 | x^2 + y^2 + 10 z^2 | Proven if RH/GRH | partly |
| R21 | Brocard-Ramanujan: n! + 1 = m^2 | **Open** | no |
| R22 | Ramanujan-Nagell: 2^n - 7 = x^2 | Proven | yes |
| R23 | 1729 and near-misses to Fermat x^3 + y^3 = z^3 +- 1 | Proven | yes |
| R24 | Series for 1/pi | Proven | yes |
| R25 | Class invariants and e^(pi sqrt 163) | Proven | yes |
| R26 | Ramanujan sums c_q(n) | Proven | yes |
| R27 | Ramanujan's master theorem | Proven | yes |
| R28 | 1 + 2 + 3 + ... = -1/12 | Proven | yes |
| R29 | Ramanujan graphs | Proven | yes |
| R30 | Perimeter of an ellipse | Proven | yes |
| R31 | Sums of two squares: Landau-Ramanujan | Vague | yes |
| R32 | Riemann hypothesis for L(Delta, s) | **Open** | no |
| R33 | Partitions detect the primes (2024) | Proven | yes |

### R01. Partition congruences mod 5, 7, 11

**Status: Proven.** *Source:* Paper 1919; unpublished manuscript (1921 Watson notes). *Claim:* p(5n+4) = 0 mod 5, p(7n+5) = 0 mod 7, p(11n+6) = 0 mod 11, and versions for powers of 5, 7, 11.

- **Who, when:** Ramanujan 1919 (5, 7); Watson 1938 (powers of 5, 7, corrected); Atkin 1967 (powers of 11).
- **Do we know why?** yes: Dyson's rank (1944) splits the 5 and 7 cases into equal classes; the Andrews-Garvan crank (1988) splits all three. Ahlgren-Boylan (2003): 5, 7, 11 are the only primes with congruences this simple.
- **Primes and physics:** The moduli are primes. Ono (2000) found congruences for every prime >= 5, but in complicated progressions.
- **Computer check:** group `partitions` in section 11.

### R02. Congruences for every power 5^a 7^b 11^c

**Status: False.** *Source:* Ramanujan 1919. *Claim:* p(n) = 0 mod 5^a 7^b 11^c whenever 24n = 1 mod 5^a 7^b 11^c.

- **Who, when:** Chowla 1934: p(243) is not divisible by 7^3. Watson 1938 corrected the 7-power case (7^floor((b+2)/2)).
- **Do we know why?** yes (modular forms of level 7^b)
- **Primes and physics:** Same primes 5, 7, 11.
- **Computer check:** group `partitions` in section 11.

### R03. Hardy-Ramanujan formula for p(n)

**Status: Proven.** *Source:* Hardy & Ramanujan 1918. *Claim:* p(n) ~ exp(pi sqrt(2n/3)) / (4 n sqrt 3), and an asymptotic series that gives p(n) exactly by rounding.

- **Who, when:** Hardy & Ramanujan 1918; Rademacher 1937 made the series convergent; Bruinier & Ono 2013 a finite algebraic formula.
- **Do we know why?** yes: p(n) are coefficients of 1/eta, a modular form; the circle method.
- **Primes and physics:** None directly. The same exponent is the entropy of a 1-D gas of bosons (see U2).
- **Computer check:** group `partitions` in section 11.

### R04. Parity of p(n) (related, not Ramanujan's)

**Status: Open.** *Source:* Parkin & Shanks 1967. *Claim:* p(n) is odd for half of all n.

- **Who, when:** Best known: both odd and even counts up to X are >> X^(3/4)/(log X loglog X) (Wang, arXiv 2611.10899, 2026 preprint). Density 1/2 unproven.
- **Do we know why?** no
- **Primes and physics:** None.
- **Computer check:** group `partitions` in section 11.

### R05. tau(n) is multiplicative

**Status: Proven.** *Source:* Ramanujan 1916. *Claim:* tau(mn) = tau(m) tau(n) for coprime m, n, and tau(p^(k+1)) = tau(p) tau(p^k) - p^11 tau(p^(k-1)).

- **Who, when:** Mordell 1917.
- **Do we know why?** yes: Hecke operators (1937).
- **Primes and physics:** The recursion is a product over primes: L(Delta, s) has an Euler product with tau(p).
- **Computer check:** group `tau` in section 11.

### R06. Ramanujan conjecture |tau(p)| <= 2 p^(11/2)

**Status: Proven.** *Source:* Ramanujan 1916. *Claim:* |tau(p)| <= 2 p^(11/2) for every prime p.

- **Who, when:** Deligne 1974, from his proof of the Weil conjectures.
- **Do we know why?** yes: tau(p) = p^(11/2)(a + a-bar) with |a| = 1, eigenvalues of Frobenius on a variety's cohomology.
- **Primes and physics:** A statement about every prime. The general Ramanujan-Petersson conjecture (Maass forms, GL(n)) is still OPEN; Selberg's 1/4 conjecture is open, best bound Kim-Sarnak 2003 (7/64).
- **Computer check:** group `tau` in section 11.

### R07. Congruences of tau mod 2, 3, 5, 7, 23, 691

**Status: Proven.** *Source:* Ramanujan 1916 and unpublished manuscript. *Claim:* e.g. tau(n) = sigma_11(n) mod 691; tau(n) = n sigma_3(n) mod 7; tau(n) = 0 mod 23 when n is a non-residue mod 23.

- **Who, when:** Ramanujan, Wilton, Kolberg and others; complete theory Swinnerton-Dyer 1973 and Serre.
- **Do we know why?** yes: Galois representations attached to Delta (Deligne 1969) reduce mod these 'exceptional' primes. 691 is the numerator of the Bernoulli number B12.
- **Primes and physics:** 691 reappears in the count of exotic 23-spheres (B01) and in the Leech lattice (B08).
- **Computer check:** group `tau` in section 11.

### R08. Lehmer: tau(n) is never 0

**Status: Open.** *Source:* Lehmer 1947 (on Ramanujan's function). *Claim:* tau(n) != 0 for all n.

- **Who, when:** Checked for n < 816,212,624,008,487,344,127,999 (Derickx, van Hoeij & Zeng 2013).
- **Do we know why?** no
- **Primes and physics:** Equivalent to tau(p) != 0 for every prime p.
- **Computer check:** group `tau` in section 11.

### R09. Distribution of tau(p): Sato-Tate

**Status: Proven.** *Source:* Serre's question on Ramanujan's function. *Claim:* theta_p, with tau(p) = 2 p^(11/2) cos theta_p, is distributed as (2/pi) sin^2 theta.

- **Who, when:** Barnet-Lamb, Geraghty, Harris & Taylor 2011.
- **Do we know why?** yes: symmetric power L-functions.
- **Primes and physics:** A law for the primes' angles.
- **Computer check:** group `tau` in section 11.

### R10. Primes with tau(p) = 0 mod p

**Status: Open.** *Source:* (follows Ramanujan's tau). *Claim:* Known: 2, 3, 5, 7, 2411, 7758337633. Are there infinitely many?

- **Who, when:** Nobody knows if there are infinitely many, or infinitely many 'ordinary' primes for tau.
- **Do we know why?** no
- **Primes and physics:** Directly about primes.
- **Computer check:** group `tau` in section 11.

### R11. Mock theta functions (last letter, 1920)

**Status: Proven.** *Source:* Last letter to Hardy; lost notebook. *Claim:* 17 functions that behave like theta functions near roots of unity but are not; 'mock theta conjectures' and asymptotics.

- **Who, when:** Definition made precise by Zwegers 2002 (harmonic Maass forms); mock theta conjectures Hickerson 1988; Ramanujan's asymptotic for f(q) Dragonette 1952, exact formula (Andrews-Dragonette conjecture) Bringmann & Ono 2006; 'not a theta function' Griffin, Ono & Rolen 2013.
- **Do we know why?** yes since 2002, after 82 years without one
- **Primes and physics:** Indirect. Physics: counting black-hole microstates in string theory (Dabholkar, Murthy & Zagier 2012), label THEORY (no experiment).
- **Computer check:** group `mock` in section 11.

### R12. Rogers-Ramanujan identities and continued fraction

**Status: Proven.** *Source:* 1913 letter; lost notebook. *Claim:* sum q^(n^2)/(q;q)_n = prod 1/((1-q^(5n+1))(1-q^(5n+4))); closed forms such as R(e^(-2 pi)) = sqrt((5+sqrt5)/2) - (1+sqrt5)/2.

- **Who, when:** Rogers 1894 (earlier, unknown to Ramanujan); Rogers & Ramanujan 1919; Schur 1917.
- **Do we know why?** partly: Lie-algebra and vertex-operator proofs (Lepowsky-Wilson 1984); no single 'reason' for all Ramanujan-type identities.
- **Primes and physics:** Modulus 5 (a prime). Physics: Baxter's hard-hexagon model (1980), label MODEL.
- **Computer check:** group `rr` in section 11.

### R13. The lost notebook as a whole

**Status: Proven.** *Source:* Found by Andrews 1976 at Trinity College. *Claim:* Over 600 formulas without proof.

- **Who, when:** Andrews & Berndt, five volumes, 2005-2018, prove nearly all entries. Individual entries remain open: e.g. Warnaar notes an identity on page 39 whose generalisation is open.
- **Do we know why?** mostly
- **Primes and physics:** Some entries on primes and divisor sums.

### R14. The earlier notebooks

**Status: Proven.** *Source:* Notebooks 1903-1914 (3 notebooks, ~3,250 results). *Claim:* Results stated without proof.

- **Who, when:** Berndt, Ramanujan's Notebooks Parts I-V (1985-1998): proofs or corrections for the entries; a minority were found wrong (mostly prime-counting claims, R17).
- **Do we know why?** mostly
- **Primes and physics:** Chapter on primes contains his wrong claims (R17).

### R15. Ramanujan primes and Bertrand's postulate

**Status: Proven.** *Source:* Ramanujan 1919 (short proof of Bertrand). *Claim:* pi(x) - pi(x/2) >= n for all x >= R_n; R_n = 2, 11, 17, 29, 41, ...

- **Who, when:** Ramanujan 1919; named and studied by Sondow 2009.
- **Do we know why?** yes
- **Primes and physics:** Directly about primes: R_n is about p_(2n).
- **Computer check:** group `rprimes` in section 11.

### R16. Ramanujan's prime-counting inequality

**Status: Proven if RH/GRH.** *Source:* Notebooks. *Claim:* pi(x)^2 < (e x / log x) pi(x / e) for all large x.

- **Who, when:** Under RH: true for x > 38,358,837,682 (Dudek & Platt 2016). Unconditionally: true for x >= exp(43.51) (De, arXiv 2408.02591, 2024 preprint). The range between is RH-dependent.
- **Do we know why?** yes (follows from strong error terms in the prime number theorem)
- **Primes and physics:** Directly about primes.
- **Computer check:** group `rineq` in section 11.

### R17. Ramanujan's prime-counting claims in the 1913 letter

**Status: False.** *Source:* First letter to Hardy, notebooks. *Claim:* His series R(x) gives pi(x) with a very small, bounded-looking error.

- **Who, when:** Littlewood 1914: pi(x) - li(x) changes sign infinitely often; error terms are of size sqrt(x) log x (under RH), not small. Hardy called these his main errors.
- **Do we know why?** yes: the zeros of zeta (which Ramanujan did not use) control the error.
- **Primes and physics:** Directly about primes.
- **Computer check:** group `rx` in section 11.

### R18. Highly composite numbers, the suppressed part

**Status: Open.** *Source:* Paper 1915; second half cut for paper shortage, printed 1997 (Nicolas & Robin). *Claim:* Under RH, sigma(n)/n < e^gamma log log n for superior highly composite n large.

- **Who, when:** Robin 1984: sigma(n) < e^gamma n loglog n for all n > 5040 IS EQUIVALENT to RH.
- **Do we know why?** yes (equivalence), but the statement itself is as open as RH.
- **Primes and physics:** Via RH: a statement about all primes.
- **Computer check:** group `robin` in section 11.

### R19. Normal number of prime factors

**Status: Proven.** *Source:* Hardy & Ramanujan 1917. *Claim:* Almost every n has about loglog n distinct prime factors.

- **Who, when:** Hardy & Ramanujan 1917; Erdos-Kac 1940 (Gaussian law). Started probabilistic number theory.
- **Do we know why?** yes
- **Primes and physics:** Directly about primes.
- **Computer check:** group `omega` in section 11.

### R20. x^2 + y^2 + 10 z^2

**Status: Proven if RH/GRH.** *Source:* Ramanujan 1916 (list ending with '...'). *Claim:* The odd numbers not of this form are 3, 7, 21, 31, 33, ... (list incomplete).

- **Who, when:** Jones & Pall found 679; Gupta 1941 found 2719; Galway: no others below 2e10; Ono & Soundararajan 1997: exactly 18 odd exceptions IF GRH holds. Unconditionally open.
- **Do we know why?** partly (GRH needed)
- **Primes and physics:** Through GRH and L-functions.
- **Computer check:** group `ternary` in section 11.

### R21. Brocard-Ramanujan: n! + 1 = m^2

**Status: Open.** *Source:* Brocard 1876, Ramanujan 1913. *Claim:* Only n = 4, 5, 7.

- **Who, when:** No other n below 10^9 (Berndt & Galway 2000); finitely many if the abc conjecture holds (Overholt 1993).
- **Do we know why?** no
- **Primes and physics:** Wilson-type: n! mod primes.
- **Computer check:** group `brocard` in section 11.

### R22. Ramanujan-Nagell: 2^n - 7 = x^2

**Status: Proven.** *Source:* Ramanujan 1913. *Claim:* Only n = 3, 4, 5, 7, 15.

- **Who, when:** Nagell 1948.
- **Do we know why?** yes (algebraic number theory in Q(sqrt -7))
- **Primes and physics:** Unexpected use: it decides which binary perfect error-correcting codes exist (Shapiro & Slotnick 1959).
- **Computer check:** group `nagell` in section 11.

### R23. 1729 and near-misses to Fermat x^3 + y^3 = z^3 +- 1

**Status: Proven.** *Source:* Lost notebook p. 341. *Claim:* Families like 135^3 + 138^3 = 172^3 - 1, 9^3 + 10^3 = 12^3 + 1.

- **Who, when:** Identities true; Ono & Trebat-Leder 2015 showed Ramanujan was using a K3 surface and elliptic curves of rank 1 decades before these were defined.
- **Do we know why?** yes (2015)
- **Primes and physics:** Elliptic curves mod p.
- **Computer check:** group `taxicab` in section 11.

### R24. Series for 1/pi

**Status: Proven.** *Source:* Ramanujan 1914. *Claim:* 1/pi = (2 sqrt2 / 9801) sum (4k)!(1103 + 26390k) / ((k!)^4 396^(4k)), and 16 others.

- **Who, when:** J. & P. Borwein 1987; Chudnovsky brothers 1988 (variant used for every pi record since).
- **Do we know why?** yes: modular equations and singular moduli.
- **Primes and physics:** 58 = 2*29; class number theory.
- **Computer check:** group `pi` in section 11.

### R25. Class invariants and e^(pi sqrt 163)

**Status: Proven.** *Source:* 1914 paper; notebooks. *Claim:* Tables of class invariants; e^(pi sqrt 163) is within 7.5e-13 of an integer.

- **Who, when:** Berndt, Chan & Zhang 1997 (class invariants); near-integer explained by the j-invariant and class number 1 (Heegner 1952, Baker, Stark 1967).
- **Do we know why?** yes
- **Primes and physics:** Same fact makes Euler's n^2 + n + 41 prime for n = 0..39 (163 = 4*41 - 1). Ties to N1 in phase 5.
- **Computer check:** group `heegner` in section 11.

### R26. Ramanujan sums c_q(n)

**Status: Proven.** *Source:* Ramanujan 1918. *Claim:* Arithmetic functions expand in c_q(n), e.g. sigma(n)/n = (pi^2/6) sum c_q(n)/q^2.

- **Who, when:** Ramanujan 1918.
- **Do we know why?** yes
- **Primes and physics:** c_q(n) = mu(q) when gcd(q, n) = 1. REAL USE: Ramanujan periodicity transforms in signal processing (Vaidyanathan 2014), DNA repeat detection.
- **Computer check:** group `csum` in section 11.

### R27. Ramanujan's master theorem

**Status: Proven.** *Source:* Quarterly reports 1913. *Claim:* Mellin transform of sum f(k)(-x)^k/k! is Gamma(s) f(-s).

- **Who, when:** Hardy 1920 (under growth conditions; false without them).
- **Do we know why?** yes
- **Primes and physics:** None. Use: Feynman integrals (method of brackets, Gonzalez & Moll 2010).

### R28. 1 + 2 + 3 + ... = -1/12

**Status: Proven.** *Source:* Notebooks; second letter 1913. *Claim:* The 'constant' of the series is -1/12.

- **Who, when:** As zeta(-1) by analytic continuation, or the constant term of smoothed sums (Tao 2010). Not a sum in the usual sense.
- **Do we know why?** yes
- **Primes and physics:** zeta(-1): reaches the primes only through continuation (see zeta-physics page: Casimir, strings).

### R29. Ramanujan graphs

**Status: Proven.** *Source:* Named after R06 by Lubotzky, Phillips & Sarnak 1988. *Claim:* Optimal expander graphs, built from primes p, q.

- **Who, when:** LPS 1988, Margulis 1988; every degree (bipartite) Marcus, Spielman & Srivastava 2015.
- **Do we know why?** yes
- **Primes and physics:** Built from primes. Covered in the thread 'Derive primes from natural occurrences', not repeated here.

### R30. Perimeter of an ellipse

**Status: Proven.** *Source:* Ramanujan 1914. *Claim:* P ~ pi (a+b)(1 + 3h/(10 + sqrt(4 - 3h))), h = ((a-b)/(a+b))^2.

- **Who, when:** Error ~ 3h^5/2^17 for small h (Almkvist & Berndt 1988).
- **Do we know why?** yes
- **Primes and physics:** None. Used in engineering and orbit tools.
- **Computer check:** group `ellipse` in section 11.

### R31. Sums of two squares: Landau-Ramanujan

**Status: Vague.** *Source:* First letter 1913. *Claim:* Count of n <= x that are sums of two squares ~ K x / sqrt(log x) with an integral correction, K = 0.7642...

- **Who, when:** Landau 1908 proved the main term. Ramanujan's integral form is a better approximation in practice, but his error claim was not stated precisely.
- **Do we know why?** yes (primes 3 mod 4 are the obstruction)
- **Primes and physics:** Fermat: depends on primes = 3 mod 4.
- **Computer check:** group `landau` in section 11.

### R32. Riemann hypothesis for L(Delta, s)

**Status: Open.** *Source:* Euler product with tau(p). *Claim:* All non-trivial zeros on Re s = 6.

- **Who, when:** Part of GRH. Checked numerically far up the line; no proof.
- **Do we know why?** no
- **Primes and physics:** Its Euler product runs over all primes.

### R33. Partitions detect the primes (2024)

**Status: Proven.** *Source:* Craig, van Ittersum & Ono 2024, built on MacMahon and Ramanujan-type q-series. *Claim:* n >= 2 is prime iff (3n^3 - 13n^2 + 18n - 8) M1(n) + (12n^2 - 120n + 212) M2(n) - 960 M3(n) = 0.

- **Who, when:** Craig, van Ittersum & Ono, PNAS 2024 (arXiv:2405.06451).
- **Do we know why?** yes (quasimodular forms)
- **Primes and physics:** A new exact prime test from partition counts. Not fast, but a genuinely different route to primes.
- **Computer check:** group `macmahon` in section 11.


## 10. Catalogue B: mathematics without a known use

| ID | Structure | Known use | Proven prime link? |
|---|---|---|---|
| B01 | Exotic spheres | none known in engineering | yes |
| B02 | Exotic R^4 | none known | no |
| B03 | Smooth 4-D Poincare conjecture | none | no |
| B04 | Kervaire invariant one manifolds | none known | no |
| B05 | Homotopy groups of spheres | none direct | yes |
| B06 | Monster group and monstrous moonshine | none known | yes |
| B07 | Mathieu and umbral moonshine | none known | indirect |
| B08 | E8 lattice and Leech lattice | REAL: error-correcting codes (Golay code), quantisation; E8 seen in experiment in the magnet CoNb2O6 (Coldea et al., Science 2010), label LAW. | yes |
| B09 | Calabi-Yau manifolds | none outside physics/maths | yes |
| B10 | p-adic numbers and adeles | REAL: computer algebra (Hensel lifting), some cryptanalysis. | yes |
| B11 | Banach-Tarski paradox | none | no |
| B12 | Large cardinals | none | no |
| B13 | Primes as knots (arithmetic topology) | none yet | analogy |
| B14 | Quaternions and octonions | REAL for quaternions (3-D rotation in graphics, spacecraft); octonions none proven | no |

### B01. Exotic spheres

*1956 (Milnor).* Spheres that are the same shape topologically but not smoothly: 28 kinds of 7-sphere.

- **Known use:** none known in engineering
- **Physics:** Witten 1985 used them in gravitational anomalies (THEORY).
- **Prime link:** PROVEN: the count bP_(4k) contains the numerator of the Bernoulli number B_2k/k, so irregular primes enter topology. For 23-spheres the prime is 691, Ramanujan's tau prime.
- **Status:** exists, classified (Kervaire-Milnor 1963) except a few dimensions

### B02. Exotic R^4

*1982-87 (Freedman, Donaldson, Taubes).* Uncountably many smooth structures on ordinary 4-dimensional space; no other dimension has any.

- **Known use:** none known
- **Physics:** Brans 1994, Asselmeyer-Maluga & Krol: exotic smoothness could act as a source of gravity or dark matter (SPECULATIVE, untested). Our spacetime is 4-D, the one dimension where this happens; nobody knows why.
- **Prime link:** none known
- **Status:** proven to exist; no explicit global description

### B03. Smooth 4-D Poincare conjecture

*open.* Is every smooth homotopy 4-sphere the standard one?

- **Known use:** none
- **Physics:** none
- **Prime link:** none
- **Status:** OPEN (the only dimension left)

### B04. Kervaire invariant one manifolds

*1960-2024.* Twisted manifolds exist exactly in dimensions 2, 6, 14, 30, 62 and 126.

- **Known use:** none known
- **Physics:** none known
- **Prime link:** none (dimensions are 2^k - 2)
- **Status:** settled: Hill-Hopkins-Ravenel 2009 (none >= 254), Lin-Wang-Xu Dec 2024 (126 exists, computer-assisted).

### B05. Homotopy groups of spheres

*1930s-.* Ways to wrap spheres around spheres; an infinite, irregular table still not computed.

- **Known use:** none direct
- **Physics:** Anomaly cancellation and solitons use a few low groups (THEORY/LAW in condensed matter).
- **Prime link:** PROVEN: the 'image of J' part has order = denominator of B_2k/4k (Adams 1966), set by primes p with p-1 | 2k.
- **Status:** partly computed

### B06. Monster group and monstrous moonshine

*1973-1992.* The largest sporadic simple group, ~8e53 elements; its representations match coefficients of the j-function (196884 = 196883 + 1).

- **Known use:** none known
- **Physics:** Built from a string-theory-like vertex algebra (Frenkel-Lepowsky-Meurman 1988; Borcherds 1992). Witten 2007 proposed it as symmetry of 3-D quantum gravity (SPECULATIVE; Maloney-Witten 2010 found problems).
- **Prime link:** PROVEN: the 15 primes dividing its order are exactly the primes p where X0(p)+ has genus 0 (Ogg 1975), explained by moonshine.
- **Status:** proven (Borcherds 1992); 'why the Monster' unexplained

### B07. Mathieu and umbral moonshine

*2010-2016.* K3 surfaces' elliptic genus decomposes into representations of the group M24, via mock modular forms (Ramanujan's R11).

- **Known use:** none known
- **Physics:** String theory on K3 (THEORY). No K3 sigma model has M24 symmetry (Gaberdiel, Hohenegger & Volpato 2011): nobody knows where M24 acts.
- **Prime link:** mock theta functions; Ramanujan link
- **Status:** module existence proven (Gannon 2016; umbral: Duncan, Griffin & Ono 2015); the physical reason is unknown

### B08. E8 lattice and Leech lattice

*1880s / 1967.* Densest sphere packings in 8 and 24 dimensions (Viazovska 2016; Cohn et al. 2017).

- **Known use:** REAL: error-correcting codes (Golay code), quantisation; E8 seen in experiment in the magnet CoNb2O6 (Coldea et al., Science 2010), label LAW.
- **Physics:** E8 symmetry in a quantum spin chain near its critical point (measured mass ratio = golden ratio).
- **Prime link:** PROVEN: Leech lattice vector counts are (65520/691)(sigma_11(m) - tau(m)), Ramanujan's tau and 691 again.
- **Status:** proven

### B09. Calabi-Yau manifolds

*1957 / 1977.* Ricci-flat Kahler manifolds.

- **Known use:** none outside physics/maths
- **Physics:** Extra dimensions in string theory (THEORY, no experiment). Mirror symmetry solved maths counting problems (use for maths).
- **Prime link:** PROVEN for rigid Calabi-Yau threefolds over Q: their point counts mod p come from modular forms (Gouvea-Yui 2011).
- **Status:** exist; physical role untested

### B10. p-adic numbers and adeles

*1897 (Hensel).* A number system for each prime p, where closeness means divisibility by p.

- **Known use:** REAL: computer algebra (Hensel lifting), some cryptanalysis.
- **Physics:** p-adic strings (Volovich 1987; Freund & Witten 1987 adelic product formula): THEORY, no experiment.
- **Prime link:** Built from primes.
- **Status:** standard maths

### B11. Banach-Tarski paradox

*1924.* A ball can be cut into 5 pieces and rebuilt into two balls of the same size.

- **Known use:** none
- **Physics:** none: the pieces are not measurable, so no physical object can be cut this way. Proposed links to hadron physics (Augenstein 1984) are fringe.
- **Prime link:** none
- **Status:** proven (uses the axiom of choice)

### B12. Large cardinals

*1930-.* Infinities far beyond those used anywhere else.

- **Known use:** none
- **Physics:** none
- **Prime link:** none known; they do decide some statements about finite combinatorics (Harvey Friedman).
- **Status:** consistency unprovable

### B13. Primes as knots (arithmetic topology)

*1963 (Mazur) -.* A dictionary: primes behave like knots, Spec Z like a 3-sphere, the Legendre symbol like a linking number.

- **Known use:** none yet
- **Physics:** Knot theory itself is used (DNA, topological quantum computing).
- **Prime link:** ANALOGY (rigorous dictionary, not an identity).
- **Status:** research programme (Morishita)

### B14. Quaternions and octonions

*1843.* 4-D and 8-D number systems; only dimensions 1, 2, 4, 8 work (Adams 1960, Hopf invariant one).

- **Known use:** REAL for quaternions (3-D rotation in graphics, spacecraft); octonions none proven
- **Physics:** Octonions and the Standard Model (Furey and others): THEORY/SPECULATIVE.
- **Prime link:** none
- **Status:** proven


**The honest answer to "could any of these have physical or prime meaning?"**
- **Proven prime links** exist for exotic spheres (B01), homotopy groups (B05), the Monster (B06) and the Leech lattice (B08). All four pass through Bernoulli numbers and modular forms, the same machinery as Ramanujan's tau.
- **Measured physics** exists only for E8 (in the magnet CoNb₂O₆, 2010) and for the coding and packing uses of lattices.
- **Exotic 4-space** (B02) is the one structure special to the number of dimensions of our spacetime. Whether physics uses it is unknown; the proposals so far are **speculative** and untested.
- **No proven link at all**: Banach–Tarski, large cardinals, Kervaire invariant manifolds, the smooth 4-D Poincaré problem.

## 11. Every computer check

All 56 of 56 checks pass. Each is a computation on a stated range: it can confirm, or find a counterexample, but it proves nothing beyond its range.

| Group | Check | Result |
|---|---|---|
| partitions | p(5n+4) = 0 mod 5 | pass |
| partitions | p(7n+5) = 0 mod 7 | pass |
| partitions | p(11n+6) = 0 mod 11 | pass |
| partitions | p(25n+24) = 0 mod 25 | pass |
| partitions | p(49n+47) = 0 mod 49 | pass |
| partitions | p(121n+116) = 0 mod 121 | pass |
| partitions | Chowla: 24*243 = 1 mod 343 | pass |
| partitions | Chowla: p(243) mod 343 != 0 (R02 false) | pass |
| partitions | no p(ln+b) = 0 mod l for l = 13..31 | pass |
| partitions | Rademacher series rounds to p(1000) | pass |
| partitions | rank splits mod 5 and 7 equally | pass |
| partitions | rank fails mod 11 | pass |
| partitions | crank splits mod 5, 7, 11 equally | pass |
| tau | tau(1..6) = 1, -24, 252, -1472, 4830, -6048 | pass |
| tau | multiplicative on coprime pairs (sample) | pass |
| tau | Hecke: tau(p^2) = tau(p)^2 - p^11 | pass |
| tau | Deligne bound \|tau(p)\| <= 2 p^5.5 for all p <= N | pass |
| tau | Lehmer: tau(n) != 0 for n <= N | pass |
| tau | tau(n) = sigma_11(n) mod 691 | pass |
| tau | tau(n) = n sigma_3(n) mod 7 | pass |
| tau | tau(n) = n sigma_9(n) mod 25 (n coprime to 5) | pass |
| tau | tau(n) = n^2 sigma_7(n) mod 27 (n coprime to 3) | pass |
| tau | tau(n) = 0 mod 23 if (n\|23) = -1 | pass |
| tau | tau(n) odd iff n odd square | pass |
| tau | non-ordinary primes <= N are 2, 3, 5, 7, 2411 | pass |
| tau | Sato-Tate: KS test does not reject (p > 0.01) | pass |
| primes | R_1..R_5 = 2, 11, 17, 29, 41 | pass |
| primes | every R_n is prime | pass |
| primes | Ramanujan inequality fails at 38358837677 (largest known) | pass |
| primes | ... and holds at 38358837683 | pass |
| primes | Robin: the 27 known exceptions (26 with n >= 3) end at 5040 | pass |
| primes | Robin holds for 5040 < n <= 10000000 | pass |
| primes | Ramanujan's integral beats Landau's main term at every 10^k tested | pass |
| primes | R(x) - pi(x) grows and changes sign (claim of tiny error false) | pass |
| misc | x^2+y^2+10z^2 odd exceptions <= 10000000 = the 18 | pass |
| misc | Brocard: n!+1 square for n <= 100000 only at 4, 5, 7 | pass |
| misc | Ramanujan-Nagell: n = 3, 4, 5, 7, 15 (n < 400) | pass |
| misc | 1729 is the least sum of two cubes in two ways | pass |
| misc | near-Fermat identities (lost notebook) | pass |
| misc | 1/pi series: about 8 digits per term | pass |
| misc | n^2+n+(d+1)/4 prime for n < (d-3)/4 at every Heegner d | pass |
| misc | e^(pi sqrt163) within 1e-12 of an integer | pass |
| misc | Rogers-Ramanujan identity to q^1000 | pass |
| misc | R(e^-2pi) = sqrt((5+sqrt5)/2) - (1+sqrt5)/2 | pass |
| misc | mock theta f(q): coefficient / Ramanujan asymptotic -> 1 | pass |
| misc | sigma(12)/12 from Ramanujan sums (within 1%) | pass |
| misc | ellipse formula: error < 1e-9 at b/a = 0.9, < 5e-4 at b/a = 0 | pass |
| misc | MacMahon expression vanishes exactly at primes <= 400 | pass |
| misc | M1 = sigma | pass |
| misc | bP: 28, 992, 8128, 261632 exotic spheres in dims 7, 11, 15, 19 | pass |
| misc | 691 divides bP for 23-spheres | pass |
| misc | image of J: 24, 240, 504, 480 (stems 3, 7, 11, 15) | pass |
| misc | Leech: 196560 vectors of norm 4 from tau(2) and 691 | pass |
| misc | Leech: shell counts are integers | pass |
| misc | Monster order's primes = the 15 supersingular primes | pass |
| misc | moonshine: 196884 = 196883 + 1; 21493760 = 21296876 + 196883 + 1 | pass |

## 12. Pushing the six open problems (added 7 December 2026, 3:50 PM ET)

nihal asked us to attack the six items still marked **open**. **None of them is solved, and no published record is beaten.** A single computer cannot reach the records (Lehmer's question is checked to 8.2 × 10²³, Robin's inequality to numbers with 10¹³ digits). What we could do is compute each one exactly to our own limit and test the random models that make experts believe the answers. The full write-up is a paper draft: [Six open problems around Ramanujan's work: exact computations and random-model tests](/downloads/science/n-prime/Ramanujan-Open-Problems-Paper-v1.0.pdf) (listed on [Publications](/publications/) as a draft, DOI pending).

| Problem | Record (not ours) | Our computation | What we learned |
|---|---|---|---|
| R08 Lehmer: is τ(n) ever 0? | none below 8.2 × 10²³ | exact τ(n) for every n up to 8 million | Random model: about 3 × 10⁻¹¹¹ zeros expected beyond the record |
| R10 primes with p dividing τ(p) | 6 known, none new below 10¹⁰ | found 2, 3, 5, 7, 2411 | τ(p) mod p behaves uniformly (test p = 0.86); the model expects the next one near 10²⁷ |
| R32 zeros of Ramanujan's L-function | thousands, all on the line | 59 zeros up to height 100 | the zero-counting formula predicts 58.96 |
| R18 Robin's inequality | holds to 10^(10^13) | holds on colossally abundant numbers with up to 77 million digits | Ramanujan's own RH constant 1.3932 is approached slowly from above, with dips to 1.369 |
| R21 n! + 1 = m² | none new far beyond 10⁹ | none new up to 10⁹ | one sieve survivor (263,625,955) needed a second prime to rule out |
| R04 parity of p(n) | studied to 10⁹ | p(n) mod 2 to 20 million | odd 50.013% of the time, coin-flip statistics in every test |

![Left: bars for primes ℓ = 11, 13, 17, 19, 29, 31, grey for the predicted share ℓ/(ℓ²−1) of primes with ℓ dividing τ(p) and blue for the observed share; each pair is the same height. Right: on log axes, the number of primes with |τ(p)| below c·p^4.5 for c from 0.5 to 50, observed (orange) against the random model (grey dashed); they agree from c = 5 upward, and for c up to 2 none are seen where the model expects at most 1.7.](/n-prime/ramanujan/o01_tau.jpg)

**What you see.** Ramanujan's τ at all 539,777 primes below 8 million, computed exactly. Left: how often τ(p) is divisible by a small prime ℓ. Right: how often τ(p) comes unusually close to zero.

**How to read it.** Left: grey is the prediction, blue the count; equal bars mean the theory is right. Right: the dashed line is a "random" model in which τ(p) is a random number of the right size; the orange line is reality.

**What to notice.** The left predictions are proven theorems (from the symmetry group behind τ), and the counts match within about one standard error. On the right, reality follows the random model.

**Why it matters.** The right panel explains a conjecture. Atkin and Serre guessed that |τ(p)| is never much smaller than p^4.5. In the random model, the number of primes with |τ(p)| < c·p^4.5 grows like (2c/π)·log log p, without limit but extremely slowly. So the exponent 4.5 is exactly the borderline, and the conjecture needs its small "ε" safety margin. The data agree with this picture.

**Where it breaks.** A random model is not a proof: Lehmer's question asks whether τ(p) is ever exactly 0, and no model can rule that out.

![Left: Robin's ratio for colossally abundant numbers from 3 to 77 million digits, rising from below toward the red line e^γ and staying below it. Right: the quantity (e^γ log log n − σ(n)/n)·√(log n) rising to about 1.58 near 300 digits, then falling slowly toward an orange dashed line at 1.3932 (Ramanujan's RH bound), hovering around 1.40 at the largest sizes.](/n-prime/ramanujan/o03_robin.jpg)

**What you see.** The "most divisible" numbers (colossally abundant numbers) up to 77 million digits. Left: Robin's ratio, which must stay below the red line if the Riemann hypothesis is true. Right: the next-order term, which Ramanujan worked out in the part of his 1915 paper that was not printed until 1997.

**How to read it.** Left: any point above the red line after 5,040 would disprove the Riemann hypothesis. Right: Ramanujan proved that, if the Riemann hypothesis holds, the green curve must eventually stay above the orange line (1.3932), apart from small corrections.

**What to notice.** No point crosses on the left. On the right, the curve is still drifting down after 77 million digits and briefly dips to 1.369, about 2% below Ramanujan's line.

**Why it matters.** The dip is allowed (his statement is about the very far limit), but it shows how slowly the limit is reached: even 10 to the power 77 million is not "large" here. We flag it for specialists as a numerical observation, not a claim.

**Where it breaks.** These are only the colossally abundant numbers we sampled (200 sizes), and the computation uses ordinary double precision.

![Left: the share of p(1)..p(n) that are odd, wandering above 0.5 for small n and settling onto 0.5 by n = 10,000, ending at 0.50013 for n = 20 million. Right: bars for runs of equal parity of length 1 to 12, blue (observed) and grey (coin flips), matching closely on a log scale.](/n-prime/ramanujan/o04_parity.jpg)

**What you see.** Whether the partition numbers p(n) are odd or even, for every n up to 20 million.

**How to read it.** Left: the running share that are odd. Right: how long the streaks of all-odd or all-even values are, against what a fair coin would give.

**What to notice.** The share settles on one half, and the streaks look exactly like coin flips (χ² = 17.2 on 11 degrees of freedom). In every progression a, a + m, a + 2m, … with m up to 32, the share stays between 49.8% and 50.2%.

**Why it matters.** This is why everyone believes p(n) is odd half the time. Proving it is another matter: the best proof only shows that at least about n^(3/4) of the first n values are odd.

**Where it breaks.** 20 million is far below the 10⁹ already studied (Calkin and co-authors, 2007).

![A wavy blue curve Z(t) for t from 1 to 100 crossing zero 59 times, with each crossing marked by a thin orange vertical line; the first crossing is near t = 9.2.](/n-prime/ramanujan/o02_ldelta.jpg)

**What you see.** Ramanujan's L-function along its critical line, height 1 to 100. Each crossing of zero is a zero of the function on the line.

**How to read it.** The Riemann hypothesis for this function says every zero is a crossing like these, none off the line.

**What to notice.** 59 crossings, and the zero-counting formula predicts 58.96: no zeros are missing up to height 100. The first is at 9.2223794, as in the LMFDB database.

**Why it matters.** It is the same test that is done for Riemann's zeta function, applied to the function built from τ(p).

**Where it breaks.** It is a check, not a proof, and much larger heights have already been checked by others.

**Unexpected finds.** Two things worth an expert's look came out of the run: (1) the slow, dipping approach to Ramanujan's RH constant above; (2) the random model for τ(p) mod p predicts that the next prime dividing its own τ(p) is around 10²⁷, which explains why searches to 10¹⁰ find so few and why the question is beyond direct search.

## Sources

Ramanujan's notebooks: B. C. Berndt, *Ramanujan's Notebooks* I–V (Springer, 1985–1998). Lost notebook: G. E. Andrews and B. C. Berndt, *Ramanujan's Lost Notebook* I–V (Springer, 2005–2018). Other sources are named in each entry; online pages we checked on 7 December 2026: [Ramanujan tau function](https://en.wikipedia.org/wiki/Ramanujan_tau_function), [Ramanujan's ternary quadratic form](https://en.wikipedia.org/wiki/Ramanujan%27s_ternary_quadratic_form), [Ramanujan's lost notebook](https://en.wikipedia.org/wiki/Ramanujan%27s_lost_notebook), [Exotic sphere](https://en.wikipedia.org/wiki/Exotic_sphere), [Kervaire invariant in dimension 126 (Quanta, 2025)](https://www.quantamagazine.org/dimension-126-contains-strangely-twisted-shapes-mathematicians-prove-20250505/), [Ramanujan's inequality, unconditional bound (arXiv:2408.02591)](https://arxiv.org/abs/2408.02591), [Parity of p(n) (arXiv:2611.10899)](https://arxiv.org/abs/2611.10899), [Integer partitions detect the primes (arXiv:2405.06451)](https://arxiv.org/abs/2405.06451), [Partial theta functions beyond the lost notebook (Warnaar)](https://people.smp.uq.edu.au/OleWarnaar/pubs/Lost-Notebook.pdf).
