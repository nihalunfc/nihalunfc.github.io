---
title: "Does sleep switch on brain-wide order, and do tissues build order from the inside out?"
summary: "Two pre-registered tests of the one-nat emergence criterion on open recordings. Sleep with thalamus and neocortex in the recording (36 sessions): NREM is more collective than waking every time, but never reaches one nat and does not switch on abruptly. Not supported. Its order does grow in proportion to the number of neurons seen, and in neocortex one nat is projected at about 600 neurons. Developing cortical cultures (7 cultures, 110 daily recordings): small patches become emergent first and the whole tissue follows only weakly. Order builds from the inside out, as the hierarchy theorem says, but only 1 culture of 7 ever made an emergent tissue."
status: Live
order: 0.6565
theme: emergence
date: 2026-12-14T15:40:00-05:00
links:
  - { label: "Paper v1.0 (PDF, Draft)", href: "/downloads/science/n-prime/Sleep-Emergence-Paper-v1.0.pdf" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/SLEEP_EMERGENCE_PREREG.md" }
  - { label: "Code and write-up: nprime sleep-emergence", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/SLEEP_EMERGENCE.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/SE1_sleep_emergence.json" }
  - { label: "Earlier sleep test (study G5)", href: "/n-prime/sleep-time/" }
  - { label: "Anaesthesia test (study G4)", href: "/n-prime/brain-onset/" }
  - { label: "When is something emergent?", href: "/n-prime/emergence-theory/" }
parts:
  - { name: "Pre-registration committed before any data were binned", done: true }
  - { name: "Sleep with thalamus, post-subiculum, prefrontal cortex (21 mouse sessions)", done: true }
  - { name: "Sleep in frontal neocortex, probe shanks as parts (15 rat sessions)", done: true }
  - { name: "Extensive-grade test S7, also on the 29 earlier sleep sessions", done: true }
  - { name: "Cells to tissue: 7 developing cortical cultures, 110 daily recordings", done: true }
  - { name: "High-count neocortex sleep recording to check the 600-neuron forecast", done: false }
---
**Study SE1.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The questions.** The emergence paper ([When is something emergent?](/n-prime/emergence-theory/)) left two predictions open. (1) Natural sleep should switch on emergent brain-wide order abruptly. The earlier test ([G5](/n-prime/sleep-time/)) found no such switch, but its recordings had no thalamus and no neocortex, and sleep is made by those two. (2) The hierarchy theorem says a higher level sees each group only through the summed activity of that group. Order should therefore build from the inside out: small groups first, then the whole. Does a tissue that assembles itself do this?

**The short answer.**

1. **Sleep does not switch on emergent brain-wide order, also with thalamus and neocortex.** NREM sleep is more collective than waking in all 36 sessions, but none reaches one nat (largest 0.36 nats). Only 12 of 55 clear changes at falling asleep are steps, and the brain's total activity is never two-state. **Not supported.**
2. **But NREM order grows with the number of neurons seen.** Use more neurons and the collective information rises in a straight line in 33 of 36 sessions, faster than awake (22 of 29 in the earlier sleep sets). In neocortex the line reaches one nat at a median of **about 600 neurons**, which one modern recording can hold. This is a forecast for future data, not a measurement.
3. **Tissues build order from the inside out.** In developing cortical cultures, small patches became emergent first in every culture where anything became emergent (5 of 5). Not one of 110 recordings had an emergent tissue without emergent patches. The coupling between patches grows with the order inside them, as the theorem says (ρ = 0.50, p = 4·10⁻⁸).
4. **But patches did not make an emergent tissue.** The whole culture reached one nat in only 1 of 7 cultures, and none on its last recorded day. **Not supported.**

## Start here: words used on this page

- **Collective information C (nats):** what the summed activity of the whole tells beyond the same parts shuffled in time. One nat or more = emergent ([emergence page](/n-prime/emergence-theory/)).
- **Parts:** the groups the whole is made of. In the brain: brain areas, or the shanks of one probe in neocortex. In cultures: nine tiles of the recording array.
- **Abrupt:** activity order rises within 30 seconds of falling asleep, and a step fits much better than a ramp.
- **Extensive grade (S7):** an ordered whole has C that grows in proportion to the number of parts seen; a disordered one levels off.
- **Pre-registered:** every prediction and pass/fail rule was committed to GitHub before any data were analysed.

## 1. Sleep with thalamus and neocortex

**Data.** 21 sessions from mice with the anterodorsal thalamus and the post-subiculum, prelimbic cortex or CA1 (Peyrache et al. 2015, DANDI:000056). 15 sessions from rats with frontal neocortex, where the parts are the shanks of the probe (Watson et al. 2016, DANDI:000041). The authors scored sleep as awake, NREM or REM.

![Left and centre: collective information awake and in NREM sleep per session, all rising but all far below the one-nat line; neocortex reaches 0.36. Right: collective information in NREM against the number of neurons used, rising in straight lines, steeply in neocortex](/n-prime/sleep-emergence/se1_sleep.jpg)

| | Prediction | Thalamus + cortex | Neocortex | All | Verdict |
|---|---|---|---|---|---|
| S1 | more order in NREM than awake | 21/21 | 15/15 | 36/36 | **Pass** |
| S2 | one nat in NREM | 0/21 | 0/15 | 0/36 | Fail |
| S4 | abrupt onset at falling asleep | 3 of 18 | 9 of 37 | 12 of 55 | Fail |
| S5 | areas switch together | 1 of 3 | 2 of 6 | 3 of 9 | Fail |
| S6 | two-state total activity in NREM | 0/21 | 0/15 | 0/36 | Fail |
| S7a | order grows faster with neurons in NREM | 18/21 | 15/15 | 33/36 | **Pass** |
| S7b | one nat projected within 1,000 neurons | 1/21 | **12/15** | 13/36 | Fail overall, pass in neocortex |

**What to notice.** Every line is far below one nat. Neocortex orders about six times more than thalamus and post-subiculum (median 0.059 vs 0.010 nats in NREM). Matching firing rates barely changes it (at most 11 % in the most ordered sessions). Projected neurons for one nat: neocortex 590, thalamus + cortex 3,300, the earlier hippocampus/amygdala sets 4,800.

## 2. Cells to tissue in developing cultures

**Data.** Seven cultures of rat cortical neurons on high-density arrays, recorded about every day for 2–4 weeks as they wired up (Nakamuta et al., DANDI:002020). Each electrode is a unit; the array is cut into nine tiles. Each tile holds at most 40 electrodes, so days and tiles stay comparable.

![Left: collective information inside tiles rises over days and crosses one nat in five cultures from day 8 to 17. Right: the whole tissue rises more slowly and crosses one nat only in one culture, around day 18 to 20](/n-prime/sleep-emergence/se1_cultures.jpg)

| | Prediction | Result | Verdict |
|---|---|---|---|
| B1 | whole tissue emergent by the last day | 0 of 7 | Fail |
| B2 | it crosses in one daily step | 0 of 1 | Fail |
| B3 | tiles emergent no later than the tissue | 1 of 1 | **Pass** |
| B4 | the theorem's one-mode reduction predicts tile correlations (r ≥ 0.8) | 1 of 2 | Fail |
| B5 | coupling between tiles grows with order inside them | ρ = 0.50, p = 4·10⁻⁸ | **Pass** |
| B6 | emergent tissue has two-state activity | 2 of 2 | **Pass** |

**What to notice.** Tiles reached one nat in 24 recordings, the tissue in 2, and both of those also had emergent tiles. The tissue's order follows the order inside the tiles closely (ρ = 0.80) at about 0.43 of it. The coupling between tiles is amplified by the order inside them about 3.4 times, as the hierarchy theorem says. But no tissue-level instability appears (g₂ < 1 in all 110 recordings), and within a few weeks the tissue as a whole mostly stays below the one-nat line.

## 3. What this means for the emergence theory

- **The one-nat criterion is not met by natural sleep** in any brain set tested (65 sessions over this study and G5). Sleep orders the brain a little, gradually, with no two-state switch. The abrupt switch in cortex and thalamus appears under isoflurane ([G4](/n-prime/brain-onset/)), not in sleep.
- **The extensive grade is there.** NREM order grows with every neuron added, steeply in neocortex. The registered forecast: a neocortex sleep recording with more than about 600 well-isolated neurons should cross one nat.
- **The hierarchy theorem's direction holds in a self-built tissue.** Higher-level order never came without lower-level order, and the order inside groups amplifies the coupling between them. Its strength does not: emergent patches did not make an emergent tissue in 6 of 7 cultures.
- This study measures emergence only, not the time count N_T.

## Limits

Parts are few (2–8) and small (5–76 neurons). Shanks are parts of one cortical area, not separate areas. Culture units are electrodes, not sorted neurons. Culture age is known only as days since the first recording. The 600-neuron forecast extends a straight line beyond the 170 units measured.

## Data credit

Peyrache A., Lacroix M. M., Petersen P. C., Buzsáki G. (2015) *Nat. Neurosci.* 18, 569; DANDI:000056. Watson B. O., Levenstein D., Greene J. P., Gelinas J. N., Buzsáki G. (2016) *Neuron* 90, 839; DANDI:000041. Nakamuta A., Akita D., Zhang H., Kawahara Y., Takahashi H., Teramae J., developing cortical culture recordings; DANDI:002020. Earlier sets: DANDI:000061 (Girardeau et al. 2017), DANDI:001695.
