---
title: "What N Prime has found, in plain words"
summary: "One readable article on the whole study so far: why the primes resist a useful formula, the two tricks nature uses to find them (a sieve or a resonance), where primes do real work in 5G phones, radar and concert halls, an idea about time as entropy, a constant hidden in the gaps between primes (first published by J. C. Kerr), and two side findings on when crowds and neural networks switch on. Honest about what is new and what is known. A good place to start."
status: Live
order: 0.5
theme: start
date: 2026-12-07T15:15:00-05:00
updated: 2026-12-07T15:44:00-05:00
links:
  - { label: "Synthesis paper (PDF)", href: "/downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.1.pdf" }
  - { label: "Entropy-based time paper (PDF)", href: "/downloads/science/n-prime/Entropy-Based-Time-Paper-v1.1.pdf" }
  - { label: "Prime-gap entropy paper (PDF)", href: "/downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.0.pdf" }
  - { label: "Primes in nature paper (PDF)", href: "/downloads/science/n-prime/Primes-in-Nature-Paper-v1.0.pdf" }
  - { label: "All papers and how to cite them", href: "/publications/" }
  - { label: "Code and data (GitHub)", href: "https://github.com/nihalunfc/nprime" }
---
**By Nihal Vellaramkallingal Sulaiman**, Independent Researcher · ORCID [0009-0006-6065-5369](https://orcid.org/0009-0006-6065-5369) · 7 December 2026

I started N Prime with a simple question: every few years someone announces a "formula for the primes", and every one of them turns out to fail somewhere. Where, exactly, and why? I wanted to draw those failures, measure them, and then see whether I could do better.

*New (10 December 2026): the later work on time, entropy and emergence has its own plain-language guide, [How much time is there?](/n-prime/time-explained/).*

This article is the short version of what I have found so far. It is written for anyone curious, and also for researchers who might read my papers. Each section links to the full page, where every number comes with its code, its figures and a label saying whether it is **proven**, **measured** or a **hypothesis**. Where someone else got there first, I say so.

## 1. Why the primes resist a formula

The surprise for most people is that **formulas for the primes already exist**. Wilson's theorem gives an exact test. Willans wrote down an exact formula for the n-th prime in 1964. Mills proved there is a number A such that `$\lfloor A^{3^n} \rfloor$` is always prime. In 1976 Jones, Sato, Wada and Wiens built a polynomial whose positive values are exactly the primes.

None of them is any use, and the reason is always the same: each one hides either a primality test or the list of primes itself inside it. Willans' formula does more work than simply checking every number. Mills' constant must already contain the primes in its digits: you need over a billion digits of it to get just 20 primes. For the Jones polynomial I tried 200,000 random inputs and not one gave a positive value.

So the real open question is not "is there a formula?" It is **"is there a fast one?"**, something that gives the n-th prime with far less work than finding all the primes before it. Nobody has proved that such a formula is impossible, and nobody has found one.

![Left: the multiplication table from 2 to 12, all cells blue. Right: the numbers 1 to 400 in a 20 by 20 grid. Numbers that appear in some multiplication table are blue, darker when they appear in more ways. The primes, such as 2, 3, 5, 7, 11 and 397, are cream: they never appear](/n-prime/resist/r01_multiplication.jpg)

**Primes are defined by absence.** A prime is a number that never shows up in any multiplication table. That makes it easy to *test* one number (a computer checks a 1,000-digit number in about 0.04 seconds) but hard to *describe* all of them at once.

Three measurements on [the resist page](/n-prime/resist/) show why:

- **Sieves are blind to a single bit.** I split the numbers up to 10 million into those with an odd number of prime factors and those with an even number. Both sets look identical to any divisibility count you can do: the same share divisible by 2, by 3, by 97. Yet the first set holds all 664,579 primes and the second holds none. This is the "parity problem", known since Selberg; seeing it in real numbers makes it obvious why counting by divisibility can never pin the primes down.
- **Primes look random to addition and rigid to multiplication.** The sign pattern λ(n) (+1 or −1 depending on the number of prime factors) is as unpredictable as coin flips when you shift n, but λ(2n) is always exactly −λ(n).
- **Random models get basic facts wrong.** Cramér's famous model of the primes as random numbers predicts that half of all gaps between primes are odd (51% in my test). In reality, apart from the gap from 2 to 3, there are none. A model that also avoids multiples of 2, 3 and 5 gets the gaps nearly right.

![Two bar charts of gaps between neighbouring primes near one billion. Top: real primes (cream) against Cramér's random model (red). The red bars include every odd gap and are flat; the real bars appear only at even gaps and peak at 6, 12, 18 and 30. Bottom: real primes against a random model that never picks multiples of 2, 3 or 5 (blue). The two sets of bars nearly match](/n-prime/resist/r07_cramer.jpg)

**What about encryption?** It is often said that online security depends on primes having no formula. That is not quite right. RSA depends on the difficulty of *splitting* a product of two large primes, which is a different problem, and its hardness is also unproven. Finding big primes is easy; that is why RSA works at all.

## 2. Nature knows only two tricks: a sieve or a resonance

Many natural systems are said to "know" the primes: cicadas that emerge every 13 or 17 years, biological clocks, interfering waves, crystals, the energy levels of chaotic quantum systems. I built a faithful model of each one, worked out what it is actually computing, and pushed it until it failed ([full page](/n-prime/nature/)).

Every single one turned out to be one of two old ideas:

- **A sieve, which works like a rhythm.** Cross out every 2nd number, every 3rd, every 5th, and so on. What survives is prime. Eratosthenes did this around 240 BC. Cicadas, clocks and interfering waves are all sieves.
- **A resonance, which works like a frequency.** In 1859 Riemann showed that the primes can be rebuilt from a list of special numbers, the zeros of the zeta function. Think of the zeros as the notes of a drum: play enough of them together and the sound spikes exactly at the primes. Crystals and quantum spectra are resonances.

I found no third mechanism. And each one breaks at a size I can predict. For example, a clock-based sieve with timing jitter σ first makes a mistake near `$n^* \approx 2.1\,\sigma^{-0.82}$`, and its error then sits on an unexplained plateau of 12 to 15%.

![Four stacked panels from x = 0 to 60. Top, using the true zeta zeros: a flat line with a sharp spike at every prime power. Below, a random-matrix spectrum, the zeros with shuffled spacings, and random uncorrelated levels: all three are dense noise with no spikes at the primes](/n-prime/nature/n05_spectra.jpg)

The most striking picture is this one. The zeta zeros are often compared with the energy levels of random matrices (the "GUE"), because their spacings have the same statistics. But if you replace the true zeros with a random-matrix spectrum, or even with the true zeros reshuffled, the primes vanish completely. **The primes live in the exact positions of the zeros, not in their statistics.** A. Ebrahem published the same surrogate test about ten days before I ran it (Research Square, 25 November 2026), so I count mine as an independent replication.

**N6.** Combining a small sieve with the zeta-zero resonance gives a detector I call N6. With 5,000 zeros it classifies every number below 3,061 correctly; when it is wrong, it misses a prime rather than inventing one. It is about 100 times slower than the standard Miller–Rabin test, so it is a demonstration of how the two mechanisms fit together, not a faster algorithm.

## 3. Where primes do real work

Then the reverse question: if primes have no physical meaning, where does a real system work *better because it is built from primes*? I tested every claim I could find ([nature page](/n-prime/nature/), [N6 at work](/n-prime/practical/), and a [catalogue of 200+ real uses](/n-prime/applications/)). The honest answer is: in a small number of places, and in each one the reason is the same piece of algebra (arithmetic modulo a prime has no zero-divisors, so patterns built from it never repeat early).

- **4G and 5G phones.** When your phone first contacts a cell tower it sends a "Zadoff–Chu" sequence whose length is the prime **839** (or 139, 571, 1151). With a prime length, signals from different phones interfere as little as mathematically possible (1/√N). With a composite length, some pairs interfere badly.
- **Concert halls.** Schroeder's quadratic-residue diffusers, the ridged panels on studio walls, scatter sound evenly only when the number of wells is prime. With 13 wells every direction gets exactly the same energy; with 12 or 16 it does not.
- **Telescopes and X-ray cameras.** Coded-aperture masks (MURA) built on a prime grid give a clean image; a composite grid gives ghosts.
- **Radar and sonar.** Welch–Costas frequency patterns, built from a prime, give sharp echoes.

![Worst cross-talk between two signals against sequence length from 15 to 79; prime lengths sit exactly on the falling ideal curve 1 over root N, composite lengths sit far above at 0.38 to 0.58](/n-prime/nature/n15_zadoff_chu.jpg)

![Left: energy per diffraction lobe for 13, 12 and 16 wells; 13 wells is flat at exactly 1, 12 and 16 wells jump between 0 and 2. Right: worst-case diffusion coefficient for 5 to 31 wells; prime numbers of wells reach 1, composites stay near 0, random depths average 0.5](/n-prime/nature/n11_diffuser.jpg)

Just as useful were the claims that **failed**. Placing radar pulses at prime positions is *worse* than placing them at random. In multi-frequency radar what matters is that the numbers share no factor, not that they are prime. "Ramanujan" network graphs built from primes are excellent, but random graphs are almost as good. And I found no role for primes in dark energy or at the Large Hadron Collider, beyond the Mersenne-prime random number generators in the physics software.

All of these uses are known engineering. What I added is a side-by-side measurement of each one, against a composite size and a random design, with the same code.

## 4. Time as entropy

Around 2021 I wrote a short note called "Emergence of Entropy based Time". Picture a universe with no time in it: one particle in a closed cavity with x + 1 possible places. Time starts when the particle can move. Each move has x possible destinations, so after n moves there are `$x^n$` possible histories, and the entropy of the history is

`$S = k_B\, n \ln x$`.

Every tick adds the same amount of entropy. So you can turn this around and *define* elapsed time as accumulated history entropy ([full page](/n-prime/entropic-time/)).

![Left: the cavity model with x = 26: the history entropy rises in a straight line of slope ln 26 = 3.258 per jump to 652 after 200 jumps, while the entropy of the particle's position stays at about 3.3 from the first jump on. Right: a particle hopping between neighbouring sites of an 8×8×8 cavity: history entropy again grows in a straight line (slope 1.67, matched by 4,000 sampled histories), while position entropy levels off at 5.53.](/n-prime/entropic-time/et01_path_vs_state.jpg)

The key point is in the picture: the entropy of *where the particle is* stops growing almost at once, but the entropy of *how it got there* keeps growing in a straight line forever. That second kind of entropy is a clock. A theorem of information theory (Shannon–McMillan–Breiman) guarantees that, for almost every single history, this entropic clock agrees with the tick count, and my simulations show the error shrinking as 1/√n with no outside clock needed.

I then developed the idea in steps: the direction of time comes from entropy production (the fluctuation theorem), in chaotic systems the rate becomes the Kolmogorov–Sinai entropy, every recorded tick costs memory and energy (Landauer), and a quantum version fits the Page–Wootters picture of time.

**What is new and what is not.** Entropy rates, Connes and Rovelli's thermal time, Page–Wootters and the thermodynamics of clocks are all established. My contribution is the cavity model as a minimal setting, the identification of time with *history* entropy rather than state entropy, and the closed-form and simulated results that test it. It is a model, not a claim about our universe. The paper is prepared for arXiv (statistical mechanics).

## 5. A constant hidden in the gaps between primes

The gaps between primes are not random. They carry *less* information than random gaps with the same average size, because of the patterns from section 1 (no odd gaps, more gaps of 6 and 30 than you would expect). I measured that shortfall, the **entropy deficit**, in exact windows from 10⁴ up to 10³⁰, counting all 193 million gaps in the ten windows from 10¹⁸ to 10³⁰ ([full page](/n-prime/gap-entropy/)).

It settles near 0.083 bits per gap from 10⁶ to 10¹², then creeps up: 0.0851 at 10¹⁸, 0.0882 at 10³⁰. If the standard Hardy–Littlewood conjectures hold, it tends to a limit

**D = 0.1004 bits per gap**, a sum with one term for each odd prime.

**This limit was first published by James C. Kerr** ("The entropy deficit of prime gaps", Zenodo, 5 December 2026), as κ − ln 2 in his notation. I reached the same number independently shortly afterwards, and my numbers at 10⁶ and 10¹⁶ reproduce his exactly. My paper is written as a companion to his. What it adds is a proof that the Hardy–Littlewood model reaches D, a conditional result for the primes themselves, an explanation of why the approach is so slow (the deficit is still 1% short near 10¹⁴⁰⁰), exact counts to 10³⁰, and a "three-point" model with no fitted parameters whose predictions I stored before counting and which then matched the data.

![Left: deficit in bits against the height 10^k from 10⁴ to 10³⁰. The primes (black) fall from 0.107 to a flat 0.083 around 10⁹–10¹², then rise slowly to 0.088 at 10³⁰. The first-order Hardy–Littlewood model (dashed blue) lies well below; the three-point model (green) runs through the points from 10¹⁸ on; a dotted line at 0.1004 marks D. Right: residuals at 10¹⁸–10³⁰: the first-order model misses by 1.1–2.5 thousandths of a bit, the three-point model is within about 0.2 thousandths everywhere.](/n-prime/gap-entropy/fig1_deficit.png)

One result surprised me: in Kerr's way of measuring, the deficit overshoots its limit somewhere between 10²³ and 10²⁴ and then has to come back.

## 6. Two side findings: when does a crowd switch on?

I keep anything unexpected, even when it has nothing to do with primes. Two such threads turned into studies of their own.

**Emergence** ([page](/n-prime/emergence/)). One firefly cannot flash in step; a thousand can. How big must the group be? I compared each group just above its tipping point with a "twin" just below it, and found that the size needed grows as a power of how close you are to the tipping point: `$N^* \approx C\,\varepsilon^{-(2\beta+\gamma)}$`. The exponent comes from the textbook behaviour of an infinite crowd; I measured 2.91 for clusters (predicted 3) and 2.05 for fireflies (predicted 2). The rule itself follows from standard finite-size scaling. What I found new is that *how the members' differences are spread out* acts like a starting condition: spreading them evenly lowers the exponent from 2.0 to about 1.3. A spread built from square roots of primes behaves just like random. Whether this "layout effect" holds in real data is an open hypothesis.

![Log-log chart of N* against the distance above the tipping point. Orange squares for clusters lie on a straight line of slope about 3; yellow dots for fireflies on a line of slope about 2](/n-prime/emergence/e05_rule.jpg)

**Learning onset** ([page](/n-prime/onset/)). In my nature study, deep sparse neural networks went from guessing (8% correct) to 97% correct in a single extra layer. Why there? Because a layer can only learn from inputs it can "see", and that depends on the distance through the wiring from the inputs to the output. A simple formula from that distance predicted the switch-on depth for all 16 network types I tried. It also showed that an earlier result, a prime-built network learning later than a random one, came from *where the inputs were placed*, not from the primes. The closest earlier work is on over-squashing in graph neural networks (Barceló et al. 2020; Alon and Yahav 2021).

## 7. What is new, and what is not

| Finding | Status |
|---|---|
| Classic prime formulas each hide a test or the list; the open question is a fast formula | Known; the measurements are mine |
| Natural prime-finders are all sieves or zeta-zero resonances | My synthesis; the surrogate test was first published by Ebrahem (2026) |
| Clock-sieve fault law `$n^* \approx 2.1\,\sigma^{-0.82}$` and its 12–15% plateau | Candidate new; plateau unexplained |
| N6 detector (sieve × zeta-zero resonance) | Candidate new; a demonstration, not a faster test |
| Primes in 5G, diffusers, masks, radar | Known engineering; I add a common side-by-side test |
| Entropy-based time (`$S = k_B\, n \ln x$`) | My model, about 2021; builds on established physics |
| Prime-gap entropy limit D = 0.1004 bits | **First published by J. C. Kerr**; my proofs, model and data to 10³⁰ are new |
| Emergence onset rule `$N^* \approx C\,\varepsilon^{-(2\beta+\gamma)}$` | Follows from known scaling; the layout effect is a hypothesis |
| Learning onset at the wiring distance | Candidate new formula; builds on over-squashing work |

None of this proves or disproves the Riemann hypothesis, and none of it is a fast formula for the primes. It is a careful map of why such a formula is hard, and of the places where primes genuinely matter.

## 8. For researchers

Four papers are written up as preprints, each with its LaTeX source and the code that regenerates every figure:

1. **"Where formulas for the primes fail: a computational fault atlas, two natural mechanisms, and the limits of a useful formula."** The synthesis of the whole study. Suggested arXiv category math.NT (cross-list math.HO). [PDF](/downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.1.pdf) · [page](/n-prime/paper/)
2. **"Entropy-based time in a minimal cavity universe: history entropy, direction, records and the cost of ticking."** Suggested category cond-mat.stat-mech (cross-lists quant-ph, physics.class-ph). [PDF](/downloads/science/n-prime/Entropy-Based-Time-Paper-v1.1.pdf) · [page](/n-prime/entropic-time/)
3. **"The entropy deficit of prime gaps: the even-gap limit, a three-point correction, and exact counts to 10³⁰."** A companion to Kerr (2026). Suggested category math.NT (cross-list cs.IT). [PDF](/downloads/science/n-prime/Prime-Gap-Entropy-Paper-v1.0.pdf) · [page](/n-prime/gap-entropy/)
4. **"Primes in nature are a sieve or a resonance: fault lines of natural prime detectors, the drifting clock sieve, and where primes do physical work."** Credits Ebrahem (2026) for the random-spectrum test. Suggested category math.NT (cross-lists nlin.CD, eess.SP). [PDF](/downloads/science/n-prime/Primes-in-Nature-Paper-v1.0.pdf) · [page](/n-prime/nature/)

I work independently, without a university affiliation, so I need an endorser to post on arXiv. If you work in one of these areas and are willing to look at a paper, I would be grateful; my details are on the [contact page](/contact/). Citation details are on [Publications](/publications/), and all code and data are in the [N Prime repository](https://github.com/nihalunfc/nprime). The computations and drafting were done with the help of an AI assistant (Claude); every number above can be rerun from the public code.

**Where to go next:** the [research proposal](/n-prime/proposal/) for the original plan, the [gallery](/n-prime/gallery/) for pictures of the primes, and the [research log](/n-prime/research-log/) for a timestamped record of every step.
