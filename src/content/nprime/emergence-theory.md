---
title: "When is something emergent? A general theory of emergence"
summary: "One rule for three questions: when something counts as emergent (one nat of information beyond its parts), when it can emerge (onset sizes and three grades), and when a second level emerges on top of the first (a nat ledger and a renormalised-coupling rule). Then the rule is applied to time, gravity, physical constants, temperature, life and consciousness."
status: In progress
order: 0.65
date: 2026-12-08T01:05:00-05:00
updated: 2026-12-08T01:05:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Emergence-Theory-Paper-v1.0.pdf" }
  - { label: "Paper source (LaTeX)", href: "/downloads/science/n-prime/Emergence-Theory-Paper-v1.0-source.tar.gz" }
  - { label: "All numbers (JSON)", href: "/n-prime/emergence-theory/results.json" }
  - { label: "Code and write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/EMERGENCE_THEORY.md" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Earlier: how large must a crowd be?", href: "/n-prime/emergence/" }
parts:
  - { name: "Survey of existing theories (Landau, RG, causal emergence, Ψ/ΦID, closure hierarchies, computational mechanics)", done: true }
  - { name: "Definition: one nat beyond the parts, and one nat beyond the twin", done: true }
  - { name: "Proofs: no emergence without correlation, nat ledger, extensive grade", done: true }
  - { name: "Second levels: renormalised-coupling rule, exact level-2 onset constant", done: true }
  - { name: "Tests: exact Ising and Curie–Weiss, Kuramoto modules, block percolation", done: true }
  - { name: "Time, gravity, constants, life, consciousness: verdict table", done: true }
  - { name: "Short-range lattices and frozen disorder on the hierarchy rule", done: false }
  - { name: "Real multi-level data (neurons → areas, cells → tissues)", done: false }
versions:
  - version: "1.0"
    time: 2026-12-08T01:05:00-05:00
    pdf: /downloads/science/n-prime/Emergence-Theory-Paper-v1.0.pdf
    changes:
      - "First draft (11 pages). Code nprime PR #108."
      - "PDF SHA-256 d16700ecbd393c66782383d6cd777a2399c5926bb872e907dd63abae8f914170"
      - "Source bundle SHA-256 7f6b6e9e0ec45bf11f8d999debc5b4755a6697762f2437fa548cdb667f461258"
---
**Companion study to the flagship paper.** Nihal Vellaramkallingal Sulaiman, 8 December 2026.

**The question.** When can something be called an emergent phenomenon? When can it emerge? And when does a second phenomenon emerge alongside the first, or after it, once more conditions are met? Is there one general theory for all three?

**The short answer.**

1. **Something is emergent when the whole tells you at least one nat more than its parts would if they were shuffled.** Keep every part as it is, destroy only the connections between parts, and compare. If one look at the big-picture quantity tells the real system from the shuffled one by a factor of about e (2.7) in likelihood, the quantity is emergent. Independent parts can never pass this test (**proven**).
2. **A new phase emerges when the whole also tells itself apart from its twin across the tipping point by one nat.** That is the rule of the flagship paper. It gives the onset size N\* ≈ 0.8417 ε^−2 in the simplest magnet (**proven**). Collective structure shows up much earlier, at about 10 to 15 members near any tipping point, even below it.
3. **Emergence comes in grades.** The extra information stays bounded (structure without a new phase), grows like √N (at the tipping point), or grows in proportion to N (a new phase). The last grade has a general proof.
4. **A second level emerges when the groups themselves become the parts.** Its coupling is the coupling between groups times the squared order inside them. So the first emergence makes the second one easier: ordered blocks of n members need a coupling about n times weaker to line up with each other. Each level needs its own nat, and all levels together cannot spend more than the total correlation of the parts (the **nat ledger**, proven).
5. **Applied to fundamental physics:** the arrow of time and hadron masses pass; temperature of an ideal gas is an *aggregate*, not emergent; c, ħ and G are outside the test; gravity and spacetime are open (emergent in holographic models); consciousness cannot be decided by this test.

## Start here: words used on this page

- **Part:** one member of the system: a spin, an oscillator, a node, a molecule.
- **Macro variable:** one number that describes the whole: total magnetisation, the share in the biggest cluster, how much the oscillators agree.
- **Shuffled copy:** the same parts with the same individual behaviour, but no connection between them.
- **Nat:** the natural unit of information. One nat means a likelihood ratio of e ≈ 2.7 on average.
- **Collective information C:** how many nats the macro variable of the real system carries beyond the shuffled copy.
- **Total correlation:** all the information shared among the parts. It is the most any macro variable can show.
- **Labels:** **Proven** = a theorem with a proof in the paper. **Exact** = computed with no sampling. **Derived** = a short argument, checked exactly. **Measured** = simulation. **Conjecture** = proposed, not proven. **Speculative** = an opinion.

## 1. What was already known

Anderson's *More is different* (1972) made the point. Landau theory says when a new phase exists for an infinite system. The renormalisation group explains why big systems forget their small details. Information-based theories made it computable: Hoel's causal emergence (2013, and version 2.0 in 2025) compares cause and effect at small and large scales; Rosas, Mediano and colleagues (2020) gave the test Ψ > 0 for a macro variable that predicts its own future better than the parts, and in 2024 a hierarchy of "closed" levels; Crutchfield's computational mechanics measures the structure a process needs. What none of them gives is a single threshold that answers *is it emergent*, *at what size* and *when does the next level appear* in the same units. That is what this study adds. The pieces of the proofs (total correlation, data processing) are textbook; the rule for cluster-to-cluster synchronisation was known for oscillators. The unified rule, the grades, the ledger and the constants are new as far as I could find.

## 2. The ledger: every level pays from one budget

![Bar chart over eight temperatures of a 4×4 magnet. Blue bars: information carried by four 2×2 blocks. Orange bars on top: information carried by the whole beyond the blocks. Black marks: total correlation, always at or above the bars](/n-prime/emergence-theory/g1_ledger.jpg)

**What you see.** A 4×4 magnet, computed exactly over all 65,536 states. Blue: what the four 2×2 blocks carry beyond their shuffled spins. Orange: what the whole carries beyond the shuffled blocks. Black: the total correlation.

**What to notice.** The bars never pass the black mark, at any temperature (**proven** and checked). At low temperature the two levels use almost the whole budget (10.35 of 10.35 nats). Near the tipping point (T ≈ 2.27) each block carries 1.16 nats and the whole 1.44 nats more, so both levels are emergent and the four blocks emerge together. At T = 4 the total correlation is still 1.39 nats, but the whole shows only 0.95: correlation is needed, but it is not enough.

## 3. Three grades, and two different questions

![Left: three curves of collective information against group size, flat below the tipping point, rising like a square root at it, rising in a straight line above it. Right: group size needed for one nat, small and flat for the shuffle test, rising steeply as one over epsilon squared for the twin test](/n-prime/emergence-theory/g1_grades.jpg)

**What you see.** The simplest magnet (Curie–Weiss), exact up to a million members. Left: the collective information of the magnetisation below, at and above the tipping point. Right: the group size where one nat is reached, for the shuffle test and for the twin test.

**What to notice.** Below the tipping point the information stops growing at 1.195 nats, exactly the predicted ½(χ − 1 − ln χ). At the tipping point it grows like 0.585 √N. Above it, it grows in proportion to N at 0.2361 nats per member, exactly the large-deviation rate of the shuffled copy. On the right: the shuffle test is passed at 10 to 15 members near the tipping point, on both sides; the twin test needs 0.8417 / ε² members. **Collective structure comes long before a new phase.** Critical opalescence in fluids is the familiar example.

## 4. A second level: the groups become the parts

![Left: the threshold for blocks to align falls as one over block size. Right: the group count needed for the second level, times epsilon squared, approaches dashed lines set by the shape of the block law](/n-prime/emergence-theory/g1_hierarchy.jpg)

**What you see.** A two-level magnet: K blocks of n spins, strong coupling inside blocks, weak coupling G between them. Left: the coupling G at which the blocks line up. Right: how many *blocks* the second level needs to pass its own one-nat twin test.

**What to notice.** Once the blocks are ordered, the second level needs a coupling of only about 1/(n m²), where m is the order inside a block: 640-spin blocks need a coupling 640 times smaller. The second level's onset is counted in blocks, and its constant is 0.8417 × λ/2, where λ measures how two-sided the block law is (λ = 2 for a simple ±1 spin). Extrapolated, the exact values agree with this within 0.4%. The whole cascade needs n × K\* members.

![Left: oscillator clusters synchronising, plotted against the renormalised coupling. Right: share of local giant clusters merged into one, against the renormalised coupling, three curves on one dashed curve](/n-prime/emergence-theory/g1_cascades.jpg)

**The same rule in two more systems (measured).** Right: 400 blocks of 1,000 nodes. Each block has its own giant cluster; the giants join into one when n S² c_out passes 1, and the measured share follows the Erdős–Rényi curve within 0.01 for three different inner densities. Left: 200 clusters of 100 oscillators. Rigid clusters line up close to the predicted K₂ r² = 2Δ₂. Soft clusters line up earlier than predicted, because the global pull also tightens each cluster: the upper level feeds back on the lower one.

**The hierarchy rule (conjecture).** A level emerges from the level below when (i) its parts have emerged, (ii) the coupling between them, times their squared order, passes the level's threshold, and (iii) there are enough of them, K\* ≈ c ε^−ν̄. The micro parts needed for L levels is the product of the level onsets, and all levels share one budget of total correlation.

## 5. Is time emergent? Gravity? The constants?

| Candidate | Evidence under the criteria | Verdict | Confidence |
|---|---|---|---|
| Arrow of time | The twin test between a process and its time reverse equals the mean entropy produced (Kawai, Parrondo, Van den Broeck 2007): the arrow appears at one k_B of entropy production and grows with particle number. Needs a low-entropy start, which the test does not explain. | **Emergent** (new-phase grade) | High |
| Relational time (Page–Wootters) | Time is the clock–world correlation, ln N_T = I(t; X). Emergent when N_T ≥ e. Memoryless systems never qualify (N_T ≤ 1.142); record clocks after Np ≥ 1.72 records; counting clocks need at least about 93 nats of entropy production. | **Emergent** where defined | Medium |
| Thermal time (Connes–Rovelli) | Time flow from the statistical state; no parts/null computed yet. | Plausibly emergent, untested | Low |
| Temperature, pressure (ideal gas) | Parts independent, so collective information is exactly zero. They sharpen only by averaging (1/√N). Interactions add an emergent part (non-ideal gases, phase changes). | **Aggregate, not emergent** | High |
| Gravity | Einstein's equations follow from thermodynamics of horizons (Jacobson 1995); entropic gravity (Verlinde 2011) is disputed; the microscopic parts are unknown, so C cannot be computed. | Open; plausibly emergent | Low–medium |
| Spacetime geometry | In holography, area equals entanglement (Ryu–Takayanagi); removing entanglement pulls regions apart (Van Raamsdonk); ER = EPR. A product state has no geometry, as the theory requires. Shown in model universes, not ours. | Emergent in holographic models; open for ours | Medium (models), low (nature) |
| c, ħ, G | Unit conversion factors, not macro variables of any parts. | Outside the test | High |
| Running couplings (α at a scale) | 1/137.036 at low energy vs about 1/128 at the Z mass: screening by the vacuum. The scale dependence is a coarse-graining effect; the deepest value is unexplained. | Scale dependence **emergent**; base value open | Medium–high |
| Proton and other hadron masses | About 99% of the proton's mass is QCD binding, reproduced by lattice QCD. | **Emergent** | High |
| Dimensionless constants (α at zero energy, mass ratios) | No accepted micro theory, no parts, no null. | Untestable now | — |
| Classical facts (quantum Darwinism) | A fact is classical when many pieces of the environment hold copies of it: collective information in correlations. | **Emergent** | Medium–high |
| Life | Autocatalytic sets switch on above a catalysis level; molecules → cells → organisms are nested levels. Not computed here. | **Emergent** (many levels) | High (qualitative) |
| Consciousness | Speculative. Any integration-based theory must pass C ≥ 1 nat, but a 4×4 magnet passes too, so this is necessary only. | Not decidable by this test | Speculative |

**Two verdicts that may surprise.** Temperature is often called emergent. Under this test it is an aggregate: an ideal gas is a crowd of independent particles, and its temperature becomes sharp only by averaging. The arrow of time, by contrast, is a clean case of emergence, with an exchange rate of one nat per k_B of entropy produced.

## 6. Where this stops

The parts must be known: for quantum gravity and the dimensionless constants they are not, so the test cannot run. The second-level rule is derived for well-mixed (mean-field) levels; magnets on a short-range grid and systems with frozen disorder need their own treatment. One nat is a convention, like 95%; a different threshold changes the constants, not the laws.

## Data and code

Every number comes from `nprime emergence-theory` (about 6 minutes on four cores) and `nprime emergence-theory-paper` in [nprime](https://github.com/nihalunfc/nprime). Paper status: Draft v1.0, on the [Publications](/publications/) page.
