---
title: "Primes in nature"
summary: "Phase 7: can nature derive the primes? Cicadas, living clocks, interfering waves, crystals and quantum chaos, each modelled, reverse-engineered into the function it really computes, and drawn where it fails. Then the reverse question: where do primes do real physical work, in networks, neural wiring, concert-hall diffusers, telescopes, radar and 4G/5G phones? Plus N6 (adopted), a literature check, the unexpected findings, and the paper (v1.0, PDF and LaTeX source)."
status: In progress
order: 7.5
theme: primes
date: 2026-12-06T23:59:00-05:00
updated: 2026-12-07T18:35:00-05:00
links:
  - { label: "Paper v1.1 (PDF)", href: "/downloads/science/n-prime/Primes-in-Nature-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Primes-in-Nature-Paper-v1.1-source.tar.gz" }
  - { label: "Cite this paper (Publications)", href: "/publications/" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/NATURE.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/nature/results.json" }
  - { label: "New equations (N1–N5)", href: "/n-prime/equations/" }
  - { label: "Constants and primes (phase 6)", href: "/n-prime/constants/" }
parts:
  - { name: "Five natural systems modelled and reverse-engineered", done: true }
  - { name: "Fault line measured for each", done: true }
  - { name: "Candidate N6 (Bragg-spectral detector)", done: true }
  - { name: "Where primes do physical work: networks, neural wiring, diffusers, telescopes", done: true }
  - { name: "Dark energy and LHC: honest check", done: true }
  - { name: "N6 adopted by the Principal Investigator", done: true }
  - { name: "Literature check of the fitted laws", done: true }
  - { name: "More primes at work: radar, codes, 4G/5G", done: true }
  - { name: "Clock-sieve plateau explained", done: true }
  - { name: "Paper v1.0 (arXiv-ready LaTeX)", done: true }
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
versions:
  - version: "1.1"
    time: 2026-12-07T18:35:00-05:00
    pdf: /downloads/science/n-prime/Primes-in-Nature-Paper-v1.1.pdf
    changes:
      - "Clock-sieve fault law re-measured over 30 seeds: n* ≈ 2.5 σ^−0.82 (exponent −0.8 ± 0.2; the single seeded run gave 2.15). The bandwidth statement now separates the windowed ranking criterion (T ≳ 4.9x) from the plain threshold (first error at T/3.4–T/3.9), with the scatter of the six windows stated. All other numbers recomputed with independent code and unchanged. Part of the verification pass of 7 December 2026 (see /n-prime/verification-applied/)."
      - "PDF SHA-256 5740842587018a3118d7347c08c50f5772afc3ac301f138da49130e4e6b4b993"
      - "Source bundle SHA-256 f8f397cdd05d26fcccd0a860dd701b25333cd4f63906ffc63c29fbf4add62951"
  - version: "1.0"
    time: 2026-12-07T15:44:00-05:00
    pdf: /downloads/science/n-prime/Primes-in-Nature-Paper-v1.1.pdf
    changes:
      - "Paper v1.0: Primes in nature are a sieve or a resonance: fault lines of natural prime detectors, the drifting clock sieve, and where primes do physical work. 11 pages, 4 figures. Suggested arXiv math.NT, cross-lists nlin.CD and eess.SP."
      - "PDF SHA-256 bd7cdefbf358576834b44a6b31b99623f68c8871bc93525e81cd3e914ecd8808"
      - "Source bundle SHA-256 4e34e0b80fcdeaa5f0cc4a40aec455797ff3be5b3b742702c89409e39e7feff8"
---
**Phase 7 of N Prime.** Nihal Sulaiman, Principal Investigator. First version 6 December 2026; round 2 (literature check, radar, codes and phone signals; N6 adopted) 7 December 2026.

**Why this phase.** The candidate equations N1 to N5 turned out to be close relatives of equations that already exist. So this phase starts somewhere else: not from formulas, but from nature. Many systems are said to "know" the primes. If we build a faithful model of each one and read off what it is really computing, do we get a new way to derive the primes? And, turning it around: if the primes have no physical meaning, what are they for? Where does a real system work *better because it is built from primes*?

**The short answer.**

1. **Nature re-invents two old tricks, and only two.** Every natural system we modelled is either a *sieve* (it filters out multiples, like Eratosthenes around 240 BC) or a *resonance* (it uses the zeros of the zeta function, like Riemann in 1859). We found no third mechanism.
2. **Each one breaks at a size we can predict**, and the breaking points follow simple laws.
3. **The primes are hidden in exact positions, not in statistics.** A random spectrum with the same statistics as the zeta zeros finds no primes at all.
4. **Primes do real work in engineered systems.** A concert-hall diffuser and an X-ray telescope mask built from primes work perfectly; the same design with a non-prime size fails. Prime-built networks are very stable, but a random network is almost as good.
5. **N6, now adopted**, uses both tricks together and doubles the range of the resonance trick alone. It is made of known parts and labelled as such.
6. **Something unexpected, not about primes:** a deep network learns nothing until it has exactly enough layers for the signal to cross it, then switches on in a single layer. The switch-on size can be computed before training.

**The paper (7 December).** This study is written up as an arXiv-ready paper, *Primes in nature are a sieve or a resonance: fault lines of natural prime detectors, the drifting clock sieve, and where primes do physical work* (v1.0, 11 pages): [PDF](/downloads/science/n-prime/Primes-in-Nature-Paper-v1.0.pdf) · [LaTeX source](/downloads/science/n-prime/Primes-in-Nature-Paper-v1.0-source.tar.gz) · [cite](/publications/). It credits Ebrahem (2026) for the random-spectrum test and the ranking law, and claims as new only the clock-sieve law and its decorrelation, the separation law T* ≈ 4.9 x, and the N6 normalisation. Status: draft.

**Round 2 (7 December).** We checked every law on this page against published work. One study came very close to ours: a preprint by Ebrahem posted on 25 November 2026 ran the same "random spectrum finds nothing" test as X5 and found the same resonance law as X6 (ranking form). We credit it; those two parts are replications. Three more places where primes do engineering work are added: radar, error-correcting codes and 4G/5G phones.

## Start here: words used on this page

- **Sieve** (rhythm): cross out every multiple of 2, then of 3, then of 5... whatever survives is prime.
- **Resonance** (frequency): the zeta zeros act like the notes of a drum. Play them all together and the sound spikes exactly at the primes.

- **Sieve:** a filter that crosses out every multiple of 2, 3, 5 and so on. What is left is prime.
- **Resonance / spectrum:** the set of frequencies a system rings at. The zeros of the Riemann zeta function behave like the frequencies of a drum whose "sound" is the primes.
- **Fault line:** the size of number where a method first gives a wrong answer.
- **Precision:** pick as many numbers as there are primes; the share of your picks that really are prime. 1 is perfect.
- **Proven / exact / empirical / known:** proven = follows from a published theorem; exact = computed with no error over the stated range; empirical = measured, could change elsewhere; known = already in the literature, we only measure it.

**The colour key** (all figures). Cream is the truth or the prime-built design. **Blue**, **green** and **orange** are the alternatives or settings being compared. **Red** marks failure.

## The scorecard

| | System | What it really computes | Breaks at | Status |
|---|---|---|---|---|
| X1 | Cicada broods and predators | a sieve by the predators' cycle lengths | (next prime above the longest predator cycle)², e.g. 49 | known (Goles et al. 2001) |
| X2 | Living clocks | a sieve in time | n ≈ 2.1 · σ^−0.82 for clock jitter σ | new model, empirical law |
| X3 | Interfering waves | a divisibility test | needs about 0.81 · N^0.27 pulses | known (NMR, cold atoms 2007–08), law measured |
| X4 | Crystal diffraction | "no factor up to Q" | the square of the next prime after Q | known (Hardy 1921; Torquato et al. 2018) |
| X5 | Quantum chaos | the zeta zeros as resonances | only the exact zeros work | known (Riemann 1859; Berry–Keating 1999); surrogate test also in Ebrahem 2026 |
| X6 | How many resonances? | — | every neighbour apart: T ≈ 4.9 · x; ranking only: T ≈ 2.1 · 2πx / ln x | ranking law found first by Ebrahem 2026 |
| **N6** | Crystal + resonance together | sieve by primes ≤ Q, then the zeros | **exact below 3,061** with 5,000 zeros (zeros alone: 1,428) | **adopted**; empirical, known parts |

## Part A. Does nature derive the primes?

### X1. Cicadas

![Left: a bar chart for brood cycles 2 to 121 years; composite cycles have tall blue bars of extra predator meetings, prime cycles sit at zero as cream dots. Right: lines for predators with cycles up to 2, 3, 5, 7 and 13 years show the share of safe cycles that are prime, starting at 1 and falling below 0.4 by a million](/n-prime/nature/n01_cicadas.jpg)

**What you see.** Periodical cicadas come out every 13 or 17 years, both prime. The popular explanation: a prime cycle rarely lines up with a predator's cycle. Left: how many extra predator meetings a brood with cycle c suffers if predators exist with every cycle from 2 to c − 1. Right: what happens with real predators, whose cycles are short.

**What to notice.** On the left, only prime cycles score zero. This is exact for every c: the score is Pillai's gcd-sum (1933) minus 2c − 1. On the right, with predators of cycles up to 5 years, the first "safe" non-prime cycle is 49 = 7², and in the window 40 to 80 years the winners include 49 and 77.

**Why it matters.** The cicada model is a sieve. It can only rule out numbers that share a factor with some predator. With short predator cycles it finds "no small factor", which is not the same as prime.

**Where it breaks.** At the square of the first prime longer than any predator's cycle.

### X2. Living clocks

![Left: share of wrong calls against time on log scales; perfect clocks stay at zero, clocks with jitter from 0.03 to 0.001 stay correct until 46, 61, 313 and 587, then jump to about 10 to 30 percent. Right: first error against jitter on log scales, red dots near a falling line](/n-prime/nature/n02_clocks.jpg)

**What you see.** A simple living system that finds primes: start with silence. Whenever a moment passes with no clock ticking, a new clock is born that ticks with that period. With perfect clocks, clocks are born exactly at 2, 3, 5, 7, 11 and so on. Real biological clocks drift a little each tick (jitter σ).

**What to notice.** Perfect clocks are exact to a million. With 0.1% jitter the first mistake comes at 587. The law is roughly 2 ÷ σ: a clock with a long period drifts by more than half a step in a single tick.

**Why it matters.** Animal timing errors grow with the interval being timed, typically by 5–20%. A real organism could not "count" primes much past 10 this way.

**Unexpected.** Once it breaks, the error share settles at 12–15% whatever the jitter. We do not yet know why.

### X3. Interfering waves

![Left: interference amplitude for odd trial factors of 1,000,003; with 3 terms many red lines reach 0.8 to 1, with 24 terms all blue lines stay below 0.6. Right: share of primes wrongly called composite against the number of terms, one curve per size from a thousand to a hundred million, each dropping to zero further right](/n-prime/nature/n03_interference.jpg)

**What you see.** Physicists have factored numbers with light pulses and atoms: a wave sum (a Gauss sum) reaches full strength only at a true factor. Left: for the prime 1,000,003, nothing should reach full strength. With 3 pulses many "ghost factors" do; with 24 pulses none do.

**What to notice.** The number of pulses needed grows with the size of the number: 4 near a thousand, 96 near a hundred million, about 0.81 · N^0.27.

**Where it breaks.** Any fixed experiment fails beyond some size. It is still trial division, done with waves.

### X4. Crystals

![Top: two reconstructed signals for n from 900 to 1300; the blue one with peaks up to 1000 has a spike at every prime; the orange one with peaks up to 30 also spikes at 1147 and 1271, marked with red triangles. Bottom: precision rising from 0.27 to 0.99 as the largest peak grows from 2 to 1000](/n-prime/nature/n04_crystal.jpg)

**What you see.** In 2018 Torquato and colleagues shone a virtual X-ray through the primes and found sharp Bragg peaks, like a crystal. Hardy's 1921 formula says how to rebuild the primes from those peaks. We rebuild them using only peaks up to a size Q.

**What to notice.** With Q = 30, the rebuilt crystal calls 1,147 = 31 × 37 and 1,271 = 31 × 41 prime (red triangles). The first false prime for each Q is the square of the next prime: 9, 49, 121, 961, 3,721, 10,201.

**Why it matters.** The crystal peaks are a sieve written as waves. They can never see past the next prime's square.

### X5. Quantum chaos

![Four stacked panels from x = 0 to 60. Top, using the true zeta zeros: a flat line with a sharp spike at every prime power. Below, a random-matrix spectrum, the zeros with shuffled spacings, and random uncorrelated levels: all three are dense noise with no spikes at the primes](/n-prime/nature/n05_spectra.jpg)

**What you see.** The zeta zeros are spaced like the energy levels of a chaotic quantum system (heavy nuclei, chaotic billiards). This is the famous Montgomery–Odlyzko link, and it is why physicists hunt for a "prime Hamiltonian" (Berry–Keating, Bender–Brody–Müller, Mussardo's prime potential). Here we feed 5,000 resonances into Riemann's formula and look for the primes.

**What to notice.** The true zeros give a spike at every prime power, exactly, up to 600. A random-matrix spectrum with the *same statistics* gives pure noise: precision 0.26, the same as guessing.

**Why it matters.** Any physical system whose levels merely *look* like the zeta zeros will not produce primes. It would need the exact zeros, which no known system has.

![Precision and AUC against measurement error per resonance; both stay at 1 up to one percent of the spacing, 0.99 at three percent, 0.94 at ten percent, and drop to 0.48 at thirty percent, near the red random-matrix line](/n-prime/nature/n06_precision.jpg)

**How precise?** Each zero can be off by up to 3% of the gap between zeros and the primes up to 600 still come out. At 30% they are lost.

### X6. How many resonances do you need?

![Left: precision against the number of zeros used, one curve per size of number, larger numbers needing more zeros. Right: highest zero needed against size on log scales; red dots follow a straight line with slope 1](/n-prime/nature/n07_bandwidth.jpg)

**What to notice.** There are two answers, depending on how strict you are. To tell *every* prime apart from its neighbours near x (red dots) you need zeros up to about 4.9 × x, which is about 0.8 · x ln x zeros, more work than simply sieving. Just to *rank* primes above other numbers on average (blue squares) needs less: about 2.1 × 2πx / ln x. Ebrahem (2026) found the same ranking law with constant 1.03; ours is twice that because our smooth window uses only about half of the zeros' range. Either way, this is the deep reason the resonance route cannot beat a sieve: it is a version of the uncertainty principle.

### N6. Using both tricks together

![Share of numbers called wrongly against n on log scales: the zeros alone stay error-free until 1,428; N6 with Q from 7 to 97 stays error-free until 3,061; a dashed line marks T/4](/n-prime/nature/n08_bragg_spectral.jpg)

**The candidate.** N6(n) = [n has no prime factor ≤ Q] × (normalised zero sum at n). Call n prime when N6(n) > ½. The crystal half throws away everything with a small factor at no cost; the resonance half judges what is left. A prime scores about 1, a prime power p^k about 1/k, everything else about 0.

**What to notice.** With 5,000 zeros, the zeros alone are exact below 1,428 (close to the predicted T/4 = 1,362). N6 is exact below **3,061**, for any Q from 7 up.

**Status.** **Adopted** by the Principal Investigator on 7 December 2026. Empirical. It is Riemann's explicit formula with a smooth window and a wheel, both known. What is ours is the normalisation (a prime scores about 1, a prime power p^k about 1/k) and the measurement.

## Part B. Where primes do real physical work

### X7. The most stable networks

![Four panels for networks of 12,180 nodes with about 6 links each. Top left: spectral gap bars, highest for scale-free, prime and random graphs, tiny for crystal, small-world and cosmic-web. Top right: synchronisation difficulty on a log scale, lowest for prime, random and scale-free, highest for cosmic-web. Bottom left: largest connected piece as nodes are removed; scale-free collapses fastest under attack. Bottom right: eigenvalue histograms of the prime graph and a random graph, both inside the red Ramanujan bound](/n-prime/nature/n09_networks.jpg)

**What you see.** Lubotzky, Phillips and Sarnak (1988) built networks out of primes (using the ways to write a prime as a sum of four squares). They are *Ramanujan graphs*: proven to be as well-connected as any network with that many links can be. We compare one with 12,180 nodes against a random network, a crystal lattice, a small-world network, a scale-free network (like the internet or the brain's hubs) and a stand-in for the cosmic web (points along random filaments).

**What to notice.** The prime network spreads disturbances 21 times faster than the crystal, synchronises 24 times more easily, and survives attacks. But a random network is almost exactly as good (gap 0.254 vs 0.260). The scale-free network has a slightly bigger gap but collapses when its hubs are attacked.

**Why it matters.** For networks, what the primes give you is a *guarantee*, a proof that this exact network is optimal, not a better average. That is why prime-built expanders are used in error-correcting codes and quantum codes.

### X8. Neural wiring

![Test accuracy against number of sparse layers. Random wiring jumps from 8 percent to 97 percent at 3 layers, the prime graph at 4 layers, small-world at 8 layers; local wiring stays at 8 percent](/n-prime/nature/n10_neural.jpg)

**What you see.** A network of 2,184 neurons, each wired to 6 others, learning handwritten digits. The input enters on one side; the answer is read from the 64 neurons farthest away.

**What to notice.** Nothing is learned until there are enough layers for the signal to cross the network; then accuracy jumps from chance to 97% in a single layer. Random wiring crosses in 3 hops, the prime graph in 4, small-world in 7 (it switches on at 8 layers), local wiring needs 348 and never gets there. Expander wiring for neural nets is already known (Deep Expander Networks, 2018).

### X9. Concert-hall diffusers

![Left: energy per diffraction lobe for 13, 12 and 16 wells; 13 wells is flat at exactly 1, 12 and 16 wells jump between 0 and 2. Right: worst-case diffusion coefficient for 5 to 31 wells; prime numbers of wells reach 1, composites stay near 0, random depths average 0.5](/n-prime/nature/n11_diffuser.jpg)

**What you see.** Manfred Schroeder (1975) designed wall panels for concert halls with wells of depth n² mod p. They scatter sound evenly in every direction.

**What to notice.** With a prime number of wells, every direction gets exactly the same energy, at every frequency below the critical one. With 12 or 16 wells some directions get nothing and the panel acts like a flat mirror at some frequencies. This is a Gauss sum: its size is exactly √p only when p is prime.

**Why it matters.** Here primality is essential, and it has a physical meaning you can hear.

### X11. Radar and sonar

![Top row: three dot patterns of 30 time slots by 30 frequencies: a scattered prime-built pattern, a random pattern, and a straight diagonal sweep. Bottom row: their echo-ambiguity maps; the prime pattern shows only single overlaps around one bright centre, the random one has several brighter spots, the sweep has a bright diagonal ridge](/n-prime/nature/n13_costas.jpg)

**What you see.** A radar or sonar hops between frequencies over time. When an echo comes back shifted in time (distance) and in frequency (Doppler, speed), the receiver must not confuse it with another shift. Costas (1984) asked for hopping patterns where every shift overlaps the original in at most one dot. Welch's recipe builds one from a *primitive root modulo a prime*: here g^i mod 31.

**What to notice.** The prime-built pattern never overlaps itself in more than 1 dot. A random pattern overlaps in up to 4 (3.9 on average), and a straight sweep in 29 (it cannot tell distance from speed). Patterns like this are very rare by chance: only 0.05% of random patterns of size 10, and 0.005% of size 12, have the property. The prime recipe gives one instantly for every prime.

### X12. Error-correcting codes on prime graphs

![Left: bars of minimum distance, 8 and 9 for the prime graphs and 3 for random graphs of the same size. Right: share of messages fully recovered against share of bits erased; the prime graph stays at 1 up to 15 percent, the random graph starts failing at 10 percent, both reach 0 by 22.5 percent](/n-prime/nature/n14_codes.jpg)

**What you see.** Put one bit on every link of a network and one parity check at every node. The smallest error the code cannot catch is the network's shortest loop (its *girth*). The prime-built (LPS) networks are proven to have long shortest loops.

**What to notice.** The prime graphs have shortest loops of 8 and 9; random networks of the same size have loops of 3. When bits are erased, the prime code recovers every message up to 15% erased; the random one already loses some at 10%. On average both break down at the same point (about 20%). The same idea, with much stronger local codes, underlies expander codes (Sipser–Spielman 1996) and the new quantum Tanner codes (Leverrier–Zémor 2022).

### X13. Mobile phones (4G/5G)

![Worst cross-talk between two signals against sequence length from 15 to 79; prime lengths sit exactly on the falling ideal curve 1 over root N, composite lengths sit far above at 0.38 to 0.58](/n-prime/nature/n15_zadoff_chu.jpg)

**What you see.** When your phone first contacts a 4G or 5G mast it sends a Zadoff–Chu signal, and many phones may do so at once. Each phone picks a different "root". The question is how much two phones' signals interfere.

**What to notice.** With a prime length, every pair of roots interferes by exactly 1/√N, the smallest possible, and every root can be used. With a composite length some pairs interfere 3 to 5 times more. That is why LTE uses length **839**, a prime: worst interference 0.035, while 841 = 29² would give 0.186.

### X10. Telescope masks

![Three rows: a prime 61 by 61 mask gives a single bright dot and a clean image of 12 stars; a composite mask gives a grid of ghosts; a random mask gives a faint haze and a noisier image](/n-prime/nature/n12_aperture.jpg)

**What you see.** X-ray and gamma-ray telescopes cannot use lenses, so they image through a patterned mask. The MURA pattern (Gottesman and Fenimore, 1989) is built from the squares modulo a prime.

**What to notice.** With a prime size the blur pattern is a single perfect dot (side-lobes exactly zero) and 12 stars come out with signal-to-noise 176. A random mask gives 17; the same recipe with a composite size gives 3.

## Dark energy and the LHC: an honest check

**Dark energy and the cosmic web.** No known role for primes. The zeta function does appear in vacuum-energy calculations (Casimir energy uses ζ(−3)), but through its analytic continuation, not through the primes (see [zeta in physics](/n-prime/zeta-physics/)). Our cosmic-web stand-in was the *least* stable network tested; the cosmic web is close to the opposite of a prime-built expander.

**LHC collisions.** No known role for primes in the physics: particle showers follow branching statistics with nothing arithmetic in them. Primes do work in the *simulations*: CERN's Geant4 uses the MIXMAX random generator, which computes modulo the Mersenne prime 2⁶¹ − 1, and ROOT uses the Mersenne Twister. That is engineering, not nature.

## Unexpected findings (not about primes)

1. **Emergence at a predictable size.** In X8 the network switches on in one layer, at a depth equal to the wiring distance, which can be computed before training. A concrete case of "at what scale does a new behaviour appear, and from what initial conditions". Follow-up study: [When does a deep sparse network start to learn?](/n-prime/onset/) (onset depth from a formula; the prime graph's extra layer came from input placement).
2. **Why drifting clocks settle at 12–16% wrong calls.** Once the clocks have drifted by more than a step, which numbers they mark has nothing to do with primes any more: being "born" and being prime become independent events. Two independent sparse sets disagree at a rate b + ρ − 2bρ (b = share of numbers that get a clock, ρ ≈ 1/ln n = share that are prime), and this matches every bin from 10⁴ to 10⁶ to within 1.3 points. It is not a true plateau: it falls slowly, like 1.77/ln n.

![Left: first wrong call against clock jitter on log scales, four blue dots near a falling fit line 2.15 σ^−0.82, above a dashed one-tick line. Right: share of wrong calls against n from 100 to a million, dots for three jitters falling from about 0.2 to 0.12, with thin lines for the independence prediction running through them and a dotted 1.77/ln n curve just above.](/n-prime/nature/n16_clock_plateau.png)
3. **Stability is not robustness.** The network best at spreading signals (scale-free) is the most fragile under attack.

## Literature check (round 2)

| Our law | What is published | Verdict |
|---|---|---|
| Interference pulses ≈ 0.81 · N^0.27 | about N^¼ (Štefaňák et al.; Mahesh et al. 2008) | agrees; known |
| Resonances to rank primes ≈ 2.1 · 2πx / ln x | constant 1.03 (Ebrahem, preprint, 25 Nov 2026) | same law; our factor 2 comes from our smoother window. Not new |
| Resonances to separate every neighbour ≈ 4.9 · x | implied by Ebrahem's noise law, not stated | consistent |
| Random spectra find no primes (X5) | Ebrahem 2026, same test | replication |
| Crystal fails at the next prime's square | sieve theory | known |
| Clock sieve fails at n ≈ 2.1 · σ^−0.82 | nothing found. Animal timing error is 10–30% (the scalar property, Gibbon 1977) | ours: a living clock sieve would fail by about 5–15 |
| Clock error share after the fault line ≈ b + ρ − 2bρ ≈ 1.77/ln n | nothing found (the drifted clocks act like Hawkins' random sieve, 1958) | ours: explained as decorrelation |

## What comes next

1. Test the emergence threshold on other wirings and tasks, and prove the clock-sieve decorrelation.
2. Push N6 further with more zeros (the limit grows in proportion to the number of zeros used).
3. Quantum codes built from Ramanujan graphs: simulate a small quantum Tanner code.

<details><summary>For the maths-curious</summary>

X1: meetings per emergence = Σ_k gcd(c,k)/k; with k = 2..c−1, Σ (gcd(c,k) − 1) = P(c) − (2c − 1), P Pillai's function. X2: tick intervals p(1 + σε), ε ~ N(0,1), a tick covers n if it rounds to n; silence at n spawns a clock. X3: A(ℓ) = |(M+1)⁻¹ Σ_{m≤M} e^{2πi m² N/ℓ}|, odd ℓ ≤ √N, threshold 1/√2. X4: φ(n)/n · Λ(n) = Σ_q μ(q)/φ(q) c_q(n) (Hardy 1921), truncated at q ≤ Q. X5: ψ′_T(x) = 1 − 2 Σ_γ e^{−4γ²/T²} cos(γ ln x)/√x; GUE via the Dumitriu–Edelman tridiagonal model, unfolded to the zeta density N(T) = T/2π · ln(T/2πe) + 7/8. N6: S_T(n) = (ψ′_T(n) − 1) · n · 4√π / (T ln n). X7: LPS X^{5,29} on PSL(2,29), 6-regular, all nontrivial eigenvalues |λ| ≤ 2√5; normalised Laplacian gap μ₂, eigenratio μ_max/μ₂. X9: lobe energies |N⁻¹ Σ_n e^{−2πi(h s_n + m n)/N}|², s_n = n² mod N. X11: Welch f(i) = g^i mod p, g primitive, i = 1..p−1. X12: girth by BFS from every vertex; erasure peeling on the cycle code (40 trials per point). X13: x_u(n) = e^{−iπ u n(n+1)/N}; periodic cross-correlation of roots u, v has constant magnitude √N when gcd(u − v, N) = 1. X10: MURA A_ij = 1 if C_i C_j = 1 (C = Legendre symbol), decoder G = 2A − 1, G₀₀ = 1.
</details>
