---
title: "How much time is there? (flagship paper)"
summary: "The capstone of the time, entropy, emergence and primes studies. Entropy counts the states a system can tell apart; here time is counted the same way, as the number of instants a system can tell apart. Four laws follow: no memory means no time, counting gives time that grows as the square root of entropy, records give time that grows in proportion to entropy (the entropic-time law S = k n ln x is exactly this count), and the primes are a deterministic record clock with Euler's constant in its limit. Emergence is the first step of the same count: the arrow of time is a 3.3-nat event, a clock learns its direction about four times sooner, in entropy, than it learns the time, and the arithmetic of the primes shows within two gaps."
status: Live
order: 0.6
theme: time
date: 2026-12-07T18:55:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v1.8 (PDF)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.8.pdf" }
  - { label: "Short journal version v1.7 (PDF, 4 pages)", href: "/downloads/science/n-prime/Quantity-of-Time-Letter-v1.7.pdf" }
  - { label: "Paper v1.8 source (.tar.gz)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.8-source.tar.gz" }
  - { label: "Referee reports and fix log (v1.7)", href: "/n-prime/verification-referee/" }
  - { label: "Paper v1.6 (PDF, Zenodo)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.6.pdf" }
  - { label: "Paper v1.6 source (.tar.gz)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.6-source.tar.gz" }
  - { label: "Paper v1.5 (PDF, Zenodo)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.5.pdf" }
  - { label: "The theory in one place: axioms, theorems, falsifiers", href: "/n-prime/time-theory/" }
  - { label: "Short journal version v1.5 (PDF, 4 pages)", href: "/downloads/science/n-prime/Quantity-of-Time-Letter-v1.5.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.5-source.tar.gz" }
  - { label: "Verification record v1.5 (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-08-quantity-of-time-v15.md" }
  - { label: "Verification of the flagship paper", href: "/n-prime/verification-flagship/" }
  - { label: "Machine-checked proofs (Lean 4)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/TimeCount.lean" }
  - { label: "Code: nprime quantity (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/quantity.py" }
  - { label: "All numbers (JSON)", href: "/n-prime/quantity-of-time/results.json" }
  - { label: "Real-clock measurement (JSON)", href: "/n-prime/quantity-of-time/real-clocks.json" }
  - { label: "Code: nprime clocks (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/clockdata.py" }
  - { label: "Code: nprime time-second-law (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/second_law.py" }
  - { label: "Code: nprime onset-theorem (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/onset_theorem.py" }
  - { label: "Onset-theorem numbers (JSON)", href: "/n-prime/quantity-of-time/onset-theorem.json" }
  - { label: "Second-law numbers (JSON)", href: "/n-prime/quantity-of-time/second-law.json" }
  - { label: "Code: nprime optclock (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/optclock.py" }
  - { label: "Optimal-clock numbers (JSON)", href: "/n-prime/quantity-of-time/optimal-clock.json" }
  - { label: "Code: nprime instant-price (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/instant_price.py" }
  - { label: "Price-of-an-instant numbers (JSON)", href: "/n-prime/quantity-of-time/instant-price.json" }
  - { label: "Code: nprime qsquare (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/qsquare.py" }
  - { label: "Quantum-square numbers (JSON)", href: "/n-prime/quantity-of-time/quantum-square.json" }
  - { label: "Primes vs maximum entropy (JSON)", href: "/n-prime/quantity-of-time/maxent-primes.json" }
  - { label: "Emergence of entropy-based time", href: "/n-prime/entropic-time/" }
  - { label: "Record time", href: "/n-prime/record-time/" }
  - { label: "Emergence onset", href: "/n-prime/emergence/" }
  - { label: "Prime-gap entropy limit D", href: "/n-prime/gap-entropy/" }
  - { label: "Companion: does motion make time?", href: "/n-prime/origin-of-time/" }
versions:
  - version: "1.8"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.8.pdf
    changes:
      - "The event ceiling is stated only for readouts built from the clock's states and jumps (v1.7 said every readout; a readout that sees the time since the last jump is not covered). The price of making an instant (29.1 nats for the second) is labelled a theorem in the Gaussian regime only, since the equilibrium counterexample holds up to 1.20 instants with no entropy production."
      - "PDF SHA-256 1f6dc670642642824f07e7c9119a984c5f3445a5d954c81b0e4e3f44a2fb354d"
  - version: "1.7"
    time: 2026-12-14T16:10:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.7.pdf
    changes:
      - "49 pages, revised after a referee pass (reports on /n-prime/verification-referee/). The every-length counting ceiling 1.142 + √(Σ/4π), a conjecture in v1.6, is withdrawn: an equilibrium four-state network (Σ = 0) holds 1.1497 instants read with state and current and 1.1468 read from the current alone. The square-root law and its uncertainty-relation bound hold asymptotically. New: a uniqueness theorem (five axioms leave only N_T = exp I), and an event ceiling at every length, N_T ≤ N_Poi(ΓT), from which the clock accuracy–resolution trade-off of Meier et al. (2023) follows. P10 is relabelled an identity, so nine predictions remain. The Born-rule reading, Loschmidt's paradox and the caesium comparison are qualified. New citations: Faddeev (1956), Hardy–Littlewood–Pólya, Aczél–Daróczy, Csiszár, Sumaya-Martínez (2026), Su et al. (2025)."
      - "PDF SHA-256 94bf0803ceef96b0939e7db98007276a4ab789c21df0335707e2b2f55507d2b7"
      - "Source bundle SHA-256 d373ced64aa54639926919539d13b7e95650d1a57decc465c248cc99ac3cf90c"
      - "Short version v1.7 PDF SHA-256 367815afa72e2ffa458c2352e75c9b7223446bebb2f8c5fc6db9016db989cc8c"
  - version: "1.6"
    time: 2026-12-14T00:39:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.6.pdf
    changes:
      - "47 pages, published on Zenodo 14 Dec 2026 (doi:10.5281/zenodo.25179639). New section 'Two currencies: what entropy buys'. The relaxation price ln N_T ≤ D(p₀‖π), a corollary of known results, shows that a system with bounded memory is paid for its instants only in relaxation (non-adiabatic) entropy, never in steady housekeeping dissipation (machine-checked). The arrow floor of Roldán et al. (2015) gives at least 1.758 nats for a 90% arrow test for any process (machine-checked here), so 3.29 nats is only the weak-drive value. New citations: Monti and ten Wolde (2016) and Monti, Lubensky and ten Wolde (2018) for earlier use of the same mutual information as a count of time points, Nicholson et al. (2020), and Esposito and Van den Broeck (2010). Also: the sharp counting ceiling 1.142 + √(Σ/4π) as a conjecture that survived an exact adversarial search; records need time stamps, not permanence; the fixed-window second law fails for partly hidden systems."
      - "PDF SHA-256 d17929459ba0636f402f47c79782cfc404c879d544ac833e93be4ce615b105b1"
      - "Source bundle SHA-256 5b7f542d9c10aa0bed00a6c363afe101d5af6f92f164372eb0634b8d736a0b05"
  - version: "1.5"
    time: 2026-12-08T02:40:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.5.pdf
    changes:
      - "Final combined draft, 46 pages, one narrative. New abstract that leads with the price of an instant and Loschmidt's paradox. New sections: quantum records, decoherence and Loschmidt's paradox (absorbs record time v0.2); why the quantum clock squares e^(γ−1) (subentropy H_d − 1; the factor two traced to the Born rule; quantum price possibly of order N_T ln N_T); is entropy relative, like time? (counts invariant, rates relative; free-energy price of an instant; Tolman ledger; Unruh horizon 116 Planck areas per two instants; absorbs relativity of entropy v1.0); ten falsifiable predictions (absorbs the predictions note). Discussion rewritten, Zenodo DOIs of the companion papers cited."
      - "Checked twice: key numbers recomputed with independent code, then a referee read; record in docs/reviews/2026-12-08-quantity-of-time-v15.md."
      - "Short version v1.5 (4 pages) finalised."
      - "PDF SHA-256 7f1438a35fb0800b0449c72b5334cd1d59ad0ccc6a693b0379302d7c15dce65a"
      - "Short version PDF SHA-256 6916a155e0374e6709ec8591f8745ba0eba1ef3d13dc4e07a48b5e3f792c5c76"
      - "Source bundle SHA-256 1a586ed4fdc708ae5714117d529da65d577f00060fbaecb89b1a4af6a790a6d9"
  - version: "1.4"
    time: 2026-12-08T01:25:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.4.pdf
    changes:
      - "Combined draft, 38 pages: every section in one PDF. New since v1.3: the count measured in real clocks (a caesium beam clock 1.6 times the uncertainty-relation ceiling, kinesin-1 7 to 70 times below it), quantum clocks (ceiling e^C_r; the ideal clock tells e^(2(γ−1)) d instants), entropy below the uncertainty border (quantum memory, N-qubit clocks, light cone), are the primes the optimal clock (no: 0.774 possible against 0.655), the prime clock's rate and unconditional bounds, the price of making an instant (about 4π N_T² nats for steady clocks; resetting costs ln N_T), the Goldbach factor of two as the residue memory of the prime 2, and a link to the companion paper When is something emergent?"
      - "Short version v1.4 (4 pages) carries the new results in brief."
      - "PDF SHA-256 7c53d18cdbff1044567c6ec8c7d71f2a8c3dbc87743d0fcbb88207eec9053953"
      - "Short version PDF SHA-256 24ecdfe666f7194c6ee9ed6a499bf4e7a7ce2bac7e9720c383af65862b3ee259"
      - "Source bundle SHA-256 a6d1832c5161e13a66eb73a91a92cec38b5e8618b20f79b64ffba1c57e42e234"
  - version: "1.3"
    time: 2026-12-08T01:05:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.3.pdf
    changes:
      - "The onset rule is now a theorem beyond the Gaussian case (new Supplement section, Fig. 7). An exact identity gives the twin relative entropy at every size (machine-checked in Lean 4 + Mathlib). A Curie–Weiss theorem gives N* ε² → 0.8417 (one nat), 3.585 (twin ratio 4) and 0.7897 (twin ratio 2), with predicted ratio 0.2348 against 0.235 measured. The exponent is the finite-size scaling exponent. Where 2β+γ fails: first-order transitions (three-state Potts, exponent 1), frozen disorder, and non-collective variables. 19 pages."
      - "PDF SHA-256 65adba38bd8855c3131dafa45b78f9fc8bc02e8d992be326fd3d7fa1bab36730"
      - "Source bundle SHA-256 51f1386b51fa9a91ed022c8e8e008ecebafcced2947f4bc5120f35e61423ddc9"
  - version: "1.2"
    time: 2026-12-08T00:30:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.2.pdf
    changes:
      - "New section: a second law for time. Accumulated time information never decreases; a stretch of fixed length loses instants under autonomous Markov dynamics; each lost instant is paid for in entropy production; coarse-graining; local and global clocks. Proofs in Supplement S5. 15 pages."
      - "PDF SHA-256 58c9ae83d4cadb654dec1bf9798b9d032c53228e48393836bd57a6e4a54a42ae"
      - "Source bundle SHA-256 22e6af9398db4d7b7f3a1a60bf1e501cab4a23ce67a309c4f3a7916b800969dd"
  - version: "1.1"
    time: 2026-12-08T00:15:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.1.pdf
    changes:
      - "Paper v1.1 after a two-pass verification (12 pages), plus a 3-page short version in letter format."
      - "The counter law is stated with its additive excess (about 0.37 instants), so its relative error depends on the bias; the uncertainty-relation bounds are stated for the growth law."
      - "Direction before duration on matched information: half a bit about direction at 2.1 nats, half a bit about the time at 8.0 nats (about four times)."
      - "The linear record law is stated for ordered records (tape, tree rings, sediment layers); stored and dissipated entropy are distinguished."
      - "Fidelity and Fisher-information approaches to phase transitions cited (Zanardi and Paunković 2006; Prokopenko et al. 2011); prime residue memory grows like ln ln ln x at a given height."
      - "PDF SHA-256 1fa7d844021466df5f7cabb8815225d5a633f0f733e943c3cb27e6c0193ecd1e"
      - "Short version PDF SHA-256 3cd4a7d257b79154b2f705f1a4cc138843e25641e7ac020ee145b48a01d5ccc9"
      - "Source bundle SHA-256 56fdbe6928586bfcb57fc4da35fb133ed8d8c038abaf30a954ff2bfe54f69a41"
  - version: "1.0"
    time: 2026-12-07T18:55:00-05:00
    pdf: /downloads/science/n-prime/Quantity-of-Time-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: How much time is there? Counting distinguishable instants in clocks, emergent systems and the primes (Nihal Vellaramkallingal Sulaiman), 11 pages."
      - "PDF SHA-256 b54fa4d22f6eb19331421e0bcfb8c2934dbacc2b719850990dacdc491c090a5c"
      - "Source bundle SHA-256 edb75dd414a0cd52bab4c99f5f6b7bbf52cba7320ee33b6da6e9c11e41e13764"
parts:
  - { name: "Definition: the quantity of time as a count of distinguishable instants", done: true }
  - { name: "Four laws: no memory, counters (square root), records (linear), primes", done: true }
  - { name: "Emergence as the first distinguishable alternative (onset rule, arrow of time)", done: true }
  - { name: "Primes: a record clock, and where their order lives", done: true }
  - { name: "Two independent checks for every number", done: true }
  - { name: "Two-pass verification and v1.1", done: true }
  - { name: "Short journal version (3 pages)", done: true }
  - { name: "A second law for time: accumulation, stretches, entropy price, coarse-graining, composition", done: true }
  - { name: "Quantum clocks: coherence ceiling, ideal clock, Page–Wootters deficit", done: true }
  - { name: "Are the primes the optimal clock? Comparison sequences, frontier theorem, e^(γ−1) universality", done: true }
  - { name: "Experiment: count instants in real clocks (caesium, quartz, GPS, kinesin-1)", done: true }
  - { name: "Prove the onset rule beyond the Gaussian argument (theorem for Curie–Weiss; where 2β+γ fails)", done: true }
  - { name: "The price of making an instant: frontier, optimal clock, Landauer reset", done: true }
---
**Flagship paper of N Prime.** Nihal Vellaramkallingal Sulaiman, Principal Investigator. 7 December 2026, 6:55 PM ET. It brings together [Emergence of entropy-based time](/n-prime/entropic-time/) (my 2021 model, `$S = k_B\, n \ln x$`), [record time](/n-prime/record-time/), the [emergence onset rule](/n-prime/emergence/), the [prime-gap entropy limit D](/n-prime/gap-entropy/) (first found by J. C. Kerr), and the [cosmology study](/n-prime/cosmology/).

**✓ Machine-checked (Lean 4 + Mathlib).** As part of [machine-checked proofs](/n-prime/proofs/), the core laws are checked by computer: the definition of `$N_T$`, the memory bound of L0, the entropic-time law `$N_T - 1 = S/(k_B \ln x)$`, the classical record law `$N_T/(N+1) \to e^{-h(p)/p}$` (as a limit, for every `$0 < p < 1$`), and the exact prime-clock identity with every cell a prime gap. The quantum law `$1 + Np$`, Holevo's bound, the counter law L1 and the conditional prime limit `$e^{\gamma-1}$` are not machine-checked.

**The question in one line.** Entropy has a count behind it: the number of states a system can tell apart. Can time have one too, and how much of it is there?

**The answer in one line.** Yes: count the moments a system can tell apart. How many there are depends on memory. Forget everything and time stops; keep a running count and time grows like the square root of entropy; keep records and time grows in step with entropy, one moment per record.

## 1. Counting time

Boltzmann counted entropy: `$S = k_B \ln W$`, with `$W$` the number of distinguishable states. I count time the same way. Pick a moment `$t$` of a system's history at random. How much does the state of the system, `$X_t$`, tell you about which moment it was? That information `$I(t;X_t)$` (in nats) gives the number of distinguishable instants:

```math
N_T = e^{\,I(t;\,X_t)} .
```

`$N_T = 1$` means nothing tells any moment from any other: no time has passed in any measurable sense. `$N_T = n$` means `$n$` moments can be told apart. For a closed quantum universe this is the clock–universe entanglement `$e^{E}$` of the [record-time](/n-prime/record-time/) study.

## 2. Four laws

![How much time a given entropy buys](/n-prime/quantity-of-time/fig1_quantity.png)

**L0. No memory: time stops.** A system that keeps nothing but its current state, and settles to equilibrium, has `$N_T \to 1$`. In my cavity, read from the particle's position alone, `$N_T$` falls from 2 after one jump to 1.0003 after 10,000 jumps (grey line). An unbiased counter does a little better, but only by a constant: it tells about **1.142** instants apart however long it runs (two methods: exact sum 1.14208, continuum integral 1.14218).

**L1. Counting: time grows as the square root of entropy.** A clock that keeps one running count of a driven, noisy process (coloured lines) tells

```math
N_T \simeq \sqrt{\frac{J^2 T}{4\pi D}} \;\le\; \sqrt{\frac{\Sigma}{4\pi k_B}}
```

instants apart, where `$\Sigma$` is the entropy it produced. The bound comes from the thermodynamic uncertainty relation and holds for this growth law. Exact computation sits a constant of about 0.37 instants above the formula at every bias, so the relative gap shrinks as the clock runs (0.6% at bias 0.5 after 100,000 jumps), and a Monte Carlo check agrees with the exact values.

**L2. Records: time grows in step with entropy.** If each tick opens a fresh register, as tree rings or sediment layers do, and leaves a record in it with probability `$p$`, then `$N_T \approx 1 + Np$` (quantum) or `$(N+1)e^{-h(p)/p}$` (classical). My cavity keeps a full record (`$p = 1$`), and then

```math
N_T - 1 = n = \frac{S}{k_B \ln x} .
```

So the entropic-time law is not only a definition of elapsed time: **entropic time is exactly the number of distinguishable instants after the first** (blue line). With 1,000 nats of entropy, the cavity tells 308 moments apart; the best counter about 9. (The records hold their entropy, which costs heat when erased; the counter dissipates it.)

**L3. The primes are a deterministic record clock** (section 4).

## 3. Emergence: the first distinguishable alternative

Counting moments has a smallest version: when can a system tell *one* alternative from another (ordered from disordered, forward from backward)? Statistics says: when about one nat of relative entropy has piled up.

**The onset rule.** That gives the onset size I had found with the twin test, `$N^* \propto \varepsilon^{-(2\beta+\gamma)}$`. In the Curie–Weiss magnet, where everything is exact, the twin test and the one-nat test give exponents 1.992 and 1.991 (local slope 1.998; prediction 2), and they agree up to a fixed factor (0.235) over a decade. For percolation a third statistic, signal-to-noise, gives 3.12 (prediction 3). Reading phase transitions through how well neighbouring states can be told apart goes back to the fidelity approach (Zanardi and Paunković 2006) and Fisher information (Prokopenko et al. 2011); what is new here is the onset size at a fixed distance from threshold. Earlier studies found the same rule in synchronisation, Turing patterns and the Yang–Mills deconfinement transition.

![Emergence onset as one nat](/n-prime/quantity-of-time/fig3_emergence.png)

**From heuristic to theorem (v1.3, 8 December 2026).** The onset rule above was first derived only for Gaussian fluctuations. It now has a proof beyond that case, and a precise list of where its `$2\beta+\gamma$` form breaks.

- **An exact identity for any size.** Whenever the control parameter couples to a quantity `$T$` (a coupling, a temperature), the relative entropy between twins is the parameter gap times the gap in the mean of `$T$`: `$\mathrm{KL}(P_a\Vert P_b)+\mathrm{KL}(P_b\Vert P_a)=(a-b)(\mathbb E_aT-\mathbb E_bT)$`. This is machine-checked in Lean 4 + Mathlib ([proofs page](/n-prime/proofs/)).
- **A theorem for the Curie–Weiss magnet.** With `$x=\varepsilon\sqrt N$` every twin criterion has an exact limit, so `$N^*\varepsilon^2$` tends to a constant: 0.8417 for one nat, 3.585 for the twin ratio 4, and 0.7897 for the twin ratio 2. The exponent is exactly 2. The ratio of the one-nat and twin sizes is predicted to be 0.2348, and 0.235 was measured. The small shortfall of the fitted exponents (1.991, local slope 1.998) is a correction linear in `$\varepsilon$`, and the theory gives it too.
- **The general rule.** The onset exponent is the finite-size scaling exponent of the order parameter. It equals `$2\beta+\gamma$` when the order parameter fluctuates thermally. That covers percolation, whose critical window `$N^{-1/3}$` gives 3 (Aldous).
- **Where the `$2\beta+\gamma$` form fails.** (1) At a first-order transition, computed exactly for the three-state Potts model up to `$N=10{,}000$`: the onset grows as `$\varepsilon^{-1}$` (measured 1.05). Its constant comes from a two-phase limit, predicted 6.785 and measured 6.756, while `$2\beta+\gamma=0$` would predict no onset at all. (2) Where frozen differences between members set the window: in Kuramoto synchronisation the literature exponents are 5/2 and 5/4 depending on the layout, matching the layout dependence found in the [emergence study](/n-prime/emergence/). (3) Microscopic variables can tell the twins apart before anything emerges. In percolation the edge count separates them at `$N\sim\varepsilon^{-2}$`, while the giant cluster needs `$\varepsilon^{-3}$`. The rule is a statement about the collective variable.

![The one-nat onset rule beyond the Gaussian case](/n-prime/quantity-of-time/onset-theorem.png)

**The arrow of time is a 3.3-nat event.** For a walk that steps forward a little more often than back, the optimal test of "is this film running forwards?" reaches 90% when the entropy produced reaches 3.28–3.32 nats, whatever the bias (exact binomial sums for biases from 0.01 to 0.1; Gaussian theory 3.285).

**Direction before duration.** Compare like with like: the counter has half a bit about its direction after 2.1 nats of entropy, but half a bit about the time only after 8.0 nats, about **four times** more. A full bit about the time (two moments told apart) needs about 29 nats.

![Direction before duration](/n-prime/quantity-of-time/fig2_arrow.png)

## 4. The primes as a clock

Read the whole numbers as ticks and the primes as records. If you know which primes are below a moment `$t$`, you know `$t$` lies in one prime gap. That gives an exact formula,

```math
\ln N_T = \ln(N-2) - \frac{1}{N-2}\sum_{\text{gaps}} g \ln g ,
```

and, if the Hardy–Littlewood conjecture holds, `$N_T \to e^{\gamma - 1}\,\pi(N) \approx 0.655\,\pi(N)$`, with `$\gamma$` Euler's constant. The primes keep time `$e^{\gamma} = 1.78$` times better than a random record clock of the same density, because arithmetic fixes where the next record will be. Measured: for all primes up to 4 billion, `$N_T/\pi(N) = 0.722$`, falling slowly; in exact windows up to `$10^{30}$` the statistic that sets it, `$\mathbb{E}[S\ln S]$`, rises to 0.385 on its way to `$1-\gamma = 0.423$`, tracking the Hardy–Littlewood gap law (0.392).

**Where the order of the primes lives.** Kerr's limit `$D = 0.0696$` nats is the order a single prime gap carries compared with chance. It is a small part of the story. Consecutive primes avoid multiples of 3, 5, 7, … and their remainders form a memory that is worth `$\ln\frac{q}{q-1}$` nats per gap for each small prime `$q$`: 0.405 for 3, 0.223 for 5, 0.154 for 7. Summed over all `$q$` (Mertens' theorem) this has no finite limit; at a given height only `$q$` up to about the mean gap count, so it grows like `$\ln\ln\ln x$`. Measured in exact windows at `$10^{18}$`: the remainders mod 3 to 13 carry **1.00 nats per gap**, a single gap only 0.059, about 17 times less. A test that uses this memory tells real primes from random numbers with 90% accuracy from **two gaps** on; single gaps alone need about 64. Much of this is the sieve itself (random numbers often land on multiples of 3, 5, 7), stated here in nats.

![The primes as a clock](/n-prime/quantity-of-time/fig4_primes.png)

### Are the primes the optimal clock? (new, 8 December 2026)

If the primes kept better time than every other sequence of the same density, `$e^{\gamma-1}$` would be the answer to an optimisation problem. I tested this, and they do not. The reason for `$e^{\gamma-1}$` is the opposite one: it is the time count of a clock whose ticks are as unpredictable as possible.

**What the count measures.** Writing `$S$` for a gap divided by the mean gap, the time count per tick is exactly `$r = N_T/\#\text{ticks} = e^{-\mathbb E[S\ln S]}$`. A moment picked at random lands in a long gap more often than in a short one, and `$r$` is one over the geometric mean of the gap it lands in. For gaps that are as random as possible (exponential), that geometric mean is `$e^{1-\gamma}$` mean gaps, and this is all that `$e^{\gamma-1}$` is.

**Same height, different clocks.** At `$N = 10^7$`, with five random seeds where there is randomness:

| sequence (same density as the primes) | `$r$` at `$10^7$` | at `$10^8$` |
|---|---|---|
| primes | 0.7419 | 0.7329 |
| Granville's sieved random model (coprime to 30030) | 0.7361 | 0.7269 |
| ludic numbers | 0.7358 | – |
| lucky numbers | 0.7281 | – |
| Cramér's random model with parity | 0.6960 | 0.6910 |
| Cramér's random model | 0.6745 | 0.6725 |
| Hawkins' random sieve | 0.6740 | 0.6718 |
| Beurling primes `$p_k = \mathrm{li}^{-1}(k)$` (same counting function, no randomness) | 0.9972 | 0.9980 |
| greedy admissible set (coprime to 30030, no randomness) | 0.9612 | 0.9723 |

Among sequences that look like primes, the primes come first at every height: they are the most thoroughly sieved, and sieving removes short gaps. But all of them drift down with height, and a smooth system of generalised primes with the same counting function keeps almost perfect time. **Measured**

**Three results (proven).**
1. *Ceiling.* `$r \le 1$` for any sequence, with equality only for equal gaps; clustering can push `$r$` to zero. So the primes neither maximise nor minimise the count.
2. *Every maximum-entropy clock gives `$e^{\gamma-1}$`.* For any gap law `$P(g) \propto w(g)\,e^{-g/L}$` whose residue weights `$w$` average to a constant, `$r \to e^{\gamma-1}$`. This covers Cramér, Cramér with parity, Granville's model and the first-order Hardy–Littlewood law of the prime gaps. Residue rules change the base measure and then average out.
3. *The time–order frontier.* For a given mean gap and gap entropy, the best possible clock has the Gibbs law `$P(g) \propto e^{-\alpha g - \beta g\ln g}$`. Near maximum entropy, `$\ln r^* = \gamma - 1 + c\sqrt{\Delta h}$` with `$c = \sqrt{2(\pi^2/3 - 3)} = 0.7614$`: the first nats of order buy time at a square-root rate, the same square-root exchange as the counting law.

**The primes' order buys no time.** The prime gaps keep Kerr's entropy deficit `$D = 0.0696$` nats for ever, yet their count tends to `$e^{\gamma-1}$`. Spent on the frontier, the same 0.0696 nats would give `$r = 0.774$`, 18 % more. The share of that possible gain the primes actually get falls from 0.228 at `$10^{18}$` to 0.154 at `$10^{30}$` in exact windows, and to zero in the Hardy–Littlewood model (0.001 at mean gap 30,000). The reason is a separation of scales: a clock reads the shape of the gaps on the scale of the mean gap, `$\ln x$`, which grows; the primes' order lives in remainders modulo 3, 5, 7, …, on scales that do not grow. The clock cannot see it, while an observer who tracks remainders can (above). **Proven for the model; for the primes, conditional on Hardy–Littlewood**

**Answer.** The primes are not the optimal clock. `$e^{\gamma-1}$` is the signature of maximum entropy, not of optimality: of all clocks with the primes' density, the primes are, in the long run, among the least informative about when it is. This agrees with an independent check further down this page ("are the primes the most ordered structure?"): in exact windows the primes look like the most random sequence that obeys the same divisibility rules.

![Are the primes the optimal clock?](/n-prime/quantity-of-time/fig_optclock.png)

## 5. A second law for time (new in v1.2)

Entropy matters partly because it obeys a law of change. Does the quantity of time? The short answer: the count itself can rise or fall, but two quantities built from it obey exact laws, and one of them is tied directly to entropy production.

Write `$\ln N_T$` as the average *novelty* of an instant: how far each moment's state is from the history averaged over all moments, `$\ln N_T = \frac{1}{N+1}\sum_t D(p_t\,\Vert\,\bar p)$`.

**Theorem A, accumulation (proven).** The accumulated time information `$K_N = (N+1)\ln N_T$` never decreases as the history grows. Each new moment adds exactly `$(N+1)\,I(\mathbb 1[t=N];X_t)$`, the information that tells the present from the whole past. So `$N_T$` grows only when the newest moment is more novel than the average one. A system that forgets has a finite stock of time information, `$K_\infty=\sum_t D(p_t\Vert\pi)$`, spread ever more thinly: `$\ln N_T \approx K_\infty/N$` (my cavity: `$K_\infty = 3.3336$` nats exactly).

**Where it fails.** `$N_T$` itself is not monotone. The primes show it best: read as a clock, `$N_T$` jumps at every prime and sags inside long gaps (it falls in 23.7% of all steps up to 200,000), while `$K_N$` rises at every step.

**Theorem B, the second law for a stretch of time (proven).** For any process whose law of motion does not change with time (time-homogeneous Markov), a stretch of fixed length holds fewer and fewer distinguishable instants as it moves later. The loss per step is exactly `$I(\tau;X\,|\,X')$`, the information a step destroys about when it started; equivalently, the uncertainty about *when* never decreases. A counter fits both pictures: its whole history gains instants like `$\sqrt T$`, but a stretch of length 50 holds 1.891 instants at the start and only 1.004 after 6,400 time units. Counters make time only by making history longer. It fails for driven systems whose rules change in time (a drive switched on raises a stretch from 1 to 9 instants).

**Theorem C, the entropy price of forgetting (proven).** For a system obeying a master equation with local detailed balance,

```math
-\frac{d}{ds}\ln N_T \;=\; \langle\sigma\rangle - \sigma(\bar p)\;\in\;[0,\langle\sigma\rangle],
```

where `$\sigma$` is the entropy production rate. Instants are lost only through dissipation, and never faster than entropy is produced. (The gap `$\langle\sigma\rangle-\sigma(\bar p)$` is the "mismatch cost" of Kolchinsky and Wolpert, here applied to the moments of a history.) For a deterministic step, Landauer's bound gives at least `$k_BT$` of heat per nat of `$\ln N_T$` lost. Checked in 400 random systems to finite-difference accuracy; typically only 0.3% of dissipation goes into forgetting time, at most 83%.

**Theorem D, coarse-graining (proven).** A coarser view of the state, or of the clock, can only lower `$N_T$`. Invertible dynamics keeps the fine-grained count exactly; the coarse-grained one decays and can come back. In Arnold's cat map on a 101×101 grid, the fine-grained count of every stretch stays at 5.390, while a 16-cell observer sees it fall from 1.720 to 1.011 and return at the map's period, 25 steps. This is Loschmidt and Zermelo, for time.

**Proposition E, local and global clocks (proven).** If local clocks are independent apart from their shared time, the whole has at least the best part's instants and at most the product. Agreeing clocks sharpen, they do not multiply: 64 counters together give 64.2 instants (the law predicts 63.8), not the `$10^{59}$` a product would give. Entropy adds over parts; time does not. And time can live only in correlations: two random bits whose parity is the parity of `$t$` each carry no time, yet together tell two moments apart. A whole can have a clock that none of its parts has.

![A second law for time](/n-prime/quantity-of-time/fig5_second_law.png)

![The entropy price of lost instants, and local clocks](/n-prime/quantity-of-time/fig6_price.png)

## 6. Quantum clocks (new, 8 December 2026)

Law L0 says a system without memory has a finite amount of time. For quantum clocks this becomes a theorem with an exact ceiling, and the gap between what a quantum state holds and what anyone can read from it can be computed in closed form. Code: `nprime qclock` (about 10 seconds); all numbers in [quantum-results.json](/n-prime/quantity-of-time/quantum-results.json).

**Ceiling (proven).** For an isolated quantum clock, read at a moment chosen uniformly in any window `$T$`,

```math
\ln N_T \;\le\; \chi_T \;\le\; C_r(\rho) \;\le\; S_{\rm th}(\bar E)/k_B ,
```

where `$C_r(\rho)=S(\Delta\rho)-S(\rho)$` is the clock's energy coherence (Baumgratz et al.; the asymmetry of Vaccaro et al.) and `$S_{\rm th}$` is the Gibbs entropy at the clock's energy. As `$T\to\infty$`, `$\chi_T \to C_r$`. A clock in an energy eigenstate or a thermal mixture tells no time at all, and no clock tells more instants than it has microstates at its energy. Quantum speed limits (Mandelstam–Tamm, Margolus–Levitin) count orthogonal passages, revisits included; this count does not grow with revisits.

**The ideal clock (formula proven).** A `$d$`-level clock with equally spaced levels in equal superposition passes through `$d$` orthogonal states per period, so Holevo allows `$d$` instants. Read by the canonical phase measurement it gives exactly

```math
\ln N_T = 2\,(H_d-1)-\ln d, \qquad \frac{N_T}{d} \to e^{2(\gamma-1)} = 0.4293 ,
```

with `$H_d$` the harmonic number. A qubit clock tells `$e^{1-\ln 2}=1.36$` instants, not 2. A free search over every measurement finds nothing better for `$d=2,3,4$`, so I conjecture this is the true limit of the ideal clock. The best possible `$d$`-level state does better, about `$0.546\,d$` (a loss of 0.606 nats, numerical).

**Energy spread and long windows.** For any measurement, `$N_T \lesssim 0.484\,T\Delta E/\hbar$` (the quantum Fisher information in the Bayesian Cramér–Rao inequality of Efroimovich). Gaussian clocks reach this bound, and that is exactly `$2/e$` of their Holevo count.

**Page–Wootters time.** In a Page–Wootters history state the clock–system entanglement `$E$` equals the Holevo count. So `$e^E$` overstates the time an internal observer can read: by `$2(1-\gamma)=0.846$` nats for the ideal clock and `$1-\ln 2$` for Gaussian clocks. When the clock writes orthogonal records (as in [record time](/n-prime/record-time/)) nothing is lost, and `$e^E = N+1$`.

**Ticking clocks.** An autonomous clock that ticks irreversibly is a counter (law L1): `$N_T\simeq\sqrt{nR/2\pi}$` after `$n$` ticks of accuracy `$R$`. With the classical uncertainty relation this is the entropy–accuracy trade-off of Erker et al. read as a count. Coherent quantum clockwork beats it (Woods et al.: accuracy near `$d^2$` against `$d$`), so a quantum ticking clock can reach `$N_T\sim d\sqrt{n/2\pi}$`.

**Motion and records.** The ceiling separates two ingredients of time. Motion (energy coherence) lets a system change, but a closed system that only moves tells at most `$e^{C_r}$` instants and then repeats. Time accumulates only when records are written into something else, and each record costs entropy (law L2). Motion supplies the change; entropy supplies the amount.

**The same constant again.** The prime clock (`$N_T/\pi(N)\to e^{\gamma-1}$`) and the ideal quantum clock (`$N_T/d \to (e^{\gamma-1})^2$`) share one constant. This is not a coincidence: the next section derives it.

![Quantum clocks: time counts over one period, the coherence ceiling, and the Page–Wootters deficit](/n-prime/quantity-of-time/fig5_quantum.png)

### 6b. Why the quantum clock squares the prime constant (new, 8 December 2026)

Code: `nprime qsquare` (about 2.5 minutes); all numbers in [quantum-square.json](/n-prime/quantity-of-time/quantum-square.json). This section joins the paper in its next combined version.

**One constant, three clocks (proven, exact for every `$d$`).** Let `$Q_d = H_d - 1$`, the subentropy of a maximally mixed `$d$`-level state (Jozsa–Robb–Wootters). Then:

- a classical clock whose `$d$` ticks fall at random, uniformly around a cycle, has `$\mathbb E\ln N_T = Q_d$`;
- a `$d$`-level quantum clock in a random (Haar) state has `$\mathbb E\ln N_T = \ln d - Q_d \to 1-\gamma$`, so it tells `$e^{1-\gamma}=1.53$` instants whatever its size;
- the ideal quantum clock has `$\ln N_T = 2Q_d - \ln d$`.

Since `$Q_d - \ln d \to \gamma - 1$`, all three are the same constant with coefficients 1, −1 and 2. The random-tick clock in the limit is the maximum-entropy gap law, which is the limit the primes reach. The ideal quantum clock loses exactly twice what random ticks lose, at every `$d$` and not only in the limit. The factor two comes from the Born rule. The amplitude alone carries one `$Q_d$`, and the probability `$|P|^2 = P\bar P$` has a ket half and a bra half, each of which pays it once. Put another way, a quantum clock reads interference between two copies of its energy ladder.

**Is the phase reading the best possible? (reduced to one inequality)** Every measurement of the ideal clock can be replaced by a time-covariant one. The phase reading is then optimal for a given `$d$` if and only if a log-Sobolev inequality holds:

```math
D\big(|B|^2 \,\big\|\, F_d\big) \;\le\; \sum_{0\le j<k<d}\frac{|b_k-b_j|^2}{k-j}\qquad\text{for every unit } b,
```

with `$B(\theta)=\sum_k b_k e^{ik\theta}$` and `$F_d$` the flat clock's reading density. The exact multipliers are `$\lambda_k = H_k + H_{d-1-k} - \ln d$`. The inequality is proven for `$d=2$`. Numerically, for every `$d \le 48$`, the maximiser is the flat state itself, and a free search over covariant measurements (`$d\le8$`) finds nothing better. The general case is a conjecture.

**The quantum price of an instant (leading order).** A ticking clock is a counter. Suppose its accuracy per tick grows at most as `$R \le C(e^{a\sigma}-1)$` with entropy `$\sigma$` per tick. Then making `$N$` instants costs

```math
\Sigma \;\ge\; \frac1a\,N\ln N\,\big(1+o(1)\big),
```

and clocks with `$R \ge e^{a\sigma}$` reach this cost. When `$a\to0$` it becomes the classical `$4\pi N^2$`. The quantum ring clocks of Meier et al. (2025) give `$a \ge 0.33$`, so at most about `$3.1\,N\ln N$` nats. Local detailed balance suggests `$a\le1$`, which would make `$N\ln N$` the floor for every clock (conjecture). Classical clocks pay quadratically for instants, coherent clocks pay `$N\ln N$`, and keeping instants costs only `$\ln N$`.

![One constant in three clocks, the optimal-reading margin, and the quantum price of an instant](/n-prime/quantity-of-time/fig_qsquare.png)

## 7. Measured: how much time real clocks hold (new, 8 December 2026)

Everything above is theory and simulation, so I measured `$N_T$` in public data from four real clocks: a commercial caesium beam clock (HP 5071A), a GPS receiver and a quartz oscillator, each read against a hydrogen maser (data published with the AllanTools library), and the molecular motor kinesin-1, tracked step by step with MINFLUX (Wolff et al., *Science* 2023, data on Zenodo, CC BY 4.0).

![Quantity of time in real clocks](/n-prime/quantity-of-time/fig7_real_clocks.png)

**How.** A clock read at true time `$t$` shows `$t$` plus an error. From the record I measure how the spread of that error grows with elapsed time, and that fixes `$N_T$` (for a plain counter this is law L1). For the ceiling I need the entropy the clock produces: every watt it draws ends as heat in the room, so `$\Sigma = PT/T_{\rm room}$`. The ratio `$\eta = 4\pi k_B N_T^2/\Sigma$` is at most 1 if L1's ceiling holds. For kinesin the counter is the motor's position, and each 8 nm step costs one ATP.

**Atomic and quartz clocks.** The caesium clock holds **`$1.7\times10^{12}$` instants after one hour and `$1.2\times10^{13}$` after one day**. The quartz oscillator holds `$4.6\times10^{10}$` after a minute and only `$8.3\times10^{10}$` after an hour, because slow frequency wander stops its count from growing. Quartz stays below the ceiling (`$\eta = 0.89$` at one minute for a typical 2 W, 0.05 at one hour). **The caesium clock does not: it reaches the ceiling after one to two hours and passes it after a day, `$\eta = 1.61$`** (1.44 to 1.79 across its power options), rising to 2.0 at 1.6 days. This is conservative: the measured count includes the noise of the counter and the maser, and the clock is charged for every watt it draws.

**What that means.** The ceiling in law L1 is the thermodynamic uncertainty relation, a theorem for random-jump and overdamped processes. A caesium clock is neither: a quartz flywheel with inertia, steered by a quantum transition. Such clocks were known in theory to escape the relation (Pietzonka 2022, pendulum clocks); the data show it for a standard laboratory instrument. So L1 holds as written for stochastic counters, but **its ceiling is not a universal limit on the quantity of time**: a clock that keeps phase coherently counts more instants per unit of entropy than any classical counter. This is an honest negative for the ceiling as a universal bound.

**A molecular motor.** 1,904 kinesin runs with 17,966 timed steps in 13 conditions (four labelling sites, ATP from 10 µM to 1 mM, and the slow analogue ATPγS). The randomness of the walk is 0.73 to 5.2, so the uncertainty relation needs at most 2.7 `$k_BT$` per ATP; ATP supplies about 20 to 25. **Kinesin stays 7 to 70 times below the ceiling**, as L1 says it must. As a clock it is poor: a typical observed run (0.2 to 0.5 s) tells 1.3 to 2.2 instants apart, and the motor burns 11 to 76 ATP (roughly 200 to 1,900 `$k_BT$`) before it can tell two instants apart, against the 29 nats that L1 allows.

**In one line.** A biochemical counter pays ten to seventy times the minimum entropy for its time; an atomic clock beats the classical minimum after about an hour. This section goes into the next combined version of the paper. Reproduce with `nprime clocks` (downloads about 40 MB of public data, which the repository does not store). All numbers: [real-clocks.json](/n-prime/quantity-of-time/real-clocks.json).

## 8. The price of making an instant (new, 8 December 2026; joins the paper in its next combined version)

Section 5 priced the instants a clock *loses*. What does it cost to *make* one? Here a clock is any system with thermal noise (a Markov process with local detailed balance), all of its memory included, and the cost is the entropy it produces. Code: `nprime instant-price` (about 2.5 minutes); numbers in [instant-price.json](/n-prime/quantity-of-time/instant-price.json).

**One function for every counter (exact reduction).** A counter whose reading drifts at rate `$J$` with spread `$2D$` per unit time tells apart exactly `$F(\lambda)$` instants, with `$\lambda^2 = J^2T/2D$` and

```math
F(\lambda) = \exp I(s;Y),\qquad s\sim U[0,1],\quad Y\mid s\sim\mathcal N(\lambda s,\,s).
```

`$F(0)=1.14218$` is the unbiased-counter constant of law L0, and `$F(\lambda)\approx\lambda/\sqrt{2\pi}+0.36$` for large `$\lambda$` is law L1 with its first correction. Exact lattice walks agree with `$F$` to 0.7%.

**The price frontier (theorem).** Combining `$F$` with the unified thermodynamic–kinetic uncertainty relation of Vo, Van Vu and Hasegawa (2022), a steady clock with `$A$` jumps must produce

```math
\Sigma \;\ge\; 2A\,u\,\operatorname{artanh}u,\quad u=\frac{F^{-1}(N_T)}{\sqrt A},\qquad\text{so}\qquad \Sigma\;\ge\;2F^{-1}(N_T)^2\;\approx\;4\pi N_T^2 .
```

The second distinguishable instant costs **29.1 nats**, the third 83.4, the tenth 1,164, and each further instant about `$8\pi N_T$` nats: every new instant costs more than the last. The only clock that reaches the frontier is a uniformly, weakly driven walk (a ring clock with equal rates, run slowly). 42 ring clocks with random rates, computed exactly, all sit 0.5% to 106% above it.

**Relaxing clocks (bound).** An hourglass spends its entropy early. The finite-time uncertainty relation of Liu, Gong and Ueda then allows at most a factor `$e$` of savings: `$\Sigma \ge (4\pi/e)N_T^2$` for many instants. Real hourglasses do not get there (their constant is 13.3, above `$4\pi$`), but for the first few instants they are up to 7% cheaper than any steady clock: 40 particles reach two instants for 26.7 nats.

**Remembering is cheap (Landauer).** Resetting a clock read at a random moment costs at least

```math
\Sigma_{\rm reset}\;\ge\; H(\bar X)=\ln N_T+\mathbb E_t H(X_t)\;\ge\;\ln N_T .
```

Complete records sit exactly on this floor, and so do quantum [record-time](/n-prime/record-time/) records: their minimum erasure heat is `$k_BT\,E$` with `$E=\ln N_T$`. The entropic-time cavity pays `$n\ln x$` because each tick also records which place the particle went to.

**Reading.** Making `$N_T$` instants costs about `$N_T^2$`; keeping them costs about `$\ln N_T$`. Time is paid for in ticking, not in remembering. The record law (time proportional to entropy) does not avoid this, because it assumes ticks that are already exact, and exact ticks are what a thermal clock pays for. Coherent quantum clocks escape the uncertainty relations (Section 6; Meier et al. 2025), so for them the price could fall towards `$N_T\ln N_T$` (speculative).

![The price of making an instant: entropy against distinguishable instants, exact clocks against the frontier, and the marginal price of one more instant](/n-prime/quantity-of-time/fig7_making.png)

**A side question: are the primes the most ordered structure?** No. In exact windows from `$10^7$` to `$10^{12}$` the primes have the same gap entropy, gap-to-gap memory and residue memory as the *most random* sequence that obeys the same divisibility rules, to within 0.0003 nats per gap. All of their order is divisibility (it takes 0.77 nats per gap off a purely random sequence); nothing beyond it shows. A deterministic sequence with the same rules has 1.4 nats per gap less entropy, and the primes' gap entropy grows with height (3.01 nats at `$10^7$`, 3.53 at `$10^{12}$`). The patterns in prime plots are those divisibility rules. Code `nprime maxent-primes`; numbers in [maxent-primes.json](/n-prime/quantity-of-time/maxent-primes.json).

## 9. A cosmological remark (speculative)

For a de Sitter universe the horizon entropy is `$S = 3\pi/\Lambda L_P^2 \approx 10^{122.5}$` (with `$\Lambda$` from my [cosmology fits](/n-prime/cosmology/)). The number of Planck times in one de Sitter Hubble time is exactly `$\sqrt{S/\pi} \approx 10^{61}$`: the square-root form of law L1. The horizon could hold about `$4.6\times10^{122}$` one-bit records: the linear form of L2. This is the usual holographic scaling and not evidence for either law; I note it only as a pointer.

## 10. What is proven, what is not

| Result | Status |
|---|---|
| Definition `$N_T = e^{I(t;X_t)}$`; Holevo bound `$N_T \le e^E$` | Definition; proven |
| L0: no memory or equilibrium gives `$N_T = O(1)$`; unbiased counter about 1.142 | Proven; constant computed two ways |
| L1: counters `$N_T \simeq \sqrt{J^2T/4\pi D} \le \sqrt{\Sigma/4\pi k_B}$` | Asymptotic theorem; bounds (growth law) from proven uncertainty relations; exact numerics |
| L2: ordered records `$1+Np$`, `$(N+1)e^{-h(p)/p}$`; entropic time = `$N_T - 1$` | Proven |
| Onset rule = one nat of twin relative entropy | Exact identity at every size (machine-checked); theorem for Curie–Weiss with constants; general rule given a finite-size scaling limit; 2β+γ form fails at first-order transitions and under frozen disorder; numerical in 5 systems |
| Arrow at 3.285 nats; direction before duration (2.1 vs 8.0 nats for half a bit) | Known form (Kawai–Parrondo–Van den Broeck; Roldán et al.); comparison new; exact sums |
| Primes: exact clock formula; limit `$e^{\gamma-1}$` | Exact identity; limit conditional on Hardy–Littlewood |
| Residue memory `$\ln\frac{q}{q-1}$` per gap, unbounded sum | Conditional on Hardy–Littlewood; Mertens sum proven; measured to `$10^{18}$` |
| A: accumulated time information `$(N+1)\ln N_T$` never decreases | Proven (chain rule); checked in 2,000 random chains |
| B: a fixed stretch loses instants under time-homogeneous Markov dynamics | Proven (data processing); fails for driven or coarse-grained dynamics |
| C: instants lost = `$\langle\sigma\rangle-\sigma(\bar p)$`, at most the entropy produced | Proven (master equation, local detailed balance); checked in 400 systems |
| D: coarse-graining lowers `$N_T$`; fine-grained conserved, coarse-grained recurs | Proven; cat-map example exact |
| E: local clocks combine between max and product; synergy possible | Proven |
| Quantum ceiling `$\ln N_T\le\chi_T\le C_r(\rho)\le S_{\rm th}/k_B$` | Proven |
| Ideal quantum clock `$\ln N_T = 2(H_d-1)-\ln d$`; optimal over all measurements | Formula proven; optimality conjectured (equivalent to one log-Sobolev inequality, proven for `$d=2$`, checked to `$d\le48$`) |
| Prime constant and quantum clock share one constant (subentropy `$H_d-1$`), quantum pays it twice | Proven, exact for every `$d$` |
| Quantum price `$\Sigma\ge N\ln N/a$` when accuracy grows at most as `$e^{a\sigma}$` | Proven within the counter law; `$a\le1$` conjectured |
| Best `$d$`-level clock `$\approx0.546\,d$`; Gaussian clocks `$2/e$` of Holevo | Numerical; Fisher bound proven asymptotically |
| Page–Wootters deficit `$2(1-\gamma)$` | Proven (ideal clock) |
| Real clocks: caesium `$1.2\times10^{13}$` instants per day, `$\eta = 1.61$` over L1's ceiling; kinesin 7–70× below it | Measured (public data); powers from datasheets, ATP free energy from the literature |
| Universal counter function `$F$`; exact lattice walks within 0.7% | Exact reduction (Gaussian regime); `$F$` numerical |
| Price frontier `$\Sigma\ge 2F^{-1}(N_T)^2\approx4\pi N_T^2$`; biased walk optimal | Theorem in the Gaussian regime, from the proven TUR–KUR; exact checks in 42 ring clocks |
| Relaxing clocks `$\Sigma\ge(4\pi/e)N_T^2$` | Asymptotic bound (Gaussian fluctuations); exact hourglasses |
| Reset `$\ge\ln N_T$`; quantum records on the floor | Proven (Landauer, Holevo) |
| Primes = maximum-entropy sequence under divisibility | Numerical, exact windows `$10^7$`–`$10^{12}$` |
| Quantum price `$\sim N_T\ln N_T$` | Speculative |
| Cosmological remark | Speculative |

**Credits.** The limit D is J. C. Kerr's (Zenodo, 5 December 2026). The uncertainty relations (Barato–Seifert, Gingrich et al., Di Terlizzi–Baiesi), the arrow-of-time entropy (Kawai–Parrondo–Van den Broeck) and work on the precision of clocks (Erker et al., Pearson et al., Meier et al., Prech et al.) are the known ingredients; the paper lists them in full. The clock records are published by A. Wallin and colleagues with AllanTools; the kinesin data are by J. O. Wolff, L. Scheiderer, T. Engelhardt, J. Engelhardt, J. Matthias and S. W. Hell (Zenodo 10.5281/zenodo.7565676); earlier estimates of motor precision against the uncertainty relation are by Hwang and Hyeon (2018).

## 11. Paper

**How much time is there? Counting distinguishable instants in clocks, emergent systems and the primes.** Nihal Vellaramkallingal Sulaiman, draft v1.5, 46 pages. The final combined draft in one narrative: the definition and four laws, quantum records and Loschmidt's paradox, a second law for time, the price of making an instant, a measurement in real clocks, emergence as one nat, the primes as a record clock and why they are not the optimal clock, quantum clocks and why they square the prime constant, entropy below the uncertainty border, whether entropy is relative like time, and ten falsifiable predictions. [PDF](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.5.pdf) · [LaTeX source](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.5-source.tar.gz) · earlier: [v1.4](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.4.pdf), [v1.3](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.3.pdf), [v1.2](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.2.pdf), [reviewed v1.1](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.1.pdf). A short version for a journal letter (4 pages, two-column) is [here](/downloads/science/n-prime/Quantity-of-Time-Letter-v1.5.pdf). v1.1 and v1.5 were each checked twice; the record is on the [verification page](/n-prime/verification-flagship/). Suggested arXiv categories: cond-mat.stat-mech (primary), quant-ph, math.NT. Reproduce everything with `nprime quantity --out q/` (about 15 minutes on 4 cores) and `nprime quantity-paper`; the second-law checks with `nprime time-second-law` (about 15 seconds); the onset theorem with `nprime onset-theorem` (about 1 minute); the price of an instant with `nprime instant-price` (about 2.5 minutes).
