---
title: "Does the brain switch on as a whole? Testing the emergence theory under anaesthesia"
summary: "A pre-registered test of the hierarchy theorem's prediction that brain-wide order should appear abruptly, below the linear threshold, when brain areas couple more strongly. 17 mouse recordings from open data (awake, through isoflurane induction, under isoflurane). The brain level orders more under anaesthesia in every mouse, and where the change can be timed it is a jump, not a ramp. But it crosses the one-nat emergence line in only 3 of 17 mice, the areas do not switch together, and the brain total does not become two-state. Verdict: partly supported."
status: In progress
order: 0.655
theme: emergence
date: 2026-12-08T15:20:00-05:00
updated: 2026-12-08T16:50:00-05:00
links:
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BRAIN_ONSET_PREREG.md" }
  - { label: "Code and write-up: nprime brain-onset", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BRAIN_ONSET.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/G4_brain_onset.json" }
  - { label: "Summary per mouse (JSON)", href: "/n-prime/brain-onset/summary.json" }
  - { label: "The theory being tested: When is something emergent?", href: "/n-prime/emergence-theory/" }
  - { label: "Next: the same test in natural sleep, and the brain's time count", href: "/n-prime/sleep-time/" }
parts:
  - { name: "Pre-registration committed before any data were analysed", done: true }
  - { name: "17 mice, awake → isoflurane induction → isoflurane (DANDI:000458)", done: true }
  - { name: "Six pre-registered predictions: 3 pass, 3 fail", done: true }
  - { name: "Controls: firing rate, unit count, running, window length, bin size", done: true }
  - { name: "Same test in natural sleep (wake → deep sleep): not supported, see /n-prime/sleep-time/", done: true }
  - { name: "Pre-registered test of the surprise: areas order after the whole brain", done: false, state: running, note: "Running in the brain-recordings study of time count and entropy production" }
---
**Study G4.** Nihal Vellaramkallingal Sulaiman, 8 December 2026.

**The question.** The paper [When is something emergent?](/n-prime/emergence-theory/) proves a hierarchy theorem: a higher level sees each group below it only through how that group's total fluctuates. In the waking mouse brain, the totals of brain areas have skewed, heavy tails. The theorem then predicts that if the areas were coupled more strongly, as in anaesthesia or deep sleep, **brain-wide order should switch on abruptly (a jump) and before the coupling reaches the linear threshold g₂ = 1**, not gradually. This page tests that on real recordings.

**The short answer: partly supported.**

1. Under isoflurane the whole-brain level carries more information beyond its shuffled areas in **every one of 17 mice** (median 0.25 → 0.57 nats), and this survives matching firing rates and unit counts.
2. Where the change can be timed during induction, it is a **jump lasting 8 to 52 seconds**, about three minutes into 5 % isoflurane, at couplings well below the linear threshold. That is what the theorem predicted.
3. But the brain level reaches the **one-nat emergence line in only 3 of 17 mice**, the brain areas **do not switch together** (only 1 of 4 timed sessions is brain-wide), and the brain total becomes skewed but **not cleanly two-state** (2 of 17). Those three predictions fail.
4. **A surprise (not pre-registered):** order appears *between* areas first. In the sessions with a clear jump, 19 of 21 areas become internally more ordered only *after* the whole-brain jump (median 46 seconds later): frontal cortex first, sensory cortex and thalamus later.

## Start here: words used on this page

- **Part, area, brain:** a neuron's part is whether it fired in a 50 ms window. An area's total is how many of its neurons fired. The brain's total is the sum over areas.
- **Collective information (nats):** how much the brain total tells apart the real recording from a copy where each area's activity is shifted in time, so areas keep their own behaviour but lose their timing with each other. One nat or more counts as emergent.
- **g₂:** the coupling between areas after the theorem's renormalisation. The linear rule says the brain orders continuously at g₂ = 1; the theorem says skewed areas order earlier and with a jump.
- **Pre-registered:** the six predictions, their pass/fail rules and the controls were committed to GitHub at 2:40 PM ET, before any spike train was binned. Two coding faults found after the first run were fixed and recorded as a dated amendment; the first run's verdict is kept and gives the same overall result.

## 1. The data

Open recordings from the Allen Institute (Claar, Rembado et al., eLife 2023; DANDI:000458): Neuropixels probes in cortex, thalamus and hippocampus of head-fixed mice, recorded awake, through induction with 5 % isoflurane, and under 1 to 1.5 % isoflurane. 17 sessions qualify, with 4 to 11 brain areas and 169 to 734 well-isolated neurons each. The experiment also delivers brief electrical pulses every few seconds in the awake and anaesthetised blocks; every window from 50 ms before to 1 s after a pulse is removed. Induction itself has no pulses, which gives a clean stretch through the transition.

## 2. More order under anaesthesia, everywhere (P1: pass)

![Left: brain-level information beyond shuffled areas for 17 mice, awake and under isoflurane, every line rising and three crossing the one-nat line. Middle: renormalised coupling g2 awake against isoflurane, all points above the diagonal and below 1. Right: bimodality coefficient of the brain total, all rising, most above 5/9 under isoflurane](/n-prime/brain-onset/g4_states.jpg)

**What to notice.** Every line rises (left). The coupling between areas rises too, from 0.29–0.60 awake to 0.50–0.78 under isoflurane, but never reaches 1 (middle). The brain total becomes more skewed and heavy-tailed in every mouse (right), but a clean two-peaked shape is rare.

**Controls.** Thinning spikes so both states fire at the same rate: rises in 17/17. Cutting every area to the same number of neurons: 17/17. Using only the awake moments when the mouse sat still lowers the awake value further. 100 ms bins: 17/17, and five mice pass one nat under isoflurane (none awake). 20 ms bins: 16/17.

## 3. Is it emergent? Mostly not yet (P2: fail, P3: pass)

At 50 ms, only 3 of 17 mice reach one nat under isoflurane (1.03, 1.16 and 1.55 nats); none does awake. In those three the coupling is 0.67–0.72, below 1, so where the brain level is emergent it got there before the linear rule, as predicted. With only three mice, that is a weak pass.

## 4. A jump, not a ramp (P4: pass)

![Left: brain variance ratio against time from the start of induction for 17 mice; orange lines jump within seconds about three minutes into induction. Right: one mouse, the brain trace jumps at the dotted line while individual areas rise later and by different amounts](/n-prime/brain-onset/g4_induction.jpg)

**The rule.** Fit a step (logistic curve) to the brain-level order through induction; call it abrupt if the 10–90 % rise takes at most 60 seconds and the step beats a straight ramp by a clear margin (ΔBIC ≥ 10), in sessions where the change is larger than three times the normal waking fluctuation.

**Result.** 6 sessions show a change that large; 4 of them are abrupt, with rises of 8 to 52 seconds, 166 to 198 seconds after 5 % isoflurane starts, inside the induction period rather than at a change of protocol. The drug level climbs over minutes; the brain-level order does not follow it smoothly but jumps.

## 5. Not brain-wide (P5: fail)

![Area onsets relative to the brain onset in four sessions; almost all points lie to the right of zero, from a few seconds to several minutes later](/n-prime/brain-onset/g4_areas.jpg)

The theorem pictures areas joining together. They do not: in only 1 of the 4 abrupt sessions do all areas switch within a minute of the brain level. The areas switch **after** it instead, frontal cortex (MOs, ACA) 19 to 48 seconds later, sensory cortex 65 to 120 seconds later, thalamus anywhere from at once to several minutes later.

## 6. Not two-state (P6: fail), and the threshold is not where the theorem puts it

A first-order jump in the theorem means the brain total should flip between two states. Under isoflurane it becomes skewed (bimodality coefficient above 5/9 in 11 of 17 mice) but passes a strict two-peak test in only 2. The theorem also places the jump at g₂ = s, a number fixed by the shape of the areas' totals (s ≈ 0.9 here). The measured coupling just before the jump is far lower (0.09–0.50) and jumps together with the order, so the quantitative placement is not supported. The likely reason: isoflurane changes how each area behaves inside at the same time as it couples them, while the theorem holds the areas fixed and raises only the coupling.

## 7. What this means

- **Holds:** the direction (more brain-wide order when areas couple more) and the abruptness (a jump, below the linear threshold).
- **Does not hold:** emergence in the strict one-nat sense in most mice, areas switching together, a clean two-state brain, the predicted threshold value.
- **New:** order between areas comes first, order inside areas follows. If confirmed, the top level of the hierarchy forms before its parts reorganise. This needs its own pre-registered test.
- **Next:** the same six predictions on natural sleep (wake to deep sleep) with several areas recorded at once, which separates a drug's effect on single neurons from coupling between areas.

## Data and code

`nprime brain-onset --cache DIR` (about 25 minutes on four cores; reads about 1.5 GB of spike tables from the DANDI archive) and `nprime brain-onset-figs` in [nprime](https://github.com/nihalunfc/nprime). Data: Claar L. D., Rembado I., Kuyat J. R., Russo S., Marks L. C., Olsen S. R., Koch C., *Cortico-thalamo-cortical interactions modulate electrically evoked EEG responses in mice*, eLife 12:RP84630 (2023), DANDI:000458.
