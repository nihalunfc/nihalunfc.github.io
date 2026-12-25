---
title: "The universe as an entropy optimisation"
summary: "Study C2. Can the Big Bang be described in entropy, as the most structured state, and cosmic history as an optimisation toward equilibrium? For a flat universe the answer is exact: the Friedmann equations are a replicator equation, so the expansion is steepest ascent in information geometry, and the horizon's entropy deficit is a Kullback–Leibler divergence. Tested on DESI DR2, Pantheon+ and Planck posteriors with Fisher's theorem, a Price-equation split, PCA and diffusion maps. With supernovae the measured history follows the gradient; DESI BAO alone hints it stopped. Paper draft v0.1."
status: In progress
order: 6.84
theme: physics
date: 2026-12-08T00:35:00-05:00
links:
  - { label: "Paper draft v0.1 (PDF)", href: "/downloads/science/n-prime/Entropy-Optimisation-Paper-v0.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Entropy-Optimisation-Paper-v0.1-source.tar.gz" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ENTROPY_OPTIMISATION.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/entropy-optimisation/results.json" }
  - { label: "Cosmology study C1 (the fits used here)", href: "/n-prime/cosmology/" }
  - { label: "Does motion make time? (before the Big Bang)", href: "/n-prime/origin-of-time/" }
  - { label: "Flagship: how much time is there?", href: "/n-prime/quantity-of-time/" }
parts:
  - { name: "Objective and constraints stated (composition simplex, Friedmann, null energy condition)", done: true }
  - { name: "Exact result: Friedmann flow = replicator = Fisher–Rao gradient ascent", done: true }
  - { name: "Price-equation test on 600 posterior samples × 6 models × 7 data sets", done: true }
  - { name: "Entropy inflection, greedy vs bounded, end state", done: true }
  - { name: "Functional PCA, diffusion maps, Fisher–Rao path length", done: true }
  - { name: "Entropy ledger, Weyl curvature, causal-entropic Λ", done: true }
  - { name: "Paper draft v0.1", done: true }
  - { name: "Test P1 with DESI DR3 / Euclid when public (next)", done: false, state: waiting, note: "DESI DR3 and Euclid cosmology results are not public yet; the test is registered and runs the day they are" }
versions:
  - version: "0.1"
    time: 2026-12-08T00:35:00-05:00
    pdf: /downloads/science/n-prime/Entropy-Optimisation-Paper-v0.1.pdf
    changes:
      - "Paper draft v0.1: The universe as an entropy optimisation: Friedmann flow as Fisher–Rao gradient ascent, tested on DESI DR2, Pantheon+ and Planck. 5 pages."
      - "PDF SHA-256 73ea59666eb151af2d73cfc1a532d584fb7bbc698da5bef7a7ffb8711f509dc0"
      - "Source bundle SHA-256 f5299033a5e3e5b18b47fcd1d861a341788a451aaf3c7dcc6c5732952881141f"
---
**Study C2 of N Prime.** Nihal Vellaramkallingal Sulaiman, 8 December 2026, 12:35 AM ET. It uses the fitted universes of the [cosmology study](/n-prime/cosmology/) and sits between the [flagship time count](/n-prime/quantity-of-time/) and the study of [what comes before the Big Bang](/n-prime/origin-of-time/).

Labels: **Proven** (an identity or theorem, also checked numerically), **Established** (textbook physics or a published measurement), **Measured** (our analysis of public data), **Model** (true inside a stated model), **Speculative**.

## The idea

General relativity breaks down at t = 0, but entropy does not. In entropy terms the start of the universe is the most structured state it has ever had: its entropy was far below the maximum. Since then energy has spread out and the universe has moved toward equilibrium. So: **is cosmic history an optimisation problem?** If it is, what is being maximised, under which rules, along which path, and do the data agree? And can data analytics and multi-dimensional modelling see it?

## The objective and the rules

- **State.** What the universe is made of, as fractions: radiation `$\Omega_r$`, matter `$\Omega_m$`, dark energy `$\Omega_{de}$`. They add to 1, so the state is a point in a triangle (a probability simplex). Each ingredient has a pressure ratio `$w$`: 1/3 for radiation, 0 for matter, −1 for Einstein's Λ.
- **Clock.** The number of e-folds of expansion, `$\ln a$`.
- **Rules.** Einstein's equations (each ingredient keeps its own energy), a flat universe, no ingredient with `$w < -1$` (the null energy condition), and the measured early universe.
- **Entropies.** The horizon entropy `$S_H = \pi c^2 / (H^2 L_P^2)$` (Bekenstein–Hawking), its final de Sitter value `$S_{dS}$`, and the entropy of photons, neutrinos, stars and black holes.

## Result 1. The expansion is a steepest ascent, exactly (Proven)

Writing Einstein's equations for the fractions gives

```math
\frac{d\Omega_i}{d\ln a} = \Omega_i\,(f_i - \bar f), \qquad f_i = -3w_i, \qquad \bar f = 1 - 2q .
```

This is the **replicator equation** of evolutionary biology. Each ingredient has a "fitness" `$-3w$`, and the one with the most negative pressure takes over: radiation, then matter, then dark energy. Three consequences follow.

1. With constant `$w$` the flow is the **gradient of `$\bar f$` in the Fisher–Rao information metric**. Cosmic history is steepest ascent of `$-q$`, the acceleration, in information geometry.
2. **Fisher's fundamental theorem**: `$dq/d\ln a = -\tfrac92\,\mathrm{Var}_\Omega(w) \le 0$`. With constant-`$w$` ingredients the universe can only accelerate more, never less.
3. The quantity that always falls is the Kullback–Leibler divergence from the dark-energy corner, and it equals the horizon's entropy deficit:

```math
\ln\frac{S_{dS}}{S_H} = -\ln\Omega_{de} = \mathrm{KL}(\delta_{de}\,\Vert\,\Omega) .
```

The distance of the universe from its maximum horizon entropy, in nats, is an information distance. Checked on the fit: replicator to 10⁻⁶, Fisher's theorem to 3 × 10⁻⁵, the KL identity to 7 × 10⁻¹⁵.

![The composition triangle with the replicator flow and the entropy deficit](/n-prime/entropy-optimisation/co01_simplex.jpg)

These are rewritings of general relativity, not new physics. Their value is that they name exactly what is being optimised. The link to Lotka–Volterra population dynamics was noted by Perez et al. (2014, "The Jungle Universe"); the Fisher–Rao reading, Fisher's theorem for `$q$` and the KL = entropy-deficit identity are, as far as we found, new.

## Result 2. Does the real universe follow the gradient? (Measured)

If dark energy changes in time, its fitness drifts. The **Price equation** splits the change in deceleration into two parts:

```math
\frac{dq}{d\ln a} = \underbrace{-\tfrac92\,\mathrm{Var}_\Omega(w)}_{\text{selection}\;\le\;0} + \underbrace{\tfrac32\,\Omega_{de}\,\frac{dw_{de}}{d\ln a}}_{\text{drift}} .
```

A rising `$q$` today, acceleration slowing down, means drift beats selection. We evaluated both terms for 600 posterior samples of every model in every data combination of study C1.

| Data | w0wa: chance that q rises today | selection / drift today |
|---|---|---|
| BAO + CMB | 97 % | −0.16 / +1.74 |
| BAO + BBN | 90 % | −0.15 / +1.99 |
| **BAO + CMB + supernovae** | **35 %** | **−0.70 / +0.59** |
| BAO + CMB + SN + SH0ES | 41 % | −0.73 / +0.67 |
| CMB + supernovae | 26 % | −0.84 / +0.27 |

ΛCDM, constant-`$w$` and Tsallis/Barrow give 0 % everywhere. **With supernovae, the measured history is consistent with steepest ascent.** DESI's BAO without supernovae prefers a drift strong enough to stop the acceleration, with `$q$` lowest at z ≈ 0.40. That "slowing acceleration" was reported before (Shafieloo, Sahni & Starobinsky 2009; Wang, Yu & Wu 2025; D. Wang 2025); here it is identified as a breach of Fisher's theorem.

![Deceleration q(z) for ΛCDM and w0wa, with and without supernovae](/n-prime/entropy-optimisation/co02_q_monotone.jpg)

## Result 3. Entropy turns toward its maximum when acceleration starts (Proven in ΛCDM)

The horizon entropy first grows faster and faster, then slower and slower. In ΛCDM the turning point is exactly where `$\Omega_\Lambda = 1/3$`, which is also exactly where acceleration begins (`$q = 0$`). **The universe began to accelerate at the moment its horizon entropy began to saturate, and at that moment the horizon held one third of its final entropy** (z = 0.664; radiation shifts the two by 0.0004). Evolving dark energy separates the two moments (z ≈ 0.13 and 0.69 for w0wa), so their coincidence is a fingerprint of Einstein's Λ.

## Result 4. Greedy versus bounded (Proven)

Starting from today's state, a universe whose dark energy has larger `$w$` gains horizon entropy faster at every later time: after 100 billion years `$\ln(S/S_0)$` = 0.36 for Λ but 4.89 for `$w = 0$`. **A greedy universe, maximising entropy as fast as possible, would have no dark energy.** Only `$w \to -1$` gives a ceiling; any constant `$w > -1$` gives `$S_H \propto t^2$`, growing forever. The real universe behaves as a *bounded* optimiser: it climbs toward a finite maximum, not as fast as possible.

![Horizon entropy over time, and the greedy versus bounded futures](/n-prime/entropy-optimisation/co03_entropy_paths.jpg)

## Result 5. Not the shortest path: the information clock (Proven for ΛCDM)

Measured in the Fisher–Rao metric, the path from the radiation corner to the Λ corner has length **1.95π**, while the shortest possible path (the geodesic) is π: an efficiency of 0.51. The detour runs past the matter corner, and **that detour, the matter era, is where every star, black hole and galaxy was made**. 81 % of the path is behind us; half was done by redshift 9.6.

![Fisher–Rao distance travelled on the composition triangle](/n-prime/entropy-optimisation/co07_fisher_rao.jpg)

## Result 6. Multi-dimensional analysis of 900 fitted histories (Measured)

- **Functional PCA** of the deceleration history `$q(z)$` over 150 posterior samples from each of six dark-energy models: the first component holds 68 % of the variance and is the drift axis (Λ-like models score ≈ 0, w0wa +0.27, holographic dark energy −0.27).
- **Diffusion map** of 2,400 cosmic states: the slowest data-driven coordinate orders the states like ln a (|ρ| = 0.999), the horizon entropy (0.998) and the entropy deficit (0.982). The data contain one dominant arrow; the method finds it but cannot tell whether entropy or expansion drives it.

![PCA of q(z) histories and diffusion map of cosmic states](/n-prime/entropy-optimisation/co04_multidim.jpg)

## Result 7. Where the entropy actually comes from (Established inputs, Model history)

- All the matter of the observable universe (4.5 × 10²³ suns) in one black hole would hold 10^124.3 `$k_B$`: Penrose's maximum. The horizon today holds 10^122.3.
- Before stars, only photons and neutrinos: 1.1 × 10⁹⁰. Today, 3 × 10¹⁰⁴, almost all in supermassive black holes. The universe went from 10^−34.3 to 10^−19.8 of its maximum.
- **Cooling makes no entropy.** As the universe expands, photons and neutrinos keep the same entropy per comoving volume. The growth comes from **gravity**: clumping, stars, black holes, the horizon.
- **The Weyl curvature hypothesis** (Penrose 1979) in numbers: matter clumping on 8 Mpc/h scales was 0.0012 when the CMB formed and is 0.81 today. The t = 0 state was "maximally structured" in exactly this sense: matter was in thermal equilibrium (maximal for matter) while gravity was as smooth as it could be.

![Entropy ledger and the growth of clumping](/n-prime/entropy-optimisation/co06_ledger_weyl.jpg)

## Result 8. Which Λ would an entropy optimiser pick? (Model)

Following the causal entropic principle (Bousso, Harnik, Kribs & Perez 2007), we weighted every possible value of Λ by the entropy that starlight, reprocessed by dust, produces inside an observer's causal diamond, using the measured star-formation history. The observed Λ lands at the **29th percentile** (Λ changes only the diamond) or **38th percentile** (Λ also stops galaxies forming). Our Λ is typical of entropy-weighted universes.

![Entropy-weighted distribution of the cosmological constant](/n-prime/entropy-optimisation/co05_cep_lambda.jpg)

## Result 9. The end state (Proven conditions, Measured)

An entropy maximum needs `$w \to -1$`. ΛCDM gets there in 100 % of posterior samples; the DESI-preferred w0wa fits in 0 % under both extrapolations. **If the universe is an optimiser with a finite optimum, dark energy's present drift away from −1 must reverse.**

## Predictions

1. **Fisher's theorem.** If dark energy is Λ, the deceleration `$q(z)$` has no minimum in the past. DESI DR3 and Euclid with supernovae will show whether the BAO-only drift survives.
2. **Bounded optimum.** If the horizon entropy approaches a maximum, `$w(a)$` returns to −1 and Λ stays positive.
3. **Inflection = onset.** For Λ, the entropy turning point and the start of acceleration coincide to better than Δz = 0.001.
4. **Typical Λ.** The observed Λ sits at the 29th–38th percentile of the entropy-weighted distribution.

## Where the idea breaks

- **Spreading energy is not the optimiser.** Uniform cooling is adiabatic; it makes no entropy.
- **Uniform is not maximal for gravity.** Gravitating systems have negative heat capacity: they heat up and gain entropy by clumping. Equilibrium is black holes, and only after they evaporate the near-empty de Sitter vacuum at 2.2 × 10⁻³⁰ K.
- **Not greedy, not shortest.** What the universe ascends exactly is the acceleration in Fisher–Rao geometry, with the entropy deficit as the quantity that only falls.
- **An identity is not an explanation.** Result 1 does not say why the start was smooth. The low-entropy beginning is still an input, and describing t = 0 as minimum gravitational entropy does not remove the singularity. Whether states can be ordered before or without a clock is the subject of [Does motion make time, or does time make motion?](/n-prime/origin-of-time/).
- **Horizon entropy belongs to an observer**, not to the universe as a whole.
- **Penrose's conformal cyclic cosmology** (Speculative) joins the de Sitter end to a new Big Bang, but needs about 10¹²² `$k_B$` of horizon entropy to disappear each time; claimed traces in the CMB are disputed (Jow & Scott 2020).

## Link to the quantity of time

The number of Planck ticks in a Hubble time is exactly `$\sqrt{S_H/\pi}$`: 8.4 × 10⁶⁰ today and 1.0 × 10⁶¹ at the de Sitter end. The Fisher–Rao length counts how many distinguishable compositions the universe has passed through (Wootters 1981): 81 % of them so far. This is a speculative bridge to the [time count](/n-prime/quantity-of-time/).

## Reproduce

```
pip install -e .            # github.com/nihalunfc/nprime
nprime cosmo --out cosmo/   # study C1 chains, about 10 minutes
nprime cosmo-opt --chains cosmo/chains.npz --out cosmo_opt/   # about 20 s
```
