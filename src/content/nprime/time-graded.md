---
title: "Does steady dissipation buy time? A pre-registered test on graded brain states"
summary: "The theory says a brain gets its moments from slow change, never from steady dissipation. Earlier tests could not separate the two because wake and sleep differ in both. Graded states can: 151 people through every sleep stage and 11 pigs through sedation, ischemia and recovery. Registered verdict: inconclusive, with nothing against the theory."
status: Live
order: 0.607
theme: time
date: 2026-12-14T15:55:00-05:00
updated: 2026-12-14T15:55:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Time-Graded-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Time-Graded-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration and amendments (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_GRADED_PREREG.md" }
  - { label: "Full results and faults (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_GRADED.md" }
  - { label: "Code: nprime/time_graded*.py (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/nprime" }
  - { label: "Every number (JSON)", href: "/n-prime/time-graded/results.json" }
  - { label: "The theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Earlier brain test: irreversible but poor in instants", href: "/n-prime/time-dissipation/" }
versions:
  - version: "1.0"
    time: 2026-12-14T15:55:00-05:00
    pdf: /downloads/science/n-prime/Time-Graded-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): pre-registered test on 3,313 windows from 162 subjects."
      - "PDF SHA-256 3633d549b2fd8ac625cbcd91a892efc37a2773dde2cdab1d07cbdec661b2bbc5"
      - "Source bundle SHA-256 250b5d749967a8f2d1187fb1dcc5058bdcd203db5a21d77432c7a021c383bd20"
parts:
  - { name: "Test registered before any statistic (3:06 PM ET), two amendments before scoring", done: true }
  - { name: "151 sleep recordings and 11 pigs measured (3,313 windows)", done: true }
  - { name: "Independent re-score, seeds, leave-one-out, estimator reliability", done: true }
  - { name: "Larger graded anaesthesia set with drug concentrations (not reachable yet)", done: false }
---
**Study TG.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** The [theory of the quantity of time](/n-prime/time-theory/) counts the moments a system can tell apart, N_T, and proves what pays for them. For a system with limited memory, moments are bought only by slow change towards a steady state (relaxation). Steady dissipation, the energy spent keeping rhythms and cycles running, buys none. In a brain this predicts that the count follows slow drift and not steady irreversibility.

The earlier test on 49 mouse recordings could not decide, because wake and sleep differ in both at once. Graded states break that tie: sleep gets deeper in steps, and sedation can be light, deep or interrupted by a loss of blood flow. Here the two can vary on their own.

![Sleep depth and what moves with the count](/n-prime/time-graded/tg_main.png)

## Data

- **Human sleep.** The Haaglanden Medisch Centrum sleep database (PhysioNet): 154 overnight recordings, four EEG channels, scored as wake, N1, N2, N3 and REM. 151 were usable (three had a flat channel), giving 3,218 windows of five minutes.
- **Pigs under sedation.** OpenNeuro ds003380 (Frasch, Walter, Herry and Bauer): 11 juvenile pigs, nine cortical and two thalamic channels, five minutes in each of up to 12 states: isoflurane, fentanyl, propofol deep enough for burst suppression, moderate propofol, two episodes of gradual ischemia, and recovery. 95 windows.

Neither data set was analysed before in this project. The test, the measures and the pass bars were committed before any statistic was computed.

## Results

| Test | Pigs (11) | Sleep (151) |
|---|---|---|
| Guard: drift and steady irreversibility no longer move together | **Passed** (r = −0.16) | **Passed** (r = −0.09) |
| Main test: steady irreversibility does not buy moments (upper end below +0.10) | **Failed**, too uncertain: −0.01 [−0.20, +0.18] | **Passed**: −0.003 [−0.030, +0.025] |
| Slow drift buys moments | **Passed**: +0.50 | **Passed**: +0.57 |
| Fast-scale irreversibility does not buy moments | **Passed**: −0.09 | **Passed**: −0.08 [−0.11, −0.04] |

**Verdict as registered: inconclusive.** The main test passed in human sleep and failed in the small pig set, where eleven animals leave too much uncertainty. Nothing contradicts the theory: no measure of irreversibility, at any time scale, ever had its range above zero.

**Sleep depth.** The count falls step by step as sleep deepens (wake 0.132, N1 0.070, N2 0.052, N3 0.017), and slow drift falls with it in the same order. Steady irreversibility peaks in N2 and does not follow. Slow drift moved with the count in 149 of 151 people.

**Sedation.** The deepest steady states hold almost no moments: fentanyl 0.001, moderate propofol about 0. Gradual ischemia, a state that is changing by construction, holds the most (about 0.1) and has the most drift.

## What the checks found

- Separate code reproduced every number. The verdict does not depend on the random seed this time, and leaving out any one subject changes nothing.
- **A fault in the main measure.** Splitting each window in two showed that the registered measure of steady irreversibility (computed on slow band-power features) is not reproducible on EEG: its two halves do not agree. A measure that is mostly noise gives a result near zero whatever the truth, so the pass in sleep is weak evidence.
- **The reliable measure says more.** Irreversibility measured on the raw signal at 64 samples a second is reproducible (half-to-half agreement about 0.6). It moves *against* the count, clearly so in 151 people: more fast dissipation, fewer moments. That is what the theory predicts, since steady dissipation speeds up forgetting.

## Faults and limits

- The main measure was carried over from spike recordings and suits EEG poorly. The registered verdict stands as computed.
- Eleven pigs are too few, and only six received propofol.
- Drift and the count both measure change, at different time scales, so their agreement is expected and is not strong evidence on its own.
- Ischemia is a driven change, not a depth of anaesthesia.
- EEG power is not metabolic energy. Graded propofol EEG in humans and the pigs' oxygen-use measurements are on servers this study could not reach.

## Next

Register the fast-scale measure as the main one, and repeat on a larger graded anaesthesia data set with measured drug concentrations.

## Words used on this page

- **N_T, the time count:** how many separate moments a system's state can tell apart; here, which 5-second block of a minute the brain's activity belongs to.
- **Slow drift:** how much of the activity changes over half-minute blocks within five minutes, beyond chance.
- **Steady irreversibility:** how different the activity looks played forwards and backwards, a measure of steady dissipation.
- **Pre-registration:** writing down the test and its pass bars, publicly, before looking at the data.

## Credits

Pig data: M. G. Frasch, B. Walter, C. L. Herry and R. Bauer, Sci. Data 8, 4 (2021), OpenNeuro ds003380. Sleep data: D. Alvarez-Estevez and R. Rijsman, Haaglanden Medisch Centrum sleep staging database, PhysioNet. The relaxation bound is a corollary of the non-adiabatic entropy of Esposito and Van den Broeck (PRE 82, 011143, 2010); counting time points by e^I follows Monti and ten Wolde (2016).
