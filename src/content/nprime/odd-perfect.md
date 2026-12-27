---
title: "Odd perfect numbers: how close do odd numbers come?"
summary: "No one knows if an odd perfect number exists. This study does not settle it. It measures how close odd numbers get: every Descartes-type fake (spoof) among odd squares up to 2.25 × 10^18, every odd number up to 10^11 sieved for its divisor sum, and a common back-of-envelope argument tested against the data. Result: only Descartes' 1638 spoof and Voight's spoof exist in that range, a published growth law for spoofs does not hold, and the near-misses turn out to be Descartes spoofs with a nearby real prime swapped in."
status: In progress
order: 6.45
theme: conjectures
date: 2026-12-07T16:29:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Machine-checked proof (Lean 4)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/OddPerfect.lean" }
  - { label: "Draft paper v0.2 (PDF)", href: "/downloads/science/n-prime/Odd-Perfect-Paper-v0.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Odd-Perfect-Paper-v0.2-source.tar.gz" }
  - { label: "Code: nprime opn (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/opn.py" }
  - { label: "Pre-registered tests OP1–OP7 (written before running)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/OPN_PREREG.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/odd-perfect/results.json" }
  - { label: "Why primes resist a formula", href: "/n-prime/resist/" }
versions:
  - version: "0.4"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Odd-Perfect-Paper-v0.4.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 3e2a1b53ff9331acb5c1724bb07b9b3c1549735c5ea19a4e2e3b591eac5d5a91"
  - version: "0.2"
    time: 2026-12-07T18:30:00-05:00
    pdf: /downloads/science/n-prime/Odd-Perfect-Paper-v0.2.pdf
    changes:
      - "Tóth's 2025 work on odd spoof multiperfect numbers cited as related work. Part of the verification pass of 7 December 2026 (see /n-prime/verification-b/)."
      - "PDF SHA-256 58a77a04ed6d6e6e0d561d0228676ae2f0f180589ca9f9fc45ff1d0bd5fabcf8"
      - "Source bundle SHA-256 3514b9c45656b0e438e3bfc54b19b545b7699e138e13fe04a57309cd3e40ee3a"
  - version: "0.1"
    time: 2026-12-07T16:29:00-05:00
    pdf: /downloads/science/n-prime/Odd-Perfect-Paper-v0.1.pdf
    changes:
      - "Draft paper v0.1: Odd perfect numbers through their near misses (Nihal Vellaramkallingal Sulaiman)."
      - "PDF SHA-256 318c3ec3e903def821defe8cbe1be19df647a3212b976a03979ea73a67f3b5a5"
      - "Source bundle SHA-256 40c903fdc0e299a0efc1d286887be43404a02c7d6b56e159f5426960d2f3ff4e"
parts:
  - { name: "Tests OP1–OP7 written down before running", done: true }
  - { name: "Parity lemma: an odd spoof needs a perfect square (proved)", done: true }
  - { name: "Every odd square to 2.25 × 10^18 searched", done: true }
  - { name: "Every odd number to 1e+11 sieved (spoof set S, exponents 1–8, negative bases)", done: true }
  - { name: "Smooth-density argument tested", done: true }
  - { name: "Where near-misses come from (identity)", done: true }
  - { name: "Draft paper v0.1", done: true }
  - { name: "Squares past 2.25 × 10^18 (128-bit arithmetic)", done: true, note: "Every odd square to 9 × 10²⁰: only the two known spoofs" }
  - { name: "Spoofs with two fake primes", done: true }
---
**A famous-problems study of N Prime.** Nihal Vellaramkallingal Sulaiman, Principal Investigator. 7 December 2026.

**✓ Machine-checked (Lean 4 + Mathlib).** As part of [machine-checked proofs](/n-prime/proofs/), the parity lemma (an odd Descartes-type spoof with odd x needs m to be a perfect square, d(m) ∣ m and x ≡ 1 mod 4) is checked in full. The check also shows the conditions |x| ≥ 2 and m > 1 are not needed.

**The question.** A number is *perfect* when its divisors other than itself add up to it: 6 = 1 + 2 + 3, and 28 = 1 + 2 + 4 + 7 + 14. Every perfect number found so far is even. Whether an **odd** perfect number exists is one of the oldest open questions in mathematics; Euler, Descartes and Sylvester all worked on it. We know a lot about what one would have to look like: it would be larger than 10<sup>1500</sup>, have at least 101 prime factors, at least nine different ones, and one of them bigger than 100 million.

**What this study does.** It does not answer the question, and it does not claim to. It asks a measurable question instead: *how close do odd numbers come, and why do they stop?* Every test was written down, with what we expected, before any of it was run ([the pre-registration](https://github.com/nihalunfc/nprime/blob/main/docs/research/OPN_PREREG.md), committed at 3:46 PM ET).

**The short answer.**

1. **A short proof.** A "Descartes-type spoof" is a number that would be odd and perfect if one of its factors were a prime when it is not. We prove that such a fake factor can only be odd if the rest of the number is a **perfect square**. That turns an impossible search into an easy one. *(Proven.)*
2. **Only the two known spoofs exist up to 2.25 × 10<sup>18</sup>.** Checking all 750,000,000 odd squares up to 2.25 × 10<sup>18</sup> finds exactly Descartes' spoof from 1638 and Voight's spoof from 2003. The previous published search (Tóth) stopped at 10<sup>12</sup> after eight months; this one takes under a minute. *(Exact computation.)*
3. **A published growth law does not hold.** Tóth conjectured that the spoof-related set S grows like a logarithm. Up to 10<sup>11</sup> it grows like a small power, X<sup>0.20</sup>. *(Observation.)*
4. **The near-misses are fake spoofs with a real prime swapped in.** Every odd near-miss n = m·p obeys σ(n) − 2n = σ(m) − p·(2m − σ(m)). The closest odd square to being perfect below 2.25 × 10<sup>18</sup> is Descartes' number with the next real prime, 22027, in place of the fake 22021. *(Proven identity, plus computation.)*
5. **How close is "close" depends on how hard you look.** Near 2, σ(n)/n is about three times rarer at very fine scales than a coarse view suggests. Using the coarse view, a common rough argument over-predicts near-misses by a factor of 2 to 3; using the fine-scale value, it predicts them well. *(Observation; our pre-registered guess that the argument would fail was only half right.)*

## Start here: words used on this page

- **σ(n):** the sum of all divisors of n, including n. σ(6) = 1 + 2 + 3 + 6 = 12.
- **Perfect:** σ(n) = 2n. **Abundant:** σ(n) > 2n. **Deficient:** σ(n) < 2n.
- **Abundancy index:** σ(n)/n. Perfect means exactly 2.
- **Excess:** σ(n) − 2n. A perfect number has excess 0; a *near-miss* has a tiny excess.
- **Spoof:** a number that would be perfect if one of its factors, which is not a prime, were treated as one.
- **Proven / exact / observation / heuristic:** proven = a proof is given; exact = computed with no error over the stated range; observation = a pattern in the data, not proven; heuristic = a rough argument, not a proof.

**The colour key** (all figures). **Blue** is the data. **Orange** is a comparison group or a second series. **Green** marks a region that matters. **Red** marks the target (perfect = 2) or a failure.

## 1. Descartes' fake, and why only squares can hide one

In 1638 Descartes wrote to Mersenne that **198,585,576,189 = 3²·7²·11²·13²·22021** would be an odd perfect number, if 22021 were prime. It is not: 22021 = 19²·61. In 2003 John Voight found another fake, 3⁴·7²·11²·19²·(−127), which "works" if you allow a negative prime.

Write the fake number as m·x, where m is factored honestly and x is the fake prime. The spoof condition is σ(m)·(x + 1) = 2mx, so x = σ(m)/(2m − σ(m)).

**The parity lemma (proven).** If x is odd, then m must be a perfect square, the gap 2m − σ(m) must divide m, and x leaves remainder 1 when divided by 4. The reason is counting factors of 2: for an odd m, σ(m) is odd exactly when m is a square, and every other case leaves x even or not a whole number. Descartes' 22021 and Voight's −127 both leave remainder 1 on division by 4, as the lemma says they must.

**The search (exact).** So only odd squares need checking. We checked every odd square up to 2.25 × 10<sup>18</sup> (750,000,000 of them) in about a minute on four processor cores, and re-checked every hit with exact whole-number arithmetic.

| m | x (the fake prime) | Whose |
|---|---|---|
| 3003² = (3·7·11·13)² | 22021 = 19²·61 | Descartes, 1638 |
| 13167² = (3²·7·11·19)² | −127 | Voight, 2003 |

Nothing else. Any other spoof of this kind must have m above 2.25 × 10<sup>18</sup>; the previous published bound was 10<sup>12</sup> (Tóth, arXiv:2101.09718). Spoofs with *several* fake primes are a different matter: they come in infinite families (BYU Computational Number Theory Group, 2022), and this search does not cover them.

**Pushed to 9 × 10²⁰ (10 December 2026).** Past *s* ≈ 3 × 10⁹ the numbers *s*² and σ(*s*²) no longer fit in 64 bits. The new pass avoids big numbers in the sieve: it computes the abundancy σ(*s*²)/*s*² in floating point from the factorisation of *s*, and flags *s* whenever the would-be fake prime *x* = r/(2 − r) is within 10⁻⁴ of a whole number or the abundancy is within 10⁻⁴ of 2. Where the abundancy is further than that from 2, *x* is below 20,000 and the floating-point error in *x* is under 10⁻⁶, so no spoof can slip through. Each of the 12.6 million flagged *s* is then re-checked in exact whole-number arithmetic. Every odd square up to (3 × 10¹⁰)² = **9 × 10²⁰** (15 billion of them, 33 minutes on one core) gives the same answer: **only Descartes' and Voight's spoofs**. The closest odd squares to being perfect above 10¹⁸ are (3³·5·19·53·15349)², off by 5.9 × 10⁻⁹, (3·5²·17·29·199·479)², off by 2.0 × 10⁻⁹, and (3²·5²·19·67·37993)², off by 1.5 × 10⁻⁹. *(Exact computation.)* [Code](https://github.com/nihalunfc/nprime/blob/main/nprime/opn_big.py) · [numbers](https://github.com/nihalunfc/nprime/blob/main/docs/results/OP8_odd_squares_big.json).

![The closest odd square to being perfect in each decade, from 10 to 2.25 times 10 to the 18. The curve falls in steps. Descartes' square at about 9 million is marked in red. The lowest point, near 10 to the 15, is Descartes' number with 22027 in place of 22021](/n-prime/odd-perfect/o05_squares.png)

**What you see.** For each size range, the odd square whose σ(n)/n comes closest to 2, and how far off it is (lower is closer). **How to read it.** Each step down is a new "best attempt". **What to notice.** The best attempt below 2.25 × 10<sup>18</sup> is **(3 · 7 · 11 · 13 · 22027)²**, off by only 2.1e-08. That is Descartes' 3·7·11·13 again, now with 22027, the first real prime above Descartes' fake 22021. **Why it matters.** The closest odd squares are not random: they are Descartes' construction with a real prime squeezed in.

### Two fake primes (10 December 2026)

**A second parity lemma (proven).** In an odd spoof, σ(n) = 2n has exactly one factor 2. A factor 1 + x + … + x<sup>e</sup> with x odd is even exactly when e is odd, so exactly one component carries an odd exponent. Two fake primes both to the first power would give (x + 1)(y + 1), which is divisible by 4: impossible. The first case with two fakes is therefore **m·x·y²** with m an odd square:

σ(m)·(x + 1)·(y² + y + 1) = 2·m·x·y², with x ≡ 1 (mod 4).

For each m the equation fixes x as a function of y, and x tends to σ(m)/(2m − σ(m)) as y grows. An integer x other than the nearest one needs y below an explicit bound; the nearest integer x is solved exactly as a quadratic in y. Every odd s up to 3 × 10⁵ (m = s² up to 9 × 10¹⁰) was searched this way, with every float candidate re-checked in exact arithmetic (57 seconds).

| m | x | y | Kind |
|---|---|---|---|
| (3·7·11·13)², 231², 273², 429² | 22021 | 3, 13, 11, 7 | Descartes' spoof, with one real prime moved into y |
| (3²·7·11·19)², 693², 1197², 1881² | −127 | 3, 19, 11, 7 | Voight's spoof, the same way |
| **3003² = (3·7·11·13)²** | **−484,946,463 = −3·161,648,821** | **22021 = 19²·61** | two fake primes |
| **13167² = (3²·7·11·19)²** | **−16,003 = −13·1231** | **−127** | two fake primes |

Only two spoofs with two genuinely fake primes exist in this range, and both are built on top of the Descartes and Voight spoofs: one fake prime is the old one (22021 or −127), and the other absorbs the rest. Spoofs with negative fake primes and several bases were catalogued by the BYU group (2022), so these two are not claimed as new; what this search adds is completeness in this range. For 41 values of m the y bound exceeded 2 × 10⁷ and the search stopped there; those are listed in the results file. *(Exact computation; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/OP9_two_fake_spoofs.json).)*

## 2. The spoof set S, and a growth law that fails

Tóth called S the set of odd numbers m for which x = σ(m)/(2m − σ(m)) is a whole number. We sieved every odd number up to 10<sup>11</sup> and reproduced his published counts exactly (7 up to 10³, 48 up to 10⁶, 227 up to 10⁹).

Counts up to X: 10<sup>3</sup>: **7** · 10<sup>4</sup>: **15** · 10<sup>5</sup>: **28** · 10<sup>6</sup>: **48** · 10<sup>7</sup>: **81** · 10<sup>8</sup>: **143** · 10<sup>9</sup>: **227** · 10<sup>10</sup>: **319** · 10<sup>11</sup>: **459**.

![Count of members of Tóth's set S up to n, on a log axis: a staircase that curves upward. A dashed fit of a logarithm cannot follow it. Black crosses mark Tóth's published counts](/n-prime/odd-perfect/o04_toth_S.png)

**What you see.** The number of members of S up to n. **What to notice.** On a logarithmic axis a logarithmic law would be a straight line. The data curve upward: about X<sup>0.20</sup>. Tóth's own counts, 227 at 10⁹ and 692 at 10¹², also rise far faster than a logarithm (about X<sup>0.16</sup>). *(Observation.)*

**Why so many end in 5.** Tóth also noted that most members of S end in 5. To be in S, σ(m)/m has to be just under 2, and odd numbers that close to 2 are almost always multiples of 15. Among odd numbers below 10⁸ with σ(n)/n between 1.9 and 2, 100.0% are multiples of 3 and 93.4% multiples of 5. In S the figures are 99.8% and 73.4%. So the "5" pattern is what being nearly perfect requires, not a separate mystery. Also, 99.6% of S has an even x, which by the parity lemma makes the spoof even, not odd.

## 3. Letting the fake prime appear several times

Euler proved that an odd perfect number has one special prime that may appear 1, 5, 9, … times. So we also allowed the fake prime x to appear α = 2 to 8 times, for every odd m up to 10<sup>11</sup>. All 19 solutions:

| m | factors | α | x |
|---|---|---|---|
| 7 | 7 | 2 | 2 |
| 21 | 3 × 7 | 2 | 4 |
| 31 | 31 | 4 | 2 |
| 127 | 127 | 6 | 2 |
| 1,023 | 3 × 11 × 31 | 4 | 4 |
| 180,213 | 3 × 11 × 43 × 127 | 6 | 4 |
| 301,245 | 3 × 5 × 7 × 19 × 151 | 2 | 32 |
| 769,785 | 3 × 5 × 19 × 37 × 73 | 2 | 8 |
| 1,334,085 | 3 × 5 × 19 × 31 × 151 | 4 | 8 |
| 16,623,705 | 3 × 5 × 7 × 17 × 67 × 139 | 2 | 96 |
| 20,133,477 | 3^2 × 7 × 13^2 × 31 × 61 | 2 | 16 |
| 21,519,135 | 3^3 × 5 × 11 × 43 × 337 | 2 | 208 |
| 39,548,817 | 3^4 × 7 × 11 × 17 × 373 | 2 | 88 |
| 130,549,419 | 3^2 × 7 × 11 × 13 × 43 × 337 | 2 | 208 |
| 7,582,350,615 | 3 × 5 × 7 × 19 × 37 × 139 × 739 | 2 | 320 |
| 16,717,420,845 | 3^3 × 5 × 19^2 × 37 × 73 × 127 | 2 | 64 |
| 34,710,080,769 | 3^3 × 7 × 13 × 17 × 67 × 79 × 157 | 2 | 640 |
| 37,747,091,151 | 3^4 × 7^2 × 11^2 × 53 × 1483 | 2 | 38 |
| 39,688,968,501 | 3^2 × 7^2 × 13 × 19^2 × 127 × 151 | 2 | 32 |

**What to notice.** Every x is even, so none of these is an odd spoof. The rows with m = 7, 31, 127 and x = 2 are the ordinary perfect numbers 28, 496 and 8128 found again: 7·2², 31·2⁴, 127·2⁶. A search that rediscovers Euclid's perfect numbers by itself is a good sign that it works.

## 4. How σ(n)/n behaves for odd numbers near 2

![Left: histogram of sigma(n)/n for all odd n up to the limit, from 1 to 3, on a log scale; it falls off steeply after 2. Right: a zoom from 1.99 to 2.01 showing isolated tall spikes rather than a smooth curve](/n-prime/odd-perfect/o01_abundancy.png)

**What you see.** Where σ(n)/n lands for every odd n up to 10<sup>11</sup>. **What to notice.** Only 0.41% of odd numbers are abundant (σ(n)/n ≥ 2), against about 24.8% of all numbers. In the zoom, the values near 2 pile into sharp spikes: numbers that share the same small-prime "skeleton".

**The rough argument (heuristic).** If σ(n)/n were spread smoothly near 2 with density f, the chance that an odd n has |σ(n) − 2n| ≤ K would be about 2Kf/n, and adding that over all odd n gives about f·K·ln X near-misses up to X: a number that keeps growing. Taken at K = 0, it is the naive argument that odd perfect numbers *should* exist. We tested it.

![Share of odd numbers whose sigma(n)/n is within epsilon of 2, divided by the window width, for several search limits. The lines are not flat: about 0.04 at wide windows and about 0.013 at narrow ones for the largest limit](/n-prime/odd-perfect/o02_local_density.png)

**What to notice.** A smooth density would give flat lines that sit on top of each other. Instead, for all odd numbers up to 10<sup>11</sup>, the density is about 0.038 in wide windows but only 0.0133 in windows of 10<sup>−5</sup> and narrower. The fine-scale value dropped between 10⁹ and 10¹⁰ and then held steady at 10¹¹.

![Number of odd near-misses up to X, observed (solid) and predicted by the smooth argument with the coarse density (dashed), for three tolerances](/n-prime/odd-perfect/o03_near_vs_heuristic.png)

**Result (honest).** By the rule we wrote down in advance (fail if observed/predicted drifts by more than a factor 2 from 10⁶ to 10<sup>11</sup>), the rough argument **survives**: the ratio moves from 1.90 to 1.27. That rule was too generous, because the running total is dominated by small numbers. Counting each decade on its own (not pre-registered): with the coarse density the argument predicts about 88 new near-misses with |excess| ≤ 1000 per decade, and the last two decades have **29** and **42**. With the fine-scale density it predicts **31**, which fits. So the argument is not wrong in shape; it just needs the density measured at the right scale.

**What this does and does not say.** Near-misses do not die out in this range. But the argument says nothing reliable about an excess of exactly 0, because a real odd perfect number also needs Euler's special shape, which fewer than 1% of the near-misses have (section 5). That kind of structure, not the density, is what the serious arguments against odd perfect numbers (Pomerance's heuristic) use.

## 5. Where near-misses come from

**An identity (proven).** If n = m·p with p a prime not dividing m, then

σ(n) − 2n = σ(m) − p·(2m − σ(m)).

So n is perfect exactly when p equals Descartes' x for the "skeleton" m, and a near-miss is a skeleton with a small gap 2m − σ(m) followed by a real prime close to x. Example: m = 315 has gap 6 and x = 104 (not a prime). The primes 101, 103, 107 and 109 give excesses 18, 6, −18 and −30. That is where the OEIS near-miss 32445 = 315·103 comes from. Among odd near-misses above a million, 98.8% have this form.

![Each dot is an odd near-miss n = m times p. Horizontal: where the fake prime x would have to be. Vertical: how far the real prime p is from it. Colour: the skeleton's gap](/n-prime/odd-perfect/o07_mechanism.png)

![Near-misses plotted by number of distinct prime factors and largest prime factor. All sit at 7 or fewer distinct primes and largest prime below about 100 thousand. The region an odd perfect number must occupy, at least 9 distinct primes and a prime above 100 million, is shaded and empty](/n-prime/odd-perfect/o08_constraints.png)

**What to notice.** The near-misses sit far from where a real odd perfect number would have to be: at most 7 different primes (it needs at least 9) and largest prime at most 51,607 (it needs one above 100 million). Only 0.5% have Euler's shape. **Why it matters.** Near-misses in this range say nothing for or against odd perfect numbers. They tell us how *small* skeletons approach 2, and why they stall.

## 6. Pre-registered tests and outcomes

| Test | What we expected | What happened |
|---|---|---|
| OP1 Tóth's counts | exact match | **Reproduced**: 7, 48, 227 |
| OP2 Parity lemma | proof holds, no counterexample | **Proved**; none in the data |
| OP3 Odd squares to 2.25 × 10<sup>18</sup> | only Descartes | **Only Descartes and Voight** |
| OP4 Smooth argument | fails, density does not settle | **Half right**: density near 2 is 3× lower at fine scales, then settles; with that value the argument fits; it passes our rule |
| OP5 Odd abundant share | settles | **0.00410** of odd numbers |
| OP6 OEIS A088012 | exact match, all multiples of 105 | **Reproduced**; but 159030135 and 2586415095 are not multiples of 7 (all are multiples of 15) |
| OP7 Fake prime repeated | none or few odd | **19 solutions, all even x** |

**What did not work.** We expected the smooth argument to fail our own rule and the fine-scale density never to settle; neither happened. We expected all near-misses to be multiples of 105, and two are not. We found no new kind of spoof.

## 7. Credits and prior work

The facts about odd perfect numbers are from Euler, Ochem and Rao (2012, larger than 10<sup>1500</sup>), Nielsen (2007, at least nine distinct primes), Goto and Ohno (2008, a prime above 10<sup>8</sup>) and Iannucci (1999, 2000). Spoofs: Descartes (1638), Voight (2003), Dittmer (2014), the BYU Computational Number Theory Group (2022, all odd spoofs with fewer than seven bases), and Tóth (set S, search to 10<sup>12</sup>). Near-miss list: OEIS A088012. Abundant-number density: Deléglise (1998), Kobayashi (2014).

**Reproduce it.** `nprime opn --out opn/` (about 35 minutes to 10<sup>11</sup> on four cores; `--quick` for a check). No data files are needed: everything is recomputed.
