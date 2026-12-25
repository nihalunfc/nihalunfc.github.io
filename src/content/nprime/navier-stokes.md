---
title: "Does viscosity stop a blow-up? A numerical probe of the Navier–Stokes question"
summary: "The Navier–Stokes Millennium problem asks whether a smooth flow of water can develop an infinite spin in finite time. Most candidate blow-ups are found for frictionless fluids, and the question is whether friction (viscosity) stops them. We test the standard rule of thumb on three model problems that can be computed exactly enough: it works for the Hou–Luo wall collapse (viscosity always wins, slowly), it fails for part of the Constantin–Lax–Majda family (blow-up survives viscosity even though the rule says it should not), and the switch between the two follows a clean power law. No claim about the Millennium problem itself. Paper draft v1.1."
status: In progress
order: 7.74
theme: clay
date: 2026-12-07T16:50:00-05:00
updated: 2026-12-10T04:49:00-05:00
links:
  - { label: "Paper draft v1.2 (PDF)", href: "/downloads/science/n-prime/Navier-Stokes-Viscosity-Paper-v1.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Navier-Stokes-Viscosity-Paper-v1.2-source.tar.gz" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/NAVIER_STOKES.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/navier-stokes/results.json" }
  - { label: "Clay Institute: the Navier–Stokes problem", href: "https://www.claymath.org/millennium/navier-stokes-equation/" }
versions:
  - version: "1.2"
    time: 2026-12-07T18:34:00-05:00
    pdf: /downloads/science/n-prime/Navier-Stokes-Viscosity-Paper-v1.2.pdf
    changes:
      - "Margin definition written as ν(T−t)^−m; ν range 2.5 decades; J. Chen (2020) and Ambrose–Lushnikov–Siegel–Silantyev (2022) added, so viscous blow-up in the CLM family is stated relative to the data size; switch located where γ is close to 1. 10 pages. Part of the verification pass of 7 December 2026 (see /n-prime/verification-physics/)."
      - "PDF SHA-256 49ca99a2fa5a4c007c2abf9180e93908f2851d5c7e66b1fb7b8850c7801e85bd"
      - "Source bundle SHA-256 ee18887eba80273abb1c28750ae80b039c35d7dc46cf506ee770399d04616c69"
  - version: "1.1"
    time: 2026-12-07T17:05:00-05:00
    pdf: /downloads/science/n-prime/Navier-Stokes-Viscosity-Paper-v1.1.pdf
    changes:
      - "Final numbers from the completed runs: Taylor–Green Re 800 with saved spectra (analyticity width now fitted from spectra; minimum shrinks like Re^−0.73 over Re 100–800), Hou–Luo arrest exponent 0.187 over ν = 10⁻² to 3×10⁻⁵ with grid-doubling checks at 10⁻³ and 10⁻⁴."
      - "PDF SHA-256 dc48a203e5bc7b4cc67c7753a8c8a8634307b9011e5c5c0e9894b21679b1d0f0"
      - "Source bundle SHA-256 ec66fbc7d62d6c39957ad77c4ca51da8e89e5ad20257f9c1f087ab14c23b3e1c"
  - version: "1.0"
    time: 2026-12-07T16:50:00-05:00
    pdf: /downloads/science/n-prime/Navier-Stokes-Viscosity-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0: When does viscosity stop a model blow-up? A scale-exponent test on the Constantin–Lax–Majda family, the Hou–Luo wall model and the Taylor–Green vortex. 10 pages."
      - "PDF SHA-256 8dda0c437d9366c976afbe1ff755c856521fc1f3d54277cd61ce2e2a66226a27"
      - "Source bundle SHA-256 b1d59e2aa6e659504b7a75d5e20e8a77472c1c56a883bdeaf789575534db55d8"
parts:
  - { name: "Literature check 2022–2026 (Chen–Hou, unstable singularities, Constantin–Ignatova–Vicol, forced blow-up)", done: true }
  - { name: "Solvers for three model problems, with tests against exact solutions", done: true }
  - { name: "Hou–Luo wall model with and without viscosity", done: true }
  - { name: "Constantin–Lax–Majda family: who survives viscosity", done: true }
  - { name: "Where the switch happens, checked under grid refinement", done: true }
  - { name: "3D Taylor–Green vortex at Reynolds numbers 100–1600", done: true }
  - { name: "Entropy view of the singularity question", done: true }
  - { name: "Wall-resolving 2D Boussinesq / 3D axisymmetric solver", done: false, state: limit, note: "The Hou–Luo blow-up needs adaptive meshes reaching widths near 10⁻¹⁰ of the domain (Luo and Hou 2014 reached an effective resolution of about (3 × 10¹²)²); a uniform grid on this machine resolves widths only down to about 10⁻⁴, far short of the scales where the question is decided." }
  - { name: "Explain the |a|^−2 law near the switch", done: true, note: "Finding 3b: near the switch the peak depends on one combination, a²ν (peak ≈ 0.006/(a²ν) on 16 runs); the mechanism is stated as hypothesis H-NS2." }
---
**Side study of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Part of a push on famous unsolved problems tested with data.

**Honesty first.** This page does **not** claim to solve, or even to make progress on proving, the Navier–Stokes Millennium problem. It reports careful computer experiments on *model* equations, and says plainly which results are established mathematics, which are our measurements, and which are hypotheses.

## The question in one paragraph

The Navier–Stokes equations describe how water and air move. The Clay Mathematics Institute offers a million dollars for deciding whether a smooth flow in three dimensions can, in a finite time, develop a point where the spin (*vorticity*) becomes infinite: a **blow-up**. Since 2014 mathematicians have found strong candidates for blow-up in the *frictionless* version (the Euler equations): Luo and Hou found one at the wall of a rotating cylinder, Chen and Hou proved it with computer help, and in 2025–2026 teams using neural networks found whole families of them. The open question is whether **friction (viscosity)** stops them. There is a rule of thumb for that, and this study tests it where both versions can actually be computed.

## The rule of thumb

Near a blow-up the peak spin grows like (time left)^−c<sub>ω</sub> while the peak gets narrower like (time left)^c<sub>ℓ</sub>. Friction acts on narrow features (it scales like 1/width²), so compare the two:

- if the **margin m = 2c<sub>ℓ</sub> − c<sub>ω</sub>** is positive, the peak narrows so fast that friction catches up and **stops** the blow-up;
- if m is negative, friction falls behind and the blow-up **survives**.

Equivalently, with γ = c<sub>ℓ</sub>/c<sub>ω</sub>, the dividing line is γ = 1/2. In February and September 2026 Constantin, Ignatova and Vicol turned this line into theorems (under stated assumptions) for self-similar Euler and axisymmetric Navier–Stokes blow-up. *(Established for the cases they cover; a heuristic in general.)*

## What we did

Three model problems, each simple enough to compute with high accuracy (Fourier methods, up to 65,536 grid points in 1D and 128³ in 3D), each run **with and without** viscosity:

1. **The Hou–Luo wall model**: the famous wall blow-up, restricted to the wall itself (Choi, Hou, Kiselev, Luo, Šverák, Yao 2017).
2. **The Constantin–Lax–Majda (CLM) family**: one equation with a dial *a* that sets how strongly the flow carries the spin around. *a* = 0 is the CLM model, *a* = 1 the De Gregorio model.
3. **The Taylor–Green vortex**: the standard real 3D Navier–Stokes test, at Reynolds numbers 100 to 1600.

The code reproduces exact answers where they are known (the CLM blow-up time T = 2, a steady state of the De Gregorio model, the energy balance of Taylor–Green) before anything else is trusted.

## What we found

![Left: the Hou–Luo wall model without friction. Peak spin (blue) and steepest temperature slope (orange) rise and the peak width (green) falls steeply as the blow-up time approaches. Right: with friction, the highest spin reached rises only slowly as friction is reduced from 0.01 to 0.00003, following a straight line on log axes with slope 0.187, between two dashed predictions.](/n-prime/navier-stokes/ns03_houluo.jpg)

**1. The Hou–Luo wall collapse: friction always wins, and very slowly.** *(Measured.)* Without friction the peak narrows about four times faster than it grows (γ ≈ 4 in our window; Chen and Hou's exact profile has 2.92), so the margin is large and the rule says friction wins. It does, in every run. The highest spin reached grows like **ν^−0.187**, between the rule's predictions 0.144 and 0.207, and the smallest width shrinks like ν^0.62 (predicted 0.57–0.60). **Ten times less friction buys only 1.5 times more spin**: reaching a peak of 1,000 would take a viscosity around 10⁻¹⁶. This is a number for "how far" a wall collapse of this type is from a Navier–Stokes blow-up.

![Left: peak spin against time left for the CLM family with dial a from −1 to 0.6. Middle: the width of the peak, which falls fast for negative a and stays wide for a ≥ 0.5. Right: the exponent γ against a, falling in a straight line from 2.45 at a = −1 through 1 at a = 0 to 0.2 at a = 0.6, with the line γ = 1/2 marked.](/n-prime/navier-stokes/ns01_gclm_scaling.jpg)

![Left: with friction, the highest spin reached for a between −1 and −0.05, each a rising straight line on log axes. Right: a map of dial a against 1/viscosity. Green squares (friction stops the growth) fill all a below 0, red squares (blows up anyway) fill a from 0 to 0.7, grey squares mark a = 0.8 and 1 where nothing blows up even without friction.](/n-prime/navier-stokes/ns02_gclm_viscous.jpg)

**2. In the CLM family the rule of thumb fails.** *(Measured, and checked under a sixteen-fold grid refinement.)* For *a* < 0 friction stops the growth, as predicted. But for *a* = 0, 0.02, 0.1 and 0.25 the peak narrows fast enough that the rule says friction should win (γ between 0.7 and 1, margin positive), and **the blow-up survives friction anyway**. The time of blow-up agrees to four or five digits on grids of 4,096, 16,384 and 65,536 points, so it is not a computer artefact. For *a* = 0 this is a known exact result (Schochet 1986, Sakajo 2003); for 0 < *a* ≤ 0.25 we know of no exact solution. Two proofs bracket the range: blow-up with full friction is proved for *a* near 1/2 (J. Chen 2020), and small enough starting data relative to the friction never blow up on this periodic domain, for any *a* (Ambrose, Lushnikov, Siegel and Silantyev 2022). So survival here depends on the size of the starting swirl relative to the friction; our runs use friction up to 10^−2. **Lesson:** comparing the *sizes* of friction and stretching is not enough. How the terms line up matters, and a coherent singular structure can carry the friction along with it.

![Left: highest spin reached with friction, plotted against the distance of the dial a from 0 on log axes, for two viscosities; both sets of points lie on straight lines with slopes about −2. Right: the measured exponent q against a, rising from 0.36 to 1.02, with the rule's prediction below it by about 30 percent.](/n-prime/navier-stokes/ns06_gclm_onset.jpg)

**3. The switch follows a clean power law.** *(Measured; the law is our empirical observation, hypothesis H-NS1.)* The switch from "stopped" to "blows up anyway" lies between *a* = −0.05 and *a* = 0. Approaching it from below, the highest spin reached grows like **|a|^−2** (exponents 2.13 and 1.92 at two viscosities, fit quality R² ≥ 0.9998). So the transition is sharp but continuous, and it sits where γ is close to **1** (1.12 at *a* = −0.05, 1.04 at *a* = 0, each ±0.1), not near the 1/2 of the rule of thumb. Where friction does stop the growth, the peak follows ν^−q with q tracking the rule's 1/(2γ − 1) but about 30% higher.

**3b. One combination controls the switch.** *(Measured 10 December 2026; the mechanism is hypothesis H-NS2.)* We ran 16 more cases, a = −0.4, −0.2, −0.1, −0.05 against viscosity 10⁻², 3 × 10⁻³, 10⁻³ and 3 × 10⁻⁴. Fitted over all of them, the highest spin grows as |a|^−1.98 ν^−0.86. Closer to the switch both exponents move to whole numbers: the ν exponent is 0.63, 0.82, 0.96 and 1.03 as a goes from −0.4 to −0.05, and the |a| exponent is 1.61, 1.91, 2.11 and 2.30 as ν falls from 10⁻² to 3 × 10⁻⁴. Near the switch the peak is

> **highest spin ≈ 0.006 / (a² ν)**

(the product of the peak, a² and ν lies between 0.005 and 0.007 for the eight runs with |a| ≤ 0.1). So the |a|^−2 law and the ν^−1 law are one law: the growth is stopped by friction, but friction acts only in proportion to a². Our reading (H-NS2): at a = 0 the singular profile is an exact solution that carries the friction along (Schochet's viscous solution), so friction has no grip; moving the dial to a < 0 spoils that structure by an amount whose effect on the friction balance is of second order, a², giving an effective friction a²ν and a peak 1/(a²ν). Why the a > 0 side keeps the blow-up while the a < 0 side loses it is not explained by this argument. *(Data: `docs/results/NS_onset_grid.json`.)*

![Left: enstrophy of the Taylor–Green vortex against time for Reynolds numbers 100 to 1600, each rising to a peak and falling. Middle: the analyticity width δ against time on a log scale, staying above a floor. Right: spectral entropy against time, rising with Reynolds number.](/n-prime/navier-stokes/ns04_taylor_green.jpg)

**4. Real 3D Navier–Stokes (Taylor–Green): no sign of a blow-up.** *(Measured; consistent with Brachet et al. 1983.)* The enstrophy rises, peaks between times 5 and 9 and falls; the "distance to a singularity" (analyticity width δ) stays open at every Reynolds number we can resolve, and its smallest value shrinks like **Re^−0.73**, matching Kolmogorov's −3/4 for the smallest eddies. Our grid is too coarse for Re = 1600, which we show for shape only.

![Peak spectral entropy against the log of 1/viscosity for the Taylor–Green vortex and the Hou–Luo wall model, both rising in straight lines, Taylor–Green with slope 0.61 and Hou–Luo with slope 0.18.](/n-prime/navier-stokes/ns05_entropy.jpg)

**5. The entropy view: a useful negative result.** *(Measured.)* A blow-up means infinitely many active scales, so a natural "information" detector is the Shannon entropy of the spin spread over scales. It works for spread-out turbulence (it grows like 0.61 ln Re, against Kolmogorov's 3/4; our highest-Re runs are under-resolved, which lowers it), but it **under-reports a collapse at one point**: in the Hou–Luo model it grows like 0.18 ln(1/ν) while the true number of scales grows like 0.62 ln(1/ν), because the collapsing spot holds a vanishing share of the total. Local measures (peak spin, peak width, δ) should be used instead.

## What this does and does not mean

- **Nothing here proves or disproves anything about 3D Navier–Stokes.** These are model equations.
- It **does** sharpen one point that matters for current research: arguments that a blow-up "cannot survive viscosity because it narrows too fast" are scaling arguments, and result 2 shows them failing in a family of models where stretching dominates. The 2026 theorems use more than scaling, which is why they carry assumptions.
- What did **not** work: a resolved computation at a solid wall in 2D or 3D needs a different kind of solver (the periodic trick breaks the wall); we report it as the next step.

## Context: the field in 2026

Chen and Hou proved the Hou–Luo blow-up for the frictionless equations with computer help (2022–2025). Wang, Lai, Gómez-Serrano, Buckmaster and collaborators found unstable self-similar blow-ups with neural networks (2023, 2025). Córdoba and Martínez-Zoroa, then Alpöge and Buckmaster, proved blow-up when a smooth outside force is allowed (2024–2026). Hou reported potentially singular behaviour for Navier–Stokes with a tuned viscosity (2022). Constantin, Ignatova and Vicol showed that, under stated assumptions, self-similar blow-ups of these types cannot carry over to Navier–Stokes (2026). The Millennium problem remains open. Full references are in the paper.

## Reproduce

`nprime navier --out navier/` reruns every simulation (about 40 minutes on 4 cores) and writes the figures and `results.json`; `--quick` runs a one-minute check. Code: [github.com/nihalunfc/nprime](https://github.com/nihalunfc/nprime/blob/main/docs/research/NAVIER_STOKES.md).
