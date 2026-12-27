---
title: "How much time do physical clocks hold, and what does it cost?"
summary: "Pre-registered tests of the quantity of time on systems whose dissipation is known: a colloidal particle in optical force fields and 197 satellite atomic clocks. A driven particle's winding counter stays well inside the price the thermodynamic uncertainty relation sets, and needs 252 nats for two instants. Equilibrium records forget where they are in time. Atomic clocks in orbit tell apart 10^13 to 10^14 instants a day, 2 to 19 times the counter ceiling, masers best and caesium worst. The arrow-of-time threshold could not be confirmed on the data, and the reason is shown."
status: Live
order: 0.637
theme: time
date: 2026-12-10T02:52:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper draft v0.2 (PDF)", href: "/downloads/science/n-prime/Physical-Clocks-Paper-v0.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Physical-Clocks-Paper-v0.2-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PHYSICAL_CLOCKS_PREREG.md" }
  - { label: "Full results, faults and dead ends (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PHYSICAL_CLOCKS.md" }
  - { label: "Code: nprime physclocks (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/physclocks.py" }
  - { label: "Every number (JSON)", href: "/n-prime/physical-clocks/results.json" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Ten ways to break the quantity of time", href: "/n-prime/time-predictions/" }
versions:
  - version: "0.2"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Physical-Clocks-Paper-v0.2.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 db00c9895880c005f22ee1015e4da961247289a2b4b787425fe66d8b1eab3825"
  - version: "0.1"
    time: 2026-12-10T02:52:00-05:00
    pdf: /downloads/science/n-prime/Physical-Clocks-Paper-v0.1.pdf
    changes:
      - "Paper draft v0.1 (Nihal Vellaramkallingal Sulaiman), 6 pages: seven pre-registered predictions tested on a driven colloid and 197 satellite atomic clocks."
      - "PDF SHA-256 448bfe76c60a4034f75bb37a5ef43c1cfafcfec24dfda72bc7a1b446bed2b893"
      - "Source bundle SHA-256 99b8b898869e0c9f639a51e3c53b20d6b61ba35f409391d73fc8d3bd2b6b0360"
parts:
  - { name: "Pre-registration committed before any statistic (2:35 AM ET)", done: true }
  - { name: "Colloid in optical force fields: 6 records, equilibrium and driven", done: true }
  - { name: "Satellite atomic clocks: 2 full days, 197 clocks, 112 ground stations", done: true }
  - { name: "Verification: model simulation, fluctuation-theorem check, model-free entropy bound", done: true }
  - { name: "Arrow-of-time threshold with a model-free path-entropy estimator", done: false }
  - { name: "Satellite clock types from a dated clock history; measured clock power", done: false }
---
**Study PC1.** Nihal Vellaramkallingal Sulaiman, 10 December 2026.

**The question.** The flagship paper [How much time is there?](/n-prime/quantity-of-time/) counts the time a system holds as N_T, the number of instants its state can tell apart, and says what those instants cost in entropy. Here those statements meet systems whose dissipation is known: a microscopic bead pushed around by light, and the atomic clocks on navigation satellites. Seven predictions were committed to GitHub before any number was computed.

**The short answer.**

1. **A driven particle pays its price.** A bead in a rotating optical force field circles the trap, so its angle is a counter. Its precision uses only 11–13 % of what the thermodynamic uncertainty relation allows, at every time scale, and it needs 252 nats of entropy to tell two instants apart, nine times the theoretical minimum of 29.1. This holds even against a lower bound on the entropy that assumes no model.
2. **Equilibrium holds no time.** A bead in a fixed trap knows roughly where it is in its history for a fraction of a relaxation time (N_T up to 1.12), then forgets: below 1.01 after 100 relaxation times. Four of five such records show no arrow of time.
3. **Atomic clocks escape the counter limit.** In one day, a Galileo hydrogen maser tells apart about 1.9 × 10¹⁴ instants, a Galileo rubidium clock 1.5 × 10¹⁴, a GPS rubidium clock 7.4 × 10¹³ and a GLONASS caesium clock 2.6 × 10¹³. That is 2 to 19 times the most a counter could do with the full power the clock draws, as the resonator law allows, and far below its upper bound.
4. **The arrow-of-time number could not be confirmed on the data.** The bead's direction was called right 90 % of the time only at 8.0 nats, not 3.3. A simulation of the fitted model gives 3.96, and the data fail a fluctuation-theorem check: the real bead has memory the model does not capture, so the true path entropy is unknown and the prediction is untested rather than refuted.

![Rotating colloid: the counter's precision against the entropy it produces, and its count against the price](/n-prime/physical-clocks/pc1_counter.png)

## Start here: words used on this page

- **N_T, the time count:** how many separate moments a system's state can tell apart. A clock that tells you the time to a second over a day has N_T of tens of thousands; a bead sitting in a trap has N_T close to 1.
- **Entropy produced, Σ (nats):** how much the system's activity departs from being reversible; for a machine on a wall plug, the heat it dumps divided by k_B T.
- **Counter ceiling √(Σ/4π):** the most instants a counter (anything that advances by random steps with a drift) can tell apart for a given entropy, from the thermodynamic uncertainty relation.
- **Resonator:** a clock that oscillates, such as a pendulum, a quartz crystal or an atomic transition. Resonators are not bound by the counter ceiling; they can beat it by up to twice their quality factor Q.
- **Arrow of time:** whether you can tell a film of the system played forwards from one played backwards.

## The data

- **Colloid.** Trajectories of a micrometre bead in optical force fields published by A. Argun, T. Thalheim, S. Bo, F. Cichos and G. Volpe (*Applied Physics Reviews* 7, 041404, 2020): a harmonic trap, a double well, a rotational (non-equilibrium) field, a trap switched between two stiffnesses and two fixed-stiffness records.
- **Satellite clocks.** Clock offsets every 30 s for one full day from the CODE multi-GNSS final product (7 May 2024) and from the CNES/CLS product (25 June 2020): Galileo, GPS, GLONASS, BeiDou and QZSS, plus 112 ground-station clocks. Power from the clock datasheets.
- **Laboratory.** The earlier [real-clock study](/n-prime/quantity-of-time/) (caesium beam, quartz) and the noise floor of the time-interval counter used there.

## What was predicted, and what happened

| | Prediction | Result | Verdict |
|---|---|---|---|
| H1a | Counter precision ≤ entropy (uncertainty relation) | 11–13 % of the limit | pass |
| H1b | Count ≤ that of an ideal counter at the limit | at most 95 % | pass |
| H1c | Count ≤ 1.05 × √(Σ/4π) once Σ ≥ 4π | 1.10 at 15 nats, then ≤ 0.93 | fail (one point) |
| H2 | Two instants cost ≥ 26 nats | 252 nats | pass |
| H3 | 90 % sure of the direction at 2.8–3.8 nats | 8.0 nats | fail |
| H4 | Direction learned ≥ 3 times more cheaply than the time | 6.7 vs 71 nats, ratio 10.6 | pass |
| H5 | Equilibrium records: no arrow, no lasting time | time: pass on all 5; arrow: one record irreversible | fail (one record) |
| H6 | Atomic clocks beat the counter ceiling, stay below 2Q | 2.2 to 18.9 times the ceiling | pass |
| H7 | Maser above rubidium, caesium lowest | yes (2024); maser and rubidium swap in 2020 | pass |

![Arrow of time on the rotating colloid, and direction learned before duration](/n-prime/physical-clocks/pc1_arrow.png)

![Trapped beads forget where they are in time; the arrow test on the same records](/n-prime/physical-clocks/pc1_equilibrium.png)

![Instants told apart in one day by satellite atomic clocks against the power they draw](/n-prime/physical-clocks/pc1_clocks.png)

## Faults, and where the study got stuck

- **One criterion was written wrongly.** Every count is at least 1, so at small entropy the ratio N_T / √(Σ/4π) is above 1 whatever the system does. The cut-off chosen for H1c (Σ ≥ 4π ≈ 12.6 nats) was too low; at 15 nats the ratio is 1.10. The criteria that test the uncertainty relation itself pass with a wide margin.
- **The arrow test needs the true path probabilities.** The linear model of the bead fails the fluctuation-theorem check (the average of e^(−Λ) is 49 for 64-step segments instead of 1), so the model's log-ratio is the wrong statistic and the entropy on the axis is the model's. A model-free estimator of path entropy is needed; the simple one used here (eight angular sectors) is only a lower bound and too coarse to drive the test.
- **One "equilibrium" record is not at equilibrium.** The record labelled as a fixed stiff trap is irreversible (0.007–0.014 nats per step) and its autocorrelation turns negative, which a bead in a fixed trap cannot do. It cannot serve as a null.
- **The arrow tolerance did not scale with sample size** (± 3 % even with fewer than 100 segments); within two standard errors the four true-equilibrium records pass.
- **Galileo clock types are dated.** Which clock a Galileo satellite runs on comes from today's service-centre list; in 2020 four satellites listed as rubidium behave like masers, which is why maser and rubidium swap in that file.
- **One day of clock data was lost**: the only copy found of a 2023 file is truncated.
- **Power is nameplate, not measured**, and each satellite is measured against other clocks, so the counts are lower bounds for the clocks themselves.
- **Not done:** the free-energy price on the switched trap (the dissipated work, 0.24 ± 0.28 k_BT per cycle, is too noisy), and station clock types.

## Reproduce

Clone [nprime](https://github.com/nihalunfc/nprime), `pip install -e .`, then `nprime physclocks --out pc1 --figs pc1/figs` (about 15 seconds after a 25 MB download of the public data from GitHub).
