---
title: "Goldbach's comet up close: how much the counts wobble, and why"
summary: "Every even number from 4 to 400 million, and two exact windows at ten billion, split into sums of two primes. The Hardy–Littlewood formula gets the average right. The new part is the wobble around it: it is about three times smaller than chance, it shrinks in a regular way as the sum gets longer, and neighbouring even numbers wobble together exactly where a twin-prime factor says they should. The smallest prime in each sum shows nothing special. Tests fixed in advance, failures shown. No proof is claimed."
status: In progress
order: 7.58
date: 2026-12-07T16:20:00-05:00
updated: 2026-12-07T18:05:00-05:00
links:
  - { label: "Paper draft v1.1 (PDF)", href: "/downloads/science/n-prime/Goldbach-Structure-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Goldbach-Structure-Paper-v1.1-source.tar.gz" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/GOLDBACH.md" }
  - { label: "Tests fixed before the run (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/GOLDBACH_PREREG.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/goldbach/results.json" }
  - { label: "Related: Collatz as an emergent system", href: "/n-prime/collatz/" }
versions:
  - version: "1.1"
    time: 2026-12-07T18:05:00-05:00
    pdf: /downloads/science/n-prime/Goldbach-Structure-Paper-v1.1.pdf
    changes:
      - "New section 3.4: a parameter-free Hardy–Littlewood prediction of the Fano factor. It reproduces the shape of the partial-count law at all 41 points but only 49% ± 2% of its size. 8 pages."
      - "PDF SHA-256 058f3029e524e2e95068bc2f0c68c0a2b6e0bbd5726e816740ef395078cd844f"
      - "Source bundle SHA-256 baf6d1c295ba276a2d9cf3458b8f5a8c6d3d706f71a2ffe58fdd87b8d569e8b3"
  - version: "1.0"
    time: 2026-12-07T16:20:00-05:00
    pdf: /downloads/science/n-prime/Goldbach-Structure-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0: Goldbach partition counts are sub-Poissonian: fluctuations, neighbour correlations and minimal primes for every even number up to 4·10^8 and exact windows at 10^9 and 10^10. 7 pages."
      - "PDF SHA-256 8cc4cf11696555ccb77f1d56d5453b81a9256d9eae75ad54be2eacfb2a3dcdb6"
      - "Source bundle SHA-256 8fb4c50a2a18589c389379628ea61ca74fb59b6fe80f326b3b21f32da622e94f"
parts:
  - { name: "Exact counts for every even number up to 4 × 10⁸", done: true }
  - { name: "Exact windows of 8.4 million even numbers at 10⁹ and 10¹⁰", done: true }
  - { name: "Five tests fixed in advance (mean, wobble, neighbours, smallest prime, entropy)", done: true }
  - { name: "Scaling law for partial sums (found after the tests, flagged)", done: true }
  - { name: "Paper draft (on Publications as Draft)", done: true }
  - { name: "Hardy–Littlewood derivation of the wobble: shape and half the size", done: true }
  - { name: "The missing factor of two", done: false }
  - { name: "Windows at 10¹¹ and beyond", done: false }
---
**N Prime study GB1.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First run, 7 December 2026.

**The question.** Goldbach's conjecture (1742) says every even number from 4 on is a sum of two primes: 10 = 3 + 7 = 5 + 5, 100 = 3 + 97 = 11 + 89 = 17 + 83 = 29 + 71 = 41 + 59 = 47 + 53. It has been checked by computer up to 4 × 10¹⁸ (Oliveira e Silva, Herzog and Pardi, 2014), but nobody has a proof. **This page does not claim one,** and nothing on it makes the conjecture more or less likely.

**What we looked at instead.** Count the ways, G(2n). G(100) = 6. Plot G against 2n and you get a famous picture, the *Goldbach comet*. In 1923 Hardy and Littlewood wrote down a formula for its average size. We asked what is left over once you divide by that formula: is the leftover just noise, or does it have structure?

**The short answer.**

1. The Hardy–Littlewood formula is right on average, to 1 part in 100,000 at ten billion. **Known**, reproduced.
2. The leftover is **far quieter than chance**: about three times less variance than if the pairs were independent coin flips. Random models of the primes do not reproduce this. **Measured, new as far as we found.**
3. The quieting follows **one straight line**: count only sums whose smaller prime is at most y, and the wobble falls in proportion to ln y / ln 2n, with the same slope at 10⁷, 10⁸ and 10⁹. **Measured, found after the fixed tests, so flagged.**
4. **Neighbours wobble together** where the twin-prime factor of their distance says they should (correlation 0.94–0.97 with the prediction at every height). **Model**, derived from Hardy–Littlewood, first tested here as far as we found.
5. The **smallest prime** in each sum behaves like independent trials. A useful negative.

## Start here: words used on this page

- **Partition:** one way to write 2n as p + q with primes p ≤ q. **G(2n)** is how many there are.
- **Hardy–Littlewood prediction HL(2n):** the formula for the expected G(2n). It has a smooth part (roughly 2n divided by (ln 2n)²) times a **singular factor S(2n)**, which is bigger when 2n is divisible by 3, 5, 7, … (for each odd prime p dividing n it multiplies by (p − 1)/(p − 2)).
- **Fano factor F:** the variance of the leftover divided by the mean. Independent coin flips give F ≈ 1. F below 1 means *more regular than chance*.
- **Labels:** **Known** = published before, reproduced here. **Measured** = computed here. **Model** = agrees with a prediction we derived. **Failed** = a test we set in advance that did not pass.

**Colour key.** Blue is the real primes, orange and grey are random models, green is a second height or a second model, black dotted lines are fits.

## 1. The comet, and what dividing does to it

![Left: scatter of the number of partitions against 2n up to 4 × 10^8, a fan of blue bands rising from left to right. Right: the same counts divided by the Hardy–Littlewood prediction, a green cloud centred on 1 that narrows as 2n grows, log horizontal axis](/n-prime/goldbach/gb01_comet.png)

**What you see.** Left: the comet, 120,000 random even numbers up to 400 million. The bands are the singular factor: numbers divisible by 3 sit on a band 2 times higher, by 5 another 4/3 higher, and so on. Right: divide every count by the Hardy–Littlewood prediction and the bands collapse onto 1.

**How we counted.** Not one pair at a time. Mark every odd prime as a 1 in a long list, and a single *fast Fourier transform* of that list gives all 200 million counts at once, in 22 seconds. We then checked 3,038 of them by direct counting: no mismatch.

**What to notice.** The average of the ratio goes 0.987, 0.996, 0.9989, 0.99965, 0.99985 across the decades from 10⁴ to 4 × 10⁸, and 0.999989 at 10¹⁰. **Known.**

## 2. The wobble is three times quieter than chance

![Line chart, Fano factor against height 2n from 10^5 to 10^10 on a log axis. The blue line for the real primes rises slowly from 0.20 to 0.34. The orange line for a random model wanders between 0.45 and 0.9. A dashed line at 1 marks independent pairs](/n-prime/goldbach/gb02_fano.png)

**What you see.** For each height we took up to 8 million consecutive even numbers, removed the prediction, and measured how big the leftover is relative to its expected size (the Fano factor F).

**What to notice.** The real primes give F = 0.20 at 10⁵, 0.31 at 10⁸, 0.32 at 10⁹ and **0.34 at 10¹⁰**. Independent pairs would give about 1. A random model of the primes that knows about divisibility by 3, 5, 7, 11 and 13 gives 0.45 to 0.89, and making it smarter (divisibility up to 97) only brings it to 0.58.

**A failure, shown.** Our pre-set test also said the random model should land within 0.05 of 1. It did not. The reason is the measuring method: within one window we remove a slow trend, and in a random model part of the wobble *is* a slow trend, so it gets removed too. That is why we compare primes and models through the same method, and the primes stay about half of every model at every height. **Failed** (the calibration), **Measured** (the gap).

**Why it matters.** Physicists call counts with F < 1 *sub-Poissonian*: more orderly than raindrops. In 2004 Montgomery and Soundararajan showed, from the Hardy–Littlewood conjectures, that primes in short stretches are sub-Poissonian. This is the same kind of order in Goldbach sums.

## 3. Longer sums are quieter, on one straight line

![Line chart, Fano factor against u = ln y / ln 2n from 0.3 to 1. Three coloured lines for heights 10^7, 10^8 and 10^9 fall together from about 0.7 to 0.3, close to a black dotted line F = 0.855 − 0.569 u. A grey dashed line for the random model stays between 0.65 and 0.9](/n-prime/goldbach/gb06_partial.png)

**What we did.** Counted only the partitions whose smaller prime is at most y, for 14 values of y, at three heights, and measured F each time.

**What to notice.** With u = ln y / ln 2n on the horizontal axis, the three heights fall on one line:

```math
F \approx 0.855 - 0.569\,\frac{\ln y}{\ln 2n}
```

The slope, measured separately at each height, is 0.584, 0.539 and 0.576 (times 1/ln 2n). The random model shows no slope at all. **Measured.** This test was added after we saw section 2, so it was *not* fixed in advance. We flag it as exploratory until a new height confirms it.

**Why it matters.** For primes in a short stretch of length h, Montgomery and Soundararajan's formula has the same shape, 1 − (ln h)/(ln x), with slope 1. Here the slope is about 0.57. Nobody (as far as we found) has derived the Goldbach version, so this gives theory a number to aim at.

## 3b. Can Hardy–Littlewood explain the line? Half of it

![Line chart of the Fano factor against u for three heights. Solid measured lines fall from 0.7 to 0.3. Dashed Hardy–Littlewood predictions fall in parallel from 0.85 to 0.65. Dotted lines with the predicted drop doubled lie on top of the measurements](/n-prime/goldbach/gb07_theory.png)

**What we did.** We worked out, with pen and paper and then by computer, what the Hardy–Littlewood rules predict for the wobble, with **no number fitted to the data**. Keep the real small primes p, treat 2n as random, and use Hardy–Littlewood's odds for 2n − p (and for two such numbers together) being prime, prime by prime. We checked each step of the algebra by listing all 15,015 cases modulo 3·5·7·11·13.

**What came out.** The prediction is below 1 (sub-Poissonian) and falls on a straight line in ln y, the same shape as the data. So the order is built into the Hardy–Littlewood local structure. **But it gets only half the size:** at all 41 measured points the predicted drop below 1 is 0.49 ± 0.02 of the real drop, with no trend. Double the predicted drop and it matches the data to within 0.025 (dotted lines).

**Honest status: partial.** The shape is explained, the size is not. A clean factor of two usually means a missing symmetric piece. Our guess is the small primes' own pattern relative to 2n, which a model that keeps them fixed cannot see. That is not shown yet. **Model (partial).**

## 4. Neighbours wobble together, where the twin factor says

![Bar chart of the correlation between the leftovers of 2n and 2n + 2h for h from 1 to 60, at 10^10. Bars at h = 3, 6, 9, 15, 30, … point up and others point down; orange circles from the formula sit on top of the bars](/n-prime/goldbach/gb03_correlation.png)

**The idea.** G(2n) and G(2n + 2h) share pieces: if 2n = p + q, then 2n + 2h = p + (q + 2h). So their leftovers should be linked through pairs of primes q and q + 2h, whose frequency is set by the **twin-type factor** S₂(2h) (bigger when h is divisible by 3, 5, …, scaled so its average is 1). Our prediction, fixed in advance: correlation = β · (S₂(2h) − 1).

**What to notice.** At 10¹⁰ the measured correlations follow the formula with r = 0.969. In all 14 windows above 300,000, r is between 0.94 and 0.97, and the intercept is close to 0 as predicted. The leftovers of 2n and 2n + 6 move together; those of 2n and 2n + 2 move against each other. **Model, passed.**

**Not understood.** The size β wanders between 0.03 and 0.16 from window to window. A sharper version of the test (shifts with a prime factor above 13) needs windows bigger than 8 million: **undecided**.

## 5. The smallest prime is ordinary (a useful negative)

![Log-log chart: share of even numbers near 10^8 whose smallest Goldbach prime exceeds x, against x from 3 to 800. The blue data line and an orange and a green model line lie on top of each other down to 10^-4](/n-prime/goldbach/gb04_pmin.png)

**What we did.** For every even number up to 400 million, found the smallest prime p such that 2n − p is also prime. All 32 record holders match the published list (OEIS A025018/A025019): the largest, 335,070,838, needs p = 1427. **Known.**

**What to notice.** A model in which each candidate 2n − p is prime *independently*, with the right odds for its divisibility by primes up to 97, predicts the whole distribution: within 0.2% for most even numbers, within 9% even in the 1-in-2,000 tail, and the average (32.7 against 32.6). **Negative result:** the order of section 2 lives in the bulk of the sum, not at its start.

## 6. Where the pairs sit (entropy check)

We also binned *where* the smaller prime falls (p/2n from 0 to ½) for 80 even numbers and compared with the Hardy–Littlewood density. The difference is noise, but **quieter noise**: 0.6 of what independent counts would give, at every height. That fits section 3: a bin is a short sum, so it cancels less than the whole. **Measured.**

## What we can and cannot say

- **Can:** Goldbach counts are much more regular than independent pairs, in a way that random models of the primes miss, with a clean slope law and a neighbour law tied to the twin-prime factor.
- **Cannot:** say anything about whether some huge even number has no partition. Regularity of the average says nothing about one exception.
- **Open:** find the missing factor of two in the Hardy–Littlewood derivation (section 3b), and test the line at 10¹¹ and 10¹² (each window at 10¹¹ takes about 3 hours on 4 cores).

**Sources.** Hardy and Littlewood (Acta Math. 1923); Oliveira e Silva, Herzog and Pardi (Math. Comp. 2014); Montgomery and Soundararajan (Comm. Math. Phys. 2004); Granville, van de Lune and te Riele (1989); Fujii (1991) and Goldston and Suriajaya (2023) on average Goldbach counts; Friedlander and Goldston (1995) and Goldston, Ziegler Hunts and Ngotiaoco (2017) on singular-series averages; Gaudin (Zenodo 2026) on correlations of the singular factor itself; Wang Liang et al. (2006) on the comet's self-similarity. Full references in the paper.
