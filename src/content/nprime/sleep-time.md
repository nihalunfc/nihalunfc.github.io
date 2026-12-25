---
title: "How much time does a sleeping brain keep? Emergence and the time count in sleep and anaesthesia"
summary: "Two pre-registered tests on 57 open recordings from rats and mice. First, does natural sleep switch on brain-wide order the way the emergence theory predicts? No: order rises a little but stays far below one nat, and falling asleep is a drift, not a jump. Second, the flagship paper's quantity of time N_T, measured in a living brain: the brain tells fewer instants apart in deep (NREM) sleep and under anaesthesia, the most in REM sleep, and the count runs against entropy production, not with it. More collective order means less time."
status: In progress
order: 0.656
theme: emergence
date: 2026-12-08T16:50:00-05:00
updated: 2026-12-10T04:15:00-05:00
links:
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/SLEEP_TIME_PREREG.md" }
  - { label: "Code and write-up: nprime sleep-time", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/SLEEP_TIME.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/G5_sleep_time.json" }
  - { label: "Summary per session (JSON)", href: "/n-prime/sleep-time/summary.json" }
  - { label: "Re-test of the entropy result (study TD)", href: "/n-prime/time-dissipation/" }
  - { label: "Sleep with thalamus and neocortex, cells to tissue (study SE1)", href: "/n-prime/sleep-emergence/" }
  - { label: "Anaesthesia test (study G4)", href: "/n-prime/brain-onset/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "When is something emergent?", href: "/n-prime/emergence-theory/" }
parts:
  - { name: "Pre-registration committed before any sleep data were analysed", done: true }
  - { name: "39 sleep sessions (24 rat, 15 mouse) + 18 isoflurane sessions", done: true }
  - { name: "Sleep emergence: six predictions, 1 passes", done: true }
  - { name: "Time count N_T awake vs NREM vs REM vs isoflurane, with controls", done: true }
  - { name: "Neocortex-wide sleep recordings (more areas)", done: true, note: "Rat neocortex, 18 sessions: see /n-prime/time-dissipation/" }
  - { name: "A better entropy-production estimator (many variables, longer memory)", done: true, note: "Cross-validated many-variable estimator: see /n-prime/time-dissipation/" }
---
**Study G5.** Nihal Vellaramkallingal Sulaiman, 8 December 2026.

**The questions.** (1) The anaesthesia test ([study G4](/n-prime/brain-onset/)) found brain-wide order that jumps on under isoflurane. Does natural sleep do the same? (2) The flagship paper [How much time is there?](/n-prime/quantity-of-time/) defines the quantity of time of any system, N_T, as the number of instants its state can tell apart. What is N_T for a living brain awake, asleep and anaesthetised, and does it follow entropy, as the hypothesis "time is caused by entropy" suggests?

**The short answer.**

1. **Sleep does not switch on brain-wide order.** Deep (NREM) sleep is slightly more collective than waking in 26 of 29 sessions, but the brain level stays far below the one-nat emergence line (at most 0.14 nats), and falling asleep is a slow drift, not a jump. Only 1 of 6 pre-registered predictions passes.
2. **The brain keeps fewer instants in deep sleep and under anaesthesia.** Awake it tells more moments apart than in NREM sleep in 36 of 39 sessions (also with firing rates matched) and than under isoflurane in 18 of 18 (but that one is mostly the drop in firing).
3. **REM sleep keeps the most time.** In all 24 rat sessions REM sleep tells more instants apart than waking. This was not predicted.
4. **The time count runs against entropy production.** The more irreversible the brain's activity (NREM sleep is the most), the *fewer* instants it tells apart. The pre-registered "time follows entropy production" test is **contradicted**.
5. **More order, less time.** When the brain level becomes more ordered, the time count falls, in 42 of 46 state pairs. This ties the emergence theory to the quantity of time in one measurement.

## Start here: words used on this page

- **N_T, the time count:** how many separate moments the system's state can tell apart. Here: within one minute cut into twelve 5-second moments, how many can a decoder tell apart from one 50 ms snapshot of all recorded neurons. ln N_T = 0 means none; the ceiling is ln 12 ≈ 2.5.
- **Entropy production σ:** how irreversible the activity is: how different it looks played backwards. Measured on the population's total activity.
- **State entropy H:** how many different activity levels the population visits.
- **Collective information C (nats):** as on the [emergence page](/n-prime/emergence-theory/): what the whole tells beyond its shuffled areas; one nat or more = emergent.
- **Pre-registered:** predictions, rules and controls committed at 3:51 PM ET before any sleep data were binned. Two dated notes before the run fixed file-format details and lightened the controls to fit the time.

## 1. The data

- **Rats** (DANDI:000061, Girardeau et al. 2017): 24 sessions with amygdala nuclei, piriform cortex, hippocampus and striatum, through a day of sleep and waking, scored awake / NREM / REM by the authors.
- **Mice** (DANDI:001695): 15 sessions with hippocampus (CA1, CA3) and retrosplenial cortex, scored the same way.
- **Mice under isoflurane** (DANDI:000458): the 18 sessions of study G4, for the time count.

## 2. Sleep does not switch on brain-wide order

![Left: brain-level information awake and in NREM sleep for 29 sessions, all below 0.14 nats, mostly rising. Right: average variance ratio across 145 transitions from waking to NREM sleep, a slow rise of a few hundredths with no step](/n-prime/sleep-time/g5_sleep.jpg)

**What to notice.** Every line sits far below one nat (left). Across 145 scored moments of falling asleep, the brain-level variance ratio drifts up by about 0.03 over two minutes (right); not one of the 7 transitions with a clear change is a step. The theorem's prediction of an abrupt, brain-wide switch is **not supported in natural sleep** with these brain areas. Under isoflurane in cortex and thalamus ([G4](/n-prime/brain-onset/)) the jump was there; sleep in amygdala and hippocampus does not show it.

## 3. How much time does a brain keep?

![Three panels of paired lines: rats awake, NREM and REM, with NREM lowest and REM highest; mice awake and NREM, NREM much lower; mice awake and under isoflurane, isoflurane lower](/n-prime/sleep-time/g5_timecount.jpg)

**What to notice.** NREM sleep is always lowest. Isoflurane is lower than waking. In rats, REM sleep is the highest of all, above waking in every session. (Rat "waking" here includes long quiet periods in the home cage, which is why rat waking values are low.)

**Controls.** Awake above NREM survives matching every neuron's firing rate (36/39), using half the neurons (35/38), and cutting the minute into 6 or 30 moments (38/39). REM above waking survives all four. **Awake above isoflurane does not survive rate matching** (10/18): the drug lowers the time count mainly by lowering firing.

## 4. Time against entropy, and order against time

![Left: time count against entropy production, NREM points on the right with low counts. Middle: time count against state entropy. Right: change in brain-level order against change in time count, almost all points in the lower-right quadrant](/n-prime/sleep-time/g5_entropy_order.jpg)

> **Update, 10 December 2026.** A pre-registered re-test ([study TD](/n-prime/time-dissipation/)) found that the entropy-production estimate used here was about 90% finite-sample bias, so the number below cannot decide the question. With a better estimator and three fresh data sets the main finding holds inside one brain: the more irreversible state keeps fewer instants, and NREM sleep is the clearest case. Energy use (firing rate) moves the other way.

**Entropy production (pre-registered T3: contradicted).** The more irreversible the activity, the fewer moments it tells apart: Spearman ρ = −0.31 (p = 0.0002), and −0.36 with firing rate held fixed. Within single sessions, the time count and irreversibility move in opposite directions in 73 of 107 state pairs. NREM sleep is the most irreversible state and keeps the least time.

**State entropy (reported).** Pooled over everything, the time count rises with state entropy (ρ = 0.58), but that comes from differences between data sets. Within a session the two move together in only 40 of 107 pairs, and REM sleep, with the lowest state entropy, has among the highest time counts.

**Order against time (T4: pass).** More brain-level order goes with fewer instants in 42 of 46 state pairs (right panel).

## 5. What this means

- **For the emergence theory:** the abrupt brain-wide switch seen under isoflurane is not a general property of sleep. The theorem's sleep prediction is not supported with these recordings.
- **For "time = entropy":** in a living brain, the count of instants does not follow entropy production; it goes the other way. NREM sleep's slow up-and-down rhythm is strongly irreversible but repeats, and a repeating rhythm cannot tell one moment from the next. This is the flagship paper's distinction between *direction* and *duration*: entropy production gives time a direction; the number of instants comes from activity that keeps changing without repeating. REM sleep has that most.
- **Linking the two:** collective order and the quantity of time trade off. The more the brain acts as one, the fewer moments it keeps apart.

## Limits

Few areas per animal (3 to 6), and no neocortex-wide sleep recording; rat waking includes quiet rest; REM samples are short; the entropy-production estimate uses one variable at 8 levels; the time count is a decoding lower bound well below its ceiling.

## Data and code

`nprime sleep-time --cache DIR --g4cache DIR` (about 45 minutes on four cores; reads units and sleep scoring from the DANDI archive) and `nprime sleep-time-figs` in [nprime](https://github.com/nihalunfc/nprime). Data: Girardeau G., Inema I., Buzsáki G., *Nat. Neurosci.* 20, 1634 (2017), DANDI:000061; DANDI:001695; Claar L. D., Rembado I. et al., *eLife* 12:RP84630 (2023), DANDI:000458.
