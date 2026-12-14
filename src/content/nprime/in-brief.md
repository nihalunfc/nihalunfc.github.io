---
title: "Three ideas in brief: counting time, paying for it, and when something new appears"
summary: "Three short, self-contained explainers of the central results of N Prime, each in plain words with one picture, followed by a one-paragraph technical statement for specialists. 1. Time can be counted as the number of moments a system can tell apart, and the count obeys simple laws set by memory. 2. Those moments have a price: a settling system pays in relaxation entropy, not in steady dissipation, and a counting clock pays at least the square of its count. 3. Something new has emerged when the whole carries about one nat of information beyond its parts. Each section says what is borrowed, what is proved, and how it could fail."
status: Live
order: 0.505
theme: start
date: 2026-12-14T15:15:00-05:00
updated: 2026-12-14T15:15:00-05:00
links:
  - { label: "Flagship paper: How much time is there? (v1.6, Zenodo)", href: "https://doi.org/10.5281/zenodo.25179639" }
  - { label: "When is something emergent? (v2.3, Zenodo)", href: "https://doi.org/10.5281/zenodo.25178189" }
  - { label: "The theory in one place: axioms and status of every claim", href: "/n-prime/time-theory/" }
  - { label: "The longer guide: primes, entropy and time", href: "/n-prime/time-explained/" }
  - { label: "All papers and how to cite them", href: "/publications/" }
  - { label: "Code and data (GitHub)", href: "https://github.com/nihalunfc/nprime" }
---
**By Nihal Vellaramkallingal Sulaiman**, Independent Researcher · ORCID [0009-0006-6065-5369](https://orcid.org/0009-0006-6065-5369) · 14 December 2026

Each of the three sections below can be read on its own in about five minutes. Each has the same shape: the idea in everyday words, one picture, what is borrowed from earlier work, what is proved and what is only measured, how it could turn out wrong, and a short paragraph for specialists with the exact statement. For the full story see the [longer guide](/n-prime/time-explained/); for every claim with its status see [the theory in one place](/n-prime/time-theory/).

## 1. Counting time

**The idea.** We measure entropy by counting: how many states could a system be in while looking the same from outside. Time can be counted the same way. Take a system, pick a moment of its history at random, and ask how precisely the system's own present state tells you *when* that moment was. If the state pins the moment down to one part in a hundred, the system holds a hundred moments. If it cannot tell early from late at all, it holds one. This number is the **quantity of time**. Nothing outside the system, no wall clock, is allowed to help.

**What decides the count is memory, not motion or energy.** Three kinds of system give three answers:

- **No memory.** A system that only has its current state, and settles down, holds about one moment however long it runs. A particle wandering freely with nothing to push it holds exactly 1.142 moments, a small universal constant.
- **A running tally.** A system that keeps one count, like a ratchet clicking forward slightly more often than back, gains moments only as the *square root* of the entropy it produces.
- **Records.** A system that writes a new, dated record at each step, like tree rings or sediment layers, gains one moment per record.

The prime numbers, read as a record clock (each prime is a record of how far along the number line you are), hold about 0.655 moments per prime, the number e^(γ−1) built from Euler's constant γ. That limit rests on a standard but unproven conjecture about prime patterns (Hardy–Littlewood); exact counts up to 4 × 10¹⁸ agree with every forecast registered in advance so far.

![Chart of moments a system can tell apart against entropy, both on log scales. A blue line for a system that keeps records rises steeply, reaching 308 moments at 1,000 nats of entropy. An orange line for a system that keeps a running count rises slowly, reaching about 9 at 1,000 nats. A grey line for a system with no memory stays flat at 1.](/n-prime/time-explained/fig1_memory.png)

**What is borrowed.** Reading a clock's state as a number of time points it can tell apart was done first for biochemical clocks by Monti and ten Wolde (2016) and Monti, Lubensky and ten Wolde (2018). The square-root law rests on the thermodynamic uncertainty relation (Barato and Seifert 2015; Gingrich, Horowitz and co-workers 2016). The idea that time is tied to entropy is old (Boltzmann; in modern form, Caticha's entropic time and the thermal time of Connes and Rovelli).

**What is new.** Using the count as a general quantity of time for any system, and the laws above: the no-memory constant 1.142, the square-root law with its ceiling, the record law, a second law for the count, and the primes as a clock with the constant e^(γ−1).

**How it could fail.** A clock whose ticks are paced by a good resonator (a pendulum, a quartz crystal, an atomic transition) beats the square-root ceiling, as Pietzonka predicted in 2022; a caesium clock reaches it within hours and passes it within a day. So the square-root law covers clocks driven by random jumps, not all clocks. The prime constant could be wrong if Hardy–Littlewood fails; four registered forecasts at larger heights remain open for anyone with a fast sieve.

**For specialists.** For a history X₀…X_T with t uniform on {0,…,T}, N_T = exp I(t; X_t). Then 1 ≤ N_T ≤ number of states, and coarse-graining never raises N_T (machine-checked in Lean 4). Unbiased diffusion read at its position gives N_T → 1.14218. A current J with diffusion D gives N_T ≈ √(J²T/4πD) ≤ √(Σ/4πk_B) by the TUR. Dated records give N_T − 1 = S/(k ln x) (machine-checked). For the primes, ln N_T = ln(N−2) − (N−2)⁻¹ Σ g ln g over gaps g, so N_T ≤ π(N) always and N_T/π(N) → e^(γ−1) under Hardy–Littlewood.

## 2. What pays for time

**The idea.** If moments can be counted, we can ask what they cost. There are two very different ways a physical system produces entropy. One is **settling**: a cup of coffee cooling, a spring coming to rest, a cell recovering from a shock. The other is **steady running**: a motor turning, a heart beating, a fridge humming, producing entropy at a constant rate without changing on average. These two kinds have names in physics, the relaxation (non-adiabatic) part and the housekeeping part of entropy production.

**The finding.** For any system with a limited memory, only the settling part buys moments. The amount of time the system can hold is at most the entropy it still has to produce while it settles. The steady part, however large, buys nothing. In 600 random networks, not one rose above that limit. On a single network, turning the steady driving up ten-thousand-fold did not add time; it took the little time there was away (from 1.022 moments down to 1.000), because a fast steady cycle makes the system forget faster.

![Two panels. Left, on log scales: time held by 600 random networks against the entropy each still has to produce while settling; every blue point lies below an orange diagonal line marking the limit. Right: as steady "housekeeping" entropy on one network rises from about 5 to about 100,000 nats, the number of moments it can tell apart falls from 1.022 to 1.000.](/n-prime/in-brief/fig_relaxation.png)

**A counting clock pays more.** Steady running does buy time once something *adds it up*, the way a ratchet counts its clicks. Then the count grows only as the square root of the entropy spent. In the long run a counting clock holds no more than about √(Σ/4π) moments, where Σ is the entropy produced in nats. A sharper version, a ceiling of 1.142 + √(Σ/4π) at every length, held in every network in the picture below but is **false**: a four-state network at equilibrium holds up to 1.20 moments for a short while.

![Moments told apart against entropy produced, on a log scale, for exact ring clocks, 160 random networks and 12 networks tuned by a search to break the bound. An orange ceiling curve starts at 1.142 and rises as the square root of entropy; every point lies on or below it.](/n-prime/in-brief/fig_ceiling.png)

**What is borrowed.** The split into relaxation and housekeeping entropy is due to Esposito and Van den Broeck (2010) and earlier work of Hatano and Sasa and of Oono and Paniconi. The bound itself follows in two lines from known facts (an information-theory identity and the fact that relative entropy to the steady state never rises). What is new is the reading: steady dissipation buys a bounded system no time. A related bound for the direction of time, that telling a forward film from a reversed one with 90% confidence needs at least 1.758 nats, is due to Roldán, Neri, Dörpinghaus, Meyr and Jülicher (2015); it is checked by machine here, and it shows that the often-quoted 3.29 nats holds only for weakly driven systems.

**What is proved and what is not.** The relaxation price is proved and machine-checked. The counting ceiling in its sharp form, 1.142 + √(Σ/4π) at every length, survived 304,964 registered small networks, 200 adversarial searches and 1,108 quantum cases, and was then **refuted** on 14 December 2026 by an equilibrium network with strongly unequal rates (1.1497 moments at zero entropy). Its square-root growth in the long run is proved, and at every length a ceiling set by the number of events (a Poisson counter at the clock's event rate) is proved. Whether some larger constant than 1.142 works at every length is open.

**How it could fail.** One network that beats the ceiling would refute it. The laws also need the *full* entropy production: if part of the system is hidden and only the visible part is counted, a hidden counter breaks the ceiling (15 of 90 test cases). In a brain test registered in advance (49 recordings), steady irreversible activity never bought time, but the pre-set bar was met in only one of the two data sets, so that test is recorded as inconclusive. Chemical oscillators did not gain time with fuel, which is what the relaxation price expects but not what a simpler "more entropy, more time" picture would say.

**For specialists.** For a Markov kernel with stationary law π and any bounded readout, ln N_T = I(t; X_t) = min_q ⟨D(p_t ‖ q)⟩ ≤ ⟨D(p_t ‖ π)⟩ ≤ D(p₀ ‖ π) = Σ_na[0, ∞), the total non-adiabatic entropy production; under detailed balance D(p₀ ‖ π) = (F − F_eq)/k_BT. Housekeeping entropy production does not enter. Conjecture C2′: for a current of a finite Markov jump process started in steady state, N_T ≤ F₀ + √(Σ/4πk_B) at every T, with F₀ = 1.14218 the free-diffusion constant; the largest share of the ceiling observed is 0.68. Arrow floor: a Bayes test of accuracy a between a path and its reverse needs Σ ≥ (2a − 1) ln(a/(1 − a)).

## 3. When something new appears

**The idea.** One water molecule is not wet; one firefly cannot flash in step; one neuron does not think. When does a group become something more than its members? A useful test compares the real group with two stand-ins. The first is the same members **shuffled**, so each behaves exactly as before but no member responds to any other. The second is a **twin** of the group sitting just below its tipping point. Something has emerged when the real group carries about **one nat** of information that the shuffled stand-in does not: roughly the point where, shown a snapshot, you could bet on which is which at odds of e ≈ 2.7 to 1. A new phase has appeared when it is also one nat from its twin.

![Three panels, each with two overlapping bell curves: grey for a group just below its tipping point, blue for a group just above. In the first panel, labelled 0.1 nat, the curves almost coincide. In the second, labelled 1 nat, they are clearly offset. In the third, labelled 4 nats, they barely overlap. This is an illustration, not data.](/n-prime/time-explained/fig3_one_nat.png)

**What the rule gives.** It predicts how large a group must be before order shows close to a tipping point: the size grows as a fixed power of the distance to the tipping point, with the exponent set by the standard critical exponents (2β + γ). For the textbook model of a magnet (Curie–Weiss) this is proved exactly. Applied to groups of groups, it gives a rule for when a second level appears on top of the first. Under the test, the arrow of time is emergent and the temperature of an ideal gas is not (it is only an average of independent particles).

**What is borrowed.** Measuring how far a whole is from its parts by the information in their correlations is old: total correlation (Watanabe 1960) and the information geometry of interactions (Amari 2001; Ay, Olbrich, Bertschinger and Jost 2011). Recent measures of emergence ask for a positive quantity, such as Ψ > 0 (Rosas, Mediano and co-workers 2020), or for the large scale to beat the small one (Hoel's causal emergence, 2013 and 2025).

**What is new.** A fixed, numerical threshold of one nat, used the same way for "emergent", "new phase" and "new level"; the two stand-ins with their two onset sizes; a ledger showing that emergence across levels never exceeds the total correlation; and the rule for how coupling carries from one level to the next.

**How it could fail, and where it already has.** At abrupt transitions, like a three-state Potts magnet, the onset follows a different law. Frozen differences between members change it too. In brain recordings registered in advance, brain-wide order under anaesthesia crossed the one-nat line in only 3 of 17 mice, and in natural sleep it never did. The open question a reader should press on is *why one nat* and not another number: the magnet proof and its universal constant support it, but the choice is argued, not derived from first principles.

**For specialists.** For an observable φ of a system with parts, C = D(P^φ ‖ P⊥^φ), where P⊥ is the product of the parts' marginals (the shuffle null). Emergent at C ≥ 1 nat; a new phase when also D(P^φ ‖ P^φ_twin) ≥ 1 nat. C ≤ TC(X), and the ledger Σ_v C_v ≤ TC(X) holds over a hierarchy. Curie–Weiss: shuffle onset at N ≈ 10–15, twin onset N* ≈ 0.8417 ε⁻²; generally N* ∼ ε^−(2β+γ). Between levels the renormalised coupling is the bare coupling times the square of the order inside each block; the two-level Curie–Weiss onset matches to within 0.4%.

## Papers and code

1. **How much time is there? Counting distinguishable instants in clocks, emergent systems and the primes** (v1.6). [doi:10.5281/zenodo.25179639](https://doi.org/10.5281/zenodo.25179639) · [page](/n-prime/quantity-of-time/)
2. **When is something emergent? One nat beyond the parts** (v2.3). [doi:10.5281/zenodo.25178189](https://doi.org/10.5281/zenodo.25178189) · [page](/n-prime/emergence-theory/)
3. **Which entropy pays for time?** The relaxation price, stress tests and a pre-registered brain test (draft v1.0). [PDF](/downloads/science/n-prime/Which-Entropy-Pays-For-Time-Paper-v1.0.pdf) · [page](/n-prime/time-theory/)
4. **Thirteen ways to test a theory of time and entropy** (draft v1.0), with what worked and what did not. [PDF](/downloads/science/n-prime/Time-Tests-Paper-v1.0.pdf) · [page](/n-prime/time-tests/)

Every number above can be rerun from the [public code](https://github.com/nihalunfc/nprime); the machine-checked proofs are listed on [proofs](/n-prime/proofs/). The computations and drafting were done with the help of an AI assistant (Claude). Comments, corrections and counterexamples are welcome through the [contact page](/contact/).
