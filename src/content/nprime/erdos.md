---
title: "Erdős problems by computation: Grimm past 10¹², prime powers in prime gaps, equal lcms"
summary: "Four open Erdős problems that a finite search can settle against: Grimm's conjecture (#375), the lcm jump across a prime gap (#458), equal lcms of blocks of consecutive integers (#677) and the Erdős–Woods question (#850). Grimm is checked independently to 2.5×10¹⁰ and on [10¹², 2.85×10¹²), inside the range of Goymer's 2026 census to 10¹⁶. New: a proof that a failure of #458 needs three prime powers in one prime gap, the fact that no prime gap between 32,771 and 4×10¹⁸ holds two prime powers, and two lcm coincidences beyond Erdős's list. Nothing is solved; every range is labelled new or replicated. Paper v1.4."
status: In progress
order: 7.72
theme: conjectures
date: 2026-12-07T16:16:00-05:00
updated: 2026-12-27T12:38:00-05:00
links:
  - { label: "Machine-checked proof (Lean 4)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/Erdos458.lean" }
  - { label: "Paper v1.4 (PDF)", href: "/downloads/science/n-prime/Erdos-Problems-Paper-v1.4.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Erdos-Problems-Paper-v1.4-source.tar.gz" }
  - { label: "Code: nprime.erdos (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/nprime/erdos" }
  - { label: "All numbers (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/erdos.json" }
  - { label: "Erdős problems database", href: "https://www.erdosproblems.com" }
versions:
  - version: "1.4"
    time: 2026-12-27T12:38:00-05:00
    pdf: /downloads/science/n-prime/Erdos-Problems-Paper-v1.4.pdf
    changes:
      - "Grimm (#375): both checked ranges, now to 2.85×10¹², are given as independent replications inside Goymer's census to 10¹⁶ and Shimizu's run to 10¹³, both cited. Adds a block-by-block comparison with the census and a recheck of its 1,162,195 certificates."
      - "PDF SHA-256 8de8b2a097b0abccd35f81c2ac1b62a264a70965a7f594b5b60a3c3c158bc795"
      - "Source bundle SHA-256 29b9468527148007ff4dff74b8bd638d7dd078fba80b3b5544f109a1f809c2d1"
  - version: "1.2"
    time: 2026-12-07T18:30:00-05:00
    pdf: /downloads/science/n-prime/Erdos-Problems-Paper-v1.2.pdf
    changes:
      - "The Grimm range below 10¹² is stated as resting on the unrefereed 2026 run to 10¹², with the stretch [2.5×10¹⁰, 10¹²) named. Part of the verification pass of 7 December 2026 (see /n-prime/verification-b/)."
      - "PDF SHA-256 b31a599c071791e10b00844f7fb4ecb81949c144a9198977e8b9fec80c1c76e1"
      - "Source bundle SHA-256 c937d926ddfef5835e2871e7f864c5997761790b8461139fd8c5fd853206cf2a"
  - version: "1.1"
    time: 2026-12-07T17:47:00-05:00
    pdf: /downloads/science/n-prime/Erdos-Problems-Paper-v1.1.pdf
    changes:
      - "Paper draft v1.1, 8 pages: Grimm's conjecture checked on [10¹², 2.675×10¹²); Erdős's stronger form of #677 (blocks with the same prime factors), complete lists to 10⁸ for k = 3 to 6; remark that the last prime gap holding two prime powers is the Ramanujan–Nagell solution 2¹⁵ − 181² = 7."
      - "PDF SHA-256 a56a88edcf0cb81a74945b67ad69d9f5f9b790acd736b575ca1a1a3fead10ffb"
      - "Source bundle SHA-256 c1ba32897bbd59d8a30359d6bc442039cc944f95f1d56568919c15dc9dabec86"
  - version: "1.0"
    time: 2026-12-07T16:16:00-05:00
    pdf: /downloads/science/n-prime/Erdos-Problems-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0: Four Erdős problems by exhaustive computation (Nihal Vellaramkallingal Sulaiman), 8 pages."
      - "PDF SHA-256 99ae3a6ef2cdb00e4f7430b092138851e8c774a0bca4f811f7173c3adcff44fc"
      - "Source bundle SHA-256 5882a4a0583e5c1d8aef5ccbfd1edc169367d0ad4d5c89bf7b68cd9ed6ba5b9f"
parts:
  - { name: "Status check of every candidate problem (database, 2026 computations, claimed proofs)", done: true }
  - { name: "#375 Grimm: independent replication to 2.5×10¹⁰ and on [10¹², 2.675×10¹²)", done: true }
  - { name: "#458: reformulation, exponent-budget lemma, verified to 4×10¹⁸, to 10²⁴ without assuming Legendre, via study L1", done: true }
  - { name: "#677: every lcm coincidence up to 10²¹", done: true }
  - { name: "#677 stronger form: same prime factors, complete lists to 10⁸ for k = 3…6", done: true }
  - { name: "#850: pairs to 10¹⁰, triples to 10¹⁰ (replication)", done: true }
  - { name: "Paper draft v1.1", done: true }
  - { name: "Grimm beyond 2.675×10¹²", done: true, note: "Extended to 2.85×10¹², no failure (6.11 billion runs)" }
  - { name: "#458: squares part past 10¹² without assuming Legendre", done: true, note: "Done in the Legendre study: the squares condition holds because Legendre's conjecture is verified to 7.05×10¹³, so #458 to 10²⁴ no longer assumes it" }
---
**N Prime, phase 7.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Paul Erdős left hundreds of open problems, now collected at [erdosproblems.com](https://www.erdosproblems.com). Some of them could be settled by a single counterexample, so a computer search can make honest progress: it can push the range where a statement is known to hold, find new examples, or rule out a counterexample below some size. This study picked four such problems about primes and consecutive integers, checked what was already known (many were attacked with computers in 2026, some with AI help), and then pushed each one as far as an afternoon on a 4-core machine allows.

**✓ Machine-checked (Lean 4 + Mathlib).** As part of [machine-checked proofs](/n-prime/proofs/), for Problem 458, the reformulation (lcm(1..p'−1) = lcm(1..p) · J, so the problem at p is exactly J < p) and the exponent-budget lemma are checked: a short gap holds at most one d-th power, the exponents in a gap are distinct and pairwise coprime, and a failure needs at least three prime powers in one gap. The 5/6 bound at p = 11 is checked exactly. The computations are not part of the formal check.

**What this page does not claim.** None of the four problems is solved. Every result below is either a proof of a small lemma, stated as such, or a statement that something holds in a finite range. Where a range only repeats someone else's 2026 computation, it says *replication*.

## At a glance

| Problem | Question | Before | This study |
|---|---|---|---|
| #375 Grimm | Can each number in a run of composites get its own prime divisor? | checked to 1.9×10¹⁰ (2006); 10¹² and [10¹³](https://doi.org/10.5281/zenodo.23073168) (2026, unrefereed); [10¹⁶](https://doi.org/10.5281/zenodo.24638528) (Goymer, 29 November 2026, unrefereed, public certificates) | independent replication to 2.5×10¹⁰ and on [10¹², 2.85×10¹²), 0 failures |
| #458 | Does the lcm of 1…n grow less across a prime gap than at the prime before it? | conditional claim to 10²⁰ (2026) | **proof** that a failure needs ≥ 3 prime powers in one gap; **verified to 4×10¹⁸**, and to 10²⁴ without assuming Legendre (the Legendre condition is covered by the published verification to 7.05×10¹³; BPSW above 2⁶⁴; [study L1](/n-prime/legendre/)) |
| #677 | Can two separate blocks of consecutive numbers have the same lcm? | Erdős knew 210 and 420 | **all cases up to 10²¹**: two more, 1980 and 1,861,860; none with equal block lengths |
| #850 Erdős–Woods | Can x, x+1, x+2 have the same prime factors as y, y+1, y+2? | triples to 4.6×10¹¹ (2026) | pairs to 10¹⁰ (only the known ones), triples to 10¹⁰ (replication) |


**Grimm, pushed further (10 December 2026).** The same exact check (log sieve, then exact factoring and bipartite matching for every run whose members are all small-prime-smooth) was run on [2.675×10¹², 2.85×10¹²): 6.11 billion maximal runs of composites, the longest 545 numbers, 1.1 million smooth members, 3,185 runs that needed a matching, at most 3 smooth members in one run, and **no failure**. The run stopped there because each further 2.5×10¹⁰ takes about 10 minutes of a shared 4-core machine; the code resumes from where it stopped. [Numbers](https://github.com/nihalunfc/nprime/blob/main/docs/results/erdos_grimm_ext.json).
## #375 Grimm's conjecture

Take a run of consecutive composite numbers, such as 24, 25, 26, 27, 28. Grimm (1969) conjectured that you can always give each one its own prime divisor, no prime used twice: 24 → 2, 25 → 5, 26 → 13, 27 → 3, 28 → 7. If true, it would prove more about gaps between primes than anyone can today.

**How the check works.** A prime bigger than the run's length can divide only one member, so any member with such a prime factor simply takes it. Only the members whose prime factors are all small ("smooth" numbers) compete, and for those the program solves the assignment exactly, as a matching problem.

**Result.** No failure for any n below 2.5×10¹⁰ (repeating the published 2006 bound and part of a 2026 run to 10¹²) and none on **[10¹², 2.85×10¹²)**: 65,506,680,791 runs, of which only 47,990 needed a real choice between competing members. Both ranges lie inside [Goymer's census of every prime gap through 10¹⁶](https://doi.org/10.5281/zenodo.24638528) (Lee Goymer, 29 November 2026, unrefereed, with certificates and code), so this is an independent replication of part of that census with a separately written program, not a new range. A run to 10¹³ by [Hirotaka Shimizu](https://doi.org/10.5281/zenodo.23073168) (1 October 2026, unrefereed) covers both ranges too.

**Comparison with the census (27 December 2026).** The number of runs with competing members agrees exactly in all 74 blocks that make up [10¹², 2.85×10¹²), 47,990 in total. Below 2.5×10¹⁰ the counts are 62,237 here and 62,236 in the census, which leaves out the run 8, 9, 10 by convention. All 1,162,195 certificates in the census were also rechecked with separate code (both primes, every member of the gap, every factor, distinct assigned primes), with no error. That confirms the certificates; that no gap higher up was missed rests on the census's own computation.

The figure shows why the conjecture gets easier in practice as numbers grow: members that need a choice become rare, roughly as fast as smooth numbers thin out.

![Members that need a choice, per run, at heights 10⁷ to 10¹²](/n-prime/erdos/e4_grimm_profile.png)

## #458 The lcm jump across a prime gap

Let lcm(1…n) be the least common multiple of 1, 2, …, n. Each time n reaches a prime p it gets multiplied by p; each time n reaches a prime power q^a (like 121 = 11² or 125 = 5³) it gets multiplied by q. Erdős and Graham asked whether everything collected *inside* a gap between consecutive primes is always smaller than the prime that opens the gap.

**Reformulation.** The question is exactly whether J, the product of the bases of the prime powers inside the gap, is less than the prime p_k that starts it. In the gap 113…127 the powers are 121 = 11² and 125 = 5³, so J = 55 < 113.

**Exponent budget (proved).** If the gap is shorter than 2√p_k, which holds for every gap ever checked, each power q^a inside contributes at most p^(1/a), and the exponents present must be pairwise coprime. To reach p you need the fractions 1/a to add up to about 1. Two powers give at most 1/2 + 1/3 = 5/6, so **a failure needs at least three prime powers in one prime gap**, and unless a square and a cube sit in the same gap, at least five.

![Exponent budgets: which combinations of prime powers could break the inequality](/n-prime/erdos/e2_exponent_budget.png)

**Computation.** Every gap around a prime power up to 10¹², and every gap around a cube or higher prime power up to 10²⁴, was examined exactly. Combined with the known fact that no prime gap below 4×10¹⁸ is longer than 1476, this proves the inequality **for every prime up to 4×10¹⁸**, and up to 10²⁴ if Legendre's conjecture holds for n ≤ 10¹². It does: Sorenson and Webster verified it to 7.05 × 10¹³, so the 10²⁴ range no longer assumes Legendre's conjecture (it still uses the BPSW test above 2⁶⁴) ([study L1](/n-prime/legendre/), 7 Dec 2026, 6:40 PM ET).

**Unexpected finding.** Only five prime gaps up to 4×10¹⁸ contain two prime powers, all tiny: (7, 11) with 8 and 9; (23, 29) with 25 and 27; (113, 127) with 121 and 125; (2179, 2203) with 2187 = 3⁷ and 2197 = 13³; and (32749, 32771) with 32761 = 181² and 32768 = 2¹⁵. After 32,771, **no prime gap holds more than one prime power** in the whole checked range. Each of the five is a famous near-miss between perfect powers: 9 − 8 = 1 (Catalan), 27 − 25 = 2 (Fermat), 125 − 121 = 4, 2197 − 2187 = 10, and **2¹⁵ − 181² = 7, the largest solution of Ramanujan's equation 2ⁿ − 7 = x²** (Ramanujan asked in 1913, Nagell proved the list complete in 1948). So the last prime gap that holds two prime powers is Ramanujan's. So the lcm never grows across a gap by more than the square root of the next prime there, far below the bound Erdős asked for.

![Jump exponent for every gap below 10¹⁰ that holds a prime power](/n-prime/erdos/e1_jump_exponents.png)

**A physical reading.** log lcm(1…x) is Chebyshev's staircase ψ(x). Riemann's explicit formula writes it as a sum of waves, one for each zero of the zeta function, the way a sound is a sum of tones. In that picture each prime is a click of height log p and each prime power an echo of height log q. Problem #458 asks whether the echoes between two clicks can ever add up to a whole click. In everything checked, past 32,771 there is never more than one echo between two clicks.

![The staircase ψ(x) near the gap 113…127: two echoes, log 11 + log 5, between the clicks](/n-prime/erdos/e3_psi_clicks.png)

## #677 Two blocks with the same lcm

lcm(5, 6, 7) = 210 = lcm(14, 15): two separate blocks of consecutive numbers with the same lcm. Erdős knew this and lcm(4, 5, 6, 7) = 420 = lcm(20, 21), expected very few more, and asked whether two blocks *of the same length* can ever match.

**Result.** Listing every block with lcm up to 10²¹ finds exactly two more coincidences: **lcm(9, 10, 11, 12) = 1980 = lcm(44, 45)** and **lcm(154, 155, 156) = 1,861,860 = lcm(1364, 1365)**. Every coincidence pairs a longer block with two consecutive numbers, and none has blocks of equal length. These two were not in the pages we could read (the database page, OEIS A399050), but may be known from the problem's forum.

![lcm of blocks of length 2 to 5; red lines join equal values](/n-prime/erdos/e5_lcm_blocks.png)

**Erdős's stronger version.** He also conjectured that two separate blocks of k ≥ 3 consecutive numbers have products with *the same prime factors* only finitely often. Listing every case up to 10⁸ gives 16 pairs for k = 3, 5 for k = 4, 2 for k = 5 and none for k = 6, all small. The largest, for k = 3, is 2650, 2651, 2652 against 58563, 58564, 58565: both blocks use exactly the primes 2, 3, 5, 11, 13, 17, 53 and 241. For k = 5: 13…17 against 48…52. The full lists are in the paper (Table 3) and the JSON.

## #850 Erdős–Woods

Can two different numbers x and y be such that x and y have the same prime factors, x+1 and y+1 do too, and x+2 and y+2 do too? For two steps there are answers: 75 and 1215, and the family x = 2^k − 2, y = 2^k(2^k − 2). For three steps none is known.

**Result.** A complete search (no limit on x, using the fact that y, y+1, y+2 must all have a repeated prime factor) finds exactly the known two-step solutions with y up to 10¹⁰, and no three-step solution with y up to 10¹⁰. A 2026 search already reached 4.6×10¹¹ for three steps, so this is an independent check by a different method. A 2026 online claim of a short proof that no solution exists contains a logical gap; the problem is still open.

![Two-step Erdős–Woods solutions up to 10¹⁰: the 2^k family and Mąkowski's pair](/n-prime/erdos/e6_woods_pairs.png)

## What did not give anything new

- Grimm (through 10¹⁶) and Erdős–Woods triples had already been searched further in 2026; our runs there are replications.
- #647 (divisor function, n > 24) already has a 2026 machine-checked certificate and a long forum record; no extendable range was found in the time available.
- #779 (primorial plus a prime) is verified to n = 1000; each further n needs hundreds of tests on numbers with thousands of digits, too slow to extend meaningfully here.
- For #458, the Legendre assumption is now covered to 10²⁴ by published verification ([study L1](/n-prime/legendre/)); going beyond 10²⁴ needs either a gap bound or a direct scan of every prime square, which grows too fast; this is where the method stops.

## Reproduce

```
pip install -e .
python -m nprime.erdos.grimm 1e12 1.025e12      # Grimm on a window
python -m nprime.erdos.census_check matching-cases.jsonl   # recheck the 10¹⁶ census certificates
python -m nprime.erdos.lcmgap 1e12 1e24         # #458, about 10 minutes
python -m nprime.erdos.lcmblocks 1e21           # #677, about 25 s
python -m nprime.erdos.woods 1 1e10 2           # #850 pairs (3 for triples)
```
