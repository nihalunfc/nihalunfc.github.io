---
title: "The DEAD model: local rules without a controller"
summary: "Study DM. A system is DEAD (Decentralised, Evolving, Adaptive, self-Determining) when every part updates only from what reaches it through its own causal neighbourhood and no variable reads the whole. Four models, with predictions registered before any run. Local-rule agents beat a central hub at ordinary speeds, but are not more robust to faulty sensors. All 256 elementary cellular automata give exact answers on how much of the past the present keeps. Opening the boundary to a bath gives a permanent arrow and erases the past from the edge inward at light speed. In a universe of patches with their own Friedmann laws, expansion is natural selection among regions, the Price equation. Emergent macros start to govern their own future at the transition. 7 of 15 registered predictions passed. Paper draft v1.0."
status: Live
order: 0.66
theme: emergence
date: 2026-12-14T15:40:00-05:00
updated: 2026-12-14T16:10:00-05:00
links:
  - { label: "Paper draft v1.2 (PDF)", href: "/downloads/science/n-prime/DEAD-Model-Paper-v1.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/DEAD-Model-Paper-v1.2-source.tar.gz" }
  - { label: "Referee reports and fix log", href: "/n-prime/verification-referee/" }
  - { label: "Pre-registration (committed before any run)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/DEAD_MODEL_PREREG.md" }
  - { label: "Code and write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/DEAD_MODEL.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/dead-model/results.json" }
  - { label: "When is something emergent? (one-nat rule, hierarchy theorem)", href: "/n-prime/emergence-theory/" }
  - { label: "The universe as an entropy optimisation", href: "/n-prime/entropy-optimisation/" }
  - { label: "Which entropy pays for time? (relaxation price)", href: "/n-prime/time-theory/" }
  - { label: "The universe's origin in entropy and time", href: "/n-prime/big-bang/" }
  - { label: "Origin of life as a one-nat onset", href: "/n-prime/life-onset/" }
parts:
  - { name: "Definition, controls, variables and boundaries", done: true }
  - { name: "Literature review (self-organisation to causal sets)", done: true }
  - { name: "Model A: hub vs local rules vs polycentric, equal measurement information", done: true }
  - { name: "Model B: all 256 local rules, exact retrodiction, open vs closed", done: true }
  - { name: "Model C: universe of patches, replicator and Price identity", done: true }
  - { name: "Model D: when emergent macros govern the future", done: true }
  - { name: "Paper draft v1.0", done: true }
  - { name: "Independent rerun with a second seed", done: true }
  - { name: "Robust (median) local mixing; causal-set growth retrodiction (next)", done: false }
versions:
  - version: "1.2"
    time: 2026-12-14T16:10:00-05:00
    pdf: /downloads/science/n-prime/DEAD-Model-Paper-v1.2.pdf
    changes:
      - "Revised after a referee pass (reports on /n-prime/verification-referee/). The comparison is of equal measurement information (communication is not charged), with one tree hop per world tick. Fifteen predictions were registered, not eight. Curie–Weiss is marked as a non-decentralised reference. Closure is measured by a linear-prediction proxy and holds near the transition on the disordered side. Rosas' Ψ is a sufficient criterion, so its miss agrees with its authors. Green and Wald (2011) and DESI DR2 cited. Open-boundary loss is within one light-crossing time, and the information moves to the bath. 14 pages."
      - "PDF SHA-256 c8778ef46a4cd2acdd49c65afb4615137c5721cf25cf55ffd9f3683125362cb1"
      - "Source bundle SHA-256 0f19462020e494dc9391fa6982d49dce7a73ca844042fc8966916eaed741779f"
  - version: "1.1"
    time: 2026-12-14T16:05:00-05:00
    pdf: /downloads/science/n-prime/DEAD-Model-Paper-v1.1.pdf
    changes:
      - "Independent rerun of all four models with a second seed: every headline result reproduced (hub held more instants in 11 of 12 settings instead of 12 of 12)."
      - "Companion results from the origin-of-life and Big Bang studies cited. 14 pages."
      - "PDF SHA-256 a23e33b462ff74e91a02c15fd2fbe2c68bba448b57d2de58c4aa3bcf85fdb8e3"
      - "Source bundle SHA-256 800aa6d80adb748bc36a54746b7be4047024be7ce45fb0fefa896fce03a328e5"
  - version: "1.0"
    time: 2026-12-14T15:40:00-05:00
    pdf: /downloads/science/n-prime/DEAD-Model-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0: The DEAD model: decentralised, evolving, adaptive, self-determining dynamics. 13 pages."
      - "PDF SHA-256 87801cc09c10e00b2755c629877b3cc85aafee6a8a297aed5605e09c4c1f343d"
      - "Source bundle SHA-256 463d30265cd7f3302399313f78b338f9895ec04593dc2ac5287eb8c8074ed001"
---
**Study DM of N Prime.** Nihal Vellaramkallingal Sulaiman, 14 December 2026, 3:40 PM ET. It builds on the [one-nat emergence rule and hierarchy theorem](/n-prime/emergence-theory/), the [relaxation price](/n-prime/time-theory/) and [Friedmann flow as a replicator](/n-prime/entropy-optimisation/).

Labels: **Proven** (identity or theorem, also checked numerically), **Exact** (computed by enumeration or linear algebra, no sampling), **Measured** (simulation with error bars from repeats), **Speculative** (interpretation about the real universe).

## The question

Physical laws are local. Each part of the world changes according to what reaches it through its own past light cone, and nothing reads the whole. Living, social and technical systems use both central control and local rules. The DEAD model asks three questions about a system with no controller:

1. Can it adapt as fast and as robustly as a centrally controlled one with the **same measurement information**?
2. How much of its **past** can be recovered from its present?
3. When do its **emergent macro variables**, rather than its parts, govern what happens next?

**Definition.** A system is DEAD when it is:

- **D**ecentralised: every update reads only a bounded neighbourhood, and no variable reads all others.
- **E**volving: its composition changes through the same local rules.
- **A**daptive: its parts carry internal states that track their surroundings.
- self-**D**etermining: some macro variable is informationally closed, meaning the micro state adds nothing to predicting that macro's future.

## Controls, variables, boundaries

| Model | Controls (set from outside) | Variables (measured) | Boundary |
|---|---|---|---|
| A agents | sites N, global share ρ, world time constant τ, budget b nats/site/tick, hop time | tracking error, recovery, fault damage, time count, retrodiction, collective information | ring; world driven by noise (open) |
| B local rules | rule, ring size, edge flux | share of past kept, smallest window that recovers a cell, coarse entropy | closed ring or edge open to a random bath |
| C patches | curvature spread, void/cluster mass ratio | volume fractions, averaged deceleration, collapsed fraction, information kept | each patch closed; no outside |
| D macros | coupling β, size | collective information, Rosas Ψ, effective information, closure gain | heat bath at fixed β |

## What earlier work says (short review)

The paper's Section 2 reviews each field, saying what the model takes from it and what it tests:

- **Self-organisation:** Prigogine; Haken's order parameters; Kauffman.
- **Cybernetics and the cost of control:** Ashby's requisite variety; the good-regulator theorem; Hayek on dispersed knowledge; Witsenhausen's counterexample; Ostrom's polycentric governance.
- **Distributed estimation:** consensus and diffusion Kalman filters.
- **Network robustness:** Albert, Jeong and Barabási.
- **Adaptation and its entropy cost:** Friston's free-energy principle; England's dissipative adaptation; Still et al. on the thermodynamics of prediction.
- **Order from local rules:** self-organised criticality; swarm intelligence (boids, Vicsek, ant colonies).
- **Cellular automata:** von Neumann, Wolfram, Fredkin–Toffoli, Margolus, 't Hooft, the Wolfram model.
- **Cosmology without a controller:** Smolin's cosmological natural selection; causal sets and their sequential growth; separate universes; Buchert averaging; Räsänen.
- **Emergence measures:** Hoel, Rosas, Bertschinger.
- **Records and the direction of time:** the past hypothesis.

## Model A: a hub against local rules, same measurement information (Measured)

Each of N sites on a ring tracks a value with a global part and a local part. Every site is measured with the same noise, carrying b nats per tick, so all three architectures spend exactly N·b nats per tick:

- **The hub** runs the exact optimal filter on everything. Its messages take one tick per hop through a binary tree.
- **Local rules** filter their own measurement and average their neighbours' estimates.
- **Polycentric** keeps the local reflex and adds the hub's delayed view.

![Tracking error of hub, local rules and polycentric mix](/n-prime/dead-model/dm1_agents.png)

- **Speed beats completeness.** With one tree hop per world tick, local rules had lower error in **all 72 settings**, by factors of 1.06 to 57. A hub with instant messages would win, so the hub loses through latency (log₂N hops), not through lack of information.
- **When the hub wins.** It wins only when the world is mostly global and changes about 1,000 times slower than a hop. At τ = 1280 its error was 0.021 against 0.026.
- **Polycentric is the safe choice.** It came within 0.01 of the better architecture in 68 of 72 settings.
- **Adaptation.** After a local shock, local rules recover in about 2 ticks, against 4–8 for the hub.
- **Robustness has more than one face.** Hub outages cost little, because a delayed hub already acts mostly on prediction. Stuck sensors that report a false value hurt local rules about **twice as much**, because averaging spreads a liar's bias. *Failed prediction.*
- **Time and the past.** The hub's slower readout held more distinguishable instants after a shock in 12 of 12 settings: fast adaptation forgets. Local agents keep slightly more of the past: R² ≥ 0.5 out to 10 ticks, against 8 for the hub.
- **The one-nat test sees order, not its maker.** Hub, local rules and the world itself all pass one nat of collective information between N = 4 and N = 8.

![Retrodiction from present states](/n-prime/dead-model/dm2_retrodiction.png)

## Model B: a universe of local rules (Exact)

All 256 elementary cellular automata on a closed ring of 16 cells, every one of the 65,536 states enumerated:

- **Rules that keep the whole past.** Eight rules keep all of it forever (15, 51, 85, 105, 150, 170, 204, 240).
- **Chaos keeps the past.** Rules 30 and 45 keep 95% and 99% after 12 steps. The universal rule 110 keeps 73%, and traffic rule 184 keeps 56%.
- **Rules that forget.** Rules 60 and 102 lose exactly one bit per step. Rule 90 forgets everything by step 8.
- **The light cone of the past.** In the reversible versions of rules 150 and 90, recovering one cell's initial value needs a window of radius **exactly t − 1** at every t up to 24. In these two linear rules the past of a point is held only by its whole light cone.
- **Open against closed.** On a closed ring a reversible rule keeps every bit, but its coarse entropy rises and then partly falls back. Swap even one edge cell per tick with a random bath and an inside observer is near chance within one light-crossing time (the information moves to the bath), almost whatever the size of the flux. The arrow then never reverses.

![All 256 rules, and open vs closed](/n-prime/dead-model/dm3_local_rules.png)

## Model C: a universe of patches with their own laws (Proven + Measured)

On large scales each region evolves as its own Friedmann universe, and no region reads another. Call the volume fractions v_i and the local expansion rates θ_i = 3H_i. Then:

- dv_i/dt = v_i (θ_i − ⟨θ⟩): the **replicator equation**, with fitness equal to the local expansion rate.
- d⟨θ⟩/dt = ⟨dθ/dt⟩ + Var(θ): the **Price equation** of evolutionary biology. In general relativity this is Buchert and Ehlers' 1997 commutation rule, and its variance term drives Buchert's backreaction. The mathematics is known. The reading is new as far as the literature searches found: **expansion without a controller is natural selection among places.** Faster-expanding regions take over the volume, and nothing selects them.

Ensembles of 600 exact dust patches gave these results:

- In the four ensembles tested, Gaussian scatter in curvature never made the average accelerate. Whether such backreaction matters in our universe is disputed (Green and Wald 2011 argue that small-scale structure cannot mimic dark energy).
- A void beside a collapsing region did accelerate, as Räsänen showed, which validates the code.
- Collapse erases information about the initial conditions, but less than the collapsed fraction: 33% lost when 45% collapsed. The fact of collapse is itself a record. *Failed prediction (predicted equal).*

![Collapse and averaged deceleration](/n-prime/dead-model/dm4_patches.png)

## Model D: when emergent macros govern the future (Measured + Exact)

- **The macro nearly closes as the transition is approached.** (Measured with a linear-prediction proxy for closure.) In the 2D Ising model, knowing every spin improves the one-step prediction of the magnetisation by 0.15–0.19 (R²) deep in the disordered phase. Just below the critical coupling the gain is only 0.003–0.015: there the macro's own past sets its future.
- **Curie–Weiss is a reference, not a DEAD system** (every spin reads the total).
- **One nat comes first.** The one-nat onset sits just below the same transition (Curie–Weiss: β = 0.85 at N = 128).
- **Two published synergy measures miss it.** Rosas' Ψ is **negative at every coupling**; its authors present Ψ > 0 as sufficient, not necessary, so this limits it as an onset detector rather than contradicting it. Hoel's macro effective information beats the micro only at N = 4.

In these models, the measurable sense in which emergent properties govern the future is **informational closure**.

![Closure, one-nat onset and Psi](/n-prime/dead-model/dm5_macros.png)

## Open or closed: what decides, and what changes

Three tests can decide whether the universe is open or closed, and they need not agree:

- **Geometry (Ω_k)** does not decide. Planck with BAO gives 0.0007 ± 0.0019, and DESI DR2 with the CMB gives about 0.0023 ± 0.0011: flat within about 2σ.
- **Thermodynamics.** If dark energy stays a cosmological constant, every observer has a horizon, so every observable region is open. *Speculative as a statement about our universe.*
- **Information** decides retrodiction. A region is closed only if nothing crosses its edge.

| | Closed | Open |
|---|---|---|
| Arrow | transient, partly recurs | permanent |
| Past | recoverable in principle, each point from its full light cone | lost from the edge inward at light speed |
| Time count | at most the number of states | grows only while records are kept |

## Scorecard (registered before any run)

**Passed (7):**

- **A1:** local rules beat the hub at N = 256.
- **A3:** faster recovery from local shocks.
- **A8:** one-nat crossing in the same bracket for hub and local rules.
- **B1:** bijective rules keep everything.
- **B2:** chaotic rules keep their past.
- **C1:** replicator and Price identities.
- **C2:** no acceleration from Gaussian scatter.

**Failed (8):**

- **A2:** the hub did not win at small N; it wins only in very slow worlds.
- **A4:** hub outages cost less than losing agents.
- **A5:** stuck sensors hurt local rules more.
- **A6:** the retrodiction advantage was 1.25×, not 2×.
- **A7:** recovery time did not rank the time count across settings.
- **B3:** off by one; the exact light cone is t − 1.
- **B4:** loss of the past is set by light speed, not by flux.
- **C3:** collapse loses less information than predicted.

## Double-check

All four models were rerun from scratch with a second random seed. Every headline result reproduced:

- local rules beat the hub in 72 of 72 settings;
- the hub won only in the slowest, mostly global world;
- polycentric stayed within 0.01 of the better architecture in 69 of 72;
- stuck sensors hurt local rules more in 12 of 12;
- the retrodiction horizons were again 8 against 10;
- the 2D Ising macro closed near the transition.

The only change: the hub held more instants after a shock in 11 of 12 settings instead of 12 of 12. Models B and the Curie–Weiss part of D are exact and do not depend on the seed.

**Related.** A companion study of [self-sustaining chemistry](/n-prime/life-onset/) found the same pattern for random loss. A decentralised autocatalytic set survives losing a random molecule 98.8% of the time, against 90.5% when all its catalysis sits on one hub. The [origin-of-the-universe study](/n-prime/big-bang/) covers the background expansion; the patches here add only the averaging.

## Limits

- The hub pays one tick per hop; the crossover figure gives the answer for other hop times.
- Robust (median) neighbour mixing was not tested.
- Communication is not charged in Model A's budget.
- Curie–Weiss is all-to-all, so it is a reference, not a DEAD system.
- The patches have no shear, pressure or Λ.
- The Ising closure test is linear and excludes the ordered phase.
- Nothing here is evidence about the real universe beyond the cited curvature data.
