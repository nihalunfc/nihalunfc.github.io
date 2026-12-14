---
title: "Thirteen tests of the time–entropy theory: what worked and what did not"
summary: "Thirteen pre-registered tests of the quantity of time, from exhaustive searches and open quantum systems to atomic clocks, molecular motors, tree rings, black-hole ringdowns and the prime clock at 4 × 10^18. Every result is logged as worked, partly worked, failed or could not be run, with the reason."
status: Live
order: 0.606
theme: time
date: 2026-12-14T03:35:00-05:00
updated: 2026-12-14T03:35:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Time-Tests-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Time-Tests-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration and amendments (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_TESTS_PREREG.md" }
  - { label: "Full results and faults (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_TESTS.md" }
  - { label: "Code: nprime/tt*.py (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/nprime" }
  - { label: "Every number (JSON)", href: "/n-prime/time-tests/results.json" }
  - { label: "The theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
versions:
  - version: "1.0"
    time: 2026-12-14T03:35:00-05:00
    pdf: /downloads/science/n-prime/Time-Tests-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): thirteen pre-registered tests with verdicts."
      - "PDF SHA-256 b124da493510a3556103e52b4eb17b15ae9b6eb2ba363c5c444709ada15632f1"
      - "Source bundle SHA-256 4e31108aeb41104f27e8dbcb31f8394c277e0c1002affa9d1ad25145fdb4f1c9"
parts:
  - { name: "Thirteen tests registered before any computation (1:13 AM ET)", done: true }
  - { name: "Theory checks: ceiling search, quantum price, hidden memory, relativity", done: true }
  - { name: "Clocks, motors, chemical oscillators, tree rings, computers", done: true }
  - { name: "Black holes, equilibrium nulls, prime clock at 4 × 10^18", done: true }
  - { name: "Brain within-session test (companion study, inconclusive)", done: true }
  - { name: "Prime clock at 10^15, 10^16, 10^18 (published tables not reachable)", done: false }
---
**Study TT.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** The theory behind [How much time is there?](/n-prime/quantity-of-time/) counts the time a system holds as N_T, the number of moments its state can tell apart, and says what those moments cost in entropy. A theory earns trust by being tested where it could break. Thirteen tests were written down, with what would count as a pass, before any of them was run. Each is logged below as **worked**, **partly worked**, **failed** or **could not be run**.

![Verdict board for the thirteen tests](/n-prime/time-tests/tt_board.png)

## The log

| # | Test | Verdict | What happened |
|---|---|---|---|
| 1 | Sharp counting ceiling | **Worked on its grid; conjecture later refuted** | No violation of N_T ≤ F0 + √(Σ/4π) in all 304,964 small networks of the registered grid, 200 adversarial searches and 400 non-steady starts. A later search outside the grid found an equilibrium network with N_T = 1.1497 at Σ = 0, so the conjecture is false (see /n-prime/verification-referee/). The largest share of the ceiling used was 0.60; it is tight only as Σ → 0. |
| 2 | Quantum relaxation price | **Partly** | The price held in all 1,108 open quantum systems. The registered claim that coherence has no edge beyond a classical current failed: a qubit or qutrit gets up to 7× more moments per nat of excess entropy than any classical system of the same size. |
| 3 | Hidden and long memory | **Worked** | With the entropy of the full state every law held (600/600, 90/90). With the entropy seen in visible jumps it broke, as predicted (9/600, 15/90). Heavy-tailed waiting times gave growth exponents within 0.04 of prediction; with infinite mean waiting, the count saturates. |
| 4 | Relativity of the count | **Worked** | Low-risk consistency checks. Constant-velocity observers count the same; orbit clocks differ by at most 4 × 10⁻⁸; a clock falling into a black hole holds 2.76 moments in its own time, but a distant observer sees its count fade to 1. |
| 5 | Atomic and optical clocks | **Partly** | Every clock sits far inside the resonator bound, and the gain over the counter ceiling rises with quality factor (Spearman 0.93). But a watch crystal, an oven quartz and a chip-scale atomic clock fall below the counter ceiling at wall power. |
| 6 | Molecular motors | **Worked** | Kinesin, myosin V, dynein, F1-ATPase and RNA polymerase use 10–23% of the ceiling and need 3–10 ATP for two moments (published values, not raw traces). |
| 7 | Chemical oscillators running down | **Failed** | The count falls, but within the first five periods, because noise puts the runs out of step, not as the fuel runs out. The entropy checks are empty for irreversible chemistry, and no lab traces were reachable. |
| 8 | Brain, within-session test | **Inconclusive (companion study)** | Run in the companion study on the [theory ledger](/n-prime/time-theory/): in 49 fresh brain recordings, steady dissipation never moved with the count while slow drift did; the registered verdict is inconclusive, with nothing against the theory. |
| 9 | Tree rings as records | **Partly** | Ring segments are dated 83% right at 50 rings and 100% by 100 rings at all seven sites: stamped records give a count that grows with their number. Two registered thresholds were too strict. A plain ring tally gives the square-root law, as predicted. |
| 10 | Computers and erasure | **Worked** | No device below its floor. Erasure experiments come within 1.05–1.46× of k_BT ln 2; a quartz watch pays about 10¹⁴ k_BT per moment. |
| 11 | Black holes and cosmology | **Partly** | The remark about Planck times per Hubble time is an identity, so it is withdrawn as a prediction. Ringdowns sit 76 orders of magnitude inside the horizon-area ceiling, which says nothing. A Hawking-radiation counter is inconclusive (0.67–1.33 of the ceiling). |
| 12 | Equilibrium and stationary nulls | **Partly** | Exact and simulated nulls hold (N_T = 1.0000). Trap records give 0.996–1.008, including a trap known to be irreversible: stationarity, not reversibility, sets N_T = 1. The two double-well records give 1.016 and 1.024, the second significant (p = 0.035) with one of two bias corrections. |
| 13 | Prime clock above 10¹⁴ | **Worked at 4 × 10¹⁸** | From the complete published table of prime gaps below 4 × 10¹⁸, N_T/π(N) = 0.693158; both forecasts fixed before the computation hit (0.69237 ± 0.00198 and 0.69319 ± 0.00040). The registered heights 10¹⁵–10¹⁸ could not be computed: their tables are on a host this study could not reach. |

## What the failures teach

- **Use the entropy of the whole system.** Laws written with the entropy you can see in visible jumps break; with the entropy of the full state, hidden parts included, they hold (test 3).
- **Quantum coherence is a time resource.** The quantum relaxation price holds in all 1,108 systems tried, but a small quantum system gets up to seven times more moments per unit of excess entropy than any classical system of the same size (test 2).
- **Noise erases shared time before fuel runs out.** A chemical oscillator's runs fall out of step within a few periods, so the time they share is gone long before the reaction stops (test 7).
- **Allowed is not the same as achieved.** A watch crystal, an oven quartz and a chip-scale atomic clock count fewer moments than the simplest counter would with their power; their power goes to electronics and ovens (test 5).
- **A bound that never comes close says nothing.** Black-hole ringdowns sit 76 orders of magnitude inside the ceiling set by horizon area, and one cosmological remark turned out to be an identity, so it is withdrawn as a prediction (test 11).

![Six of the tests](/n-prime/time-tests/tt_panels.png)

## Words used on this page

- **N_T, the time count:** how many separate moments a system's state can tell apart.
- **Entropy produced, Σ (nats):** how far the system's activity is from reversible; for a device on a wall plug, the heat it dumps divided by k_B T.
- **Counter ceiling F0 + √(Σ/4π):** the conjectured most moments a counter can tell apart for a given entropy, with F0 = 1.142 what an unbiased counter holds for free; refuted at short times on 14 December 2026, valid only in the long run.
- **Relaxation price:** a system with finite memory gets its moments only from settling towards its steady state; the excess entropy it still has to produce caps the count.
- **Records law:** time-stamped records give a count that grows with their number; an unstamped tally grows only as its square root.

## Credits

The arrow-of-time floor used in the theory is due to Roldán, Neri, Dörpinghaus, Meyr and Jülicher (PRL 115, 250602, 2015). Counting distinguishable time points by e^I follows Monti and ten Wolde (2016) and Monti, Lubensky and ten Wolde (PRL 121, 078101, 2018). Data: optical-trap records of Argun et al. (2020), ring-width data from the dplR package (Bunn 2008), the prime-gap table of Oliveira e Silva, Herzog and Pardi (2014), published clock, motor, erasure and gravitational-wave values cited in the paper.
