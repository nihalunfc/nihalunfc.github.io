---
title: "Where the primes enter physics"
summary: "A checked catalogue of every place we could verify where numbers built from the primes (zeta values, Euler products, L-functions) appear in the laws of physics: blackbody radiation, the cosmic microwave background, crystals, metals, Bose–Einstein condensates, superconductors, the Casimir effect, the electron's magnetism, domino tilings, hot nuclei, the quark–gluon plasma, black holes and more. 29 entries, each labelled theorem, law, theory, model or analogy, each checked three ways."
status: In progress
order: 6.6
theme: zeros
date: 2026-12-06T15:32:00-05:00
updated: 2026-12-10T05:15:00-05:00
links:
  - { label: "Code: nprime zetaphys (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ZETA_PHYSICS.md" }
  - { label: "All entries (JSON)", href: "/n-prime/zeta-physics/catalogue.json" }
  - { label: "Constants and primes (phase 6)", href: "/n-prime/constants/" }
parts:
  - { name: "Catalogue: 29 entries in 16 fields", done: true }
  - { name: "Every zeta identity checked numerically (20 of 20 pass)", done: true }
  - { name: "Each law rebuilt from the primes up to 10⁸", done: true }
  - { name: "Measurements and where each law breaks, with sources", done: true }
  - { name: "More fields: plasma physics, nuclear level densities, gravity (Hawking radiation)", done: true, note: "Three entries added: Bethe's nuclear level density, the quark–gluon plasma's Stefan–Boltzmann limit and the Hawking power of a black hole; 29 entries, 20 of 20 checks pass." }
---
**Roadmap K5, part of phase 6 (constants and primes).** Nihal Sulaiman, Principal Investigator. The [constants page](/n-prime/constants/) found that the primes reach physics through only a few proven doors. This page goes through every door we could find, one by one, and checks each.

**The short answer.** The primes enter physics mainly one way: whenever nature adds up waves (light, sound in a crystal, atoms in a cold gas, electrons in a metal), the sum turns into a zeta value, and Euler proved in 1737 that every zeta value ζ(s) with s above 1 is a product over all the primes. So the Stefan–Boltzmann law, the number of photons left from the Big Bang and the heat-capacity jump of a superconductor all contain a product over every prime. What no experiment can do is see a single prime on its own: only the whole product is physical.

## Start here: five ideas used on this page

- **Zeta value ζ(s):** the sum 1 + 1/2ˢ + 1/3ˢ + 1/4ˢ + … For example ζ(2) = 1 + 1/4 + 1/9 + 1/16 + … = π²/6.
- **Euler product:** Euler's theorem that the same number is also a product with one factor for each prime: ζ(2) = (4/3) × (9/8) × (25/24) × (49/48) × … , the factor for prime *p* being 1/(1 − 1/p²). It works because every whole number is built from primes in exactly one way.
- **Bosons and fermions:** the two kinds of particle. Bosons (light, sound waves, helium-4 atoms) like to share a state; fermions (electrons, neutrinos) never do. Bosons give zeta values; fermions give the same product with the factor for the prime 2 changed.
- **Theorem, law, theory, model, analogy:** a **theorem** is exact maths; a **law** is physics tested by experiment; a **theory** entry is calculated but not separately tested; a **model** is exactly solvable but not nature; an **analogy** is only a likeness.
- **Where it breaks:** every law here holds under conditions. We say which, and give the measurement that shows it.

**How each entry is checked.**
1. **Maths check:** the sum or integral that the physics produces is computed by brute force (30 digits) and must equal its zeta formula.
2. **Rebuilt from the primes:** the physical number is recomputed using only the primes up to *x*, for *x* = 10 up to 100 million (5,761,455 primes).
3. **Nature check:** the experiment that tested the law, with its source, and where the law stops working.

**The colour key.** Cream is an Euler product over all primes. **Blue** is the same product with the prime 2 changed (fermions). **Green** is an L-function, a product over primes where each prime counts +1 or −1 by its remainder when divided by 4. **Orange** is a value reached only through Riemann's functional equation (no product works there). Grey is Euler's γ, linked to primes by Mertens' theorem. **Red** is a control with no prime link.

## 1. The map

![A grid with fields of physics down the side (thermal radiation, cosmology, solids, nanoscale heat flow, metals, cold atoms, superconductors, quantum vacuum, particle physics, lattice models, string theory, model systems, quantum chaos) and prime-built numbers along the bottom (ζ(−3) and ζ(−1), ζ(3/2), ζ(2), ζ(3), ζ(4), ζ(5), Catalan's L(2,χ₄), Euler's γ, the zeta zeros, none). Each marker is one law. ζ(3) and ζ(4) columns are the most crowded.](/n-prime/zeta-physics/z01_map.jpg)

**What you see.** Every entry in the catalogue as one marker. Its row is the field of physics; its column is the prime-built number inside it. The colour says how the primes get in, and the shape says what kind of statement it is.

**How to read it.** Squares are laws tested by experiment. Circles are exact maths. A cream square means a tested law that contains a full product over every prime.

**What to notice.** ζ(3) and ζ(4) are everywhere: they come from three-dimensional space (ζ(4) from energy, ζ(3) from counting particles). One-dimensional heat flow gives ζ(2); a gas of atoms gives ζ(3/2). Only two entries (Casimir and string theory) use zeta at negative numbers, where no product over primes exists. The red control (Wien's law for the colour of a hot body) has no prime-built number at all.

**Why it matters.** It shows that prime products in physics are not rare coincidences: they come from one mechanism, adding up waves, in every field where waves are counted.

**Where it breaks.** The map shows the entries we could verify. Others exist (for example in nuclear physics and plasma physics) and will be added.

## 2. How many primes does a law need?

![Error curves on a log–log chart, one per law, all falling as more primes are used. Stefan–Boltzmann falls fastest and reaches the 16-digit limit of computer arithmetic by 100,000. The CMB photon number and the electron g−2 term reach it by 10 million. The domino entropy reaches 3×10⁻¹⁴ and the Lorenz number 5×10⁻¹⁰. The Bose–Einstein temperature falls slowest, to 7×10⁻⁶ at 100 million.](/n-prime/zeta-physics/z02_convergence.jpg)

**What you see.** Six laws of physics, each recomputed using only the primes up to *x*. The height of each line is how far the answer is from the true value.

**How to read it.** Down is better. A steep line means a few primes are enough; a shallow line means the law needs very many primes.

**What to notice.** The Stefan–Boltzmann constant needs only the primes below 100,000 to be correct to all 16 digits a computer can hold. The temperature at which a Bose–Einstein condensate forms uses ζ(3/2), the slowest product in physics: even 100 million primes give it to only about 5 digits.

**Why it matters.** It makes "a product over all primes" concrete: you can watch each law being built prime by prime.

**Where it breaks.** No experiment measures these laws to more than about 10 digits, so beyond that the extra primes are invisible to nature.

<details><summary>For the maths-curious</summary>

The error after the primes up to *x* is about the tail Σ<sub>p > x</sub> p<sup>−s</sup> ≈ x<sup>1−s</sup>/((s − 1) ln x). For s = 4 that is about x<sup>−3</sup>; for s = 3/2 it is about 2x<sup>−1/2</sup>/ln x, which is why the Bose–Einstein line is so shallow. Partial sums use exactly rounded addition (Python's math.fsum) so that the curves show the true tail, not rounding drift.

</details>

## 3. The prime 2 and the fermions

![Left: bars for each prime from 2 to 29 showing its factor in ζ(4). Cream (bosons) and blue (fermions) bars are identical for every prime except 2, where the boson factor 16/15 becomes 14/15 for fermions. Right: three blue bars showing fermion divided by boson: 7/8 for energy, 3/4 for number, 1/2 for the Lorenz integral, each equal to 1 minus a power of 1/2.](/n-prime/zeta-physics/z03_prime_two.jpg)

**What you see.** Left: the factor each prime contributes to ζ(4), for a gas of bosons (cream) and fermions (blue). Right: the ratio fermion ÷ boson for three quantities.

**How to read it.** Bars above the line make the product bigger; below make it smaller.

**What to notice.** Every prime's factor is the same for bosons and fermions, except the prime 2. That one change is the whole difference between a gas of light and a gas of neutrinos. It is where the famous 7/8 in cosmology comes from: 7/8 = 1 − 1/2³.

**Why it matters.** It is the cleanest case of a single prime having a physical meaning: the difference between the two kinds of particle in the universe sits entirely in the factor for p = 2.

**Where it breaks.** It holds for free (non-interacting) particles in thermal equilibrium. In the early universe that is true to about 1.5%, which is why the number of neutrino species measured from the cosmic background is 3.044 in theory, not exactly 3.

## 4. The catalogue

All 29 entries, grouped by field. Click a name to jump to its entry in section 5, then open it for the explanation, the check and the measurement. The same data is in [catalogue.json](/n-prime/zeta-physics/catalogue.json).

| Law or quantity | Prime-built number | How the primes get in | Kind | Value | Error using primes ≤ 10<sup>8</sup> |
|---|---|---|---|---|---|
| **Thermal radiation** | | | | | |
| [Stefan–Boltzmann law](#stefan-boltzmann) | ζ(4) | Euler product over all primes | Law | 5.67 × 10<sup>−8</sup> W m⁻² K⁻⁴ | exact to 16 digits |
| [Radiation energy density a T⁴ (photon gas, early universe)](#radiation-constant) | ζ(4) | Euler product over all primes | Law | 7.566 × 10<sup>−16</sup> J m⁻³ K⁻⁴ | exact to 16 digits |
| [Average photon energy in blackbody light](#photon-mean-energy) | ζ(4)/ζ(3) | Euler product over all primes | Theorem | 2.70118 × kT | exact to 16 digits |
| [Control: Wien's peak of the blackbody spectrum](#wien-peak) | none | none (control) | Law | 2.82144 × kT | – |
| **Cosmology** | | | | | |
| [Number of photons in blackbody light (the CMB)](#photon-number) | ζ(3) | Euler product over all primes | Law | 410.727 photons cm⁻³ at T = 2.7255 K | exact to 16 digits |
| [Entropy carried by each photon](#entropy-per-photon) | ζ(4)/ζ(3) | Euler product over all primes | Theorem | 3.60157 k per photon | exact to 16 digits |
| [Why fermions count 7/8 (energy) and 3/4 (number) in a hot gas](#fermion-7-8) | η(4)/ζ(4), η(3)/ζ(3) | Euler product, prime 2 changed | Theorem | 112.016 relic neutrinos cm⁻³ per flavour | exact to 16 digits |
| **Solids** | | | | | |
| [Debye T³ law for the heat capacity of crystals](#debye-t3) | ζ(4) | Euler product over all primes | Law | 233.782 (coefficient of N k (T/Θ)³) | exact to 16 digits |
| **Nanoscale heat flow** | | | | | |
| [Quantum of thermal conductance](#thermal-conductance-quantum) | ζ(2) | Euler product over all primes | Law | 9.464 × 10<sup>−13</sup> W K⁻² (× T) | 5 × 10<sup>−10</sup> |
| **Metals** | | | | | |
| [Wiedemann–Franz law (Lorenz number)](#lorenz-number) | η(2) = ζ(2)/2 | Euler product, prime 2 changed | Law | 2.443 × 10<sup>−8</sup> W Ω K⁻² | 5 × 10<sup>−10</sup> |
| [Electronic heat capacity of metals (Sommerfeld γ)](#sommerfeld) | η(2) | Euler product, prime 2 changed | Law | 3.28987 (coefficient) | 5 × 10<sup>−10</sup> |
| **Cold atoms** | | | | | |
| [Bose–Einstein condensation temperature (gas in a box)](#bec-tc) | ζ(3/2) | Euler product over all primes | Law | 3.983 × 10<sup>−7</sup> K (Rb-87, n = 10¹⁴ cm⁻³) | 7 × 10<sup>−6</sup> |
| [Heat capacity peak of an ideal Bose gas at T_c](#bec-cv) | ζ(5/2)/ζ(3/2) | Euler product over all primes | Theorem | 1.92567 × N k | 1 × 10<sup>−5</sup> |
| [Condensation in a harmonic trap (real experiments)](#bec-trap) | ζ(3) | Euler product over all primes | Law | 0.940499 (coefficient, × ħω̄N^{1/3}/k) | exact to 16 digits |
| **Superconductors** | | | | | |
| [BCS specific-heat jump at the superconducting transition](#bcs-jump) | ζ(3) | Euler product over all primes | Law | 1.42613 (dimensionless) | exact to 16 digits |
| [BCS gap ratio](#bcs-gap) | γ (Euler) | Euler's γ (Mertens) | Law | 1.76388 (dimensionless) | – |
| [Ginzburg–Landau coefficient from BCS (Gor'kov)](#gl-coefficient) | ζ(3) | Euler product over all primes | Law | 0.10657 (dimensionless factor) | exact to 16 digits |
| **Quantum vacuum** | | | | | |
| [Casimir force between two metal plates](#casimir) | ζ(−3) = 1/120 | only through the functional equation | Law | 1.3 × 10<sup>−3</sup> Pa at a = 1 µm (attractive) | exact to 16 digits |
| [Casimir force at high temperature (classical limit)](#casimir-thermal) | ζ(3) | Euler product over all primes | Law | 0.0478283 (coefficient of kT/a³) | exact to 16 digits |
| **Particle physics** | | | | | |
| [Electron magnetic moment, 2-loop term](#qed-ae-2loop) | ζ(3) | Euler product over all primes | Law | −0.328479 (coefficient of (α/π)²) | exact to 16 digits |
| [Electron magnetic moment, 3-loop term](#qed-ae-3loop) | ζ(3), ζ(5) | Euler product over all primes | Law | 1.18124 (coefficient of (α/π)³) | – |
| [Four-loop running of the strong force (QCD β₃)](#qcd-beta3) | ζ(3) | Euler product over all primes | Theory | 2.924 × 10<sup>4</sup> (n_f = 0, a = αs/4π normalisation) | exact to 16 digits |
| **Lattice models** | | | | | |
| [Domino tilings (dimers) on a square lattice](#dimers) | G = L(2, χ₄) | L-function (primes weighted ±1) | Theorem | 0.291561 per lattice site | 3 × 10<sup>−14</sup> |
| **String theory** | | | | | |
| [Critical dimension of the bosonic string](#string-26) | ζ(−1) = −1/12 | only through the functional equation | Theory | 26 dimensions | – |
| **Nuclei** | | | | | |
| [Level density of a hot nucleus (Bethe's Fermi-gas formula)](#nuclear-level-density) | η(2) (twice: ζ(2)) | Euler product, prime 2 changed | Law | 1.64493 (coefficient of g in a) | 5e-10 |
| **Plasma** | | | | | |
| [Pressure of the quark–gluon plasma (Stefan–Boltzmann limit, 3 light quarks)](#qgp-sb) | ζ(4), η(4) | Euler product, prime 2 changed | Law | 5.20896 (p/T⁴) | exact to 16 digits |
| **Gravity** | | | | | |
| [Power radiated by a black hole as photons (Hawking, geometric-optics limit)](#hawking-power) | ζ(4) | Euler product over all primes | Theory | 3.49706e-05 (coefficient of ħc⁶/(G²M²)) | exact to 16 digits |
| **Model systems** | | | | | |
| [The primon (Riemann) gas](#primon-gas) | ζ(β) | Euler product over all primes | Model | 1.64493 Z at β = 2 | 5 × 10<sup>−10</sup> |
| **Quantum chaos** | | | | | |
| [Zeta zeros behave like energy levels of chaotic quantum systems](#zeros-gue) | zeros of ζ(s) | Euler product over all primes | Analogy | –  | – |

## 5. Every entry explained

### Thermal radiation

<details id="stefan-boltzmann"><summary><b>Stefan–Boltzmann law</b> · Law · ζ(4)</summary>

**Formula.** σ = 2π k⁴ Γ(4) ζ(4) / (h³c²) = 2π⁵k⁴/(15h³c²)

**In plain words.** A hot body glows. Adding up Planck's spectrum over every colour gives the integral ∫x³/(eˣ−1)dx = Γ(4)ζ(4) = π⁴/15, so the total power is σT⁴ and σ contains ζ(4) = ∏ 1/(1−p⁻⁴).

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** ∫₀^∞ x³/(eˣ−1) dx vs 6ζ(4): computed 6.49393940227, expected 6.49393940227 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Value: 5.67 × 10<sup>−8</sup>. CODATA 2022 (exact since the 2019 SI redefinition, from h, c, k). Agreement is exact by construction: it confirms the arithmetic, not the physics. The physics test is the T⁴ law itself, checked by radiometry since Stefan (1879).

**Source.** Planck 1900; Stefan 1879; Boltzmann 1884

</details>

<details id="radiation-constant"><summary><b>Radiation energy density a T⁴ (photon gas, early universe)</b> · Law · ζ(4)</summary>

**Formula.** u = aT⁴, a = 4σ/c = 8π⁵k⁴/(15h³c³)

**In plain words.** The energy stored in light inside a hot oven (or the young universe) is the same sum, so it carries the same ζ(4).

**How the primes get in.** Euler product over all primes.

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Source.** Standard; e.g. Kolb & Turner, The Early Universe

</details>

<details id="photon-mean-energy"><summary><b>Average photon energy in blackbody light</b> · Theorem · ζ(4)/ζ(3)</summary>

**Formula.** ⟨E⟩ = (π⁴/30ζ(3)) kT ≈ 2.701 kT

**In plain words.** Energy per photon = (energy sum)/(number sum) = 6ζ(4)/(2ζ(3)). Given Planck's law this is pure mathematics: a ratio of two Euler products.

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** I₃/I₂ (numerical integrals) vs π⁴/(30ζ(3)): computed 2.70117803292, expected 2.70117803292 (relative difference 2.2e-16).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Source.** Standard

</details>

<details id="wien-peak"><summary><b>Control: Wien&#x27;s peak of the blackbody spectrum</b> · Law · none</summary>

**Formula.** hν_peak = (3 + W(−3e⁻³)) kT ≈ 2.821 kT

**In plain words.** Not every blackbody number has a prime inside. The peak solves x = 3(1 − e⁻ˣ), whose answer uses Lambert's W function, not zeta. It is here as a control.

**How the primes get in.** none (control).

**Maths check (passes).** root of x − 3(1−e⁻ˣ): computed 2.82143937212, expected 2.82143937212 (relative difference 0.0e+00).

**Source.** Wien 1893

</details>

### Cosmology

<details id="photon-number"><summary><b>Number of photons in blackbody light (the CMB)</b> · Law · ζ(3)</summary>

**Formula.** n_γ = (2ζ(3)/π²) (kT/ħc)³

**In plain words.** Counting photons instead of energy gives ∫x²/(eˣ−1)dx = 2ζ(3). With the measured CMB temperature 2.7255 K this says every cubic centimetre of space holds about 411 photons left from the Big Bang.

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** ∫₀^∞ x²/(eˣ−1) dx vs 2ζ(3): computed 2.40411380632, expected 2.40411380632 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Value: 410.7. PDG Review of Particle Physics, astrophysical constants (n_γ = 410.7 (T/2.7255 K)³ cm⁻³; T₀ from COBE/FIRAS, Fixsen 2009). The PDG number is computed from the same law with the measured T₀; the measured part is T₀ and the Planck shape of the spectrum, which FIRAS confirmed to 50 parts per million.

**Source.** Fixsen 2009, ApJ 707, 916; PDG

</details>

<details id="entropy-per-photon"><summary><b>Entropy carried by each photon</b> · Theorem · ζ(4)/ζ(3)</summary>

**Formula.** s/n = 2π⁴/(45ζ(3)) ≈ 3.602 k

**In plain words.** Used to convert the measured baryon-to-photon ratio into the amount of ordinary matter in the universe.

**How the primes get in.** Euler product over all primes.

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Source.** Kolb & Turner 1990

</details>

<details id="fermion-7-8"><summary><b>Why fermions count 7/8 (energy) and 3/4 (number) in a hot gas</b> · Theorem · η(4)/ζ(4), η(3)/ζ(3)</summary>

**Formula.** η(4)/ζ(4) = 1 − 2⁻³ = 7/8,  η(3)/ζ(3) = 1 − 2⁻² = 3/4

**In plain words.** Swap the Bose sum for the Fermi sum and the whole Euler product survives except the factor for p = 2. So the famous 7/8 in the early-universe count of particles is literally a change to the prime 2 alone. Relic neutrinos: 3/4 × 4/11 × n_γ ≈ 112 per cm³ per flavour.

**How the primes get in.** Euler product, prime 2 changed.

**Maths check (passes).** numerical η(4)/ζ(4): computed 0.875, expected 0.875 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Value: 3.044. N_eff, standard-model calculation (Bennett et al. 2021) vs Planck 2018 measurement 2.99 ± 0.17. The pure 7/8 rule with instant decoupling gives N_eff = 3 exactly (ρ_ν/ρ_γ = 0.6813); the full calculation gives 3.044 because neutrinos were still slightly coupled when electrons and positrons annihilated. That 1.5% is where the simple formula breaks.

**Source.** Kolb & Turner 1990; Bennett et al. 2021, JCAP 04, 073

</details>

### Solids

<details id="debye-t3"><summary><b>Debye T³ law for the heat capacity of crystals</b> · Law · ζ(4)</summary>

**Formula.** C = (12π⁴/5) N k (T/Θ_D)³

**In plain words.** Sound waves in a cold crystal are a gas of phonons, like photons in an oven. The heat capacity integral ∫x⁴eˣ/(eˣ−1)²dx = 4Γ(4)ζ(4) = 4π⁴/15, so 12π⁴/5 hides ζ(4).

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** ∫₀^∞ x⁴eˣ/(eˣ−1)² dx vs 24ζ(4): computed 25.9757576091, expected 25.9757576091 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Debye 1912; holds for insulators well below Θ_D/50. Fails at higher temperature, where the real phonon spectrum is not Debye's simple sphere.

**Source.** Debye 1912, Ann. Phys. 344, 789

</details>

### Nanoscale heat flow

<details id="thermal-conductance-quantum"><summary><b>Quantum of thermal conductance</b> · Law · ζ(2)</summary>

**Formula.** g₀ = π²k²T/(3h) = 2ζ(2) k²T/h

**In plain words.** A single channel (one vibrating nano-beam, one electron path) can carry at most this much heat per kelvin. The 1D integral ∫x/(eˣ−1)dx = ζ(2) = π²/6, which is Euler's product ∏ 1/(1−p⁻²).

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** ∫₀^∞ x/(eˣ−1) dx vs ζ(2): computed 1.64493406685, expected 1.64493406685 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: 5 × 10<sup>−10</sup> relative error.

**Nature check.** Schwab, Henriksen, Worlock & Roukes 2000, Nature 404, 974 (phonons); Jezouin et al. 2013, Science 342, 601 (electrons). Both measured the predicted value within their error (about 10–20%).

**Source.** Pendry 1983; Rego & Kirczenow 1998

</details>

### Metals

<details id="lorenz-number"><summary><b>Wiedemann–Franz law (Lorenz number)</b> · Law · η(2) = ζ(2)/2</summary>

**Formula.** κ/(σ_el T) = L = π²k²/(3e²)

**In plain words.** In a metal the same electrons carry heat and current, so the two conductivities have a fixed ratio. The Sommerfeld integral ∫x²eˣ/(eˣ+1)²dx over all x equals π²/3 = 4η(2), where η is ζ with the factor for the prime 2 changed (electrons are fermions).

**How the primes get in.** Euler product, prime 2 changed.

**Maths check (passes).** ∫ x²eˣ/(eˣ+1)² dx over ℝ vs 4η(2) = 2ζ(2): computed 3.2898681337, expected 3.2898681337 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: 5 × 10<sup>−10</sup> relative error.

**Nature check.** Value: 2.23 × 10<sup>−8</sup>. Copper at 0 °C, Kittel, Introduction to Solid State Physics, ch. 6. Most pure metals are within 10% near room temperature; at intermediate temperatures, where inelastic scattering dominates, L drops well below the law.

**Source.** Wiedemann & Franz 1853; Sommerfeld 1927

</details>

<details id="sommerfeld"><summary><b>Electronic heat capacity of metals (Sommerfeld γ)</b> · Law · η(2)</summary>

**Formula.** C_el = (π²/3) k² g(E_F) T

**In plain words.** The same Fermi integral as the Lorenz number. It is why metals' heat capacity rises linearly at low temperature.

**How the primes get in.** Euler product, prime 2 changed.

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: 5 × 10<sup>−10</sup> relative error.

**Source.** Sommerfeld 1928

</details>

### Cold atoms

<details id="bec-tc"><summary><b>Bose–Einstein condensation temperature (gas in a box)</b> · Law · ζ(3/2)</summary>

**Formula.** n λ_T³ = ζ(3/2) = 2.612…,  T_c = (2πħ²/mk)(n/ζ(3/2))^{2/3}

**In plain words.** Cool a gas of bosons and, below T_c, atoms pile into the lowest state. The count ∫√x/(eˣ−1)dx = Γ(3/2)ζ(3/2), so the onset is set by ∏ 1/(1−p^{−3/2}), a product over primes that converges slowly. For rubidium-87 at 10¹⁴ atoms/cm³, T_c is about half a microkelvin.

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** ∫₀^∞ √x/(eˣ−1) dx vs Γ(3/2)ζ(3/2): computed 2.31515737339, expected 2.31515737339 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: 7 × 10<sup>−6</sup> relative error.

**Source.** Einstein 1925; Anderson et al. 1995; Davis et al. 1995

</details>

<details id="bec-cv"><summary><b>Heat capacity peak of an ideal Bose gas at T_c</b> · Theorem · ζ(5/2)/ζ(3/2)</summary>

**Formula.** C_V/(Nk) = (15/4) ζ(5/2)/ζ(3/2) ≈ 1.925

**In plain words.** The famous cusp in the heat capacity (the λ shape of liquid helium is its interacting cousin). A ratio of two Euler products.

**How the primes get in.** Euler product over all primes.

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: 1 × 10<sup>−5</sup> relative error.

**Source.** London 1938

</details>

<details id="bec-trap"><summary><b>Condensation in a harmonic trap (real experiments)</b> · Law · ζ(3)</summary>

**Formula.** N = ζ(3) (kT_c/ħω̄)³,  T_c = 0.94 ħω̄ N^{1/3}/k

**In plain words.** Real condensates sit in magnetic or laser traps, which change the density of states and swap ζ(3/2) for ζ(3).

**How the primes get in.** Euler product over all primes.

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Ensher et al. 1996, PRL 77, 4984; Gerbier et al. 2004, PRL 92, 030405. Measured T_c agrees after small, measured corrections for the finite number of atoms and their interactions (a few percent). Without those corrections the pure ζ(3) law is off by that much.

**Source.** Bagnato, Pritchard & Kleppner 1987

</details>

### Superconductors

<details id="bcs-jump"><summary><b>BCS specific-heat jump at the superconducting transition</b> · Law · ζ(3)</summary>

**Formula.** ΔC/(γT_c) = 12/(7ζ(3)) ≈ 1.426

**In plain words.** When a metal turns superconducting its heat capacity jumps by a fixed factor. Expanding the BCS gap equation near T_c gives the sum Σ 1/(2n+1)³ = (7/8)ζ(3): the odd numbers only, which is ζ(3) with the prime 2 removed.

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** Σ_{n≥0} 1/(2n+1)³ vs (7/8)ζ(3): computed 1.05179979026, expected 1.05179979026 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Weak-coupling metals (aluminium) come within a few percent; strong-coupling lead is near 2.7 (Carbotte 1990, Rev. Mod. Phys. 62, 1027). This is where the law breaks: the formula assumes weak electron–phonon coupling. Its failure measures how strongly a metal's electrons couple.

**Source.** Bardeen, Cooper & Schrieffer 1957

</details>

<details id="bcs-gap"><summary><b>BCS gap ratio</b> · Law · γ (Euler)</summary>

**Formula.** Δ(0)/(kT_c) = π e^{−γ} ≈ 1.764

**In plain words.** The energy gap at zero temperature in units of T_c. It contains Euler's γ, which the primes build through Mertens' third theorem ∏(1−1/p) ≈ e^{−γ}/ln x. A weaker, indirect prime link.

**How the primes get in.** Euler's γ (Mertens).

**Nature check.** Tinkham, Introduction to Superconductivity, ch. 3. Aluminium and tin are near the BCS value; lead and mercury are well above it (strong coupling).

**Source.** BCS 1957

</details>

<details id="gl-coefficient"><summary><b>Ginzburg–Landau coefficient from BCS (Gor&#x27;kov)</b> · Law · ζ(3)</summary>

**Formula.** β ∝ 7ζ(3)/(8π²(kT_c)²)

**In plain words.** Gor'kov derived the Ginzburg–Landau theory of superconductors from BCS. The same odd-number sum gives the ζ(3) in its quartic term, which fixes the size of vortices and the critical fields.

**How the primes get in.** Euler product over all primes.

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Source.** Gor'kov 1959

</details>

### Quantum vacuum

<details id="casimir"><summary><b>Casimir force between two metal plates</b> · Law · ζ(−3) = 1/120</summary>

**Formula.** E/A = −π²ħc/(720a³),  P = −π²ħc/(240a⁴)

**In plain words.** Two uncharged mirrors attract, because the vacuum allows fewer light waves between them than outside. Summing the allowed waves gives the divergent 1³+2³+3³+…, which zeta regularisation replaces with ζ(−3) = 1/120. There is no Euler product at s = −3; the value comes from ζ(4) = ∏1/(1−p⁻⁴) through Riemann's functional equation. So the primes are in, but only through that door.

**How the primes get in.** only through the functional equation.

**Maths check (passes).** ζ(−3) from the functional equation using ζ(4): computed 0.00833333333333, expected 0.00833333333333 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Lamoreaux 1997, PRL 78, 5 (≈5%); Mohideen & Roy 1998, PRL 81, 4549 (≈1%); Bressi et al. 2002, PRL 88, 041804 (parallel plates, ≈15%). Real metals need corrections for finite conductivity, roughness and temperature (Lifshitz theory).

**Source.** Casimir 1948

</details>

<details id="casimir-thermal"><summary><b>Casimir force at high temperature (classical limit)</b> · Law · ζ(3)</summary>

**Formula.** F/A = −ζ(3) kT/(8πa³)

**In plain words.** At large separations heat, not the vacuum, dominates, and the force switches to a ζ(3) law that is independent of ħ.

**How the primes get in.** Euler product over all primes.

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Sushkov et al. 2011, Nature Phys. 7, 230. Thermal Casimir force observed; how to model the metal plates (Drude vs plasma) is still argued.

**Source.** Lifshitz 1956; Schwinger, DeRaad & Milton 1978

</details>

### Particle physics

<details id="qed-ae-2loop"><summary><b>Electron magnetic moment, 2-loop term</b> · Law · ζ(3)</summary>

**Formula.** A₂ = 197/144 + π²/12 − (π²/2) ln 2 + (3/4) ζ(3)

**In plain words.** The electron is a slightly stronger magnet than Dirac predicted. The second correction in quantum electrodynamics contains ζ(3), so the most precisely tested prediction in science contains a product over all primes.

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** A₂ vs published −0.328478965579…: computed -0.328478965579, expected -0.328478965579 (relative difference 1.1e-15).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Fan et al. 2023, PRL 130, 071801 (aₑ to 0.11 ppb); the full series agrees with it (see the Constants page, figure c07). Consistency, not an independent proof: α itself is partly fitted from aₑ.

**Source.** Petermann 1957; Sommerfield 1957

</details>

<details id="qed-ae-3loop"><summary><b>Electron magnetic moment, 3-loop term</b> · Law · ζ(3), ζ(5)</summary>

**Formula.** A₃ = … + 139/18 ζ(3) + 83/72 π²ζ(3) − 215/24 ζ(5) + 100/3 [Li₄(½) + …]

**In plain words.** The third correction adds ζ(5) = ∏1/(1−p⁻⁵). Higher loops bring in more zeta values and their cousins (multiple zeta values).

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** A₃ from the Laporta–Remiddi formula vs published 1.181241456…: computed 1.18124145659, expected 1.18124145659 (relative difference 1.9e-13).

**Source.** Laporta & Remiddi 1996, Phys. Lett. B 379, 283

</details>

<details id="qcd-beta3"><summary><b>Four-loop running of the strong force (QCD β₃)</b> · Theory · ζ(3)</summary>

**Formula.** β₃ = 149753/6 + 3564 ζ(3) − (1078361/162 + 6508/27 ζ(3)) n_f + …

**In plain words.** How fast the strong force weakens at high energy. ζ(3) enters at four loops; the effect is used in every precise αs fit, but this single coefficient cannot be isolated by experiment.

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** β₃(n_f = 0) vs published 29242.964: computed 29242.9641362, expected 29242.964 (relative difference 4.7e-09).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Source.** van Ritbergen, Vermaseren & Larin 1997, Phys. Lett. B 400, 379

</details>

### Lattice models

<details id="dimers"><summary><b>Domino tilings (dimers) on a square lattice</b> · Theorem · G = L(2, χ₄)</summary>

**Formula.** (1/N) ln(#tilings) → G/π ≈ 0.2916,  G = ∏ 1/(1 − χ₄(p)p⁻²)

**In plain words.** How many ways can dominoes cover a large board? The entropy per square is Catalan's constant over π, and Catalan's constant is an Euler product over primes, each prime weighted +1 or −1 by its remainder mod 4. Models adsorbed molecules on surfaces.

**How the primes get in.** L-function (primes weighted ±1).

**Maths check (passes).** Kasteleyn formula for an 8×8 board vs 12,988,816 tilings: computed 12988816, expected 12988816 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: 3 × 10<sup>−14</sup> relative error.

**Source.** Kasteleyn 1961; Temperley & Fisher 1961

</details>

### String theory

<details id="string-26"><summary><b>Critical dimension of the bosonic string</b> · Theory · ζ(−1) = −1/12</summary>

**Formula.** (D−2)/2 · ζ(−1) = −1  ⇒  D = 26

**In plain words.** Requiring the quantum string to respect relativity forces the zero-point sum 1+2+3+… to be replaced by ζ(−1) = −1/12, which fixes spacetime at 26 dimensions (10 for superstrings). Untested by experiment.

**How the primes get in.** only through the functional equation.

**Maths check (passes).** ζ(−1): computed -0.0833333333333, expected -0.0833333333333 (relative difference 0.0e+00).

**Source.** Brower 1972; Goddard & Thorn 1972; Polchinski, String Theory vol. 1

</details>

### Model systems

<details id="primon-gas"><summary><b>The primon (Riemann) gas</b> · Model · ζ(β)</summary>

**Formula.** Z(β) = Σ n^{−β} = ζ(β) = ∏_p 1/(1 − p^{−β})

**In plain words.** Imagine a gas of bosons whose single-particle energies are ln 2, ln 3, ln 5, ln 7, …, one level per prime. Its partition function is exactly ζ(β), and Euler's product is just the gas factorising into independent modes. It explains why Euler products appear across thermal physics: every free Bose gas is a product over modes. The pole at β = 1 is a Hagedorn temperature.

**How the primes get in.** Euler product over all primes.

**Maths check (passes).** Z(2) from primes ≤ 10⁸ vs π²/6: computed 1.644934066, expected 1.64493406685 (relative difference 5.2e-10).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: 5 × 10<sup>−10</sup> relative error.

**Source.** Julia 1990; Spector 1990, Commun. Math. Phys. 127, 239

</details>

### Quantum chaos

<details id="zeros-gue"><summary><b>Zeta zeros behave like energy levels of chaotic quantum systems</b> · Analogy · zeros of ζ(s)</summary>

**Formula.** pair correlation 1 − (sin πu/πu)² (Montgomery 1973)

**In plain words.** The spacing of zeta's zeros matches the spacing of energy levels in heavy nuclei and chaotic quantum systems (random-matrix GUE statistics), and Gutzwiller's trace formula looks like Riemann's explicit formula with primes playing the role of periodic orbits. No physical system with the zeros as its energy levels is known (Hilbert–Pólya, Berry–Keating). Checked on this site: H5 on the Results page.

**How the primes get in.** Euler product over all primes.

**Source.** Montgomery 1973; Odlyzko 1987; Berry & Keating 1999

</details>


### Nuclei, plasma and black holes (added 10 December 2026)

<details id="nuclear-level-density"><summary><b>Level density of a hot nucleus (Bethe's Fermi-gas formula)</b> · Law · η(2) (twice: ζ(2))</summary>

**Formula.** E = a T²,  a = (π²/6) g,  ρ(E) ∝ exp(2√(aE))

**In plain words.** A heated nucleus is a gas of protons and neutrons near their Fermi level. Adding up the excitations of particles and of holes gives 2 × ∫x/(eˣ+1)dx = 2η(2) = π²/6, so the number of quantum states grows as exp(2√(aE)) with a = (π²/6) × (single-particle levels per MeV).

**How the primes get in.** euler product, prime 2 changed.

**Maths check (passes).** 2 ∫₀^∞ x/(eˣ+1) dx vs ζ(2): computed 1.64493406685, expected 1.64493406685 (relative difference 0.0e+00).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: relative error 5e-10.

**Nature check.** Gilbert & Cameron 1965; Egidy & Bucurescu 2005 (fits to neutron-resonance spacings). Measured a is about A/8 per MeV; the plain Fermi-gas g gives about A/15, so the shape of the law holds but g needs an effective mass and surface terms.

**Source.** Bethe 1936

</details>

<details id="qgp-sb"><summary><b>Pressure of the quark–gluon plasma (Stefan–Boltzmann limit, 3 light quarks)</b> · Law · ζ(4), η(4)</summary>

**Formula.** p/T⁴ = (π²/90)(16 + (7/8)·36) = 5.21

**In plain words.** Above about 155 MeV protons and neutrons melt into a plasma of quarks and gluons. If they moved freely, the pressure would be the blackbody sum over 16 gluon states and 36 quark states, the quarks counting 7/8 each: the same ζ(4) with the prime 2 changed for fermions.

**How the primes get in.** euler product, prime 2 changed.

**Maths check (passes).** ∫₀^∞ x³/(eˣ+1) dx vs (7/8)·6ζ(4): computed 5.68219697698, expected 5.68219697698 (relative difference 2.2e-16).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Borsányi et al. 2014, Phys. Lett. B 730, 99; HotQCD, Bazavov et al. 2014, Phys. Rev. D 90, 094503. Lattice QCD reaches about three quarters of this limit at two to three times the transition temperature; the rest is interaction.

**Source.** Stefan–Boltzmann counting; Collins & Perry 1975

</details>

<details id="hawking-power"><summary><b>Power radiated by a black hole as photons (Hawking, geometric-optics limit)</b> · Theory · ζ(4)</summary>

**Formula.** P = σ T_H⁴ · 27πG²M²/c⁴ = 27/(245760π) · ħc⁶/(G²M²)

**In plain words.** A black hole glows at the Hawking temperature T_H = ħc³/(8πGMk). Treating it as a blackbody of the size of its photon-capture area gives the Stefan–Boltzmann law, ζ(4) and all, and a power that grows as 1/M².

**How the primes get in.** euler product over all primes.

**Maths check (passes).** (π²/60)·27π/(8π)⁴ vs 27/(245760π): computed 3.49705685505e-05, expected 3.49705685505e-05 (relative difference 2.2e-16).

**Rebuilt from the primes.** Using every prime up to 100 million instead of the zeta value: exact to 16 digits.

**Nature check.** Page 1976, Phys. Rev. D 13, 198 (exact greybody factors). Never observed: a solar-mass black hole is at 6 × 10⁻⁸ K, colder than the microwave background. The exact greybody calculation gives a somewhat lower photon power than this blackbody estimate.

**Source.** Hawking 1974; Page 1976

</details>

## 6. What this shows, and what it does not

- **Shown:** prime products enter 21 tested or calculated laws in 13 fields, always through the same door: adding up waves turns into ζ(s), and ζ(s) is a product over primes. Fermions change only the factor for the prime 2. Lattice problems such as domino tilings bring in L-functions, products where each prime is weighted by its remainder.
- **Not shown:** that any single prime has a physical role on its own (the prime 2 for fermions is the closest case), or that the primes explain why the constants have their values. The zeta zeros look like the energy levels of chaotic quantum systems, but no physical system with them as its levels is known.
- **Honest limits:** the comparison of σ with CODATA is exact by construction since the 2019 redefinition of the SI; the physics test is the T⁴ law itself. Measurement comparisons quote the published level of agreement; we did not re-analyse those experiments.

## Sources

Planck 1900; Stefan 1879; Boltzmann 1884; Fixsen 2009 (ApJ 707, 916); PDG Review of Particle Physics; Debye 1912; Schwab et al. 2000 (Nature 404, 974); Jezouin et al. 2013 (Science 342, 601); Kittel, *Introduction to Solid State Physics*, ch. 6; Bennett et al. 2021 (JCAP 04, 073); Einstein 1925; Ensher et al. 1996 (PRL 77, 4984); Gerbier et al. 2004 (PRL 92, 030405); Bardeen, Cooper & Schrieffer 1957; Gor'kov 1959; Carbotte 1990 (Rev. Mod. Phys. 62, 1027); Tinkham, *Introduction to Superconductivity*; Casimir 1948; Lamoreaux 1997 (PRL 78, 5); Mohideen & Roy 1998 (PRL 81, 4549); Bressi et al. 2002 (PRL 88, 041804); Sushkov et al. 2011 (Nature Phys. 7, 230); Petermann 1957; Sommerfield 1957; Laporta & Remiddi 1996 (Phys. Lett. B 379, 283); Fan et al. 2023 (PRL 130, 071801); van Ritbergen, Vermaseren & Larin 1997 (Phys. Lett. B 400, 379); Kasteleyn 1961; Temperley & Fisher 1961; Polchinski, *String Theory*; Julia 1990; Spector 1990 (Commun. Math. Phys. 127, 239); Montgomery 1973; Odlyzko 1987; Berry & Keating 1999. Bethe 1936; Gilbert & Cameron 1965; Collins & Perry 1975; Borsányi et al. 2014; Bazavov et al. 2014; Hawking 1974; Page 1976.
