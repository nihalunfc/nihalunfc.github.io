---
title: "Constants map (interactive)"
summary: "Explore phase 6 yourself: 51 mathematical and physical constants and the 63 links between them, colour-coded as theorem, law, condition or numerology. Click any constant or line for a plain explanation and the numbers behind it, trace every route from the primes into physics, and move energy, temperature and distance sliders to watch 'constants' like 1/137 change."
status: Live
order: 6.6
theme: primes
date: 2026-12-06T15:38:00-05:00
updated: 2026-12-10T04:05:00-05:00
links:
  - { label: "The full study: Constants and primes", href: "/n-prime/constants/" }
  - { label: "Where ζ and the primes enter physics", href: "/n-prime/zeta-physics/" }
  - { label: "Map data (JSON)", href: "/n-prime/constants-map/map-data.json" }
  - { label: "Code: nprime constmap (MIT)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/constmap.py" }
parts:
  - { name: "Network of 51 constants and 63 typed links", done: true }
  - { name: "Plain explanation and the measured numbers for every circle and line", done: true }
  - { name: "Filters by link type and constant type; search; trace the prime routes", done: true }
  - { name: "Conditions: energy (running couplings), temperature, Casimir plate gap", done: true }
  - { name: "Key entries from the ζ-in-physics catalogue (track K5) folded in", done: true }
  - { name: "The rest of the K5 catalogue, and sums/nested formulas (K3) when they land", done: true, note: "Eight more constants and 13 links from the catalogue (ζ(5), heat capacity of metals, the 7/8 fermion rule, entropy per photon, the string dimension, the primon gas, zeta zeros, Wien's peak as a control). The sums search found no new link to add" }
---
<link rel="stylesheet" href="/n-prime/constants-map/map.css">

This is the map from [Constants and primes](/n-prime/constants/), made explorable. Everything runs on your device. **Click a circle** to see what the constant is, whether the primes take part, every link it has, and how the formula search treated it. **Click a line** to see what kind of link it is and the evidence: for links through the primes, how close the product gets with every prime up to 100 million.

<div id="ncm" data-src="/n-prime/constants-map/map-data.json"></div>

<script src="/n-prime/constants-map/map.js" defer></script>

## The five kinds of line

| Line | Means | Example |
|---|---|---|
| Cream, thick | **Theorem through the primes**: a product or sum over all the primes equals the constant, proven | ∏ p²/(p² − 1) = π²/6 |
| Blue | **Theorem**: a proven identity that needs no primes | *e*<sup>iπ</sup> = −1 |
| Green | **Law of physics** or definition, tested by experiment | the electron's magnetism contains ζ(3) |
| Orange | **Condition**: the value depends on it | 1/α is 137 at low energy, about 128 at 91 GeV |
| Red, dashed | **Numerology**: a formula that matches by luck | 6π⁵ for the proton/electron mass ratio |

## Things to try

1. **Press "Trace the prime routes".** Everything still lit can be reached from the primes by theorems and laws alone. You will see the primes reach measured physics in ten places: through ζ(3) (the electron's magnetism, the photons left over from the Big Bang, superconductors, and how the strong force runs), ζ(4) (how brightly hot things glow, and the heat capacity of crystals), ζ(2) (heat flow in metals and nanowires), ζ(3/2) (Bose–Einstein condensates) and the Casimir effect. The measured constants themselves, such as 1/137 or the proton/electron mass ratio, stay dark.
2. **Switch off "Law of physics".** The primes are cut off from physics entirely: the only links left between maths and measured constants are red.
3. **Drag the energy slider to the right.** The fine-structure constant, the strong force and the mixing angle all change, and the three forces approach each other near 10¹⁴ GeV without quite meeting. This is why "137" is only true under stated conditions.
4. **Open the Koide link** between the muon and tau. It is the one numerology on the map that still fits today's measurements (0.9σ), which is exactly why it is shown with its warning: it was found by searching, and no theory predicts it yet.

## How the map is made

The constants, values and test results come from `nprime constants` (CODATA 2022, PDG 2024, primes to 10⁸). `nprime constmap` adds the links and explanations and writes [map-data.json](/n-prime/constants-map/map-data.json). The thermal and Casimir values use the SI-exact *k*, *h* and *c*. The energy panel uses the same one-loop running as figure 6 of the study: leading-log QED below 91 GeV, and the MS-bar Standard Model couplings above it, which is why 1/α steps from 128.4 to 128.0 at the Z boson mass (two definitions, not a jump in nature). The strong force is shown only above 1 GeV: below that, quarks are confined and the formula no longer applies. Gravity's strength between two particles of energy *E* is (*E*/*E*<sub>Planck</sub>)².

**Where it breaks.** A map can only show links someone has found: a missing line means "no link known", not "no link exists". The layout is hand-made, so distance on the screen means nothing.
