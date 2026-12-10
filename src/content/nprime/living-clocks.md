---
title: "Do living clocks forget days? The quantity of time in flies, people and brain cells"
summary: "A pre-registered test of one prediction of the flagship paper on public recordings of living clocks: SCN brain cells before, during and after a drug that uncouples them, 128 fruit flies, and five people wearing activity trackers. Read from its phase alone, a fly's daily clock tells about three moments apart whether it has run for one day or seven; with a day counter, the same clock tells seven. The prediction held in every fly population. Three other tests could not be decided, and this page says exactly why: the brain-slice recording is dominated by camera artefacts, five people are too few, and one test bar was out of reach for records this short."
status: In progress
order: 0.659
theme: time
date: 2026-12-10T02:33:00-05:00
updated: 2026-12-10T03:00:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Living-Clocks-Paper-v1.0.pdf" }
  - { label: "LaTeX source", href: "/downloads/science/n-prime/Living-Clocks-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/LIVING_CLOCKS_PREREG.md" }
  - { label: "Code and write-up: nprime living-clocks", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/LIVING_CLOCKS.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/LC1_living_clocks.json" }
  - { label: "Summary per group (JSON)", href: "/n-prime/living-clocks/summary.json" }
  - { label: "The prediction tested: Ten ways to break the quantity of time", href: "/n-prime/time-predictions/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
parts:
  - { name: "Pre-registration committed before any phase was measured", done: true }
  - { name: "Fruit flies: 3 populations in darkness + 1 in shortening days then darkness", done: true }
  - { name: "People: 5 wrist actigraphy records, 12-21 days", done: true }
  - { name: "SCN brain slice before, during and after TTX", done: true, note: "Run, but the recording is dominated by camera artefacts: coupling tests not decidable" }
  - { name: "Estimator checked on synthetic clocks", done: true }
  - { name: "Cyanobacteria (KaiABC) single cells, the clock with known ATP use", done: false, state: limit, note: "Open: the public data could not be downloaded from the analysis environment" }
---
**Study LC1.** Nihal Vellaramkallingal Sulaiman, 10 December 2026. Paper draft v1.0 (6 pages). Pre-registered at 2:33 AM ET, before any phase was measured.

**The question.** The flagship paper [How much time is there?](/n-prime/quantity-of-time/) measures time by counting: N_T is the number of moments a clock's reading can tell apart. A daily clock is a circle, not a counter. Read from where it is in its cycle (its *phase*) and nothing else, Monday noon and Tuesday noon look the same. So the [prediction note](/n-prime/time-predictions/) said: **a daily clock read from its phase alone forgets days**. Its count should stay at what one day can resolve, however long it runs, while the same clock with a day counter keeps gaining moments. Is that what real living clocks do?

**The short answer.**

1. **Yes, for fruit flies.** In three populations of flies living in constant darkness (86 flies with a clear rhythm), the phase of their daily activity tells **2.1 to 3.0** moments apart after one day and still 2.3 to 2.8 after six or seven. Read with a day counter, the same phases tell **6.1 to 7.7** moments after a week. This is measured straight from the data, with no model.
2. **Flies are good clocks, and cheap ones.** A fly keeps its phase for a median **15 to 30 days** in darkness. The thermodynamic uncertainty relation says a clock that precise must spend at least **420 to 1,180 k_B of entropy per day**, the free energy of a few dozen ATP molecules. Any cell spends vastly more. So these clocks are nowhere near their thermodynamic limit: something other than energy limits their precision.
3. **Three tests could not be decided, and here is why.** The brain-slice recording is dominated by the camera (below). Five people are too few for the population test. And the test of light-locked against free-running clocks used a bar that no clock could reach in records this short. All three are reported as failed, with the cause.

![Read from phase alone, a fly population's daily clock does not tell more moments the longer it runs; with a day counter it does](/n-prime/living-clocks/lc1_forget.png)

*(a) Measured, no model: three fly populations in darkness. Blue: read with a day counter. Orange: phase only. (b) Each fly (blue) and person (green) from its own fitted noise: counter over phase-only follows the number of days (dashed).*

## Start here: words used on this page

- **Quantity of time, N_T:** how many moments of a history a reading can tell apart. One means it tells nothing; seven means seven distinguishable moments.
- **Phase:** where a daily clock is in its cycle, like the hands of a clock with no date.
- **Day counter:** the same clock plus a tally of completed cycles, like a clock with a calendar.
- **Coherence time:** how many cycles a clock keeps its phase before noise has scrambled it.
- **SCN:** the suprachiasmatic nucleus, the small brain region that is the master daily clock of mammals. **TTX** (tetrodotoxin) silences the electrical signals its cells use to keep each other in step.
- **Pre-registration:** the tests and their pass marks were written down and published on GitHub before the data were analysed.

## The data

| clock | from | individuals with a rhythm | length |
|---|---|---|---|
| SCN brain cells, one mouse slice | per2py demo recording (Abel et al., lab of Shan et al. 2020) | 101 / 95 / 111 cells (before / during / after TTX) | ~3.5 cycles each |
| fruit flies in darkness | VANESSA-DAM (Ghosh and Sheeba 2022) | 86 of 90 alive | 8 days |
| fruit flies, shortening days then darkness | VANESSA-DAM | 16 of 28, then 8 of 8 | 13 days, then 5.5 |
| people, normal life | pyActigraphy test set (Hammad et al. 2021) | 5 of 5 | 12 to 21 days |
| kinesin motor (for comparison) | earlier analysis of Wolff et al. 2023 | 13 conditions | runs of 3 to 21 steps |

## The four tests

| test | result | why |
|---|---|---|
| **H1** phase alone forgets days, a counter does not | **partly passed** | passes for all three fly populations, measured; fails for the five people (too few to measure a population) |
| **H2** coupling makes single SCN cells keep time better | **failed, not decidable** | the slice signal is mostly camera artefact |
| **H3** the SCN tissue is a better clock than its cells | **failed, not decidable** | same cause |
| **H4** light-locked clocks keep bounded error, free-running ones drift | **failed, bar unreachable** | in 1 to 3.5 cycles even pure drift would not have reached the pass mark |

## How precise, and at what cost

| clock | period | keeps phase for (cycles) | minimum entropy per cycle (k_B) |
|---|---|---|---|
| flies, control, darkness | 24.3 h | 30 | 1,180 |
| flies, line "Long 1", darkness | 25.8 h | 21 | 830 |
| flies, line "Long 2", darkness | 25.2 h | 15 | 580 |
| flies, 8 h light : 16 h dark | 24.0 h | 14 | 560 |
| flies, darkness after short days | 23.7 h | 11 | 420 |
| people, normal life | 23.5 h | 5 | 210 |

For people, activity is a noisy window on the body clock (work days, weekends), so the number measures the window, not the clock inside. Per person, 12 to 21 days of record give 9 to 38 moments with a day counter against 1.0 to 2.7 from phase alone. The kinesin motor, by comparison, tells 1.2 to 2.2 moments per run against a thermodynamic ceiling of 2.1 to 5.8.

## Where it got stuck, and why

**1. The brain-slice recording measures the camera more than the clock.** The daily swing of each cell is only 0.07 % (before), 0.10 % (TTX) and 0.46 % (after) of its background brightness. After the wash, every cell drops at the same frame by 14 standard deviations and comes back 100 frames later; during TTX, every cell rises together at the end. Of each cell's signal, 35 %, 79 % and 99 % is shared by all cells. So the "perfect synchrony" measured after the wash (0.99) is the camera step, not the cells. The coupling tests are reported as failed but cannot be decided from these files. They need background-corrected traces, which are not public.

![Mean brightness of all tracked SCN cells in each segment: a slow drift, a shared step and a shared ramp dominate](/n-prime/living-clocks/lc1_scn_fault.png)

**2. The frame time of the slice is unknown.** The code that ships with the data says 15 minutes per frame, which would make the daily cycle 47 hours long. Every slice number is therefore measured in cycles of the clock itself, which does not change any result.

**3. One test bar was unreachable.** Test H4 asked how fast a clock's error grows with time. Over the few cycles available, and after the clock's own rate is calibrated out, even a pure random drift grows with an exponent near 0.1, not near 1 (panel b below). The pass mark of 0.7 needed records tens of cycles long. In the four flies that had a rhythm in both light-dark and darkness, the drift grew faster in darkness in three, the expected direction, but four is too few.

![Left: the coherence estimator checked on synthetic clocks. Right: measured growth exponents against what pure drift would give](/n-prime/living-clocks/lc1_checks.png)

**4. The estimator is good to about a factor of 2.** On synthetic clocks run through exactly the same pipeline, the coherence time comes back within a factor of 2 for 8- and 20-cycle records, and too short for noisy 3-cycle records. Before a correction made before any real data were analysed, calibrating each clock's own rate had made drift look 6 times smaller than it is.

**5. Data that could not be reached.** Single-cell recordings of the cyanobacterial KaiABC clock (whose ATP use is known, so its thermodynamic efficiency could be measured), F1-ATPase rotation traces and the kinesin raw files are on Mendeley, Dryad and Zenodo, which the analysis environment cannot reach. Single-cell circadian data from two recent fibroblast studies are not public. The KaiABC test stays open.

**6. Activity is not the clock.** Fly and human phases come from movement, an output of the clock. Its noise counts against the clock here; the clock inside is likely more precise.

## Reproduce

`nprime living-clocks --out DIR` downloads the public files from GitHub at fixed versions and rebuilds every number and figure in about 3 minutes. The pre-registration, its dated amendment, the code, the tests and the write-up are in the [nprime repository](https://github.com/nihalunfc/nprime/blob/main/docs/research/LIVING_CLOCKS.md).
