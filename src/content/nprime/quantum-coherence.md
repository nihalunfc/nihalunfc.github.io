---
title: "Why coherence buys time: the quantum ceiling of the time count"
summary: "A quantum clock turns its excess entropy into distinguishable moments far better than any classical system of the same size. The reason: coherence rotates without being spent, while classical probability has to jump, and jumps spread out. Coherence doubles the logarithm of the count. With a proof that the standard phase reading is locally optimal at every size, the best clock state, and 3,675 real IBM qubits."
status: Live
order: 0.6065
theme: time
date: 2026-12-14T16:05:00-05:00
updated: 2026-12-14T16:21:00-05:00
links:
  - { label: "Paper draft v1.1 (PDF)", href: "/downloads/science/n-prime/Quantum-Coherence-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Quantum-Coherence-Paper-v1.1-source.tar.gz" }
  - { label: "Results and faults (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/QUANTUM_COHERENCE.md" }
  - { label: "Code: nprime/qcoherence.py (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/qcoherence.py" }
  - { label: "Every number (JSON)", href: "/n-prime/quantum-coherence/results.json" }
  - { label: "Thirteen tests of the theory", href: "/n-prime/time-tests/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
versions:
  - version: "1.1"
    time: 2026-12-14T16:21:00-05:00
    pdf: /downloads/science/n-prime/Quantum-Coherence-Paper-v1.1.pdf
    changes:
      - "Full rerun from scratch reproduces every number. Independent code paths agree: Gram polynomials for the spectrum, ODE integration for the split theorem, explicit precession for the qubits, two ladder methods, and continuum quadrature for c* (0.6059)."
      - "Real qubits: the best window is the shortest one, where the share equals coherence over excess entropy."
      - "PDF SHA-256 8b1aa587446cb431be70265599412ee00374e1d78e7a73f1ca898eeeacea1a59"
      - "Source bundle SHA-256 125fa7f9098c2f3ba11a4c411b784b11115e8832b48cd62e302e263bd72d0150"
  - version: "1.0"
    time: 2026-12-14T16:05:00-05:00
    pdf: /downloads/science/n-prime/Quantum-Coherence-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): split theorem, classical and quantum ceilings, harmonic spectrum, local optimality of the phase reading, best clock state, spin chains, 3,675 IBM qubits."
      - "PDF SHA-256 9b11c6adf1f9b8b525329dd9d6f9df875a46cb408ca42dd1b2fadd8f24edd6ef"
      - "Source bundle SHA-256 e83c14ab9954f0274a0f099dc53b9a6e481a36a44d6dba20d468b75dd22717c6"
parts:
  - { name: "Why coherence helps: the split theorem (proven)", done: true }
  - { name: "Classical ceiling: half the logarithm (searched to 512 states)", done: true }
  - { name: "Phase reading optimal near the ideal clock, every size (proven)", done: true }
  - { name: "Phase reading optimal everywhere (open)", done: false }
  - { name: "Closed form for the best-state loss c* (not found)", done: false }
  - { name: "Spin chains and 3,675 real qubits", done: true }
---
**Study QC.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** [Test 2 of the thirteen tests](/n-prime/time-tests/) found that a small quantum system tells up to seven times more moments apart, per unit of excess entropy, than any classical system of the same size. Why? And how far can it go?

## The answer

**Excess entropy comes in two currencies.** For a clock whose noise respects its own ticking, the information it holds about time splits exactly into two parts. One part is **coherence**, the phase relations between energy levels. The other is the **populations**, the ordinary probabilities of each level, which behave like a classical system.

- **Coherence rotates.** A coherent state turns through states that can be told apart without losing purity. Nothing has to be spent, so it can convert up to **one nat of time for each nat** of excess entropy. A weakly damped qubit reaches 0.65 when it oscillates 10 times per damping time, 0.94 at 100 and 0.99 at 1,000. The best classical two-, three- and four-state systems reach 0.069, 0.089 and 0.112.
- **Populations jump.** Classical probability moves between states only by random jumps, and every jump adds timing noise. The best classical system with d states holds about **½ ln d** nats of time: 2.40 nats at 512 states. A d-level quantum clock holds **ln d − 0.606**: 5.63 nats at 512 levels. **Coherence doubles the logarithm.** A classical clock is a counter, whose count grows as a square root. A coherent clock is a record, whose count grows linearly.

This is the time-count form of the result of Woods, Silva, Pütz, Stupar and Renner (2022): a classical clock of size d is at most d accurate, while a quantum clock can come close to d².

![Classical against quantum clocks, shares per nat, the best clock state, and 3,675 real qubits](/n-prime/quantum-coherence/qc_panels.png)

## What was proven, found, and not found

| Result | Status |
|---|---|
| **Split theorem:** time information ≤ coherence + population information, and excess entropy = coherence + population excess | **Proven** (noise that respects the clock's ticking); no violation in 900 random systems |
| Quantum ceiling per nat = 1, reached as the oscillation quality grows | **Proven limit**, checked numerically |
| Classical ceiling ½ ln d + constant | **Conjecture**; exact for equal-rate ladders (½ ln(d/2π)), searched to 512 states |
| **Harmonic spectrum:** the energy-ladder Laplacian with weights 1/\|k−j\| has eigenvalues exactly 2 × (1 + ½ + … + 1/n), for every size | **Proven** |
| The standard phase reading is the best measurement **near** the ideal clock, at every size | **Proven** (from the harmonic spectrum) |
| The phase reading is the best measurement **everywhere** | **Open.** No counterexample up to 256 levels |
| Best clock state loses c* = 0.605819 nats; it is the time-limited pulse with the least spectral entropy | **Numerical** to 16,384 levels |
| A closed formula for c* | **Not found**; nine candidate constants ruled out |
| Spin chains (3–5 spins): removing coherence removes most of the count | **Observed** |
| 3,675 IBM qubits on 68 processors, from public calibration data: every one above the classical ceiling per nat, median 4.9× | **Low-risk check** (calibrated model, not raw time series) |

## What failed or stays open

- **No closed form for c*.** It looks like the entropic cousin of Slepian's prolate functions, which have no elementary formula either.
- **Global optimality of the phase reading is not proven.** It is the edge case of the Hardy–Littlewood majorant problem, which holds for even powers and fails in general for all others.
- **One flag turned out to be an artefact.** A free search over all measurements beat the phase reading by 0.0002 nats for the best 5-level state on a coarse 48-point time grid. On 96 and 192 points the excess vanishes: the search was exploiting the coarse grid.
- **The hardware test uses calibrated T1 and T2 in a model.** No raw quantum-hardware time series could be reached from the cloud. The best window is always the shortest one, where the qubit is still pure, so the verdict depends on the data only through the thermal population and the fact that coherence lasts hundreds of oscillations.

**Double-checked.** A full rerun from scratch reproduced every number. Independent code paths agree: Gram polynomials for the spectrum, direct integration of the dynamics, explicit precession for the qubits, two methods for the classical ladders, and direct quadrature of the pulse spectrum for c* (0.6059).

## Words used on this page

- **Time count N_T:** how many separate moments a system's state can tell apart.
- **Excess entropy:** how far the starting state is from where the system settles. It is the budget the system can still turn into moments.
- **Coherence:** the phase relations between a quantum system's energy levels. These are what make it oscillate.
- **Share:** nats of time bought per nat of excess entropy.
- **Phase reading:** the standard way to read the time off a quantum clock. It estimates the phase of its oscillation.

## Credits

Clock accuracy d against d²: Woods, Silva, Pütz, Stupar and Renner, PRX Quantum 3, 010319 (2022). Least variable timing (Erlang): Aldous and Shepp (1987). Coherence measure: Baumgratz, Cramer and Plenio (2014). Counting time points by e^I: Monti and ten Wolde (2016); Monti, Lubensky and ten Wolde (2018). Calibration data: IBM Quantum device property snapshots shipped in the open-source qiskit-ibm-runtime package.
