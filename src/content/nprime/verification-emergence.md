---
title: "Verification of the emergence paper"
summary: "\"When is something emergent?\" was checked twice more, like the other 36 papers: every proof step re-derived, every headline number recomputed with independent code (including a fresh reanalysis of the mouse-brain recordings), then a hostile-referee pass. Version 2.1 follows; no result is withdrawn."
status: Live
order: 1.64
theme: verification
date: 2026-12-08T15:05:00-05:00
updated: 2026-12-08T15:05:00-05:00
links:
  - { label: "Full verification record (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-08-emergence-theory.md" }
  - { label: "Independent check scripts", href: "https://github.com/nihalunfc/nprime/tree/main/docs/reviews/emergence-checks" }
  - { label: "The paper's page", href: "/n-prime/emergence-theory/" }
  - { label: "Gravity under the test", href: "/n-prime/emergent-gravity/" }
  - { label: "Verification of the last six papers", href: "/n-prime/verification-final/" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "Pass 1: proofs re-derived, key numbers recomputed", done: true }
  - { name: "Pass 2: claims, prior work, statistics, labels", done: true }
  - { name: "Version 2.1 on the paper page and Publications", done: true }
  - { name: "Version 2.1 as a new Zenodo version", done: false, state: waiting, note: "Version 2.3 is prepared; the new Zenodo version is made from the author's Zenodo account" }
  - { name: "Specialist checks of the items listed below", done: false, state: waiting, note: "Needs outside specialists in each field to read the flagged items; requests go out with the paper" }
---
**Verification pass, 8 December 2026.** "When is something emergent?" (v2.0, published on Zenodo as [10.5281/zenodo.24982327](https://doi.org/10.5281/zenodo.24982327)) was the one paper of the final set whose only check had been done inside its own study. It has now had the same independent two-pass review as the other 36. The first pass re-derived every proposition, theorem and corollary and recomputed the numbers with code written separately from the study code, often by a different route. The second pass read the paper the way a hostile referee would.

| Paper | Verdict | Version now |
|---|---|---|
| [When is something emergent?](/n-prime/emergence-theory/) | Corrected (one theorem's statement, four values, wording, prior work) | v2.1 |

**What was recomputed independently.** The three grades of Curie–Weiss emergence (1.195 nats, 0.585 √N, 0.2361 N), the one-nat twin constant 0.8417, and the 4 × 4 Ising nat ledger at every temperature. Every entry of the block-law table of the hierarchy theorem, to four decimals. The level-2 onset constants for blocks of 20, 80 and 320 spins, by an exact one-dimensional integral rather than the study's convolutions (all within 0.32% of the prediction). The oscillator thresholds, and growth rates from a separate Ott–Antonsen simulation of 8,000 clusters. All 228 nested hierarchical magnets, with the method first checked against brute-force enumeration. Block percolation. The Onsager area law of random tensor networks, the SYK ground entropy 0.2324, slope 0.395 and ground energy −0.0406 from a separate Schwinger–Dyson solver, the one-loop Standard Model numbers (Higgs mass 134 GeV from a vanishing Planck-scale coupling, top quasi-fixed point 221 GeV, QCD amplification 47), and the causal-set tests. The three Neuropixels sessions of the mouse brain were downloaded and reanalysed from the raw spike times: 1,346 neurons, correlation pattern r = 0.84–1.00, about half the size, renormalised coupling 0.24–0.40, all as published.

**What stands.** Every proof, the nat ledger, the hierarchy theorem, the oscillator threshold, the level budget, the brain result, and every number in the abstract.

**What changed in version 2.1.**
- *Extensive grade.* The theorem now covers a macro variable that settles near any of a few values, so it applies to the symmetric ordered phase (magnetisation near +m* or −m*) used to show that the bound is tight. The proof is the same.
- *Shuffle onset.* Just above the tipping point the shuffle test is passed at 13 members or fewer for every distance up to 20%. Just below it the same holds within 2% of the tipping point; further below, more members are needed (17, 24 and 138 at 5%, 10% and 20%).
- *Brain areas.* The 1,346 neurons lie in 16 distinct areas; the count of 17 is area recordings, because one thalamic nucleus (VPM) appears in two sessions.
- *Ordered cap.* In the nested magnets, ordered blocks are only nearly two-valued, so their nodes sit within 0.003 nats of the cap (k − 1) ln 2 rather than below it exactly. A binary node still never reaches one nat (largest 0.696).
- *Causal sets.* With 1,000 orders per side, a 2D sprinkling is told from a random order of the same density at about 35 elements (between 32 and 40); 4D stays at 24.
- *Gravity readings.* The SYK criterion βJ ≤ cN and the Planck patch of 4 Planck areas count thermodynamic or horizon entropy, so they are labelled an analogue of the one-nat test.
- *Constants.* Hypercharge forgets 1.04 nats on the chosen starting range and 0.75 on a narrower one, so it is borderline. The Higgs result holds on other ranges (2.32 nats), and the paper notes that the measured trajectory ends slightly below zero at the Planck scale, outside the range used.
- *Prior work.* Parts (ii)–(v) of the hierarchy theorem are the known phase diagram of the generalised Curie–Weiss model (Ellis and Newman 1978; Ellis 1985), applied with a whole group as the "spin". What is new is that reading. Sakharov's induced gravity is now cited.

**For specialists.** A probabilist's view on whether the strict sub-Gaussian form of the generalised Curie–Weiss threshold already appears in the literature. A high-energy theorist's view on reading Schwarzian entropy as gravitational information.

**Zenodo.** The published record keeps version 2.0. Version 2.1 is prepared as a new Zenodo version of the same record.
