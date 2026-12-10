---
title: "Unusual shapes, physical meaning"
summary: "Phase 7E: one tile that never repeats (the 2023 hat), the Penrose tiling, E8 and the Leech lattice, four-dimensional polytopes, knots and exotic spheres. For each shape: does its famous property do real physical work? Our own computations, checked against theorems and, where possible, against measured data. Includes the failures."
status: In progress
order: 7.73
theme: physics
date: 2026-12-07T16:30:00-05:00
updated: 2026-12-10T05:41:00-05:00
links:
  - { label: "Paper draft v1.2 (PDF)", href: "/downloads/science/n-prime/Shapes-Paper-v1.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Shapes-Paper-v1.2-source.tar.gz" }
  - { label: "Code and technical write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/SHAPES.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/shapes/results.json" }
  - { label: "Emergence onset study", href: "/n-prime/emergence/" }
versions:
  - version: "1.2"
    time: 2026-12-07T18:34:00-05:00
    pdf: /downloads/science/n-prime/Shapes-Paper-v1.2.pdf
    changes:
      - "CoNb₂O₆ comparison stated as a consistency check given the E8-based peak labels (Morris et al. 2021 added); earlier assertion of hat hyperuniformity cited (Rieger and Danescu 2023). 8 pages. Part of the verification pass of 7 December 2026 (see /n-prime/verification-physics/)."
      - "PDF SHA-256 795cbad91a97a7a3358d42c1ff04f5ea6c5603d018a3f72b7258225634bbf128"
      - "Source bundle SHA-256 254e0a5d52f7027ef868959003430eed9e3b1c7d957c8d6b141026de14a28f55"
  - version: "1.1"
    time: 2026-12-07T18:10:00-05:00
    pdf: /downloads/science/n-prime/Shapes-Paper-v1.1.pdf
    changes:
      - "More tests of the hat's hyperuniformity: patches up to 2.55 million tiles (1.09 million in the test disc), 20,000 windows per size, bootstrap error bars, Penrose, lattice and random controls of the same size. Hat exponent 0.985 [0.979, 0.990]; surface coefficient 0.46, stable to 4% over a 40-fold size range. New Table 1 and Section 2 paragraph."
      - "PDF SHA-256 8618b79c92ed12772275a086019981b9a37c94aff5da67b5bf3fa23998dcb4d2"
      - "Source bundle SHA-256 b4ef7968147fe5021771ea4e2fde7729ce9164e14f2a1ed82b0182f1720c07e6"
  - version: "1.0"
    time: 2026-12-07T16:30:00-05:00
    pdf: /downloads/science/n-prime/Shapes-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0: What unusual shapes do physically: a computational audit of the hat monotile, the Penrose tiling, E8, the Leech lattice, four-dimensional polytopes, random knots and exotic spheres. 7 pages. Suggested arXiv categories cond-mat.stat-mech, math-ph, math.MG."
      - "PDF SHA-256 47a32f6f4e669cb001c6c9e0f56c8f808d6a379406833177134348a6526f105d"
      - "Source bundle SHA-256 b33f4825f73aa8bc4618af9ea047569aa4bbdb5f116afe35390d11d307c84b40"
parts:
  - { name: "Hat and Penrose tilings: diffraction, hidden order, electrons, entropy", done: true }
  - { name: "E8 and Leech: a real magnet, data compression, self-assembly", done: true }
  - { name: "600-cell, 24-cell, icosahedral clusters", done: true }
  - { name: "Knots in random loops and DNA", done: true }
  - { name: "Exotic spheres and their primes", done: true }
  - { name: "Hat hyperuniformity on million-tile patches with error bars", done: true }
  - { name: "Longer liquid runs (500 atoms, two seeds) and larger magnet chains (24 spins)", done: true }
  - { name: "Spectre tiling", done: false, state: limit, note: "No spectre generator could be checked against the published construction in this project; the spectre is proven to be the same kind of aperiodic tiling as the hat, so the hat result is expected to carry over" }
---
**Phase 7E of N Prime.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First version, 7 December 2026.

**The question.** Some shapes are famous for one mathematical fact. The *hat* (found in 2023) is a single tile that covers a floor but never in a repeating pattern. *E8* and the *Leech lattice* are the tightest ways to pack balls in 8 and 24 dimensions. The *600-cell* is the most symmetric way to place 120 points on a sphere in 4D. There are 28 different *smooth* 7-dimensional spheres. Does the famous fact do anything in the physical world? For each shape we built a model, ran it, checked it against a known theorem, and where we could, compared it with measurements of real materials.

**The short answer.**

1. **Yes, measurably, for E8.** A real magnet (cobalt niobate, CoNb₂O₆) has particles whose masses follow E8. Our own simulation of the magnet gives the golden-ratio mass ratio to within 1%, and the measured masses, as labelled in the experiment, fit E8 six times better than any other candidate pattern. E8 is also the best known way to round 8 numbers at once, which is why it is used today to shrink AI language models.
2. **Yes for the hat and Penrose tilings, as quasicrystals.** Atoms placed on hat tiles would give sharp X-ray spots like a crystal, but at spacings no crystal can have. Their density fluctuations are as small as a crystal's (*hyperuniform*): we did not find this measured for the hat before.
3. **Nature finds some of these shapes by itself, but not always.** Repelling particles on a sphere build E8 in 38 of 40 tries and the 600-cell in every try for the usual forces, but get stuck in other states for some forces. The 24-cell is not always the winner (a known 2007 result we reproduce exactly).
4. **No measurable physical role found** for exotic spheres, for the Leech lattice as physics, or for flat electron bands on the hat when each tile is one molecule. These are reported as results too.
5. **A prime bonus.** The number of exotic spheres in each dimension is built from a power of 2, a *Mersenne number* (2ⁿ − 1) and the *irregular primes* (691, 3617, 43867, …). 28 and 8128 are perfect numbers.

## Start here: words used on this page

- **Aperiodic tiling:** a pattern of tiles that covers the plane with no gaps and never repeats by shifting.
- **Quasicrystal:** a solid that is perfectly ordered but not periodic. It gives sharp X-ray spots, with symmetries a crystal cannot have (Shechtman, Nobel Prize 2011).
- **Bragg peak / spot:** a sharp bright point in an X-ray picture. It grows with sample size only if the atoms are truly ordered.
- **Hyperuniform:** a pattern whose number of points in a window fluctuates only with the window's rim, not its area. Crystals are; random gases are not.
- **Zero mode:** an electron state stuck at exactly zero energy, usually trapped in a small region.
- **Lattice quantizer:** a grid used to round vectors of numbers. Smaller rounding error is better.
- **Ground state:** the arrangement with the lowest energy.
- **Exotic sphere:** a space that is a sphere if you may bend and stretch, but not if you insist on smooth bending.

**Labels.** **Proven** = a theorem (we only check it). **Empirical** = measured by us on the stated sizes. **Negative** = we looked and the effect is weak or absent. **Speculative** = an idea in the literature, not tested.

## The scorecard

| | Shape | Physical role tested | Result | Label |
|---|---|---|---|---|
| T1 | Hat | our generator | 54,289 tiles, all the same shape, no overlaps; 6.8543 hats per mirror hat (theory φ⁴ = 6.8541) | Proven, checked |
| T2–T4 | Hat, Penrose | X-ray diffraction | sharp spots growing like a crystal's; hat spots need 4 directions, not 2 | Empirical (theorem 2025) |
| T5 | Hat, Penrose | hidden order | up to 1.09 million tiles: fluctuations grow with the rim (exponent 0.985 ± 0.08 hat, 0.94 Penrose, 1.08 crystal; random gas 1.99) | Empirical, new for the hat |
| T6 | Penrose | trapped electrons | 9.79–9.83% of states at zero energy; theory 81 − 50τ = 9.83% | Empirical check |
| T6–T7 | Hat, one molecule per tile | electrons | no zero modes; nearly spread-out states | Empirical, Negative for flat bands |
| T8 | Hat | entropy | 114 → 2,080 different neighbourhoods at radius 1 → 6: slow growth, zero entropy | Empirical |
| E1–E4 | E8 | a real magnet | simulated mass ratio 1.600–1.612 at 24 spins, 1.615–1.618 extrapolated to zero field (golden ratio 1.618); CoNb₂O₆ fits E8 (error 0.046 vs ≥ 0.27 for others) | Proven + Empirical |
| E5–E6 | E8 | data compression | rounding error 0.071681 (published 0.0716821); 1.5–2.0 dB gain on a noisy channel | Empirical check |
| E7 | E8 | self-assembly | 38 of 40 random starts build E8; 2 get stuck | Empirical |
| E8 | Leech | 24-D code | 196,560 neighbours built from the Golay code, all checked | Proven, checked |
| K1 | 600-cell | self-assembly in 4D | every start for usual forces; 0 of 12 for one Gaussian force | Empirical |
| K2 | 24-cell | ground state | beaten for 7 of 21 forces, same numbers as Cohn et al. 2007 | Empirical reproduction |
| K3–K4 | Icosahedron | metallic glass | 13-atom icosahedron wins clearly; five-fold bonds rise from 0.13 to 0.23 on cooling, reproducible, but full icosahedra stay under 1% | Empirical |
| K5–K6 | Knots | DNA, polymers | loops stay unknotted with chance e^(−N/246); thickness cuts knotting 45× | Empirical |
| K7–K8 | Exotic spheres | primes | counts = power of 2 × Mersenne × irregular primes | Proven formula, exact |
| — | Exotic spheres | gravity | no measurable prediction found | Speculative |

## T. The hat and Penrose tilings as materials

![Left: a round patch of the hat tiling, tiles coloured blue, green and orange by direction, with scattered red mirror-image tiles. Right: the ratio of ordinary to mirror hats against substitution level, settling on a dashed line at 6.854](/n-prime/shapes/t01_hat_tiling.jpg)

**What you see.** Left: part of the hat tiling our code builds. Red tiles are mirror images. Right: the number of ordinary hats per mirror hat, as the patch grows from 25 to 54,289 tiles.

**Why it matters.** Before using the tiling as a material we must be sure the generator is right. Every tile has the same area, the tiles never overlap, and the ratio settles at φ⁴ = 6.854 (φ is the golden ratio), as the 2023 discovery paper proves.

![Four X-ray pictures in a 2 by 2 grid. Lattice: a few very bright dots on a hexagonal grid. Hat: many sharp dots with six-fold symmetry and faint lines. Penrose: sharp dots in rings of ten. Random gas: uniform speckle with no bright dots](/n-prime/shapes/t02_diffraction.jpg)

**What you see.** What an X-ray beam would show if an atom sat at the centre of every tile (hat), every corner (Penrose), every lattice point, or at random.

**What to notice.** The hat and Penrose give sharp spots like a crystal. The hat has 6-fold symmetry but spot spacings no crystal can have. No real quasicrystal with this symmetry is known yet.

![Log-log plot of the brightness of the brightest spot per atom against number of atoms. Lattice, hat and Penrose lines all rise with slope 1.00; random gas stays nearly flat with slope 0.28](/n-prime/shapes/t03_bragg_scaling.jpg)

**The Bragg test.** A true spot gets brighter per atom as the sample grows (slope 1). Lattice, hat and Penrose all give slope 1.00. The random gas gives 0.28.

![Two scatter plots of spot positions. Hat: green dots spread with six-fold symmetry, 25 percent fit one grid. Penrose: orange dots in rings of ten, 15 percent fit one grid](/n-prime/shapes/t04_peak_positions.jpg)

**A quasicrystal's fingerprint.** In a crystal every spot sits on one 2D grid. We tried every grid built from the strongest spots: at most 25% of the hat's spots and 15% of Penrose's fit, against 100% for a crystal. The hat's spots need four directions, as Baake, Gähler, Mazáč and Sadun proved in 2025.

![Left: count variance against window radius on log scales; random gas rises steeply, lattice, hat and Penrose rise slowly and together. Right: variance divided by radius jumps around 0.3 to 0.7 with no trend for the three ordered patterns](/n-prime/shapes/t05_hyperuniformity.jpg)

**Hidden order.** Drop a circle of radius R anywhere and count the atoms inside. For a random gas the count fluctuates with the circle's area. For a crystal only with its rim. The hat and Penrose behave like the crystal: they are *hyperuniform*. For the hat we found no earlier measurement. Hyperuniform materials are studied because they can block light in every direction.

### More tests: a million tiles (added 6:10 PM ET)

![Left: count variance against window radius on log scales for three hat patch sizes, two hat markings, Penrose, a lattice and a random gas; all ordered sets rise with slope about 1, the random gas with slope 2. Right: variance divided by radius, a flat band near 0.46 for hat centroids and 1.6 for hat tips, around 0.5 for Penrose, oscillating for the lattice](/n-prime/shapes/t09_hyperuniformity_large.jpg)

![Fitted exponents with 95 percent error bars: hat level 5, 6 and 7 centroids at 0.97, 1.00 and 0.985, hat tips 0.95, Penrose 0.94, lattice 1.08, random gas 1.99](/n-prime/shapes/t10_beta_errorbars.jpg)

**What we did.** Grew the hat patch to 2.55 million tiles and only used windows that stay well inside it (1.09 million tiles). Dropped 20,000 random circles at each of 18 sizes and refitted the exponent 200 times on resampled circles for the error bars. Penrose (1.05 million corners), a perfect crystal and a random gas of the same size are the controls.

| pattern | points | exponent (95% range) | variance ÷ R |
|---|---|---|---|
| hat, 25 thousand | 25,163 | 0.972 (0.956–0.988) | 0.479 |
| hat, 158 thousand | 158,216 | 1.003 (0.995–1.012) | 0.460 |
| hat, 1.09 million | 1,090,339 | 0.985 (0.979–0.990) | 0.458 |
| hat, marked at the tip | 1,090,575 | 0.949 (0.943–0.955) | 1.573 |
| Penrose | 1,049,500 | 0.941 (0.935–0.946) | 0.520 |
| perfect crystal | 1,049,551 | 1.078 (1.072–1.084) | 0.444 |
| random gas | 1,047,803 | 1.992 (1.986–1.998) | 115.7 |

**What to notice.** The hat's exponent stays at 1 as the patch grows 40-fold, and its rim coefficient (about 0.46) hardly moves. The perfect crystal itself comes out at 1.08, because its count wobbles with the circle size; that wobble (about ±0.08) is the honest error bar on every exponent here. So the hat is hyperuniform (class I), about as even as a perfect crystal and more even than Penrose. Marking each tile at its tip instead of its centre changes the coefficient but not the class. The earlier small-patch value (0.89) let some circles touch the patch's ragged edge and is replaced by these numbers. **Not done:** the spectre tile, because we had no generator we could verify in the time; it is proven to be the same kind of quasicrystal, so we expect the same class.

![Left: Penrose electron energy histogram with a tall spike at zero energy labelled 9.79 percent of states, theory 9.83 percent. Right: hat histogram with one molecule per tile, no spike at zero](/n-prime/shapes/t06_electron_spectra.jpg)

**Electrons.** On the Penrose tiling, with electrons hopping between corners, almost 10% of all states are stuck at exactly zero energy. The exact value is 81 − 50τ = 9.83% (Day-Roberts, Fernandes and Kamenev 2020); we measure 9.79–9.83% away from the edge. On the hat with one molecule per tile, there is no such spike. A 2024 study (Schirmann et al.) found many zero modes when electrons sit on the hat's corners. So the trapped states come from where the electrons sit, not from the shape alone.

![Log-log plot of inverse participation ratio against number of sites: hat line close to the perfect crystal line, both falling steeply; the disordered crystal line falls slowly](/n-prime/shapes/t07_wavefunctions.jpg)

**Spread out or trapped?** The hat's electron states spread almost as fully as a crystal's (D₂ = 1.82; crystal 1.95; a dirty crystal 0.94). Their energy levels repel each other like those of a chaotic system.

![Number of different neighbourhoods against radius on a log scale: 114, 294, 636, 1062, 1546, 2080, compared with a flat line at 1 for a crystal](/n-prime/shapes/t08_complexity.jpg)

**Entropy lens.** How many different surroundings can a tile have? 114 at the first ring, 2,080 at the sixth. The count stops growing with sample size and grows slowly with radius: the hat carries zero entropy per tile, like a crystal, even though it never repeats.

## E. E8 and the Leech lattice

![Left: the E8 Dynkin diagram with dot size proportional to particle mass. Right: mass ladders for the diagrams A8, D8, E6, E7, E8; only E8 has its second mass at the golden ratio line](/n-prime/shapes/e01_e8_dynkin_masses.jpg)

**E8 in a magnet.** In 1989 Zamolodchikov showed that a chain of tiny magnets, at its critical point and in a small extra field, has 8 particles whose masses come from the E8 diagram. The second is exactly the golden ratio (1.618) times the first. No other diagram gives that.

![Ratio m2 over m1 against chain length for six field strengths; lines for fields 0.15 to 0.4 settle between 1.60 and 1.61 near the golden ratio line; the weakest field line wanders lower](/n-prime/shapes/e02_ising_ed_golden_ratio.jpg)

**Our own simulation.** We solved the quantum magnet exactly for chains up to 20 spins. Where the answer has stopped changing with length, the mass ratio is 1.600–1.611, within 1% of the golden ratio. For the weakest fields a 20-spin chain is too short. A second run went to **24 spins**: for fields 0.2–0.4 the ratio no longer changes with length (by less than 10⁻⁴), but it sits slightly lower the stronger the field (1.610 at 0.2, 1.600 at 0.4), which is the lattice correction away from the ideal limit. Extrapolated to zero field, quadratic fits give **1.615–1.618**, against the golden ratio 1.6180. *(Data: `docs/results/shapes/SH_ising_big.json`, code `nprime/shapes_more.py`.)*

![Log-log plot of the lightest mass against field strength: points on a straight line, fitted slope 0.530 against theory 8/15 = 0.533](/n-prime/shapes/e03_ising_mass_scaling.jpg)

**A second check.** The lightest mass grows as field^0.530. Theory says 8/15 = 0.533.

![Left: measured mass ratios of CoNb2O6 with error bars against predictions of E8, E7, E6 and D8; E8 passes through the points. Right: bar chart of misfit for 13 diagrams, E8 smallest at 0.046](/n-prime/shapes/e04_e8_vs_experiment.jpg)

**Real data.** Terahertz measurements of cobalt niobate at 4.75 tesla (Amelin et al. 2020) show six peaks. Their ratios fit E8 with error 0.046. The next best pattern (D8) has 0.267. Coldea et al. first saw the golden ratio in this crystal in 2010. The six peaks were labelled assuming E8, the third sits at the threshold of two-particle states, and the crystal is closer to a "twisted Kitaev chain" than to the ideal Ising chain (Morris et al. 2021), so this fit is a consistency check rather than an independent test.

![Bar chart of rounding error for four grids: cube grid 0.0833, D4 0.0766, D8 0.0759, E8 0.0717, each matching the published value](/n-prime/shapes/e05_quantizer_second_moment.jpg)

**E8 compresses data.** Rounding 8 numbers to the nearest E8 point loses less than any other known 8-D grid. Our measured error, 0.071681, matches the published 0.0716821. This is why the QuIP# method (2024) uses E8 to store AI model weights in 2 bits.

![Symbol error rate against signal-to-noise ratio: E8 curve falls faster than the cube-grid curve; at one error in a thousand E8 needs 1.77 dB less signal](/n-prime/shapes/e06_awgn_e8_vs_z8.jpg)

**E8 sends signals.** Through noise, E8 points need 1.5–2.0 dB less signal than a cube grid for the same error rate (theory allows 3 dB; E8's 240 close neighbours take some back).

![Left: final energy above E8 for 40 random starts, 38 at the E8 level and 2 higher. Right: histograms of angles between points, the best state showing only E8's allowed angles](/n-prime/shapes/e07_sphere_energy_e8.jpg)

**Does nature find E8?** 240 particles that repel each other on an 8-D sphere arrange themselves into E8 in 38 of 40 tries. Two tries got stuck in a different, stable state. *Flagged: an unexpected trap.*

![Left: bars for three vector shapes, 97,152, 98,304 and 1,104, adding to 196,560. Right: dot-product histogram with only the values -32, -16, -8, 0, 8, 16, 32](/n-prime/shapes/e08_leech_min_vectors.jpg)

**Leech.** We built all 196,560 shortest vectors of the 24-D Leech lattice from the Golay code (the code that sent Voyager's pictures home) and checked them. Its links to string theory and the Monster group are deep mathematics with no experiment yet (Speculative as physics).

## K. Polytopes, knots and exotic spheres

![Left: energy above the 600-cell for random starts under five forces; three forces reach it every time, two Gaussian forces stop above it. Right: angle histograms of the best state and the exact 600-cell match](/n-prime/shapes/k01_600cell_ground_state.jpg)

**The 600-cell builds itself.** 120 repelling particles on the 4-D sphere form the 600-cell every time for electric-like forces. For one soft Gaussian force they all got stuck in another state. *Flagged: unexpected.*

![Bar chart of energy gap between the 24-cell and the best found state for 21 forces; red bars where the 24-cell is beaten, for the forces (4 - r^2)^k with k 8 to 13 and one Gaussian](/n-prime/shapes/k02_24cell_not_universal.jpg)

**The 24-cell is not always best.** For 7 of 21 forces we found 24-point arrangements with lower energy than the beautiful 24-cell, with the same energies Cohn, Conway, Elkies and Kumar published in 2007.

![Left: bar chart of 13-atom cluster energies, icosahedron -44.33 lowest, crystal pieces -40.9, all relaxing to -44.33 after a kick. Right: drawings of the three clusters](/n-prime/shapes/k03_lj13_icosahedron.jpg)

**Why glass forms.** Thirteen atoms prefer an icosahedron (energy −44.33) to a piece of crystal (−40.9). Crystal pieces even collapse into the icosahedron after a tiny kick. Icosahedra cannot fill space, which is the classic explanation for why some metals freeze into glass (Frank 1952).

![Fractions of local environments against temperature in a cooling liquid: five-fold bonds rise from 0.15 to about 0.2 with a spike, crystal-like bonds flat near 0.08, full icosahedra below 1 percent](/n-prime/shapes/k04_lj_liquid_icosahedral_order.jpg)

**In a liquid: weak.** In a cooling 256-atom liquid the share of five-fold bonds rises from 0.15 to about 0.2, but noisily. A larger and longer run settles it: **500 atoms, four times the sweeps, two independent starts**. Five-fold bonds rise smoothly from 0.13 at T = 2 to 0.22–0.235 at T = 0.6–0.7, the same in both runs to within 0.02, while crystal-like bonds stay flat at 0.08–0.09. Full 13-atom icosahedra stay below 1%. At T = 0.5 one run crystallised (five-fold bonds fell to 0.11, crystal bonds rose to 0.12) and the other stayed liquid. So the five-fold signal is real and grows on cooling, as Frank's picture says, but it lives in bonds and fragments, not in whole icosahedra (Empirical). *(Data: `docs/results/shapes/SH_liquid_big.json`.)*

![Probability that a random loop is unknotted against its length on a log scale: two straight lines, N0 = 246 for equal-length steps and 291 for Gaussian steps](/n-prime/shapes/k05_unknot_probability.jpg)

**Long loops knot.** The chance that a random closed chain is unknotted falls like e^(−N/246) for equal-length steps. The published value is 246.5 (Xiong et al. 2021).

![Left: probabilities of trefoil and other knot types against length. Right: knotting probability against bead thickness, falling from 0.28 to 0.006](/n-prime/shapes/k06_knot_types_thickness.jpg)

**Thickness stops knots.** Making the chain thicker cuts knotting 45-fold. DNA shows the same: in low salt it acts thicker and knots less (Rybenkov et al. 1993).

![Bar chart of the number of smooth spheres in dimensions 1 to 20: 28 in dimension 7, 992 in 11, 16256 in 15, 523264 in 19; dimension 4 marked open](/n-prime/shapes/k07_exotic_sphere_counts.jpg)

**Exotic spheres.** Milnor found in 1956 that the 7-D sphere has 28 smooth versions. The counts explode in dimensions 11, 15, 19 … In dimension 4 nobody knows.

![Stacked bars of the prime factors of the count in each dimension: power of 2, Mersenne part, and Bernoulli part labelled with irregular primes 691, 3617, 43867 and others](/n-prime/shapes/k08_exotic_sphere_primes.jpg)

**Their primes.** Each count is a power of 2, times a Mersenne number 2ⁿ − 1, times exactly the *irregular primes* that divide a Bernoulli number (691, 3617, 43867, 283·617, …). When the Mersenne number is prime and there is no Bernoulli part, the count is a perfect number (28, 8128) or twice one (992). This follows from Kervaire and Milnor (1963); the table is ours. Suggested links to gravity (Witten 1985) make no measurable prediction we could find.

## What failed or stayed weak

- Whole icosahedra stay rare (under 1%) in a simple liquid even at 500 atoms; the five-fold order is in bonds, not in complete clusters.
- Even 24 spins are too short for the weakest fields (0.05 and 0.1); only the settled values are quoted.
- One molecule per hat tile gives no flat electron bands.
- No physical measurement involves exotic spheres.

## Reproduce

`nprime shapes --out shapes/` (about 13 minutes on 4 cores; `--part tiling`, `e8` or `poly`). Code, numbers and the paper source are in the [N Prime repository](https://github.com/nihalunfc/nprime).
