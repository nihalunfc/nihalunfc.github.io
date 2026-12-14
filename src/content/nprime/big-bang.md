---
title: "The Big Bang as the zero of the count: an entropy–time account of the cosmos"
summary: "The time–entropy theory applied to the whole universe: the origin, expansion, dark energy, dark matter and the cosmic microwave background, rewritten in terms of distinguishable instants and entropy, then put through six pre-registered tests on DESI DR2, Planck, Pantheon+, DES-Y5, SPARC and COBE/FIRAS. Two tests pass, one is strained, one is a non-detection and one fails outright. Galaxies split into a pass and a fail."
status: Live
order: 6.87
theme: physics
date: 2026-12-14T15:50:00-05:00
updated: 2026-12-14T16:26:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Big-Bang-Zero-Of-The-Count-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Big-Bang-Zero-Of-The-Count-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BIGBANG_PREREG.md" }
  - { label: "Code: nprime bigbang (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/bigbang.py" }
  - { label: "Every number (JSON)", href: "/n-prime/big-bang/results.json" }
  - { label: "Does motion make time? (origin of time)", href: "/n-prime/origin-of-time/" }
  - { label: "Cosmology study (Einstein, Boltzmann)", href: "/n-prime/cosmology/" }
  - { label: "The universe as entropy optimisation", href: "/n-prime/entropy-optimisation/" }
  - { label: "Density is not order", href: "/n-prime/singularity/" }
  - { label: "Flagship: how much time is there?", href: "/n-prime/quantity-of-time/" }
versions:
  - version: "1.0"
    time: 2026-12-14T15:50:00-05:00
    pdf: /downloads/science/n-prime/Big-Bang-Zero-Of-The-Count-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): the account, the time count of the universe, six pre-registered tests, forecasts."
      - "PDF SHA-256 5846d9b26f875f221ede4ec93bd0de50ddc4ee52ddc7b9a9341deb1a95f0e2a5"
      - "Source bundle SHA-256 ba5c7df44fbff8e665a9918e370be641fc7d1476fbeb34f2afea3dd995bdb0c9"
parts:
  - { name: "Six tests registered before any fit (3:10 PM ET)", done: true }
  - { name: "Origin: the time count of the universe, finite both ways", done: true }
  - { name: "Expansion: horizon second law on DESI DR2 + Planck + supernovae", done: true }
  - { name: "Dark energy: never-phantom rule and entropic relaxation model", done: true }
  - { name: "Dark matter: galaxy acceleration scale and CMB peaks without dark matter", done: true }
  - { name: "CMB: is the first record kept? (FIRAS)", done: true }
  - { name: "Rerun from scratch and double-check: every fit, χ² and verdict reproduced", done: true }
  - { name: "Origin test on CMB maps (no records from before the Big Bang)", done: false, state: limit, note: "Needs the full Planck maps (gigabytes, host not reachable from the sandbox); published Hawking-point analyses are cited instead" }
  - { name: "Forecasts: DESI DR3 / Euclid phantom test, a0 at high redshift", done: false, state: waiting, note: "Waits on data not yet released" }
---
**Nihal Vellaramkallingal Sulaiman.** 14 December 2026, 3:50 PM ET. It builds on the count of distinguishable instants `$N_T = e^{I(t;X_t)}$` from the [flagship paper](/n-prime/quantity-of-time/), the finite entropic past from [Does motion make time?](/n-prime/origin-of-time/), and the fits from the [cosmology](/n-prime/cosmology/) and [entropy optimisation](/n-prime/entropy-optimisation/) studies.

**The question.** Can the Big Bang, the expansion of the universe, dark energy, dark matter and the cosmic microwave background be retold in terms of time as a count of distinguishable instants and entropy as its direction? And does that retelling survive real data?

## The account in plain words

| Piece | Standard story | Entropy–time account | Status |
|---|---|---|---|
| **Origin** | Everything starts at t = 0 | The Big Bang is the entropy minimum and the **zero of the count of instants**. "Before" can have motion but no records, so it adds no instants. Two arrows of time point away from it (Janus point). | Model / speculative |
| **Expansion** | Driven by the contents (Friedmann) | The horizon's entropy climbing toward its final maximum. The weak rule says the horizon entropy never falls; the strong rule says no component is ever "phantom". | Established (weak) / model (strong) |
| **Dark energy** | A constant Λ, or evolving | Λ is the entropy budget of the final state, 3.3 × 10¹²² k_B. Any change is the vacuum **relaxing** toward it, so dark energy can only fade, never grow. | Model |
| **Dark matter** | Unknown particles | Two readings were tested: horizon (entropic) gravity, or real matter. The data decided: **real matter**, at least by the time the CMB was released. | Tested |
| **CMB** | Leftover light | The **first permanent record** of the universe and its largest entropy store, 1.6 × 10⁸⁸ k_B in today's Hubble volume. A kept record must stay adiabatic. | Model, tested |

## How much time has the universe had?

![Where the universe's instants are](/n-prime/big-bang/bb1_time_count.png)

Take the CMB photons inside the Hubble volume as the universe's thermometer. With `$N$` photons, its temperature can be read to `$1/\sqrt{N}$`, which is the counter law of the time–entropy theory. Counting distinguishable instants along the cooling gives:

- **About 1.7 × 10⁴⁴ instants since the Big Bang**, against about 8 × 10⁶⁰ Planck times of duration.
- The count **converges at the Big Bang** (proven for the radiation era, where `$\sqrt{N}\propto a^{3/2}$`). It comes out the same whether you start at the Planck temperature or at the end of nucleosynthesis. Only 0.37% of the instants came before the CMB was released. The origin is a finite number of instants away.
- The count also **converges in the future** (dark energy thins the photons in each Hubble volume as `$a^{-3}$`). The whole future adds only 5.4 × 10⁴³ instants, so **about 76% of all the instants this thermometer will ever count have already happened**.

This is a model built on one thermometer: stars, structure and horizons are other clocks. It gives the phrase "time began with the Big Bang" an exact meaning: the count of instants starts there, while motion and duration need not.

## Six pre-registered tests

The tests and their pass bars were [committed before any fit was run](https://github.com/nihalunfc/nprime/blob/main/docs/research/BIGBANG_PREREG.md). A second full run of the whole pipeline reproduced every best fit, every χ² and all six verdicts exactly ([check](https://github.com/nihalunfc/nprime/blob/main/docs/results/BB1_rerun_check.json)).

| Test | What it asks | Data | Result | Verdict |
|---|---|---|---|---|
| T1 | Does H ever grow (horizon entropy falling)? | DESI DR2 BAO, Planck priors, Pantheon+, DES-Y5 | H rises in 0, 0 and 2 of 600 posterior samples (looking ahead to 100× today's size) | **holds** |
| T2 | Does the data need a phantom phase? | same | best never-phantom model worse by Δχ² = 7.8 (BAO+CMB), 5.7 (+Pantheon+), 7.8 (+DES-Y5) (pass < 4, fail ≥ 9) | **strained** |
| T3 | Is the vacuum relaxing (new erde model)? | same | not detected; today –1 ≤ w ≤ −0.972 (95%) | **null** |
| T4 | Galaxy acceleration scale = horizon scale cH₀/2π? | SPARC, 2693 points | fitted a₀ = (1.152 ± 0.019) × 10⁻¹⁰ m/s², 1.11× (H₀ = 67.4) and 1.02× (H₀ = 73) the prediction | **pass** |
| T4b | Verlinde's emergent-gravity scale cH₀/6? | same | 0.70× the prediction | **fail** |
| T5 | Can the CMB peaks be fitted with no dark matter? | Planck 2018 TT, 83 bins | Δχ² = 42,380 (χ² 42,458 against 78 with dark matter) | **fail** |
| T6 | Is the first record kept (no entropy added to the CMB)? | COBE/FIRAS | μ = (−3.2 ± 6.3) × 10⁻⁵, y = (3.0 ± 6.6) × 10⁻⁶; entropy added < 8.3 × 10⁻⁵ | **pass** |

![Dark energy tests](/n-prime/big-bang/bb1_dark_energy.png)

**Dark energy is where the account is under the most pressure.** The free fits (w₀w_a) reproduce the published DESI and DES numbers. With DES-Y5 after the Dovekie recalibration I get w₀ = −0.819 ± 0.059 and w_a = −0.65 ± 0.24, against the published −0.803 ± 0.054 and −0.72 ± 0.21. These fits want dark energy that was "phantom" (growing) before about z = 0.5. A dark energy that only ever fades fits worse by Δχ² of about 6 to 8. That is not a failure at the registered bar, but it is the main tension. Two caveats: the phantom phase can be an artefact of the w₀w_a form (thawing quintessence in a slightly curved universe fits about as well, Dinda & Maartens 2025), and recalibrating DES already cut the signal from 4.2σ to 3.2σ.

![Galaxy acceleration scale](/n-prime/big-bang/bb1_rar.png)

**Dark matter: galaxies pass, the early universe fails.** The acceleration scale at which galaxies stop following Newton matches the de Sitter horizon value cH₀/2π to within 2–11%. This is Milgrom's long-known coincidence, reproduced here, not a new discovery. Verlinde's point-mass form of emergent gravity misses by 30%, in line with Lelli et al. 2017.

![CMB peaks with and without dark matter](/n-prime/big-bang/bb1_cmb_peaks.png)

The CMB settles it. With only ordinary matter, neutrinos and Λ, no choice of parameters reproduces the third peak and the damping tail. So in this account dark matter has to be real matter by the time the CMB was released. Horizon (entropic) gravity cannot stand in for it there.

![FIRAS](/n-prime/big-bang/bb1_firas.png)

**The first record is kept.** The CMB is a black body at 2.72502 K, with no measurable distortion. At most 8.3 × 10⁻⁵ of its entropy can have been added since it thermalised.

## The rewritten story

1. **Origin.** The universe begins at its lowest entropy, the most ordered state known (32.5 decades below its own horizon bound, from [density is not order](/n-prime/singularity/)). That state is the zero of the count of instants. Whatever "before" means, it leaves no record and adds no instants.
2. **Expansion.** Expansion is the horizon's entropy climbing. The flat Friedmann equations are a replicator flow toward the de Sitter state ([entropy optimisation](/n-prime/entropy-optimisation/)). The rule "the horizon entropy never falls" holds in all the data.
3. **Dark energy** is the size of the final entropy budget. The account predicts that dark energy can only fade. Current data lean the other way at about 2σ.
4. **Dark matter** is matter. The horizon may still set the scale at which galaxies depart from Newton, but it cannot replace dark matter in the early universe.
5. **The CMB** is the universe's first record. It has been kept perfectly, and about three quarters of the instants the photon thermometer will ever count have already been used.

## Forecasts registered here

- **DESI DR3 / Euclid:** if every never-phantom dark energy fits worse than the best model by Δχ² ≥ 9, the strong rule fails. The account would then need dark matter and dark energy to exchange energy.
- **High-redshift galaxies (speculative):** if a₀ is the horizon scale, it grows with H(z). That makes a₀ 1.8× larger at z = 1 and 3.0× at z = 2, so galaxies there should rotate 0.06 and 0.12 dex faster at the same baryonic mass. JWST and ALMA can check this.
- **Spectral distortion:** no μ beyond the standard ~2 × 10⁻⁸.
- **No pre-Big-Bang records:** no Hawking points in the CMB, as conformal cyclic cosmology predicts there should be. Existing re-analyses found none (Jow & Scott 2020).

## Credits and prior work

Expansion as the drive toward holographic equipartition: Padmanabhan (2012). Thermodynamics of spacetime: Jacobson (1995). Entropic and emergent gravity: Verlinde (2011, 2016). Horizon generalised second law: Davies (1987). Janus point: Barbour, Koslowski & Mercati (2014); Carroll & Chen (2004). Conformal cyclic cosmology: Penrose. Holographic dark energy: Li (2004), which the [cosmology study](/n-prime/cosmology/) found excluded. Running vacuum: Solà. The galaxy scale a₀ ≈ cH₀/2π: Milgrom (1983). The sibling [DEAD model](/n-prime/dead-model/) reads expansion as selection among places (a Price equation for local expansion rates). What is new here: the time count of the universe and its finiteness in both directions, the Big Bang as the zero of the count, the entropic relaxation bound, and the six tests run together on one pipeline.
