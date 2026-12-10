---
title: "Verification of the flagship paper"
summary: "The flagship paper, How much time is there?, checked twice: every proof re-derived and the key numbers recomputed with separate code, then a referee pass on assumptions, novelty and comparisons. No result is withdrawn. One error estimate and four claims are made precise in v1.1, which also comes as a 3-page short version."
status: Live
order: 1.63
theme: verification
date: 2026-12-08T00:15:00-05:00
updated: 2026-12-08T00:15:00-05:00
links:
  - { label: "Full verification record (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-08-quantity-of-time.md" }
  - { label: "Independent check script", href: "https://github.com/nihalunfc/nprime/tree/main/docs/reviews/quantity-checks" }
  - { label: "The paper's page", href: "/n-prime/quantity-of-time/" }
  - { label: "Physics papers", href: "/n-prime/verification-physics/" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "Pass 1: proofs re-derived, key numbers recomputed", done: true }
  - { name: "Pass 2: assumptions, novelty, comparisons, citations", done: true }
  - { name: "Paper v1.1 and short version on the paper page and Publications", done: true }
  - { name: "Specialist checks of the items listed below", done: false, state: waiting, note: "Needs outside specialists in each field to read the flagged items; requests go out with the paper" }
---
**Verification pass, 8 December 2026.** The flagship paper [How much time is there?](/n-prime/quantity-of-time/) was checked in the same two passes as the other N Prime papers. The first pass re-derived each proof and recomputed the main numbers with a script that does not import the study code. The second pass read the paper as a hostile referee would.

| Part of the paper | Verdict | Check |
|---|---|---|
| Definition `$N_T = e^{I(t;X_t)}$` and the bound `$N_T \le e^E$` | Sound | Holevo quantity of the history ensemble equals the clock–universe entanglement |
| L0: no memory gives `$N_T = O(1)$`; unbiased counter about 1.142 | Sound (wording) | continuum quadrature 1.1421780 against the lattice value 1.14208 |
| L1: counters grow as the square root of entropy | Sound; error statement corrected | Gaussian-continuum method matches the lattice values to 4 digits |
| L2: records grow in step with entropy | Sound; condition added | Monte Carlo 39.33 against exact 39.39 (N = 1000, p = 0.1) |
| Emergence onset = one nat (Curie–Weiss) | Sound; prior work cited | separate bisection: `$N^*\varepsilon^2$` constant at 0.85 over a factor 5 in `$\varepsilon$` |
| Arrow of time at 3.29 nats; direction before duration | Sound; comparison restated | matched half-bit test: 2.1 against 8.0 nats |
| Primes as a clock; residue memory | Sound; caveats added | separate sieve to `$10^7$`: 0.74188, equal to the paper; residue rates add (mod 15: 0.6934 against 0.6893) |

**What stands.** All four laws, the onset rule in Curie–Weiss, the 3.29-nat arrow, the exact prime-clock formula and its limit `$e^{\gamma-1}$` under Hardy–Littlewood, and the residue memory of the primes. Every number that was recomputed agrees with the paper.

**What changed in v1.1.**
- *Counter law.* The exact count sits a constant of about 0.37 instants above `$\sqrt{J^2T/4\pi D}$`, so the relative gap depends on the bias: 6.1% at bias 0.05, 1.4% at 0.2, 0.6% at 0.5 and 0.25% at 0.9 after 100,000 jumps. The uncertainty-relation bounds apply to this growth law (at bias 0.05 the exact count is 6.69 and the bound 6.31).
- *Direction before duration.* Measured on matched information, half a bit about direction needs 2.1 nats and half a bit about the time 8.0 nats: direction comes about four times sooner. A full bit about the time needs about 29 nats.
- *Records.* The linear law holds for ordered records, where each tick opens a fresh register (tape, tree rings, sediment layers). Records store their entropy and counters dissipate it; erasing records costs heat (Landauer).
- *Emergence.* Reading phase transitions through the distinguishability of neighbouring states goes back to the fidelity approach (Zanardi and Paunković 2006) and Fisher information (Prokopenko et al. 2011). The paper's own contribution is the onset size at fixed distance from threshold and the exact agreement of the twin and one-nat criteria.
- *Primes.* The detection test is stated as the sieve expressed in nats; at a given height the residue memory grows like `$\ln\ln\ln x$`; and the prime-clock statistic for all primes to N carries a slowly vanishing term from the global mean gap.

**Short version.** A 3-page version in two-column letter format, with the same results and the v1.1 statements, is on the [paper page](/n-prime/quantity-of-time/) ([PDF](/downloads/science/n-prime/Quantity-of-Time-Letter-v1.1.pdf)).

**For specialists.** Correct as far as checked, but these need an expert: whether time as `$e^{I(t;X_t)}$` has an earlier statement in the literature on the thermodynamics of clocks (closest found: Prech et al. 2025; Meier et al. 2023); a rigorous proof of the counter law with its constant 0.36–0.38; and the onset rule beyond the Gaussian argument.
