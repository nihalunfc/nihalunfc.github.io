---
title: "Physics in the currency of instants: the laws restated with the time count"
summary: "Thermodynamics, Newton's laws, special and general relativity, gravity, light and electromagnetism, and the weak and strong forces, each restated with the quantity of time N_T. For every law the result is split into an exact restatement, a new corollary or bound, and a predicted deviation. No law gets a measurable deviation; several get new bounds. Also: can entropy replace t as the variable of physics (no, but it simplifies the laws of precision), what plays the role of time when physics is reversible, and how optimisation, equilibrium, time, entropy and borders fit together."
status: Live
order: 0.607
theme: time
date: 2026-12-14T15:25:00-05:00
updated: 2026-12-14T15:25:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Physics-In-Instants-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Physics-In-Instants-Paper-v1.0-source.tar.gz" }
  - { label: "Summary and status table (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PHYSICS_LAWS.md" }
  - { label: "Code: nprime/physics_laws.py (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/physics_laws.py" }
  - { label: "Every number (JSON)", href: "/n-prime/physics-laws/results.json" }
  - { label: "The theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Relativity of entropy", href: "/n-prime/relativity-of-entropy/" }
  - { label: "Does motion make time?", href: "/n-prime/origin-of-time/" }
  - { label: "The universe as entropy optimisation", href: "/n-prime/entropy-optimisation/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
versions:
  - version: "1.0"
    time: 2026-12-14T15:25:00-05:00
    pdf: /downloads/science/n-prime/Physics-In-Instants-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): every major law in time-count form, entropic time, the reversible case, the optimisation synthesis."
      - "PDF SHA-256 57580b5f96b87cba14e2a861c4112ac24e790703261cf7f43b9aa61abd186683"
      - "Source bundle SHA-256 6a45dca44b04ea02f69a040a2e0c8cdb38294ad42bf65fe8d618f8d7fb226b2a"
parts:
  - { name: "Thermodynamics: zeroth, first, second and third laws", done: true }
  - { name: "Newton's three laws and Newtonian gravity", done: true }
  - { name: "Special and general relativity, horizons", done: true }
  - { name: "Light, optics and electromagnetism; weak and strong forces", done: true }
  - { name: "Can entropy replace t?", done: true }
  - { name: "The reversible case", done: true }
  - { name: "Optimisation, equilibrium, time, entropy and borders", done: true }
  - { name: "Where it can be used", done: true }
---
**Study PL.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

The quantity of time of a history is the number of its instants that the system's own state can tell apart, N_T = e^{I(t; X_t)}. This study restates the main laws of physics with that count and its prices, and asks for each law three questions: what is an exact restatement, what is a new corollary or bound, and is there a predicted deviation from the standard law.

**The short answer: no law gets a measurable deviation.** The count is built on standard statistical mechanics and quantum theory, so it cannot contradict them. What it adds is a set of bounds on how much time a physical system can hold and what each instant costs. The only candidate deviations need a strong extra hypothesis (that horizon entropy *is* time count) and would act at the Planck scale.

## Can entropy replace t?

Entropy production rises on average wherever anything irreversible happens, so it can be used as a clock. Written in entropy instead of clock time, the laws of precision lose their rate constants. For 80 random counting clocks, the number of instants at a fixed clock time varies by a factor 13.1; at a fixed amount of entropy produced, by a factor 1.38. One number, the entropy produced per step, then orders them all.

![Entropy as a clock](/n-prime/physics-laws/pl_entropic_time.png)

But entropy fails as *the* variable of physics, for four reasons:

1. **Equilibrium**: no entropy is produced, so the entropic clock stops (and every equilibrium state holds exactly one instant).
2. **Reversible physics**: planets, light in vacuum and isolated quantum systems produce no entropy but hold many instants.
3. **One history**: the entropy of a single history runs backwards. At one nat per tick it goes back in 23% of ticks; at 10 nats in 1.2%; only at about 30 nats per tick is it a reliable clock (5 in 100,000). Molecular machines work at a few k_BT per step, so for them it is not a clock.
4. **The border**: entropy production depends on what is counted as the system. Clock time does not.

**Verdict.** Physics needs three variables, not one. Clock time t orders events and parametrises all dynamics. Entropy production gives the direction and the cost, and it is the natural variable for laws of precision. The count N_T gives the amount of time a system actually holds.

## When physics is reversible

- **Full readout: all duration, no direction.** A reversible system never merges two states, so its full state tells every instant apart until it recurs. A reversible ring of 2,000 sites holds 4,000 instants over its period. The count is the same played backwards, and no entropy is produced, so there is no arrow. Motion alone gives order and duration.
- **Isolated quantum systems: energy spread pays.** Relative entropy does not change under unitary evolution, so the relaxation price says nothing. In its place: **a closed system holds at most e^{H(p_E)} instants**, the exponential of the Shannon entropy of its energy populations (proved; 0 violations in 1,500 random cases). A sharper dynamical form, N_T ≤ 1 + 2ΔE·T/πħ with the energy spread ΔE, held in every random and adversarial case (largest share 0.89; conjecture). **The form with mean energy instead of spread fails**, by a factor 2.2 in random cases and 7.9 under search.
- **Coarse-graining restores the arrow, at the price of instants.** An observer who tracks only the share of black balls in the same ring sees entropy rise in every step until near its maximum, then fluctuate, then fall back exactly at recurrence. That observer holds 148 instants instead of 4,000. The border the observer draws creates the arrow and costs time.
- **Equilibrium** holds one instant.

## The laws, one by one

| Law | Exact restatement | New corollary or bound | Deviation |
|---|---|---|---|
| Zeroth | equilibrium holds one instant | in the long run, the heat counted across a contact holds no more than 1.142 instants exactly when both sides share a temperature | none |
| First | conserved quantities hold no time | erasing a clock of N_T instants costs k_BT ln N_T | none |
| Second | arrow floor: 1.758 nats for 90% (Roldán et al. 2015) | free energy buys instants: ln N_T ≤ ΔF/k_BT; also ≤ the entropy actually spent (0 of 400 violations, not proven) | none |
| Third | thermal populations hold at most e^{S(T)} → 1 as T → 0 | a cold clock must be driven out of its thermal populations to hold time | none |
| Newton I | uniform motion = ephemeris time | a coasting body launched with thermal speed uncertainty holds √(e/2π)·v₀/σ_v instants however long it flies; stored energy (π/e)·N_T²·k_BT | none |
| Newton II | — | under a constant force the count grows linearly: final energy πe·N_T²·k_BT; against friction at least 4π·N_T²·k_BT dissipated | none |
| Newton III | momentum is conserved, so holds no time | time lives in relative motion | none |
| Special relativity | counts are invariant | time dilation reduces a record clock's count by γ, a counter's by √γ, a coasting body's not at all | none |
| General relativity | Tolman equilibrium holds one instant at every height | if horizon entropy paid for instants, 116 Planck areas per first instant (speculative) | Planck scale only |
| Light, EM | light in vacuum is reversible; charge holds no time; magnetic forces buy no instants | a laser holds ν·√(T/Δν) instants (strontium clock laser 4.3 × 10¹⁵ in a second); a photon counter √(RT/2π) | none |
| Weak force | only force with microscopic T violation | seeing its arrow at 90% needs at least 2 × 10⁴ tagged kaon decays (CPLEAR collected about a million) | none |
| Strong force | no microscopic arrow | a collision fireball gets instants only from relaxing | none |

![Newtonian clocks and the reversible ring](/n-prime/physics-laws/pl_newton_kac.png)

Newtonian mechanics ranks three ways of making time, in units of N_T²·k_BT: **coasting 1.16, forcing 8.54, dragging 12.6.** The first two are stored energy that can be recovered. Only the third is spent. The same constant √(e/2π) appears in the pulsar study: any clock whose rate is known to a fractional precision σ_y holds √(e/2π)/σ_y instants.

## Optimisation, equilibrium, time, entropy and borders

Fix a border: the choice of what is the system and what is bath, memory or horizon. Then:

- **Equilibrium is the optimum**: the unique minimum of a distance D(p‖π) that every Markov dynamics decreases (the free energy, under detailed balance).
- **Entropy is the distance**: still to go, D(p‖π), or already spent, D(p₀‖π) − D(p_T‖π).
- **Time is the number of distinguishable steps on the way**: ln N_T ≤ D(p₀‖π) (machine-checked in Lean), and numerically ≤ the distance spent.
- **Optimisation is the motion**: relaxation is a gradient flow of this distance (Jordan–Kinderlehrer–Otto, Maas), and cosmic expansion reads as an ascent of entropy ([entropy optimisation](/n-prime/entropy-optimisation/)).
- **The border decides which entropy is meant.** Hiding variables never raises the count or the distance, and it turns reversible motion into an arrow. Including a quantum memory buys extra instants. A horizon is a border with no access: entropy without time.

**Where this fails.** Reversible and unitary dynamics approach no optimum, and their time is paid for by energy spread instead. Driven steady states have an optimum but no thermodynamic potential, and their steady dissipation buys no instants. The bound is loose: a full-state readout used a median 2.5% of it, so time is bounded by the distance, not equal to it. Glasses never reach their optimum on any practical time.

## Where it can be used

- **Clocks**: a cost per instant for each class: 4π·N_T²·k_BT dissipated for counters, (π/e)·N_T²·k_BT stored for coasting oscillators, 2Q above the ceiling for resonators.
- **Metrology**: temperature differences read from heat-exchange counts; laser quality as ν·√(T/Δν); the least data needed for a time-reversal test (kaons, B mesons, electric-dipole searches).
- **Biology**: ATP per distinguishable instant in circadian clocks and molecular motors; which entropy pays for neural time.
- **Computing**: the cost of resetting timers (k_BT ln N_T); budgets for low-power oscillators; energy-spread limits for quantum clocks.
- **Navigation**: holdover of satellite-navigation clocks and inertial dead reckoning (a drifting integrator is a counter).
- **Levitated particles**: a 1 µm glass bead in vacuum at room temperature, launched at 1 mm/s, holds about one instant from its flight; a 1 g ball at 1 m/s about 3 × 10⁸. The coasting law can be tested with optically levitated particles.

## Prior work and what is new

The prices rest on Esposito and Van den Broeck (2010), Roldán et al. (2015), the thermodynamic uncertainty relation (Barato and Seifert 2015) and Landauer. Thermal time is due to Connes and Rovelli (1994); thermodynamic length and time to Salamon, Berry and Diósi; Einstein's equation from horizon thermodynamics to Jacobson (1995); entropic gravity to Verlinde (2011); the quantum speed limits to Mandelstam–Tamm and Margolus–Levitin; and entropic energy–time relations to Coles et al. (2019). New here are the restatements in the table, the energy–entropy ceiling, the failure of the mean-energy form, the Newtonian clock laws and their energy ranking, dilation by clock class, the zeroth-law count, the laser and kaon numbers, and the map of where entropic time works and fails.

The universe's origin, expansion and dark energy are treated in the cosmology study.
