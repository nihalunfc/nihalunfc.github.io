---
title: "Time, entropy, structure and observation"
summary: "Why time has a direction, how entropy measures the order of matter, why entropy depends on what an observer can see, why looking changes the quantum world (and why humans are not needed for it), at what scale new behaviour appears, and where the primes genuinely enter: the primon gas, chaotic recurrence times, and a measured entropy of the prime gaps up to 10¹⁸. Twelve simulations, every claim labelled Proven, Established physics, Model, Conjecture or Speculative."
status: In progress
order: 6.8
theme: time
date: 2026-12-07T00:05:00-05:00
updated: 2026-12-07T14:10:00-05:00
links:
  - { label: "Code: nprime arrow (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TIME_ENTROPY.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/time-entropy/results.json" }
  - { label: "Where the primes enter physics (K5)", href: "/n-prime/zeta-physics/" }
  - { label: "Constants and primes (phase 6)", href: "/n-prime/constants/" }
  - { label: "Follow-up: emergence of entropy-based time", href: "/n-prime/entropic-time/" }
  - { label: "Follow-up: the entropy deficit of prime gaps to 10³⁰ (paper)", href: "/n-prime/gap-entropy/" }
parts:
  - { name: "Time and entropy: reversible gas, recurrence, fluctuation theorems", done: true }
  - { name: "Entropy and structure: ordering magnet, entropy budget, compression", done: true }
  - { name: "Observer and measurement: coarse-graining, decoherence, quantum limits", done: true }
  - { name: "Emergence: how sharp behaviour grows with the number of parts", done: true }
  - { name: "Primes: primon gas, cat-map recurrence, prime-gap entropy to 10¹⁸", done: true }
  - { name: "Literature check of the prime-gap constant D (found first by Kerr 2026)", done: true }
  - { name: "Prime-gap entropy past 10¹⁸: windows to 10³⁰ (study T1c)", done: true }
---
**Study T1 of N Prime.** Nihal Sulaiman, Principal Investigator. Started 7 December 2026. Nihal asked four questions: how is time related to entropy, how is entropy related to the structure of matter, how does structure relate to position, movement, time and observation, and why does observation change the quantum world if observers are a human idea. Nihal also asked to watch for anything new and unexpected, prime-related or not, and to think about the scale at which new behaviour emerges.

**The short answers.**
1. **Time and entropy.** The laws that move particles work the same forwards and backwards. Time's direction comes from two things together: the universe started in a very special, low-entropy state, and we can only follow matter coarsely. Our simulation shows both: reverse every velocity exactly and a spread-out gas reassembles; nudge one particle by two ten-millionths of its size first and it never does.
2. **Entropy and structure.** Entropy counts how many arrangements look the same to you. Order (a crystal, a magnet, a living cell) has fewer arrangements, so less entropy, and is easier to compress. Order can grow in one place only by pushing more entropy into the surroundings. We measured both in a cooling magnet.
3. **Structure, position, movement and observation.** Entropy counts cells in a space of positions *and* movements (momenta). How big those cells are depends on the observer's resolution, but nature sets a smallest cell, Planck's constant *h*, and with it the entropy of argon gas comes out right to 6 digits.
4. **Observation in quantum physics.** "Observation" means any physical interaction that leaves a record, by a stray air molecule or a photon as much as by a scientist. It has been going on since the universe began, which is why big things look classical. What is still open is not *whether* interaction changes quantum systems (it does, measurably), but *why* we see one outcome.
5. **Primes.** Primes enter honestly in three places here: a gas whose particles are the primes (exact maths, a model of physics), the return time of a chaotic map (a proven theorem), and the entropy of the gaps between primes, which we measured from every prime in windows up to 10¹⁸ and which leads to a limit, D = 0.1004119 bits per gap. The same limit was published two days earlier by J. C. Kerr (his κ − ln 2); our follow-up, [the entropy deficit to 10³⁰](/n-prime/gap-entropy/), proves it for the Hardy–Littlewood model and extends the data.

**Labels.** Every figure and claim carries one: **Proven** (a mathematical theorem, or exact within the model), **Established physics** (accepted theory backed by experiment), **Model** (exactly solvable but not known to describe nature), **Conjecture** (a precise mathematical guess, tested here but not proven), **Speculative** (an idea without decisive evidence).

## Start here: six ideas used on this page

- **Microstate and macrostate.** A microstate is the exact position and speed of every particle. A macrostate is what you actually see (temperature, "most of the gas is on the left"). Many microstates look like the same macrostate.
- **Entropy.** Boltzmann (1877): *S* = *k* ln *W*, where *W* is the number of microstates that look the same. In bits, it is how many yes/no questions you would need to pin down the exact microstate. Shannon (1948) found the same formula for messages.
- **Second law.** In an isolated system, entropy does not go down, except by tiny, rare fluctuations.
- **Reversible.** A rule is reversible if, run backwards, it retraces its steps exactly. Newton's laws and quantum mechanics are reversible.
- **Chaos.** Two almost identical starting states drift apart exponentially fast.
- **Decoherence.** When a quantum system interacts with its surroundings, its "both at once" behaviour (superposition) leaks into the surroundings and becomes invisible locally.

## Part 1. Time and entropy

### E1. The arrow of time in a box

![Four snapshots of 144 particles in a box: all packed on the left at time 0; spread over the box at time 20; packed on the left again after every velocity is reversed exactly; still spread out when one particle was nudged by 2 ten-millionths of its size before reversing. Below, a graph of entropy against time: rising from 2.87 to about 3.5, then falling back to 2.87 after exact reversals at times 10 and 20, but staying near 3.4 when the reversal at 20 carries the tiny nudge. A small panel shows the distance between two nearly identical copies growing by a factor e every 0.59 time units.](/n-prime/time-entropy/te01_gas_arrow.jpg)

**What you see.** 144 soft discs bouncing in a box, simulated with whole-number arithmetic so that running the rule backwards retraces every step exactly (Levesque and Verlet's bit-reversible method, 1993). Orange and blue mark which particles started in the top and bottom half.

**How to read it.** The graph is the entropy seen by an observer who only counts how many particles are in each of 36 squares. Up means more spread out.

**What to notice.** Entropy rises and stays high: the arrow of time. Reverse every velocity exactly, at time 10 or 20, and the gas walks back into its corner: the return error is **0** in all three runs (times 10, 20, 30). Nudge a single particle by 2.4 × 10⁻⁷ of its diameter before reversing: after time 10 the particles miss their starting points by 0.22 diameters on average, after time 20 by 4.7, after time 30 by 8.1, so the gas never reassembles. The right panel shows why: errors grow by a factor e every 0.59 time units. To undo *t* units of time you need about 0.74 × *t* more correct decimal digits in every particle's position.

**Why it matters.** It shows, without any approximation, that the arrow of time is not in the rule of motion. It comes from the special start (everything in one corner) plus our inability to control and track every digit. This is the standard answer to Loschmidt's 1876 objection, here made visible. *(Established physics.)*

**Where it breaks.** 144 particles is tiny. Real gases have about 10²³, so the needed precision is unimaginably larger, which is exactly why nobody sees a broken egg reassemble.

**The cosmic part.** Why was the start special? Every known arrow of time (heat flows, memories form, light leaves stars, the universe expands) points away from the Big Bang, which had very low entropy for its size, mostly because matter was smooth (for gravity, smooth is the *unlikely* state; Penrose estimated the odds as 1 in 10^(10¹²³)). Philosophers call the assumption the **Past Hypothesis** (Albert 2000). That the early universe had low entropy is *established physics* (the cosmic microwave background is smooth to 1 part in 100,000). *Why* it did is open: inflation, Carroll and Chen's baby universes, and Penrose's conformal cyclic cosmology are all **speculative**.

### E2. Recurrence: in a finite world, scrambling is temporary

![Eight small pictures of a letter N inside a circle on a 101 by 101 grid. Steps 1, 2 and 3 of Arnold's cat map stretch it into stripes, step 12 is noise, steps 23 and 24 show stripes forming again, and step 25 is the original picture. A graph shows the coarse entropy rising from 0.41 to 0.66 bits per pixel in three steps, staying flat, then falling back to exactly 0.41 at step 25.](/n-prime/time-entropy/te02_cat_map.jpg)

**What you see.** Arnold's cat map, the rule (*x*, *y*) → (2*x* + *y*, *x* + *y*), applied to every pixel of a 101 × 101 picture, wrapping around the edges. [Animated version (GIF).](/n-prime/time-entropy/te02_cat_map.gif)

**What to notice.** It is chaotic (scrambled in 3 steps) and reversible, and after exactly **25 steps** the original picture is back, pixel for pixel. Poincaré proved in 1890 that every bounded reversible system returns arbitrarily close to its start (the recurrence theorem), and Zermelo used it in 1896 against Boltzmann. The answer is in E10: for a real gas the wait is far longer than the age of the universe. *(Proven.)*

### E3. The return time is set by prime arithmetic

![Scatter plot of grid size p (each a prime up to 3000) against the number of cat-map steps before the picture returns. Orange points (p ending so that p mod 5 is 2 or 3) lie on or below the line p + 1; blue points (p mod 5 is 1 or 4) lie on or below p − 1 and are often far lower. 199 returns after 11 steps, 1009 after 63, while 257 needs 258.](/n-prime/time-entropy/te03_recurrence_primes.jpg)

**What you see.** For every prime grid size *p* up to 3000, how many cat-map steps it takes for every picture to return.

**What to notice.** The return time does not grow smoothly with the size of the grid. A 199 × 199 picture comes back after **11** steps, a 1009 × 1009 one after **63**, a 1597 × 1597 one after **34**, but a 257 × 257 one needs **258**. The rule is a theorem: the cat map is the square of the Fibonacci matrix, so its period is half the Fibonacci (Pisano) period, and for a prime *p* that divides *p* − 1 when *p* ≡ ±1 (mod 5) and *p* + 1 when *p* ≡ ±2 (mod 5) (Wall 1960; Dyson and Falk 1992). We checked all 429 primes from 3 to 2999: **0 exceptions**. For a grid of any size *n*, the time is built from the times of the prime powers in *n* (100 × 100 takes 150 steps, 1000 × 1000 takes 750). *(Proven.)*

**Why it matters for primes.** This is a clean case where the primes control a physical-looking quantity: how long a reversible, chaotic system takes to un-scramble. The "quantum cat map" built on the same grid is a standard model of quantum chaos (Hannay and Berry 1980), and its spectrum inherits the same arithmetic. *(Established physics for the model; it is not a material.)*

### E4. The second law is a statistical law

![Left: histograms of the work needed to drag a bead through water in a laser trap, for four drag times. Most runs cost positive work, but 7.7%, 9.9%, 15.7% and 26.3% of runs (fast to slow) gain energy. Middle: bars showing that the average of e to the minus work is 1.04, 0.98, 1.00 and 1.01, all equal to 1 within error. Right: points on a slope-1 line: the log of the ratio of the chance of work W to work −W equals W.](/n-prime/time-entropy/te04_fluctuation.jpg)

**What you see.** 200,000 simulated runs of a microscopic bead dragged through water by a moving laser trap, the same experiment Wang and colleagues did in 2002 (Physical Review Letters 89, 050601).

**What to notice.** Usually dragging costs energy (the second law). But some runs *gain* energy from the random kicks of water molecules: 7.7% when dragging fast, 26% when dragging slowly. These are not mistakes: two exact theorems predict them. Jarzynski (1997): the average of e^(−*W*/*kT*) equals 1 here (we get 1.04 ± 0.06, 0.98 ± 0.03, 1.001 ± 0.014, 1.006 ± 0.005). Crooks (1999): the chance of work *W* divided by the chance of −*W* is e^(*W*/*kT*) (fitted slope 0.999, theory 1). *(Proven within the model; established physics: confirmed with RNA molecules, Liphardt et al. 2002 and Collin et al. 2005.)*

**Why it matters.** "Entropy always increases" is really "entropy decreases are exponentially unlikely in the size of the decrease". For a bead, small reversals of the arrow of time happen all the time. For a cup of coffee they never do.

## Part 2. Entropy and the structure of matter

### E5–E6. A magnet ordering as it cools

![Five snapshots of a 64 by 64 grid of magnetic spins, coloured blue or orange: a fine random mix at temperature 5, larger patches at 2.6, fractal patches at the critical temperature 2.27, almost all orange at 1.8 and 1.2. Below left: entropy per spin against temperature, simulation points sitting on Onsager's exact curve, falling from near 1 bit at high temperature to near 0 below 2; the compressed file size of a snapshot follows the same shape. Below right: bars for cooling with 1, 3, 10 or 100 baths: the magnet always loses 0.92 bits per spin, the surroundings gain 1.88, 1.40, 1.01 and 0.93, so the total is always positive and shrinks toward 0.](/n-prime/time-entropy/te05_order_entropy.jpg)

**What you see.** The 2D Ising model: a grid of tiny magnets (spins) that each point up or down and prefer to agree with their neighbours. Heat makes them random; cold lets them line up. It is the simplest model of how structure forms.

**What to notice.**
- **Order is low entropy.** Our Monte Carlo entropy (green dots, by integrating the measured energy) sits on Lars Onsager's exact 1944 solution (white line) to within 0.015 per spin. Above the critical temperature 2.269 each spin carries almost a full bit of uncertainty; at 1.2 almost none. *(Proven: exact solution.)*
- **Order is compressible.** The orange squares are the size of a single snapshot after ordinary zip compression, divided by the size for random spins. A structured picture compresses; a random one cannot. Compressed size tracks thermodynamic entropy (it sits above it, as any real compressor must). *(Established: Shannon's source-coding theorem.)*
- **Order is paid for.** Cooling the magnet from 5 to 1.2 lowers *its* entropy by 0.92 bits per spin. The heat it gives off raises the surroundings' entropy by more: 1.88 bits if dropped straight into a cold bath, 0.93 bits if cooled slowly through 100 baths. The total never goes below zero, and slower is less wasteful. *(Established physics: the second law.)*

**Why it matters.** This is the honest link between entropy and the structure of matter: a structure exists when it lowers the free energy *F* = *E* − *TS*, that is, when the energy saved by ordering beats the entropy lost, and the entropy debt is always paid by the surroundings. Snowflakes, crystals, cells and cities all obey it. Life runs on a steady supply of low-entropy sunlight: Earth sends back to space roughly 20 infrared photons for each visible photon it receives (Schrödinger's "negative entropy", 1944). *(Established physics.)* The idea that matter self-organises *in order to* dissipate energy faster ("dissipative adaptation", England 2015) is **speculative**.

**Information is physical.** Landauer (1961): erasing one bit of memory must release at least *kT* ln 2 of heat, 2.9 × 10⁻²¹ joules at room temperature. Bérut and colleagues measured this limit with a single bead in 2012 (Nature 483, 187). This is why Maxwell's demon cannot beat the second law: it has to erase its memory. *(Established physics.)*

## Part 3. Structure, position, movement and the observer

### E7. Entropy depends on what the observer can resolve

![Left: entropy against time for the same simulated gas, seen through grids of 2×2, 4×4, 8×8, 16×16 and 48×48 cells. Coarser grids reach their maximum quickly; the 48×48 observer, who sees each particle in its own cell, sees no change at all. Right: text box: the Sackur–Tetrode formula predicts 154.846 J/(mol·K) for argon at 25 °C and 1 bar; the measured value is 154.846 ± 0.003.](/n-prime/time-entropy/te06_observer.jpg)

**What you see.** The same 144-particle gas from E1, watched by five observers who can resolve 2 × 2 up to 48 × 48 cells.

**What to notice.** Each observer sees a different entropy and a different moment when "the gas has spread out". The observer fine enough to see every particle separately sees **no change at all**. That is Liouville's theorem: the exact, fine-grained entropy of an isolated system never changes; only the coarse-grained one grows. So entropy is about *what you can tell apart*, not just about the gas. Jaynes made this precise (1957, 1992), including the Gibbs paradox: mixing two gases raises entropy only if you can tell them apart. *(Established physics.)*

**But there is a floor.** Entropy counts cells in *phase space*, the space of positions and momenta (movements) together. Quantum mechanics fixes the smallest meaningful cell: Planck's constant *h* per pair of position and momentum. With that cell, the Sackur–Tetrode formula (1912) predicts the absolute entropy of argon gas at 25 °C and 1 bar as **154.846 J/(mol·K)**; the internationally agreed measured value is **154.846 ± 0.003** (CODATA). Position, movement and the quantum together set how much structure a piece of matter can carry. *(Established physics.)*

**How this answers "how does structure relate to position, movement, time and observation".** Structure is a restriction on where things are and how they move (a crystal fixes positions, a laser fixes momenta). Entropy measures how much is left unrestricted at the resolution you are using, down to the quantum cell *h*. Time enters because chaotic motion moves information about the structure into finer and finer detail (E1); a coarse observer sees it vanish, a perfect one would not.

## Part 4. Why looking changes the quantum world

### E8. Observation is not about humans

![Left: coherence of a qubit (1 means full superposition) against time when it interacts with 1, 2, 4, 8 or 32 other particles. With 1 partner, coherence falls and fully returns again and again; with 2 or 4 it returns partly; with 32 it drops to zero almost at once and never comes back. Right: how much you learn about the qubit by looking at more and more of 50 environment particles: the curve rises quickly to 1 bit and stays flat (a plateau) until almost all are included.](/n-prime/time-entropy/te07_decoherence.jpg)

**What you see.** A qubit in a superposition (both 0 and 1) that bumps into other particles. Each bump leaves a slight record of "0 or 1" in the partner.

**What to notice.**
- With **1** partner the superposition comes back again and again: the interaction is reversible. With 4 partners the best return after time 10 is 67%, with 8 only 17%, with 32 **zero**. Nothing "collapsed"; the information spread into too many places to bring back. That is decoherence (Zeh 1970; Zurek 1981; Joos and Zeh 1985). *(Established physics.)*
- **Quantum Darwinism** (Zurek 2003–2009): once many particles hold a record, looking at a few of them already tells you the answer. With faint records you need about 10 of the 50; with clear ones, 2. This is why everyone who looks at a chair agrees where it is: they read different photons, all carrying the same copy. *(Established physics.)*

**So why does observation change the quantum world?** Because to learn anything about a system, something must interact with it, and an interaction that leaves a record correlates (entangles) the system with the recorder. Nothing about humans is needed: an air molecule, a photon of sunlight or a cosmic-ray muon does it. Nihal's point is exactly right: if only human observation mattered, the universe would have been "unobserved" for 13.8 billion years. In fact it has been measuring itself all along, and every experiment agrees.

**The evidence.**
- Interference of C₇₀ fullerene molecules disappears smoothly as gas is let into the chamber: each collision is an "observation" (Hornberger et al. 2003, Physical Review Letters 90, 160401), and also when the molecules are heated enough to emit light (Hackermüller et al. 2004, Nature 427, 711).
- Decoherence of a small "Schrödinger cat" of photons in a cavity was watched as it happened (Brune et al. 1996, Physical Review Letters 77, 4887; Nobel Prize 2012 for Haroche).

### E9. The limits of looking

![Left: a quarter circle: interference visibility V against which-path knowledge D, with the allowed region inside V² + D² ≤ 1. Middle: visibility left after N collisions when each removes 0.01 or 0.001 of the coherence: it falls to almost zero after a few hundred or a few thousand hits. Right: the running average of many measurements of a qubit whose true value is 0.6: strong measurements settle fast; weak ones, which keep 61% or 98% of the coherence each time, need many more but get there.](/n-prime/time-entropy/te08_measurement.jpg)

**What to notice.**
- **Knowing costs waviness.** In a two-path experiment, how well you can know the path (*D*) and how clear the interference is (*V*) obey *V*² + *D*² ≤ 1 (Englert 1996; measured by Dürr, Nonn and Rempe 1998, Nature 395, 33). Any record of the path, by anything, removes interference in exactly this amount. *(Established physics.)*
- **Big things are hit all the time.** A dust grain one micrometre across is struck by about 10¹⁶ air molecules per second; even in deep space it is hit by CMB photons. Each hit leaks a little coherence, so the superpositions of everyday objects disappear in far less than a billionth of a second. That, not consciousness, is why the world we see looks classical. *(Established physics: Joos and Zeh 1985 give the rates.)*
- **Gentle looking.** A weak measurement disturbs the system very little but tells you very little each time. Averaging many of them on identical systems recovers the true value (here 0.60 from strong and medium, 0.585 ± 0.011 from the weakest after 200,000 tries). Kocsis et al. (2011, Science 332, 1170) used this to map the *average* paths of single photons through a double slit without destroying the interference. *(Established physics.)*

**What are the limits?**
- **Uncertainty.** Position and momentum cannot both be sharp: Δ*x* · Δ*p* ≥ ħ/2 (Kennard 1927). This is a property of the state, not just of clumsy instruments. *(Proven within quantum mechanics; established physics.)* How much a measurement must *disturb* is a separate, subtler limit (Ozawa 2003; tested by Erhart et al. 2012, Nature Physics 8, 185).
- **Precision limits.** With *N* independent probes, precision improves like 1/√*N* (the standard quantum limit); entangled or squeezed probes can reach 1/*N* (the Heisenberg limit). LIGO uses squeezed light to beat the first limit (Tse et al. 2019, Physical Review Letters 123, 231107). *(Established physics.)*
- **Below the limits, how do we know anything?** Four ways, all used today: (1) statistics over many identical copies (quantum state tomography rebuilds the full state); (2) weak and non-demolition measurements; (3) interaction-free measurements, which detect an object by the interference it *would* spoil (Elitzur and Vaidman 1993); (4) experiments that rule whole classes of hidden pictures out, most famously the loophole-free Bell tests of 2015 (Hensen et al., Nature 526, 682; Nobel Prize 2022), which show that no local hidden variables can explain the results. We cannot see "under" the quantum state with any known experiment; what lies below the Planck length (1.6 × 10⁻³⁵ m) is **speculative**.

**What is still open (interpretation, not established).** Decoherence explains why we never see superpositions of big things. It does not by itself say why one particular outcome occurs. The main answers: Copenhagen (the question is not physical), many-worlds (every outcome happens; Everett 1957), pilot waves (particles always have positions; Bohm 1952), relational and QBist views (outcomes are relative to the observer's information), and objective collapse (a new physical process; Ghirardi, Rimini and Weber 1986; Diósi and Penrose). The last is testable: the simplest Diósi–Penrose version was ruled out by an underground radiation experiment (Donadi et al. 2021, Nature Physics 17, 74). All give the same predictions for every experiment done so far. **Label: interpretation.**

**Is entropy observer-dependent in quantum physics?** Yes, in the same sense as E7: a system's entropy depends on what part of the world you include. A qubit entangled with its environment has 1 bit of entropy on its own, while the qubit plus environment together have zero. An accelerating observer sees empty space as warm (the Unruh effect, *established theory, not yet directly measured*), and a black hole has entropy equal to a quarter of its horizon area in Planck units (Bekenstein 1973, Hawking 1975; *established theory*, consistent with the area increase seen in the gravitational-wave event GW150914). The idea that time itself *emerges* from entropy or entanglement (Rovelli and Connes's thermal time 1994; Page and Wootters 1983; Verlinde's entropic gravity 2011) is **speculative**.

## Part 5. At what scale does something new appear?

### E10. Emergence sharpens with numbers

![Left: on a log-log chart, the chance that a snapshot of N particles is at least 10% lopsided: about 0.75 for N = 10, 0.057 for N = 100, 9 in a million for N = 500 and 3.5 × 10⁻¹⁹ for N = 2000. A note says the time to see all N on one side again is about 2^N steps. Right: average magnetisation against temperature for magnets of 16, 64, 256 and 1024 spins: the drop near the critical temperature 2.27 gets steeper and steeper as the magnet grows.](/n-prime/time-entropy/te09_emergence.jpg)

**What you see.** Two exact calculations of how "new" behaviour depends on the number of parts *N*.

**What to notice.**
- **Irreversibility has no threshold.** For *N* particles in two halves, the chance of seeing a 10% imbalance is 75% for *N* = 10, 5.7% for *N* = 100, 2.7 × 10⁻¹⁰ for *N* = 1000. The time to wait for all of them to gather on one side again is about 2^*N* steps: 10³⁰ steps for 100 particles, 10^(1.8 × 10²³) for a mole. *(Proven: exact binomial counts; Kac's recurrence result.)*
- **Phase transitions need infinity, practically need hundreds.** The sudden loss of magnetism at 2.269 is mathematically sharp only for an infinite magnet (Lee and Yang 1952: a finite system's properties are smooth). 16 spins show a gentle slope; 1,024 spins already show a steep drop. *(Proven: Onsager, Lee–Yang; the simulation shows the approach.)*

**So, at what scale and from what initial conditions?** Nihal's observation is right that nobody can name one universal number, and these figures show why: emergence is not a switch but a sharpening, and the useful scale depends on how precise you need to be. Fluctuations shrink like 1/√*N*: about 10% at 100 parts, 1% at 10,000, 10⁻¹² at a mole. For a *given* property you can compute the crossover, as here. For equilibrium properties the initial conditions do not matter (almost every start leads to the same state; this is typicality). For history, memory and the arrow of time they matter completely (the Past Hypothesis). Where the theory runs out is emergence in biology, brains and societies, where nobody yet has the equivalent of the Ising model's exact solution (Anderson's "More is different", 1972). That part is **open**.

## Part 6. Where the primes genuinely enter

### E11. The primon gas: primes as particles

![Left: energy and entropy of the primon gas against temperature, for bosons (orange) and fermions (blue), all rising steeply toward a red wall at temperature 1. Middle: bars of the probability of each microstate n from 1 to 40 at temperature 1/2, simulated, matching dots of the exact formula n^−2 / ζ(2); prime n are green bars, composite n grey. Right: a text box explaining the model.](/n-prime/time-entropy/te10_primon_gas.jpg)

**What you see.** A gas with one kind of particle for each prime *p*, of energy ln *p* (Julia 1990; Spector 1990). A state with particles *p*₁, *p*₂, … is the integer *n* = *p*₁*p*₂…, with energy ln *n*. Because every integer is a unique product of primes, the partition function (the sum over all states that gives all of thermodynamics) is exactly Σ *n*^(−β) = ζ(β), the Riemann zeta function, at inverse temperature β.

**What to notice.**
- **A temperature wall.** ζ(β) blows up at β = 1, so the gas can never be heated past temperature 1: energy and entropy both go to infinity first. This is a Hagedorn temperature, the same feature string theory predicts for strings. Near the wall, energy × (β − 1) → 1; we get 0.9885 at β = 1.02. *(Proven.)*
- **Microstates are integers.** Drawing 200,000 random states at temperature 1/2, the integer 1 (empty gas) appears 60.8% of the time, as the formula 1/ζ(2) = 6/π² predicts, and every *n* up to 40 matches its exact probability to within 0.002. The average energy is 0.5717 against the exact −ζ′(2)/ζ(2) = 0.5700. *(Proven formula, checked by simulation.)*
- **Fermions and the Möbius function.** If no two particles may share a prime (fermions), the states are the squarefree integers, the partition function is ζ(β)/ζ(2β), and counting states with a sign (−1)^(number of particles) gives the Möbius function μ(*n*) and 1/ζ(β). *(Proven.)* Bost and Connes (1995) built a related quantum system whose phase transition at β = 1 breaks a symmetry tied to the deepest part of prime number theory (class field theory). *(Proven mathematics; model physics.)*

**Honest status.** No real material is known to be a primon gas. **Model.** The closest experiment: Cassettari, Mussardo and Trombettoni (2023, PNAS Nexus 2, pgac279) shaped laser light so that a trapped particle's first 15 energy levels would be the first 15 primes (about 6% error); atoms have not yet been loaded into it.

### E12. The entropy of the primes themselves

![Left: entropy in bits of the gap from a prime to the next, against the height 10^k from 10⁴ to 10¹⁸: the actual primes lie just below a "random gaps" curve and almost on the Hardy–Littlewood model curve. Right: the difference "random minus actual" (order per gap in bits), flat near 0.083 from 10⁶ to 10¹² then rising to 0.0851 at 10¹⁸; the Hardy–Littlewood prediction rises from 0.066 to 0.083 below it; a dotted line at 0.1004 marks the limit if Hardy–Littlewood holds; a grey curve, the memory of last digits, falls from 0.12 to 0.008.](/n-prime/time-entropy/te11_prime_entropy.jpg)

**What you see.** For windows starting at 10⁴, 10⁵, … 10¹⁸ (up to a billion integers each, every number tested exactly, 24 million gaps at 10¹⁸), the Shannon entropy of the gap between consecutive primes, compared with two models: random gaps with the same average (no structure), and the Hardy–Littlewood model, in which a gap *g* is more likely when *g* is divisible by 3, 5, 7, … by the factor ∏ (*p* − 1)/(*p* − 2).

**What to notice.**
- **Prime gaps are less surprising than random gaps.** At 10¹⁸ the actual entropy is 5.695 bits, random gaps of the same average give 5.781, and the Hardy–Littlewood model gives 5.698. The primes carry **0.085 bits of order per gap** compared with randomness, and the Hardy–Littlewood model explains 97% of it at 10¹⁸ (85% at 10⁶). *(Measured exactly; the model is a conjecture.)*
- **A limit we can compute.** If the Hardy–Littlewood model is right, the order per gap must approach a constant as the primes thin out. We derived it as a sum over primes:

  D = Σ over primes *p* ≥ 3 of [ (1/(*p*−1)) log₂(*p*/(*p*−1)) + ((*p*−2)/(*p*−1)) log₂(*p*(*p*−2)/(*p*−1)²) ] = **0.1004119 bits** (0.0696002 nats),

  summed over all 5,761,454 primes below 10⁸ (the rest add less than 10⁻⁹). It is the average of *s* log₂ *s* over even gaps, where *s* is the Hardy–Littlewood factor scaled to average 1. **D was found first by J. C. Kerr, ["The entropy deficit of prime gaps"](https://doi.org/10.5281/zenodo.24866487), Zenodo, 5 December 2026**: his κ − ln 2 equals D to 13 digits. Our computation is an independent rediscovery and a check up to 10¹⁸. *(The sum is exact; that the primes reach it is a conjecture.)*
- **Something unexpected.** The measured order per gap sits almost perfectly flat at 0.083 bits from 10⁶ to 10¹², while the model's prediction keeps rising, then starts to climb itself (0.0835 at 10¹³, 0.0851 at 10¹⁸) with the gap to the model shrinking from 0.013 to 0.002 bits. So the data are consistent with a very slow approach to D, with corrections that shrink like 1/ln *x*, but they do not prove it. We flag the long flat stretch as an open observation.
- **The last digit remembers, less and less.** A prime ending in 1 is less likely to be followed by one ending in 1 (Lemke Oliver and Soundararajan 2016). In bits, that memory is 0.12 at 10⁴ and 0.008 at 10¹⁸, shrinking steadily, as their Hardy–Littlewood-based conjecture predicts.

**Why it matters.** This turns "the primes look random but are not" into a number with units: how many bits of order per prime gap. It is a genuine prime-based entropy, computed from the primes themselves rather than borrowed from physics.

## What was new or unexpected

Nihal asked to flag anything new, prime-related or not.

1. **Constant D = 0.1004119 bits per prime gap** (E12): the information the Hardy–Littlewood structure puts into each gap, as an explicit sum over primes. Found first by J. C. Kerr, ["The entropy deficit of prime gaps"](https://doi.org/10.5281/zenodo.24866487), Zenodo, 5 December 2026 (his κ − ln 2); our result is an independent rediscovery.
2. **A long plateau** in the measured order of prime gaps, flat at 0.083 bits from 10⁶ to 10¹², then rising. *(Observation; cause open.)*
3. **Un-scrambling time is arithmetic, not size** (E3): a 199 × 199 picture returns in 11 steps, a 257 × 257 one in 258. Known to mathematicians (Dyson and Falk 1992) but rarely shown as a physical recurrence time. *(Proven, known.)*
4. **The cost of reversing time, in digits** (E1): about 0.74 extra correct decimal digits per particle for every unit of time you want to undo, in this gas. *(Established physics, measured here.)*

No genuinely new physics outside the primes turned up, and we say so plainly.

## Sources

Boltzmann 1877; Loschmidt 1876; Poincaré 1890; Zermelo 1896; Sackur 1911 and Tetrode 1912; Szilard 1929; Schrödinger, *What is Life?* 1944; Onsager 1944; Shannon 1948; Lee and Yang 1952; Bohm 1952; Everett 1957; Jaynes 1957 and 1992; Wall 1960 (American Mathematical Monthly 67, 525); Landauer 1961; Zeh 1970; Anderson 1972 (Science 177, 393); Bekenstein 1973; Hawking 1975; Hannay and Berry 1980; Zurek 1981 and 2003 (Reviews of Modern Physics 75, 715); Page and Wootters 1983; Joos and Zeh 1985; Ghirardi, Rimini and Weber 1986; Julia 1990; Spector 1990 (Communications in Mathematical Physics 127, 239); Dyson and Falk 1992 (American Mathematical Monthly 99, 603); Levesque and Verlet 1993 (Journal of Statistical Physics 72, 519); Elitzur and Vaidman 1993; Connes and Rovelli 1994; Bost and Connes 1995 (Selecta Mathematica 1, 411); Englert 1996; Brune et al. 1996; Jarzynski 1997; Dürr, Nonn and Rempe 1998; Crooks 1999; Albert, *Time and Chance* 2000; Wang et al. 2002; Liphardt et al. 2002 (Science 296, 1832); Hornberger et al. 2003; Ozawa 2003; Hackermüller et al. 2004; Collin et al. 2005 (Nature 437, 231); Verlinde 2011; Kocsis et al. 2011; Bérut et al. 2012; Erhart et al. 2012; England 2015; Hensen et al. 2015; Lemke Oliver and Soundararajan 2016 (PNAS 113, E4446); Tse et al. 2019; Isi et al. 2021 (Physical Review Letters 127, 011103); Donadi et al. 2021; Cassettari, Mussardo and Trombettoni 2023 (PNAS Nexus 2, pgac279); CODATA Key Values for Thermodynamics (argon, 154.846 ± 0.003 J/(mol·K)).
