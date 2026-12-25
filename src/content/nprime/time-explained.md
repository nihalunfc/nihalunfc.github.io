---
title: "How much time is there? Primes, entropy and time, in plain words"
summary: "A readable guide to the central idea of N Prime. Entropy counts the states a system can tell apart; time can be counted the same way, as the number of moments a system can tell apart. How much time a system holds depends on its memory, making a moment costs far more than remembering it, something new emerges when about one nat of information separates it from its twin, and the primes, read as a clock, hold e^(γ−1) ≈ 0.655 moments per prime. With what failed, what is borrowed, and links to the papers and their DOIs."
status: Live
order: 0.51
theme: start
date: 2026-12-10T00:50:00-05:00
updated: 2026-12-10T00:50:00-05:00
links:
  - { label: "Flagship paper: How much time is there? (PDF)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.5.pdf" }
  - { label: "When is something emergent? (PDF)", href: "/downloads/science/n-prime/Emergence-Theory-Paper-v2.3.pdf" }
  - { label: "All papers and how to cite them", href: "/publications/" }
  - { label: "The wider study in plain words", href: "/n-prime/explained/" }
  - { label: "Code and data (GitHub)", href: "https://github.com/nihalunfc/nprime" }
---
**By Nihal Vellaramkallingal Sulaiman**, Independent Researcher · ORCID [0009-0006-6065-5369](https://orcid.org/0009-0006-6065-5369) · 10 December 2026

*Short version (14 December 2026): [three ideas in brief](/n-prime/in-brief/), with the newest results on what pays for time.*

This page tells one story from my research in ordinary language: how the prime numbers, entropy, emergence and time turn out to be connected. It has almost no equations. Every number below comes from a paper with its own code and data, and each section links to the full version. Where an idea is someone else's, I say so, and the last sections list what did not work.

## 1. The question

Physicists know how to *count* disorder. In the 1870s Ludwig Boltzmann showed that entropy is a count: the number of different states a system can be in while looking the same from outside. A shuffled deck of cards has huge entropy because there are so many orders it could be in.

Nobody has a comparable count for time. We measure time with clocks, but a clock gives a reading, not an amount. So I asked a simple question: **how much time is there in a system, counted the way Boltzmann counted entropy?**

## 2. Time as a count of moments

Imagine a box of photographs taken over one day, dropped on the floor. Pick one up. How precisely can you tell *when* it was taken? If the photos show the sun moving, a clock on the wall, a candle burning down, you can place each one quite precisely. If they show a sealed room where nothing changes, every photo looks the same and you cannot place any of them.

That is the whole idea. The **quantity of time** is the number of moments a system can tell apart, from its own state, with nothing outside to help. One moment means nothing distinguishes any time from any other. A thousand moments means the system "knows" its own history to about one part in a thousand. In the paper this number is written `$N_T$`, and it is built from information theory in the same way Boltzmann's count is built from probability.

## 3. Memory decides how much time a system holds

Once you can count moments, the first surprise is that **energy and motion are not what matters. Memory is.** Three kinds of system give three very different answers, even when they produce the same amount of entropy.

![Chart of moments a system can tell apart against entropy, both on log scales. A blue line for a system that keeps records rises steeply, reaching 308 moments at 1,000 nats of entropy. An orange line for a system that keeps a running count rises slowly, reaching about 9 at 1,000 nats. A grey line for a system with no memory stays flat at 1.](/n-prime/time-explained/fig1_memory.png)

- **No memory: time stops.** A system that keeps nothing but its current state, and settles down, ends up with about one moment however long it runs. A gas in a sealed box can run for a billion years and still not "know" whether it is early or late.
- **A running count: time grows slowly.** A system that keeps a single tally (like a counter that clicks forward a little more often than back) gains moments only as the *square root* of the entropy it produces. With 1,000 units of entropy it tells about 9 moments apart.
- **Records: time grows in step with entropy.** A system that lays down a new record at each step, like tree rings or layers of sediment, gains one moment per record. With the same 1,000 units it tells 308 moments apart.

The last case connects to a model I wrote around 2021, ["Emergence of entropy-based time"](/n-prime/entropic-time/): a particle moving in a box, where the entropy of its *history* grows by the same amount at every step. That model turns out to be exactly the record case: its entropic time is the number of distinguishable moments after the first.

## 4. Making a moment is expensive; remembering it is cheap

How much does a moment cost? For any steady clock that runs on thermal noise (a molecular motor, an electronic oscillator, a chemical cycle), I found a price list.

![Chart of entropy produced against the number of moments told apart. An orange curve for making the moments rises steeply: 29.1 nats for the 2nd moment, 83.4 for the 3rd, 1,164 for the 10th, and about 4π times N squared after that. A green curve for erasing the record stays low, at the natural logarithm of N.](/n-prime/time-explained/fig5_price.png)

Telling just **two** moments apart costs at least 29 units of entropy (in nats, the natural unit of information). Each further moment costs more than the one before, roughly in proportion to the square of how many you already have. Erasing the record afterwards is almost free by comparison, only the logarithm of the count. In short: **time is paid for in ticking, not in remembering.**

I then measured the count in real clocks, using public data ([details](/n-prime/quantity-of-time/)):

![Horizontal bar chart on a log scale. Caesium atomic clock after one day: 1.2 × 10^13 moments. After one hour: 1.7 × 10^12. Quartz oscillator after one hour: 8.3 × 10^10; after one minute: 4.6 × 10^10. Kinesin-1 motor protein, one typical run: about 1.3 to 2.2 moments.](/n-prime/time-explained/fig4_real_clocks.png)

The motor protein kinesin, which walks along the skeleton of our cells, is a poor clock: in a typical run it tells only one or two moments apart, and it produces 7 to 70 times more entropy than the minimum for the time it keeps. The caesium atomic clock is the opposite. Within one to two hours it reaches the limit my price list sets for its power, and after a day it is 60% past it. That is a real failure of the price list as a *universal* limit: it holds for clocks driven by random jumps, but a clock that keeps its rhythm coherently, like a caesium clock steering a quartz crystal, can do better. Physicists had predicted such exceptions in theory (Pietzonka, 2022); here they show up in a standard laboratory instrument.

## 5. When does something new appear? One nat

Time is one example of something that *emerges*: it is not there in one particle, but it is there in a system with memory. I wanted a single test for emergence in general. One firefly cannot flash in step with others; a thousand can. A single water molecule is not wet. When, exactly, does the group become something new?

![Three panels, each with two overlapping bell curves: grey for a group just below its tipping point, blue for a group just above. In the first panel, labelled 0.1 nat, the curves almost coincide. In the second, labelled 1 nat, they are clearly offset. In the third, labelled 4 nats, they barely overlap. This is an illustration, not data.](/n-prime/time-explained/fig3_one_nat.png)

My answer: compare the group with a **twin** that is identical except that it sits just below the tipping point (or has its members shuffled so they cannot interact). Something has emerged when the whole carries about **one nat** of information that the twin does not, roughly the point where you could bet on which is which at odds of e ≈ 2.7 to 1. This one rule predicts how large a group must be before order appears close to a tipping point. I proved it exactly for the textbook model of a magnet and tested it in five systems, including synchronising oscillators, network clusters and patterns like the spots on animal coats ([emergence theory](/n-prime/emergence-theory/)).

Applied to time itself, the rule gives two clean results:

- **The arrow of time is a 3.3-nat event.** For a process that runs forwards slightly more often than backwards, you can tell a forward film from a reversed one with 90% confidence once about 3.3 nats of entropy have been produced, whatever the bias.
- **Direction comes before duration.** A simple counting clock knows which way it is running about four times sooner than it knows how long it has been running.

Under the same test, **temperature is not emergent** (an ideal gas is a crowd of independent particles that only averages out), while the arrow of time is. Gravity and spacetime pass the test in every theoretical model I tried where the "parts" are known, but nobody knows the parts of real spacetime, so for our universe the question stays open.

## 6. The primes as a clock

Now the primes. Walk along the whole numbers 1, 2, 3, … and treat each prime as a record laid down by the walk. If you know which primes have appeared so far, you know which gap between primes you are in, and so roughly where you are. That makes the primes a clock, and its quantity of time can be counted exactly.

![Top: the numbers up to 47 drawn as a strip, divided into the gaps between consecutive primes; an arrow at 26 notes that the primes seen so far place it in the gap from 23 to 29. Bottom: the ratio of moments told apart to the number of primes, against N on a log scale. Exact values fall slowly from 0.742 at ten million to 0.707 at ten trillion. Open circles show forecasts for 10^14 to 10^18, falling towards a dashed limit at 0.655.](/n-prime/time-explained/fig2_prime_clock.png)

Because some gaps are long and others short, the primes do not tell apart one moment per prime. If a standard conjecture about prime patterns (Hardy–Littlewood) is true, the count settles at

**`$e^{\gamma-1} \approx 0.655$` moments per prime,**

where γ = 0.5772… is Euler's constant. That is 1.78 times better than a random clock with the same number of ticks, because arithmetic makes the primes more regular than chance. Exact counts to ten trillion agree, and the approach is very slow.

The same constant appears elsewhere, which is the part I find most striking. Every clock whose ticks are "as random as possible" shares it. An ideal quantum clock pays it twice. The zeros of the Riemann zeta function, read the same way, tell apart about 0.913 moments per zero, a value built from the square root of the same constant ([zero clock](/n-prime/zero-clock/)).

**A test that can fail.** Before computing beyond 4 billion, I registered a forecast for the prime clock on 8 December 2026. It held at 10¹⁰, 10¹¹ and 10¹², and two new forecasts, registered while the 10¹³ computation was still running, both hit (the sharper one by 0.000008). Four more forecasts, for 10¹⁴ up to 10¹⁸, are registered and still open ([predictions](/n-prime/time-predictions/)). Anyone with a fast prime sieve can check them.

**Are the primes the best possible clock?** No. Other sequences with the same number of ticks keep time better (evenly spaced ticks reach almost one moment per tick), and the special order of the primes buys no extra time in the long run. In fact the primes are as random as anything can be once you obey the rules of divisibility: in every window I measured, up to 10¹², they match the most random sequence that avoids the same multiples to within 0.0003 nats per gap.

## 7. The order hidden in the gaps

If the primes are maximally random under divisibility, how much order is left? I measured it as an **entropy deficit**: how much less information each gap between primes carries compared with a random gap of the same average size. In exact windows up to 10³⁰ it creeps up towards a limit

**D ≈ 0.10 bits per gap (0.0696 nats).**

**This limit was first published by James C. Kerr** ("The entropy deficit of prime gaps", Zenodo, 5 December 2026). I reached the same number independently shortly afterwards, and my paper is written as a companion to his: it adds a proof in the standard model of prime gaps, exact counts to 10³⁰, and an explanation of why the approach is so slow ([full page](/n-prime/gap-entropy/)).

The bigger surprise is that D is a small part of the order. Single gaps carry only about 0.06 nats each of order, but the *remainders* of consecutive primes when divided by 3, 5, 7, 11 and 13 carry about 1 nat per gap, seventeen times more. That memory is the divisibility sieve itself, measured in the same units as everything else on this page.

## 8. What did not work

Every study was run so that it could fail, and many parts did. These are recorded in full in the [negative results register](/n-prime/negative-results/).

- **The price list is not universal.** The caesium clock beats it (section 4).
- **The onset rule has limits.** At an abrupt (first-order) transition, such as a three-state Potts magnet, the onset follows a different law, and frozen differences between members change it too.
- **Brains did not behave as predicted.** In pre-registered tests on open mouse and rat recordings, brain-wide order under anaesthesia crossed the one-nat line in only 3 of 17 mice; in natural sleep it never did (0 of 29 sessions), and falling asleep was a drift, not a jump. A brain's count of moments ran *against* its entropy production, not with it ([sleep and time](/n-prime/sleep-time/), [anaesthesia](/n-prime/brain-onset/)).
- **No hidden pattern in the primes.** A pre-registered search of 4.8 billion primes up to 3 × 10¹⁸ found no deviation from the Hardy–Littlewood predictions once they are carried far enough ([prime gaps](/n-prime/anomaly/)).
- **The Big Bang question stays open.** The idea that a one-way rise of entropy *caused* the Big Bang only moves the beginning earlier; a refined version, the Big Bang as the place where the arrow of time starts, fits the data but cannot yet be tested ([origin of time](/n-prime/origin-of-time/)).

## 9. What is new, and what is not

| Idea | Status |
|---|---|
| Entropy as a count of states; the arrow of time from entropy production; the thermodynamic uncertainty relations behind the price of a moment | Established physics, used as building blocks |
| Time counted as distinguishable moments, and the four laws (no memory, counting, records, primes) | New in this work; core laws machine-checked in Lean |
| Price of a moment (about 4πN² to make, ln N to erase) | New combination of known theorems; the caesium clock shows its limit |
| One nat as the threshold for emergence | New rule; proven for the Curie–Weiss magnet, tested in five systems; fails at first-order transitions |
| Primes hold `$e^{\gamma-1}$` moments per prime | Exact formula; the limit depends on the unproven Hardy–Littlewood conjecture |
| Prime-gap limit D | **First published by J. C. Kerr**; my proofs and data to 10³⁰ are new |

None of this proves the Riemann hypothesis, gives a fast formula for the primes, or says what time "really" is. It offers a way to *count* time, shows that the count obeys simple laws, and finds the same constant in random clocks, quantum clocks and the primes.

## 10. The papers

All are preprints on Zenodo, with LaTeX source and the code that regenerates every figure.

1. **How much time is there? Counting distinguishable instants in clocks, emergent systems and the primes** (v1.6, the flagship paper). [doi:10.5281/zenodo.25179639](https://doi.org/10.5281/zenodo.25179639) · [PDF](/downloads/science/n-prime/Quantity-of-Time-Paper-v1.6.pdf) · [page](/n-prime/quantity-of-time/)
2. **When is something emergent? One nat beyond the parts.** [doi:10.5281/zenodo.25178189](https://doi.org/10.5281/zenodo.25178189) · [PDF of the latest version](/downloads/science/n-prime/Emergence-Theory-Paper-v2.3.pdf) · [page](/n-prime/emergence-theory/)
3. **Entropy-based time in a minimal cavity universe.** [doi:10.5281/zenodo.24951172](https://doi.org/10.5281/zenodo.24951172) · [page](/n-prime/entropic-time/)
4. **The entropy deficit of prime gaps**, a companion to Kerr (2026). [doi:10.5281/zenodo.25178432](https://doi.org/10.5281/zenodo.25178432) · [page](/n-prime/gap-entropy/)
5. **How large must a crowd be? A twin test for the onset of emergence.** [doi:10.5281/zenodo.24982325](https://doi.org/10.5281/zenodo.24982325) · [page](/n-prime/emergence/)
6. **Does motion make time, or does time make motion?** [doi:10.5281/zenodo.24982400](https://doi.org/10.5281/zenodo.24982400) · [page](/n-prime/origin-of-time/)

Citation details for these and the other papers of the study are on [Publications](/publications/). The computations and drafting were done with the help of an AI assistant (Claude); every number can be rerun from the [public code](https://github.com/nihalunfc/nprime).

**Where to go next:** [the wider study in plain words](/n-prime/explained/), covering why the primes resist a formula and where they do real work in phones and concert halls.
