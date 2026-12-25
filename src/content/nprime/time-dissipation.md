---
title: "Irreversible but poor in instants: what the brain's count of moments follows"
summary: "A pre-registered re-test of the finding that a sleeping brain keeps fewer distinguishable moments when its activity is more irreversible. The old entropy number turned out to be about 90% estimator bias. With better estimators and three fresh data sets (rat neocortex, awake mice, 40 nights of human sleep EEG), the finding holds inside one brain: the more irreversible state keeps fewer instants. Energy use moves the other way: firing rate rises with the count. Whether 'time follows entropy production' depends on which entropy production is meant."
status: Live
order: 0.657
theme: time
date: 2026-12-10T04:15:00-05:00
updated: 2026-12-10T04:15:00-05:00
links:
  - { label: "Paper v1.0, draft (PDF)", href: "/downloads/science/n-prime/Time-Dissipation-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Time-Dissipation-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_DISSIPATION_PREREG.md" }
  - { label: "Full results and faults (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_DISSIPATION.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/TD_time_dissipation.json" }
  - { label: "The sleep study this re-tests (G5)", href: "/n-prime/sleep-time/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Is there a relativity of entropy?", href: "/n-prime/relativity-of-entropy/" }
parts:
  - { name: "Pre-registration committed before any new estimate on real data (2:37 AM ET)", done: true }
  - { name: "Estimators checked on simulated processes with known entropy production", done: true }
  - { name: "Re-analysis of the 57 G5 sessions", done: true }
  - { name: "Fresh data: rat neocortex sleep (18 sessions)", done: true }
  - { name: "Fresh data: awake mice across arousal (26 Allen Neuropixels sessions)", done: true }
  - { name: "Fresh data: human sleep EEG (40 nights)", done: true }
  - { name: "Theory: why the count cannot see the arrow, and why rhythms erase instants", done: true }
  - { name: "Faults, failed tests and limits written up; paper draft v1.0", done: true }
---
**Study TD.** Nihal Vellaramkallingal Sulaiman, 10 December 2026.

**The question.** The flagship paper [How much time is there?](/n-prime/quantity-of-time/) counts the quantity of time of a system as N_T, the number of instants its state can tell apart. The [sleep study](/n-prime/sleep-time/) found that a brain keeps *fewer* instants when its activity is *more* irreversible, the opposite of "time follows entropy production". Is that real, or a measurement artifact? And if it is real, what does the count of instants follow?

**The short answer.**

1. **The old entropy number was mostly noise.** Shuffling the recordings in time makes them exactly reversible, yet the old estimator still gave 0.031 nats per bin, against 0.035 on the real data: about 90% bias.
2. **The finding survives better measurement, inside one brain.** With an estimator that uses many signals at once, is cross-validated and was checked on simulations with a known answer, the brain state with more irreversible activity keeps fewer instants. This holds in 40 of 48 state pairs in rat neocortex, 217 of 337 in human sleep EEG and 61 of 78 in awake mice. Deep (NREM) sleep is the clearest case.
3. **Energy use goes the other way.** Firing rate, the brain's main energy cost, rises with the count of instants in 96 of 107 state pairs in the earlier data and 43 of 48 in neocortex, and more weakly (49 of 78) in awake mice.
4. **Why.** The count built from one history is the same when the history is played backwards, so it cannot see the arrow of time at all. A fast rhythm, like the up-and-down waves of deep sleep, makes activity strongly irreversible but repeats itself, so it adds no new moments.

So "time follows entropy production" is right or wrong depending on which entropy production is meant. **The heat a brain spends rises with its count of instants. The arrow visible in its activity, at timescales up to a few seconds, falls with it.**

## Start here: words used on this page

- **N_T, the time count:** how many separate moments a system's state can tell apart. Here, a minute is cut into twelve 5-second moments, and N_T is how many of them a decoder can tell apart from one 50 ms snapshot of the recorded neurons (or one half-second of EEG). ln N_T = 0 means none.
- **Irreversibility:** how different the activity looks when played backwards. It is a lower bound on entropy production, measured on the recorded signal only.
- **Entropy production (heat):** the energy a system spends, divided by temperature. For a brain, mostly the cost of firing and of synapses.
- **Within a session:** comparing two states (say awake and NREM) in the same animal on the same day, with the same neurons. This removes differences between animals and recordings.
- **Pre-registered:** the hypotheses, estimators and pass/fail rules were committed to GitHub with a timestamp before the test.

## 1. Why the count cannot see the arrow

![Simulated system: time count against entropy production for three correlation times; the count rises a little when the rotation period is near one minute, then collapses for periods of 5 s and 1 s while entropy production rises by thousands](/n-prime/time-dissipation/td1_theory.jpg)

**What to notice.** All the simulated systems have the same spread of states. Only their circulation differs, which sets entropy production. Slow circulation, at about the length of the one-minute window, adds a few moments. Fast circulation, quicker than one 5-second moment, multiplies entropy production by thousands and *erases* the moments, because each moment then contains whole cycles of the same rhythm.

**A proof, short.** The decoder learns from one history, using halves that swap places when time is reversed. Played backwards, the history gives exactly the same count (checked to 3·10⁻¹⁶). Entropy production is precisely the difference between a history and its reverse. A count that cannot tell them apart cannot be driven by that difference.

## 2. The old number was bias

![Bar chart: old estimator 0.0346 on real data, 0.0313 on time-shuffled data, 0.0013 when pooled over all recorded time](/n-prime/time-dissipation/td3_bias.jpg)

**What to notice.** On one-minute pieces, the old estimator gives almost the same value on real and on shuffled data. The real value is higher in only 58 of 103 cases. Once all recorded time is pooled, the bias disappears and the across-session correlation flips sign (from −0.31 to +0.50). The sleep study's "contradicted" verdict rested on a number that could not decide the question.

## 3. Inside one brain

![Bars per data set: irreversibility at fast and quarter-second scales mostly below the 50% line, firing rate far above it in sleep and anaesthesia, weaker in awake mice and absent for EEG power](/n-prime/time-dissipation/td2_within.jpg)

**What to notice.** Bars below the dashed line mean that the time count and the quantity move in opposite directions between states of the same session. Irreversibility at fast and quarter-second scales (orange, green) sits below the line in every sleep data set. Firing rate (pink) sits far above it in sleep and anaesthesia. In awake mice it sits only a little above (63%).

| Data | States | Time count (ln N_T) | Irreversibility at ~0.25 s |
|---|---|---|---|
| Rat neocortex (fresh) | awake / NREM / REM | 0.088 / 0.039 / 0.121 | 0.006 / 0.032 / 0.004 |
| Human sleep EEG (fresh) | wake / N1 / N2 / N3 / REM | 0.154 / 0.115 / 0.069 / 0.031 / 0.075 | rises from wake to N3 |
| Awake mice (fresh) | still / middle / running | 0.39 / 0.42 / 0.60 | 0.36 / 0.30 / 0.19 |

REM sleep is again the richest state in instants in rats and the least irreversible.

## 4. Pre-registered tests

| Test | Result |
|---|---|
| H0 old estimator still negative with all data pooled | **Fail** (+0.50: the sign came from the bias) |
| H1 slow (5 s) irreversibility rises with the count | **Fail** in the sleep data and in all three fresh sets |
| H2 fast (50 ms) irreversibility falls with the count | **Fail** in the old data; **pass** in neocortex; fail in awake mice and EEG |
| H3, H4 not a one-signal artifact; rising with timescale | **Fail** |
| H5 firing rate rises with the count | **Pass** (ρ = +0.64) |
| H6 energy moves with the count in ≥ 75% of pairs (fresh) | **Pass** neocortex (43/48); **fail** awake mice (49/78) and EEG (power is not energy) |
| H7 deep sleep more irreversible and poorer in instants (fresh) | **Pass** neocortex (16/18), EEG (55/66) |
| H8 count and irreversibility move opposite within sessions (fresh) | **Pass** in all three (40/48, 61/78, 217/337) |
| Verdict "contradiction robust" (registered rule) | **Mixed**: holds on the old data and in 1 of 3 fresh sets |

**Seen but not registered.** In awake mice and human EEG, irreversibility at the slow 5-second scale moves *with* the count (52 of 78, p = 0.002; 185 of 337, p = 0.04). In sleeping rodents it does not. The slow arrow may follow the count in a waking brain. That needs its own pre-registered test.

## 5. What this means for time and entropy

- **Two entropy productions.** A human brain spends about 20 W, about 5·10²¹ nats of entropy per second. Brain glucose use is lower in deep sleep than awake and about the same in REM, which is the order of the time count. The irreversibility visible in recorded activity is a lower bound smaller by more than twenty orders of magnitude, and it is dominated by rhythms.
- **The hypothesis "time is caused by entropy"** survives as "a system that spends more free energy keeps more distinguishable moments". It fails as "activity that looks more irreversible keeps more moments", and the proof in section 1 shows that this second form could not have been right.
- **Disagreement with earlier studies.** Brain-imaging studies find more irreversibility awake than in deep sleep. Here deep sleep is more irreversible at 50 ms to 0.5 s. Those studies use slow, region-level signals. The awake-mouse result at 5 s points their way. Both can hold, each at its own scale.

## 6. Faults, dead ends and what cannot be measured

1. The old estimator was about 90% bias. Its verdict should read "not testable with that estimator".
2. Correlations pooled across sessions were the main test, both in the sleep study and here. Differences between data sets dominate them. The within-session comparison, added before the fresh data, is the informative test.
3. The registered main estimator becomes unstable when there are few data pairs (5-second bins) or artefacts (raw EEG). It gives impossible negative values, so some verdicts depend on that choice.
4. A brain's true entropy production cannot be measured from spikes or EEG. Firing rate stands in for energy, and it is also the decoder's signal, so the two are only partly separated.
5. EEG power is not energy use (muscle artefacts dominate waking), so the energy test cannot work there.
6. Under isoflurane, irreversibility and the count fall together: the sleep pattern does not hold for this drug.
7. A clock shared across repetitions ("how long since I fell asleep") is almost absent: 0.002 nats. It is too small to test the uncertainty-relation bound of the flagship paper.
8. The human set came from OpenNeuro because the analysis machine cannot reach PhysioNet. The Allen set used the 150 most active units per session, to keep the run to hours.

## Data and code

Code: `nprime/time_dissipation*.py` in [nprime](https://github.com/nihalunfc/nprime) (simulations about 5 minutes; G5 re-analysis about 20 minutes; fresh data about 3 hours on four cores, most of it the Allen downloads). Data: Girardeau, Inema & Buzsáki 2017 (DANDI:000061); DANDI:001695; Claar, Rembado et al. 2023 (DANDI:000458); Watson et al. 2016, *Neuron* 90:839 (DANDI:000041); Siegle et al. 2021, *Nature* 592:86 (Allen Brain Observatory Visual Coding Neuropixels); López-Larraz et al., Bitbrain open-access sleep data set (OpenNeuro ds005555).
