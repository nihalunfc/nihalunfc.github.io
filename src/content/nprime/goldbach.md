---
title: "Goldbach's comet up close: how much the counts wobble, and why"
summary: "Every even number from 4 to 400 million, and exact windows up to a hundred trillion, split into sums of two primes. The Hardy–Littlewood formula gets the average right. The new part is the wobble around it: it is about three times smaller than chance, it shrinks in a regular way as the sum gets longer (and the Hardy–Littlewood rules, counted with the prime 2, predict exactly how much), and neighbouring even numbers wobble together exactly where a twin-prime factor says they should. The smallest prime in each sum shows nothing special. Tests fixed in advance, failures shown. No proof is claimed."
status: In progress
order: 7.58
theme: primes
date: 2026-12-07T16:20:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper draft v1.2 (PDF)", href: "/downloads/science/n-prime/Goldbach-Structure-Paper-v1.2.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Goldbach-Structure-Paper-v1.2-source.tar.gz" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/GOLDBACH.md" }
  - { label: "Tests fixed before the run (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/GOLDBACH_PREREG.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/goldbach/results.json" }
  - { label: "Related: Collatz as an emergent system", href: "/n-prime/collatz/" }
versions:
  - version: "1.4"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Goldbach-Structure-Paper-v1.4.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 94ab397336587bd1642ddacadc1be6a0ea1168920113db1c9cab8f76b574271e"
  - version: "1.2"
    time: 2026-12-08T00:30:00-05:00
    pdf: /downloads/science/n-prime/Goldbach-Structure-Paper-v1.2.pdf
    changes:
      - "The factor of two is found: it is the Hardy–Littlewood local factor of the prime 2 (2n − p is always odd, so it is prime with odds 2/ln q). With it the prediction has no fitted parameter and matches exact partial counts out of sample at 10^10, 10^12 and 10^14 (χ²/n = 0.24, 0.29, 1.6). New sections 3.4–3.5, Figure 5, Table 2. 10 pages."
      - "PDF SHA-256 8ddde6122bb670f78c17795b8d7692bfb2a95d5d77adaab0c678602debb99c17"
      - "Source bundle SHA-256 f30b2a153d66480c884feb3c8e99adda574756f7fa6334b7284c6c93457a6942"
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
  - { name: "Hardy–Littlewood derivation of the wobble: shape and size", done: true }
  - { name: "The factor of two: the prime 2", done: true }
  - { name: "Partial-count windows at 10¹², 10¹⁴ (out of sample)", done: true }
  - { name: "Closed form for the slope 0.574", done: false, state: limit, note: "Reduced exactly to one prime-pair sum; the slope drifts from 0.60 to 0.50 and seems to tend to ½. A derivation needs second-order Hardy–Littlewood pair counts over primes, which are unproven" }
---
**N Prime study GB1.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First run, 7 December 2026.

**The question.** Goldbach's conjecture (1742) says every even number from 4 on is a sum of two primes: 10 = 3 + 7 = 5 + 5, 100 = 3 + 97 = 11 + 89 = 17 + 83 = 29 + 71 = 41 + 59 = 47 + 53. It has been checked by computer up to 4 × 10¹⁸ (Oliveira e Silva, Herzog and Pardi, 2014), but nobody has a proof. **This page does not claim one,** and nothing on it makes the conjecture more or less likely.

**What we looked at instead.** Count the ways, G(2n). G(100) = 6. Plot G against 2n and you get a famous picture, the *Goldbach comet*. In 1923 Hardy and Littlewood wrote down a formula for its average size. We asked what is left over once you divide by that formula: is the leftover just noise, or does it have structure?

**The short answer.**

1. The Hardy–Littlewood formula is right on average, to 1 part in 100,000 at ten billion. **Known**, reproduced.
2. The leftover is **far quieter than chance**: about three times less variance than if the pairs were independent coin flips. Random models of the primes do not reproduce this. **Measured, new as far as we found.**
3. The quieting follows **one straight line**: count only sums whose smaller prime is at most y, and the wobble falls in proportion to ln y / ln 2n, with the same slope at 10⁷, 10⁸ and 10⁹. **Measured, found after the fixed tests, so flagged.** The Hardy–Littlewood rules predict this line, size included, once the prime 2 is counted, and the prediction holds out of sample up to 10¹⁴ (section 3c). **Model, passed.**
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

## 3b. Can Hardy–Littlewood explain the line?

![Line chart of the Fano factor against u for three heights. Solid measured lines fall from 0.7 to 0.3. Dashed predictions using odd primes only fall in parallel from 0.85 to 0.65. Dotted full predictions, with the prime 2, lie on top of the measurements](/n-prime/goldbach/gb07_theory.png)

**What we did.** We worked out, with pen and paper and then by computer, what the Hardy–Littlewood rules predict for the wobble, with **no number fitted to the data**. Keep the real small primes p, treat 2n as random, and use Hardy–Littlewood's odds for 2n − p (and for two such numbers together) being prime, prime by prime. We checked each step of the algebra by listing all 15,015 cases modulo 3·5·7·11·13.

**First pass (7 December, v1.1).** Using the odds for the odd primes 3, 5, 7, … only, the prediction had the right shape but only half the size: at all 41 points the predicted drop below 1 was 0.49 ± 0.02 of the real drop. That left a factor of two open.

## 3c. The factor of two is the prime 2

![Left: Fano factor against u at 10^8, 10^10, 10^12 and 10^14; measured points with error bars sit on solid prediction lines; dotted lines without the prime 2 sit far above. Right: histogram of predicted over measured drop, grey bars near 0.5 without the prime 2, blue bars near 1.0 with it](/n-prime/goldbach/gb08_parity.png)

**The answer.** 2n − p is always odd. An odd number near x is prime with odds **2/ln x**, not 1/ln x, because half of all numbers (the even ones) are already ruled out. That factor 2 is Hardy–Littlewood's local factor for the prime 2, exactly like the factor 3/2 for the prime 3 and 5/4 for 5. The drop of the wobble below 1 is proportional to these odds, so leaving out the 2 halves it, at every point, which is the 0.49 seen on 7 December.

**Why the odds set the wobble.** A sum of yes/no events is quietest when each event is nearly certain. After the small primes have ruled out most candidates, each surviving 2n − p is prime with fairly high odds, and a coin that lands heads with probability w varies by w(1 − w), less than w. The higher the odds, the quieter the count. Counting the prime 2 doubles the odds, so it doubles the quieting.

**Test out of sample.** We counted partial sums exactly in windows of 8.4 million consecutive even numbers at 10⁸, 10¹⁰, **10¹²** and **10¹⁴** (the last two never used before), for y from 1,000 to 1,000,000. With the prime 2 counted, prediction and data agree with no fitted number: χ²/n = 0.24 at 10¹⁰, 0.29 at 10¹², 1.6 at 10¹⁴, and predicted over measured drop = 1.02 ± 0.04 over all 40 points (0.51 without the 2). The predicted slope of the line is 0.574 at every height; the slope measured on 7 December was 0.569. **Model, passed.**

**Where the slope comes from (added 10 December 2026).** The prediction can be reduced to one sum over pairs of the small primes. Up to terms of order 1/π(y),

```math
(1-F)\,\ln 2n \;=\; 2\,\big(1 - D(y)\big),\qquad D(y)=\frac{1}{\pi(y)}\sum_{p\ne p'\le y}\Big(Q(p'-p)\,g_p\,g_{p'}-1\Big),
```

where Q is the pair factor of the Hardy–Littlewood rules and g_p = 1/(1 − 1/((p − 1)(p − 2))). This matches the full prediction to 10⁻³. So the height 2n only enters through 1/ln 2n, which is why the slope is the same at every height, and the slope is twice the rate at which D(y) falls with ln y. Computing D(y) up to y = 10⁸ shows the slope is **not constant**: 0.60 for y up to 10⁶, 0.53 from 10⁴ to 10⁶, and 0.50 from 10⁶ to 10⁸. It seems to approach **½**, half the slope of 1 in Montgomery and Soundararajan's formula for primes in short intervals. The 0.574 we measured is the value over the range we could test, not a constant. **Numerical; the limit ½ is a conjecture.** A derivation would need the Hardy–Littlewood pair counts over primes with their second-order terms, which are themselves unproven, and we did not finish it. [Code](https://github.com/nihalunfc/nprime/blob/main/nprime/goldbach_slope.py) · [numbers](https://github.com/nihalunfc/nprime/blob/main/docs/results/GB2_slope_pair_sum.json).

**Other suspects, ruled out.** Counting each pair twice: the partial counts count each p once, and doubling the pair term instead gives nonsense (F between 6 and 4,000). The Montgomery–Soundararajan pair sum: it is what makes the line slope, and it was already in. Second-order Hardy–Littlewood terms: too small by a factor of 1,000. We also re-derived the whole formula a second way, for a sieve model we can simulate, and it matches simulations.

**Link to the time study.** In the flagship paper on the quantity of time, consecutive primes "remember" their residue modulo each small prime q, worth ln(q/(q − 1)) nats per gap. The factor 2 here is e raised to the q = 2 member of that family, ln 2: prime gaps are always even. The odd members were already in the first pass; only the prime 2 was missing.

**A measuring detail.** The first measurements removed a slow trend in blocks of 260,000 even numbers. When y is longer than a block, part of the real wobble is slow and gets removed, so the wobble looked a little smaller at large y than it is. The new test uses one scale for the whole window. **Measured.**

**What it means.** The extra regularity of Goldbach counts is not a new law beyond Hardy–Littlewood: it is what the Hardy–Littlewood rules predict, once every prime, including 2, is counted. **Model (conditional on Hardy–Littlewood).**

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
- **Can (8 December):** the size of the regularity follows from Hardy–Littlewood with no fitted number, once the prime 2 is counted, tested up to 10¹⁴.
- **Open:** a closed formula for the slope 0.574, the size β of the neighbour correlations, and a prediction for the full sums (where the measuring method matters most).

**Sources.** Hardy and Littlewood (Acta Math. 1923); Oliveira e Silva, Herzog and Pardi (Math. Comp. 2014); Montgomery and Soundararajan (Comm. Math. Phys. 2004); Granville, van de Lune and te Riele (1989); Fujii (1991) and Goldston and Suriajaya (2023) on average Goldbach counts; Friedlander and Goldston (1995) and Goldston, Ziegler Hunts and Ngotiaoco (2017) on singular-series averages; Gaudin (Zenodo 2026) on correlations of the singular factor itself; Wang Liang et al. (2006) on the comet's self-similarity. Full references in the paper.
