---
title: "The entropy–time theory: axioms, theorems and how it can fail"
summary: "The theory behind How much time is there?, stated in one place: four axioms, every theorem with its status (machine-checked, proven, conditional, numerical, conjectural or refuted), the experiments that could break it, and the record of each prediction so far. New in this round: two machine-checked theorems. Instants of a bounded system are paid for in relaxation (non-adiabatic) entropy, not in steady dissipation. And no process can tell the direction of time with 90% confidence for less than 1.758 nats. Stress tests and independent reruns are included."
status: Live
order: 0.605
theme: time
date: 2026-12-14T00:25:00-05:00
updated: 2026-12-14T00:25:00-05:00
links:
  - { label: "Full ledger (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_THEORY.md" }
  - { label: "Lean proofs: EntropyTime.lean", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/EntropyTime.lean" }
  - { label: "Stress tests (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/TS_time_stress.json" }
  - { label: "Independent reruns (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/TR_time_rerun.json" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Brain: time count vs entropy production", href: "/n-prime/time-dissipation/" }
  - { label: "Physical clocks", href: "/n-prime/physical-clocks/" }
  - { label: "Machine-checked proofs", href: "/n-prime/proofs/" }
parts:
  - { name: "Axioms and every claim labelled by status", done: true }
  - { name: "Relaxation price and arrow floor proved and machine-checked (Lean 4)", done: true }
  - { name: "Stress tests S1–S5 (exact, random and adversarial)", done: true }
  - { name: "Independent reruns of the headline numbers", done: true }
  - { name: "Pre-registered within-session brain test of the two currencies", done: false, state: running, note: "next batch" }
  - { name: "Paper version with the new theorems", done: false, state: running, note: "next batch" }
---
**Study TS.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

The quantity of time of a history is the number of its instants that the system's own state can tell apart, N_T = e^{I(t; X_t)}. This page states the theory built on that count in one place: what is assumed, what is proved, what is only measured, and what would break it.

## Axioms

1. **Time is distinction.** The quantity of time is N_T = e^{I(t; X_t)}, with the moment t drawn uniformly from the history.
2. **Only what is held counts.** X_t is what the system physically holds at t; no outside clock is read.
3. **Classical dynamics.** Classical systems are Markov jump processes obeying local detailed balance, with entropy production measured in nats.
4. **Records.** A record is a degree of freedom that later dynamics does not change once it is written.

## The connection between entropy and time, in two currencies

**Duration and direction are different quantities.** A history and its time-reverse have exactly the same N_T, so the count cannot see which way time runs. Entropy production measures the direction. The two are linked only by inequalities, and each inequality fixes a price.

**1. Relaxation price (new, machine-checked).** For a system with bounded memory,

ln N_T ≤ D(p₀ ‖ π),

the non-adiabatic (excess) entropy the system still has to produce as it relaxes. Under detailed balance this is the free energy above equilibrium, (F − F_eq)/k_BT. Steady "housekeeping" dissipation, from cycles, rhythms and driven currents, does not appear. However large it is, it buys a bounded system no instants. In 600 random relaxing networks, N_T correlates with total entropy production at ρ = −0.70, with the housekeeping part at −0.72, and with the relaxation part at +0.71. On one fixed network, raising the housekeeping part 10⁴-fold lowers N_T from 1.022 to 1.000.

**2. Counting price.** Steady dissipation buys time only when something integrates it. A counter gains instants as the square root of the entropy it produces, N_T ≈ √(Σ/4π k_B). The sharp form tested here is N_T ≤ 1.142 + √(Σ/4π k_B) at every length. It survived an exact search over rings, 160 random networks and 12 adversarial climbs. It is tight only as Σ → 0, and the largest share of the ceiling any network used was 68%. Resonators are outside this law and beat it by exactly 2Q, which is why atomic clocks sit above the ceiling.

**3. Records.** Records laid down with a time stamp give instants in proportion to entropy (N_T − 1 = S/k ln x). The linear law needs the stamp, not permanence. Stamped records erased at 10% per tick still keep 211 of 251 instants after 1,000 ticks. Identical marks fall back to the square-root law (13 instants), and marks that fade fall to almost none (1.0–1.7).

**4. Arrow floor (new, machine-checked).** No process can tell a forward film from a reversed one with accuracy a for less than

Σ ≥ (2a − 1) ln(a / (1 − a)) nats,

which is 1.758 nats at 90%. The familiar 3.29 nats is the value for weakly driven systems, not a floor. The colloid data needed 8.0 nats, above both.

## What this says about the brain result

In the [brain study](/n-prime/time-dissipation/), states with more irreversible activity held fewer instants. The relaxation price predicts this. Fast irreversible rhythms are housekeeping: they buy no instants and they speed up forgetting. What raises the count is slow change that does not repeat. The next step is a registered test inside single recording sessions: the count should rise with the slow, non-stationary part of the entropy production and not with the steady part.

## Status of every claim

| Claim | Status |
|---|---|
| 1 ≤ N_T ≤ number of states; coarse-graining never raises N_T | machine-checked |
| Records: N_T − 1 = S/(k ln x); record limit e^{−h(p)/p} | machine-checked |
| Relaxation price ln N_T ≤ D(p₀‖π) | **machine-checked (new)** |
| Arrow floor (2a − 1) ln(a/(1 − a)) | **machine-checked (new)** |
| Counting law √(J²T/4πD) ≤ √(Σ/4π) | proven (asymptotic) |
| Sharp counting ceiling 1.142 + √(Σ/4π) | conjecture, survived stress tests |
| Second law: accumulated time information never falls | proven |
| A fixed-length stretch only loses instants | proven for Markov systems; **fails** for partly hidden ones (largest rise 0.0044) |
| Primes: N_T ≤ π(N); N_T/π(N) → e^{γ−1} | proven; limit conditional on Hardy–Littlewood |
| Quantum ideal clock e^{2(H_d − 1)}/d | proven; optimality checked up to d = 4 |
| One-nat onset of emergence | proven for Curie–Weiss; fails for first-order transitions |

## The ten predictions so far

| | Prediction | Result |
|---|---|---|
| P1 | Free diffusion holds 1.142 instants | pass (colloid, at most 1.123) |
| P2 | 90% arrow of time | floor 1.758 holds; the weak-drive value 3.285 failed on colloid data (8.0) |
| P3 | Direction about 4 times cheaper than time | order holds; measured ratio 10.6 |
| P4 | Kinesin below its ceiling | consistent (7–70 times below) |
| P5 | A clock read from its phase forgets days | partly supported (flies); no power in people |
| P6 | Resonators beat the ceiling by 2Q | pass |
| P7 | Quantum records 1 + Np | proven |
| P8 | One-nat exponent 2β + γ | proven for Curie–Weiss; partly supported in the brain |
| P9 | Registered prime-clock forecasts | 5 of 5 hits (10¹⁰ to 10¹⁴) |
| P10 | Planck times per Hubble time | not testable yet |

## Independent reruns

Every headline number was recomputed with code that shares nothing with the original: the free-diffusion constant 1.142178 (quadrature), the record law (exact at N = 3,000), e^{γ−1} = 0.655220, and the prime clock N_T/π(N) = 0.741876, 0.732927 and 0.725441 at 10⁷, 10⁸ and 10⁹ (own sieve). All agree with the paper.
