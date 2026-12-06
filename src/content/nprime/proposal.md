---
title: "Research proposal"
summary: "The living, versioned research proposal for N Prime, by Nihal Sulaiman as Principal Investigator: research questions, seven pre-registered hypotheses, methods from mathematics, physics, data analysis, machine learning and AI, the data plan and the work plan."
status: Live
order: 1
date: 2026-12-06T01:18:43-05:00
parts:
  - { name: "Proposal written", done: true }
  - { name: "Formal PDF v1.0 published", done: true }
  - { name: "Scope confirmed by the Principal Investigator", done: false }
links:
  - { label: "Latest version in the browser", href: "/n-prime/proposal/full/" }
  - { label: "All versions", href: "/n-prime/proposal/#versions" }
versions:
  - version: "1.0"
    time: 2026-12-06T01:18:43-05:00
    pdf: /downloads/science/n-prime/N-Prime-Research-Proposal-v1.0.pdf
    html: /n-prime/proposal/v1.0/
    changes:
      - "First version: research questions, hypotheses H1 to H7, methods, data plan, work plan and six pilot figures."
      - "PDF SHA-256 3f65cd2ebc5e9e799b95e152c35038e3465187748d41069d630c8ca45c86eebd"
---
**N Prime: A Visual and Quantitative Fault Analysis of Prime-Number Formulas.** Nihal Sulaiman, Principal Investigator.

This proposal is a living document. Unlike a fixed grant proposal, it grows as new ideas and studies emerge: each change is issued as a new version with its own timestamp and PDF, and every earlier version stays available below under [Versions](#versions). The summary on this page follows the current version.

**Cite as:** N. Sulaiman, *N Prime: A Visual and Quantitative Fault Analysis of Prime-Number Formulas*, research proposal v1.0, nihalsulaiman.com, 2026.

**Licence:** text and figures CC BY 4.0; code MIT (proposed).

**Record:** every version, its PDF and the research log entries are committed to the public repository of this site, so their dates are kept in its Git history. Each version's SHA-256 fingerprint is listed with it, so anyone can check a copy has not been changed.

## Abstract

Since Euclid, mathematicians have searched for a formula that produces the prime numbers. Many exist: sieves, prime-rich polynomials, prime-representing constants, exact indicator formulas, counting-function approximations and Riemann's explicit formula. Each fails in some way. It misses primes, emits composites, depends circularly on the primes themselves, costs more than direct enumeration, or is only approximate. These failures are known individually but have never been measured on a common data set, scored on common metrics and shown in a common visual language.

This project proposes such a study. We will compute and verify all primes up to 10<sup>10</sup> (455,052,511 primes), with a design that scales to 10<sup>11</sup> (about 4.1 billion), and evaluate eleven families of prime formulas on four metrics: coverage, purity, cost and accuracy. Each failure will be shown as a specific visual artifact in Ulam, Sacks and polar layouts, staircase and error plots, gap and residue statistics, and zeta-zero reconstructions. The methods draw on analytic number theory; on physics, through spectral analysis, random-matrix statistics and the statistical mechanics of the Riemann gas; on data analysis, through formal hypothesis tests with controlled error rates; and on machine learning and AI, through learnability benchmarks, symbolic regression and evolutionary search. The final phase uses the catalogued failures to design new formulas and layouts, scored on the same harness. All data, code and figures will be released as open tools that anyone can run locally to produce images, animations, videos and wallpapers.

## Research questions

1. **Coverage.** What fraction of primes up to *N* does each formula produce?
2. **Purity.** What fraction of its outputs are prime, and where is the first failure?
3. **Cost.** How much computation or precision is required per prime?
4. **Accuracy.** How does the error of approximate counting functions grow with *x*?
5. **Pattern.** Which visual structures reflect number theory and which are artifacts of the layout?
6. **Learnability.** What can machine-learning models learn about primes, and where do they fail?
7. **Design.** Can new formulas or layouts, designed from the catalogued faults, outperform the classics on at least one metric?

## Pre-registered hypotheses

Each hypothesis is stated so that the data can reject it. They were fixed in v1.0 of the proposal, before the full data is analysed.

- **H1, four failure modes.** Every closed-form family fails by at least one of: incompleteness, impurity, circularity or super-polynomial cost, or approximation.
- **H2, Ulam diagonals are predictable.** Prime density along quadratic diagonals is predicted by the Bateman–Horn / Hardy–Littlewood constant, with Pearson *r* above 0.95 across at least 1,000 diagonals up to 10<sup>10</sup>.
- **H3, polar arms are a layout artifact.** The arms of the polar plot (*p*, *p* radians) are fully explained by residue classes modulo 6, 44 and 710.
- **H4, gaps.** Normalised gaps approach an exponential distribution as *x* grows, and consecutive-residue biases modulo 10 match the Lemke Oliver–Soundararajan prediction.
- **H5, zeros as spectra.** Spacings of the first 10<sup>5</sup> zeta zeros fit the GUE Wigner surmise better than Poisson or GOE.
- **H6, limits of learning.** Neural classifiers on raw digits do not beat a residue-only baseline on a held-out higher range.
- **H7, design.** Evolutionary search and symbolic regression find formulas that beat a named classic on at least one metric within a stated range.

## Methods in one paragraph each

**Mathematics.** Coverage, purity, cost and accuracy are measured for every formula against primes enumerated by a segmented sieve and cross-checked against published values of π(*x*).

**Physics.** Fourier power spectra and the scattering structure factor of the prime indicator, random-matrix statistics of zeta zeros and prime gaps, the Riemann gas as a statistical-mechanics picture of ζ, and Riemann's explicit formula treated as wave interference with Gibbs-type ringing.

**Data analysis.** χ², Kolmogorov–Smirnov, Anderson–Darling and likelihood-ratio tests, bootstrap confidence intervals, and Holm's method for multiple comparisons. Exploratory findings are labelled as such.

**Machine learning and AI.** A primality learnability benchmark with held-out ranges, symbolic regression (PySR) on error terms, evolutionary search for prime-rich polynomials, and unsupervised analysis of residue vectors. AI assistants help with literature triage, code review and drafting, but are never a source of truth: every claim is checked by proof, citation or exact computation.

## Work plan

| Phase | Deliverables |
|---|---|
| 0 Proposal | This document; confirmed scope |
| 1 Foundations | Code repository; verified primes to 10<sup>10</sup>; Ulam, Sacks and polar layouts; scoring harness |
| 2 Fault atlas | All eleven formula families implemented, scored and visualised; tests of H1 to H5 |
| 3 Tools v1 | Web studio; GIF, video and wallpaper export; light watermark |
| 4 Paper and site | Paper; ML benchmark (H6); preprint |
| 5 New equations | Search-designed formulas and layouts (H7), released on GitHub |

The full proposal, with the background, the data management plan, risks and 25 references, is in the PDF of each version and in the [browser version of the latest one](/n-prime/proposal/full/).
