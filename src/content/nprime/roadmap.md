---
title: "Roadmap of approaches"
summary: "Every approach N Prime will take next, across mathematics, physics, statistics, machine learning, 3D and manifold visuals, computation and formal proof: for each, the goal, method, pros, cons, limitations, compute cost and expected outcome, ranked by priority."
status: Live
order: 2.2
theme: start
date: 2026-12-06T02:37:00-05:00
updated: 2026-12-10T04:29:00-05:00
links:
  - { label: "Survey of prime research", href: "/n-prime/survey/" }
  - { label: "Phase 1 results", href: "/n-prime/results/" }
  - { label: "All roadmap versions", href: "/n-prime/roadmap/#versions" }
parts:
  - { name: "Track A: mathematics (8 approaches)", done: true, note: "All eight done. See the status table." }
  - { name: "Track B: physics (6)", done: true, note: "B1–B3, B5, B6 done; B4 (sonification) closed, not pursued. See the status table." }
  - { name: "Track C: statistics and null models (5)", done: true, note: "All five done. See the status table." }
  - { name: "Track D: machine learning and AI (6)", done: true, note: "All six done. See the status table." }
  - { name: "Track E: 3D, surfaces and manifolds (8)", done: true, note: "E1–E7 done in the 3D lab; E8 at its limit (WebGL level of detail done; 10⁸ live points need more memory than a browser tab gets)." }
  - { name: "Track F: computation (4)", done: true, note: "All four done. See the status table." }
  - { name: "Track G: formal proof and the 2026 RH claim (3)", done: true, note: "All three done. See the status table." }
  - { name: "Track K: constants and primes (7), phase 6", done: true, note: "All seven done. See the status table.", added: 2026-12-06 }
versions:
  - version: "1.2"
    time: 2026-12-10T04:29:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Roadmap-v1.2.pdf
    changes:
      - "Status table for all 47 approaches: 45 done, B4 closed, E8 at a limit, each with a link to where the result is."
      - "PDF SHA-256 50251b2cdcd580a0387234230be903c184694919e3580e5f74ca7fd29757e5a9"
  - version: "1.1"
    time: 2026-12-06T14:24:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Roadmap-v1.1.pdf
    changes:
      - "New Track K, constants and primes (K1–K7), for phase 6: nihal asked to map how the universal constants connect under the conditions where they meet, try every combination of them, and look for the primes in those links. K1 and K2 are done (see /n-prime/constants/)."
      - "The numerology exclusion now points to K2, the test every such claim must pass."
      - "PDF SHA-256 40f79b41c2d1b484654e6877d6bd3887a090aaa0aeb7590f6ecae200653709cd"
  - version: "1.0"
    time: 2026-12-06T02:37:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Roadmap-v1.0.pdf
    changes:
      - "First version: 40 approaches in seven tracks, each with goal, method, pros, cons, limitations, compute cost, expected outcome and priority. Builds on the phase 1 results and survey v1.0."
      - "PDF SHA-256 93002d340d5691c1b85d7112f8a1990666c4f280f4a8091fb73e090020bb2e14"
---
**N Prime roadmap v1.2.** Nihal Sulaiman, Principal Investigator. 6 December 2026, status added 10 December 2026 (v1.1 added Track K, constants and primes).

This page lists every approach N Prime will take after phase 1. It is built on the [survey](/n-prime/survey/), which says what is already known, and the [phase 1 results](/n-prime/results/), which say what this project has already measured (primes verified to 10<sup>12</sup>, the fault table, first tests of H1 to H6). It is a living document: approaches are added, re-ranked or dropped in new versions, and nothing is deleted from the record.

## Status on 10 December 2026 (v1.2)

What happened to each approach. "Done" links to where the result is. "Closed" means it was not pursued, with the reason. "Limit" means it cannot be done with the tools available, with the reason.

| ID | Status | Where |
|---|---|---|
| A1 | Done, smaller | Fault atlas of eleven families on the [gallery](/n-prime/gallery/); the fault table on [results](/n-prime/results/) |
| A2 | Done | H2 on 1,005 quadratic diagonals ([results](/n-prime/results/)); exact Bateman–Horn constants for n² + k ([Legendre](/n-prime/legendre/)) |
| A3 | Done | Explicit formula with zeros in the [gallery](/n-prime/gallery/) and the `explicit` animation; 1.7 million zeros computed for the [zero entropy](/n-prime/zero-entropy/) study |
| A4 | Done | Chebyshev races in phase 2a ([results](/n-prime/results/)) and the race scene in the [3D lab](/n-prime/3d/) |
| A5 | Done | Hardy–Littlewood tuples tested to fourth order up to 3 × 10¹⁸ ([anomaly search](/n-prime/anomaly/)) |
| A6 | Done | [Goldbach](/n-prime/goldbach/) study: comet, predicted envelope and partition structure |
| A7 | Done | [Legendre](/n-prime/legendre/) study: every n to 10⁸, blocks to 10¹⁶, three routes |
| A8 | Done | Every quadratic and cubic in a large box searched; nothing beats Fung and Ruby's 45-prime quadratic ([equations](/n-prime/equations/)) |
| B1 | Done | Structure factor and its Bragg-like peaks ([results](/n-prime/results/)) |
| B2 | Done | GUE statistics on 1.7 million zeros ([zero entropy](/n-prime/zero-entropy/), [zero clock](/n-prime/zero-clock/), [zeta and nuclei](/n-prime/zeta-nuclear/)); the height-10²² tables are on a host that cannot be reached here |
| B3 | Done | Primon gas checked on real integers ([Bose–Saha](/n-prime/bose-saha/)) |
| B4 | Closed | Not pursued: the study moved to time, entropy and emergence, where sonification adds nothing testable |
| B5 | Done | Gap sequences as information ([gap entropy](/n-prime/gap-entropy/), [time and entropy](/n-prime/time-entropy/)) |
| B6 | Done | Zeros against real nuclear spectra ([zeta and nuclei](/n-prime/zeta-nuclear/)); class numbers and Selberg ([Harish-Chandra](/n-prime/harish-chandra/)) |
| C1 | Done | Every 3D scene and every constants claim has its own null ([3D lab](/n-prime/3d/), [constants](/n-prime/constants/)) |
| C2 | Done | H4 and last-digit transitions ([results](/n-prime/results/)) |
| C3 | Done | Cramér against Granville and Hardy–Littlewood gap models ([results](/n-prime/results/), [maximal gaps](/n-prime/maxgaps/)) |
| C4 | Done | H1–H6 with calibrated permutation tests ([results](/n-prime/results/)); Holm correction in the constants and zeros studies |
| C5 | Done | Pre-registered [anomaly search](/n-prime/anomaly/) to 3 × 10¹⁸ (negative) |
| D1 | Done | [Benchmark](/n-prime/bench/), including the timing of exact formulas; the public competition was dropped after the benchmark results |
| D2 | Done | Symbolic regression on π(x) in the [benchmark](/n-prime/bench/) (0.99978 li(x) plus small terms) |
| D3 | Done | [Equations](/n-prime/equations/) N1–N4 and the search for a prime function from natural occurrences ([nature](/n-prime/nature/)) |
| D4 | Done | CRT embedding scene and its residue explanation ([3D lab](/n-prime/3d/)) |
| D5 | Done | Persistent homology of density fields against random-prime nulls ([3D lab](/n-prime/3d/)) |
| D6 | Done | Two-pass verification of every paper ([verification](/n-prime/verification/)) |
| E1–E7 | Done | All seven scenes in the [3D lab](/n-prime/3d/): Ulam cube, torus, helix, zeta landscape, Gaussian and quaternion primes, covering sheets, CRT torus |
| E8 | Limit | Level of detail done in WebGL, with scenes covering up to 10⁸ numbers; 10⁸ live points need about 1.2 GB of vertex memory, more than most devices give a browser tab ([3D lab](/n-prime/3d/)) |
| F1 | Done | Every prime to 10¹³, exact π to 10¹⁶ and windows to 10¹⁸ (phase 2b, [results](/n-prime/results/)) |
| F2 | Done | Zeros computed and certified here against Arb ([zero entropy](/n-prime/zero-entropy/)); the Odlyzko tables are on a host that cannot be reached |
| F3 | Done | One command per figure, result files with hashes, checks on every change ([tools](/n-prime/tools/)) |
| F4 | Done | [Prime generator](/n-prime/generator/) in the browser (sieve to 10⁹ in about 7 s) |
| G1 | Done | Status labels kept current on the [survey](/n-prime/survey/) |
| G2 | Done | Machine-checked proofs in Lean ([proofs](/n-prime/proofs/)) |
| G3 | Done | [N Prime explained](/n-prime/explained/) says what is and is not claimed about the Riemann hypothesis |
| K1, K2 | Done | [Constants](/n-prime/constants/) |
| K3 | Done | Sums and nested formulas over 161 million candidates ([constants](/n-prime/constants/)) |
| K4 | Done | Running couplings and other conditions ([constants](/n-prime/constants/)); two-loop running is an open part of [emergent gravity](/n-prime/emergent-gravity/) |
| K5 | Done | [Zeta in physics](/n-prime/zeta-physics/) |
| K6 | Done | [Constants map](/n-prime/constants-map/), 51 constants and 63 links |
| K7 | Done | Primes in the digits and continued fractions of the constants ([constants](/n-prime/constants/)) |

Of 47 approaches, 45 are done, one was closed (B4) and one is at a limit (E8). Later work went beyond this roadmap, into time, entropy and emergence; it is listed on the [N Prime overview](/n-prime/).

## How each approach is judged

- **Goal**: the question it answers.
- **Method**: what will actually be computed or built.
- **Pros** and **cons**: what it buys and what it costs in effort or clarity.
- **Limits**: what it can never show, however well it is done.
- **Cost**: compute on a 4-core cloud machine or a home desktop, in wall-clock time, plus storage.
- **Outcome**: the deliverable and how success is measured.
- **Priority**: **P1** start now (next 2 weeks), **P2** next (within 2 months), **P3** exploratory, run only if P1 and P2 results justify it.

Two rules apply to every approach. Each visual claim is tested against a **null model** (a random set with the same density and residue structure as the primes), so a pattern is called real only if it beats the null. And no result is called new until it has been checked against the literature in the survey.

## Summary

| # | Approach | Track | Priority | Cost | Main deliverable |
|---|---|---|---|---|---|
| A1 | Fault atlas v2: 25 formula families | Maths | P1 | Minutes | Extended fault table and figures |
| A2 | Bateman–Horn atlas of all quadratic diagonals | Maths | P1 | ~1 h | Diagonal-density map, H2 at 10<sup>12</sup> |
| A3 | Explicit formula with 10<sup>5</sup>–10<sup>6</sup> zeros and the proved envelope | Maths | P1 | Hours | Live staircase reconstruction |
| A4 | Prime races mod *q* for all *q* ≤ 100 | Maths | P2 | ~1 h | Race atlas vs Rubinstein–Sarnak |
| A5 | Prime constellations vs Hardy–Littlewood | Maths | P1 | ~1 h | *k*-tuple density table to 10<sup>12</sup> |
| A6 | Goldbach comet with predicted envelope | Maths | P2 | Hours | Comet to 10<sup>9</sup>, residual map |
| A7 | Short intervals and Legendre squares | Maths | P2 | ~1 h | Worst-case interval tables |
| A8 | Prime-rich polynomial search (all quadratics with small coefficients) | Maths | P2 | ~1 day | Ranked list vs Euler and Fung–Ruby |
| B1 | Structure factor at 10<sup>12</sup> | Physics | P1 | Hours | Bragg-peak heights vs singular-series formula |
| B2 | Random-matrix statistics on 10<sup>6</sup> zeros and at height 10<sup>22</sup> | Physics | P1 | Hours (tables) | H5 full scale, number variance |
| B3 | Primes as a gas: thermodynamics of ζ | Physics | P3 | Minutes | Interactive phase-transition visual |
| B4 | Sonification of the explicit formula | Physics | P2 | Minutes | Audio + video of "the music of the primes" |
| B5 | Gap sequence as a time series (correlations, 1/*f*, entropy) | Physics | P2 | ~1 h | Spectra of gap sequences vs null |
| B6 | Quantum-chaos comparison (billiards, GUE matrices) | Physics | P3 | Hours | Side-by-side spectral fingerprints |
| C1 | Null-model library for every visual | Stats | P1 | Minutes | `nprime null` command, used everywhere |
| C2 | Last-digit transitions in every base 3–36, second-order term | Stats | P1 | ~1 h | H4 completed |
| C3 | Gap distribution vs Cramér and Hardy–Littlewood-corrected models | Stats | P1 | ~1 h | Gap-variance curve with CIs |
| C4 | Permutation tests, bootstrap and Holm correction for every hypothesis | Stats | P1 | Hours | Final H1–H7 table |
| C5 | Anomaly scan of prime records (gaps, tuples, races) | Stats | P3 | Days | Ranked list of unusual regions |
| D1 | Learnability benchmark v2 (transformers, residue features) | ML | P2 | GPU hours | H6 at scale |
| D2 | Symbolic regression on error terms | ML | P1 | Hours | Fitted formulas for π(*x*) − R(*x*) bands |
| D3 | Evolutionary and LLM-guided formula search (H7) | ML/AI | P2 | Days | Candidate new formulas, scored |
| D4 | Unsupervised maps of residue vectors | ML | P2 | Hours | 2D/3D embeddings vs CRT structure |
| D5 | Topological data analysis (persistent homology) | ML | P3 | Hours | Betti curves vs null |
| D6 | AI literature and claim checker | AI | P2 | Low | Every claim linked to a source |
| E1 | 3D Ulam: cubic spiral shells | 3D | P1 | Minutes | Live 3D viewer + null comparison |
| E2 | Prime torus and cylinder (modular wrapping) | 3D | P1 | Minutes | Torus viewer for any (*a*, *b*) |
| E3 | Log-polar helix and conical spirals | 3D | P1 | Minutes | Helix viewer, H3 in 3D |
| E4 | The zeta landscape: \|ζ(*s*)\| as a 3D surface | 3D | P1 | Minutes | Surface with zeros marked |
| E5 | Primes in 2D and 4D number systems (Gaussian, Eisenstein, quaternion) | 3D | P2 | Minutes | 3D projections of 4D primes |
| E6 | Multi-sheet "folded" manifolds (covering maps *z* → *z*<sup>*k*</sup>, Riemann surfaces) | 3D | P2 | Minutes | Sheet-by-sheet viewer |
| E7 | CRT lattice embedding: *n* as a point in (ℤ/2)×(ℤ/3)×(ℤ/5)… | 3D | P2 | Minutes | Proof that "hidden manifolds" reduce to residues |
| E8 | Large-scale GPU rendering (10<sup>8</sup> points live) | 3D | P2 | Dev time | WebGPU renderer, 8K exports |
| F1 | Prime store to 10<sup>13</sup> and π(*x*) cross-check with primecount | Compute | P2 | Hours | Verified counts, Release files |
| F2 | Zeta zeros: Odlyzko and LMFDB tables, mpmath spot checks | Compute | P1 | Hours | 10<sup>6</sup> zeros cached, hashed |
| F3 | Reproducibility: one command, hashes, CI | Compute | P1 | Low | Every figure regenerable |
| F4 | Browser computation (Web Workers, WASM sieve) | Compute | P1 | Dev time | Live simulations on the site |
| G1 | Status tracker for the 2026 Riemann hypothesis claim | Proof | P1 | Low | Conditional/claimed labels kept current |
| G2 | Lean proofs of N Prime's own small claims | Proof | P2 | Days | Formal certificates for fault-table facts |
| G3 | Visual guide to what RH does and does not imply | Proof | P2 | Low | Explainer with the proved envelope |
| K1 | Map of the constants and every proven link through the primes | Constants | P1 (done) | Seconds | Network map, products checked to 10<sup>8</sup> |
| K2 | Formula search against a random-constant null | Constants | P1 (done) | Seconds | 123 Holm-corrected tests, heat map |
| K3 | Sums, nested radicals and series in the search; 10<sup>6</sup>-number null | Constants | P2 | Hours | Extended search table |
| K4 | Constants under conditions: running to 2 loops, temperature, density, Planck units | Constants | P2 | Minutes | "Where constants mingle" chart set |
| K5 | Where ζ values (Euler products) enter physics: QED, blackbody, Casimir, QCD | Constants | P1 | Low | Catalogue with checked numbers |
| K6 | Interactive constants map on the site | Constants | P2 | Dev time | Clickable map with the evidence behind every line |
| K7 | Digit and continued-fraction statistics at 10<sup>6</sup> terms | Constants | P3 | Hours | Normality tests vs null |

## Track A. Mathematics

### A1. Fault atlas v2: 25 formula families · P1
- **Goal:** extend the phase 1 fault table from 11 to about 25 families, so H1 rests on the whole literature, not a sample.
- **Method:** add Wilson's indicator, Gandhi's formula, the Fridman et al. constant, Wright's constant, Craig–van Ittersum–Ono partition identities, Lucas sequences, Cullen and Woodall numbers, primorial ± 1, factorial ± 1, Sophie Germain chains, Pierpont numbers, quadratic families from Conjecture F, and the Matiyasevich-type polynomial. Score all on purity, coverage, first failure and cost per prime.
- **Pros:** cheap, fully exact, directly tests the thesis. Every failure gets a picture.
- **Cons:** some families (constants, Diophantine polynomials) need arbitrary precision or random search, so "cost" must be defined carefully per family.
- **Limits:** a table of known formulas cannot rule out an unknown one; H1 stays an empirical classification, not a theorem.
- **Cost:** minutes to an hour; no storage.
- **Outcome:** fault table v2 and a gallery of failure pictures, one per family.

### A2. Bateman–Horn atlas of quadratic diagonals · P1
- **Goal:** test H2 at 10<sup>12</sup> on every diagonal of the Ulam spiral, not a sample of 1,005.
- **Method:** for each quadratic 4*n*² + *bn* + *c* in range, compute the Bateman–Horn constant (an Euler product over primes to 10<sup>7</sup>, error-bounded) and compare with observed counts. Map residuals across (*b*, *c*).
- **Pros:** turns the Ulam spiral from a picture into a measured, predicted object. Phase 1 already gave *r* = 0.99989.
- **Cons:** the constant converges slowly; truncation error must be propagated.
- **Limits:** agreement supports Conjecture F; it can never prove it.
- **Cost:** about an hour; the prime store to 10<sup>12</sup> is regenerated, not kept.
- **Outcome:** residual heat map; any diagonal more than 4σ off is reported.

### A3. Explicit formula with up to 10<sup>6</sup> zeros · P1
- **Goal:** show the primes being built from the zeros, and draw the RH envelope, which since November 2026 is claimed to be a theorem.
- **Method:** Riemann's explicit formula for π(*x*) and ψ(*x*), truncated at *K* zeros, for *K* = 10 … 10<sup>6</sup>; Gibbs ringing measured at each prime; Schoenfeld's √*x* ln *x* / 8π band drawn.
- **Pros:** the most direct "why" picture in prime theory; links maths and physics tracks.
- **Cons:** error decays slowly in *K*; to resolve primes near *x* you need about *x* zeros.
- **Limits:** a finite number of zeros can never reproduce the staircase exactly (phase 1 confirmed this).
- **Cost:** hours, using tabulated zeros (F2). Live web version runs with 10<sup>3</sup>–10<sup>4</sup> zeros.
- **Outcome:** live simulation on the site plus error-vs-*K* law with fitted exponent.

### A4. Prime races mod *q* · P2
- **Goal:** measure Chebyshev's bias for every modulus *q* ≤ 100 and every pair of residue classes.
- **Method:** running counts π(*x*; *q*, *a*) to 10<sup>12</sup>; compare the share of *x* where class *a* leads with the Rubinstein–Sarnak logarithmic densities.
- **Pros:** a famous, visual, testable phenomenon; GRH for Dirichlet *L*-functions is now claimed proved, which firms up the theory behind the densities (they still need the linear-independence hypothesis).
- **Cons:** logarithmic density converges very slowly; finite data can mislead (the 4*k* + 1 lead first appears at 26,861).
- **Limits:** cannot verify densities, only compare.
- **Cost:** about an hour.
- **Outcome:** race atlas with predicted vs observed lead shares.

### A5. Prime constellations · P1
- **Goal:** count twins, cousins, sexy primes, triplets, quadruplets and admissible *k*-tuples to *k* = 8 up to 10<sup>12</sup>, and compare with Hardy–Littlewood constants.
- **Method:** pattern matching on the sieve stream; singular series computed to high precision.
- **Pros:** cheap; phase 1 re-check already matched twins to 0.04% at 10<sup>9</sup>.
- **Cons:** higher tuples are rare, so error bars grow.
- **Limits:** the twin-prime conjecture stays open; data supports, never proves.
- **Cost:** about an hour.
- **Outcome:** constellation table and 2D/3D maps of where tuples sit in each layout.

### A6. Goldbach comet · P2
- **Goal:** plot the number of representations *r*(*n*) for every even *n* to 10<sup>9</sup> against the Hardy–Littlewood prediction.
- **Method:** FFT convolution of the prime indicator in blocks; residuals coloured by the prime factors of *n*.
- **Pros:** striking image; the bands are explained exactly by the singular series.
- **Cons:** convolution to 10<sup>9</sup> needs care with memory (blocking).
- **Limits:** verification is already known to 4 × 10<sup>18</sup>; the value is visual and statistical, not new verification.
- **Cost:** hours; a few GB RAM.
- **Outcome:** comet image, residual distribution, wallpaper.

### A7. Short intervals and Legendre squares · P2
- **Goal:** measure the fewest primes between *n*² and (*n* + 1)² and in [*x*, *x* + *x*<sup>θ</sup>] for several θ.
- **Method:** sliding counts on the prime store to 10<sup>12</sup>; compare with Cramér and Guth–Maynard-informed expectations.
- **Pros:** connects to open Legendre and Cramér conjectures, and to the 2024 Guth–Maynard result.
- **Cons:** extremes are dominated by a few records, so statistics are thin.
- **Limits:** Legendre's conjecture is open even under RH; data cannot settle it.
- **Cost:** about an hour.
- **Outcome:** worst-case tables and a "tightest squares" visual.

### A8. Prime-rich polynomial search · P2
- **Goal:** exhaustively rank quadratics *an*² + *bn* + *c* with small coefficients by prime count, run length and Bateman–Horn constant.
- **Method:** brute force over |*a*|, |*b*|, |*c*| bounds with a fast primality test; compare with known records (Euler, Fung–Ruby).
- **Pros:** fully reproducible and the natural baseline for H7.
- **Cons:** the search space grows cubically; known records are already well explored.
- **Limits:** no polynomial can be prime-only (survey Part 6), so the best result is "richer", never "perfect".
- **Cost:** about a day on 4 cores.
- **Outcome:** ranked list; any record beaten is checked against OEIS before being claimed.

## Track B. Physics

### B1. Structure factor at 10<sup>12</sup> · P1
- **Goal:** extend the phase 1 diffraction result (Torquato et al. reproduced on a 2<sup>22</sup> window) to many windows up to 10<sup>12</sup>, and test the predicted peak heights.
- **Method:** windowed FFT of the prime indicator, averaged over windows; compare peak heights at *k* = *a*/*q* with the singular-series formula.
- **Pros:** quantitative physics language for "hidden order"; precise predictions exist.
- **Cons:** windowing artefacts; normalisation choices matter.
- **Limits:** the peaks reflect residue classes, which we already know; the novelty is the measured scaling with height.
- **Cost:** hours; no stored data.
- **Outcome:** peak-height table and a live "diffraction" simulation.

### B2. Random-matrix statistics at scale · P1
- **Goal:** finish H5 with 10<sup>6</sup> zeros near the start and Odlyzko's zeros near height 10<sup>22</sup>.
- **Method:** nearest-neighbour spacing, pair correlation, number variance and spectral rigidity against GUE, including the known finite-height corrections (Bogomolny–Keating).
- **Pros:** strongest known link between primes and physics; precise targets.
- **Cons:** relies on external zero tables (F2); must verify a sample ourselves.
- **Limits:** agreement is evidence for the GUE conjecture, not a proof; RH (even if proved) does not imply GUE.
- **Cost:** hours with tables; computing 10<sup>6</sup> zeros ourselves with mpmath would take about a week, so tables are used.
- **Outcome:** full H5 verdict with finite-height corrections visible.

### B3. Primes as a gas · P3
- **Goal:** show ζ(β) as the partition function of the primon gas, with the Hagedorn-like transition at β = 1.
- **Method:** compute free energy, energy and specific heat from ζ and its derivatives; animate occupancy of prime "modes".
- **Pros:** cheap; beautiful teaching visual.
- **Cons:** mostly expository; no new data.
- **Limits:** a known dictionary, not a discovery tool.
- **Cost:** minutes.
- **Outcome:** interactive page.

### B4. Sonification of the explicit formula · P2
- **Goal:** hear the zeros: each zero as a tone, the sum as the prime staircase.
- **Method:** map each zero's height to a frequency and its contribution *x*<sup>ρ</sup>/ρ to amplitude on a log-time axis; render audio and video.
- **Pros:** engaging and faithful to the maths; good for the site and teasers.
- **Cons:** artistic choices (frequency scaling) must be documented.
- **Limits:** expository.
- **Cost:** minutes.
- **Outcome:** audio track and synced video.

### B5. Gap sequence as a time series · P2
- **Goal:** test whether consecutive gaps have correlations, long memory or low entropy beyond what residue constraints force.
- **Method:** autocorrelation, power spectrum, detrended fluctuation analysis and entropy rate of the gap sequence, against null sets from C1.
- **Pros:** standard physics toolkit; prior claims of "1/*f* noise in primes" can be tested properly.
- **Cons:** easy to over-interpret; residue constraints produce strong correlations by themselves.
- **Limits:** only beats the null or does not.
- **Cost:** about an hour.
- **Outcome:** spectra with null bands; a clear verdict on 1/*f* claims.

### B6. Quantum-chaos comparison · P3
- **Goal:** put zeta zeros beside spectra of chaotic billiards and GUE matrices so readers can see the shared fingerprint.
- **Method:** simulate GUE matrices and a stadium billiard spectrum; same statistics as B2.
- **Pros:** strong visual argument.
- **Cons:** billiard spectra cost effort to compute accurately.
- **Limits:** analogy, not evidence for a Hilbert–Pólya operator.
- **Cost:** hours.
- **Outcome:** comparison figure.

## Track C. Statistics and null models

### C1. Null-model library · P1
- **Goal:** for every visual, a random set that has the same density and residue structure as the primes, so "pattern" means "beats the null".
- **Method:** Cramér random set (probability 1/ln *n*), residue-preserving Cramér (only numbers coprime to the first *k* primes, re-weighted), and shuffled-gap sequences. One command, `nprime null`.
- **Pros:** the single most important guard against false discoveries in 3D and manifold work.
- **Cons:** a null too close to the primes hides real effects; a null too far exaggerates them. Several are needed.
- **Limits:** a null can only show that a pattern is or is not explained by what it preserves.
- **Cost:** minutes.
- **Outcome:** every gallery image gets a "null twin" beside it.

### C2. Last-digit transitions in every base · P1
- **Goal:** complete H4 with the Lemke Oliver–Soundararajan second-order term.
- **Method:** transition matrices for bases 3 to 36 up to 10<sup>12</sup>; fit the predicted (ln ln *x*)/ln *x* correction.
- **Pros:** sharp, published prediction; we already see the bias (17.9% repeats).
- **Cons:** the correction is small; needs 10<sup>12</sup> to resolve.
- **Limits:** the full law is conjectural.
- **Cost:** about an hour.
- **Outcome:** H4 verdict with confidence intervals.

### C3. Gap distribution models · P1
- **Goal:** explain why normalised gaps have variance 0.75, not 1, at 10<sup>9</sup> (survey Part 10), and track it to 10<sup>12</sup>.
- **Method:** compare with Cramér, Gallagher's Poisson limit and Hardy–Littlewood-corrected gap models; bootstrap CIs.
- **Pros:** a concrete, measurable deviation found by this project.
- **Cons:** convergence is logarithmically slow; we will not reach the limit.
- **Limits:** cannot prove the limiting distribution.
- **Cost:** about an hour.
- **Outcome:** variance-vs-height curve with model predictions.

### C4. Rigorous testing of H1–H7 · P1
- **Goal:** move every hypothesis from "first test" to "final test".
- **Method:** permutation tests, bootstrap intervals, Holm–Bonferroni across all tests; pre-registered thresholds from the proposal.
- **Pros:** makes the paper defensible.
- **Cons:** some tests need the large runs above first.
- **Limits:** statistics support or reject conjectures; they never prove them.
- **Cost:** hours.
- **Outcome:** final hypothesis table for the paper.

### C5. Anomaly scan · P3
- **Goal:** find regions where primes behave unusually (record gaps, tuple clusters, long race leads).
- **Method:** scan statistics with multiple-testing correction over windows to 10<sup>12</sup>.
- **Pros:** may surface pictures worth explaining.
- **Cons:** with enough windows something always looks unusual.
- **Limits:** exploratory only.
- **Cost:** days.
- **Outcome:** ranked list, clearly labelled exploratory.

## Track D. Machine learning and AI

### D1. Learnability benchmark v2 · P2
- **Goal:** test H6 against stronger models (transformers on digits in several bases, on residues, on gaps).
- **Method:** fixed train/test ranges far apart; baselines: residue-only logistic regression.
- **Pros:** answers a popular question rigorously; phase 1 already shows AUC 0.50 on binary digits.
- **Cons:** GPU time; easy to leak information through range choice.
- **Limits:** a negative result is only as strong as the models tried.
- **Cost:** a few GPU hours.
- **Outcome:** public benchmark with leaderboard.

### D2. Symbolic regression on error terms · P1
- **Goal:** find compact formulas for the residual π(*x*) − *R*(*x*) envelope and for gap statistics.
- **Method:** PySR on log-scaled data; every fitted law checked against known theory (explicit formula, Schoenfeld).
- **Pros:** may produce simple, publishable empirical laws.
- **Cons:** tends to rediscover known forms; risk of overfitting.
- **Limits:** a fitted law is empirical until proved.
- **Cost:** hours.
- **Outcome:** shortlist of laws with out-of-range validation.

### D3. Formula search (H7) · P2
- **Goal:** design new prime formulas or layouts that beat a named classic on one metric.
- **Method:** evolutionary search plus LLM-proposed programs (FunSearch/AlphaEvolve style), scored by the fault harness; candidates must pass A1 scoring on held-out ranges.
- **Pros:** the creative core of phase 5; the harness already exists.
- **Cons:** search can game the metric; human review needed.
- **Limits:** cannot beat impossibility results (no prime-only polynomial; no learnable formula per Kolpakov–Rocke heuristics).
- **Cost:** days of CPU; small LLM budget.
- **Outcome:** candidate formulas released on GitHub with scores; only verified wins are announced.

### D4. Unsupervised maps of residue vectors · P2
- **Goal:** test whether "hidden manifolds" in prime data exist beyond residue structure.
- **Method:** represent *n* by its residues mod the first *k* primes; UMAP, PCA and autoencoders; compare primes with C1 nulls.
- **Pros:** direct, honest answer to the manifold question.
- **Cons:** embeddings produce attractive shapes from any data.
- **Limits:** by the Chinese remainder theorem, residue vectors are a torus; expect the result "the manifold is the CRT torus".
- **Cost:** hours.
- **Outcome:** 3D embeddings with null comparison.

### D5. Topological data analysis · P3
- **Goal:** measure loops and voids (Betti numbers) in prime point clouds from 2D and 3D layouts.
- **Method:** persistent homology (Ripser) on sampled clouds, vs nulls.
- **Pros:** quantifies "shape", which is what 3D visuals claim to show.
- **Cons:** computational cost grows fast with point count.
- **Limits:** topology of a layout is partly a property of the layout.
- **Cost:** hours on samples of 10<sup>4</sup>–10<sup>5</sup> points.
- **Outcome:** Betti curves and a verdict.

### D6. AI literature and claim checker · P2
- **Goal:** every sentence on the site that states a fact links to a source or a computation.
- **Method:** AI-assisted extraction of claims, matched to the survey's reference list and the results JSON; human review.
- **Pros:** protects credibility as the site grows.
- **Cons:** needs upkeep.
- **Limits:** AI is a tool here, never a source of truth.
- **Cost:** low.
- **Outcome:** claim table per page.

## Track E. 3D, surfaces and folded manifolds

The idea that primes hide 3D or multi-sheeted structure is worth testing, and every layout below is built so it can be tested. The expected answer, from the survey, is that most 3D structure will reduce to residue classes and quadratic polynomials. Where it does not, that is a finding.

### E1. 3D Ulam: cubic spiral shells · P1
- **Goal:** extend the Ulam spiral to a cube that grows shell by shell.
- **Method:** walk integers over cube shells; mark primes; detect planes and lines of high density; compare with C1 nulls and with Bateman–Horn predictions for the cubic and quadratic forms that lie on those planes.
- **Pros:** natural 3D generalisation; easy to explore live.
- **Cons:** many shell orderings exist; results depend on the walk.
- **Limits:** planes will correspond to polynomials in *n*; the layout cannot reveal more than those polynomials carry.
- **Cost:** minutes for 10<sup>7</sup> points.
- **Outcome:** live 3D viewer and measured plane densities.

### E2. Prime torus and cylinder · P1
- **Goal:** show residue structure as geometry: wrap the number line around a cylinder of circumference *q*, or a torus (*n* mod *a*, *n* mod *b*).
- **Method:** primes as points on the surface; animate *q* from 2 to 210.
- **Pros:** exact, explainable, and the clearest picture of why polar arms and Ulam lines appear.
- **Cons:** expected result, so pedagogical rather than new.
- **Limits:** this is the Chinese remainder theorem drawn in 3D.
- **Cost:** minutes.
- **Outcome:** interactive torus with residue classes highlighted.

### E3. Log-polar helix and conical spirals · P1
- **Goal:** lift the polar plot (*p*, *p*) into 3D using height ln *p* or √*p*, so density change becomes visible.
- **Method:** helix and cone layouts; test H3 arms in 3D; nulls beside.
- **Pros:** fixes the 2D plot's crowding; clean wallpapers.
- **Cons:** choice of height map changes appearance.
- **Limits:** arms remain residue-class artefacts (H3 supported).
- **Cost:** minutes.
- **Outcome:** helix viewer and video.

### E4. The zeta landscape · P1
- **Goal:** draw |ζ(*s*)| and arg ζ(*s*) as a 3D surface over the critical strip, with zeros as wells on the line Re *s* = ½.
- **Method:** precomputed grid with mpmath, then rendered in WebGL; domain-colouring phase portrait.
- **Pros:** the most direct picture of what the Riemann hypothesis is about, timely after the 2026 claim.
- **Cons:** grid resolution at large heights is expensive.
- **Limits:** a picture of the landscape is not evidence for RH.
- **Cost:** minutes for |Im *s*| ≤ 100; hours for higher windows.
- **Outcome:** live surface, fly-through video.

### E5. Primes in other number systems · P2
- **Goal:** show genuinely multi-dimensional primes: Gaussian primes (2D), Eisenstein primes (2D, hexagonal), Hurwitz quaternion primes (4D, projected to 3D).
- **Method:** norm-based primality; 4D to 3D via stereographic projection, with rotation.
- **Pros:** real higher-dimensional prime structure with symmetry groups; strongly visual.
- **Cons:** the quaternion case needs careful definitions (unit groups, associates).
- **Limits:** these are primes of other rings; they reflect ordinary primes through norms and splitting laws.
- **Cost:** minutes.
- **Outcome:** 3D viewer of 4D primes, with the splitting law explained.

### E6. Multi-sheet manifolds · P2
- **Goal:** test the "folded manifold" idea: map primes through *z* → *z*<sup>*k*</sup>, *z* → *z*<sup>1/*k*</sup> (Riemann surfaces with *k* sheets) and the log map, and see whether sheets separate prime classes.
- **Method:** place primes on the complex plane (polar or Gaussian), lift through covering maps; colour by residue; compare sheets statistically with nulls.
- **Pros:** answers the folding question directly with a clear null.
- **Cons:** high risk of beautiful but empty pictures.
- **Limits:** sheets of *z*<sup>1/*k*</sup> correspond to angles mod 2π/*k*, which are residue-class effects for (*p*, *p*) layouts.
- **Cost:** minutes.
- **Outcome:** sheet viewer plus a table of which sheets differ from the null and why.

### E7. CRT lattice embedding · P2
- **Goal:** show that the "space" primes live in, after sieving by the first *k* primes, is a product of circles (a torus of dimension *k*), and that primes fill its allowed cells nearly uniformly (Dirichlet).
- **Method:** project the *k*-torus to 3D; animate *k* from 2 to 6; measure cell occupancy vs equidistribution.
- **Pros:** gives a rigorous "manifold" for primes and connects every layout above.
- **Cons:** abstract; needs a good explainer.
- **Limits:** equidistribution is a theorem; the visual adds intuition, not truth.
- **Cost:** minutes.
- **Outcome:** explainer page and animation.

### E8. Large-scale GPU rendering · P2
- **Goal:** render 10<sup>8</sup> primes live in the browser and export 8K stills.
- **Method:** WebGPU (WebGL2 fallback), level-of-detail, point sprites; primes generated in a Web Worker.
- **Pros:** makes the site's simulations feel instant.
- **Cons:** browser support varies; phones need lower limits.
- **Limits:** none mathematically; engineering only.
- **Cost:** development time.
- **Outcome:** shared renderer used by E1–E7.

## Track F. Computation

### F1. Prime store to 10<sup>13</sup> · P2
- **Goal:** extend verified counts beyond 10<sup>12</sup> and cross-check with primecount.
- **Method:** segmented sieve on a home desktop; primecount as independent check; no prime lists stored in Git (storage rule).
- **Pros:** larger heights sharpen C2 and C3.
- **Cons:** phase 1 reached 10<sup>12</sup> in about 5 minutes on 4 cores, so 10<sup>13</sup> takes roughly an hour and 10<sup>14</sup> most of a day; statistics that need the primes themselves (not just counts) cost more.
- **Limits:** π(*x*) is known to 10<sup>29</sup>; this is for our statistics, not records.
- **Cost:** an hour (10<sup>13</sup>) to a day (10<sup>14</sup>) of CPU.
- **Outcome:** verified counts and summary statistics in GitHub Releases.

### F2. Zeta zeros · P1
- **Goal:** 10<sup>6</sup> zeros for A3 and B2 with integrity checks.
- **Method:** download Odlyzko's and LMFDB tables; spot-check 1,000 zeros with mpmath; hash and cache.
- **Pros:** saves a week of compute.
- **Cons:** dependence on external data.
- **Limits:** tables are themselves computations; we check samples, not all.
- **Cost:** hours.
- **Outcome:** cached, hashed zero sets.

### F3. Reproducibility · P1
- **Goal:** anyone can regenerate every number and figure.
- **Method:** `nprime atlas` extended to all new approaches; CI runs a small version on every commit; SHA-256 of every result file.
- **Pros:** credibility.
- **Cons:** maintenance.
- **Limits:** none.
- **Cost:** low.
- **Outcome:** green CI and a reproducibility badge.

### F4. Browser computation · P1
- **Goal:** every simulation on the site runs live, computed in the reader's browser.
- **Method:** Web Workers and a WASM segmented sieve; zeros shipped as a compressed file (12,000 zeros in about 52 KB).
- **Pros:** no servers, no data downloads, honest "live" computation.
- **Cons:** limits on phones; must cap sizes.
- **Limits:** large heights (10<sup>12</sup>) stay offline.
- **Cost:** development time.
- **Outcome:** live simulations for A3, B1, E1–E4.

## Track G. Formal proof and the 2026 Riemann hypothesis claim

### G1. Status tracker · P1
- **Goal:** keep the site honest as the Alpöge–Claude RH claim is examined.
- **Method:** a status line on the survey (Claimed, Accepted, Withdrawn) with sources; every N Prime result that depends on RH is tagged.
- **Pros:** cheap, important for credibility.
- **Cons:** needs watching.
- **Limits:** we report status; we do not adjudicate the proof.
- **Cost:** low.
- **Outcome:** an up-to-date status box.

### G2. Lean proofs of N Prime's own small claims · P2
- **Goal:** formal certificates for exact facts in the fault table (for example, Euler's polynomial is composite at 40; Fermat *F*<sub>5</sub> is composite).
- **Method:** Lean 4 with Mathlib; `decide` and `norm_num` for finite facts.
- **Pros:** first-class rigour for the exact part of the work.
- **Cons:** learning curve; little value for statistical claims.
- **Limits:** statistics and conjectures cannot be formalised this way.
- **Cost:** days.
- **Outcome:** a small Lean file in the nprime repository.

### G3. What RH does and does not imply · P2
- **Goal:** a visual explainer of the survey's Part 9.
- **Method:** the proved envelope on the staircase error (A3), the deterministic Miller test, and a list of problems RH leaves open.
- **Pros:** timely and clarifying.
- **Cons:** must be updated if the status changes.
- **Limits:** expository.
- **Cost:** low.
- **Outcome:** explainer page.

## Track K. Constants and primes (phase 6, added in v1.1)

nihal's question (6 December 2026): the universal constants hold only under limited conditions, so map how they interact where they meet, try every combination of one or more of them, and see whether the primes take part. The letter H is skipped so that approach IDs do not clash with hypotheses H1–H7. Results so far are on the [Constants and primes](/n-prime/constants/) page.

### K1. Map of the constants and proven links · P1 (done v1)
- **Goal:** one picture of every known link between the mathematical constants, the constants defined by primes and the measured physical constants.
- **Method:** a catalogue (CODATA 2022, PDG 2024, mpmath), each link labelled theorem, law, condition or numerology; every product or sum over primes computed to 10<sup>8</sup>.
- **Pros:** separates what is proven from what is claimed; cheap.
- **Cons:** a map only shows links already known.
- **Limits:** a missing line means "no link known", not "no link".
- **Cost:** seconds.
- **Outcome:** done: 10 prime recipes converge (π²/6 to 5 × 10<sup>−10</sup>), Lucas's Fibonacci law holds for all primes below 20,000.

### K2. Formula search against a random-constant null · P1 (done v1)
- **Goal:** test whether any physical constant is a simple formula in π, *e*, φ, γ, ζ(3), ln 2 or the primes.
- **Method:** every monomial (*p*/*q*)·∏ *b*<sup>*e*</sup> over six alphabets (to 10.7 million formulas), fit floored at measurement precision, p-value from 20,000 random look-alike numbers, Holm correction.
- **Pros:** makes the look-elsewhere effect visible and measurable.
- **Cons:** monomials only.
- **Limits:** "no evidence" is not proof that no formula exists.
- **Cost:** seconds.
- **Outcome:** done: only ζ(2) = π²/6 survives; no physical constant beats chance; Lenz's 6π⁵ is 1.1 million σ off today's value.

### K3. Sums, nested formulas and series · P2
- **Goal:** extend K2 to sums (such as 4π³ + π² + π), nested roots and short series, the forms most published numerology uses.
- **Method:** enumerate expression trees up to a size limit; deduplicate by value; null with 10<sup>6</sup> random numbers.
- **Pros:** closes the obvious loophole in K2.
- **Cons:** the formula count grows explosively, so the null must grow with it.
- **Limits:** same as K2.
- **Cost:** hours.
- **Outcome:** extended table; any survivor is checked against the literature before it is mentioned.

### K4. Constants under conditions · P2
- **Goal:** show how "universal" constants change where they mingle: with energy (running couplings to two loops, electroweak unification near 100 GeV), temperature (the QCD transition), density, and at the Planck scale where *G*, ħ and *c* meet.
- **Method:** published running equations and lattice results; Planck-unit dimensionless groups.
- **Pros:** makes the "limited conditions" in the question exact.
- **Cons:** relies on published physics, so it is a map, not a measurement.
- **Limits:** beyond tested energies the curves are extrapolations.
- **Cost:** minutes.
- **Outcome:** a chart set and a table of each constant's range of validity.

### K5. Where Euler products enter physics · P1
- **Goal:** catalogue every place a ζ value or *L*-value (so, a product over the primes) sits inside a tested physical law, with the number checked: ζ(3) in the electron's *g*−2 (done in v1, agrees to 0.2σ), ζ(4) = π⁴/90 in the Stefan–Boltzmann law, ζ(3) in the photon density of blackbody radiation, ζ(−3) in the Casimir force, ζ(3) and ζ(5) in QCD β-functions.
- **Method:** derive or cite each formula, compute the constant from the Euler product to 10<sup>8</sup>, compare with the measured value.
- **Pros:** the honest form of "primes in physics".
- **Cons:** the primes enter through mathematics (integrals), not because nature "uses" primes; the page must say so.
- **Limits:** expository plus numerical checks.
- **Cost:** low.
- **Outcome:** a catalogue page with a check for every entry.

### K6. Interactive constants map · P2
- **Goal:** let readers click any constant or line and see the theorem, law or failed test behind it.
- **Method:** the K1 graph as JSON, drawn in the browser.
- **Pros:** the most direct way to show proven vs claimed.
- **Cons:** development time.
- **Limits:** same content as K1.
- **Cost:** development time.
- **Outcome:** live map on the site.

### K7. Digits and continued fractions at scale · P3
- **Goal:** extend the v1 tests (3,000 continued-fraction terms, 500 digit prefixes) to 10<sup>6</sup> terms.
- **Method:** Gauss–Kuzmin and Khinchin tests, prime share, prime prefixes, all against random-digit nulls.
- **Pros:** answers the "primes hidden in π" question at a scale nobody can argue with.
- **Cons:** expected to confirm randomness.
- **Limits:** cannot prove normality.
- **Cost:** hours.
- **Outcome:** table and one figure.

## What is deliberately not on the roadmap

- **Claims to prove the twin-prime or Goldbach conjectures.** No approach here could do so; N Prime measures and explains.
- **Storing prime datasets in Git.** All data is regenerated locally (storage rule).
- **"Prime prediction" from machine learning beyond the sieve.** Phase 1 and the literature show it fails; D1 tests this, it does not promise it.
- **Numerology** (patterns in digits of famous constants, "sacred geometry"). Excluded unless a pattern beats a stated null model; K2 is that test, and so far nothing has passed it.

## Order of work

1. **Now (P1):** C1 nulls, F2 zeros, F3 and F4 infrastructure, then A1, A2, A3, A5, B1, B2, C2, C3, C4, D2, E1–E4, G1, K5 (K1 and K2 done).
2. **Next (P2):** A4, A6, A7, A8, B4, B5, D1, D3, D4, D6, E5–E8, F1, G2, G3, K3, K4, K6.
3. **Exploratory (P3):** B3, B6, C5, D5, K7, run only if earlier results justify them.

Each completed approach gets a research-log entry, a results update and, when it changes the plan, a new version of this roadmap.
