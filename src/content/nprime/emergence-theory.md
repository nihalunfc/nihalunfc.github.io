---
title: "When is something emergent? A general theory of emergence"
summary: "One rule for three questions: when something counts as emergent (one nat of information beyond its parts), when it can emerge (onset sizes and three grades), and when a second level emerges on top of the first (a nat ledger and a proven hierarchy theorem). It explains why loose oscillator clusters synchronise early, bounds how many levels N parts can support, is tested on neurons, brain areas and the mouse brain, and is applied to time, gravity, constants, temperature, life and consciousness."
status: In progress
order: 0.65
theme: emergence
date: 2026-12-08T01:05:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v2.3 (PDF)", href: "/downloads/science/n-prime/Emergence-Theory-Paper-v2.3.pdf" }
  - { label: "Paper source (LaTeX)", href: "/downloads/science/n-prime/Emergence-Theory-Paper-v2.3-source.tar.gz" }
  - { label: "Verification of this paper", href: "/n-prime/verification-emergence/" }
  - { label: "All numbers (JSON)", href: "/n-prime/emergence-theory/results.json" }
  - { label: "Hierarchy theorem numbers (JSON)", href: "/n-prime/emergence-theory/results-hierarchy.json" }
  - { label: "Does gravity pass the test?", href: "/n-prime/emergent-gravity/" }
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
  - { name: "Hierarchy theorem: any group interior, exact iff the group macro is strictly sub-Gaussian (short-range lattices included)", done: true }
  - { name: "Why loose oscillator clusters synchronise early: exact threshold", done: true }
  - { name: "How many levels N parts can support: budget bounds, exact nested magnets", done: true }
  - { name: "Real multi-level data: neurons → brain areas → mouse brain", done: true }
  - { name: "Gravity under the test (tensor networks, SYK, causal sets, constants)", done: true }
  - { name: "Frozen disorder (random-field Ising onset)", done: true, note: "Section 10: frozen differences between the parts add a disorder susceptibility; the onset law steepens from eps^-2 towards eps^-3 and beyond, predicted with no fitted constant." }
  - { name: "Cells → tissues data", done: false, state: limit, note: "A suitable open dataset exists (epithelial monolayers at graded density, Dryad doi:10.5061/dryad.sk512), but its host is not reachable from the computing environment used here. The brain data in section 8 is the nearest level that could be tested." }
versions:
  - version: "3.1"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Emergence-Theory-Paper-v3.1.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 302990228c6b2859de490cd5aa6839f4724176ce61b70ccca9afbbccfaa8aec2"
  - version: "2.3"
    time: 2026-12-08T16:55:00-05:00
    pdf: /downloads/science/n-prime/Emergence-Theory-Paper-v2.3.pdf
    changes:
      - "Adds the pre-registered natural-sleep test and the brain's time count (study G5, 57 recordings; see /n-prime/sleep-time/): sleep shows neither the jump nor emergence, and more brain-level order goes with fewer distinguishable instants (42 of 46 state pairs). Fig. 9; abstract and conjecture item (v) updated. 25 pages."
      - "PDF SHA-256 6607967cb2e7a626602ec59e27c7d9324490654c97a659ee6f79ddb131ff4fba"
      - "Source bundle SHA-256 682dd22415921ba0cde3e116ddb802a2d099a11d78bdedf1559a729b464be3ad"
  - version: "2.2"
    time: 2026-12-08T15:37:00-05:00
    pdf: /downloads/science/n-prime/Emergence-Theory-Paper-v2.2.pdf
    changes:
      - "Adds the pre-registered test of the brain prediction under anaesthesia (study G4, 17 mice, DANDI:000458; see /n-prime/brain-onset/): partly supported. Order rises in all 17 and jumps below the linear threshold where it can be timed, but reaches one nat in only 3, is not synchronous across areas and is not two-state. Revised conjecture item (v); abstract updated. Independent recomputation in the repository. 25 pages."
      - "PDF SHA-256 5d87fe05d77c9f54bfc6a0eaad8d8cb36b247a641190dcdf1855131e5ef48fe9"
      - "Source bundle SHA-256 35227d9da29baf0fb4cb017e57b52f2d5441c56ab71ae0f30fd3f51229e6f101"
  - version: "2.1"
    time: 2026-12-08T15:05:00-05:00
    pdf: /downloads/science/n-prime/Emergence-Theory-Paper-v2.1.pdf
    changes:
      - "After an independent two-pass verification (every headline number recomputed, including a fresh reanalysis of the mouse-brain sessions): the extensive-grade theorem covers symmetric ordered phases; the shuffle onset below the tipping point is given for each distance; 16 distinct brain areas (17 area recordings); ordered nodes stay within 0.003 nats of the cap; the 2D causal-set onset is about 35 elements; the SYK and Planck-patch nats are an analogue of the test; the constants' prior dependence is stated; the generalised Curie–Weiss phase diagram is credited to Ellis and Newman; a Verification paragraph. 23 pages."
      - "PDF SHA-256 1ec61e88e06c9f3c7a0697419768d218a63af472c19ce7d789ff76d6684037f9"
      - "Source bundle SHA-256 843f7959b1becbe3830fc9a439c964be8befc12148d497198544829956ebca94"
  - version: "2.0"
    time: 2026-12-08T02:49:00-05:00
    pdf: /downloads/science/n-prime/Emergence-Theory-Paper-v2.0.pdf
    changes:
      - "Final draft (23 pages): adds the hierarchy theorem (Sec. 7), the exact inter-cluster locking threshold (Sec. 8), the level budget (Sec. 9), the mouse-brain test (Sec. 10), a revised hierarchy conjecture (Sec. 11) and the gravity section (Sec. 13, from the study on the emergent-gravity page). Checked twice: rerun and re-derived, then a hostile-referee read."
      - "PDF SHA-256 b9177e6ad8f10162c4c2fdd5b9a4f4cc7ae976853f246f2ca8a3f4387faf65e0"
      - "Source bundle SHA-256 48527c00c4d45111939b31130437293017a4e81eb74ada157b1896db33bf5ef8"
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
4. **A second level emerges when the groups themselves become the parts.** Its coupling is the coupling between groups times how strongly each group's total fluctuates, which for an ordered group is n times its squared order. So the first emergence makes the second one easier: ordered blocks of n members need a coupling about n times weaker to line up with each other. This is now a **theorem** for groups with *any* inside (section 5), exact whenever the group's total is "strictly sub-Gaussian", which every ferromagnetic group is; groups whose total has heavy tails line up earlier and with a jump. Each level needs its own nat, and all levels together cannot spend more than the total correlation of the parts (the **nat ledger**, proven).
5. **Loose clusters of oscillators synchronise early, and now we know exactly when** (section 6): the threshold has a second channel (the global pull also pumps each cluster's own order), and simulations match it to five decimal places in the growth rate.
6. **How many levels can N parts hold?** (section 7) A hierarchy in which every level is emergent needs some node with at least 1 + (N − 1)/TC ≈ 1 + 1/τ children, where τ is the total correlation per part, so its depth is at most ln N / ln(1 + 1/τ). Two perfectly ordered on/off units never make an emergent pair; three do.
7. **In the mouse brain** (section 8), the theorem predicts from the neuron-level couplings alone which brain areas move together (correlation of the pattern 0.84 to 1.00, about half the size) and that the whole-brain level is far from emergent in quiet waking, as measured.
8. **Applied to fundamental physics:** the arrow of time and hadron masses pass; temperature of an ideal gas is an *aggregate*, not emergent; c, ħ and G are outside the test; gravity passes the test in every model where its parts are known (geometry is an ordered phase of entanglement; see [Does gravity pass the test?](/n-prime/emergent-gravity/)), and our own gravity stays open; consciousness cannot be decided by this test.

## Start here: words used on this page

- **Part:** one member of the system: a spin, an oscillator, a node, a molecule.
- **Macro variable:** one number that describes the whole: total magnetisation, the share in the biggest cluster, how much the oscillators agree.
- **Shuffled copy:** the same parts with the same individual behaviour, but no connection between them.
- **Nat:** the natural unit of information. One nat means a likelihood ratio of e ≈ 2.7 on average.
- **Collective information C:** how many nats the macro variable of the real system carries beyond the shuffled copy.
- **Total correlation:** all the information shared among the parts. It is the most any macro variable can show.
- **Labels:** **Proven** = a theorem with a proof in the paper. **Exact** = computed with no sampling. **Derived** = a short argument, checked exactly. **Measured** = simulation. **Conjecture** = proposed, not proven. **Speculative** = an opinion.

## 1. What was already known

Anderson's *More is different* (1972) made the point. Landau theory says when a new phase exists for an infinite system. The renormalisation group explains why big systems forget their small details. Information-based theories made it computable: Hoel's causal emergence (2013, and version 2.0 in 2025) compares cause and effect at small and large scales; Rosas, Mediano and colleagues (2020) gave the test Ψ > 0 for a macro variable that predicts its own future better than the parts, and in 2024 a hierarchy of "closed" levels; Crutchfield's computational mechanics measures the structure a process needs. What none of them gives is a single threshold that answers *is it emergent*, *at what size* and *when does the next level appear* in the same units. That is what this study adds. The pieces of the proofs (total correlation, data processing) are textbook. For hierarchies, the mathematics of magnets made of soft "spins" (Ellis and Newman 1978), the GHS inequality (1970) and two-group "block spin" magnets (Löwe, Schubert and others) are known, as is Dyson's exactly solvable hierarchical magnet (1969); Rosas (2025) traced hierarchical emergence to symmetries. For oscillators, Skardal and Restrepo (2012) found how a partly locked cluster turns in a global field, and its phase-only threshold. The unified rule, the grades, the ledger and the constants are new as far as I could find.

## 2. The ledger: every level pays from one budget

![Bar chart over eight temperatures of a 4×4 magnet. Blue bars: information carried by four 2×2 blocks. Orange bars on top: information carried by the whole beyond the blocks. Black marks: total correlation, always at or above the bars](/n-prime/emergence-theory/g1_ledger.jpg)

**What you see.** A 4×4 magnet, computed exactly over all 65,536 states. Blue: what the four 2×2 blocks carry beyond their shuffled spins. Orange: what the whole carries beyond the shuffled blocks. Black: the total correlation.

**What to notice.** The bars never pass the black mark, at any temperature (**proven** and checked). At low temperature the two levels use almost the whole budget (10.35 of 10.35 nats). Near the tipping point (T ≈ 2.27) each block carries 1.16 nats and the whole 1.44 nats more, so both levels are emergent and the four blocks emerge together. At T = 4 the total correlation is still 1.39 nats, but the whole shows only 0.95: correlation is needed, but it is not enough.

## 3. Three grades, and two different questions

![Left: three curves of collective information against group size, flat below the tipping point, rising like a square root at it, rising in a straight line above it. Right: group size needed for one nat, small and flat for the shuffle test, rising steeply as one over epsilon squared for the twin test](/n-prime/emergence-theory/g1_grades.jpg)

**What you see.** The simplest magnet (Curie–Weiss), exact up to a million members. Left: the collective information of the magnetisation below, at and above the tipping point. Right: the group size where one nat is reached, for the shuffle test and for the twin test.

**What to notice.** Below the tipping point the information stops growing at 1.195 nats, exactly the predicted ½(χ − 1 − ln χ). At the tipping point it grows like 0.585 √N. Above it, it grows in proportion to N at 0.2361 nats per member, exactly the large-deviation rate of the shuffled copy. On the right: the shuffle test is passed at 10 to 13 members just above the tipping point, and at 14 to 15 just below it (within 2%; further below, the bounded value only just exceeds one nat, so more members are needed); the twin test needs 0.8417 / ε² members. **Collective structure comes long before a new phase.** Critical opalescence in fluids is the familiar example.

## 4. A second level: the groups become the parts

![Left: the threshold for blocks to align falls as one over block size. Right: the group count needed for the second level, times epsilon squared, approaches dashed lines set by the shape of the block law](/n-prime/emergence-theory/g1_hierarchy.jpg)

**What you see.** A two-level magnet: K blocks of n spins, strong coupling inside blocks, weak coupling G between them. Left: the coupling G at which the blocks line up. Right: how many *blocks* the second level needs to pass its own one-nat twin test.

**What to notice.** Once the blocks are ordered, the second level needs a coupling of only about 1/(n m²), where m is the order inside a block: 640-spin blocks need a coupling 640 times smaller. The second level's onset is counted in blocks, and its constant is 0.8417 × λ/2, where λ measures how two-sided the block law is (λ = 2 for a simple ±1 spin). Extrapolated, the exact values agree with this within 0.4%. The whole cascade needs n × K\* members.

![Left: oscillator clusters synchronising, plotted against the renormalised coupling. Right: share of local giant clusters merged into one, against the renormalised coupling, three curves on one dashed curve](/n-prime/emergence-theory/g1_cascades.jpg)

**The same rule in two more systems (measured).** Right: 400 blocks of 1,000 nodes. Each block has its own giant cluster; the giants join into one when n S² c_out passes 1, and the measured share follows the Erdős–Rényi curve within 0.01 for three different inner densities. Left: 200 clusters of 100 oscillators. Rigid clusters line up close to the predicted K₂ r² = 2Δ₂. Soft clusters line up earlier than this simple rule predicts; section 6 derives the exact threshold and shows why.

**The hierarchy rule (conjecture).** A level emerges from the level below when (i) its parts have emerged, (ii) the coupling between them, times their squared order, passes the level's threshold, and (iii) there are enough of them, K\* ≈ c ε^−ν̄. The micro parts needed for L levels is the product of the level onsets, and all levels share one budget of total correlation.

## 5. The hierarchy theorem (proven)

![Left: ratio of the true second-level threshold to the rule, equal to 1 for all ferromagnetic groups and falling below 1 when the group kurtosis is negative. Right: second-level order against coupling, smooth onset at 1 for lattice groups, a sudden jump at 0.88 for antiferromagnetic groups](/n-prime/emergence-theory/g3_theorem.jpg)

**The statement.** Take many groups. Inside each group anything can happen: a lattice magnet, a random network, a cluster of cells, a population of neurons. The only assumption is that groups talk to each other through their totals (for example the summed magnetisation of each group), in the least structured way that is consistent with that. Then, exactly, the groups behave like the parts of a simple magnet whose "spins" are the group totals, and nothing else about the inside of a group matters. The next level switches on when

**bare coupling between groups × (fluctuation of a group's total) / (group size) = 1**,

and this is exact **if and only if** the group total is *strictly sub-Gaussian* (its tails are no heavier than those of a bell curve with the same spread). For an ordered group the middle factor is n times its squared order, which is the rule of section 4; for a disordered group it is the group's susceptibility.

**What you see.** Left: the true threshold divided by the rule, computed exactly for magnets, a 4×4 short-range lattice at four temperatures, a random network of 16 spins, antiferromagnetic lattices, and diluted spin-1 groups. Right: the order of the next level for up to 30,000 groups.

**What to notice.** Every ferromagnetic group sits exactly on 1 (to six decimals), as the theorem requires, including the short-range lattice that the earlier mean-field derivation did not cover. Groups whose total has heavy tails (negative λ) line up **earlier and with a jump**: antiferromagnetic 4×4 groups at 0.17 of the rule at strong coupling, 0.88 at moderate coupling. In the diluted groups the departure starts exactly where the tails turn heavy (λ = 0).

## 6. Why loose oscillator clusters synchronise early (derived, exact in the Ott–Antonsen reduction)

![Left: measured growth rates of global synchrony against predicted, dots on the diagonal for the new formula, crosses off the diagonal for the earlier phase-only formula. Right: threshold against cluster order, three curves, the new one through all simulation points](/n-prime/emergence-theory/g3_oscillators.jpg)

Clusters of oscillators are not in equilibrium, so the theorem does not apply directly. The principle carries over: the next level sees each cluster through how it *responds* to a common pull. A global pull acts on a partly locked cluster in two ways. It turns the cluster's phase more easily than a rigid rotor (a factor (1 + r²)/2 instead of r², found by Skardal and Restrepo in 2012), and it also pumps the cluster's own order up and down in step with the global rhythm (new here). Together:

**1 = (K₂/4) · [ (1 + r²)/Δ₂ + (1 − r²)/(K₁r² + Δ₂) ]**

**What to notice.** Fifteen measured growth rates in simulations of 8,000 clusters agree with this formula to about 1 part in 100,000; the thresholds agree within 0.6%. The phase-only formula is off by up to 21% and predicts decay where synchrony in fact grows; the rigid rule is off by up to a factor 7.6. Loose clusters lock early because the pull works on their unlocked members and on their own order, not only on their locked core.

## 7. How many levels can N parts support? (proven, checked exactly)

![Left: information per node at six levels against coupling, all rising through one nat and levelling at three ln 2. Middle: share of the total correlation spent by the hierarchy, between 0.85 and 1. Right: share of levels that are emergent against correlation per part, full hierarchies only to the right of dotted budget lines](/n-prime/emergence-theory/g3_levels.jpg)

The nat ledger is a budget, and it answers the question in three steps.

1. **Each node has its own budget**: the correlation between its children's parts. The budgets add up exactly to the total correlation, and no node can carry more than its own.
2. **A full hierarchy needs wide branching.** If every node is emergent, some node needs at least 1 + 1/τ children, where τ is the total correlation per part. With even branching the depth is at most **ln N / ln(1 + 1/τ)**.
3. **Two ordered on/off units never make an emergent pair**: a node can carry at most (k − 1) ln 2 nats from k ordered on/off children, less than one nat for k = 2. Ternary trees of ordered units work, with the budget spent to the last nat.

**Checked exactly** on 228 nested hierarchical magnets (up to 4,096 parts, branching 2, 3, 4 and 8): every bound holds. Three regimes appear: ordered (every level emergent when k ≥ 3, none when k = 2), disordered (only the lowest levels), and in between, where **emergence can start in the middle**: upper levels are emergent while the lowest is not (0.68, 1.26, 1.84, 2.08 nats from level 1 up).

## 8. Neurons, brain areas, brain (measured)

![Left: predicted against measured correlation between brain areas for three mice, points along a line of slope about one half. Right: brain-level information for three sessions and three time bins, all below 0.07 nats](/n-prime/emergence-theory/g3_brain.jpg)

**The data.** 1,346 neurons in 16 brain areas of three mice (17 area recordings: one thalamic nucleus, VPM, appears in two sessions) (Steinmetz et al. 2019, open data on DANDI), recorded with Neuropixels probes during quiet waking. A neuron's part is whether it fired in a 50 ms window, an area's total is how many of its neurons fired, the brain's total is the sum.

**The test.** Fit the couplings between all neurons, then let the theorem predict how areas move together using only each area's internal fluctuation and the couplings projected onto area totals, with nothing fitted at the area level.

**What to notice.** The prediction gets the *pattern* of which areas move together right (correlation 0.84 to 1.00 across sessions) and about **half the size**: areas share activity partly through their totals and partly through other patterns. The whole-brain level sits at a renormalised coupling of 0.24 to 0.40, far below the threshold of 1, and indeed carries only 0.03 to 0.04 nats beyond shuffled areas: in quiet waking the brain level is collective but not emergent. One area (orbital cortex, 153 neurons) passes one nat on its own. **Prediction (conjecture):** the area totals have heavy, skewed tails, so if areas were coupled more strongly (deep sleep, anaesthesia), brain-wide order should switch on abruptly rather than gradually. **Tested** on 17 mice under isoflurane (pre-registered): the jump is there and comes below the threshold, but the brain level reaches one nat in only 3 mice and the areas do not switch together; see [Does the brain switch on as a whole?](/n-prime/brain-onset/). Natural sleep shows neither the jump nor emergence: [How much time does a sleeping brain keep?](/n-prime/sleep-time/).

## 9. Is time emergent? Gravity? The constants?

| Candidate | Evidence under the criteria | Verdict | Confidence |
|---|---|---|---|
| Arrow of time | The twin test between a process and its time reverse equals the mean entropy produced (Kawai, Parrondo, Van den Broeck 2007): the arrow appears at one k_B of entropy production and grows with particle number. Needs a low-entropy start, which the test does not explain. | **Emergent** (new-phase grade) | High |
| Relational time (Page–Wootters) | Time is the clock–world correlation, ln N_T = I(t; X). Emergent when N_T ≥ e. Memoryless systems never qualify (N_T ≤ 1.142); record clocks after Np ≥ 1.72 records; counting clocks need at least about 93 nats of entropy production. | **Emergent** where defined | Medium |
| Thermal time (Connes–Rovelli) | Time flow from the statistical state; no parts/null computed yet. | Plausibly emergent, untested | Low |
| Temperature, pressure (ideal gas) | Parts independent, so collective information is exactly zero. They sharpen only by averaging (1/√N). Interactions add an emergent part (non-ideal gases, phase changes). | **Aggregate, not emergent** | High |
| Gravity | Einstein's equations follow from thermodynamics of horizons (Jacobson 1995); entropic gravity (Verlinde 2011) is disputed; the microscopic parts are unknown, so C cannot be computed. **Run in models where the parts are known** ([Does gravity pass the test?](/n-prime/emergent-gravity/)): geometry is an ordered phase of entanglement in random tensor networks, and the gravity sector of the SYK black-hole model carries one nat when cold enough. | **Emergent in every model tested**; open for nature | High (models), low (nature) |
| Spacetime geometry | In holography, area equals entanglement (Ryu–Takayanagi); removing entanglement pulls regions apart (Van Raamsdonk); ER = EPR. A product state has no geometry, as the theory requires. Shown in model universes, not ours. | Emergent in holographic models; open for ours | Medium (models), low (nature) |
| c, ħ, G | Unit conversion factors, not macro variables of any parts. | Outside the test | High |
| Running couplings (α at a scale) | 1/137.036 at low energy vs about 1/128 at the Z mass: screening by the vacuum. The scale dependence is a coarse-graining effect; the deepest value is unexplained. | Scale dependence **emergent**; base value open | Medium–high |
| Proton and other hadron masses | About 99% of the proton's mass is QCD binding, reproduced by lattice QCD. | **Emergent** | High |
| Dimensionless constants (α at zero energy, mass ratios) | No parts, but a flow: a "forgetting" test from the Planck scale down (one loop). The top and Higgs couplings forget more than one nat of their starting values; the strong coupling and the proton mass scale amplify it. | **Mixed**: some outputs of the flow, some inputs | Medium (one loop) |
| Classical facts (quantum Darwinism) | A fact is classical when many pieces of the environment hold copies of it: collective information in correlations. | **Emergent** | Medium–high |
| Life | Autocatalytic sets switch on above a catalysis level; molecules → cells → organisms are nested levels. Not computed here. | **Emergent** (many levels) | High (qualitative) |
| Consciousness | Speculative. Any integration-based theory must pass C ≥ 1 nat, but a 4×4 magnet passes too, so this is necessary only. | Not decidable by this test | Speculative |

**Two verdicts that may surprise.** Temperature is often called emergent. Under this test it is an aggregate: an ideal gas is a crowd of independent particles, and its temperature becomes sharp only by averaging. The arrow of time, by contrast, is a clean case of emergence, with an exchange rate of one nat per k_B of entropy produced.

## 10. Frozen disorder: when the parts are not alike

Everything above assumes that the parts are identical. Real parts differ, and the differences are frozen: each cell, magnet or neuron carries its own bias for the whole run. The simplest test case is the mean-field Ising magnet with a random field on each spin (spread σ). Its order parameter can be computed exactly for any number of spins N, so only the frozen fields need to be sampled (40 sets per size). We ran the twin test (the size N\* at which the ordered side is four times the disordered side) at distance ε from the tipping point, for σ = 0, 0.3 and 0.6.

| ε | N\*, σ = 0 | N\*, σ = 0.3 | N\*, σ = 0.6 |
|---|---|---|---|
| 0.4 | 60 (predicted 60) | 65 (77) | 205 (325) |
| 0.3 | 93 (94) | 114 (131) | 531 (793) |
| 0.2 | 180 (184) | 239 (300) | 1,556 (2,798) |
| 0.14 | 333 (344) | 506 (666) | 6,357 (8,401) |
| 0.1 | 609 (633) | 1,189 (1,487) | beyond 19,000 |

**What changes (derived, then measured).** Below the tipping point the frozen fields do not average out: their sum over N parts is of size σ√N, and the system amplifies it by its susceptibility, which grows as 1/ε. This adds a disorder term, of size σ²/(Nε²), to the thermal term 1/(Nε). The prediction, with no fitted constant, is

> N\* ≈ 16 (χ_thermal + χ_disorder) / m₀²,

with m₀ the ordered magnetisation. Without disorder this gives N\* ∝ ε^−2 and matches the simulation to 4%. With disorder the second term wins once ε is below about σ², and the law steepens towards N\* ∝ ε^−3. Measured: the local exponent between the two smallest ε is 1.8 for σ = 0, 2.5 for σ = 0.3 and 4.0 for σ = 0.6. The formula gets the shape and the ordering right but overestimates N\* by 20–30% at σ = 0.3 and by 30–80% at σ = 0.6, where the sizes are still small.

**What this means.** Frozen differences between parts make emergence much more expensive near the tipping point: a system ten times closer to the edge needs about a thousand times more parts, not a hundred. This is the same effect as on the Turing page, where cell-to-cell differences give a steeper law than noise does. *(Data: `docs/results/EM_rfim_onset.json`, code `nprime/rfim_onset.py`.)*

## 11. Where this stops

The parts must be known: for quantum gravity and the dimensionless constants they are not, so the test cannot run. The hierarchy theorem assumes that groups talk to each other through their totals; in the mouse brain that carries the pattern but only about half the size of what areas share. Out of equilibrium (oscillators) each case must be worked out, as in section 6. Frozen disorder changes the exponent (section 10), so the onset rule must be applied with the disorder susceptibility included. One nat is a convention, like 95%; a different threshold changes the constants, not the laws.

## Data and code

Every number comes from `nprime emergence-theory` (about 6 minutes on four cores) and `nprime emergence-theory-paper` in [nprime](https://github.com/nihalunfc/nprime). Sections 5 to 8 come from `nprime emergence-hierarchy` and `nprime emergence-hierarchy-paper` (about 10 minutes; downloads 0.8 GB of open data). Paper status: Draft v2.0, on the [Publications](/publications/) page.
