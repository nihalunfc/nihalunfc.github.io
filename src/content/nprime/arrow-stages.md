---
title: "Does the arrow of time emerge in stages? From molecules to heartbeats"
summary: "The emergence theory applied to the arrow of time itself, level by level: molecules, motors, chemical networks, cells, organisms. One entropy budget is shared by all levels and is never exceeded (a theorem, checked exactly in a model motor and against kinesin, 86,654 E. coli cell cycles and 54 human 24-hour heart recordings). Going up a level never creates arrow, but each level carries it in a new collective variable, with its own onset. E. coli lineages carry up to 2.35 times the arrow of their shuffled cycles; the heart's arrow does not build up at all."
status: In progress
order: 0.657
theme: emergence
date: 2026-12-08T16:13:00-05:00
updated: 2026-12-08T16:13:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Arrow-Stages-Paper-v1.0.pdf" }
  - { label: "LaTeX source", href: "/downloads/science/n-prime/Arrow-Stages-Paper-v1.0-source.tar.gz" }
  - { label: "Code: nprime arrow-stages", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/arrow_stages.py" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/G5_arrow_stages.json" }
  - { label: "Summary per level (JSON)", href: "/n-prime/arrow-stages/summary.json" }
  - { label: "The theory being applied: When is something emergent?", href: "/n-prime/emergence-theory/" }
  - { label: "The 3.285-nat arrow: How much time is there?", href: "/n-prime/quantity-of-time/" }
parts:
  - { name: "Ledger theorem: one budget, each level keeps less (proven, exact model check)", done: true }
  - { name: "Where the arrow lives: single readouts, coupled modules, coupled cells", done: true }
  - { name: "Cycle bound checked on 20,000 random rings", done: true }
  - { name: "Data: kinesin, E. coli lineages, human heartbeats", done: true }
  - { name: "Heart-cell clusters and denervated hearts (predicted, not yet tested)", done: false, state: limit, note: "Open: no public recording of isolated heart-cell clusters was found" }
  - { name: "Circadian clocks: single cells against tissue", done: false, state: limit, note: "Tried in the living-clocks study (/n-prime/living-clocks/): the only public single-cell SCN recording found is dominated by camera artefacts, so it could not be decided" }
---
**Study G5.** Nihal Vellaramkallingal Sulaiman, 8 December 2026. Paper draft v1.0 (9 pages).

**The question.** Living things keep time at many levels at once. Molecules react, motors step, chemical networks oscillate, cells divide and hearts beat. Does the arrow of time appear level by level, the way order does in the [hierarchy theorem](/n-prime/emergence-theory/)? Where does each level's arrow switch on? And do the levels share one information budget?

**The short answer.**

1. **One budget, proven.** The arrow seen at any level is a share of the arrow of the level below it, and the shares add up exactly (the *ledger*). Going up a level never creates arrow. It only loses some. Every level in the data sits far below its energy budget: by about 10 times for a motor, 10⁹ for a cell, 10²¹ for a heartbeat.
2. **But each level carries the arrow in something new.** In a chemical oscillator, no single chemical shows any arrow; it exists only in how two or more move together. In coupled cells, synchrony does not create arrow, it copies the whole tissue's arrow into every cell.
3. **Each level has its own onset.** A kinesin motor needs about 1 to 9 steps before its direction is 90 % certain. An *E. coli* cell needs 1 to 9 % of one cell cycle. A heartbeat is decided well within one beat.
4. **Three regimes.** Motors simply add up their steps. *E. coli* lineages do better than their own cycles shuffled, up to 2.35 times over 8 generations: an arrow that the whole has and the parts do not. The heart does far worse than its shuffled beats, because its rate is set from above by the body's control.

## Start here: words used on this page

- **Arrow (nats):** how well a recording can be told apart from the same recording played backwards. It is the relative entropy between the two. For a system seen in full it equals the entropy produced.
- **90 % arrow:** a guess about the direction of a recording is right 90 % of the time once the arrow reaches **3.285 nats**, whatever the system ([flagship paper](/n-prime/quantity-of-time/)). One nat is the emergence threshold of the [emergence paper](/n-prime/emergence-theory/).
- **Rhythm arrow per cycle:** for anything that repeats (steps, divisions, beats), a = 2 / r nats per cycle, where r is how irregular the cycle is over the long run. It is the part of the arrow that the timing alone shows, and a lower bound on the entropy produced.
- **Shuffle test:** take every cycle of a data set, shuffle the order and compare. More arrow than the shuffled version means the cycles work together.

## 1. One budget: the ledger

When you look at a system more coarsely (only the motor's position, not its chemistry), the arrow you see can only fall. The theorem gives the exact split: the arrow at the bottom = the arrow at the top + what each level hides. To see it with no estimation error, the study uses a model motor with six states and computes every possible observed path exactly.

![Left: arrow against frames observed for one model motor seen three ways; the full state view crosses 3.285 nats after about 5 frames, the position view after about 7, a yes/no readout never. Middle: arrow per unit time falls from 3.73 (every reaction seen) to 2.32, 1.59, 1.13 and about zero. Right: rhythm arrow of random rings never exceeds the bound 2n tanh(A/2n); uniform rings sit on it](/n-prime/arrow-stages/g5_ledger.png)

The arrow falls from 3.73 nats per unit time (every reaction seen) to 2.32 (states), 1.13 (position) and almost zero for a yes/no readout. The 90 % onset moves from 5.1 to 6.8 frames. Right panel: a cycle with n states and driving A can never show more than 2n·tanh(A/2n) nats of rhythm per cycle (a known theorem of Pietzonka, Barato and Seifert, checked here on 20,000 random cycles). Energy alone cannot buy a steady rhythm.

## 2. Where the arrow lives

![Left: three coupled linear chemical oscillators; the whole and the sum of the modules carry hundreds of nats, any single chemical carries zero. Right: 64 noisy coupled cells; the arrow of one cell's own rhythm rises from 2 to 128 nats per cycle once the coupling passes the synchronisation threshold](/n-prime/arrow-stages/g5_parts.png)

- **Chemical networks.** Any single chemical's concentration is exactly time-symmetric in a linear network (a known theorem). The whole arrow lives in two or more chemicals moving together: a noisy rotation carries 4πω/γ nats per cycle. This is the first level where the arrow is *collective*.
- **Cells into tissue.** For coupled noisy oscillators, the average rhythm always carries the whole tissue's budget, at any coupling. What coupling changes is whether each single cell carries it too. Above the synchronisation threshold, one cell's arrow rises from 2 to 128 nats per cycle, the whole tissue's value. Clay and DeHaan saw the matching signature in 1979: clusters of heart cells beat more regularly the more cells they contain.

## 3. Data at three levels

![Left: arrow accumulated over many cycles; kinesin grows in a straight line, E. coli lineages grow faster than their shuffled cycles, the heart stays flat far below its shuffled beats. Right: arrow per cycle against energy per cycle for motors, cells and hearts; all lie far below the line where arrow equals budget](/n-prime/arrow-stages/g5_data.png)

| Level | System | Arrow per cycle | Energy per cycle | 90 % onset | Builds up as |
|---|---|---|---|---|---|
| molecule | one ATP, reaction seen | up to 20 nats | about 20 k_BT | under one event | — |
| motor | kinesin-1, 12 conditions | 0.38–2.7 nats per step | about 20 k_BT | 1.2–8.6 steps | sum of steps |
| network | chemical oscillator (model) | 4πω/γ | — | under one cycle | only jointly |
| cell | *E. coli*, 8 growth conditions | 38–292 nats per division | about 5×10¹¹ k_BT | 1–9 % of a cycle | better than shuffled |
| organism | human heart, 54 people | 41–113 nats per beat (2,164 beat to beat) | about 2×10²² k_BT | well within one beat | saturates |

- **Kinesin** (MINFLUX data of Wolff et al. 2023): close to a simple step counter. Its arrow grows in a straight line with the steps.
- ***E. coli*** (86,654 division cycles in 3,321 lineages, Jun lab data, Taheri-Araghi et al. 2015 and Si et al. 2019): a long-lived cell's generation times are anticorrelated (a long cycle tends to be followed by a short one), the footprint of size control. Over 8 generations this gives up to 2.35 times the arrow of the same cycles shuffled, significant in 7 of 8 data sets. In the strongest set, 1,791 nats against 786: about 1,000 nats of collective arrow, far past the one-nat line of emergence.
- **Heart** (PhysioNet Normal Sinus Rhythm RR Interval Database, 54 people, about 24 hours each): one beat carries 63 nats over the day (2,164 beat to beat), but over 3,000 beats the arrow reaches only 134 nats, against 216,000 for the same beats shuffled. The heart's rate follows the body's needs, so its rhythm is spent on control, not on keeping time.

## 4. Verdicts

| Hypothesis | Verdict |
|---|---|
| H1: all levels share one budget | **Supported and proven**, with a wide margin at every level |
| H2: the arrow is created level by level | **No** in the strict sense (a theorem). **Yes** in a weaker sense: each level carries it in a new collective variable |
| H3: a whole carries at most the arrow of its parts | True for independent parts. **Broken by *E. coli* lineages** (feedback), far from reached by the heart (control) |
| H4: each level has its own onset | **Supported.** Onsets are ordered along one system's levels, but not across different systems: a heart decides faster than a kinesin |

**What this means.** The arrow of time does not emerge in stages, but timekeeping does. There is one arrow and one budget, fixed at the bottom by chemistry. What happens level by level is that the arrow moves into new collective variables, and each level keeps a smaller share of the budget: about a tenth at a motor step, 10⁻²¹ at a heartbeat.

**Next tests.** (1) Heart-cell clusters or engineered pacemaker tissue: the arrow per beat should grow in proportion to the number of coupled cells, and a denervated heart should build up arrow instead of saturating. (2) *E. coli* with weakened size control: the collective arrow should shrink toward the shuffled value. (3) Circadian clocks: in cyanobacteria, whose single-cell clocks are already very stable and barely coupled, the tissue should add little.

## Credits and prior work

The arrow as forward/backward relative entropy: Kawai, Parrondo and Van den Broeck (2007). Loss under coarse-graining: Gomez-Marin, Parrondo and Van den Broeck (2008), Esposito (2012). Irreversibility estimators: Roldán and Parrondo (2010), Martínez et al. (2019), Skinner and Dunkel (2021); decision time of the arrow: Roldán et al. (2015). Broken detailed balance in living systems: Battle et al. (2016); decomposing the local arrow of time into parts and interactions: Lynn et al. (2021, 2022). Thermodynamic uncertainty relation: Barato and Seifert (2015), Gingrich et al. (2016); the cycle bound: Pietzonka, Barato and Seifert (2016). Cost of biochemical oscillations: Cao et al. (2015), Marsland, Cui and Horowitz (2019). Time-reversibility of Gaussian processes: Weiss (1975). Full references in the paper.

## Data and code

`nprime arrow-stages --out DIR` (about 2 minutes on one core) and `nprime arrow-stages-paper` in [nprime](https://github.com/nihalunfc/nprime). Data: Jun Lab mother machine data (github.com/junlabucsd/mother-machine-data, BSD-3-Clause); PhysioNet nsr2db (Goldberger et al. 2000, ODC-By 1.0); kinesin MINFLUX step tables of Wolff et al., Science 379:1004 (2023), Zenodo 7565676 (CC BY 4.0), via [study Q1](/n-prime/quantity-of-time/). Energy budgets are literature values (Milo and Phillips; Lynch and Marinov 2017). Computations were assisted by Claude (Anthropic).
