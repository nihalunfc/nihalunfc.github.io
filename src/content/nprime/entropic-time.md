---
title: "Emergence of entropy-based time (V S. Nihal): tested"
summary: "A model V S. Nihal wrote about five years ago: one particle hopping at random in a closed cavity, whose entropy S = k ln W grows in proportion to the number of time units. We check the maths, place it next to established physics (entropy rate, entropic time, thermal time, Page–Wootters, the thermodynamics of clocks), test it with four simulations, and set out how to develop it into a paper."
status: In progress
order: 6.81
date: 2026-12-07T00:45:00-05:00
updated: 2026-12-07T00:45:00-05:00
links:
  - { label: "Code: nprime etime (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ENTROPIC_TIME.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/entropic-time/results.json" }
  - { label: "Time, entropy, structure and observation (study T1)", href: "/n-prime/time-entropy/" }
parts:
  - { name: "Original note, maths checked", done: true }
  - { name: "Compared with established work", done: true }
  - { name: "Four simulations (path vs state entropy, clocks, arrow, cost of a tick)", done: true }
  - { name: "Background-free version: continuous time, single-history clock", done: false }
  - { name: "Interacting many-particle and quantum (Page–Wootters) versions", done: false }
  - { name: "Paper draft", done: false }
---
**Study T1b of N Prime.** Author of the idea: **V S. Nihal** (note "Emergence of Entropy based Time", written about 2021). Assessment and simulations: N Prime, 7 December 2026, follow-up to [Time, entropy, structure and observation](/n-prime/time-entropy/).

**The short answer.** The core result is correct once one typo is fixed: in Nihal's model the number of possible histories after *n* time units is *x*ⁿ, so the entropy of the history is *S* = *k n* ln *x*, exactly proportional to elapsed time. Physicists know this quantity as the **entropy rate** (Shannon 1948; Kolmogorov 1958 and Sinai 1959 for physical systems), and recent experiments show that real clocks must produce entropy with every tick. So the idea is possible in a precise sense: *time can be measured as accumulated history entropy*. What the model does not yet show is that time is *caused* by entropy, or why time has a direction. Both can be added, and that is the path to a paper.

## 1. The original note

> **Emergence of Entropy based Time.** V S. Nihal.
>
> *Timeless model.* A thought experiment: a universe with no concept of time. The only matter in it is one fundamental particle in a 3-dimensional cavity, whose possible locations are restricted, so that once time exists it can only move to these locations at random.
>
> *Birth of time.* The particle gains the ability to move when time happens; time is not defined beyond "something has happened". The universe is static: it does not change shape or size, and no energy enters or leaves.
>
> *Restriction of locations.* The particle can move to *x* other points, each with probability 1/*x* (*x* + 1 locations in all, counting the one it is at). In each unit of time it moves to one of the other *x*.
>
> *Formulation.* One move: probability 1/*x*. Two moves: a particular two-step path has probability 1/*x*². After *n* moves, a particular path has probability 1/*x*ⁿ, so the number of possible paths, the number of microstates, is *x*ⁿ.
>
> *Statistical interpretation.* With equally likely microstates, Boltzmann's entropy *S* = *k*_B ln *W* gives *S* = *k*_B *n* ln *x* = *C n*, with *C* a constant.
>
> *Result.* Entropy is proportional to the units of time.
>
> *Conclusions.* Time could be a statistical phenomenon in this context; time could be a consequence of the availability of entropy.

(Shortened, wording kept. The note's equations are reproduced and checked below.)

**Maths check.** The note writes *x*ⁿ = e^(*n* ln(*x*ⁿ)). The correct identity is *x*ⁿ = e^(*n* ln *x*): the version in the note would give *S* = *k n*² ln *x*. With the fix, *S* = *k*_B *n* ln *x* and *C* = *k*_B ln *x*, so the linear result **S = C n stands**. *(Proven.)* In words: every tick of time adds the same amount of entropy, ln *x* in units of *k*, which is log₂ *x* bits. For *x* = 26 that is 4.70 bits per tick.

## 2. What is right, and where it already appears in physics

| Idea in the note | Established version | Status |
|---|---|---|
| Entropy of *n*-step histories grows like *n* ln *x* | **Entropy rate** of a random process (Shannon 1948); **Kolmogorov–Sinai entropy** of a dynamical system (1958–59). For chaotic systems the coarse-grained entropy grows at this rate before it saturates (Latora and Baranger 1999, Physical Review Letters 82, 520) | Proven / Established |
| A single history already "knows" the elapsed time | **Shannon–McMillan–Breiman theorem**: −(1/*n*) ln *P*(one history) → the entropy rate for almost every single history, so one particle's own history carries its clock | Proven |
| Time = counting events, no background clock | **Causal set theory** (Bombelli, Lee, Meyer and Sorkin 1987, Physical Review Letters 59, 521): "order + number = geometry", time from counting elementary events | Speculative (a quantum-gravity programme) |
| A timeless universe from which time emerges | Barbour, *The End of Time* (1999); **Page–Wootters** (1983): a static entangled universe in which one part acts as a clock for the rest | Speculative (Page–Wootters has a toy photon demonstration, Moreva et al. 2014) |
| Time defined from the statistical state | **Thermal time hypothesis** (Connes and Rovelli 1994): the flow of time is fixed by the system's probability distribution | Speculative |
| Time as an entropic, inference-based quantity | **Entropic time** (Caticha 2010, AIP Conference Proceedings 1305, 200): duration chosen so that entropic dynamics looks simple; it has a built-in arrow | Speculative |
| Ticks of time and entropy go together | **Thermodynamics of clocks**: a clock's accuracy is limited by the entropy it produces per tick (Erker et al. 2017, Physical Review X 7, 031022); measured as a linear relation in a nanomembrane clock (Pearson et al. 2021, Physical Review X 11, 021029) | Established physics |

## 3. What needs fixing

1. **Circularity.** The model counts "units of time" to get *n*, so it assumes time in order to derive entropy. To say time *emerges*, the logic has to run the other way: *define* elapsed time as τ = *S*_path / (*k* ln *x*). By the Shannon–McMillan–Breiman theorem this entropic time agrees with the tick count for almost every history, with relative fluctuations shrinking like 1/√*n*. That turns the note's conclusion into a theorem about an operational clock.
2. **Which entropy.** *S* = *k* ln *x*ⁿ is the entropy of the **history**. The ordinary thermodynamic entropy of the particle (of *where it is now*) reaches ln(*x* + 1) after one jump and stays there (figure ET1). So "entropy grows with time" is true for histories, not for states. Histories exist physically only if something records them, which costs memory and, eventually, Landauer's *kT* ln 2 per erased bit (figure ET2).
3. **No arrow yet.** Jumps chosen uniformly at random look the same played forwards or backwards. History entropy grows in both directions, so it counts time but does not give it a direction. A direction appears only when the forward and backward histories have different probabilities, measured by the **entropy production** σ (Kawai, Parrondo and Van den Broeck 2007; Seifert 2012). In Nihal's model σ = 0 (figure ET3).
4. **Static universe.** A sealed, static cavity is already at equilibrium. That is fine for a clock, but it means nothing in the model distinguishes "early" from "late" except the count itself.

## 4. Four tests

### ET1. History entropy grows forever; state entropy stops

![Left: Nihal's model with x = 26: the history entropy rises in a straight line of slope ln 26 = 3.258 per jump to 652 after 200 jumps, while the entropy of the particle's position stays at about 3.3 from the first jump on. Right: a particle hopping between neighbouring sites of an 8×8×8 cavity: history entropy again grows in a straight line (slope 1.67, matched by 4,000 sampled histories), while position entropy levels off at 5.53.](/n-prime/entropic-time/et01_path_vs_state.jpg)

**What you see.** Two cavity universes. Left: Nihal's exact model, where the particle can jump to any of *x* = 26 other places. Right: a more physical cavity of 8 × 8 × 8 sites where it can only step to a neighbour.

**What to notice.** In both, the entropy of the history rises in a perfectly straight line: slope ln 26 = 3.258 per jump on the left (**Nihal's S = C n, confirmed exactly**) and 1.669 per jump on the right, where corner and edge sites have fewer neighbours. Sampling 4,000 random histories and averaging −ln *P*(history) gives the same line to within 0.23%. The entropy of where the particle *is* stops almost at once: ln 27 = 3.30 on the left, 5.53 on the right (the full 6.23 minus ln 2, because on a cubic grid each step reaches only half the sites). *(Proven.)*

### ET2. Two entropy clocks

![True time against the time read by two clocks. Clock B, counting recorded jumps, lies on the diagonal for all 300 steps. Clock A, reading time from how spread out 10,000 particles are, follows the diagonal up to about 40 steps, reads 72 at 80, then stops near 87 however long you wait.](/n-prime/entropic-time/et02_entropy_clocks.jpg)

**What you see.** Two ways for an inhabitant of the cavity to tell the time. Clock A releases 10,000 particles from one corner and reads time from how spread out they are (state entropy). Clock B keeps a record of one particle's jumps (history entropy).

**What to notice.** Clock A is accurate early (40 steps read as 39.7 ± 0.5) but stops once the particles are evenly spread: after 150 or 300 steps it still reads about 87. Clock B never stops, but its record grows by log₂ *x* bits every tick (4.70 bits for *x* = 26), and erasing that record would cost at least 1.3 × 10⁻²⁰ joules per tick at room temperature. **An entropy-based clock that runs forever must keep records.** *(Established physics.)*

### ET3. Counting time is not the same as giving it a direction

![Left: the chance of telling whether a film of a hopping particle is played forwards or backwards, against the film's length. For unbiased jumps (Nihal's model) it stays at 50% forever. With a slight forward bias of 51% it rises slowly to 92% after 5,000 steps; with 55% to 99% after 500; with 70% almost at once. Right: the same curves plotted against total entropy produced collapse onto one curve: about 76% at 1 unit of k and 99% at about 10.](/n-prime/entropic-time/et03_arrow.jpg)

**What you see.** A particle hopping around a ring, stepping forward with probability *p* and back with 1 − *p*. Nihal's model corresponds to *p* = 0.5.

**What to notice.** At *p* = 0.5 nobody can tell a film of the motion from the film reversed, however long it runs: history entropy grows (ln 2 per step), but time has no direction. With a bias, the direction becomes visible, and the right panel shows *what* makes it visible: the curves for all biases fall on one line when plotted against the total **entropy produced**, *n*σ with σ = (2*p* − 1) ln(*p*/(1 − *p*)). About 1 unit of *k* gives 76% certainty, about 10 units give 99%. *(Proven: an exact binomial calculation.)*

**Why it matters for the idea.** It separates two things the note joins: *how much* time has passed (history entropy) and *which way* it runs (entropy production). Developing the theory needs both.

### ET4. Every tick of a clock costs entropy

![Accuracy of a simple stochastic clock against the entropy it produces per tick, on log–log axes, for clocks with 1, 3 and 10 internal states. Every simulated point lies on or below the dashed line accuracy = entropy per tick ÷ 2, and each family flattens at an accuracy equal to its number of states.](/n-prime/entropic-time/et04_clock_cost.jpg)

**What you see.** A clock made of *d* internal states that it steps through at random, mostly forwards; one full loop is one tick. 20,000 ticks simulated for each setting.

**What to notice.** No clock beats the limit **accuracy ≤ (entropy per tick)/2*k*** (the thermodynamic uncertainty relation; Barato and Seifert 2015; Gingrich and Horowitz 2017). All 15 simulated clocks obey it. A more regular clock must burn more entropy per tick and needs more internal parts. Pearson and colleagues measured this linear trade-off in a real nanoscale clock in 2021. *(Established physics.)*

**Why it matters for the idea.** This is the strongest established support for Nihal's intuition: **time that can be measured is paid for in entropy**, tick by tick, in proportion. The note reached the proportionality from counting; the uncertainty relation reaches it from the physics of real clocks.

## 5. Verdict

- **Is it possible?** Yes, in this precise form: *in a closed system that changes at random, elapsed time can be defined as accumulated history entropy, and the definition agrees with any ordinary clock for almost every history.* That is mathematically sound (Shannon–McMillan–Breiman) and consistent with experiments on clocks. **Proven / Established.**
- **Is it new?** The proportionality *S* ∝ *n* is known as the entropy rate. The framing, a timeless cavity in which time is *defined* by the entropy of the particle's history, is close to entropic time, thermal time and causal sets but not identical to any of them. A paper would need to say exactly what it adds.
- **Does it show that time is caused by entropy?** Not yet. The model assumes ticks; it counts them; and with uniform jumps it gives time no direction. Those are the gaps a paper must close. **Speculative.**

## 6. How to develop it

1. **Remove the background clock.** Let jumps happen at random moments (continuous-time Markov process) and define time only through accumulated history entropy. Prove that entropic time and the jump count agree, and give the size of the disagreement (central limit theorem for the log-likelihood).
2. **Add the arrow.** Give the cavity a slight driving (a temperature difference or a bias) and show that the direction of entropic time is fixed by entropy production, as in ET3.
3. **Many particles and interactions.** Replace the single random particle by a deterministic chaotic gas (like the reversible gas in [study T1](/n-prime/time-entropy/)) and show that the history entropy rate becomes the Kolmogorov–Sinai entropy, the sum of positive Lyapunov exponents (Pesin's formula).
4. **Records and cost.** Make the record-keeper part of the universe and charge it Landauer's price, then compare the trade-off with the clock bound of ET4.
5. **Quantum version.** In a Page–Wootters universe, let a clock subsystem's entanglement entropy with the rest play the role of *S*, and test whether it grows linearly with the clock's reading.
6. **Cosmology (speculative).** If the universe's state entropy saturates (heat death), state-based clocks stop (ET2). Ask whether "time" continues only for record-keeping subsystems.

## 7. A publishable form

**Working title.** *Entropy-based time in a minimal cavity universe: history entropy, records and the cost of ticking.* Author: V S. Nihal.

**Outline.** (1) The timeless cavity model, as in the note, with the corrected identity *x*ⁿ = e^(*n* ln *x*). (2) Entropic time τ = *S*_path/(*k* ln *x*) and its agreement with the jump count (Shannon–McMillan–Breiman). (3) State versus history entropy: why state-based clocks stop (ET1, ET2). (4) Direction from entropy production (ET3). (5) The cost of ticking and the uncertainty bound (ET4). (6) Relation to entropic time, thermal time, Page–Wootters and causal sets. (7) Open questions.

**Where.** Because the main mathematical result is known, the honest first home is a teaching-and-insight journal such as the *American Journal of Physics* or the *European Journal of Physics*, or a preprint on arXiv (physics.gen-ph or cond-mat.stat-mech, which needs an endorser). A research journal such as *Entropy* becomes realistic once step 1 or step 5 above adds something not already in the literature.

## Sources

Boltzmann 1877; Shannon 1948; Kolmogorov 1958; Sinai 1959; Landauer 1961; Page and Wootters 1983 (Physical Review D 27, 2885); Bombelli, Lee, Meyer and Sorkin 1987; Connes and Rovelli 1994 (Classical and Quantum Gravity 11, 2899); Barbour 1999; Latora and Baranger 1999; Kawai, Parrondo and Van den Broeck 2007 (Physical Review Letters 98, 080602); Caticha 2010; Seifert 2012 (Reports on Progress in Physics 75, 126001); Moreva et al. 2014 (Physical Review A 89, 052122); Barato and Seifert 2015 (Physical Review Letters 114, 158101); Erker et al. 2017; Gingrich and Horowitz 2017 (Physical Review Letters 119, 170601); Pearson et al. 2021.
