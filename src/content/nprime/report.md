---
title: "Progress report"
summary: "Where N Prime stands now: what is done, what is in progress, results so far and what comes next. Readable here and downloadable as a PDF, with every earlier report kept and timestamped."
status: Live
order: 2
date: 2026-12-06T01:36:00-05:00
updated: 2026-12-06T02:54:00-05:00
links:
  - { label: "All report versions", href: "/n-prime/report/#versions" }
  - { label: "Research log", href: "/n-prime/research-log/" }
versions:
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
**N Prime progress report 2.** Nihal Sulaiman, Principal Investigator. Status as of 6 December 2026, 2:54 AM Eastern time. Report 1 (1:36 AM) is kept below under all versions.

## Summary

In the 78 minutes since report 1, N Prime went from a proposal to a working study. Every prime below one trillion (37,607,912,018 of them) was generated and checked against published counts. Eleven prime formulas were scored on where they fail. Hypotheses H1 to H6 were tested, and five hold. A second pass over all primes to 10<sup>12</sup> confirmed the twin-prime, record-gap and Goldbach predictions to a few parts per hundred thousand. Alongside, the study published a survey of prime research, a roadmap of 40 next approaches, a live 3D lab, tests for hidden manifolds and a live prime generator. Code is open at [github.com/nihalunfc/nprime](https://github.com/nihalunfc/nprime); every result can be rebuilt with one command.

## Status by phase

| Phase | Status | Notes |
|---|---|---|
| 0 Proposal | Done | [Proposal v1.0](/n-prime/proposal/), 1:18 AM. Working defaults still await the Principal Investigator's confirmation. |
| 1 Foundations | Done | Parallel segmented sieve; π(10<sup>12</sup>) = 37,607,912,018 in 5 minutes on 4 cores, matching OEIS A006880 for every power of ten. |
| 2 Fault atlas | In progress | Eleven formula families scored ([results](/n-prime/results/)); phase 2a statistics to 10<sup>12</sup> done; the full visual fault atlas is next. |
| 3 Tools v1 | Live | [`nprime`](/n-prime/tools/) CLI and Python API (images, GIFs, MP4, wallpapers, watermark), the [prime generator](/n-prime/generator/) and the [3D lab](/n-prime/3d/). |
| 4 Paper and site | Site live | [Survey](/n-prime/survey/) and [roadmap](/n-prime/roadmap/) published; the paper follows the fault atlas. |
| 5 New equations | Not started | The bar is now set: a new formula has to beat Granville's model and Hardy–Littlewood, not just match them. |

## Done since report 1

- **1:51 AM** First tests of H2 to H6; eleven formulas scored on coverage, purity, cost and first failure.
- **1:57 AM** Released the open tool `nprime` on GitHub (MIT code, CC BY 4.0 figures).
- **2:18 AM** Verified π(10<sup>12</sup>) = 37,607,912,018.
- **2:27 AM** [Phase 1 results](/n-prime/results/) and **2:30 AM** the [phase 1 visual atlas](/n-prime/gallery/).
- **2:35 AM** [Prime generator](/n-prime/generator/): eight methods, each with its maths and a live, faithful visual of the algorithm; CSV, TXT and compact binary downloads.
- **2:35 AM** [Survey of prime research](/n-prime/survey/): ten parts, 70 references.
- **2:37 AM** [Roadmap](/n-prime/roadmap/): 40 approaches with pros, cons, limits and compute cost.
- **2:41 AM** Manifold tests M1 to M6 and **2:45 AM** the [3D lab](/n-prime/3d/), nine live zoomable 3D views.
- **2:52 AM** [Phase 2a](/n-prime/results/): twin primes, record gaps, Chebyshev races and Goldbach over every prime to 10<sup>12</sup>.

## Key results

| Question | Result |
|---|---|
| Does every prime formula fail? (H1) | Yes. Polynomials emit composites (Euler's first at *n* = 40); Mills is pure but needs the primes to build its constant; Willans is exact but exponential; Rowland finds 36 distinct primes in 10<sup>7</sup> steps. |
| Counting at 10<sup>12</sup> | *x*/ln *x* off by −3.8%; li(*x*) by +38,263; Riemann's *R*(*x*) by −1,476. Riemann's explicit formula with 1,000 zeta zeros brings the error to 0.02. |
| Ulam diagonals (H2) | Bateman–Horn predicts 1,005 diagonals with *r* = 0.99989. |
| Polar-plot rays (H3) | Fully explained by residues; calibrated permutation *p* = 0.088. |
| Prime gaps (H4) | Granville's random model fits (KS 0.0046); Cramér's does not (0.092). |
| Zeta zeros (H5) | 12,000 spacings follow the GUE of random-matrix physics. |
| Machine learning (H6) | Models on binary digits score AUC 0.50 on held-out primes; residues score 0.72. ML learns divisibility, nothing deeper. |
| Twin primes to 10<sup>12</sup> | 1,870,585,220 pairs; Hardy–Littlewood off by −0.0014%. |
| Record gaps to 10<sup>12</sup> | All 50 found; Cramér's ratio peaks at 0.795. |
| Hidden manifolds | None: prime gaps behave like shuffled gaps. The only folds are arithmetic (residue torus, mod-6 gap rule). |

## Corrections

- An early reading of H3 suggested extra order ("hyperuniformity"). The calibrated permutation test ruled it out; the [results page](/n-prime/results/) carries the correction.
- An early version of the polynomial list used 4*n*² + 170*n* + 1,847, which fails at *n* = 1 (2,021 = 43 × 47). It was replaced by *n*² − 79*n* + 1,601.

## Open decisions

- Confirm the scope and working defaults in section 11 of the proposal.
- Full-size videos and 4K wallpapers need a GitHub Release on the code repository, which the Principal Investigator has to create. Until then, run `nprime` locally to make them at any size.

## Next steps

1. The full visual fault atlas: every formula family drawn on every layout.
2. Full-scale H4 and H5: the Lemke Oliver–Soundararajan second-order term and 10<sup>5</sup> zeta zeros.
3. Pick the top roadmap items (A1 to G3) and start phase 5 against the bar set by Granville and Hardy–Littlewood.
