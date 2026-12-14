---
title: "The entropy–time theory: axioms, theorems and how it can fail"
summary: "The theory behind How much time is there?, stated in one place: four axioms, every theorem with its status (machine-checked, proven, conditional, numerical, conjectural or refuted), the experiments that could break it, and the record of each prediction so far. New in this round: two bounds checked by machine. Instants of a bounded system are paid for in relaxation (non-adiabatic) entropy, not in steady dissipation, a corollary of known results with a new reading. And no process can tell the direction of time with 90% confidence for less than 1.758 nats, a bound due to Roldán and co-workers (2015). Stress tests and independent reruns are included."
status: Live
order: 0.605
theme: time
date: 2026-12-14T00:25:00-05:00
updated: 2026-12-14T16:59:00-05:00
links:
  - { label: "Short paper v1.0, draft (PDF)", href: "/downloads/science/n-prime/Which-Entropy-Pays-For-Time-Paper-v1.0.pdf" }
  - { label: "Brain test: registration and results (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_CURRENCIES.md" }
  - { label: "Full ledger (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_THEORY.md" }
  - { label: "Lean proofs: EntropyTime.lean", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/EntropyTime.lean" }
  - { label: "Stress tests (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/TS_time_stress.json" }
  - { label: "Independent reruns (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/TR_time_rerun.json" }
  - { label: "Thirteen further tests (study TT)", href: "/n-prime/time-tests/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Brain: time count vs entropy production", href: "/n-prime/time-dissipation/" }
  - { label: "Physical clocks", href: "/n-prime/physical-clocks/" }
  - { label: "Machine-checked proofs", href: "/n-prime/proofs/" }
parts:
  - { name: "Axioms and every claim labelled by status", done: true }
  - { name: "Relaxation price and arrow floor machine-checked (Lean 4)", done: true }
  - { name: "Stress tests S1–S5 (exact, random and adversarial)", done: true }
  - { name: "Independent reruns of the headline numbers", done: true }
  - { name: "Pre-registered brain test of the two currencies (49 fresh sessions, two designs)", done: true }
  - { name: "Flagship paper v1.6 with the new section", done: true }
  - { name: "Short paper: Which entropy pays for time?", done: true }
  - { name: "Results of the thirteen further tests folded in", done: true }
---
**Study TS.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

The quantity of time of a history is the number of its instants that the system's own state can tell apart, N_T = e^{I(t; X_t)}. This page states the theory built on that count in one place: what is assumed, what is proved, what is only measured, and what would break it.

## Axioms

1. **Time is distinction.** The quantity of time is N_T = e^{I(t; X_t)}, with the moment t drawn uniformly from the history. The same quantity, read as the number of time points a clock can tell apart, was used before for biochemical clocks (Monti and ten Wolde 2016; Monti, Lubensky and ten Wolde 2018). New here: its use as a general quantity of time, and the laws below.
2. **Only what is held counts.** X_t is what the system physically holds at t; no outside clock is read.
3. **Classical dynamics.** Classical systems are Markov jump processes obeying local detailed balance, with entropy production measured in nats.
4. **Records.** A record is a degree of freedom that later dynamics does not change once it is written.

## The connection between entropy and time, in two currencies

**Duration and direction are different quantities.** A history and its time-reverse have exactly the same N_T, so the count cannot see which way time runs. Entropy production measures the direction. The two are linked only by inequalities, and each inequality fixes a price.

**1. Relaxation price (machine-checked).** For a system with bounded memory,

ln N_T ≤ D(p₀ ‖ π),

the non-adiabatic (excess) entropy the system still has to produce as it relaxes. Under detailed balance this is the free energy above equilibrium, (F − F_eq)/k_BT. The inequality follows in two lines from known results (the non-adiabatic entropy of Esposito and Van den Broeck, 2010). What is new is what it says. Steady "housekeeping" dissipation, from cycles, rhythms and driven currents, does not appear. However large it is, it buys a bounded system no instants. In 600 random relaxing networks, N_T correlates with total entropy production at ρ = −0.70, with the housekeeping part at −0.72, and with the relaxation part at +0.71. On one fixed network, raising the housekeeping part 10⁴-fold lowers N_T from 1.022 to 1.000.

**2. Counting price.** Steady dissipation buys time only when something integrates it. A counter gains instants as the square root of the entropy it produces, N_T ≈ √(Σ/4π k_B). A sharper form, N_T ≤ 1.142 + √(Σ/4π k_B) at every length, survived an exact search over rings, 160 random networks, 12 adversarial climbs and a registered grid of 304,964 cases, but it is **false**: an equilibrium network with strongly unequal rates holds 1.1497 instants at Σ = 0 (study CP, 14 December 2026; with time scales spread further, up to 1.1996). The square-root law holds in the long run, and a ceiling set by the number of events holds at every length. Whether some larger constant works at every length is open. Resonators are outside this law and beat it by exactly 2Q, which is why atomic clocks sit above the ceiling.

**3. Records.** Records laid down with a time stamp give instants in proportion to entropy (N_T − 1 = S/k ln x). The linear law needs the stamp, not permanence. Stamped records erased at 10% per tick still keep 211 of 251 instants after 1,000 ticks. Identical marks fall back to the square-root law (13 instants), and marks that fade fall to almost none (1.0–1.7).

**4. Arrow floor (Roldán et al. 2015, machine-checked here).** No process can tell a forward film from a reversed one with accuracy a for less than

Σ ≥ (2a − 1) ln(a / (1 − a)) nats,

which is 1.758 nats at 90%. The bound is due to Roldán, Neri, Dörpinghaus, Meyr and Jülicher (Phys. Rev. Lett. 115, 250602, 2015). The familiar 3.29 nats is the value for weakly driven systems, not a floor. The colloid data needed 8.0 nats, above both.

## The brain test

In the [brain study](/n-prime/time-dissipation/), states with more irreversible activity held fewer instants. The relaxation price predicts this. Fast irreversible rhythms are housekeeping: they buy no instants and they speed up forgetting. What raises the count is slow change that does not repeat.

This was then tested in two public data sets never analysed before: mouse postsubiculum (31 sessions) and mouse visual cortex (18 sessions). The test was registered before any data were fetched. It used two designs: between sleep states, and between 5-minute windows inside one state.

| | Postsubiculum | Visual cortex |
|---|---|---|
| Steady irreversibility vs the count, between states | moves against it, 48 of 59 pairs | no clear direction, 27 of 46 |
| Slow drift vs the count, between states | moves with it, 26 of 27 | moves with it, 16 of 16 |
| Steady irreversibility, within one state (coefficient, 95% range) | −0.078 (−0.230 to +0.023): **passes** | −0.074 (−0.212 to +0.102): misses the bar by 0.002 |
| Slow drift, within one state | +0.173 (−0.093 to +0.394) | +0.183 (+0.042 to +0.327) |
| Firing rate vs the count, between states | moves with it, 54 of 59 | moves with it, 42 of 46 |

**Verdict: inconclusive, with no contradiction.** Steady irreversibility never bought instants: every estimate is negative and none of the ranges lies above zero. But the bar set in advance was met in only one of the two data sets. In visual cortex the result sits exactly on the bar: rerunning the random resampling with other seeds moves it to either side. The between-state design could not separate the two currencies, because wake differs from deep sleep in both at once. Inside a state, the count follows firing rate (the brain's energy use) most closely.

## Status of every claim

| Claim | Status |
|---|---|
| 1 ≤ N_T ≤ number of states; coarse-graining never raises N_T | machine-checked |
| Records: N_T − 1 = S/(k ln x); record limit e^{−h(p)/p} | machine-checked |
| Relaxation price ln N_T ≤ D(p₀‖π) | machine-checked (corollary of known results; new reading) |
| Arrow floor (2a − 1) ln(a/(1 − a)) | known (Roldán et al. 2015); machine-checked |
| Counting law √(J²T/4πD) ≤ √(Σ/4π) | proven (asymptotic) |
| Sharp counting ceiling 1.142 + √(Σ/4π) | **refuted** (study CP, 14 Dec 2026): equilibrium network with N_T = 1.1497 at Σ = 0; the excess grows with the spread of time scales (best known 1.1996), so whether any universal constant F* exists is open. Long-run square-root law and the every-length event ceiling hold |
| The laws need the full-state entropy production | measured: using only the visible part, a hidden counter breaks the ceiling in 15 of 90 cases (0 of 90 with the true value) |
| Quantum coherence buys more instants per nat | new: 0.39–0.53 of the ceiling per nat, against at most 0.08 classically |
| More entropy production, more instants, in chemical oscillators | **fails** (Spearman −0.09 and −0.71), as the relaxation price expects |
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
| P6 | Resonators beat the ceiling by 2Q | pass for good resonators; cheap clocks (quartz watch, OCXO, chip-scale atomic) fall below the counter ceiling |
| P7 | Quantum records 1 + Np | proven |
| P8 | One-nat exponent 2β + γ | proven for Curie–Weiss; partly supported in the brain |
| P9 | Registered prime-clock forecasts | all hits (10¹⁰ to 10¹⁴, and 0.693158 at 4 × 10¹⁸) |
| P10 | Planck times per Hubble time | withdrawn: it is an identity, not a prediction (checked to 2 × 10⁻¹⁶) |

## Independent reruns

Every headline number was recomputed with code that shares nothing with the original: the free-diffusion constant 1.142178 (quadrature), the record law (exact at N = 3,000), e^{γ−1} = 0.655220, and the prime clock N_T/π(N) = 0.741876, 0.732927 and 0.725441 at 10⁷, 10⁸ and 10⁹ (own sieve). All agree with the paper.
