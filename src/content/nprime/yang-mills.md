---
title: "Yang–Mills mass gap on a lattice"
summary: "Clay Millennium problem study Y1: the Yang–Mills mass gap and confinement measured from scratch in SU(2) lattice gauge theory, checked against published results, with a map of where every analytic approximation fails, a test of the N Prime onset-size rule at the deconfinement transition, and an entropy view of the gap (a negative result). No claim about the existence proof. Paper draft v1.0 (PDF and LaTeX)."
status: Live
order: 7.7
theme: clay
date: 2026-12-07T17:06:00-05:00
updated: 2026-12-10T05:08:00-05:00
links:
  - { label: "Paper v1.1 (PDF)", href: "/downloads/science/n-prime/Yang-Mills-Mass-Gap-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Yang-Mills-Mass-Gap-Paper-v1.1-source.tar.gz" }
  - { label: "Cite this paper (Publications)", href: "/publications/" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/YANG_MILLS.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/yang-mills/results.json" }
  - { label: "Clay problems overview (incl. 2+1D baseline)", href: "/n-prime/clay/" }
  - { label: "Emergence onset study", href: "/n-prime/emergence/" }
parts:
  - { name: "SU(2) lattice Monte Carlo written and tested", done: true }
  - { name: "Confinement: static potential and string tension", done: true }
  - { name: "Mass gap: scalar and tensor glueballs, continuum ratio", done: true }
  - { name: "Fault map of strong coupling and perturbation theory", done: true }
  - { name: "Deconfinement onset (twin test) and Tc", done: true }
  - { name: "Entropy view of the gap", done: true }
  - { name: "Paper v1.0 (arXiv-ready LaTeX)", done: true }
  - { name: "SU(3) and larger lattices", done: true, note: "Section 5: SU(3) on 6⁴, 8⁴ and 8³×4: plaquette, string tension, deconfinement, T_c/√σ = 0.628(9). The SU(3) glueball mass needs far more statistics and is not measured here." }
versions:
  - version: "1.1"
    time: 2026-12-07T18:34:00-05:00
    pdf: /downloads/science/n-prime/Yang-Mills-Mass-Gap-Paper-v1.1.pdf
    changes:
      - "Agreement with Teper (1998) stated as within 1.6 standard deviations; T_c/√σ also given with the string tension interpolated to the peak coupling (0.657(11)); finite-volume note for β = 2.5. 7 pages. Part of the verification pass of 7 December 2026 (see /n-prime/verification-physics/)."
      - "PDF SHA-256 dff0dda6daab8d26837f042e32bf08ffc43ff71cc8e601f8c88dc1cba5266872"
      - "Source bundle SHA-256 a7471c194cecc50349cdc72b4308d4c65220899b512ce2b0569124645edeb64a"
  - version: "1.0"
    time: 2026-12-07T17:06:00-05:00
    pdf: /downloads/science/n-prime/Yang-Mills-Mass-Gap-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: The Yang–Mills mass gap on small lattices: a reproducible SU(2) measurement, a fault map of analytic approximations, and the volume at which deconfinement switches on. Suggested arXiv hep-lat, cross-list math-ph."
      - "PDF SHA-256 77a344f634eb1caf46bda3de799d623220bf5136fa5729b9adbb3153bf6facea"
      - "Source bundle SHA-256 89162910adcf174946f3c9d364fe06229d5af91c34961278e55eed2393e5d07e"
---
**Clay Millennium problem study Y1.** Nihal Vellaramkallingal Sulaiman, 7 December 2026.

This page goes one level deeper than the Yang–Mills section of the [Clay problems overview](/n-prime/clay/), which measured the gap in 2+1 dimensions: here the theory is the real 3+1-dimensional one, at three grid spacings, with a continuum extrapolation.

**Be clear first: this is not a proof.** The Clay problem asks for a *mathematical construction* of four-dimensional quantum Yang–Mills theory and a proof that it has a mass gap. Nothing here is a step towards that proof. What this study does is measure, from scratch and in the open, the two physical facts the problem is about, check every number against published work, and draw exactly where the approximations that a proof might hope to use break down.

## Start here: words used on this page

- **Yang–Mills theory:** the theory of the gluon field, the "glue" that holds quarks together. Here we use the simplest non-abelian version, SU(2).
- **Mass gap:** the energy of the lightest particle the theory can make. If it is above zero, the force has a finite range even though the gluon itself has no mass.
- **Glueball:** a particle made only of glue. The lightest one, called 0⁺⁺ (spin 0), *is* the mass gap. The next one, 2⁺⁺, has spin 2.
- **Lattice:** space-time cut into a grid of points, so a computer can simulate the theory. The grid spacing is *a*; the real theory is the limit *a* → 0 (the continuum).
- **β:** the knob that sets the grid spacing. Larger β means a finer grid.
- **String tension σ:** the energy per unit length of the "string" of glue between two quarks. Quarks are confined because this string never breaks. √σ is the natural unit of energy.
- **Polyakov loop:** a measure of whether a single quark can exist on its own. Zero = confined, non-zero = free (deconfined, as in a very hot plasma).

## The short answer

1. **The gap is there and has the right size.** The lightest glueball mass and the string tension each match the published lattice values within 1.6 standard deviations at every grid spacing (the largest gap is the glueball mass at β = 2.4). On the finest grid their ratio is m₀₊₊/√σ = 4.078(88), against 3.84(14) published at the same spacing and 3.78(7) in the continuum. Our zero-spacing extrapolation overshoots (4.35(12); the same fit through the published numbers gives 3.91(14)). We traced the excess to the string tension on the finest grid, which never settles cleanly because our smoothing was fixed in grid units; this is documented as the first thing to fix. The spin-2 glueball: 5.88(14) (published 5.59(18) at the same spacing, 5.45(11) continuum). *[Reproduced, with one documented systematic]*
2. **Confinement is there.** The energy between two static quarks rises in a straight line, and at all three grid spacings it falls on one curve, close to the free-string shape r − π/(12r) with no fitting. *[Reproduced]*
3. **Every analytic shortcut fails in exactly the window that matters.** Strong-coupling expansion overestimates the grid spacing by about 3× at β = 2.4. Two-loop perturbation theory predicts a(2.5)/a(2.4) = 0.777; we measure 0.699(14) (published: 0.707). Yet the gap in physical units is already steady there. A proof has to cross this window. *[Known, measured here]*
4. **Deconfinement switches on at a predictable size.** Using the N Prime "twin test" from our [emergence study](/n-prime/emergence/), the onset volume grows as N* ∝ ε^−x with x = 1.777(76) (2× test) and 1.878(59) (4× test). Our earlier rule says x = 2β + γ, which by hyperscaling is 3ν = 1.890 for this transition. The rule holds for colour deconfinement too. *[New test of a known law]*
5. **Entropy adds nothing here.** The information shared between two time slices decays at exactly twice the mass gap: ln I(1)/I(2) = 2.43 and 2.05 against 2m = 2.39 and 1.97. It is the same number as the correlation, only noisier. *[Negative result]*

![Static quark potential at three grid spacings](/n-prime/yang-mills/y01_potential.png)

**What you see:** the energy V(r) of two static quarks a distance r apart, both in units of the string tension, at three grid spacings. **What to notice:** all three fall on one rising line. Pulling the quarks apart costs ever more energy: confinement. The dashed curve is the shape of a vibrating string, drawn with no fitting at all.

## 1. The measurement

- **Lattices:** 10³×12, 12³×16 and 16³×16 (β = 2.3, 2.4, 2.5). 6000, 5000 and 13000 measurements.
- **Method:** Wilson action; Kennedy–Pendleton heatbath plus four overrelaxation sweeps per update; links stored as unit quaternions. Smoothed (APE-smeared) operators and a 5×5 variational (GEVP) basis for the glueballs. Jackknife errors.
- **Checks built into the code:** at small β the plaquette matches the exact strong-coupling result I₂(β)/I₁(β); every observable is unchanged under a random gauge transformation (to 10⁻¹²).

| β | lattice | plaquette | a√σ (ours) | a√σ (Teper 1998) | a·m₀₊₊ (ours) | a·m₀₊₊ (Teper) |
|---|---|---|---|---|---|---|
| 2.3 | 10³×12 | 0.602316(63) | 0.3713(60) | 0.3687(22) | 1.195(54) | 1.216(23) |
| 2.4 | 12³×16 | 0.630042(32) | 0.2638(29) | 0.2660(21) | 0.985(21) | 0.936(23) |
| 2.5 | 16³×16 | 0.6519797(76) | 0.1845(31) | 0.1881(28) | 0.7524(100) | 0.723(23) |

![Effective masses of the scalar and tensor glueballs](/n-prime/yang-mills/y02_effective_mass.png)

**What you see:** the "effective mass" of the lightest glueballs, read from how fast their signal fades with time. **How to read:** where the points level off, that level is the mass. The grey band is the published continuum value. **Where it breaks:** the first point (t = ½) sits high, because heavier states have not yet died away.

![Continuum extrapolation](/n-prime/yang-mills/y03_continuum.png)

**What you see:** glueball masses in units of √σ against the square of the grid spacing. Filled = this work, open = Teper 1998, star = the accepted continuum value. **What to notice:** our points and the published ones drift together as the grid gets finer (a lattice artefact). The dotted line is our straight-line extrapolation; it lands above the star, and the same fit through the published points also lands slightly above it. **Where it breaks:** three coarse grids are not enough for a clean extrapolation, and our finest-grid string tension carries a systematic error.

## 2. Fault map: where the analytic routes fail

![Fault map of analytic approximations](/n-prime/yang-mills/y04_fault_map.png)

- **Strong coupling** (red line): exact and gapped when β is small, but at β = 2.4 it gives a√σ = 0.84, three times the real value. It cannot reach the continuum.
- **Perturbation theory** (purple, dashed): it should work as β → ∞, but at the couplings where the gap is already steady its prediction for the grid spacing is still 22% off. The ratio √σ/Λ drifts from 63 to 52 instead of staying constant.
- **Single, unsmoothed operators:** the bare plaquette loses its signal by t = 2 and only gives an upper bound on the gap (a·m ≥ 2.12 at β = 2.3 against the true 1.195(54)).
- **Small boxes:** below L√σ ≈ 3 a flux tube can wrap around the box and fake a lighter particle.

## 3. When does deconfinement switch on? (twin test)

![Deconfinement onset](/n-prime/yang-mills/y05_deconfinement.png)

At high temperature (here: time extent of 2 lattice spacings) SU(2) glue stops confining at β_c = 1.880. In a finite box the switch is blurred. The twin test asks: what is the smallest box in which the Polyakov loop just above β_c is 2× (or 4×) its value just below? Our emergence study found this onset size grows as ε^−(2β+γ). For this transition (3D Ising class) that exponent is 3ν = 1.890. Measured: 1.777(76) and 1.878(59). Same rule, a completely different system. At time extent 4 the susceptibility peaks at β = 2.293 (published 2.29895), giving T_c/√σ = 0.673(11) with the string tension at β = 2.3, or 0.657(11) when the string tension is interpolated to the peak coupling (published 0.694(18)); a string tension measured at the peak is the next step.

## 4. Entropy view of the gap (negative result)

![Mutual information between time slices](/n-prime/yang-mills/y06_entropy.png)

We asked whether information measures see something the usual correlation functions miss. They do not: the mutual information between time slices falls as e^(−2mt), exactly twice the gap, in both a Gaussian and a model-free estimate. We record this so nobody needs to repeat it.

## 5. The real theory of the strong force: SU(3) (10 December 2026)

Everything above uses SU(2), the simplest gauge group with a mass gap. The strong force uses SU(3). We wrote an SU(3) code (Cabibbo–Marinari heat bath with overrelaxation, the standard method) and checked it against published numbers. *(Measured.)*

| Quantity | This work | Published |
|---|---|---|
| Plaquette at β = 6.0 (6⁴ lattice) | 0.5945(9) | 0.5937 (large lattices) |
| Deconfinement, time extent 4: peak of the Polyakov-loop susceptibility | β between 5.70 and 5.72 on 8³ × 4 | β_c = 5.6925 (infinite box; small boxes peak higher) |
| String tension σa² at β = 5.70 (8⁴, 200 configurations, smeared loops) | 0.158(5) | about 0.16–0.17 |
| Coulomb term c in V(R) = V₀ − c/R + σR | 0.29 | π/12 = 0.26 (Lüscher string) |
| T_c/√σ at time extent 4 | **0.628(9)** | about 0.63, continuum 0.646 (Lucini, Teper and Wenger 2004) |

So the SU(3) theory confines (a linear potential, with the string's universal 1/R term) and deconfines at the temperature where it is known to. Its T_c/√σ, 0.628, is below SU(2)'s 0.66–0.69, as the published trend with the number of colours says it should be. A first try with unsmeared loops and 120 configurations gave σa² = 0.25; it was dominated by excited states and is replaced by the smeared measurement in the table. The SU(3) glueball, the actual mass gap, needs tens of thousands of configurations on larger lattices and is not measured here. *(Data: `docs/results/YM_su3.json`, code `nprime/su3.py`.)*

## What this says about the Clay problem

Nothing about the proof. What it adds: (a) a small, open, tested code path from the equations to the gap that anyone can rerun in about two CPU-hours (`nprime yangmills`); (b) a measured picture of the window in which every known analytic expansion fails while the physical gap is already constant, which is the window a proof must cross; (c) evidence that the N Prime onset rule is a general law of emergent order, now including colour deconfinement.

**Prior work and credits.** Lattice method: Wilson (1974), Creutz (1980), Kennedy–Pendleton (1985). Reference values: Teper (1998), Lucini–Teper–Wenger (2004), Fingberg–Heller–Karsch (1993). Universality: Svetitsky–Yaffe (1982). A recent rigorous study of SU(2) spectral bounds with conditional continuum criteria: Mihajlovic (arXiv:2611.11534, 2026).

**The paper.** [PDF](/downloads/science/n-prime/Yang-Mills-Mass-Gap-Paper-v1.0.pdf) · [LaTeX source](/downloads/science/n-prime/Yang-Mills-Mass-Gap-Paper-v1.0-source.tar.gz) · [cite](/publications/). Status: draft.
