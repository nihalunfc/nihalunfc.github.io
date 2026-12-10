---
title: "Emergence of entropy-based time"
summary: "A timeless universe with one particle in a closed cavity. Once the particle starts to move, the entropy of its possible histories grows in exact proportion to the number of time units: S = C n. This study develops the model, places it beside related physics (entropy rate, entropic time, thermal time, Page–Wootters, the thermodynamics of clocks), tests it with four simulations, develops it in six steps (no background clock, direction, chaos, records, quantum, heat death), adds closed-form results, an interacting gas and a quantum many-body clock, and presents it as a paper prepared for arXiv."
status: In progress
order: 6.81
theme: time
date: 2026-12-07T00:45:00-05:00
updated: 2026-12-07T18:43:00-05:00
links:
  - { label: "Machine-checked proof (Lean 4)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/EntropicTime.lean" }
  - { label: "Paper v1.2 (PDF)", href: "/downloads/science/n-prime/Entropy-Based-Time-Paper-v1.2.pdf" }
  - { label: "Paper source for arXiv (.tar.gz)", href: "/downloads/science/n-prime/Entropy-Based-Time-Paper-v1.2-source.tar.gz" }
  - { label: "Follow-up: record time (study T1c)", href: "/n-prime/record-time/" }
  - { label: "Code: nprime etime (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ENTROPIC_TIME.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/entropic-time/results.json" }
  - { label: "Time, entropy, structure and observation (study T1)", href: "/n-prime/time-entropy/" }
versions:
  - version: "1.2"
    time: 2026-12-07T18:22:00-05:00
    pdf: /downloads/science/n-prime/Entropy-Based-Time-Paper-v1.2.pdf
    changes:
      - "Section 3: the entropic clock is compared with the event count it measures, not with a Poisson clock in physical time (the earlier 'four times sharper' comparison is replaced). Proposition 1 now covers periodic cavities such as cubic lattices; all numbers unchanged. Part of the verification pass of 7 December 2026 (see /n-prime/verification/)."
      - "PDF SHA-256 93ada77340151fa7ef680d21014ef2fc0a29a4e11432d8c84e3aa52463d27f65"
      - "Source bundle SHA-256 e8991c9ad1889c4313d82db5e97654e33dcbe14110445ebd748109611f5264ec"
  - version: "1.1"
    time: 2026-12-07T13:15:00-05:00
    pdf: /downloads/science/n-prime/Entropy-Based-Time-Paper-v1.1.pdf
    changes:
      - "Author name set to Nihal Vellaramkallingal Sulaiman (Independent Researcher). Content unchanged."
      - "PDF SHA-256 3bbee262e5141920324ec358b66c11b60a2a4e21eabc469797c81aa440be304f"
      - "Source bundle SHA-256 a7bdaeef828e9210ab5465a6d3148a7a00cd5658d71cb925d811dd4bde7c5009"
  - version: "1.0"
    time: 2026-12-07T13:00:00-05:00
    pdf: /downloads/science/n-prime/Entropy-Based-Time-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: Entropy-based time in a minimal cavity universe (V. S. Nihal), 9 pages, prepared for arXiv."
      - "PDF SHA-256 bbec15537a6efd697932e7467f29bf6565c8cfa6e75ee7fb5e9a24bd99e251c4"
      - "Source bundle SHA-256 2e7ead9ac731fb5ed63d53cd2669c71974107bbcc9bee8cd4c7c24f58a8c15b1"
parts:
  - { name: "Cavity model and the result S = C n", done: true }
  - { name: "Placed beside related work", done: true }
  - { name: "Four simulations (history vs state entropy, clocks, direction, cost of a tick)", done: true }
  - { name: "Version without background ticks: continuous time, single-history clock (D1)", done: true }
  - { name: "Direction from entropy production (D2)", done: true }
  - { name: "Deterministic chaos: C becomes the Kolmogorov–Sinai entropy (D3)", done: true }
  - { name: "Records, memory and energy cost (D4); heat death (D6)", done: true }
  - { name: "Quantum (Page–Wootters) version (D5)", done: true }
  - { name: "Closed-form spread of entropic time (A1) and quantum results for any cavity (A2)", done: true }
  - { name: "Interacting reversible gas: h_KS from the Lyapunov spectrum (G1)", done: true }
  - { name: "Quantum many-body clock with partial records (Q1)", done: true }
  - { name: "Paper v1.1, prepared for arXiv", done: true }
  - { name: "arXiv submission", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study T1b of N Prime.** Nihal Vellaramkallingal Sulaiman (Nihal Sulaiman, V. S. Nihal), Principal Investigator. The model was first formulated about 2021 under the title "Emergence of Entropy based Time"; this page develops and tests it (7 December 2026: development steps D1–D6 at 1:40 AM ET; next steps A1, A2, G1, Q1 and the paper at 1:00 PM ET). It follows [Time, entropy, structure and observation](/n-prime/time-entropy/).

**✓ Machine-checked (Lean 4 + Mathlib).** As part of [machine-checked proofs](/n-prime/proofs/), the count W = x^n of jump histories and S = k ln W = k n ln x are checked, in both Boltzmann and Shannon form. The flagship paper's reading of the law is checked too: after n changes the cavity tells exactly n + 1 instants apart, so N_T − 1 = S/(k ln x).

**The idea in one line.** If time is nothing more than "something happening", then counting what *could* have happened measures how much time has passed: the entropy of a particle's possible histories grows in exact proportion to time, `$S = C n$`.

**The result.** In the cavity model the entropy of the history after `$n$` time units is `$S = k_B\, n \ln x$`. Every tick adds the same amount of entropy, `$\ln x$` in units of Boltzmann's constant `$k_B$` (`$\log_2 x$` bits). So elapsed time can be *defined* as accumulated history entropy, and a theorem of information theory guarantees that this entropic time agrees with the tick count for almost every single history. Real clocks show the same link from the other side: every tick of a physical clock must produce entropy, and better clocks produce more. The direction of time is a separate ingredient, supplied by entropy production. The development (section 4) shows the model holds without any background clock, gains a direction when driven, carries over to deterministic chaos and to quantum mechanics, and has a definite memory and energy cost.

## 1. The cavity model

**A timeless universe.** Imagine a universe with no concept of time. The only matter in it is a single fundamental particle inside a closed three-dimensional cavity. The particle's possible locations are restricted to a finite set of points, so that once anything can happen, the particle can only move between these points at random.

**The birth of time.** Time is not defined in advance beyond its everyday meaning: time passes when something happens. Time begins when the particle gains the ability to move. The universe itself is static: it does not change shape or size, and no energy enters or leaves it.

**Restricted locations.** There are `$x + 1$` allowed locations in all, including the one the particle occupies. In each unit of time the particle moves to one of the other `$x$`, each with probability `$1/x$`.

**Counting histories.** One move picks one of `$x$` destinations. Two consecutive moves form a two-step path, and any particular path has probability `$1/x^2$`. After `$n$` moves, any particular history has probability `$1/x^n$`, so the number of possible histories (the microstates of this universe's past) is

```math
W = x^{n} = e^{\,n \ln x}
```

**Entropy.** With all histories equally likely, Boltzmann's entropy `$S = k_B \ln W$` gives

```math
S = k_B\, n \ln x = C\,n, \qquad C = k_B \ln x \ \text{(a constant)}
```

**Result.** Entropy is proportional to the number of time units elapsed.

**Conclusions of the model.** (1) In this setting, time behaves as a statistical quantity. (2) Time can be read as a consequence of the availability of entropy: each tick is one fixed quantum of entropy, `$k_B \ln x$`.

## 2. Related work

| Idea in the model | Related established or proposed physics | Status |
|---|---|---|
| History entropy grows like `$n \ln x$` | **Entropy rate** of a random process (Shannon 1948); **Kolmogorov–Sinai entropy** of a dynamical system (1958–59). In chaotic systems the coarse-grained entropy grows at this rate before saturating (Latora and Baranger 1999, Physical Review Letters 82, 520) | Proven / Established |
| A single history carries its own clock | **Shannon–McMillan–Breiman theorem**: `$-\tfrac{1}{n}\ln P(\text{one history}) \to h$`, the entropy rate, for almost every single history | Proven |
| Time as a count of events, with no background clock | **Causal set theory** (Bombelli, Lee, Meyer and Sorkin 1987, Physical Review Letters 59, 521): "order + number = geometry" | Speculative (a quantum-gravity programme) |
| A timeless universe from which time emerges | Barbour, *The End of Time* (1999); **Page–Wootters** (1983): a static entangled universe in which one part serves as a clock for the rest | Speculative (toy photon demonstration, Moreva et al. 2014) |
| Time fixed by the statistical state | **Thermal time hypothesis** (Connes and Rovelli 1994) | Speculative |
| Time as an entropic quantity | **Entropic time** (Caticha 2010, AIP Conference Proceedings 1305, 200): duration chosen so that entropic dynamics looks simple, with a built-in arrow | Speculative |
| Ticks of time and entropy go together | **Thermodynamics of clocks**: a clock's accuracy is limited by the entropy it produces per tick (Erker et al. 2017, Physical Review X 7, 031022); measured as a linear relation in a nanomembrane clock (Pearson et al. 2021, Physical Review X 11, 021029) | Established physics |

**Where the model stands.** The proportionality `$S$` ∝ `$n$` is the entropy rate of the process. What the model adds is the framing: a timeless cavity in which time is *defined* by the entropy of the particle's history. That framing is close to entropic time, thermal time and causal sets but identical to none of them.

## 3. Four tests

### ET1. History entropy grows forever; state entropy levels off

![Left: the cavity model with x = 26: the history entropy rises in a straight line of slope `$\ln 26 = 3.258$` per jump to 652 after 200 jumps, while the entropy of the particle's position stays at about 3.3 from the first jump on. Right: a particle hopping between neighbouring sites of an 8×8×8 cavity: history entropy again grows in a straight line (slope 1.67, matched by 4,000 sampled histories), while position entropy levels off at 5.53.](/n-prime/entropic-time/et01_path_vs_state.jpg)

**What you see.** Two cavity universes. Left: the model exactly as above, with `$x = 26$` places to jump to. Right: a more physical cavity of 8 × 8 × 8 sites where the particle can only step to a neighbour.

**What to notice.** In both, the entropy of the history rises in a perfectly straight line: slope `$\ln 26 = 3.258$` per jump on the left (**`$S = C n$`, exactly**) and 1.669 per jump on the right, where corner and edge sites have fewer neighbours. Sampling 4,000 random histories and averaging `$-\ln P(\text{history})$` gives the same line to within 0.23%. The entropy of where the particle *is* levels off almost at once: `$\ln 27 = 3.30$` on the left, 5.53 on the right (the full 6.23 minus `$\ln 2$`, because on a cubic grid each step reaches only half the sites). *(Proven.)*

**Why it matters.** The entropy that grows with time is the entropy of the *history*. The entropy of the present state saturates. An entropy-based time is therefore a property of histories, and histories exist physically only where something keeps a record.

### ET2. Two entropy clocks

![True time against the time read by two clocks. Clock B, counting recorded jumps, lies on the diagonal for all 300 steps. Clock A, reading time from how spread out 10,000 particles are, follows the diagonal up to about 40 steps, reads 72 at 80, then stops near 87 however long you wait.](/n-prime/entropic-time/et02_entropy_clocks.jpg)

**What you see.** Two ways for an inhabitant of the cavity to tell the time. Clock A releases 10,000 particles from one corner and reads time from how spread out they are (state entropy). Clock B keeps a record of one particle's jumps (history entropy).

**What to notice.** Clock A is accurate early (40 steps read as 39.7 ± 0.5) but stops once the particles are evenly spread: after 150 or 300 steps it still reads about 87. Clock B never stops, but its record grows by `$\log_2 x$` bits every tick (4.70 bits for `$x$` = 26), and erasing that record costs at least 1.3 × 10⁻²⁰ joules per tick at room temperature (Landauer's limit). **An entropy-based clock that runs forever must keep records.** *(Established physics.)*

### ET3. Counting time and giving it a direction are different things

![Left: the chance of telling whether a film of a hopping particle is played forwards or backwards, against the film's length. For uniform jumps it stays at 50% forever. With a slight forward bias of 51% it rises slowly to 92% after 5,000 steps; with 55% to 99% after 500; with 70% almost at once. Right: the same curves plotted against total entropy produced collapse onto one curve: about 76% at 1 unit of k and 99% at about 10.](/n-prime/entropic-time/et03_arrow.jpg)

**What you see.** A particle hopping around a ring, stepping forward with probability `$p$` and back with 1 − `$p$`. Uniform jumps, as in the cavity model, correspond to `$p$` = 0.5.

**What to notice.** At `$p$` = 0.5 nobody can tell a film of the motion from the film reversed, however long it runs: history entropy grows (`$\ln 2$` per step), but time has no direction. With a bias, the direction becomes visible, and the right panel shows what makes it visible: the curves for all biases fall on one line when plotted against the total **entropy produced**, `$n\sigma$` with `$\sigma = (2p-1)\ln\frac{p}{1-p}$`. About 1 unit of `$k$` gives 76% certainty, about 10 units give 99%. *(Proven: an exact binomial calculation.)*

**Why it matters.** It separates two quantities: *how much* time has passed (history entropy, which the model captures) and *which way* it runs (entropy production, the next ingredient; Kawai, Parrondo and Van den Broeck 2007; Seifert 2012).

### ET4. Every tick of a clock costs entropy

![Accuracy of a simple stochastic clock against the entropy it produces per tick, on log–log axes, for clocks with 1, 3 and 10 internal states. Every simulated point lies on or below the dashed line accuracy = entropy per tick ÷ 2, and each family flattens at an accuracy equal to its number of states.](/n-prime/entropic-time/et04_clock_cost.jpg)

**What you see.** A clock made of `$d$` internal states that it steps through at random, mostly forwards; one full loop is one tick. 20,000 ticks simulated for each setting.

**What to notice.** No clock beats the limit **accuracy ≤ (entropy per tick)/`$2k_B$`** (the thermodynamic uncertainty relation; Barato and Seifert 2015; Gingrich and Horowitz 2017). All 15 simulated clocks obey it. A more regular clock must produce more entropy per tick and needs more internal parts. Pearson and colleagues measured this linear trade-off in a real nanoscale clock in 2021. *(Established physics.)*

**Why it matters.** It is the physical counterpart of the model's central claim: **measurable time is paid for in entropy, tick by tick, in proportion.** The model reaches the proportionality by counting histories; the uncertainty relation reaches it from the physics of real clocks.

## 4. Developing the model

Six steps take the model from a counting argument toward physics. Each removes an assumption or adds an ingredient the original model left open.

### D1. Time without a background clock

![Left: on log–log axes, the spread between 400 histories of entropic time (orange) falls from 6% at 10 events to 0.18% at 20,000, along the dashed 1/√n line; an outside random clock (blue) falls from 32% to 0.71%. Right: histogram after 20,000 events: entropic time divided by events is a narrow peak at 1 (spread 0.18%), the outside clock a wider one (0.71%).](/n-prime/entropic-time/et05_no_clock.jpg)

**Setup.** The original model counts ticks, so a clock is assumed before time has emerged. Here the ticks are removed: the particle in a 6 × 6 × 6 cavity jumps to a neighbouring site at random moments, and an inhabitant sees only the sequence of places, never a clock. Time is defined from that sequence alone as `$\tau = -\ln P(\text{sequence})/h$`, where `$h = 1.623$` is the cavity's entropy rate.

**What to notice.** Across 400 histories, `$\tau/n$` averages 1.0001 and its spread shrinks like `$1/\sqrt{n}$`: 6.2% after 10 events, 0.18% after 20,000. That is the Shannon–McMillan–Breiman theorem with its central-limit correction (variance 0.165 per event). This measures how faithfully the entropy of one history tracks the number of events in it. Against physical time the events themselves arrive at random moments, so their count scatters by 0.71% at 20,000 events, and entropic time inherits that scatter. *(Proven.)*

**Why it matters.** No background time is needed. A sufficiently long history carries its own clock, and that clock becomes sharp as events accumulate. Time here is *defined* by what happened, as the model intends.

### D2. Direction from entropy production

![Left: four histograms of the forward-versus-reversed log-likelihood of 400-jump histories for drives 0, 0.05, 0.1 and 0.2: the undriven case is a single line at 0; with more drive the histogram moves further right, centred near 0.5, 2 and 8. Right: ln of P(a)/P(−a) against a falls on the diagonal of slope 1 for all drives (fitted slopes 0.995, 0.984, 0.96).](/n-prime/entropic-time/et06_direction.jpg)

**Setup.** The cavity is now a ring of 9 places and is slightly driven: the jump to the next place gets weight `$1 + e$`, to the previous `$1 - e$`, all others 1. For each single history of 400 jumps the log-ratio `$a = \ln\big[P(\text{history})/P(\text{history played backwards})\big]$` is computed.

**What to notice.** The history entropy rate hardly changes (2.0794 → 2.0744, about `$\ln 8$`), so the *amount* of time is the same in all four universes. What changes is the entropy production `$\sigma$` = 0, 0.00125, 0.0050 and 0.0203 per jump. The average log-ratio equals `$n\sigma$`, as theory requires (0.50, 1.99, 8.12 against 0.50, 2.01, 8.11). With no drive every history is exactly as likely as its reverse; with drive, the share of histories that look backward falls to 32.6%, 16.1% and 2.5%. The fluctuation theorem `$P(-a)/P(a) = e^{-a}$` holds, with measured slopes 0.995, 0.984, 0.96 against 1. *(Proven.)*

**Why it matters.** The model gains its missing ingredient. History entropy says *how much* time passes; entropy production says *which way*. A universe without drive has time but no arrow.

### D3. Deterministic chaos instead of random jumps

![Left: coarse-grained entropy of a tiny blob under four chaotic maps rises in straight lines after a short delay, then levels off at the maximum ln(256²) ≈ 11.1. Right: measured growth per step against the Kolmogorov–Sinai entropy; the four points lie close to the diagonal.](/n-prime/entropic-time/et07_chaos.jpg)

**Setup.** Randomness is replaced by fully deterministic, reversible laws: two baker's maps (stretch, cut into 2 or 3 strips, stack) and two cat maps. 400,000 points start in a tiny blob, and entropy is measured on a 256 × 256 grid.

**What to notice.** The entropy grows in a straight line, `$S = C n$` again, until the blob fills the space. The slope is the Kolmogorov–Sinai entropy of the law: 0.676 against 0.693, 1.057 against 1.099, 0.922 against 0.962, 1.311 against 1.317 (measured slopes sit slightly low because the grid is finite). *(Established physics: Latora and Baranger 1999; Pesin's formula.)*

**Why it matters.** The constant `$\ln x$` of the model generalises to `$h_{\mathrm{KS}}$`, the sum of the positive Lyapunov exponents. The model does not need dice: any chaotic deterministic universe produces entropy-based time at a rate fixed by its laws.

### D4. Records and their cost

![Left: bars of memory per event for recording 200,000 events: 7.755 bits writing full positions, 2.776 bits with a general-purpose compressor, 2.342 bits as the theoretical minimum, the entropy rate.](/n-prime/entropic-time/et08_records_heat_death.jpg)

**Setup.** The record-keeper is made part of the universe. 200,000 events of the 6 × 6 × 6 cavity are written to memory three ways.

**What to notice.** Writing full positions costs 7.755 bits per event, a general compressor gets to 2.776, and no method can go below the entropy rate, 2.342 bits per event (Shannon's source-coding theorem). Erasing those records costs at least 6.7 × 10⁻²¹ joules per event at room temperature (Landauer's limit). *(Proven.)*

**Why it matters.** The constant `$C$` has a physical meaning: it is the minimum memory each tick of time occupies, and so the minimum heat paid to forget it.

### D6. Heat death: which clocks keep running

**Setup (right panel above).** An illustrative universe that reaches equilibrium after 400 events, with three clocks: a state clock (spread of matter), a record clock with 2,000 bits of memory and no free energy, and the same record clock with free energy to erase 3,000 bits.

**What to notice.** The state clock stops at 400. The record clock outlasts it but stops at 833 events, when its memory is full. Free energy extends it to 2,083, and then it stops too. *(Speculative: the numbers are illustrative.)*

**Why it matters.** In this picture, time continues only where there is free energy to keep writing and erasing records. At heat death, measurable time ends, not because nothing happens but because nothing can be recorded.

### D5. Quantum version

![Left: clock–universe entanglement against clock ticks: with records (green) it rises from 0.69 to 2.08 along the maximum ln(ticks + 1); without records (red) it stays near 0.69. Right: the entropy of the records lies exactly on the line S = n ln 3.](/n-prime/entropic-time/et09_quantum.jpg)

**Setup.** A quantum cavity with 4 places, where each jump sends the particle to each of the other 3 places with probability exactly 1/3. The whole universe is a single static Page–Wootters "history state": a clock entangled with the cavity, with no external time at all.

**What to notice.** If the particle leaves no record, the jumps undo themselves (two jumps return the quantum state up to sign), and the clock–universe entanglement stays at `$\ln 2$` or below however many ticks the clock has: the clock can only tell "even" from "odd". If each jump leaves a record, the entanglement reaches its maximum, `$\ln(N+1)$`, so every tick is distinguishable, and the entropy of the records is exactly `$n \ln 3$`, the model's `$S = C n$` with `$x = 3$`. *(Model; the record entropy is exact.)*

**Why it matters.** In the quantum version, time is the entanglement between a clock and the rest of a static universe, and it is as fine-grained as the records are distinguishable. This connects the model to decoherence and to the observation question of [study T1](/n-prime/time-entropy/): no observer is needed, only records.

## 5. Next steps carried out

Four further steps turn the developed model into results that can be stated precisely. They are collected in the paper (section 8).

### A1. How sharp is entropic time? A closed form

![Left: the sharpness of entropic time, spread × √n, against the number of places in a cubic cavity: 0 for the 8-place cube, rising from 0.19 to 0.28 for larger cavities, always far below the value 1 of an outside random clock; the D1 simulation sits on the curve. Right: clock–universe entanglement against clock ticks: with records every cavity size follows ln(N + 1); without records each size levels off below ln of its number of places.](/n-prime/entropic-time/et10_analytic.jpg)

**The result.** When the particle chooses uniformly among the `$d(s)$` moves open at place `$s$`, the log-probability of a history is a sum, `$-\ln P(\omega_n) = \sum_{k<n} \ln d(s_k)$`. The central limit theorem for Markov chains then gives the spread of entropic time in closed form:

```math
\frac{\tau(\omega_n) - n}{\sqrt{n}} \;\longrightarrow\; \mathcal{N}\!\left(0,\ \frac{\sigma_\tau^2}{h^2}\right),
\qquad \sigma_\tau^2 = \langle g, (2Z - I)\, g\rangle_\pi ,
```

where `$g = \ln d - h$`, `$Z = (I - P + \mathbf{1}\pi^{\top})^{-1}$` is the fundamental matrix of the chain and `$\langle u, v\rangle_\pi = \sum_s \pi_s u_s v_s$`.

**What to notice.** If every place has the same number of moves (the original model, or the 2 × 2 × 2 cube), `$g = 0$` and entropic time equals the number of events **exactly, for every history**. In the 6 × 6 × 6 cavity, `$\sigma_\tau^2 = 0.171$` per event (the D1 simulation measured 0.165, within its sampling error), so `$\sigma_\tau/h = 0.255$`: the entropy of one history tracks the number of events to a relative precision of `$0.255/\sqrt{n}$`. This holds for any irreducible cavity, including the bipartite cubic lattices. *(Proven.)*

### A2. The quantum clock for any cavity

**The result.** In a Page–Wootters universe (right panel above), three statements hold for any number of places `$d = x + 1$`:

1. **With records, every tick is distinguishable.** If each tick writes the particle's place into a fresh register, the clock–universe entanglement is exactly `$E = \ln(N+1)$` for *any* dynamics, because states with different numbers of written registers are orthogonal.
2. **The records carry exactly the history entropy.** The record string is distributed like the classical chain with transition probabilities `$T_{ij} = |U_{ji}|^2$`, so its entropy is the classical path entropy. When every jump goes to one of the other `$x$` places with probability `$1/x$`, this is `$S = k_B\, n \ln x$`: the model's original formula, recovered inside quantum mechanics. Checked numerically for random unitaries on 3 to 9 places, to one part in a million.
3. **Without records, time is capped.** `$E \le \ln \min(N+1,\ d,\ q)$`, where `$q$` is the period of the dynamics. The D5 cavity has `$U^2 = -I$`, so it can only tell even ticks from odd ones.

*(Proven. Statement 1 is the maximal case of system–time entanglement studied by Boette, Rossignoli and colleagues in 2016; what is added here is that records reach it for any dynamics and carry the classical history entropy.)*

### G1. An interacting, reversible gas

![Left: the 96 Lyapunov exponents of 24 interacting disks, from +1.9 down to −1.9, with their mirror image lying on top of them and six exponents near zero. Middle: the sum of the positive exponents, h_KS, grows roughly in proportion to the number of particles, about 2.4 per particle. Right: at fixed particle number, h_KS per particle rises steadily with density, from 0.69 to 3.42.](/n-prime/entropic-time/et11_gas.jpg)

**Setup.** Up to 24 soft disks bounce off each other in a periodic box. The motion is deterministic and exactly reversible; there is no randomness anywhere. The full set of Lyapunov exponents (how fast nearby histories separate in every direction) is computed from the exact linearised dynamics.

**What to notice.** The exponents come in ± pairs, as they must for reversible Hamiltonian motion (largest mismatch 0.012), with six zeros from conserved momentum, translation and energy. Their positive sum, `$h_{\mathrm{KS}}$` (Pesin's formula), is the rate at which the gas's history entropy grows: 52.6 per unit time for 24 disks, about 2.2 to 2.35 per particle, and it rises almost linearly with density. *(Established physics for the method; Model for the interpretation.)*

**Why it matters.** In an interacting universe the model's constant becomes `$C = k_B\, h_{\mathrm{KS}}$`: entropy-based time runs at a rate set by the laws of motion, faster for more particles and more collisions.

### Q1. A quantum many-body clock with partial records

![Left: the number of distinguishable ticks out of 31 against record strength, for 1 to 4 interacting particles: without records 2.0, 3.4, 7.5 and 7.4; all curves rise to 31 as records become perfect, and they rise earlier for more particles. Right: the overlap of the universe between two ticks against how far apart they are, falling faster for stronger records.](/n-prime/entropic-time/et12_many_body.jpg)

**Setup.** Real records are imperfect. Each tick now writes a *partial* record of strength `$\varepsilon$`, from `$\varepsilon = 0$` (no record) to `$\varepsilon = 1$` (perfect), for each of `$M$` interacting particles.

**The result.** The overlap of the universe at two ticks `$\Delta$` apart is bounded by

```math
|\langle \psi_k | \psi_{k+\Delta} \rangle| \;\le\; (1-\varepsilon)^{M\Delta/2},
```

with equality for a single particle. Ticks closer than about `$2/(M\varepsilon)$` blur together. *(Proven.)*

**What to notice.** Over 30 ticks, a coherent universe without records can tell apart only 2.0, 3.4, 7.5 or 7.4 ticks (1 to 4 particles): interactions help a little, but most ticks are indistinguishable. With records of strength 0.03 the numbers become 3.7, 8.6, 16.2 and 20.3, and with perfect records all 31. *(Model.)*

**Why it matters.** Time becomes fine-grained as records sharpen, and more recording particles sharpen it faster. No observer appears anywhere: what makes time exist is the existence of records, which links this study to decoherence and to the observation question of [study T1](/n-prime/time-entropy/).

## 6. Status

- **Proven.** Elapsed time can be defined as accumulated history entropy, `$\tau = S/(k_B \ln x)$`, and read from a single history with a closed-form precision (D1, A1). Its direction comes from entropy production and obeys the fluctuation theorem (D2). The minimum memory per tick is the entropy rate, which sets the erasure cost (D4). With records, a quantum clock distinguishes every tick and its records carry exactly `$S = k_B\, n \ln x$` (D5, A2); partial records blur ticks closer than about `$2/(M\varepsilon)$` (Q1).
- **Established physics.** In deterministic chaos and interacting gases the rate `$C$` becomes `$k_B\, h_{\mathrm{KS}}$` (D3, G1). Every tick of a real clock costs entropy (ET4).
- **Speculative.** Whether time ends when free energy runs out at heat death (D6).

## 7. Further questions

1. A continuous (Brownian) version of the closed-form spread.
2. Larger, three-dimensional gases.
3. Quantum clocks whose records are made by an environment rather than added by hand.
4. How the energy cost of records limits how finely a quantum clock can resolve time.

## 8. Paper

**Entropy-based time in a minimal cavity universe: history entropy, direction, records and the cost of ticking.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. Version 1.1, 7 December 2026, 9 pages, prepared for arXiv (primary category cond-mat.stat-mech, cross-listed to quant-ph and physics.class-ph).

- [Read the paper (PDF)](/downloads/science/n-prime/Entropy-Based-Time-Paper-v1.1.pdf)
- [LaTeX source and figures (arXiv bundle, .tar.gz)](/downloads/science/n-prime/Entropy-Based-Time-Paper-v1.1-source.tar.gz)
- Earlier version: [v1.0 (PDF)](/downloads/science/n-prime/Entropy-Based-Time-Paper-v1.0.pdf)
- [Source in the code repository](https://github.com/nihalunfc/nprime/tree/main/docs/paper/entropic-time)

**Contents.** (1) The cavity model and `$S = k_B\, n \ln x$`. (2) Entropic time from a single history and its closed-form spread. (3) Direction from entropy production and the fluctuation theorem. (4) Deterministic chaos and the Lyapunov spectrum of an interacting gas. (5) Records, memory and the cost of ticking. (6) The quantum version: records, distinguishable ticks and partial records. (7) Relation to prior work, limitations and outlook.

## Sources

Boltzmann 1877; Shannon 1948; Kolmogorov 1958; Sinai 1959; Landauer 1961; Page and Wootters 1983 (Physical Review D 27, 2885); Bombelli, Lee, Meyer and Sorkin 1987; Connes and Rovelli 1994 (Classical and Quantum Gravity 11, 2899); Barbour 1999; Latora and Baranger 1999; Kawai, Parrondo and Van den Broeck 2007 (Physical Review Letters 98, 080602); Caticha 2010; Seifert 2012 (Reports on Progress in Physics 75, 126001); Moreva et al. 2014 (Physical Review A 89, 052122); Barato and Seifert 2015 (Physical Review Letters 114, 158101); Erker et al. 2017; Gingrich and Horowitz 2017 (Physical Review Letters 119, 170601); Pearson et al. 2021; Kemeny and Snell 1960; Weeks, Chandler and Andersen 1971; Benettin et al. 1980; Posch and Hoover 1988; Kontoyiannis 1997; Boette, Rossignoli, Gigena and Cerezo 2016 (Physical Review A 93, 062127); Shannon–McMillan 1953 and Breiman 1957; Pesin 1977; Crooks 1999; Zurek 2003 (Reviews of Modern Physics 75, 715); Giovannetti, Lloyd and Maccone 2015 (Physical Review D 92, 045033).
