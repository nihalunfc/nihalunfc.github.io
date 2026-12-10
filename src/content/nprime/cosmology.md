---
title: "Einstein's constant, Boltzmann's entropy and the cosmic horizon"
summary: "Study C1: is Einstein's cosmological constant really constant, can entropy-based dark energy fix the Hubble tension, and how far is the universe from Boltzmann's maximum entropy? Six dark-energy models fitted to 1,701 supernovae (Pantheon+), DESI's 2025 BAO and Planck, in seven data combinations; then each fitted universe followed into the future. Evolving dark energy at 2.2σ, holographic dark energy ruled out, the Hubble tension intact in every model, and the Boltzmann-brain question decided only by extrapolation. Paper v1.0 (PDF and LaTeX)."
status: In progress
order: 6.83
theme: physics
date: 2026-12-07T16:20:00-05:00
updated: 2026-12-10T04:00:00-05:00
links:
  - { label: "Paper v2.1 (PDF, draft)", href: "/downloads/science/n-prime/Einstein-Boltzmann-Horizon-Paper-v2.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Einstein-Boltzmann-Horizon-Paper-v2.1-source.tar.gz" }
  - { label: "Cite this paper (Publications)", href: "/publications/" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/COSMOLOGY.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/cosmology/results.json" }
  - { label: "Study C2: the universe as an entropy optimisation", href: "/n-prime/entropy-optimisation/" }
  - { label: "Entropy-based time (study T1b)", href: "/n-prime/entropic-time/" }
  - { label: "Time, entropy and observation (study T1)", href: "/n-prime/time-entropy/" }
parts:
  - { name: "Public data: Pantheon+SH0ES (full covariance), DESI DR2 BAO, Planck 2018 priors, BBN", done: true }
  - { name: "Code checked against Planck 2018 (sound horizon 144.44 vs 144.43 Mpc)", done: true }
  - { name: "Six models × seven data combinations, 42 MCMC chains", done: true }
  - { name: "Hubble tension, model by model", done: true }
  - { name: "Boltzmann's ledger, second law, futures, Boltzmann brains", done: true }
  - { name: "Negative results recorded", done: true }
  - { name: "Paper v1.0 (arXiv-ready LaTeX)", done: true }
  - { name: "Growth-of-structure data (fσ8)", done: true }
  - { name: "Full Planck likelihood", done: false, state: limit, note: "The likelihood code and its data come from the Planck Legacy Archive, which the computing environment used for this study cannot reach. The fits use Planck's compressed distance priors, which carry most of the information for expansion-history models" }
  - { name: "arXiv submission (astro-ph.CO)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
versions:
  - version: "1.1"
    time: 2026-12-07T18:34:00-05:00
    pdf: /downloads/science/n-prime/Einstein-Boltzmann-Horizon-Paper-v1.1.pdf
    changes:
      - "Fits unchanged (full rerun reproduces them). HDE's future stated as a shrinking horizon area under the horizon-only second law; de Sitter fluctuation odds labelled as Penrose-style; matter entropy is for the observable universe; Barrow's range '>10σ' as a Gaussian extrapolation, with Hsu (2004). 7 pages. Part of the verification pass of 7 December 2026 (see /n-prime/verification-physics/)."
      - "PDF SHA-256 4aa511f3aeaa3442a275b23ca0ce0543dd26e5ad21eb34ab5e2f82c718e053d6"
      - "Source bundle SHA-256 ad7504106221c6cd04b0c6285be5fcf4d8dbd0f7475b83e659c97d94c6593108"
  - version: "1.0"
    time: 2026-12-07T16:20:00-05:00
    pdf: /downloads/science/n-prime/Einstein-Boltzmann-Horizon-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: Einstein's constant, Boltzmann's entropy and the cosmic horizon: six dark-energy models against DESI DR2, Pantheon+ and Planck. 7 pages."
      - "PDF SHA-256 d5291218b1ea8215393200c4cca723a4e4568402f9eda2d595cd38f532392e82"
      - "Source bundle SHA-256 32a3a20baab7a9e7a681d9c86ab6d22888d9d650abc27dd450bb0f491bb40c87"
---
**Study C1 of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. This study leaves the primes for the largest system there is, the universe, and asks the two questions that Einstein and Boltzmann left open. It follows on from [entropy-based time](/n-prime/entropic-time/), where time is counted by entropy: the cosmic horizon is the biggest entropy counter of all.

Every claim carries a label: **Proven** (a mathematical identity), **Established** (textbook physics or a published measurement we reproduce), **Measured** (our own fit to public data), **Model** (true inside a stated model) or **Speculative**.

## The two puzzles in plain words

**Einstein's constant.** In 1917 Einstein added a constant Λ to his equations. Today Λ is the simplest explanation of why the expansion of the universe is speeding up. But two things are odd. Its size is about 10⁻¹²² in natural (Planck) units, absurdly small. And in 2025 the DESI survey, which maps millions of galaxies, found hints that the "dark energy" behind Λ might be changing with time. A related puzzle, the **Hubble tension**: the expansion rate today (H0) measured with nearby exploding stars is about 73 km/s per megaparsec, while the early-universe route gives about 68. Both can't be right.

**Boltzmann's entropy.** Entropy counts how many ways a system can be arranged. Boltzmann saw that entropy grows, and that the universe must therefore have started in a very special, low-entropy state (the *past hypothesis*). The edge of what we can ever see, the cosmic horizon, also has an entropy, given by its area (Bekenstein and Hawking). If the universe ends as a quiet, constant-Λ "de Sitter" space, that entropy reaches a maximum, and over unimaginably long times random fluctuations could even assemble lone observers, the famous **Boltzmann brains**.

## What we did

We fitted six models of dark energy to real public data, in seven combinations of data sets, and then followed every fitted universe forward in time to see what happens to the entropy of its horizon.

- **Data.** 1,701 supernovae from Pantheon+SH0ES with their full error matrix; DESI's 2025 measurements of the baryon "ruler" at seven distances (BAO); the Planck satellite's summary of the cosmic microwave background (CMB); the primordial-element (BBN) value of the baryon density. Nothing large is stored: the supernova file is downloaded when the code runs.
- **Models.** Einstein's Λ (ΛCDM); dark energy with a constant pressure ratio w (wCDM); w changing with time as DESI uses it (w0wa); **holographic dark energy**, where dark energy is set by the entropy bound of the horizon (Li 2004); **Tsallis/Barrow horizon entropy**, where the horizon entropy grows like area^δ; and a Λ that **switches sign** in the past (ΛsCDM), proposed for the Hubble tension.
- **Checks.** The code reproduces Planck's own numbers: sound horizon 144.44 Mpc (Planck 144.43), and a CMB-only fit returns Ω_m = 0.316, h = 0.674 (Planck 0.315, 0.674). Every extended model reduces exactly to Λ at its Λ point.

## Result 1. Is Einstein's constant constant? Not decided, but the hint is real (Measured)

![Two clouds of posterior samples in the plane of w0 (horizontal) and wa (vertical). The blue cloud (BAO + CMB) and the orange cloud (BAO + CMB + supernovae) both sit away from the white star at w0 = −1, wa = 0, which is Einstein's Λ; the orange cloud is centred near w0 = −0.85, wa = −0.56.](/n-prime/cosmology/cs03_w0wa.jpg)

The table shows how much better (negative) or worse (positive) each model fits than Einstein's Λ: Δχ², with ΔAIC, which charges each extra parameter, in brackets.

| Data | ΛCDM | wCDM | w0waCDM | HDE (Li) | Tsallis/Barrow | ΛsCDM |
|---|---|---|---|---|---|---|
| BAO+BBN | χ² 10.3 | -1.3 (+0.7) | -4.7 (-0.7) | -0.3 (+1.7) | -0.9 (+1.1) | +0.0 (+2.0) |
| BAO+CMB | χ² 14.6 | -0.6 (+1.4) | -7.8 (-3.8) | +22.4 (+24.4) | -1.2 (+0.8) | -3.6 (-1.6) |
| CMB+SN | χ² 1403.5 | -0.7 (+1.3) | -0.9 (+3.1) | +1.5 (+3.5) | -0.7 (+1.3) | +0.5 (+2.5) |
| BAO+BBN+SN | χ² 1416.2 | -4.7 (-2.7) | -4.9 (-0.9) | -3.5 (-1.5) | -4.1 (-2.1) | +0.0 (+2.0) |
| BAO+CMB+SN | χ² 1420.2 | -0.7 (+1.3) | -7.3 (-3.3) | +47.1 (+49.1) | -0.0 (+2.0) | -3.9 (-1.9) |
| BAO+CMB+SN+SH0ES | χ² 1498.0 | -1.3 (+0.7) | -8.9 (-4.9) | +52.0 (+54.0) | -3.1 (-1.1) | -7.9 (-5.9) |
| SN+SH0ES | χ² 1452.0 | -0.3 (+1.7) | -0.3 (+3.7) | -0.3 (+1.7) | -0.3 (+1.7) | -2.7 (-0.7) |

- **Evolving dark energy (w0wa) is preferred at about 2.2σ** when DESI's BAO meet the CMB: w0 = −0.85 ± 0.06, wa = −0.56 ± 0.21. Without BAO the preference disappears. This reproduces DESI's finding with our own code.
- **Holographic dark energy is ruled out** (Δχ² = +47). The best-known entropy-based model of dark energy cannot fit BAO and the CMB together.
- **Tsallis/Barrow horizon entropy returns δ = 1.99 ± 0.05**, exactly the value where the model *is* Einstein's Λ. Barrow's range (δ ≤ 1.5) lies more than 10σ away with this horizon choice (Gaussian extrapolation). With δ = 1 this is the original holographic proposal with the Hubble cutoff, already known not to accelerate (Hsu 2004).
- **Sign-switching Λ** fits a little better (switch at z = 3.0 ± 0.4) but does not change H0.

## Result 2. The Hubble tension survives every model (Measured, a negative result)

![For each of six models, three H0 measurements: supernovae calibrated with Cepheids (red, near 73.5), BAO + CMB (blue) and BAO + CMB + supernovae (orange, near 68). The red points sit far to the right of the orange ones in every row, with tensions of 4.7 to 5.1 sigma written at the right.](/n-prime/cosmology/cs04_hubble_tension.jpg)

| Data | ΛCDM | wCDM | w0waCDM | HDE (Li) | Tsallis/Barrow | ΛsCDM |
|---|---|---|---|---|---|---|
| BAO+BBN | 68.5 ± 0.5 | 66.3 ± 2.1 | 64.1 ± 2.0 | 64.4 ± 2.4 | 66.7 ± 2.4 | 68.5 ± 0.5 |
| BAO+CMB | 68.4 ± 0.3 | 69.1 ± 0.9 | 63.5 ± 1.8 | 72.7 ± 1.3 | 69.2 ± 0.8 | 68.7 ± 0.3 |
| CMB+SN | 67.1 ± 0.5 | 66.6 ± 0.8 | 67.2 ± 1.3 | 64.7 ± 0.7 | 66.6 ± 0.9 | 67.9 ± 0.8 |
| BAO+BBN+SN | 68.5 ± 0.5 | 66.5 ± 1.2 | 66.8 ± 1.8 | 63.8 ± 1.2 | 66.0 ± 1.6 | 68.5 ± 0.6 |
| BAO+CMB+SN | 68.3 ± 0.3 | 67.9 ± 0.6 | 67.6 ± 0.6 | 67.9 ± 0.6 | 68.3 ± 0.6 | 68.6 ± 0.3 |
| BAO+CMB+SN+SH0ES | 68.8 ± 0.3 | 69.3 ± 0.5 | 69.0 ± 0.5 | 69.3 ± 0.5 | 69.5 ± 0.5 | 69.1 ± 0.3 |
| SN+SH0ES | 73.6 ± 1.0 | 73.5 ± 1.0 | 73.2 ± 1.0 | 73.4 ± 1.0 | 73.7 ± 1.0 | 73.5 ± 1.0 |
| tension SH0ES vs BAO+CMB+SN | 5.1σ | 4.8σ | 4.7σ | 4.8σ | 4.7σ | 4.8σ |

Changing dark energy late in cosmic history does not close the gap: **4.7 to 5.1σ in all six models**. Holographic dark energy can reach 72.7 from BAO + CMB, but only by fitting those data badly. The fix, if there is one, has to change the early universe (the size of the sound horizon), not dark energy today.

## Result 3. Boltzmann's ledger (Established numbers, our fit)

![Horizontal bars of entropy on a log scale: stars 10^78.5, relic neutrinos and CMB photons 10^88.3, stellar black holes 10^97.8, supermassive black holes 10^104.5, the Hubble horizon today 10^122.3 and the de Sitter maximum 10^122.5.](/n-prime/cosmology/cs06_entropy_ledger.jpg)

- Einstein's Λ in Planck units: **Λ L_P² = (2.981 ± 0.044) × 10⁻¹²²**.
- Entropy of the horizon today: 2.20 × 10¹²² (in units of Boltzmann's constant). Final de Sitter maximum: 3.16 × 10¹²².
- **Identity (Proven, inside ΛCDM): S(today) / S(max) = Ω_Λ = 0.697.** The horizon has already used 70% of its final entropy.
- Everything inside the horizon, mostly supermassive black holes: 3.1 × 10¹⁰⁴, about 10¹⁸ times less.
- **Past hypothesis.** The chance of fluctuating from maximum entropy into a universe like ours is about 10^(−1.37 × 10¹²²), a Penrose-style number that uses the de Sitter entropy measured today in place of Penrose's black-hole bound.
- The horizon-entropy "clock" ticks at 4.4 × 10¹⁰⁴ units per second today.

## Result 4. The second law and the futures of each fitted universe (Measured + Model)

![Left: log10 of horizon entropy against cosmic time for the fitted models. Λ (white) and Tsallis/Barrow (purple) rise to the de Sitter maximum; the two DESI-style w0wa curves (orange, yellow) keep rising; wCDM (green) rises slowly; holographic dark energy (blue) peaks shortly after today and then falls steeply. Right: the deceleration parameter q against the scale factor; the dashed line q = −1 is the second-law boundary, and only the holographic curve crosses below it, settling at −1.39.](/n-prime/cosmology/cs05_entropy_clock.jpg)

The horizon's entropy grows as long as the deceleration parameter stays above −1. We checked 300 samples of every model:

- **In the past, every model obeys the second law (100% of samples).** Even DESI's w0wa does: its dark energy alone is "phantom" (w < −1) before about z = 0.4, but matter keeps the total above the line. The phantom phase is hidden from the second law.
- **In the future they part ways.** Λ and Tsallis/Barrow settle at the de Sitter maximum. DESI-style w0wa fits never stop growing (99.7% of samples, whichever way the formula is extended). **Holographic dark energy is phantom: its horizon entropy falls and it ends in a Big Rip 47 (+8/−6) billion years from now.**

**Unexpected (flagged):** the one model built from the horizon-entropy bound is the one whose horizon area shrinks in the future, breaking the horizon-only second law used here, on top of being ruled out by the data. Whether the phantom fluid's own entropy restores a generalised second law is debated, so this is stated for the horizon, not for total entropy.

## Result 5. Boltzmann brains depend on an extrapolation (Model)

Boltzmann brains need an eternal de Sitter universe with a fixed, finite entropy and a small but non-zero temperature. Λ and Tsallis/Barrow fits have one. DESI-preferred fits do not: their horizon keeps growing and their temperature falls to zero, so random fluctuations stop. The holographic fit rips first. **So today's 2.2σ preference for evolving dark energy leans towards a universe without Boltzmann brains, but only by extending w(a) far beyond any data.** We record it as a statement about models, not a measurement.

## Result 6. The size of Λ (Established + Model)

- The holographic bound (Cohen, Kaplan, Nelson 1999) gets the order of magnitude right, but only by restating that dark energy today is comparable to the critical density.
- **Padmanabhan's CosMIn** formula predicts Λ from the information content of the universe. With our measured Λ and his μ = 1, inflation must have happened at 1.12 × 10¹⁵ GeV, which means primordial gravitational waves with a tensor-to-scalar ratio **r ≈ 1.5 × 10⁻⁶**. **Testable:** any detection of r above about 10⁻³ by the next CMB missions would rule this version out.

## Result 7. Entropic time and the cosmic clock (Model / Speculative)

In [entropy-based time](/n-prime/entropic-time/), time is the count of irreversible records, and it stops when entropy stops growing (development D6, heat death). With the horizon as the cosmic record:

- **Einstein's Λ:** the clock is 70% of the way through, and its remaining 30% is spent within a few Hubble times. Entropic time effectively freezes, as D6 proposed.
- **DESI's w0wa:** the clock never saturates; entropic time runs forever.
- **Phantom futures (holographic):** the clock would run backwards before the rip, which this view treats as a further argument against phantom energy.

## Result 8. Growth of structure does not separate the models (Measured, 10 December 2026)

The expansion fits above say nothing about how fast matter clumps. The six SDSS-family measurements of the growth rate fσ8 (MGS, two BOSS bins, eBOSS LRG, ELG and quasars, as quoted in the SDSS final cosmology paper, redshifts 0.15 to 1.48) were compared with each model's linear growth, with the expansion fixed at its BAO + CMB + SN best fit and σ8 as the only free number.

| Model | σ8 from growth | χ² (5 degrees of freedom) |
|---|---|---|
| ΛCDM | 0.835 ± 0.037 | 6.9 |
| w0waCDM | 0.836 ± 0.037 | 6.8 |
| wCDM | 0.838 ± 0.037 | 6.9 |
| Tsallis HDE | 0.836 ± 0.037 | 6.9 |
| Λ sign switch | 0.834 ± 0.037 | 6.9 |
| Li HDE | 0.840 ± 0.037 | 7.2 |

All six fit equally well (Δχ² below 0.5), so today's growth data cannot tell evolving dark energy from Einstein's constant. For ΛCDM the growth value of σ8 agrees with Planck's 0.811 ± 0.006 to 0.7 standard deviations, so these six points show no S8 tension of their own. The two BOSS bins overlap and their correlation is ignored, which makes the errors slightly optimistic. *(Measured; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/C1_growth.json); data from the public growth_review compilation.)*

## What gave nothing (recorded on purpose)

1. **Padmanabhan's "emergence of cosmic space"** gives exactly Einstein's equations for the expansion, so distance data cannot test it. (Proven.)
2. **A "relax to maximum entropy" law** for the horizon is not new: Einstein's Λ with matter already obeys one exactly. (Proven.)
3. **No late-time model** brings the Hubble tension below 4.7σ.
4. **Holographic dark energy** is excluded; **Tsallis/Barrow** survives only as Λ itself.
5. **Sign-switching Λ** helps the fit a little and H0 not at all.

## Limits

We use Planck's compressed summary rather than its full likelihood, a fitting formula for the BAO ruler, and flat universes only. Growth data enter only through Result 8. The full Planck likelihood needs the Planck Legacy Archive, which the computing environment used here cannot reach.

## Paper

**v1.0, 7 pages, arXiv-ready LaTeX:** *Einstein's constant, Boltzmann's entropy and the cosmic horizon: six dark-energy models against DESI DR2, Pantheon+ and Planck.* [PDF](/downloads/science/n-prime/Einstein-Boltzmann-Horizon-Paper-v1.0.pdf) · [LaTeX source](/downloads/science/n-prime/Einstein-Boltzmann-Horizon-Paper-v1.0-source.tar.gz). Proposed categories: astro-ph.CO (primary), gr-qc. Listed on [Publications](/publications/) as a draft.

Reproduce everything: `pip install -e .` in [nprime](https://github.com/nihalunfc/nprime), then `nprime cosmo --out cosmo/` (about 10 minutes on four cores).
