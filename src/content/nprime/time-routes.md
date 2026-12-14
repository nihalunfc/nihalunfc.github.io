---
title: "Partial readouts, timing errors and a quantum-dot clock"
summary: "Three new pre-registered tests of the quantity of time. Two exact laws are proven for systems seen only in part, and a rising time count turns out to be a measurable sign of hidden memory. Any decoder that tells the time from a system's state now certifies a lower bound on its instants, which turns every ceiling into a floor on timing error. The theory is also tested on the public traces of a published quantum-dot clock (Wadhia et al., PRL 2025). Every result is logged, including three registered guesses that failed."
status: Live
order: 0.607
theme: time
date: 2026-12-14T15:25:00-05:00
updated: 2026-12-14T15:25:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Time-Routes-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Time-Routes-Paper-v1.0-source.tar.gz" }
  - { label: "Registrations (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/docs/research" }
  - { label: "Partial readouts: results (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PARTIAL_READOUT.md" }
  - { label: "Quantum-dot clock: results (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/QDOT_CLOCK.md" }
  - { label: "Timing errors and Mpemba: results (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_ROUTES.md" }
  - { label: "Every number (JSON)", href: "/n-prime/time-routes/results.json" }
  - { label: "The theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Thirteen earlier tests", href: "/n-prime/time-tests/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
versions:
  - version: "1.0"
    time: 2026-12-14T15:25:00-05:00
    pdf: /downloads/science/n-prime/Time-Routes-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): three pre-registered studies with verdicts."
      - "PDF SHA-256 cef2ab9b47e3b2d2a6498f07e784c70aafd8d0ba81c03a6b7f768298f5f7a034"
      - "Source bundle SHA-256 3478284305fb134e57b9dcb2fcee04344e9f8dbe0c0a6e6a6f9ea7ea347c95bc"
parts:
  - { name: "Three studies registered before any code ran (3:00–3:05 PM ET)", done: true }
  - { name: "Second law for partial readouts: two laws proven, 1,500 exact cases", done: true }
  - { name: "Timing error certifies instants (proof) and a Mpemba test", done: true }
  - { name: "Published quantum-dot clock: 36 public traces + simulated-null control", done: true }
  - { name: "Six further routes (feedback, synchrony, ageing, resetting, renewal clocks, Mpemba data)", done: false }
---
**Studies PR, NR and QD1.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** The theory behind [How much time is there?](/n-prime/quantity-of-time/) counts the time a system holds as N_T, the number of moments its state can tell apart. Earlier rounds proved and stress-tested its laws on [the ledger](/n-prime/time-theory/) and in [thirteen tests](/n-prime/time-tests/). One law was known to fail when only part of a system is seen. That is how every real measurement works. This round adds three new tests: a repair of that law, a link between timing error and the count, and a test on a clock built by another laboratory. Each was registered in a public repository before any code ran.

![Quantum-dot clock, partial readouts, and timing-error certificates](/n-prime/time-routes/routes.png)

## The log

| Test | Verdict | What happened |
|---|---|---|
| Second law for partial readouts | **Worked (new laws)** | A stretch of fixed length loses moments as it moves later, but only for the full state. Two replacements are proven. (1) The read count plus the *hidden time information* (what the unseen part knows about the moment) never rises. (2) The read count of a stretch rises by at most an amount computed from the readout alone, which is zero for a readout with no hidden memory. A rising count is therefore a witness of hidden memory. No violation occurred in 1,500 exact cases, and lumpable chains never rose (300 of 300). |
| Size of the rises | **Failed** | The registered guess was that one-step rises stay below 0.1 nats. An adversarial search reached 0.199 nats with five hidden states and a two-valued readout, still inside both bounds. |
| Timing error certifies instants | **Worked (proof)** | Any way of telling the time from a system's state, with mean squared error MSE, proves N_T ≥ T / √(2πe·MSE) (plus a grid term). Combined with the relaxation price, a system that starts D₀ nats from equilibrium cannot time an interval T better than about T·e^(−D₀)/4.13. For counters the best decoder certifies 0.855 of the exact count, and the simplest one (ticks ÷ rate) certifies 0.81. Both registered bars were passed. |
| Relaxation decoders | **Could not be run** | No random relaxation reached the registered N_T ≥ 2, because relaxing systems hold few moments (ln N_T ≤ D₀). Below that size the certificate recovers a median 0.87. |
| Mpemba: do hotter bodies hold fewer moments? | **Partly** | The relaxation price held in all 3,800 histories. The count followed the distance still to relax in 100% of pairs. But hot starts held fewer moments in only 4 of 57 Mpemba pairs, against the registered 30%, and by negligible amounts. |
| Quantum-dot clock: relaxation price | **Worked** | 36 public traces of a germanium double quantum dot (Wadhia et al., PRL 135, 200407, 2025). After the dot empties, its state holds at most 1.8% of the moments the price allows, within 1% of the fitted model in every trace. |
| Quantum-dot clock: records are paid by the recorder | **Worked** | At zero bias the dot's own dissipation allows at most 1.2–1.5 moments. The recorded jump sequence holds 4–10 moments in one minute and 8–20 in five. The ceiling is restored only when the sensor's entropy (at least 10⁹ k_B per tick) is included; it then holds by four orders of magnitude. |
| Quantum-dot clock: counter law and ceiling | **Failed as registered** | The net charge counter matched the model within 15% in 14 of 20 cases (bar 15 of 20). At five-minute windows, 4 of 36 point estimates sat above the clockwork ceiling. A simulated-null control shows the estimator reads 0.03–0.08 high at that window on 30-minute traces, which covers four of them. One trace (1.264 against a ceiling of 1.236) stays open. |
| Quantum-dot clock: precision ↔ count | **Partly** | N_T ≈ √(S·T/2π) + 0.37, with S the clock precision used by the experimenters, holds for the net counter (6 of 8). It does not hold for the jump record (23 of 45 overall), whose increments are wider than Gaussian over five minutes. |

## What this adds

- **Partial views have their own second law.** It can be checked on any recorded signal, and a violation of the old law becomes a measurement of hidden memory.
- **Timing precision and the count of moments are the same budget.** Every ceiling on N_T is now a floor on how well a system can know how much time has passed, and every decoder run on data is a lower bound on N_T.
- **The theory survives an independent experiment.** On someone else's quantum hardware, records are paid for by the recorder. In five minutes the charge sensor spends about 9×10¹⁰ nats for about 20 moments. The counting ceiling would need about 4,500.

## Next routes (registered, not run)

Measurement and feedback (does a demon buy moments only up to its information gain?), synchronising counters past the one-nat onset, ageing glasses as logarithmic clocks, stochastic resetting, renewal clocks against the 2025 clock uncertainty relation, and a Mpemba test with log-spaced moments on colloid data.

*Data credit:* the quantum-dot traces, state assignments and fitted rates are by Wadhia, Meier, Fedele, Craig and co-authors, published under the MIT licence; they are used as given and not redistributed.
