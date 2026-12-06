---
title: "Progress report"
summary: "Where N Prime stands now: what is done, what is in progress, results so far and what comes next. Readable here and downloadable as a PDF, with every earlier report kept and timestamped."
status: Live
order: 2
date: 2026-12-06T01:36:00-05:00
updated: 2026-12-06T18:05:00-05:00
links:
  - { label: "All report versions", href: "/n-prime/report/#versions" }
  - { label: "Research log", href: "/n-prime/research-log/" }
versions:
  - version: "3"
    time: 2026-12-06T18:05:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Progress-Report-3.pdf
    changes:
      - "End of day one: statistics past 10¹² (every prime to 10¹³, exact counts to 10¹⁶, exact windows to 10¹⁸), phase 5 opened with candidate equations N1–N4, phase 6 on constants and primes, the explained gallery, Seeing primes, the applications catalogue, interactive scenes, proposal v1.1 and v1.2."
      - "PDF SHA-256 e08356108ae05ad33c9ef248c94b2dbeb5548c292afe1a04ded698d2efa9093d"
  - version: "2"
    time: 2026-12-06T02:54:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Progress-Report-2.pdf
    changes:
      - "End of night one: phase 1 done, primes verified to 10¹², hypotheses H1 to H6 tested, phase 2a statistics to 10¹², survey, roadmap, 3D lab, manifold tests and the live prime generator."
      - "PDF SHA-256 32b11101037bf070c26812697e62993e3bba8248d2574f465086293be02e1085"
  - version: "1"
    time: 2026-12-06T01:36:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Progress-Report-1.pdf
    changes:
      - "First report, at the end of day one: proposal v1.0 issued, site section live, tool build started."
      - "PDF SHA-256 54b1d5d2ea1f348c49120d8a7da9249f348d58bfb0c901d4d29b4251d2a5ee9f"
---
**N Prime progress report 3.** Nihal Sulaiman, Principal Investigator. Status as of 6 December 2026, 6:05 PM Eastern time. Reports 1 (1:36 AM) and 2 (2:54 AM) are kept below under all versions.

## Summary

Since report 2 the study has grown in three directions. First, the statistics now reach past 10<sup>12</sup>: every prime below 10<sup>13</sup> was generated, π(*x*) was computed exactly to 10<sup>16</sup> by a second, independent method, and exact windows were sieved at every power of ten up to 10<sup>18</sup>. Every count matches the published value. Second, phase 5 has opened: four candidate equations of N Prime's own, each aimed at a fault in a classic formula and drawn where it fails. Third, a new phase 6 asks whether the universal constants of mathematics and physics are connected through the primes. Alongside, every gallery picture now explains itself, 16 new visuals and 5 animations were added, 8 of them became interactive, and a catalogue lists 209 verified real-world uses of primes.

## Status by phase

| Phase | Status | Notes |
|---|---|---|
| 0 Proposal | Done, living | [Proposal](/n-prime/proposal/) v1.0 (1:18 AM), v1.1 (2:24 PM, phase 6), v1.2 (3:56 PM, phase 5 candidates). Working defaults still await the Principal Investigator's confirmation. |
| 1 Foundations | Done | Parallel segmented sieve to 10<sup>13</sup>; π(*x*) by Lucy's recursion to 10<sup>16</sup>; exact windows to 10<sup>18</sup>. |
| 2 Fault atlas | In progress | Eleven formula families scored. Phase 2a (to 10<sup>12</sup>) and phase 2b (past 10<sup>12</sup>) statistics done ([results](/n-prime/results/)). The full visual fault atlas is next. |
| 3 Tools v1 | Live | [`nprime`](/n-prime/tools/) CLI and Python API, the [prime generator](/n-prime/generator/), the [3D lab](/n-prime/3d/) with interactive Seeing-primes scenes, and the [constants map](/n-prime/constants-map/). Full-size videos and 4K renders wait on a GitHub Release. |
| 4 Paper and site | Site live | [Survey](/n-prime/survey/), [roadmap](/n-prime/roadmap/), [explained gallery](/n-prime/gallery/), [Seeing primes](/n-prime/seeing/), [applications](/n-prime/applications/). The paper follows the fault atlas. |
| 5 New equations | Started | [Candidates N1–N4](/n-prime/equations/), each tested at scale and drawn where it fails. |
| 6 Constants and primes | Started | [Constants and primes](/n-prime/constants/), [where primes enter physics](/n-prime/zeta-physics/), [interactive map](/n-prime/constants-map/). |

## Done since report 2

- **2:55 AM** [Applications catalogue](/n-prime/applications/): 209 verified uses of primes, by sector and sub-sector, with checks on every number quoted.
- **2:03 PM** [Gallery](/n-prime/gallery/) rebuilt so every picture explains itself: plain titles, labelled axes, colour-blind-safe region colours.
- **2:15 PM** [Seeing primes](/n-prime/seeing/): 16 new visuals and 5 animations (new camera angles, the wheel of 210, Hilbert curve, sunflower, nature, constants), each labelled proven, conjecture, coincidence or layout.
- **2:20 PM** [Phase 6, constants and primes](/n-prime/constants/): 27 constants mapped; a search of up to 10.7 million formulas per constant, against a random baseline, finds only the theorem ζ(2) = π²/6.
- **2:24 PM** Proposal v1.1 and roadmap v1.1 (phase 6, track K).
- **3:32 PM** [Where the primes enter physics](/n-prime/zeta-physics/): 26 places in 13 fields, from Stefan–Boltzmann to the Casimir effect, each checked numerically.
- **3:38 PM** The [interactive constants map](/n-prime/constants-map/) (43 constants, 50 typed links), and 8 [Seeing-primes scenes made interactive](/n-prime/3d/#seeing-primes-interactive): turn, tune and zoom.
- **3:56 PM** [Phase 5 opens](/n-prime/equations/): candidate equations N1–N4, and proposal v1.2.
- **5:55 PM** [Phase 2b](/n-prime/results/#7-phase-2b-past-10-555-pm): statistics past 10<sup>12</sup>, below.

## Key results

| Question | Result |
|---|---|
| Counting past 10<sup>12</sup> | π(10<sup>13</sup>) = 346,065,536,839 by sieve and by Lucy's recursion; π(10<sup>16</sup>) = 279,238,341,033,925. All equal OEIS A006880. |
| Twin primes to 10<sup>13</sup> | 15,834,664,872 pairs (OEIS A007508 ✓). Hardy–Littlewood is off by 0.0004%, and holds to within 0.06% in exact windows up to 10<sup>18</sup> (0.11% in the 10<sup>10</sup> window). |
| Record gaps to 10<sup>13</sup> | All 55 found, identical to the published list. Cramér's ratio *g* / ln²*p* stays below 0.8. |
| Chebyshev's bias to 10<sup>13</sup> | All 8 zones where 1 mod 4 leads; 194,367 terms of A007350 (including the starting 3) and 418,933 primes at −1 (A051025), exact. |
| Last-digit bias to 10<sup>18</sup> | Same last digit in 18.27% of consecutive pairs at 10<sup>9</sup>, 21.14% at 10<sup>18</sup> (25% if independent). Lemke Oliver–Soundararajan's first-order term overshoots; one fitted second-order term fits all ten heights. |
| New equations (phase 5) | n² + n + 247,757 gives 24% more primes than Euler's polynomial below *n* = 10<sup>7</sup> (a known polynomial, rediscovered). Riemann's explicit formula with 1,000 zeros is off by 34 at 10<sup>12</sup>, against 1,476 for *R*(*x*). The *n*-th prime locator is exact 41% of the time, against 0.3% for Cipolla. The gap-coded constant is proven for every prime but still circular. |
| Constants (phase 6) | No measured physical constant beats chance in the formula search. The real prime–physics links are Euler products: ζ(3) in the electron's magnetic moment, and ζ(4) in Stefan–Boltzmann. |
| Earlier tests (H1–H6) | Unchanged: every formula fails somewhere; the Ulam diagonals, polar rays and gaps are explained by residues and Granville's model; zeta zeros follow the GUE; ML learns only divisibility. |

## Corrections

- Phase 2a reported that the mod-4 lead "flips 13,306 times" below 10<sup>12</sup>. That count included every return to a tie. Under the standard definition (a tie keeps the old leader, OEIS A007350) the lead changes 5,948 times. The [results page](/n-prime/results/) carries the correction.
- Earlier corrections (H3 "hyperuniformity", the 4*n*² + 170*n* + 1,847 polynomial) stand; see report 2.

## Open decisions

- Confirm the scope and working defaults in section 11 of the proposal.
- Full-size videos and 4K renders need a GitHub Release on the code repository, which only the Principal Investigator can create.

## Next steps

1. The full visual fault atlas: every formula family drawn on every layout.
2. Phase 5: test the candidate equations at the heights reached today (10<sup>13</sup> full, 10<sup>18</sup> in windows), and draft new ones against Granville and Hardy–Littlewood.
3. Phase 6: sums and nested formulas against a larger random baseline; constants under physical conditions.
4. Counting further: the race zones at 6.4 × 10<sup>13</sup> and 7.2 × 10<sup>14</sup> by exact windows, and π(10<sup>17</sup>) by a faster counting method.
