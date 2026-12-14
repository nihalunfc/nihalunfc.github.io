---
title: "How many instants does an evaporating black hole record?"
summary: "Study BH1: the time count applied to black-hole evaporation in exact Page-curve models, with eight predictions fixed before any run. Hawking radiation is a record whose marks are blank half the time, so it tells apart only a quarter of its steps. Unitary radiation counts more, the extra instants appear after the Page time, and only an observer who reads the quanta together can see them. The radiation also learns when something fell in, and only after the Page time. Six predictions work, one partly, one fails."
status: Live
order: 0.662
theme: time
date: 2026-12-14T16:20:00-05:00
updated: 2026-12-14T16:20:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Blackhole-Instants-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Blackhole-Instants-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BLACKHOLE_PREREG.md" }
  - { label: "Results and verdict table (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BLACKHOLE.md" }
  - { label: "Code: nprime blackhole (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/blackhole.py" }
  - { label: "Every number (JSON)", href: "/n-prime/blackhole-instants/results.json" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Is there a relativity of entropy? (horizon area per instant)", href: "/n-prime/relativity-of-entropy/" }
  - { label: "Density is not order (singularities)", href: "/n-prime/singularity/" }
versions:
  - version: "1.0"
    time: 2026-12-14T16:20:00-05:00
    pdf: /downloads/science/n-prime/Blackhole-Instants-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): time count of Hawking and unitary radiation, Page-time split, local against global observers, infall timing, Hayden–Preskill check, SYK scrambler, physical scale. 6 pages."
      - "PDF SHA-256 d374639537c7b200ae1b6abec6e04e15b15ab368e5bbd5fb84e28b8369e24890"
      - "Source bundle SHA-256 0034e4179484ef21d0529b65e61ea1ccd18629273e49ff06cb915a01ae4918be"
parts:
  - { name: "Pre-registration (eight predictions fixed before any run)", done: true }
  - { name: "Hawking radiation as a record (closed formula)", done: true }
  - { name: "Unitary (Page) evaporation: radiation, interior and whole-system counts", done: true }
  - { name: "When did it fall in? Infall timing in the radiation", done: true }
  - { name: "Hayden–Preskill diary (code check)", done: true }
  - { name: "A physical scrambler (SYK)", done: true }
  - { name: "Physical scale for real black holes (model)", done: true }
  - { name: "Larger holes (random circuits, tensor networks) and moving-mirror models", done: false, state: running, note: "Next step: fix the long-run share of instants that unitary radiation records, and count the instants of a continuum moving-mirror model" }
---
**Study BH1.** Nihal Vellaramkallingal Sulaiman, 14 December 2026. Paper draft v1.0 (6 pages). The predictions were [committed](https://github.com/nihalunfc/nprime/blob/main/docs/research/BLACKHOLE_PREREG.md) before any model was run.

**The question.** A black hole forms, radiates and disappears. Its radiation is a clock of sorts: what is there outside changes step by step. How many moments of that history can the radiation tell apart? Does it matter whether information comes out (as quantum mechanics requires) or is lost (as Hawking's original calculation says)? And does the radiation record *when* something fell in, not only *what*?

**The short answer.**

1. **Hawking radiation loses three quarters of its ticks.** If every emitted quantum is maximally mixed, an empty slot of the record and a filled one are told apart only half the time. The count has a closed formula and tends to **one quarter** of the steps (proven).
2. **Information coming out buys instants.** In the unitary model the same radiation counts more: 5.86 against 3.85 instants for a 12-qubit hole, in all 45 runs.
3. **The extra instants come after the Page time.** Before the Page time the two kinds of radiation count the same (to 0.045 nats on average). After it, unitary radiation adds 0.68 nats.
4. **Only a global observer sees them.** Someone who measures the quanta one at a time sees exactly the Hawking count. The extra instants live in the correlations between quanta, where the information lives.
5. **The radiation learns *when* only after the Page time.** A bit thrown in at one of four moments: the radiation knows nothing about when until the Page time, one nat one emission later, and all four moments apart once the hole is gone. Hawking radiation never knows.

**Verdict of the rules fixed in advance:** 6 predictions work, 1 partly works, 1 fails.

## Start here: words used on this page

- **Time count N_T:** the number of moments of a history that a state can tell apart (from the flagship paper [How much time is there?](/n-prime/quantity-of-time/)). Its logarithm, in nats, is the information between a random moment and the state.
- **Page time:** the moment when half of the hole has been radiated. In a unitary evaporation, the entropy of the radiation rises until then and falls back to zero after (the **Page curve**).
- **Scrambling:** the interior mixing every qubit with every other, as a black hole is believed to do as fast as anything can.
- **Hayden–Preskill:** the result that a diary thrown into an old black hole comes out within a few emitted quanta.
- **SYK:** a solvable model of interacting particles that scrambles like a black hole.

## 1. How many instants each observer can tell apart

![Left: the Page curve for a 12-qubit hole, rising with the Hawking line until the Page time and falling to zero after it. Right: time count against hole size for five observers; the whole system tells almost every step apart, unitary radiation and the interior count about 45 % of the steps, and Hawking radiation and a slot-by-slot observer about 30 %](/n-prime/blackhole-instants/bh_counts.png)

The hole is a set of n qubits. At every step the interior is scrambled by a random unitary and one qubit leaves. The outside observer keeps the quanta in order. In Hawking's version each quantum is maximally mixed and never purified; in the unitary version the radiation ends pure, following Page's curve.

| Observer, 12-qubit hole | Instants told apart (of 13) |
|---|---|
| Hawking radiation | 3.85 |
| Unitary radiation, read quantum by quantum | 3.84 |
| Unitary radiation, read as a whole | 5.86 |
| Interior of the hole | 5.95 |
| Hole and radiation together | 12.6 |

Hawking's share tends to 1/4 for large holes (0.2514 at 400 qubits, from the exact formula). The unitary share is 0.45 at 12 qubits; if every step after the Page time were perfectly distinguishable it would tend to 1/2, so the long-run value lies between 1/4 and 1/2 and is still open.

## 2. When did it fall in?

![Left: the information the radiation holds about when a bit fell in, against the number of qubits emitted; near zero until the Page time, one nat one emission later, ln 4 at the end; zero for Hawking radiation. Right: Hayden–Preskill diaries thrown in at steps 2, 4, 6 and 8; early diaries come out after the Page time, late ones within one or two emissions](/n-prime/blackhole-instants/bh_timing.png)

A single bit flip is thrown into a 10-qubit hole at one of four moments. The radiation holds less than 0.1 nats about the moment until the Page time, crosses **one nat exactly one emission after it** in every run, and ends at 1.385 nats, against the 1.386 needed to tell all four moments apart. Hawking radiation does not depend on the interior at all, so it holds none. *When* escapes on the same schedule as *what*: the timing version of Page's turnover. The standard Hayden–Preskill result, reproduced on the right, checks the code.

## 3. A physical scrambler

![Left: timing information in the full radiation against the scramble time per step for SYK holes of 8 and 10 qubits; it rises from zero and crosses one nat near 2.5 in units of 1/J. Right: SYK Page curves for scramble times from 0.05 to 10 approaching the random-unitary curve](/n-prime/blackhole-instants/bh_syk.png)

With an SYK interior in place of a random unitary, everything above returns once each step lasts longer than about **2.5** (in units of the coupling 1/J): the Page curve matches to 0.06 nats and the timing information reaches 97 % of its maximum. Below that the radiation holds less than one nat of timing, a threshold of the same one-nat kind as the [emergence test](/n-prime/emergence-theory/).

A finding that was not predicted: a hole that barely scrambles counts **more** instants in its radiation (6.0 against 4.3 at 8 qubits), because it emits clean, distinct quanta. A burning lump of coal is a better clock than a black hole, and a black hole a better one than Hawking's calculation allows. Scrambling hides the instants until the Page time and then returns about half of them.

## 4. Real black holes (model)

| Hole | Entropy (nats) | Quanta emitted | Instants, counting quanta | Instants, ordered Hawking record |
|---|---|---|---|---|
| Solar mass | 1.0 × 10⁷⁷ | 3.9 × 10⁷⁶ | 7.9 × 10³⁷ | 9.7 × 10⁷⁵ |
| 10¹² kg (primordial) | 2.7 × 10⁴⁰ | 9.8 × 10³⁹ | 4.0 × 10¹⁹ | 2.5 × 10³⁹ |

A clock that only counts Hawking quanta spends about 5 × 10³⁹ Planck areas of horizon per instant for a solar-mass hole, far above the floor of 116 Planck areas per first instant found in [Is there a relativity of entropy?](/n-prime/relativity-of-entropy/). An evaporating black hole is a very wasteful clock. Together with [Density is not order](/n-prime/singularity/), where a horizon makes matter maximally disordered: what is lost when the radiation is read coarsely is the order *between* quanta, and that is exactly where the extra instants and the infall times are kept. *Model and speculative: greybody factors, spin and the number of particle species change these numbers by factors of order one.*

## 5. What failed, in one place

- **Before the Page time the counts agree, but not as tightly as predicted.** The average difference is 0.045 nats, inside the 0.05 bound, but single runs reach 0.099 (prediction H3, partly works).
- **The whole system does not tell every step apart.** On average it tells 97 % of steps apart, but some runs fall to 79 %, below the 95 % floor fixed in advance (H5, fails). The last steps scramble only one or two qubits, and such states overlap.
- **One Hayden–Preskill check was empty.** For a diary thrown in at step 8 of 10, the window fixed in advance lay beyond the end of the hole (H7 passed on the other cases).

## Prior work

Page's curve (1993), Hayden and Preskill (2007), Yoshida and Kitaev's decoder, the island and replica-wormhole calculations (Penington; Almheiri, Engelhardt, Marolf, Maxfield; Almheiri, Hartman, Maldacena, Shaghoulian, Tajdini), Harlow and Hayden on the cost of decoding, Adami and Ver Steeg on the Holevo capacity of black holes, Ng and van Dam on black holes as clocks. No earlier count of the instants in the radiation, or of how much it records about when something fell in, was found; novelty is claimed only for these two counts.
