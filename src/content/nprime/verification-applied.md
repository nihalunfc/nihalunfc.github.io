---
title: "Verification of the applied and Clay papers"
summary: "Nine papers checked twice: every proof step re-derived and the key numbers recomputed with independent code, then a referee pass on assumptions, novelty, statistics and citations. Two stand as written, six get a new version, and two statements in the P vs NP study are withdrawn."
status: Live
order: 1.62
theme: verification
date: 2026-12-07T18:35:00-05:00
updated: 2026-12-07T18:42:00-05:00
links:
  - { label: "Full verification record (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-07-applied-clay.md" }
  - { label: "Independent check scripts", href: "https://github.com/nihalunfc/nprime/tree/main/docs/reviews/applied-clay-checks" }
  - { label: "Verification of the number-theory papers", href: "/n-prime/verification/" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "Pass 1: proofs re-derived, key numbers recomputed", done: true }
  - { name: "Pass 2: assumptions, novelty, statistics, citations", done: true }
  - { name: "New versions on the paper pages and Publications", done: true }
  - { name: "P vs NP study v1.1", done: true }
  - { name: "Specialist checks of the items listed below", done: false, state: waiting, note: "Needs outside specialists in each field to read the flagged items; requests go out with the paper" }
---
**Verification pass, 7 December 2026.** Each paper was checked twice. The first pass re-derived every proof step and recomputed the main numbers with code written separately from the study code. The second pass read each paper the way a hostile referee would: hidden assumptions, novelty claims against the literature, statistical claims, circular arguments and missing citations.

| Paper | Verdict | Version now |
|---|---|---|
| [Primes in nature: a sieve or a resonance](/n-prime/nature/) | Revised | v1.1 |
| [N6 in real signal-processing systems](/n-prime/practical/) | Sound (one statement made precise) | v1.1 |
| [When does a deep sparse network start to learn?](/n-prime/onset/) | Sound | v1.0 |
| [How large must a crowd be?](/n-prime/emergence/) | Revised | v1.1 |
| [How sharply does a Turing pattern switch on?](/n-prime/turing/) | Sound (wording made precise) | v1.1 |
| [P vs NP through phase transitions](/n-prime/p-vs-np/) | Two statements withdrawn | v1.1 |
| [Clay problems with data](/n-prime/clay/) | Revised | v1.1 |
| [Hodge census](/n-prime/hodge/) | Sound | v1.3 |
| [Meaning for maths with no known use](/n-prime/meaning/) | Revised, one equivalence withdrawn | v1.2 |

**What stands.** Every number in the primes-in-nature study was reproduced exactly from freshly computed zeta zeros, and the N6 table (first wrong calls 173, 331, 653, 1,259 and 3,061, the 0.0705 law) was reproduced with separate code. The learning-onset formula matches the graph distance on 12 of 12 random networks across five new seeds, and both of its proofs hold. The emergence floor correction, the Turing onset laws and the Turing boundary were re-derived. The Hodge coset law was confirmed by brute force (exactly 2,880 and 4,320 classes for degrees 25 and 35), and the prime-power completeness proof holds step by step. The Banach–Tarski rotations stay inside the Ramanujan bound up to degree 58 (largest 0.8652 at degree 30) in an independent computation. The 2-SAT window closes as N^−0.32 on a finer grid, close to the proven N^−1/3.

**What changed.**
- *Primes in nature v1.1.* The clock-sieve fault law is now measured over 30 seeds: n* ≈ 2.5 σ^−0.82 (exponent −0.8 ± 0.2). The bandwidth result separates two criteria: ranking every prime power above its neighbours needs T ≳ 4.9x, while a plain threshold first errs at x ≈ T/3.4 to T/3.9.
- *Emergence v1.1.* For percolation the onset rule follows from the size of the largest component below threshold, which gives exponent 3 exactly. The headline correlation for frequency layouts is r = 0.90 over all 13 layouts. The Erdős–Kac scale is x ≈ 10^(4×10⁹).
- *Clay v1.1 and Hodge v1.3.* The fourfold classes counted by 144(m − 5) are Aoki's standard cycles, already known to be algebraic; the Hodge conjecture for these fourfolds is proven (da Silva Jr. for degrees up to 100 prime to 6; Jumagulov 2026 for every odd degree up to 199). What the count adds is the exact number.
- *Meaning v1.2.* A Sato–Tate discrepancy rate N^(−1/2+ε) would imply the Riemann hypothesis for all symmetric powers of Δ; the reverse is not known. The Monster module is within 10% of the Cardy entropy from the very first level.
- *N6 v1.1 and Turing v1.1.* Two statements made precise: the zero test still applies below 37² (every standard size passes from 250 zeros), and the Turing prediction takes the simulated amplitude above threshold as its input.
- *P vs NP v1.1.* Two statements are withdrawn. 3-XORSAT does have a power-law window: on a fine grid it closes as N^−0.57, consistent with the proven N^−1/2. Local search on 3-XORSAT already fails at α ≈ 0.6, below the clustering threshold 0.818, so clustering is not the demonstrated cause. The factoring result stands: trial division by primes has a local exponent of about 0.45 over 16–40 bits, matching the measured 0.46.

**For specialists.** These items are correct as far as checked, but their novelty needs an expert: the drifting clock sieve and its decorrelation; the relation ν̄ ≈ 1/δ_D for Kuramoto frequency layouts; the Banach–Tarski pair staying Ramanujan to degree 58 and the edge deficit of quadratic-symbol matrices; and completeness of the Hodge coset law for composite degrees.
