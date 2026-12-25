---
title: "Below the uncertainty border: entropy, quantum memory and the light cone"
summary: "Part of the flagship paper. Can entropy define the uncertainty limit more sharply, can entropy and time take an observer below it, and can entanglement carry anything faster than light? Entropy gives a sharper border than Heisenberg's, and a lone observer cannot get under it. An observer holding a quantum memory can: their uncertainty drops by exactly the entanglement they hold, and the number of instants they can count rises by exactly the same amount. Entangled clocks count time like records (N+1 instants from N qubits) where unentangled ones count like a counter (square root of N). Nothing of this travels faster than light: shared time stays inside the light cone."
status: Live
order: 0.62
theme: time
date: 2026-12-08T00:45:00-05:00
updated: 2026-12-08T00:45:00-05:00
links:
  - { label: "Flagship: how much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Code: nprime uncertainty (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/quantum_uncertainty.py" }
  - { label: "Paper section source (LaTeX)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/paper/quantity-of-time/uncertainty.tex" }
  - { label: "All numbers (JSON)", href: "/n-prime/quantum-uncertainty/results.json" }
  - { label: "Time, entropy and observation (study T1)", href: "/n-prime/time-entropy/" }
  - { label: "Record time", href: "/n-prime/record-time/" }
parts:
  - { name: "Entropic uncertainty relations, with and without quantum memory", done: true }
  - { name: "Theorem: time bought by a quantum memory", done: true }
  - { name: "Theorem: instants from N qubits (square root of N vs N+1)", done: true }
  - { name: "Theorem: shared time stays in the light cone", done: true }
  - { name: "Entanglement and the second law (equilibration hides time)", done: true }
  - { name: "Section in the flagship paper (next PDF version)", done: true }
  - { name: "Experiment: a two-qubit clock with and without its memory", done: false, state: limit, note: "Needs a two-qubit device; the protocol, the noisy simulation and the number of runs it needs are on the page" }
---
**Section of the flagship paper.** Nihal Vellaramkallingal Sulaiman. 8 December 2026, 12:45 AM ET. It extends [How much time is there?](/n-prime/quantity-of-time/), where the quantity of time is the number of instants a system can tell apart, `$N_T = e^{I}$`, into the quantum world.

**The questions.** The uncertainty principle is our limit on observation. Under it, can entropy be defined more precisely? Can entropy and time be used to get past it? If particles can be entangled, does that defy entropy? And since light is the fastest messenger, is there any way around it?

**The answers in one line each.**
- Entropy gives a *sharper* border than Heisenberg's, and for an observer on their own nothing lies below it.
- An observer who holds a quantum memory entangled with the system *can* go below it: their uncertainty drops by exactly the entanglement they hold, and the number of moments they can tell apart rises by exactly the same amount.
- Entanglement does not defy entropy; it is where local entropy comes from, and where "lost" time goes.
- Nothing gets past the light cone: not signals, not shared time. Entanglement changes how *much* a signal can carry (twice as much), never how *fast*.

![Six panels: entropic uncertainty with memory, time bought by a memory, instants from N qubits, counting over a window, the light cone, and a qubit losing its time to entanglement](/n-prime/quantum-uncertainty/qu_fig6.png)

## 1. Entropy is the sharper border

Heisenberg's rule, `$\sigma_x \sigma_p \ge \hbar/2$`, uses spreads. The entropic rule of Białynicki-Birula and Mycielski uses entropies: `$h(x) + h(p) \ge \ln(\pi e \hbar)$`. Because a spread of `$\sigma$` allows at most `$\tfrac12 \ln(2\pi e \sigma^2)$` of entropy, the entropic rule implies Heisenberg's, and not the other way round. For a single photon (`$|1\rangle$`) the entropic floor is already 0.54 nats above the minimum; for `$|12\rangle$` it is 2.01 nats above. *Established; checked numerically.*

## 2. Below the border, relative to a memory

Berta, Christandl, Colbeck, Renes and Renner (2010) showed that an observer holding a quantum memory `$B$` has

```math
H(X|B) + H(Z|B) \ \ge\ \ln\tfrac{1}{c} + S(A|B),
```

and `$S(A|B)$` can be negative. For a maximally entangled pair the floor is zero: the holder of the partner predicts *either* measurement perfectly. This has been seen in photon experiments (2011). Heisenberg is not broken, because the statistics of the particle alone still obey it. What changes is whose uncertainty is measured. **Entropy measured relative to a quantum memory is the precise meaning of "below the border", and the depth of the dip is the entanglement held.** *Established.*

## 3. New: how much time a quantum memory buys

A clock `$A$` runs; a memory `$B$` is correlated with it but does not run. How many moments can the holder of both tell apart?

**Theorem (time bought by a quantum memory).** Over a long run,

```math
\ln N_T^{A|B} = H(E|B) - S(A|B), \qquad H(E) - S(A) \ \le\ \ln N_T^{A|B} \ \le\ H(E),
```

where `$H(E|B)$` is what the observer still does not know about the clock's energy. If the observer's link to the clock is classical (a separable state), `$\ln N_T \le H(E|B)$`. *Proven; checked on 300 random states to 9×10⁻¹⁶.*

What it says:
- **An entropic energy–time rule for counting.** With classical knowledge only, you cannot count more moments than your remaining uncertainty about the clock's energy allows. Knowing the energy better means counting less time.
- **Entanglement beats it by exactly `$-S(A|B)$`.** With a maximally entangled memory you can know the energy *exactly* and still tell `$d$` moments apart. The clock on its own is then completely still and tells none.
- **Decoherence costs one nat of time per nat of entanglement.** If a clock leaks entanglement into an environment nobody reads, it loses exactly that many nats of countable time, and whoever holds the environment has them.

The identity itself is known in quantum-coherence theory (Chitambar et al. 2016), and entropic energy–time relations with memory were found by Coles, Katariya, Lloyd, Marvian and Wilde (2019). Reading it as a count of time, the two-sided bound, the separable bound and the one-nat-per-nat cost are new as far as I have found.

## 4. New: instants from N qubits

**Theorem.** A clock of `$N$` qubits tells at most `$N+1$` moments apart over one cycle (reached by an equal superposition of its energy levels). If the qubits are not entangled, it tells at most `$\sqrt{\pi e N/2}$`. A GHZ state, the favourite of precision metrology, tells exactly 2, whatever `$N$`. *Proven.*

At `$N = 512$`: unentangled 46.76 (bound 46.77), equal superposition 513, the Berry–Wiseman phase state 378, a spin-squeezed state 195. The two famous limits of quantum measurement are two laws of the flagship paper in disguise: unentangled clocks count like a counter (square root, law L1), entangled clocks count like a record keeper (linear, law L2). **Entanglement is the quantum way of keeping records.**

## 5. Entanglement does not defy entropy

An entangled pair can have total entropy zero while each half has entropy `$\ln d$`. This is allowed, and it is how a closed quantum world produces local entropy: a small part of a large entangled whole looks thermal (Popescu, Short and Winter 2006). In a 10-qubit chaotic chain, one qubit's entanglement rises to 0.68 nats (the maximum is 0.69); its own time count peaks at 0.25 nats and then fades to 0.006, while the whole chain's count climbs to 5.22 nats. Locally, time stops at equilibrium; globally, nothing is lost. Section 3 says where it went: into the entanglement. *Established physics; numerical.*

## 6. No workaround to the light cone

Entanglement cannot send a message: nothing done to one half changes the other half's statistics (no-signalling; 200 random tests, largest change 4×10⁻¹⁶).

**Theorem (shared time stays in the cone).** If a clock reading is written into one region, the number of readings a distant region can tell apart obeys `$\ln N_T^{\rm shared} \le \varepsilon \ln(d_B - 1) + h(\varepsilon)$`, where `$\varepsilon$` is the Lieb–Robinson bound, which falls exponentially outside the light cone. At the start it is exactly 1 moment, however much entanglement is shared. *Proven (a corollary of Lieb–Robinson and Fannes–Audenaert).* In a 10-site spin chain the shared count spreads at 1.01 sites per unit time and never exceeds the bound.

What entanglement *can* do: with a shared entangled pair, one sent qubit carries two bits (superdense coding), so a signal can label four clock readings instead of two. Teleportation still needs an ordinary signal. **The light cone fixes when; entanglement only changes how much.**

## 7. A remark on one nat (speculative)

The smallest possible phase-space (Wehrl) entropy of any quantum state is exactly 1 nat (Lieb 1978). One nat is also the threshold at which an emergent phase becomes distinguishable in the flagship paper. I note the coincidence of scale; I have no mechanism.

## Experiment: a two-qubit clock with and without its memory (protocol)

No lab has run this yet. This is the protocol and what it should show, simulated with realistic noise.

**Set-up.** Two qubits (trapped ions, superconducting transmons or photon polarisations). Qubit A is the clock, with Hamiltonian `$\tfrac{\omega}{2}\sigma_z$`. Qubit B is the memory and does not evolve. Prepare `$(|00\rangle + |11\rangle)/\sqrt2$` with visibility `$v$`.

**Measure.** (1) Two-qubit state tomography of AB at the start (9 Pauli settings). (2) From it, the count with memory `$\ln N_T^{A|B} = S(\Delta\rho_{AB}) - S(\rho_{AB})$`, where `$\Delta$` removes A's energy coherences (what a long run averages away). (3) The classical bound `$H(E|B)$`, the observer's leftover uncertainty about A's energy given B. (4) The clock alone, `$\ln N_T^{A}$`.

**Prediction.** At `$v = 1$`: the clock alone tells 1 moment (0 nats), the observer knows the energy exactly (`$H(E|B) = 0$`), and yet the pair tells 2 moments apart (ln 2 = 0.693 nats). The count beats every classical observer exactly when `$S(A|B) < 0$`, which for this state needs **`$v > 0.748$`**. Pure dephasing of the clock by a factor `$1-p$` lowers the count smoothly to 0 at `$p = 1$`.

**Runs needed.** Simulated tomography (200 repeats each) resolves the excess `$\ln N_T^{A|B} - H(E|B) > 0$` at 3σ with 100 shots per setting for `$v \ge 0.85$` and 300 shots per setting at `$v = 0.8$`. Current two-qubit fidelities (above 0.99) are far beyond that, so the test is cheap for any group with two coupled qubits. Linear-inversion tomography biases the excess low by up to a quarter; maximum-likelihood tomography removes most of that.

![Expected results of the proposed experiments: (a) a two-qubit clock with and without its memory against Bell-state visibility, (b) clock–system entanglement in a photon history state with weak records, (c) the free-energy price of an instant for a colloid in a trap](/n-prime/lab-protocols/lp_protocols.png)

Panel (a) is this experiment. Code: [nprime/lab_protocols.py](https://github.com/nihalunfc/nprime/blob/main/nprime/lab_protocols.py); all numbers: [results.json](/n-prime/lab-protocols/results.json).

## Code and numbers

`nprime uncertainty` (about 10 seconds) and `nprime uncertainty-paper` in the [nprime repository](https://github.com/nihalunfc/nprime). All numbers: [results.json](/n-prime/quantum-uncertainty/results.json). The section enters the flagship paper in its next PDF version (draft; not submitted).
