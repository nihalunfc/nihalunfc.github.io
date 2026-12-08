---
title: "How much time is there? (flagship paper)"
summary: "The capstone of the time, entropy, emergence and primes studies. Entropy counts the states a system can tell apart; here time is counted the same way, as the number of instants a system can tell apart. Four laws follow: no memory means no time, counting gives time that grows as the square root of entropy, records give time that grows in proportion to entropy (the entropic-time law S = k n ln x is exactly this count), and the primes are a deterministic record clock with Euler's constant in its limit. Emergence is the first step of the same count: the arrow of time is a 3.3-nat event, a clock learns its direction about four times sooner, in entropy, than it learns the time, and the arithmetic of the primes shows within two gaps."
status: Live
order: 0.6
date: 2026-12-07T18:55:00-05:00
updated: 2026-12-08T00:15:00-05:00
links:
  - { label: "Paper v1.1 (PDF)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.1.pdf" }
  - { label: "Short journal version v1.1 (PDF, 3 pages)", href: "/downloads/science/n-prime/Quantity-of-Time-Letter-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.1-source.tar.gz" }
  - { label: "Verification of the flagship paper", href: "/n-prime/verification-flagship/" }
  - { label: "Code: nprime quantity (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/quantity.py" }
  - { label: "All numbers (JSON)", href: "/n-prime/quantity-of-time/results.json" }
  - { label: "Emergence of entropy-based time", href: "/n-prime/entropic-time/" }
  - { label: "Record time", href: "/n-prime/record-time/" }
  - { label: "Emergence onset", href: "/n-prime/emergence/" }
  - { label: "Prime-gap entropy limit D", href: "/n-prime/gap-entropy/" }
  - { label: "Companion: does motion make time?", href: "/n-prime/origin-of-time/" }
versions:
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
  - { name: "Experiment: count instants in a real clock (qubit or molecular motor)", done: false }
  - { name: "Prove the onset rule beyond the Gaussian argument", done: false }
---
**Flagship paper of N Prime.** Nihal Vellaramkallingal Sulaiman, Principal Investigator. 7 December 2026, 6:55 PM ET. It brings together [Emergence of entropy-based time](/n-prime/entropic-time/) (my 2021 model, `$S = k_B\, n \ln x$`), [record time](/n-prime/record-time/), the [emergence onset rule](/n-prime/emergence/), the [prime-gap entropy limit D](/n-prime/gap-entropy/) (first found by J. C. Kerr), and the [cosmology study](/n-prime/cosmology/).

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

## 5. A cosmological remark (speculative)

For a de Sitter universe the horizon entropy is `$S = 3\pi/\Lambda L_P^2 \approx 10^{122.5}$` (with `$\Lambda$` from my [cosmology fits](/n-prime/cosmology/)). The number of Planck times in one de Sitter Hubble time is exactly `$\sqrt{S/\pi} \approx 10^{61}$`: the square-root form of law L1. The horizon could hold about `$4.6\times10^{122}$` one-bit records: the linear form of L2. This is the usual holographic scaling and not evidence for either law; I note it only as a pointer.

## 6. What is proven, what is not

| Result | Status |
|---|---|
| Definition `$N_T = e^{I(t;X_t)}$`; Holevo bound `$N_T \le e^E$` | Definition; proven |
| L0: no memory or equilibrium gives `$N_T = O(1)$`; unbiased counter about 1.142 | Proven; constant computed two ways |
| L1: counters `$N_T \simeq \sqrt{J^2T/4\pi D} \le \sqrt{\Sigma/4\pi k_B}$` | Asymptotic theorem; bounds (growth law) from proven uncertainty relations; exact numerics |
| L2: ordered records `$1+Np$`, `$(N+1)e^{-h(p)/p}$`; entropic time = `$N_T - 1$` | Proven |
| Onset rule = one nat of twin relative entropy | Gaussian derivation (heuristic); exact in Curie–Weiss; numerical in 5 systems |
| Arrow at 3.285 nats; direction before duration (2.1 vs 8.0 nats for half a bit) | Known form (Kawai–Parrondo–Van den Broeck; Roldán et al.); comparison new; exact sums |
| Primes: exact clock formula; limit `$e^{\gamma-1}$` | Exact identity; limit conditional on Hardy–Littlewood |
| Residue memory `$\ln\frac{q}{q-1}$` per gap, unbounded sum | Conditional on Hardy–Littlewood; Mertens sum proven; measured to `$10^{18}$` |
| Cosmological remark | Speculative |

**Credits.** The limit D is J. C. Kerr's (Zenodo, 5 December 2026). The uncertainty relations (Barato–Seifert, Gingrich et al., Di Terlizzi–Baiesi), the arrow-of-time entropy (Kawai–Parrondo–Van den Broeck) and work on the precision of clocks (Erker et al., Pearson et al., Meier et al., Prech et al.) are the known ingredients; the paper lists them in full.

## 7. Paper

**How much time is there? Counting distinguishable instants in clocks, emergent systems and the primes.** Nihal Vellaramkallingal Sulaiman, draft v1.1, 12 pages, letter plus supplement. [PDF](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.1.pdf) · [LaTeX source](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.1-source.tar.gz). A short version for a journal letter (3 pages, two-column) is [here](/downloads/science/n-prime/Quantity-of-Time-Letter-v1.1.pdf). Both were checked twice; the record is on the [verification page](/n-prime/verification-flagship/). Suggested arXiv categories: cond-mat.stat-mech (primary), quant-ph, math.NT. Reproduce everything with `nprime quantity --out q/` (about 15 minutes on 4 cores) and `nprime quantity-paper`.
