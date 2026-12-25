---
title: "Verification of the number-theory papers, group A"
summary: "Eight papers checked twice: every proof step re-derived and the key numbers recomputed with independent code, then a referee pass on assumptions, novelty, statistics and citations. Two papers stand unchanged, five get a new version, and the Kaprekar paper was corrected in its own round 2. One comparison is withdrawn from the entropy-based time paper."
status: Live
order: 1.6
theme: verification
date: 2026-12-07T18:22:00-05:00
updated: 2026-12-07T18:22:00-05:00
links:
  - { label: "Full verification record (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-07-group-a.md" }
  - { label: "Independent check scripts", href: "https://github.com/nihalunfc/nprime/tree/main/docs/reviews/group-a-checks" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "Pass 1: proofs re-derived, key numbers recomputed", done: true }
  - { name: "Pass 2: assumptions, novelty, statistics, citations", done: true }
  - { name: "Corrected versions on the paper pages and Publications", done: true }
  - { name: "Specialist checks of the novelty items listed below", done: false, state: waiting, note: "Needs outside specialists in each field to read the flagged items; requests go out with the paper" }
---
**Verification pass, 7 December 2026.** Each paper was checked twice. The first pass re-derived every proof step and recomputed the main numbers with code written separately from the study code. The second pass read each paper the way a hostile referee would: hidden assumptions, novelty claims against the literature, statistical claims, circular arguments, missing citations and arXiv categories.

| Paper | Verdict | Version now |
|---|---|---|
| [Madhava's corrections at every depth](/n-prime/kerala/) | Sound | v1.1 |
| [The chakravala](/n-prime/chakravala/) | Corrected | v1.3 |
| [Kaprekar's routine and self numbers](/n-prime/kaprekar/) | Corrected in its own round 2 | v1.1 |
| [Pillai's equation](/n-prime/pillai/) | Corrected (minor) | v1.2 |
| [The prime-gap constant D](/n-prime/gap-entropy/) | Sound | v1.0 |
| [Six open problems around Ramanujan](/n-prime/ramanujan/) | Sound | v1.1 |
| [Entropy-based time](/n-prime/entropic-time/) | One comparison withdrawn | v1.2 |
| [Synthesis: where formulas for the primes fail](/n-prime/paper/) | Sound | v1.2 |

**What stands.** All proofs in the Kerala paper hold, including the v1.1 proof that Madhava's diagonal corrections are Lagrange's continued fraction (each lemma checked numerically). The D paper's theorems hold: the closed form and 30-digit value of D, the convergence of the Hardy–Littlewood model, and the windows at 10⁷ and 10⁸, which were recounted exactly. The Kaprekar two-digit theorem, the Artin density 3A/2, the even-base decomposition and the new families hold. The synthesis paper's classical numbers, the N4 proof and the N6 normalisation hold. The Ramanujan paper's heuristics, its trace-zero lemma, Ramanujan's constant 1.393218 and the count of 59 zeros hold.

**What changed.**
- *Chakravala v1.3.* An odd ±4 can appear at up to four places in a cycle (2ε^(i/6), i = 1, 2, 4, 5), not only at one. Bhaskara's own d = 61 shows all four. Where his rule first fires is unchanged, and so are all the results about primes.
- *Entropy-based time v1.2.* Entropic time measures the number of events in a history to within 0.255/√n. That is not a comparison with a clock in physical time: against physical time it inherits the Poisson scatter of the events. Proposition 1 now covers cubic lattices, which are periodic. All numbers are unchanged.
- *Kaprekar v1.1.* The rational self-number density is refuted by the study's own round 2, and the list of small bases with a unique seven-digit cycle is completed.
- *Pillai v1.2, Ramanujan v1.1, synthesis v1.2.* One constant restated to six digits, one fit described more cautiously, and added or updated citations: Luca 2002, Guy D9, Wang 2026, and the companion D paper.

**For specialists.** These claims are correct as far as checked, but their novelty needs an expert: the Kerala-style correction for Euler's product (comparative prime number theory); the density-1/4 conjecture for non-differences of powers, to be read against Luca (2002); and the reading of history-entropy variance as clock resolution in the entropy-based time paper.
