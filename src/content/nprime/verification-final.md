---
title: "Verification of the last six papers"
summary: "The six papers of the final set that had not yet been checked independently were checked twice: every proof step re-derived and the key numbers recomputed with independent code, then a hostile-referee pass on claims, prior work, statistics and labels. All six get a new version; no headline result is withdrawn."
status: Live
order: 1.63
theme: verification
date: 2026-12-08T05:40:00-05:00
updated: 2026-12-08T05:40:00-05:00
links:
  - { label: "Full verification record (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-08-final-six.md" }
  - { label: "Independent check scripts", href: "https://github.com/nihalunfc/nprime/tree/main/docs/reviews/final-six-checks" }
  - { label: "Number-theory papers, group A", href: "/n-prime/verification/" }
  - { label: "Number-theory papers, group B", href: "/n-prime/verification-b/" }
  - { label: "Physics papers", href: "/n-prime/verification-physics/" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "Pass 1: proofs re-derived, key numbers recomputed", done: true }
  - { name: "Pass 2: claims, prior work, statistics, labels", done: true }
  - { name: "New versions on the paper pages and Publications", done: true }
  - { name: "Specialist checks of the items listed below", done: false, state: waiting, note: "Needs outside specialists in each field to read the flagged items; requests go out with the paper" }
---
**Verification pass, 8 December 2026.** These six papers were the last of the final publication set without an independent check. Each was checked twice. The first pass re-derived every theorem, lemma and closed-form step and recomputed the key numbers with code written separately from the study code. The second pass read each paper the way a hostile referee would: overstated claims, prior work and citations, statistics, and whether each statement is labelled correctly as proven, measured, model or conjecture.

| Paper | Verdict | Version now |
|---|---|---|
| [Does motion make time? (with Density is not order)](/n-prime/origin-of-time/) | Corrected (wording and two values) | v2.1 |
| [The abc conjecture by three routes](/n-prime/abc/) | Corrected | v1.2 |
| [Prime gaps from the typical to the record](/n-prime/anomaly/) | Corrected | v2.1 |
| [Einstein's constant, Boltzmann's entropy and the cosmic horizon](/n-prime/cosmology/) | Corrected | v2.1 |
| [How far is Legendre's conjecture from failing?](/n-prime/legendre/) | Corrected | v1.2 |
| [Lehmer's totient problem](/n-prime/lehmer/) | Corrected (prior work) | v1.2 |

**What was recomputed independently.** Every abc hit with c < 10⁹ (22,316, matching OEIS A216370 at every decade), the Hall triples to 10⁹, and the growth-law fit. All 85 maximal prime gaps re-verified with BPSW, the 100 block maxima of the window at 2 × 10¹² with a separate sieve, the singular-series sums k₂ and k₃, and the extreme-value forecasts (first gap ≥ 1856 near 4.0 × 10²⁰). The Lehmer bounds at every small-prime cutoff up to 89 (1,991 at 53, 4,787 at 89, 951,980 for index 4), Pinch's 153,903-term sequence, and the Carmichael numbers to 10⁹ by a different method. Legendre's margin for every n ≤ 10⁷, 300 random n up to 10¹⁶, all 100 Bateman–Horn constants and the χ² tables. The record-clock counts (848 instants from 64 clocks), Jacobi time, the order-depth ladder, the 167 GWTC area ratios and the Bianchi IX Gauss map. The replicator, Fisher–Rao, Price and KL identities of the cosmology paper, and its posterior numbers on the saved chains (probability of a rising q today 0.96 and 0.36).

**What stands.** Every theorem and lemma, every pre-registered verdict, and every headline number apart from the changes below.

**What changed.**
- *Lehmer v1.2.* The previous bound for index 3 is Hagis (1988), 1,991 prime factors; the study's code returns exactly that number with the small primes limited to 5–53, and the new bound of 5,370 extends it. Lieuwens, Kishore, Grytczuk–Wójtowicz and Banks–Luca are now cited.
- *Legendre v1.2.* With each n's own logarithm the model's 95% band holds 12 of the 14 block maxima, and the single pre-registered band for n ≤ 10⁸ holds the worst case. The Riemann-hypothesis bound is stated in the published form of Carneiro, Milinovich and Soundararajan, and Legendre's conjecture is cited as verified to 7.05 × 10¹³. The Erdős #458 range to 10²⁴ no longer assumes Legendre's conjecture; it still uses the BPSW test above 2⁶⁴.
- *abc v1.2.* All counts are for c < 10⁹. The growth-law check on 10¹³–10¹⁸ is a retrodiction on published counts, and ABC@Home's 23.8 million triples below 2⁶³ are now compared with it (the law is 9% higher). The convergence check of the fourth registered test is inconclusive, and the Robert–Stewart–Tenenbaum and Joshi statements follow the sources exactly.
- *Prime gaps v2.1.* The sieved model with y = 23 also passes the out-of-sample test. The Gumbel shape is ξ = −0.04 ± 0.02. Records 76–85 have no refereed publication. The L² − 2L log L size of record gaps is credited to Wolf and Kourbatov–Wolf, and the k₂ argument is presented as a different heuristic route to it.
- *Cosmology v2.1.* The section on optimisation now says what it shows: the composition of a flat universe follows the replicator equation, a Fisher–Rao gradient flow of 1 − 2q, an exact rewriting of Friedmann's equations; the link to horizon entropy holds in ΛCDM. The entropy ledger uses one Egan–Lineweaver table throughout, so the universe before stars sat at 10^−34.3 of its maximum.
- *Origin of time v2.1.* The three Big Bang hypotheses are presented as untestable with current data. The GWTC area result is a consistency check of catalogue values, the holographic bound appears in Bousso's covariant form and the BKL picture as a conjecture, and the Janus-point numerics are credited as a reproduction of Barbour, Koslowski and Mercati.

**For specialists.** Whether ABC@Home's search over [10¹⁸, 2⁶³) is complete (if it is, the abc growth law runs 9% high there). A relativist's reading of the order-depth measure in "Density is not order": the choice of maximum entropy and the Planck-scale epoch count.
