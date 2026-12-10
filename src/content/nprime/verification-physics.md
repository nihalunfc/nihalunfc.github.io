---
title: "Verification of the physics papers"
summary: "Eight physics papers checked twice: proofs re-derived and key computations rerun with independent code, then a referee pass on assumptions, novelty, statistics and citations. No claim is withdrawn. Two papers get substantive corrections (record time, Navier–Stokes), five get sharper wording and added citations, and the Bose–Saha paper stands with its novelty left for a specialist."
status: Live
order: 1.62
theme: verification
date: 2026-12-07T18:36:00-05:00
updated: 2026-12-07T18:36:00-05:00
links:
  - { label: "Full verification record (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-07-physics.md" }
  - { label: "Independent check scripts", href: "https://github.com/nihalunfc/nprime/tree/main/docs/reviews/physics-checks" }
  - { label: "Number-theory papers, group A", href: "/n-prime/verification/" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "Pass 1: proofs re-derived, key computations rerun", done: true }
  - { name: "Pass 2: assumptions, novelty, statistics, citations", done: true }
  - { name: "Corrected versions on the paper pages and Publications", done: true }
  - { name: "Specialist checks of the novelty items listed below", done: false, state: waiting, note: "Needs outside specialists in each field to read the flagged items; requests go out with the paper" }
---
**Verification pass, 7 December 2026.** Each physics paper was checked twice. The first pass re-derived every proof step and reran the main computations with code written separately from the study code: a new gCLM solver, a new divisor enumeration for the Bose–Saha counts, a new spacing-statistics pipeline for the nuclear data, and hand checks of the lattice and cosmology arithmetic. The second pass read each paper as a hostile referee would: hidden assumptions, novelty against the literature, statistics, and missing citations.

| Paper | Verdict | Version now |
|---|---|---|
| [Record time](/n-prime/record-time/) | Corrected | v0.2 |
| [Einstein's constant, Boltzmann's entropy and the cosmic horizon](/n-prime/cosmology/) | Sound (wording) | v1.1 |
| [Zeta zeros against real nuclei](/n-prime/zeta-nuclear/) | Sound (one count narrowed) | v1.1 |
| [Yang–Mills mass gap on a lattice](/n-prime/yang-mills/) | Sound (wording) | v1.1 |
| [Does viscosity stop a blow-up?](/n-prime/navier-stokes/) | Corrected | v1.2 |
| [Turbulence: Kolmogorov's intermittency on real data](/n-prime/turbulence/) | Sound (claims sharpened) | v1.1 |
| [Bose and Saha in the integers](/n-prime/bose-saha/) | Sound; novelty for a specialist | v1.1 |
| [Unusual shapes, physical meaning](/n-prime/shapes/) | Sound (wording) | v1.2 |

**What stands.** The cosmology fits were rerun end to end and agree with the paper to within 2%; w₀wₐ is still preferred at about 2.2σ and holographic dark energy is still excluded. The nuclear-spectra results hold: real nuclei follow GOE, not GUE, and the "doublet trap" was reproduced with separate code. The lattice numbers (two-loop ratio 0.777, strong-coupling check, m₀₊₊/√σ) were recomputed. The Navier–Stokes model blow-up times 2.0458, 2.3623 and 2.5803 and the viscous stopping times were reproduced with a separate solver. The She–Lévêque exponent behind the turbulence bridge (0.1807) was recomputed. The Bose–Saha counts and the mean exponent of 3 that were checked match an independent enumeration digit for digit. The hat-tiling and E8 numbers hold.

**What changed.**
- *Record time v0.2.* Record time can fall when idle ticks (ticks that leave no record) are added, so it is a count of records, not a monotone clock in every history; the paper now states this with an explicit example (6 → 1.53 as idle ticks grow). The minimum erasure heat is set by the von Neumann entropy of the records (0.39–1.39 nats, never above ln 4), not by their Shannon entropy. The leading-order law is accurate to 0.7% at N = 30 and 1.5% at N = 400 over the full range of p.
- *Navier–Stokes v1.2.* The viscous ratio is ν(T − t)^(−m), so the turnover time scales as ν^(1/m); the exponent γ is close to 1 rather than crossing it; and the Hou–Luo statements are tied to the data size, with the dissipative gCLM results of Chen (2020) and Ambrose–Lushnikov–Siegel–Silantyev (2022) cited.
- *Zeta–nuclei v1.1.* GUE is rejected in 30 of 31 nuclear sets; Dy-162 is marginal (p = 0.04–0.06 across Monte Carlo calibrations).
- *Yang–Mills v1.1.* Agreement with Teper is stated as within 1.6 standard deviations, T_c/√σ = 0.657(11) by interpolation, and the torelon-pair caveat (L√σ ≈ 2.95) is given.
- *Cosmology v1.1, turbulence v1.1, shapes v1.2.* Barrow entropy, the horizon-only form of the generalised second law, the bridge-distance ranking and resolution limit (k_max η ≈ 1), and the CoNb₂O₆ E8 comparison as a consistency check, with added citations (Hsu 2004, Morris 2021, Rieger–Danescu 2023).

**For specialists.** Correct as far as checked, but the novelty needs an expert: the Bose-gas reading of Nicolas's condensation and its log log correction (analytic number theory); the record-time reading of the Page–Wootters state (quantum foundations); and the multifractal bridge between gradient flatness and Reynolds number (turbulence).
