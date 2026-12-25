---
title: "Ten ways to break the quantity of time"
summary: "A companion to the flagship paper. The quantity of time, the number of instants a system can tell apart, makes predictions that can be wrong. Ten are listed, each with a value, an uncertainty, the measurement that would refute it and the published numbers that already bear on it: a kinesin run tells about 7 instants apart, a circadian clock read from its phase alone forgets which day it is, a resonator clock beats the counter limit by exactly twice its quality factor, and a forecast for the primes was registered and then checked at 10^10, 10^11 and 10^12, with two more forecasts hit at 10^13. The core laws are machine-checked in Lean."
status: Live
order: 0.63
theme: time
date: 2026-12-08T00:55:00-05:00
updated: 2026-12-10T07:23:00-05:00
links:
  - { label: "Note v1.0 (PDF)", href: "/downloads/science/n-prime/Time-Predictions-Note-v1.0.pdf" }
  - { label: "Note source (.tar.gz)", href: "/downloads/science/n-prime/Time-Predictions-Note-v1.0-source.tar.gz" }
  - { label: "Code: nprime.quantity_predictions (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/quantity_predictions.py" }
  - { label: "Lean proofs: QuantityOfTime.lean (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/QuantityOfTime.lean" }
  - { label: "All numbers (JSON)", href: "/n-prime/time-predictions/results.json" }
  - { label: "Prime clock to 10^13 (JSON)", href: "/n-prime/time-predictions/primeclock-1e13.json" }
  - { label: "Code: nprime.primeclock_check (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/primeclock_check.py" }
  - { label: "Flagship: how much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Machine-checked proofs", href: "/n-prime/proofs/" }
versions:
  - version: "1.0"
    time: 2026-12-08T00:55:00-05:00
    pdf: /downloads/science/n-prime/Time-Predictions-Note-v1.0.pdf
    changes:
      - "Note v1.0: ten falsifiable predictions of N_T = exp I(t; X_t), with published data and Lean-checked core laws (Nihal Vellaramkallingal Sulaiman), 6 pages."
      - "PDF SHA-256 65b7638632c66290c3d6824811a26c621bd84f72082607407903ade42f3c6a08"
      - "Source bundle SHA-256 9ad4945d72cfc23c696661effc1afe1f14e16e01cba386267aa70bcf62765dac"
parts:
  - { name: "Ten predictions with values, uncertainties and refutation tests", done: true }
  - { name: "Published numbers that bear on each", done: true }
  - { name: "Resonator law 2Q, Langevin check", done: true }
  - { name: "Prime-clock forecast registered, checked at 10^10 and 10^11", done: true }
  - { name: "Core laws machine-checked in Lean 4", done: true }
  - { name: "Prime clock at 10^12: hit (0.710205)", done: true }
  - { name: "Prime clock at 10^13: both forecasts hit (0.706598)", done: true }
  - { name: "Prime clock at 10^14: both forecasts hit (0.703472)", done: true }
  - { name: "Prime clock at 10^15 to 10^18 (forecasts registered, open to anyone)", done: false }
---

**Companion to the [flagship paper](/n-prime/quantity-of-time/).** Nihal Vellaramkallingal Sulaiman, Principal Investigator. 8 December 2026, 12:55 AM ET.

**Why this page exists.** The flagship paper counts time the way Boltzmann counted entropy: as the number of instants a system can tell apart, `$N_T = e^{I(t;X_t)}$`. A count like this is only worth having if it can be wrong. Below are ten predictions, each with the number it predicts, how sure that number is, the measurement that would refute it, and what published data already say. Each carries a label: **proven** (mathematics; a mismatch means the real system does not fit the model), **inherited** (established physics restated as a count; a mismatch would break that physics too), **new** (follows from the count and is not, as far as I have found, in the literature) or **speculative**.

**How to test any of them.** Record a clock's reading `$X_t$` over a history, pick moments `$t$` uniformly, estimate the information `$I(t;X_t)$` (binning is enough for a first look), and compare `$e^{I}$` with the value below.

![Three predictions](/n-prime/time-predictions/fig1_predictions.png)

| | Prediction | Value | Label |
|---|---|---|---|
| P1 | Freely diffusing particle, read from its displacement, any duration | 1.142 | proven |
| P2 | Entropy for 90% certainty about the arrow of time (fixed / sequential test) | 3.285 / 1.758 nats | inherited |
| P3 | Half a bit about the time vs. half a bit about the direction | 8.0 vs 2.1 nats (about 4×) | new |
| P4 | Kinesin, one run of about 1 µm | 7.5 (6.3 to 9.5); limit 14 | inherited + new |
| P5 | Cyanobacterial clock, phase only, 10 days | 7 (5.6 to 9.7); 72 with a day counter | new |
| P6 | Resonator clock beats the counter limit by | exactly 2Q | new |
| P7 | Quantum (Page–Wootters) clock with record strength p | ≈ 1 + Np (table in the note) | proven |
| P8 | Size at which a phase emerges, exponent | 2β+γ = dν (3D Ising 1.890) | inherited + new |
| P9 | The primes as a clock, N_T/π(N) at 10^12 | 0.7096 ± 0.0009 | forecast, hit (0.710205) |
| P10 | Planck times per Hubble time; counter limit | √(S/π); exactly half | speculative |

## The predictions in brief

**P1. Diffusion has a universal count.** A particle diffusing freely tells exactly 1.142 instants apart, however long you watch and whatever its diffusion constant. Anomalous diffusion (mean square displacement `$\propto t^\alpha$`) has its own universal value: 1.045 at `$\alpha = 0.5$`, 1.405 at `$\alpha = 2$`. Refuted by tracking data with Gaussian steps that falls off this curve. **[Proven]**

**P2 and P3. Direction comes before duration.** Any weakly driven system reveals its arrow of time with 90% certainty after about 3.3 nats of entropy production, whatever the drive (a sequential test needs 1.76 nats on average). It knows half a bit about the time only after 8.0 nats, against 2.1 nats for half a bit about the direction. Refuted by a Markov counter that gains half a bit about the time with under 6 nats. **[P2 inherited, P3 new]**

**P4. A kinesin run tells about seven instants apart.** A stepping motor is a counter. With about 125 steps per run and a step-timing randomness of 0.39 (Block laboratory), the count is 7.5. Its entropy allows 14, so kinesin reaches about a quarter of its limit (in squared terms), in line with Hwang and Hyeon's analysis of its precision and cost. Refuted by optical-trap records whose measured count differs from the value predicted from the same records. **[Limit inherited; the count is new]**

**P5. A circadian clock without a day counter forgets the days.** Read from its phase alone, a single cyanobacterium with a phase memory of several months tells about 23 times of day apart in one day, but over 10 days only about 7 instants, and over 100 days about 2: it knows the hour, not the day. With a counter of cycles it would reach 72 and 228. Refuted by single-cell reporter data that tell more than about 10 instants apart over 10 days without an outside cue. The KaiC clock uses about 5% of what its ATP budget allows (KaiC copy number assumed). **[New]**

**P6. Resonator clocks beat the counter limit by exactly 2Q.** A counter that produces entropy `$\Sigma$` can tell at most `$\sqrt{\Sigma/4\pi k_B}$` instants apart. A pendulum, quartz crystal or atomic-clock laser is not a counter: its inertia is memory. The fluctuation–dissipation theorem gives exactly

```math
\frac{N_T}{\sqrt{\Sigma/4\pi k_B}} = 2Q,
```

with `$Q$` the quality factor (`$2Q/\sqrt{F}$` with amplifier noise figure `$F$`). A simulation with `$Q = 50$` gives 99.3 against 100. An optical lattice clock tells about `$2.4\times10^{18}$` instants apart in a day, 60,000 times the counter limit even if its whole wall power counted as entropy. Refuted by a thermally limited resonator whose phase noise, Q and losses give any other ratio. **[New in this form]**

**P7. Quantum records.** In a Page–Wootters clock where each tick leaves a record of strength `$p$`, the clock's entanglement gives `$e^E \approx 1 + Np$` even for a single tick (1.517 against 1.5 at `$N = 1$`, `$p = 0.5$`). A lab test needs a photonic or trapped-ion history state with calibrated partial records. **[Proven]**

**P8. Emergence at one nat.** A collective phase appears when twin systems either side of the threshold differ by one nat. The size this needs grows with exponent `$2\beta+\gamma$`, which by standard scaling relations equals `$d\nu$`: the onset size is the correlation volume. Predicted: 1.890 for 3D Ising magnets, 2.015 for 3D XY, 2.134 for 3D Heisenberg, 8/3 for 2D percolation. Already confirmed in this project for Curie–Weiss (1.991), random-graph percolation (3.12 vs 3), Kuramoto (2.05) and SU(2) deconfinement. **[Exponent inherited; one-nat criterion new]**

**P9. The primes, a forecast made before the check.** The primes are a clock whose count tends to `$e^{\gamma-1}\pi(N)$` (under Hardy–Littlewood). At 05:23 UTC on 8 December 2026, before computing anything past `$4\times10^9$`, I registered a forecast from four fits. Then I computed the exact values:

| N | 10^10 | 10^11 | 10^12 | 10^15 | 10^18 |
|---|---|---|---|---|---|
| forecast | 0.7191(4) | 0.7140(6) | 0.7096(9) | 0.7000(14) | 0.6934(19) |
| exact | **0.71941** | **0.71442** | **0.710205** | open | open |

All three checks hit, each about two-thirds of the way to the upper edge. **[Forecast, held to 10^12]**

**P9 at `$10^{13}$` (8 December 2026, 6:40 PM ET).** While an exact sieve pass was still at `$2\times10^{11}$`, I committed two forecasts for `$10^{13}$` to GitHub ([registration](https://github.com/nihalunfc/nprime/blob/main/docs/research/PRIMECLOCK_1E13_PREREG.md), 2:41 PM ET). The first applies the frozen P9 code at a new height: 0.70596 ± 0.00106. The second integrates the order-3 Hardy–Littlewood gap law over the whole history and adds the measured remainder, which shrinks like `$L^{-2.8}$` with `$L=\ln N$`: 0.70659 ± 0.00010. The exact value is **0.706598** (`$\pi(10^{13}) = 346{,}065{,}536{,}839$`, as published). Both forecasts hit, the sharp one by 0.000008.

![Prime clock to 10^13](/n-prime/time-predictions/fig_primeclock_1e13.png)

**How fast the limit is reached.** At `$10^{13}$` the ratio is still 7.8% above `$e^{\gamma-1} = 0.65522$`. Its distance in nats, `$\ln(N_T/\pi) - (\gamma-1) = 0.0755$`, follows the first-order law `$(\ln 2\pi L - 1)/2L$` to within 4.8% (6.0% at `$10^{10}$`, closing). The order-3 law explains all but 0.00058 nats, and that remainder falls like `$L^{-2.84}$`, as a next term of order `$1/L^3$` would. In 70 exact shells between `$10^8$` and `$10^{13}$`, the local `$E[S\ln S]$` follows the same pattern. The approach is the slow Hardy–Littlewood one: within 1% only near `$10^{145}$`.

**New forecasts, registered before any computation above `$10^{13}$`:**

| N | 10^14 | 10^15 | 10^16 | 10^18 |
|---|---|---|---|---|
| forecast | 0.70347(5) | 0.70073(10) | 0.69832(20) | 0.69422(40) |

Each sits inside the wider P9 band where P9 named a height. A value outside 0.70342 to 0.70352 at `$10^{14}$` would refute the method. **[Forecast]**

**Checked at `$10^{14}$` (10 December 2026).** Every prime up to `$10^{14}$` was counted exactly, 3,204,941,750,802 of them, which matches the published value. The rate is **0.703472**, 0.000002 from the forecast 0.70347 ± 0.00005, so it is a **hit**. The frozen P9 code (0.70278 ± 0.00125) also hits. The forecasts for `$10^{15}$` to `$10^{18}$` stay open. Details: [forecasts put to the test](/n-prime/forecasts/).

**P10. How much time the universe can hold.** The number of Planck times in a de Sitter Hubble time is exactly `$\sqrt{S_{\rm dS}/\pi} \approx 10^{61}$`, and a counter with the horizon's entropy could tell exactly half that many instants apart. With today's entropy (`$3.1\times10^{104}\,k_B$`, mostly black holes) a counter could resolve only about `$9\times10^{-35}$` s, while records could hold `$4.5\times10^{104}$` instants, far more than the Planck times since the Big Bang. The universe has entropy enough to record its history at Planck resolution, but not to count it. Nothing can test this today. **[Speculative]**

## What a computer has checked

These steps are proved in Lean 4 against Mathlib (file `QuantityOfTime.lean`, see [machine-checked proofs](/n-prime/proofs/)): a reading with `$d$` possible values tells at most `$d$` instants apart (law L0); a clock that records every tick tells all `$n+1$` apart, so in my cavity `$N_T - 1 = S/(k\ln x)$` with `$S = k\ln W$`, `$W = x^n$`; the counter limit follows from the thermodynamic uncertainty relation; the resonator ratio is exactly `$4Q^2$` in squared form; the quantum record count grows at least linearly, `$\ge (N+1)p/(2-p)$`; and Planck times per Hubble time equal `$\sqrt{S_{\rm dS}/\pi}$`.

**Sources for the published numbers.** Kinesin: Schnitzer & Block, Nature 388 (1997); Visscher, Schnitzer & Block, Nature 400 (1999); Fisher & Kolomeisky, PNAS 98 (2001); Hwang & Hyeon, J. Phys. Chem. Lett. 9 (2018). Cyanobacteria: Mihalcescu, Hsing & Leibler, Nature 430 (2004); Teng et al., Science 340 (2013); Terauchi et al., PNAS 104 (2007). Cell energy: Lynch & Marinov, PNAS 112 (2015). Clocks: Oelker et al., Nat. Photonics 13 (2019); Pietzonka, PRL 128 (2022); Pearson et al., PRX 11 (2021). Arrow: Roldán et al., PRL 115 (2015). Universe entropy: Egan & Lineweaver, ApJ 710 (2010).
