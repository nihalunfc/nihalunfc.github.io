---
title: "The sharp counting ceiling fails at equilibrium"
summary: "The conjectured ceiling N_T ≤ 1.142 + √(Σ/4π) on how many moments a counter can tell apart is false. A four-state counter at equilibrium, which produces no entropy, holds up to 1.20 moments. The excess comes from intermittency. What survives: Gaussian counters, frozen-speed counters, long histories, a certified sweep of 8,750 small networks, and a machine-checked uncertainty-relation step."
status: Live
order: 0.607
theme: time
date: 2026-12-14T16:57:00-05:00
updated: 2026-12-27T14:30:00-05:00
links:
  - { label: "Paper draft v1.2 (PDF)", href: "/downloads/science/n-prime/Counting-Ceiling-Paper-v1.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Counting-Ceiling-Paper-v1.2-source.tar.gz" }
  - { label: "Study note and verdicts (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/CEILING_PROOF.md" }
  - { label: "The counterexample network (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/CP_counterexample_net.json" }
  - { label: "Code: nprime/cp_*.py (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/nprime" }
  - { label: "Lean proofs: CountingCeiling.lean (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/CountingCeiling.lean" }
  - { label: "Thirteen tests of the theory", href: "/n-prime/time-tests/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
versions:
  - version: "1.2"
    time: 2026-12-27T14:30:00-05:00
    pdf: /downloads/science/n-prime/Counting-Ceiling-Paper-v1.2.pdf
    changes:
      - "The table prints the counterexample rates at full precision; they satisfy Kolmogorov's cycle condition to 10⁻¹⁵, so the entropy production is zero. The rounded rates of v1.1 give about 2 × 10⁻⁵ and change the ceiling by about 0.002. Corrected title of the cited flagship preprint."
      - "PDF SHA-256 7e69063631871b57021b7ee10a7a59ab81e5b1a63416fa3c5f92b03dfd9f7dcf"
  - version: "1.1"
    time: 2026-12-14T17:03:00-05:00
    pdf: /downloads/science/n-prime/Counting-Ceiling-Paper-v1.1.pdf
    changes:
      - "Rate-spread record: with rates up to about 3,000, an equilibrium counter holds 1.1996 (state and count) and 1.1815 (count alone); the excess grows with the spread of time scales."
      - "PDF SHA-256 702575607ddb57dadd0c4e08ce532a20bea9097e6d213735bd12a1ec7889555a"
      - "Source bundle SHA-256 9025f45a08e4566c99a2e84ab3bbfe37fc494ab38bc68d9ab51e4ba36351eef4"
  - version: "1.0"
    time: 2026-12-14T16:57:00-05:00
    pdf: /downloads/science/n-prime/Counting-Ceiling-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): counterexample, rigorous bracket, surviving results, open constant F*."
      - "PDF SHA-256 1dc593172b34c3ce139c8f1d77925d4ccd6636174a5d0875ae914ad8a9af7541"
      - "Source bundle SHA-256 7b600a89cb5e530a2a234117ec896781387df50554585172ffc600328f5a7a1c"
parts:
  - { name: "Rigorous two-sided bounds on the time count", done: true }
  - { name: "Counterexample at equilibrium, both readouts, three independent routes", done: true }
  - { name: "Surviving results: Gaussian class, frozen speed, long histories, certified sweep", done: true }
  - { name: "Machine-checked steps (Lean 4)", done: true }
  - { name: "Rate-spread record: 1.1996 (state and count), 1.1815 (count alone)", done: true }
  - { name: "A universal constant F* (open)", done: false }
---
**Study CP.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** A counter (a motor stepping along a track, a clock hand, a running tally) tells moments apart by how far it has moved. The [quantity-of-time theory](/n-prime/quantity-of-time/) counts those moments as N_T and says what they cost. Over long histories a counter gains moments as the square root of the entropy it produces, Σ. The sharp form conjectured on top of that was **N_T ≤ 1.142 + √(Σ/4π)** at every length, where 1.142 (F0) is what an unbiased, freely diffusing counter holds at no cost. It had survived 304,964 exact cases and 1,108 quantum cases in the [thirteen tests](/n-prime/time-tests/). This study tried to prove it.

**The answer: it is false.** A counter on four states at equilibrium, with every transition balanced so that it produces no entropy, holds more than 1.142 moments. It holds 1.1497 when the readout is the state together with the count (history length T = 1), and 1.1469 when only the count is read (T = 2). Adversarial searches push both higher. With rates spread over five decades, the state with the count reaches 1.1572. Allowing rates up to about 3,000 gives a four-state counter at equilibrium that holds 1.1996 moments with the state and 1.1815 with the count alone. The wider the spread of time scales, the larger the excess.

![An equilibrium counter beats the ceiling](/n-prime/counting-ceiling/cp1_counterexample.png)

## How it was checked

The count was bracketed from both sides. Splitting the history into M cells and reading only the cell gives a lower bound. Adding the most a uniformised clock can reveal inside one cell, Λh(ln 2/2 − 1/4), gives an upper bound. Both are exact apart from floating-point error, which is bounded and added. The counterexample's lower bound is above 1.142. Two more independent computations agree to five decimals: a dense matrix exponential, and the Fourier route of the [challenge checker](https://github.com/nihalunfc/nprime/tree/main/docs/challenge).

## Why it happens

The counter spends 81% of its time in a state where it barely moves, then moves in bursts. Early on, its distribution is a spike at zero with heavy wings (kurtosis 43). Later it relaxes to a bell curve (kurtosis 3). That change of **shape** tells moments apart on top of the change of **width** that a plain diffusing counter offers. The width alone cannot do it: a bell curve with exactly the same spread at every moment holds only 1.139, below the ceiling. The earlier searches used rates within a factor of 100 of each other. This counter needs rates spread over five decades, so that waiting and moving happen on separate time scales.

![Shape, not scale](/n-prime/counting-ceiling/cp2_shape.png)

## What survives

| Result | Status |
|---|---|
| Counters whose position is a bell curve (drift plus diffusion) obey the ceiling at every length | holds (one-parameter computation); near zero drive the excess is 0.035 Pe, far below √(Pe/4π) |
| A counter whose speed is random but fixed over the history never beats 1.142 | proven (data processing) |
| Long histories: N_T ≈ √(J²T/4πD) ≤ √(Σ/4π), and at equilibrium N_T → 1.142 | theorem (uses a standard local limit theorem) |
| Every two-state network with two channels, rates 0.1–10, seven lengths (8,750 cases) | no violation; 8,663 certified below the ceiling |
| Relaxation price ln N_T ≤ D(p₀‖π), audited in exact-error ball arithmetic | 35,046 cases on every 2- and 3-state network, 0 failures |
| Uncertainty-relation edge inequality, and the steps from it to the ceiling | machine-checked in Lean 4 |

![Gaussian counters stay inside](/n-prime/counting-ceiling/cp3_gaussian.png)

**The open question.** Is there a universal constant F* with N_T ≤ F* + √(Σ/4π) for every counter? The excess needs switching on the same time scale as the history. A frozen speed or fast switching each gives back 1.142. Moments are read evenly in time, so stacking many time scales dilutes their effect. Against this, the excess keeps growing as the time scales spread further apart (1.157 with rates up to 148, 1.200 with rates up to 3,000). Whether any universal F* exists is open.

## Words used on this page

- **N_T, the time count:** how many separate moments a system's state can tell apart.
- **Entropy produced, Σ (nats):** how far the system's activity is from reversible. At equilibrium it is zero.
- **F0 = 1.142:** the moments an unbiased, freely diffusing counter tells apart at no cost.
- **Intermittent:** waits, then moves in bursts.
- **Kurtosis:** how spiky and heavy-tailed a distribution is. A bell curve has 3.

## Credits

The thermodynamic uncertainty relation is due to Barato and Seifert (PRL 114, 158101, 2015) and was proven for jump processes by Gingrich, Horowitz, Perunov and England (PRL 116, 120601, 2016). Clock precision bounds: Barato and Seifert (PRX 6, 041053, 2016) and Prech et al., the clock uncertainty relation (PRX 2025). Counting distinguishable time points by e^I follows Monti and ten Wolde (2016) and Monti, Lubensky and ten Wolde (PRL 121, 078101, 2018). The local limit theorem used for long histories is the Nagaev–Guivarc'h method (Hervé and Pène, 2010).
