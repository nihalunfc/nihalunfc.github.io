---
title: "Next research aims, December 2026"
summary: "Fourteen ranked aims for the next stage of N Prime, chosen from the open ends of every study, the theory ledger, the register of negative results and the 2025–2026 literature on clocks, emergence and primes. Each aim gives the question, why it matters, the risk that it has been done before, the data or method, and how feasible it is. Two are already done: the time count is the only count of instants that obeys five basic rules, and the 2023 accuracy–resolution law of clocks follows from it as a corollary."
status: Live
order: 2.25
theme: start
date: 2026-12-14T15:47:00-05:00
updated: 2026-12-14T16:45:00-05:00
links:
  - { label: "Older roadmap of approaches (47, finished)", href: "/n-prime/roadmap/" }
  - { label: "The entropy–time theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Study AX write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_AXIOMS.md" }
  - { label: "Study AX results (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/AX_time_axioms.json" }
  - { label: "Negative and null results", href: "/n-prime/negative-results/" }
parts:
  - { name: "1. Uniqueness of the time count", done: true }
  - { name: "2. Proof of the sharp counting ceiling", state: running }
  - { name: "3. Accuracy–resolution law of clocks as a corollary", done: true }
  - { name: "4. A second law for partial readouts", state: running }
  - { name: "5. A quantum ceiling", state: running }
  - { name: "6. The cost of reading a quantum-dot clock", state: running }
  - { name: "7. One ceiling for inertial clocks", done: true, note: "Study IC: inertia alone lifts the counting ratio to at most 1.18; a single ceiling needs a resonance factor." }
  - { name: "8. Why one nat: derivation and benchmarks", done: true, note: "Study W1: the threshold sets only the prefactor; Psi never switches on in Curie–Weiss." }
  - { name: "9. Brain test across anaesthesia depth", done: true, note: "Study TG: registered verdict inconclusive, no contradiction. Steady irreversibility passed in 151 sleep recordings and failed for width in 11 pigs. A re-registration with the fast-scale estimator as primary is the follow-up." }
  - { name: "10. The arrow floor with model-free estimators", done: true, note: "Study AF: no false arrow in the nulls; the floor is verified without a model in 8 of 12 windows." }
  - { name: "11. Emergence with frozen disorder" }
  - { name: "12. The prime clock at the next order, and at 10^15" }
  - { name: "13. The Gafni–Tao constant" }
  - { name: "14. A tabletop clock anyone can run", state: running }
---
**Nihal Vellaramkallingal Sulaiman, 14 December 2026.**

The first roadmap (47 approaches, 6 December) is finished. This list sets the next aims. It ranks each one by how much it would strengthen the core results and by how likely it is to give a clean answer in days rather than weeks. "Novelty risk" is the chance that someone has already done it.

## What recent work changes

- **Reading a clock costs more than running it.** In a quantum-dot clock, the entropy spent amplifying and recording the ticks outweighs the clock's own (Wadhia, Meier, Mitchison, Ares and co-workers, *PRL* 135, 200407, 2025). This fits the rule that only what a system holds counts as time, and it gives a real experiment to test against (aim 6).
- **Accuracy against resolution.** A clock driven by memoryless events at rate Γ has accuracy N and resolution R with N R ≤ Γ (Meier, Schwarzhans, Erker and Huber, *PRL* 131, 220201, 2023). Aim 3 derives this from the time count.
- **Coherence beats the classical trade-off.** Quantum coherence can relax the classical trade-off between precision and entropy production: Su and co-workers (arXiv:2510.20873, 2025) and correlated quantum ticks (arXiv:2601.10785, 2026). The time-count tests found the same thing (0.39–0.53 of the ceiling per nat, against at most 0.08 classically). Aim 5 asks for the law.
- **Neighbouring definitions.** Two earlier works treat time through how distinguishable a clock's states are. One is the entropic energy–time relation of Coles, Katariya, Lloyd, Marvian and Wilde (*PRL* 122, 100401, 2019). The other is clock time as accumulated Fisher distance (arXiv:2605.03958, 2026). Neither has the counting laws, and both are now cited.
- **Measuring emergence.** Causal Emergence 2.0 (Hoel, arXiv:2503.13395, 2025) and improved estimators for large systems (arXiv:2601.00013, 2026) are the benchmarks for the one-nat rule (aim 8).
- **Primes.** Gafni and Tao (arXiv:2508.06463, 2025) proved that almost every prime gap contains a number with no prime factor smaller than the gap. Under Hardy–Littlewood they give an explicit constant, believed to lie between 2.7 and 2.8 (aim 13).

## The aims

| # | Aim | Why it matters | Novelty risk | Data or method | Feasibility |
|---|---|---|---|---|---|
| 1 | Is e^{I(t;X_t)} the only count of instants that obeys a few basic rules? | It turns the definition into a consequence | Medium | Axioms in the style of Faddeev and Rényi, with exact checks | **Done** (below) |
| 2 | Prove the sharp ceiling N_T ≤ 1.142 + √(Σ/4π) at every length | The main open conjecture; no violation in 304,964 cases | Low–medium | Bayesian Cramér–Rao bounds, finite-time uncertainty relations, certified small networks | Hard; in progress |
| 3 | Recover the accuracy–resolution law of clocks | Shows the theory reproduces an established law | Medium | Data processing on the event count | **Done** (below) |
| 4 | A second law for partial readouts | The window law fails for hidden-Markov readouts (58 of 600 cases rise) | Low | Bound the rise by what the hidden part leaks | In progress |
| 5 | The quantum ceiling | Coherence buys up to six times more instants per nat | Medium | Lindblad grids, maser and correlated-tick models | In progress |
| 6 | Reading costs time: the quantum-dot clock | A first test against a published quantum clock | Low | Stochastic model with the published parameters, predicted before comparing | In progress |
| 7 | One ceiling for inertial clocks | Resonators beat the overdamped ceiling by 2Q; one law should cover both | Medium | Underdamped bounds (Dechant), pendulum models, clock data | Medium |
| 8 | Why one nat | The main open question for the emergence rule | Medium | Hypothesis-testing argument; the same systems scored with three measures | Done (study W1) |
| 9 | Brain test across anaesthesia depth | Settles the inconclusive registered brain test | Low | DANDI recordings with graded depth, registered design | Done: inconclusive, no contradiction (study TG) |
| 10 | The arrow floor on real data | The 1.758-nat floor has been tested only through a fitted model | Low | Model-free estimators on colloid, atomic-clock and neural data | Done (study AF) |
| 11 | Emergence with frozen disorder | Real systems are disordered | Low | Random-field and dilute magnets, exact and Monte Carlo | High |
| 12 | The prime clock at the next order, and at 10^15 | Pins the prime clock beyond leading order | Low | Singular-series sums at order 1/L; chunked sieve (~160 core-hours) | Theory medium, compute heavy |
| 13 | The Gafni–Tao constant | An unknown constant in a fresh result | Low–medium | Evaluate under Hardy–Littlewood; count to 10^12 | High |
| 14 | A tabletop clock anyone can run | Replication outside this code | Low | Johnson-noise circuit or bead video; protocol and script | In progress |

## First results (study AX)

**Aim 1. The count is forced.** Take a count of instants to be the number of instants divided by how many a typical reading leaves confused. Five rules leave exactly one such count, N_T = e^{I(t;X_t)}:

1. **Exact blocks.** A readout that names one of T/k equal blocks counts T/k.
2. **Grouping.** Faddeev's rule for one reading.
3. **Independent clocks multiply.**
4. **Data processing.** Blurring the readout never adds instants.
5. **Stage rule.** Reading in two stages multiplies the counts.

The first three rules force a family N_r, which pools confusion with a power mean of order r. Data processing holds exactly when r ≤ 0. For every r > 0 there is an explicit counterexample: at r = 1, merging two readings raises the count from 2,049 to 3,858. The stage rule then picks r = 0. Over 2,000 random two-stage readouts, r = 0 is exact to 10⁻¹⁵ nats, and every other r misses by up to 0.21 nats.

Two laws do not depend on the choice: the record law and the square-root growth of counters. The counter constants, including 1.142, hold only for e^{I}. The characterisations of Shannon entropy by Faddeev (1956) and Rényi (1961) are the classical background.

**Aim 3. The clock law follows.** Suppose a clockwork is driven by memoryless events at rate Γ, and its state depends on time only through the number of events so far. Then, at every length,

N_T ≤ N_Poi(ΓT) = √(ΓT/2π) + 0.361 + o(1),

the count of a plain event counter. For a ticking clock, N_T grows as √(N R T/2π), so N R ≤ Γ, which is the 2023 accuracy–resolution law. Ladder clocks approach it from below (0.9986 at ΓT = 6,400).

Every Markov jump process is such a clockwork when run at its fastest escape rate, so the ceiling covers all of them. It held in 117 random networks and 24 ladder clocks. A sharper form, with the mean jump rate in place of the fastest, also held in every case, using at most 98.3% of the ceiling. It remains a conjecture.

Instants are therefore limited twice: by entropy, 1.142 + √(Σ/4π), and by events, N_Poi(AT). On a uniform ring, entropy is the binding limit below an affinity of 2.399 nats per step, and events above it.

## Results for aims 7, 8 and 10

**Aim 8. Why one nat?** Take the twin criterion on the exactly solvable Curie–Weiss magnet. Every fixed threshold from 0.1 to 4 nats gives the same onset law, N* ∝ ε^−2. Only the constant in front changes, from 0.11 to 2.5. So the emergence laws do not depend on choosing one nat.

The onset curve itself has no special point at one nat. What one nat means is practical: a single snapshot tells the two sides of the transition apart 73% of the time.

For comparison, the integrated-information measure Ψ of Rosas and co-workers is negative for every size up to 256 spins and every coupling. It never switches on, because its many parts count their shared information many times over. Its redundancy-corrected form is positive everywhere. Of the three, only the twin criterion places the critical point.

**Aim 10. The arrow floor without a model.** The floor says no test can tell a film from its reversal with 90% accuracy for less than 1.758 nats. On the rotating colloidal trap it was tested with two model-free tests: the sign of the particle's net winding, and a sector-transition score trained on held-out data.

- Two equilibrium traces show no arrow at any window length.
- The floor never exceeds the entropy production measured with a model.
- In 8 of 12 window lengths, entropy bounds that use no model at all already lie above the floor.
- Read backwards, the floor gives the tightest model-free entropy bound for windows of up to 4 steps.
- Reaching 90% accuracy takes 512 steps, which cost at least 9.9 nats, far above the minimum.

**Aim 7. Inertial clocks.** The test clock is a Brownian particle with mass, running down a tilted washboard (100 combinations of mass and tilt). Mass lifts the counting ratio J²/(Dσ) above the overdamped limit of 1 by at most 18%, so the clock holds at most about 9% more instants. A good resonator gains 2Q. Mass alone does not give that gain; a sharp resonance does. A single ceiling for every clock therefore needs a resonance factor.

## Ways to make the results harder to dismiss

- Derive the definition from rules (aim 1, done).
- Recover established laws as corollaries: uncertainty relations, Landauer, and the accuracy–resolution law (aim 3, done).
- Certify the ceiling on every small network with interval arithmetic. That would be a proof, not a sample.
- Let a differentiable search hunt for violations in larger networks.
- Register predictions for other groups' published clocks from their parameters alone, then compare.
- Publish an open challenge to break the ceiling, checked automatically.
- Replicate on a tabletop clock.
- Extend the machine-checked proofs.
