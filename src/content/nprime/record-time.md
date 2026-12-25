---
title: "Record time: time as the number of records"
summary: "A candidate new definition of time from the entropy-based time studies: the time that has passed is the number of instants the universe's records can tell apart. For records that form with probability p per tick this is 1 + N p, and in continuous time it accumulates at twice the decoherence rate. Applied to Loschmidt's paradox: a perfect reversal returns a system and lowers its entropy, but cannot remove a record or change the record time already written without erasing records."
status: In progress
order: 6.82
theme: time
date: 2026-12-07T15:50:00-05:00
updated: 2026-12-10T03:55:00-05:00
links:
  - { label: "Draft paper v0.2 (PDF)", href: "/downloads/science/n-prime/Record-Time-Paper-v0.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Record-Time-Paper-v0.2-source.tar.gz" }
  - { label: "Code: nprime rtime (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/record_time.py" }
  - { label: "All numbers (JSON)", href: "/n-prime/record-time/results.json" }
  - { label: "Emergence of entropy-based time (study T1b)", href: "/n-prime/entropic-time/" }
versions:
  - version: "0.2"
    time: 2026-12-07T18:34:00-05:00
    pdf: /downloads/science/n-prime/Record-Time-Paper-v0.2.pdf
    changes:
      - "Restated: operations on the system cannot change the records or the record time already written, while record-free ticks dilute record time (new result R5); minimum erasure heat is the records' von Neumann entropy (0.39–1.39 nats), with 1.4–6.6 nats for classical read-out; finite-size accuracy 0.7% / 1.5% on a finer grid; Szegő's theorem fixes the law to leading order. 7 pages. Part of the verification pass of 7 December 2026 (see /n-prime/verification-physics/)."
      - "PDF SHA-256 15039caa3dbc6c68ed83b7ea2e390d21655303ac5b80cbead63abb27ad714a9c"
      - "Source bundle SHA-256 5282deae485ea5561fa69b6c1a4fd1d1fe28f41ddcf1cc6b8e27cdec0edc34b4"
  - version: "0.1"
    time: 2026-12-07T15:50:00-05:00
    pdf: /downloads/science/n-prime/Record-Time-Paper-v0.1.pdf
    changes:
      - "Draft paper v0.1: Record time: elapsed time as the expected number of records, and what it says about Loschmidt's paradox (Nihal Vellaramkallingal Sulaiman), 6 pages."
      - "PDF SHA-256 1ea4455322121b70d7069ef71acce9bf2e81e360a116d927140d486bc6aaf51e"
      - "Source bundle SHA-256 1c7971c5239a5e1e1952aa3d8b98f9665f1b77a75f96ccf0d1c4212d5f96f99a"
parts:
  - { name: "Definition: time = distinguishable instants", done: true }
  - { name: "Record-probability law with proof (R1) and a collision model (R2)", done: true }
  - { name: "Mixed record strengths (R3) and continuous time (R4)", done: true }
  - { name: "Loschmidt's paradox: classical gas (L1) and quantum echo (L2)", done: true }
  - { name: "Draft paper v0.1", done: true }
  - { name: "General formula when the system's own motion also tells time", done: true }
  - { name: "Experimental test (photonic or superconducting qubit)", done: false, state: limit, note: "Needs a photonic or superconducting qubit lab; the protocol and the expected curves are on the page" }
---
**Study T1c of N Prime.** Nihal Vellaramkallingal Sulaiman, Principal Investigator. 7 December 2026, 3:50 PM ET. It builds on [Emergence of entropy-based time](/n-prime/entropic-time/), where the entropy of a universe's history grows in proportion to time, `$S = k_B\, n \ln x$`, and where records turned out to be what makes quantum ticks distinguishable.

**Not machine-checked.** As part of [machine-checked proofs](/n-prime/proofs/), the law e^E ≃ 1 + Np is an asymptotic statement proved through Szegő's theorem for Toeplitz matrices. Lean's library does not yet contain that theorem, so this result is not machine-checked. The finite identity S = k n ln x it builds on is checked (see [entropic time](/n-prime/entropic-time/)).

**The idea in one line.** Time is not what a coordinate measures; it is how many moments the universe's records can tell apart.

## 1. The definition

A closed quantum universe with a clock is described by a single, unchanging *history state* (the Page–Wootters picture):

```math
|\Psi\rangle = \frac{1}{\sqrt{N+1}} \sum_{k=0}^{N} |k\rangle_{\text{clock}} \otimes |\psi_k\rangle .
```

The entanglement `$E$` between the clock and the rest measures how many instants are distinguishable: `$e^{E}$` runs from 1 (no instant can be told from any other) to `$N+1$` (every tick is distinct).

> **Record time.** The time elapsed over a history is `$T = e^{E} - 1$`, the number of distinguishable instants after the first.

Two facts from study T1b fix its range: a system with `$d$` states and no records can tell apart at most `$d$` instants, however long it runs, and one perfect record per tick gives `$T = N$` exactly.

## 2. The record-probability law

![Left: distinguishable instants against the probability that a tick leaves a record, for 30, 100 and 400 ticks, on log–log axes: computed points lie on the dashed lines 1 + N p. Middle: a collision model in which a qubit meets 1 or 2 fresh environment qubits per tick: computed points lie on 1 + N p. Right: 40 universes with records of mixed strengths: the points lie just below the line 1 + Σp.](/n-prime/record-time/rt01_record_law.jpg)

**Setup.** Each tick writes a record into a fresh register that starts blank. Call `$p$` the **record probability**: the chance that the register is found written rather than blank, `$p = 1 - |\langle \text{blank} | \text{record} \rangle|^2$`.

**The result.** If the rest of the universe carries no other information about which tick it is, then

```math
e^{E} \;\simeq\; 1 + N p ,
```

**the number of distinguishable instants is one plus the expected number of ticks that left a record.** As the number of ticks grows the law holds to leading order. The overlaps between instants form a Toeplitz matrix, `$G_{kl} = (1-p)^{|k-l|/2}$`, whose spectrum is governed by the Poisson kernel; Szegő's theorem and the mean-value property of harmonic functions give `$E - \ln[(N+1)p] \to 0$`, which fixes `$e^E$` to leading order; the form `$1 + Np$` is exact at `$p = 0$` and `$p = 1$` and is the more accurate one at finite size. It is accurate to 0.7% for 30 ticks and 1.5% for 100 and 400 ticks (whenever `$Np \ge 10$`). *(Proven to leading order; finite-size accuracy measured.)*

**Fragments.** If each tick leaves `$M$` independent fragments of strength `$\varepsilon$`, then `$p = 1 - (1-\varepsilon)^M$`.

**A physical model.** A qubit meets fresh environment qubits through a standard decoherence coupling with strength `$\theta$`. Built qubit by qubit (up to 13 qubits), the universe obeys the law exactly with `$p = 1 - \cos^{2M}\theta$` (middle panel). *(Proven.)* If the qubit also moves on its own, its motion adds a few more instants, at most a factor of its number of states.

**When the system's own motion also tells time (10 December 2026).** Suppose the system also moves on its own, with frequencies ω<sub>j</sub> carrying weights w<sub>j</sub> (its spectral weights). The overlap between two instants is then the record overlap times the motion overlap, and the matrix of overlaps is again a Toeplitz matrix. Its symbol is the record kernel smeared over the motion's spectrum, `$f(\theta) = \sum_j w_j P_r(\theta - \omega_j)$` with `$r = \sqrt{1-p}$` and `$P_r$` the Poisson kernel. Szegő's theorem then gives the general law

```math
e^{E} \;\simeq\; \min\Big(N+1,\; (1 + N p)\, \exp\big(\langle P_r \ln P_r\rangle - \langle f \ln f\rangle\big)\Big),
```

where ⟨·⟩ is the average over the circle. The motion multiplies the record count by a factor set by how much the records' blur overlaps the motion's lines. When the frequencies are well separated the factor tends to e<sup>H(w)</sup>, the exponential of the spectral entropy, which is at most the number of system states d; this makes the earlier rule "at most a factor of its number of states" exact. On 40 random universes (100 to 400 ticks, 1 to 5 frequencies, record probabilities from 0.003 to 0.5) the law matches the exact count to 1.5% on average (largest error 4.5%). *(Leading order proven by Szegő's theorem; finite-size accuracy measured; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/RT_motion.json).)*

**Mixed strengths.** When record strengths vary from tick to tick, `$1 + \sum_k p_k$` still predicts the count to within 11% (mean 4%), always slightly high. *(Model.)*

## 3. Continuous time: time runs at twice the decoherence rate

If the overlap between the universe at two moments decays as `$e^{-\Gamma |t - t'|}$` (dephasing at rate `$\Gamma$`), the law becomes

```math
T \;\simeq\; 2\,\Gamma\, t ,
```

checked to within 3.2% for `$\Gamma t$` from 0.1 to 20. **Record time accumulates at the rate records form, not at the rate the system moves.** A coherent system can pass through many states per second (the Margolus–Levitin limit `$2\bar{E}/\pi\hbar$`), but without records only `$d$` of them can ever be told apart. *(Proven for this model.)*

## 4. Loschmidt's paradox

**The paradox (1876).** The laws of motion are reversible: reverse every velocity in a gas that has spread out and it will gather itself back. So why does time have a direction?

**What record time says.** Reversing velocities is an operation on the gas. No operation on the gas alone can change records that were already written, so it cannot change the record time of the history already written. Undoing records means erasing them, and erasing costs at least `$k_B T$` times their entropy, `$k_B T \ln 2$` per classical bit (Landauer). **The arrow of time is the direction in which records accumulate.** *(Proven.)*

Record time itself is an average over all the instants of a history, so ticks that leave no record dilute it: six perfectly recorded ticks give `$T = 6$`, and twenty further ticks with no record bring it down to 1.53 although nothing is erased. The quantity that only grows is the number of records.

![Left: a gas of 144 disks spreads (entropy rises from 2.87 to 3.51), its velocities are reversed exactly at time 20, and it returns to the start (entropy back to 2.87), while the number of records written climbs steadily from 0 to 14,575 through both halves. Middle: the same with records that nudge the recorded particles by 1 to 16 integer units (2×10⁻⁷ to 4×10⁻⁶ diameters): after the reversal the entropy stays near its maximum. Right: quantum echo: the fidelity with the starting universe follows (1 − p)⁶, falling from 1 to 0 as records strengthen; the chance that the particle is back where it began falls from 1 to 0.25.](/n-prime/record-time/rt02_loschmidt.jpg)

**L1. A reversible gas.** 144 soft disks move under exactly reversible integer arithmetic. Every 10 steps the pairs in contact are written to a log: these are the records. The gas spreads, its velocities are reversed exactly, and it returns to its starting arrangement with zero error. Its coarse-grained entropy falls back from 3.51 to 2.874, just as Loschmidt said it could. But the log never shrinks: 7,264 entries on the way out and 14,575 by the end (64,736 bits compressed). The system went back; record time did not.

**Records that touch the gas.** A physical record needs an interaction, so it nudges what it records. If each recorded collision moves the particles by a single integer unit (2.4 × 10⁻⁷ of a diameter), the reversal fails completely: the particles end about 5.3 diameters from where they started and the entropy stays high. Chaos amplifies the tiny back-action at the Lyapunov rate. *(Proven by simulation.)*

**L2. A quantum echo.** A quantum particle on 4 places writes a partial record at each of 6 ticks, then the exact inverse dynamics is applied to the particle alone. The overlap with the starting universe is exactly `$(1-p)^6$`: 0.735 for `$p = 0.05$`, 0.262 for 0.2, 0.016 for 0.5, and 0 for perfect records. Because the universe as a whole is in a pure state, the records' quantum entropy equals the particle's: 0.39, 0.95, 1.33 and 1.39 nats for these `$p$`, never more than ln 4. That is the minimum heat (in units of `$k_B T$`) needed to erase them coherently and truly run time backwards. Once the records have turned into classical marks, erasing their read-out values costs 1.4 to 6.6 nats. *(Proven.)*

**Why it matters.** Loschmidt is right that the reversed motion is allowed, and it does lower the system's entropy. It does not reverse time, because time in this definition is carried by records, and records are only ever written by the dynamics and removed by paying free energy.

## 5. Predictions and what is new

1. **P1.** In a Page–Wootters experiment (as in Moreva and colleagues, 2014) with a weak measurement of tunable strength at each tick, the clock–system entanglement follows `$E \simeq \ln[1 + N(1-(1-\varepsilon)^M)]$`.
2. **P2.** A system that dephases at rate `$\Gamma$` has `$1 + 2\Gamma t$` distinguishable instants after time `$t$`, whatever its oscillation frequency, once its own coherent contribution (at most a factor `$d$`) is used up.
3. **P3.** After an exact reversal of a system, the echo fidelity with the initial universe is at most the probability that every record still reads blank, which is `$\prod_k (1-p_k)$` when each record's strength does not depend on the system's state.
4. **P4.** Any process that lowers record time must erase records and dissipate at least `$k_B T \ln 2$` per bit.

**What is new, and what is not.** None of these contradicts established physics: P3 and P4 follow from quantum mechanics and Landauer's principle, and P1 and P2 follow from the Page–Wootters picture with a standard model of decoherence. What is new, as far as a literature search on 7 December 2026 found, is the **definition** of elapsed time as the number of distinguishable instants and the closed-form **record-probability law** `$e^{E} \simeq 1 + Np$` with its continuous form `$T \simeq 2\Gamma t$`. Together they turn "time needs records" and "decoherence makes moments distinct" into numbers. Closest related work: system–time entanglement (Boette, Rossignoli and colleagues, 2016), records in isolated quantum systems (Strasberg, Schindler, Wang and Winter, 2026), the quantum arrow-of-time argument of Maccone (2009) and its critique (Jennings and Rudolph, 2010), and the Loschmidt-echo literature (Peres 1984; Jalabert and Pastawski 2001).

**Real data.** No public data set tests P1 or P2 directly. A photonic or superconducting-qubit version of the history state with a tunable weak measurement at each tick would.

## Experimental protocol for P1

**Set-up.** A Page–Wootters history state of N = 4 ticks (a photon's polarisation as the clock and its path as the system, as in Moreva and colleagues 2014, or a transmon pair). At each of M ticks, a weak measurement of strength ε writes a partial record into an ancilla (a second photon degree of freedom, or a readout resonator at reduced power).

**Measure.** Tomography of clock and system after the M records, and from it the clock–system entanglement E.

**Prediction.** `$E \simeq \ln[1 + N(1-(1-\varepsilon)^M)]$`: zero with no records, rising with every record, and saturating at ln(1 + N) = 1.61 nats for N = 4. Panel (b) shows the curves for ε = 0.02 to 0.2. A run that sweeps ε at fixed M, or M at fixed ε, tests the law directly; the null (records do not create time) is E flat in M.

![Expected results of the proposed experiments](/n-prime/lab-protocols/lp_protocols.png)

Code: [nprime/lab_protocols.py](https://github.com/nihalunfc/nprime/blob/main/nprime/lab_protocols.py).

## 6. Status and next steps

- **Proven.** The definition's range, the record-probability law (to leading order for many ticks, within 1.5% at finite size), the collision model, the continuous-time law, the invariance of the records and of the record time already written under any operation on the system, and the echo law.
- **Model.** The mixed-strength law (within 11%).
- **Open.** Larger simulations and an experimental test. The general formula with the system's own motion is now in section 2.

**Paper.** *Record time: elapsed time as the expected number of records, and what it says about Loschmidt's paradox.* Nihal Vellaramkallingal Sulaiman, Independent Researcher. Draft v0.1, 6 pages. [PDF](/downloads/science/n-prime/Record-Time-Paper-v0.1.pdf) · [LaTeX source](/downloads/science/n-prime/Record-Time-Paper-v0.1-source.tar.gz).

## Sources

Loschmidt 1876; Mandelstam and Tamm 1945; Landauer 1961; Bennett 1982; Page and Wootters 1983 (Physical Review D 27, 2885); Peres 1984 (Physical Review A 30, 1610); Grenander and Szegő 1958; Gell-Mann and Hartle 1993; Lebowitz 1993; Margolus and Levitin 1998 (Physica D 120, 188); Jalabert and Pastawski 2001 (Physical Review Letters 86, 2490); Gorin, Prosen, Seligman and Žnidarič 2006; Maccone 2009 (Physical Review Letters 103, 080401); Zurek 2009; Jennings and Rudolph 2010 (Physical Review Letters 104, 148901); Moreva et al. 2014; Giovannetti, Lloyd and Maccone 2015; Boette, Rossignoli, Gigena and Cerezo 2016 (Physical Review A 93, 062127); Strasberg, Schindler, Wang and Winter 2026 (arXiv:2601.19703).
