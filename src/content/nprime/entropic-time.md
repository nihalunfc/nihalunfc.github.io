---
title: "Emergence of entropy-based time"
summary: "A timeless universe with one particle in a closed cavity. Once the particle starts to move, the entropy of its possible histories grows in exact proportion to the number of time units: S = C n. This study develops the model, places it beside related physics (entropy rate, entropic time, thermal time, Page–Wootters, the thermodynamics of clocks), tests it with four simulations and sets out the path to a paper."
status: In progress
order: 6.81
date: 2026-12-07T00:45:00-05:00
updated: 2026-12-07T01:25:00-05:00
links:
  - { label: "Code: nprime etime (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ENTROPIC_TIME.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/entropic-time/results.json" }
  - { label: "Time, entropy, structure and observation (study T1)", href: "/n-prime/time-entropy/" }
parts:
  - { name: "Cavity model and the result S = C n", done: true }
  - { name: "Placed beside related work", done: true }
  - { name: "Four simulations (history vs state entropy, clocks, direction, cost of a tick)", done: true }
  - { name: "Version without background ticks: continuous time, single-history clock", done: false }
  - { name: "Interacting many-particle and quantum (Page–Wootters) versions", done: false }
  - { name: "Paper draft", done: false }
---
**Study T1b of N Prime.** Nihal Sulaiman (V S. Nihal), Principal Investigator. The model was first formulated about 2021 under the title "Emergence of Entropy based Time"; this page develops and tests it (7 December 2026). It follows [Time, entropy, structure and observation](/n-prime/time-entropy/).

**The idea in one line.** If time is nothing more than "something happening", then counting what *could* have happened measures how much time has passed: the entropy of a particle's possible histories grows in exact proportion to time, *S* = *C n*.

**The result.** In the cavity model the entropy of the history after *n* time units is *S* = *k n* ln *x*. Every tick adds the same amount of entropy, ln *x* in units of Boltzmann's constant *k* (log₂ *x* bits). So elapsed time can be *defined* as accumulated history entropy, and a theorem of information theory guarantees that this entropic time agrees with the tick count for almost every single history. Real clocks show the same link from the other side: every tick of a physical clock must produce entropy, and better clocks produce more. The direction of time is a separate ingredient, supplied by entropy production; developing that is the next step.

## 1. The cavity model

**A timeless universe.** Imagine a universe with no concept of time. The only matter in it is a single fundamental particle inside a closed three-dimensional cavity. The particle's possible locations are restricted to a finite set of points, so that once anything can happen, the particle can only move between these points at random.

**The birth of time.** Time is not defined in advance beyond its everyday meaning: time passes when something happens. Time begins when the particle gains the ability to move. The universe itself is static: it does not change shape or size, and no energy enters or leaves it.

**Restricted locations.** There are *x* + 1 allowed locations in all, including the one the particle occupies. In each unit of time the particle moves to one of the other *x*, each with probability 1/*x*.

**Counting histories.** One move picks one of *x* destinations. Two consecutive moves form a two-step path, and any particular path has probability 1/*x*². After *n* moves, any particular history has probability 1/*x*ⁿ, so the number of possible histories (the microstates of this universe's past) is

> *W* = *x*ⁿ = e^(*n* ln *x*).

**Entropy.** With all histories equally likely, Boltzmann's entropy *S* = *k*_B ln *W* gives

> *S* = *k*_B *n* ln *x* = *C n*,  with *C* = *k*_B ln *x* a constant.

**Result.** Entropy is proportional to the number of time units elapsed.

**Conclusions of the model.** (1) In this setting, time behaves as a statistical quantity. (2) Time can be read as a consequence of the availability of entropy: each tick is one fixed quantum of entropy, *k* ln *x*.

## 2. Related work

| Idea in the model | Related established or proposed physics | Status |
|---|---|---|
| History entropy grows like *n* ln *x* | **Entropy rate** of a random process (Shannon 1948); **Kolmogorov–Sinai entropy** of a dynamical system (1958–59). In chaotic systems the coarse-grained entropy grows at this rate before saturating (Latora and Baranger 1999, Physical Review Letters 82, 520) | Proven / Established |
| A single history carries its own clock | **Shannon–McMillan–Breiman theorem**: −(1/*n*) ln *P*(one history) → the entropy rate for almost every single history | Proven |
| Time as a count of events, with no background clock | **Causal set theory** (Bombelli, Lee, Meyer and Sorkin 1987, Physical Review Letters 59, 521): "order + number = geometry" | Speculative (a quantum-gravity programme) |
| A timeless universe from which time emerges | Barbour, *The End of Time* (1999); **Page–Wootters** (1983): a static entangled universe in which one part serves as a clock for the rest | Speculative (toy photon demonstration, Moreva et al. 2014) |
| Time fixed by the statistical state | **Thermal time hypothesis** (Connes and Rovelli 1994) | Speculative |
| Time as an entropic quantity | **Entropic time** (Caticha 2010, AIP Conference Proceedings 1305, 200): duration chosen so that entropic dynamics looks simple, with a built-in arrow | Speculative |
| Ticks of time and entropy go together | **Thermodynamics of clocks**: a clock's accuracy is limited by the entropy it produces per tick (Erker et al. 2017, Physical Review X 7, 031022); measured as a linear relation in a nanomembrane clock (Pearson et al. 2021, Physical Review X 11, 021029) | Established physics |

**Where the model stands.** The proportionality *S* ∝ *n* is the entropy rate of the process. What the model adds is the framing: a timeless cavity in which time is *defined* by the entropy of the particle's history. That framing is close to entropic time, thermal time and causal sets but identical to none of them.

## 3. Four tests

### ET1. History entropy grows forever; state entropy levels off

![Left: the cavity model with x = 26: the history entropy rises in a straight line of slope ln 26 = 3.258 per jump to 652 after 200 jumps, while the entropy of the particle's position stays at about 3.3 from the first jump on. Right: a particle hopping between neighbouring sites of an 8×8×8 cavity: history entropy again grows in a straight line (slope 1.67, matched by 4,000 sampled histories), while position entropy levels off at 5.53.](/n-prime/entropic-time/et01_path_vs_state.jpg)

**What you see.** Two cavity universes. Left: the model exactly as above, with *x* = 26 places to jump to. Right: a more physical cavity of 8 × 8 × 8 sites where the particle can only step to a neighbour.

**What to notice.** In both, the entropy of the history rises in a perfectly straight line: slope ln 26 = 3.258 per jump on the left (**S = C n, exactly**) and 1.669 per jump on the right, where corner and edge sites have fewer neighbours. Sampling 4,000 random histories and averaging −ln *P*(history) gives the same line to within 0.23%. The entropy of where the particle *is* levels off almost at once: ln 27 = 3.30 on the left, 5.53 on the right (the full 6.23 minus ln 2, because on a cubic grid each step reaches only half the sites). *(Proven.)*

**Why it matters.** The entropy that grows with time is the entropy of the *history*. The entropy of the present state saturates. An entropy-based time is therefore a property of histories, and histories exist physically only where something keeps a record.

### ET2. Two entropy clocks

![True time against the time read by two clocks. Clock B, counting recorded jumps, lies on the diagonal for all 300 steps. Clock A, reading time from how spread out 10,000 particles are, follows the diagonal up to about 40 steps, reads 72 at 80, then stops near 87 however long you wait.](/n-prime/entropic-time/et02_entropy_clocks.jpg)

**What you see.** Two ways for an inhabitant of the cavity to tell the time. Clock A releases 10,000 particles from one corner and reads time from how spread out they are (state entropy). Clock B keeps a record of one particle's jumps (history entropy).

**What to notice.** Clock A is accurate early (40 steps read as 39.7 ± 0.5) but stops once the particles are evenly spread: after 150 or 300 steps it still reads about 87. Clock B never stops, but its record grows by log₂ *x* bits every tick (4.70 bits for *x* = 26), and erasing that record costs at least 1.3 × 10⁻²⁰ joules per tick at room temperature (Landauer's limit). **An entropy-based clock that runs forever must keep records.** *(Established physics.)*

### ET3. Counting time and giving it a direction are different things

![Left: the chance of telling whether a film of a hopping particle is played forwards or backwards, against the film's length. For uniform jumps it stays at 50% forever. With a slight forward bias of 51% it rises slowly to 92% after 5,000 steps; with 55% to 99% after 500; with 70% almost at once. Right: the same curves plotted against total entropy produced collapse onto one curve: about 76% at 1 unit of k and 99% at about 10.](/n-prime/entropic-time/et03_arrow.jpg)

**What you see.** A particle hopping around a ring, stepping forward with probability *p* and back with 1 − *p*. Uniform jumps, as in the cavity model, correspond to *p* = 0.5.

**What to notice.** At *p* = 0.5 nobody can tell a film of the motion from the film reversed, however long it runs: history entropy grows (ln 2 per step), but time has no direction. With a bias, the direction becomes visible, and the right panel shows what makes it visible: the curves for all biases fall on one line when plotted against the total **entropy produced**, *n*σ with σ = (2*p* − 1) ln(*p*/(1 − *p*)). About 1 unit of *k* gives 76% certainty, about 10 units give 99%. *(Proven: an exact binomial calculation.)*

**Why it matters.** It separates two quantities: *how much* time has passed (history entropy, which the model captures) and *which way* it runs (entropy production, the next ingredient; Kawai, Parrondo and Van den Broeck 2007; Seifert 2012).

### ET4. Every tick of a clock costs entropy

![Accuracy of a simple stochastic clock against the entropy it produces per tick, on log–log axes, for clocks with 1, 3 and 10 internal states. Every simulated point lies on or below the dashed line accuracy = entropy per tick ÷ 2, and each family flattens at an accuracy equal to its number of states.](/n-prime/entropic-time/et04_clock_cost.jpg)

**What you see.** A clock made of *d* internal states that it steps through at random, mostly forwards; one full loop is one tick. 20,000 ticks simulated for each setting.

**What to notice.** No clock beats the limit **accuracy ≤ (entropy per tick)/2*k*** (the thermodynamic uncertainty relation; Barato and Seifert 2015; Gingrich and Horowitz 2017). All 15 simulated clocks obey it. A more regular clock must produce more entropy per tick and needs more internal parts. Pearson and colleagues measured this linear trade-off in a real nanoscale clock in 2021. *(Established physics.)*

**Why it matters.** It is the physical counterpart of the model's central claim: **measurable time is paid for in entropy, tick by tick, in proportion.** The model reaches the proportionality by counting histories; the uncertainty relation reaches it from the physics of real clocks.

## 4. Status

- **Established by the model and tests.** In a closed system that changes at random, elapsed time can be defined as accumulated history entropy, τ = *S*/(*k* ln *x*), and this agrees with any ordinary clock for almost every history (Shannon–McMillan–Breiman). Consistent with experiments on the entropy cost of timekeeping. **Proven / Established.**
- **Open.** Deriving the ticks themselves from the statistics (rather than counting them), and the direction of time. **Speculative until developed.**

## 5. Next steps

1. **No background ticks.** Let jumps happen at random moments (a continuous-time Markov process) and define time only through accumulated history entropy. Show that entropic time and the jump count agree, with fluctuations shrinking like 1/√*n* (central limit theorem for the log-likelihood).
2. **The arrow.** Drive the cavity slightly (a temperature difference or a bias) and show that the direction of entropic time is fixed by entropy production, as in ET3.
3. **Many particles and interactions.** Replace the single random particle by a deterministic chaotic gas (like the reversible gas in [study T1](/n-prime/time-entropy/)); the history entropy rate then becomes the Kolmogorov–Sinai entropy, the sum of positive Lyapunov exponents (Pesin's formula).
4. **Records and cost.** Make the record-keeper part of the universe and charge it Landauer's price; compare with the clock bound of ET4.
5. **Quantum version.** In a Page–Wootters universe, let a clock subsystem's entanglement entropy with the rest play the role of *S*, and test whether it grows linearly with the clock's reading.
6. **Cosmology (speculative).** If the universe's state entropy saturates (heat death), state-based clocks stop (ET2); ask whether time continues only for record-keeping subsystems.

## 6. Toward a paper

**Working title.** *Entropy-based time in a minimal cavity universe: history entropy, records and the cost of ticking.* Nihal Sulaiman.

**Outline.** (1) The timeless cavity model and *S* = *C n*. (2) Entropic time τ = *S*/(*k* ln *x*) and its agreement with the jump count. (3) State versus history entropy: why state-based clocks stop (ET1, ET2). (4) Direction from entropy production (ET3). (5) The cost of ticking and the uncertainty bound (ET4). (6) Relation to entropic time, thermal time, Page–Wootters and causal sets. (7) Open questions.

**Venues.** A teaching-and-insight journal such as the *American Journal of Physics* or the *European Journal of Physics*, or an arXiv preprint (physics.gen-ph or cond-mat.stat-mech). A research journal such as *Entropy* once step 1 or step 5 is complete.

## Sources

Boltzmann 1877; Shannon 1948; Kolmogorov 1958; Sinai 1959; Landauer 1961; Page and Wootters 1983 (Physical Review D 27, 2885); Bombelli, Lee, Meyer and Sorkin 1987; Connes and Rovelli 1994 (Classical and Quantum Gravity 11, 2899); Barbour 1999; Latora and Baranger 1999; Kawai, Parrondo and Van den Broeck 2007 (Physical Review Letters 98, 080602); Caticha 2010; Seifert 2012 (Reports on Progress in Physics 75, 126001); Moreva et al. 2014 (Physical Review A 89, 052122); Barato and Seifert 2015 (Physical Review Letters 114, 158101); Erker et al. 2017; Gingrich and Horowitz 2017 (Physical Review Letters 119, 170601); Pearson et al. 2021.
