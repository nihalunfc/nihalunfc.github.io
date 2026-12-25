---
title: "Verification of the number-theory papers, group B"
summary: "Eight papers checked twice: every proof step re-derived and the key numbers recomputed, both by rerunning the study code and with independent code, then a referee pass on assumptions, novelty, statistics and citations. Goldbach stands as written; the other seven get a new version (two of them for citations only), and no result is withdrawn."
status: Live
order: 1.61
theme: verification
date: 2026-12-07T18:30:00-05:00
updated: 2026-12-07T18:30:00-05:00
links:
  - { label: "Full verification record (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-07-group-b.md" }
  - { label: "Independent check scripts", href: "https://github.com/nihalunfc/nprime/tree/main/docs/reviews/group-b-checks" }
  - { label: "Group A verification", href: "/n-prime/verification/" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "Pass 1: proofs re-derived, key numbers recomputed", done: true }
  - { name: "Pass 2: assumptions, novelty, statistics, citations", done: true }
  - { name: "New versions on the paper pages and Publications", done: true }
  - { name: "Specialist checks of the novelty items listed below", done: false, state: waiting, note: "Needs outside specialists in each field to read the flagged items; requests go out with the paper" }
---
**Verification pass, 7 December 2026.** Each paper was checked twice. The first pass re-derived every proof step, reran the study code from a clean copy of the repository, and recomputed the main numbers with code written separately from the study code. The second pass read each paper the way a hostile referee would: hidden assumptions, novelty claims against the literature, statistical claims, circular arguments, missing citations and categories.

| Paper | Verdict | Version now |
|---|---|---|
| [Goldbach partition counts](/n-prime/goldbach/) | Sound | v1.1 |
| [Odd perfect numbers](/n-prime/odd-perfect/) | Sound, one related citation added | v0.2 |
| [Collatz as an emergent system](/n-prime/collatz/) | Corrected | v1.2 |
| [Mersenne and Fermat heuristics](/n-prime/mersenne-fermat/) | Corrected (minor) | v1.2 |
| [Erdős problems by computation](/n-prime/erdos/) | Corrected (minor) | v1.2 |
| [Pre-registered anomaly search](/n-prime/anomaly/) | Corrected (minor) | v1.2 |
| [Riemann zero spacing entropy](/n-prime/zero-entropy/) | Corrected (formula sign; numbers unchanged) | v1.3 |
| [Harish-Chandra, Selberg and the Riemann zeros](/n-prime/harish-chandra/) | Sound, two citations made precise | v1.2 |

**What was rerun.** The Mersenne and Fermat study, the Harish-Chandra study and the Collatz study were run again in full; every number in their result files came back identical (208, 567 and every Collatz verdict). The search over odd squares up to 2.25 × 10¹⁸ again finds only Descartes' and Voight's spoofs, and an independent search to 10¹⁶ agrees. Independent code reproduces the Goldbach counts G(100) = 6, G(1000) = 28 and G(10⁶) = 5402, the Fano factor (0.287 near 7 × 10⁶) and the neighbour correlations (r = 0.956); every equal-lcm coincidence up to 10¹³, including 1980 and 1,861,860; the Erdős–Woods pairs; the prime and twin counts in a window at 10¹⁸ (483,161 primes, 15,559 twin pairs, identical to the study's counts); the GUE spacing entropy 0.53303 and the constant κ = 0.4101; and the geodesic bias −2.05 to −2.11 from reduced quadratic forms.

**What stands.** The parity lemma for odd spoofs, the cycle bound and exact 2-cycle count for the θ family, the exponent-budget lemma and the prime-power theorem for Erdős #458 (including its conditional part), the factorial-cumulant form of the gap law, the derivation of the −2√x geodesic bias from φ(½) = −1, and every pre-registered verdict.

**What changed.**
- *Collatz v1.2.* At θ = 5/2 the random-walk law gives 1 − r = 0.65092, which is within 0.07% of the Kontorovich–Lagarias exponent 0.65049 rather than equal to it. The family n/2, ⌈θn⌉ is Mignosi's map (1995), and Brocco (1995) showed it has infinitely many loops for Pisot and Salem θ; both are now credited. The cycle theorem, the 1/δ loop law and the escape law across the family are unaffected.
- *Mersenne and Fermat v1.2.* Telling the two per-exponent models apart at three standard deviations needs about eight times as many exponents. Domínguez had already noted that the p − 1 signal may be only the power of 2; the paper now says it measures that.
- *Erdős v1.2.* Grimm's conjecture is verified directly on [1, 2.5 × 10¹⁰] and [10¹², 2.675 × 10¹²); the stretch in between rests on an unrefereed 2026 run, and the paper now says so.
- *Anomaly search v1.2.* The data reach about four orders of magnitude beyond the largest earlier comparison of gap formulas with counts (Wolf, 2⁴⁸).
- *Zero entropy v1.3.* The constant is κ = ∫ r₂ log p∞ ds = 0.41007.
- *Harish-Chandra v1.2, odd perfect v0.2.* Sarnak (1982), Kaneko's 9/13 and Tóth (2025) cited precisely.

**For specialists.** Correct as far as checked, but these need an expert before any priority claim: the sub-Poissonian Fano factor of Goldbach counts and its half-explained size; the 1/δ count law for loops near 2^(L/a); the N_eff⁻³ term in the zero-spacing entropy; and the numerical claim that the Riemann-zero resonances are visible in class-number data with the predicted phase.

**Not redone in full.** The largest runs (Goldbach windows at 10⁹ and 10¹⁰, the sixteen anomaly windows, zeros above 10⁶, Grimm above 10¹², #458 to 10²⁴) were spot-checked on smaller ranges rather than repeated.
