---
title: "How much time is there? The review"
summary: "One paper that brings the whole time and entropy line of work together: the definition of the quantity of time, its theorems, what instants cost, the primes and the Riemann zeros as clocks, every registered test on real data with its verdict, every failure, and the open problems."
status: Live
order: 0.601
theme: time
date: 2026-12-14T15:19:00-05:00
updated: 2026-12-14T17:40:00-05:00
links:
  - { label: "Review draft v1.2 (PDF)", href: "/downloads/science/n-prime/Time-Review-Paper-v1.2.pdf" }
  - { label: "Review source (.tar.gz)", href: "/downloads/science/n-prime/Time-Review-Paper-v1.2-source.tar.gz" }
  - { label: "The counting ceiling: proofs and counterexamples", href: "/n-prime/counting-ceiling/" }
  - { label: "The theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Thirteen tests", href: "/n-prime/time-tests/" }
  - { label: "Negative and null results", href: "/n-prime/negative-results/" }
versions:
  - version: "1.2"
    time: 2026-12-14T17:40:00-05:00
    pdf: /downloads/science/n-prime/Time-Review-Paper-v1.2.pdf
    changes:
      - "Classical ring share in the better-clock paragraph stated with its caveat (not comparable with the stress-test shares; the expression fails near equilibrium)."
      - "PDF SHA-256 1e4bc3f9c263ab4053373ba5c53f4d3cb355367656b094990cb88af51bee0824"
      - "Source bundle SHA-256 f30152ba5de456334f5c6dc249020b7042a38eb752bd5012f96839a4597ae6bc"
  - version: "1.1"
    time: 2026-12-14T17:36:00-05:00
    pdf: /downloads/science/n-prime/Time-Review-Paper-v1.1.pdf
    changes:
      - "Better-clock paragraph now gives the design as tested (16-site coherent ring, 6 nats per tick, 34.9 instants for 1161 nats; 13 times below the classical making price)."
      - "PDF SHA-256 2257f5af4539907deb970f47a2a0d608acdb17984d4a50d3acb72005cd1233de"
      - "Source bundle SHA-256 5a44947984907e7a4fc1dbf914fc9b22af1c77f2df3449b734cd80c5c030f100"
  - version: "1.0"
    time: 2026-12-14T17:31:00-05:00
    pdf: /downloads/science/n-prime/Time-Review-Paper-v1.0.pdf
    changes:
      - "Review v1.0, 18 pages: adds the results of the studies run on 14 December (uniqueness of the measure, event ceiling, refutation of the sharp counting ceiling, two currencies of excess entropy, partial readouts, laws of physics in count form, graded brain states, felt duration, the Big Bang tests, a coherent ring clock, why one nat)."
      - "PDF SHA-256 2f8e6667f06d9c745cdb0898c71746edede96a2bbbefe505784629c0fcc5c895"
      - "Source bundle SHA-256 1845e7a7b4596d7cee07135cfc737e9263ff5759ea5aeb38337a4598b70eaee8"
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
  - { name: "Results of the studies run on 14 December", done: true }
---
**Review.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**What it is.** The papers on time and entropy each answer one part of a question: how much time does a physical system hold? This review puts them in one frame. The answer it follows is a count: the time a system holds is the number of moments of its history that its own state can tell apart, `$N_T = e^{I(t;X_t)}$`.

![The primes read as a clock, and the verdicts of the registered tests](/n-prime/time-review/review_fig1.png)

## What the review covers

1. **Framework.** Axioms, where the definition came from (the cavity model, where `$N_T - 1 = S/(k\ln x)$` exactly), the prior work it builds on (Monti and ten Wolde for the count of time points; Roldán et al. for the arrow floor; Esposito and Van den Broeck for the non-adiabatic entropy), and a uniqueness theorem: five natural requirements leave exactly `$e^{I(t;X_t)}$`.
2. **Structure of the count.** Bounds, coarse-graining, mean novelty, reversal invariance (the count measures duration, not direction), and a second law for accumulated time, with its repair for observers who see only part of the state.
3. **What instants cost.** Bounded memories get time only while relaxing (proved, machine-checked). Counters grow as a square root of entropy production in the long run and no faster than their event rate allows (which recovers Meier et al.'s accuracy–resolution trade-off). The sharper every-length ceiling `$F_0+\sqrt{\Sigma/4\pi}$` survived 304,964 registered cases, then fell to small equilibrium counterexamples. Time-stamped records give time linearly; resonators beat the counter ceiling by `$2Q$`; coherence turns into time without being spent, so coherent clocks behave as records and classical ones as counters.
4. **Duration and direction.** Direction is cheaper than duration: 1.758 nats fix the direction at 90%, while two instants cost about 29 nats.
5. **The primes and the zeros as clocks.** The primes hold a fraction approaching `$e^{\gamma-1}$` of their ticks; six forecasts registered before computing, from `$10^{10}$` to `$4\times10^{18}$`, all hit. The Riemann zeros tick far more regularly (0.9126).
6. **Every test on data,** in one table: colloids, satellite clocks, a quantum-dot clock, pulsars, ice cores, tree rings, living clocks, felt duration, the brain under anaesthesia and in sleep, motors, oscillators, erasure, and cosmological data on the Big Bang, dark energy and dark matter.
7. **What failed and what it taught,** and the **open problems** in order of importance.

## Status

Draft v1.2 (14 December 2026). v1.0 was issued at 5:31 PM ET. It folds in every study run on 14 December. Earlier version: v0.1 (3:19 PM ET).
