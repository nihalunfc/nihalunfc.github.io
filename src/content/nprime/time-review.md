---
title: "How much time is there? The review"
summary: "One paper that brings the whole time and entropy line of work together: the definition of the quantity of time, its theorems, what instants cost, the primes and the Riemann zeros as clocks, every registered test on real data with its verdict, every failure, and the open problems."
status: Live
order: 0.601
theme: time
date: 2026-12-14T15:19:00-05:00
updated: 2026-12-14T15:19:00-05:00
links:
  - { label: "Review draft v0.1 (PDF)", href: "/downloads/science/n-prime/Time-Review-Paper-v0.1.pdf" }
  - { label: "Review source (.tar.gz)", href: "/downloads/science/n-prime/Time-Review-Paper-v0.1-source.tar.gz" }
  - { label: "The theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Thirteen tests", href: "/n-prime/time-tests/" }
  - { label: "Negative and null results", href: "/n-prime/negative-results/" }
versions:
  - version: "0.1"
    time: 2026-12-14T15:19:00-05:00
    pdf: /downloads/science/n-prime/Time-Review-Paper-v0.1.pdf
    changes:
      - "Review draft v0.1 (Nihal Vellaramkallingal Sulaiman), 15 pages: framework, theorems, tests, failures, open problems. Studies still running on 14 December are marked in progress."
      - "PDF SHA-256 5fc0604abe56a0397db7d6b432c8c55ffa56d3be69149859ad99c9ad753825d8"
      - "Source bundle SHA-256 b4465ec7b9797ec009bd903ea0eaf719ae70c807dfef694262c48047b1a10c6d"
parts:
  - { name: "Framework, axioms and prior work", done: true }
  - { name: "Theorems: structure of the count, what instants cost, quantum clocks", done: true }
  - { name: "Primes and Riemann zeros as clocks", done: true }
  - { name: "Every registered test on data, with verdicts", done: true }
  - { name: "Failures and open problems", done: true }
  - { name: "Results of the studies running on 14 December", done: false }
---
**Review.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**What it is.** The papers on time and entropy each answer one part of a question: how much time does a physical system hold? This review puts them in one frame. The answer it follows is a count: the time a system holds is the number of moments of its history that its own state can tell apart, `$N_T = e^{I(t;X_t)}$`.

![The primes read as a clock, and the verdicts of the registered tests](/n-prime/time-review/review_fig1.png)

## What the review covers

1. **Framework.** Four axioms, where the definition came from (the cavity model, where `$N_T - 1 = S/(k\ln x)$` exactly) and the prior work it builds on (Monti and ten Wolde for the count of time points; Roldán et al. for the arrow floor; Esposito and Van den Broeck for the non-adiabatic entropy).
2. **Structure of the count.** Bounds, coarse-graining, mean novelty, reversal invariance (the count measures duration, not direction) and a second law for accumulated time.
3. **What instants cost.** Bounded memories get time only while relaxing (proved, machine-checked); counters as a square root of entropy production in the long run (the sharper every-length ceiling `$F_0+\sqrt{\Sigma/4\pi}$` survived 304,964 registered cases, then fell to small equilibrium counterexamples found on 14 December; the next version of the review reports this); time-stamped records linearly; resonators beat the counter ceiling by `$2Q$`; quantum clocks have their own ceiling and an exact ideal value.
4. **Duration and direction.** Direction is cheaper than duration: 1.758 nats fix the direction at 90%, while two instants cost about 29 nats.
5. **The primes and the zeros as clocks.** The primes hold a fraction approaching `$e^{\gamma-1}$` of their ticks; six forecasts registered before computing, from `$10^{10}$` to `$4\times10^{18}$`, all hit. The Riemann zeros tick far more regularly (0.9126).
6. **Every test on data,** in one table: colloids, satellite clocks, pulsars, ice cores, living clocks, the brain, motors, tree rings, oscillators, erasure.
7. **What failed and what it taught,** and the **open problems** in order of importance.

## Status

Draft v0.1. Several studies started on 14 December (a proof attempt for the counting ceiling, the quantum coherence result, a brain test with anaesthesia depth, a better clock, a uniqueness theorem, the universe's origin, physics laws in count form) are marked **in progress** in the PDF and will be folded into the next version as they finish.
