---
title: "Entropy, onsets and spectra in public collider data"
summary: "Twelve pre-registered questions about entropy, time, emergence and spectra, answered with CERN open data and published collider tables. The entropy of the hadron count sits within 2% of its maximum; a whole collision carries 0.55 to 0.74 nats beyond its rapidity slices, rising with energy but short of one nat; the onset of deconfinement comes before nuclei out-produce independent nucleons; the hadron spectrum is GOE, not in the Riemann-zero class; the CMS four-lepton events put the Higgs boson at 123.7 GeV and rule out 129 GeV at 3.2σ. Nine pass, six fail or partly fail, two cannot be tested with open data."
status: Live
order: 6.67
theme: physics
date: 2026-12-14T00:50:00-05:00
updated: 2026-12-14T00:50:00-05:00
links:
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/CERN_MORE_PREREG.md" }
  - { label: "Code and write-up: nprime cern-more", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/CERN_MORE.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/CM_cern_more.json" }
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/CERN-Open-Data-Paper-v1.0.pdf" }
  - { label: "Riemann zeros and nuclear spectra", href: "/n-prime/zeta-nuclear/" }
  - { label: "Yang–Mills mass gap on the lattice", href: "/n-prime/yang-mills/" }
parts:
  - { name: "Twelve tests registered before any number was computed", done: true }
  - { name: "Entropy of hadronisation (CMS multiplicities, ALICE jets)", done: true }
  - { name: "Thermalisation, HBT size and lifetime, onset of deconfinement", done: true }
  - { name: "Hierarchy ledger, hadron spectrum, glueball candidates", done: true }
  - { name: "Randomness audit, Benford, Higgs mass", done: true }
  - { name: "Paper draft v1.0", done: true }
  - { name: "Muon decay clock with open data", done: false, state: limit, note: "No CERN open dataset records muon decay times: LHC muons travel kilometres before decaying. Checked against the CERN muon storage ring result instead (0.99982 ± 0.00090)." }
  - { name: "Quark–hadron crossover scanned at the LHC", done: false, state: limit, note: "Every LHC collision hadronises at the same temperature and near-zero baryon density, so open LHC data contain no scan. Tested with the CERN SPS energy scan instead." }
  - { name: "Entropy of single jets from per-jet multiplicity distributions", done: false, state: limit, note: "Only mean multiplicities inside jets are public; the maximum-entropy bound is tested instead." }
---
**Study CM.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** A particle collision turns a few quarks and gluons into hundreds of hadrons in about 10⁻²³ seconds. It is the fastest, best-measured case of entropy being made, of order switching on, and of a quantum spectrum. The N Prime studies measure time as [a count of instants](/n-prime/quantity-of-time/), call something [emergent](/n-prime/emergence-theory/) when the whole carries at least one nat beyond its parts, and [compared the Riemann zeros with nuclear spectra](/n-prime/zeta-nuclear/). This study asks twelve questions of that kind of collider data. A companion study (CE1) reads ALICE event files for the multiplicity onset of collective flow and strangeness, including the ridge in proton collisions, the time count of a collision, the CP arrow and particle lifetimes.

**The short answer.**

1. **The hadron count is almost as random as its mean allows.** Its entropy sits at 98.0–99.9% of the maximum for a count with that average, and grows as 0.92 ln⟨n⟩. This is what the picture of the proton as a maximally entangled state predicts, though common statistical models do it too.
2. **A whole collision carries 0.55–0.74 nats beyond its slices.** The ledger rises with collision energy, but stays below the one nat that the emergence rule asks for. On the trend it would reach one nat near 100 TeV.
3. **The onset of deconfinement is not where nuclei first beat independent nucleons.** The kink in pion production comes first (F = 1.59 GeV^½); heavy nuclei only out-produce the same number of proton–proton collisions from F = 2.42.
4. **The hadron spectrum is GOE.** Its spacing ratio is 0.512 ± 0.041: not the GUE class of the Riemann zeros, not random (Poisson). Hadrons behave like nuclei.
5. **The Higgs boson is not at 129 GeV.** The public CMS four-lepton events give 123.7 GeV (122.6–124.8) and put 129 GeV at 3.2σ.
6. **Fireballs live long in seconds but hold almost no instants.** The lifetime grows as (dN/dη)^0.28 across energies, but even the largest fireball ticks about six times while holding about 10⁴ nats of entropy.

## Start here: words used on this page

- **Nat:** the natural unit of information or entropy (1 nat ≈ 1.44 bits).
- **Multiplicity:** how many charged particles a collision makes in a window of the detector.
- **Pseudorapidity η:** an angle-like coordinate along the beam; a window |η| < 0.5 is a thin slice at right angles to the beam.
- **Maximum entropy for a mean:** among all counts with the same average, the geometric distribution is the least predictable. Its entropy is the ceiling.
- **KL divergence:** how many nats it takes to tell one distribution from another.
- **GOE, GUE, Poisson:** the three standard classes of spectra. GOE: systems that look the same played backwards in time; GUE: systems that do not (and the Riemann zeros); Poisson: no correlation between levels.
- **Pre-registered:** the questions and pass/fail lines were committed to GitHub before any number was computed.

## 1. The data

All public, fetched at run time, never stored in the repository:

- **CMS** charged multiplicity distributions at 0.9, 2.36 and 7 TeV in five windows (HEPData).
- **ALICE** charged particles inside jets (13 TeV), pion, kaon and proton spectra in ten multiplicity classes (pp 13 TeV) and ten centralities (Pb–Pb 2.76 TeV), and HBT radii and lifetimes (HEPData).
- **NA49** at the CERN SPS: pions per participating nucleon against collision energy (HEPData).
- **CMS Open Data:** 100,000 dimuon events from 2010 and 278 four-lepton Higgs candidates from 2011–2012 (opendata.cern.ch).
- **PDG** hadron masses and quantum numbers, via the `particle` package.

## 2. Entropy of the hadron count

![Left: entropy of the charged-hadron count against the log of its mean for three energies and five windows, all points just under the dashed maximum-entropy line. Right: the entropy bound inside jets rising with jet momentum times radius and bending over](/n-prime/cern-more/cm01_entropy.png)

**How to read it.** Each dot on the left is one window at one energy. The dashed line is the most entropy a count with that mean can carry. The dots sit just below it all the way along. On the right, the entropy available inside a jet keeps growing with the jet's energy, but more and more slowly.

**What it means.** The hadrons from a proton collision are spread almost as unpredictably as their number allows. Kharzeev and Levin predicted this from the entanglement of the proton's partons. The test is weak on its own: the negative binomial distributions long used for these data (with k between 1 and 2) sit near the ceiling anyway.

## 3. Is the whole event more than its slices?

![KL divergence between the real multiplicity distribution and independent rapidity slices against collision energy: about 0.1 nats for two slices, rising from 0.55 to 0.74 nats for 4.8 slices, all below a dashed line at one nat](/n-prime/cern-more/cm05_ledger.png)

Treat each slice |η| < 0.5 as a part. If the slices were independent, the count over |η| < 2.4 would follow from the slice's distribution alone. The real distribution is broader: particles far apart along the beam rise and fall together. It takes 0.55, 0.65 and 0.74 nats to tell the real collision from shuffled slices at 0.9, 2.36 and 7 TeV. **Fail** against the one-nat bar, **pass** on the rise with energy. A straight-line trend in log energy reaches one nat near 100 TeV; that is a forecast, not a result.

## 4. Thermalisation and the fireball

![Tsallis q minus one against multiplicity for pions, kaons and protons in pp and Pb–Pb; the pion points in pp rise instead of following the dashed falling heat-bath line](/n-prime/cern-more/cm02_thermal.png)

If the curvature of a particle spectrum (the Tsallis q) measured a finite heat bath, it would fall as one over the number of particles. It does not: in proton collisions it rises with multiplicity for pions and is flat for kaons. **Fail.** The tail tracks hard scattering and collective flow, not an approach to equilibrium.

![Left: pp source size against multiplicity, flatter than the one-third power line. Right: fireball decoupling time against multiplicity for heavy-ion experiments from 2.7 GeV to 2.76 TeV](/n-prime/cern-more/cm03_hbt.png)

Bose–Einstein correlations between pions measure the size and lifetime of the source. In proton collisions the size grows as (dN/dη)^0.17, half the volume law (**fail**). Across heavy-ion collisions the lifetime grows as (dN/dη)^0.284 ± 0.012 (**pass**). The largest fireball, at the LHC, lives about 10 fm/c: about six thermal ticks, against roughly 10⁴ nats of entropy. A collision spends almost all of its entropy on things other than telling instants apart.

## 5. The onset of deconfinement

![Pions per participating nucleon against the Fermi energy variable for central nucleus–nucleus and proton–proton collisions, with the kink at 1.59 and the crossing at 2.42 marked](/n-prime/cern-more/cm04_onset.png)

At the CERN SPS, NA49 found a change of slope in pion production, read as the onset of quark–gluon matter. The emergence rule reads an onset as the point where the whole first carries more than its independent parts, which here means where nuclei first make more pions per nucleon than proton collisions do. The kink sits at F = 1.59 (1.54–1.87); the crossing at F = 2.42. **Fail:** the kink comes first, while nuclei are still behind. The LHC cannot test this, because every LHC collision freezes out at the same temperature.

## 6. Spectra: hadrons, glueballs and the Higgs

![Bar chart of the spacing ratio: Poisson 0.386, GOE 0.536, GUE 0.603, hadrons 0.512 with an error bar, baryons and mesons separately](/n-prime/cern-more/cm06_hadrons.png)

Grouping hadrons with the same quantum numbers into towers (20 towers, 76 levels, 36 spacing ratios) gives ⟨r⟩ = 0.512 ± 0.041. GUE is excluded at 2.2σ, Poisson at 3.1σ, GOE fits (**pass**). The hadrons join the nuclei of the [zeta–nuclear study](/n-prime/zeta-nuclear/): the Riemann zeros are in a different class.

**Glueballs.** The SU(3) lattice puts the lightest glueball at 3.55 √σ = 1.56 GeV; f₀(1500) is 2.6% below it (**pass**). The project's own [SU(2) lattice](/n-prime/yang-mills/) value, 1.80 GeV, lands 4% above f₀(1710). Both are long-standing glueball candidates; mixing with ordinary mesons means no identification follows. The pure-gauge SU(3) transition at 276 MeV against the QCD crossover at 156.5 MeV shows light quarks lowering it by about 43%.

![Left: four-lepton mass histogram from 110 to 150 GeV with the fit at 123.7 and the 129 GeV estimate marked. Right: profile likelihood with 129 GeV far up the curve](/n-prime/cern-more/cm08_higgs.png)

**Higgs.** 28 of the 278 CMS four-lepton candidates fall between 110 and 150 GeV. A fit with the detector's resolution gives m_H = 123.7 GeV (122.6–124.8) from about 11 signal events; the project's two-loop estimate of 129 GeV is 3.2σ away (**fail** for 129 GeV). With the width left free the fit locks onto five events at 125.5 GeV and 129 GeV is 3.3σ away. CMS's own Run-1 value is 125.6 ± 0.4 GeV.

## 7. Randomness audit and Benford's law

![First-digit frequencies of muon momenta, energy and mass against Benford's law; pT and mass deviate most](/n-prime/cern-more/cm07_benford.png)

- **No hidden structure.** Gaps between recorded CMS event numbers have spacing ratio 0.386 ± 0.001, the Poisson value; last digits are flat; muon directions show no harmonic above noise (**pass**).
- **Benford only where spectra are wide.** Transverse momentum and mass do not follow Benford's law, as predicted. Energy and longitudinal momentum were predicted to follow it and do not: trigger thresholds cut the low end, and the spectra span only about two decades (**partly fail**).
- **A rounding trap.** The energy-gap test failed because the CSV keeps six significant figures, so 25,454 of 200,000 energies are exact ties. Above 100 GeV, where rounding is negligible, the gaps are Poisson (0.396 ± 0.013).

## 8. Scorecard

| test | result | verdict |
|---|---|---|
| Entropy follows ln⟨n⟩ | slope 0.923 ± 0.013 | pass |
| Near maximum entropy | 98.0–99.9% | pass |
| Jet entropy grows ever more slowly | ln² coefficient −0.051 ± 0.011 | pass |
| Tsallis q as a heat bath | q − 1 rises with N for pions | fail |
| pp source size ∝ (dN/dη)^⅓ | exponent 0.17 | fail |
| Fireball lifetime ∝ (dN/dη)^⅓ | exponent 0.284 | pass |
| Fireball ticks below its entropy | 6 vs 10⁴ | pass |
| Muon clock | no open data | limit (literature 0.99982) |
| Onset = nuclei first beat nucleons | 1.59 vs 2.42 | fail |
| Whole event ≥ 1 nat beyond slices | 0.55–0.74 nats | fail (rising) |
| Hadron spectrum not GUE | 0.512 ± 0.041 | pass |
| No hidden structure in CMS data | Poisson, flat | pass |
| Benford pattern, energy gaps | 2 of 4 digit calls; gaps rounded | partly fail |
| f₀ within 10% of the glueball | f₀(1500), −2.6% | pass |
| Higgs within 2σ of 129 GeV | 123.7 GeV, 3.2σ | fail |

## 9. Faults and limits

- Collider tables on HEPData are corrected, published results, not raw events, so every test inherits each experiment's corrections.
- The thermalisation fits ignore resonance decays and flow; pion fits are poor.
- The onset test relies on the wounded-nucleon picture and mixes AGS and SPS points with a 5% common systematic.
- The hierarchy ledger assumes negative-binomial slices.
- The hadron sample is small, because the PDG table in the `particle` package leaves out states without a PDG code.
- The Higgs width bound was set after the unconstrained fit locked onto five events; both fits are shown and both rule out 129 GeV.
- CERN's EOS file server refused the analysis machine's secure connection; the same files were read through opendata.cern.ch.

**Paper.** [Entropy, onsets and spectra in public collider data (draft v1.0, PDF)](/downloads/science/n-prime/CERN-Open-Data-Paper-v1.0.pdf).
