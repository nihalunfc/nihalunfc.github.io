---
title: "How many instants does a pulsar tell apart? Pulsars as natural clocks"
summary: "A pre-registered test of the quantity of time on 38 natural clocks: 36 millisecond pulsars from the NANOGrav 9-year data set, Vela and the gamma-ray pulsar in CTA 1. A millisecond pulsar tells apart up to 2 × 10¹⁴ instants in nine years, a young pulsar about 10⁸. Spending energy does not buy instants: young pulsars spend up to 1,300 times more power and keep about a million times fewer. The thermodynamic ceiling that binds counters does not bind a flywheel; the count follows inertia and noise. Two of six predictions passed, four failed, and every fault is listed."
status: Live
order: 0.657
theme: time
date: 2026-12-10T02:58:00-05:00
updated: 2026-12-10T02:58:00-05:00
links:
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PULSAR_CLOCK_PREREG.md" }
  - { label: "Code and write-up: nprime pulsars", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PULSAR_CLOCK.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/PSR1_pulsar_clock.json" }
  - { label: "Summary per pulsar (JSON)", href: "/n-prime/pulsar-clock/summary.json" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Time count in the sleeping brain", href: "/n-prime/sleep-time/" }
parts:
  - { name: "Six predictions committed before any residual was computed", done: true }
  - { name: "36 NANOGrav 9-year millisecond pulsars + Vela + J0007+7303, published rms reproduced", done: true }
  - { name: "Verdicts: 2 pass, 4 fail; estimator controls and sensitivities", done: true }
  - { name: "Paper draft v1.0", done: true }
  - { name: "NANOGrav 15-year set, Fermi LAT timing set and the Crab ephemeris", done: false, state: limit, note: "Archive hosts not reachable from the analysis machine" }
  - { name: "Measure an atomic clock's flicker floor over months (decides pulsar vs caesium)", done: false, state: limit, note: "Needs months of continuous comparison of a caesium or maser clock against a better reference, a laboratory measurement; the public clock record used here is 6.4 days long and cannot see the floor." }
---
**Study PSR1.** Nihal Vellaramkallingal Sulaiman, 10 December 2026.

**The question.** The flagship paper [How much time is there?](/n-prime/quantity-of-time/) counts time as the number of instants a clock can tell apart, N_T. It predicts that a clock with records gains instants in proportion to its history, that a counter gains them as a square root, and that a counter can never beat a ceiling set by the entropy it produces. Pulsars are the most stable natural clocks known, with records of many years and a known energy budget: the rotational energy they lose as they spin down. What do they say about the count?

**The short answer.**

1. **A millisecond pulsar tells apart 10¹² to 10¹⁴ instants in up to nine years; a young pulsar about 10⁸.** Quiet millisecond pulsars gain instants in proportion to their history, the record law. Pulsars with red timing noise gain them much more slowly.
2. **Spending energy does not buy instants.** Across millisecond pulsars the count has no relation to spin-down power (Spearman +0.09). Vela spends about 1,300 times the power of a typical millisecond pulsar and keeps about 400,000 times fewer instants over three years.
3. **The thermodynamic ceiling does not bind a flywheel.** The counter ceiling √(Σ/4πk_B) is 14 to 22 orders of magnitude above every pulsar's count; a pulsar would reach it only if its heat went to a sink hotter than 6.8 × 10²⁷ K. A pulsar keeps time by inertia, not by dissipation, and the count rises with the flywheel's quality factor Q.
4. **Against an atomic clock, the answer depends on the atomic clock's floor.** No pulsar beats a caesium clock idealised as white frequency noise. But a clock limited by a flicker floor σ_y holds N_T = √(e/2π)/σ_y instants at every record length, so at a floor of 10⁻¹⁴, ten pulsars out-count caesium.
5. **Glitches and red noise are where the clock breaks.** Calibrated on the first half of the record and read on the second, millisecond pulsars keep a median 36% of their precision, young pulsars 2–3%. A glitch is a reset that no model can forecast.

## Start here: words used on this page

- **N_T, the time count:** how many separate instants a clock's reading can tell apart over a history of length T. A clock with error σ over a history T tells about T/(4.1 σ) instants apart.
- **Timing residual:** the difference between when a pulse arrives and when the best model says it should. It is the pulsar clock's time error.
- **Growth exponent b:** how fast N_T grows with the length of the record (N_T ∝ T^b). Records give b = 1, a counter b = ½.
- **Spin-down power Ė:** the rotational energy the star loses per second.
- **Flywheel quality Q = πν²/|ν̇|:** how many radians the star turns while losing its stored energy; 10²⁰ for a millisecond pulsar, 10¹³ for a young one.
- **Pre-registered:** six predictions and their pass/fail lines were committed to GitHub at 2:31 AM ET on 10 December 2026, before any residual was computed.

## 1. The data

- **NANOGrav 9-year data set** (Arzoumanian et al. 2015): 37 millisecond pulsars timed at Arecibo and Green Bank, with the published timing models. 36 have enough epochs to analyse.
- **Vela** (J0835−4510): Parkes radio arrival times 2007–2016, with the published noise model removed.
- **J0007+7303** in the supernova remnant CTA 1: Fermi LAT gamma-ray arrival times 2008–2017, noise model removed.
- **ATNF Pulsar Catalogue** v1.59: 2,177 pulsars with spin-down, for context.
- **A caesium beam clock** against a hydrogen maser, from the [real-clock measurements](/n-prime/quantity-of-time/) of the flagship paper.

The timing software (PINT) reproduces the published residual rms of every millisecond pulsar, 34 of 36 to within 0.01 μs.

## 2. How many instants

![Instants told apart against record length for 36 millisecond pulsars (grey lines rising from 10¹¹–10¹³ at one month to 10¹³–2×10¹⁴ at nine years), three highlighted, the two young pulsars near 10⁷–10⁸, a dashed caesium line above all of them and a dotted flat line for caesium with a flicker floor](/n-prime/pulsar-clock/psr1_time_count.jpg)

**How to read it.** Each line is one pulsar: how many instants it tells apart if its record were cut at length T. A line with slope 1 on this log–log plot is a record-keeping clock. J1713+0747 and J1909−3744 (the best-timed pulsars) rise with slope about 1. B1937+21 bends: its time error grows with lag (red spin noise), so a longer record buys fewer extra instants. The two young pulsars sit a million times lower.

![Time errors: J1909−3744 flat within ±0.2 μs except a few poorly measured epochs; B1937+21 wandering by 4 μs over nine years; Vela with its noise model removed swinging by ±0.6 seconds](/n-prime/pulsar-clock/psr1_residuals.jpg)

**What to notice.** White error (left) is a good record. Red error (middle) erases distinctions between nearby years. Vela without its noise model (right) is off by more than half a second, several of its own rotations.

## 3. Energy does not buy instants

![Left: instants over three years against spin-down power, millisecond pulsars clustered at 10¹²–10¹⁴ over two decades of power with no trend, the two young pulsars far right and far below. Right: retention when the second half of the record is read with a clock set on the first half](/n-prime/pulsar-clock/psr1_energy_forecast.jpg)

**What to notice (left).** More power, not more instants. The median millisecond pulsar spends 2.6 × 10²¹ J of rotational energy per instant it tells apart; Vela 1.6 × 10³⁰ J; the laboratory caesium clock 5 × 10⁻⁷ J. The same direction showed up in the living brain: in the [sleep study](/n-prime/sleep-time/) the time count fell as entropy production rose. In both, noise sets the count and the energy budget does not.

**What to notice (right).** A clock is only useful if it keeps time beyond the data it was set on. The best millisecond pulsars keep 80–100% of their precision into the second half; those with red noise keep 2–10%; the young pulsars 2–3%.

![Period against period derivative for 2,177 catalogued pulsars, with dashed lines of constant quality factor Q from 10¹² to 10²¹; the timed millisecond pulsars sit near Q = 10²⁰–10²¹, the young pulsars near 10¹³](/n-prime/pulsar-clock/psr1_population.jpg)

**Why it matters.** The counter ceiling of the flagship paper is about clocks driven by dissipation, like a molecular motor. A pulsar is a flywheel: it stores its precision as kinetic energy. The count per year rises with Q (Spearman 0.45, p = 0.004, a finding outside the registered list).

## 4. Pulsar or caesium?

Over nine years a caesium clock with only white frequency noise would have an effective error of about 70 ns, better than every pulsar here (P6 failed). Real atomic clocks reach a flicker floor, and then their time error grows in proportion to time. A short calculation gives the count of such a clock:

  N_T = √(e/2π) / σ_y ≈ 0.658 / σ_y, the same for every record length.

| caesium flicker floor σ_y | instants caesium holds | millisecond pulsars that hold more |
|---|---|---|
| 5 × 10⁻¹⁴ | 1.3 × 10¹³ | 29 of 36 |
| 1 × 10⁻¹⁴ | 6.6 × 10¹³ | 10 |
| 5 × 10⁻¹⁵ | 1.3 × 10¹⁴ | 4 |
| 1 × 10⁻¹⁵ | 6.6 × 10¹⁴ | none |

The laboratory record is 6.4 days long and cannot see the floor, so this question stays open.

## 5. The six predictions

| | prediction | result | verdict |
|---|---|---|---|
| P1 | 80% of millisecond pulsars grow almost linearly (b ≥ 0.85) | 72% (median b 0.93) | **failed** |
| P2 | young pulsars grow slower (b < 0.7) | Vela 0.735, J0007+7303 0.693 | **failed** |
| P3 | power does not buy instants | ρ = +0.09 (MSPs), −0.21 (all); both young below the MSP median | **passed** |
| P4 | counter ceiling far from binding | break temperature ≥ 6.8 × 10²⁷ K | **passed** |
| P5 | MSPs keep ≥ 50% of precision out of sample; young ≤ 20% | MSPs 36%, young 2–3% | **failed** |
| P6 | 1–5 pulsars beat white-noise caesium | none | **failed** |

## 6. Faults, and where it got stuck

- **The growth exponent is biased for red noise.** A registered control failed: a simulated random walk at the real observing dates gives b = 0.61 ± 0.17 instead of 0.5. The cause is estimating a slowly wandering process from a single record, where long lags have few independent pieces. Every red pulsar's b is about 0.1 too high, which alone explains why P2 missed.
- **Residuals come from a model fitted to the same data**, so they are bounded and the growth looks more linear than it is. The out-of-sample test (P5) is the honest version.
- **One bad epoch can dominate.** J1909−3744 has one epoch at +9.9 μs with a 3.9 μs error. Weighting by measurement error is shown as a sensitivity; no verdict changes.
- **Glitches cannot be forecast.** Refitting the glitch terms with all the data raises the young pulsars' counts tenfold and makes J0007+7303 look stable out of sample, but only because the second-half glitches were fitted with second-half data.
- **The count includes the telescope, the interstellar medium and the reference time scale**, so it is a lower bound on the pulsar itself. The moment of inertia (10³⁸ kg m²) is the standard value, not measured.
- **Data that could not be reached.** The NANOGrav 15-year set, NICER, the Fermi LAT timing set of about 80 young pulsars, the Jodrell Bank Crab ephemeris (1982 onward) and ISRO AstroSat data were not reachable from the analysis machine or need a personal login, so the young sample is two pulsars.

## 7. Paper

**How many instants does a pulsar tell apart? A pre-registered test of the quantity of time on 38 natural clocks** (draft v1.0, December 2026). PDF and source on [Publications](/publications/).
