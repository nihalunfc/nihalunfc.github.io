---
title: "N Prime Bench"
summary: "A fair test for new prime equations, built so that a computer cannot cheat by memorising the primes: four tasks, training data that stops far below the test data, fixed rules and scores. Classic formulas, N Prime's own candidates and machine-learning models are all scored on it. Its first find: N5, a quadratic that beats N1 by 19% on numbers it never saw."
status: In progress
order: 7.1
theme: primes
date: 2026-12-06T20:52:00-05:00
updated: 2026-12-10T03:42:00-05:00
links:
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BENCH.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/bench/results.json" }
  - { label: "New equations (N1–N4)", href: "/n-prime/equations/" }
parts:
  - { name: "Tasks, ranges, rules and scores fixed", done: true }
  - { name: "Classic, N Prime and machine-learning baselines scored", done: true }
  - { name: "First find: N5", done: true }
  - { name: "Kaggle-ready package", done: true }
  - { name: "Kaggle publishing dropped (Principal Investigator, 6 Dec 2026)", done: true }
  - { name: "Task T: exact answers under a time limit", done: true, added: 2026-12-10 }
  - { name: "Bigger searches (GPU), more tasks", done: false, state: closed, note: "Not pursued: the CPU runs found no formula that beats the known ones (see the negative-results register), so a GPU scale-up of the same search was dropped in favour of the derivation-from-nature track" }
---
**Phase 5 of N Prime.** Nihal Sulaiman, Principal Investigator. Version 1, 6 December 2026.

**The question.** Can machine learning find a better equation for the primes? To answer that honestly you first need a test it cannot cheat on. A computer can learn the first million primes by heart and look brilliant; the real question is whether its formula still works on numbers a thousand times bigger that it never saw. N Prime Bench is that test.

**The short answer.** Not on its own. Every pure machine-learning model fails badly once it leaves its training range, because what decides where the primes fall at large sizes is hidden in the zeros of the zeta function, not in any smooth curve. Machine learning helps when it is given that theory to build on. And a search guided by number theory found a new best formula for one task, **N5**.

## Start here: words used on this page

- **Training range:** the numbers a model is allowed to learn from.
- **Test range:** different, much larger numbers used only for scoring. The model never sees them.
- **Extrapolation:** predicting outside the range you learned from. This is the hard part, and the whole point.
- **Leakage:** any way a model could see or memorise the test answers. The rules below block it.
- **RH units:** for counting tasks, errors are divided by √x / ln x, the size of error the Riemann hypothesis allows. A score of 1 is "as rough as allowed"; 0.03 is 33 times better.

**The colour key.** Cream bars are classic formulas, **blue** bars are N Prime's own candidates, **orange** bars are machine learning or computer search.

## The tasks

| Task | You give | Learn from | Scored on (never seen) | Score |
|---|---|---|---|---|
| **G**, generator | a formula f(n) | n below 100,000 | 600,000 inputs between 1 million and 100 million | share of outputs that are prime |
| **C**, counting | a formula for π(x), the number of primes up to x | x up to 100 million | 24 values of x between 1 billion and 1 trillion | average error in RH units |
| **N**, n-th prime | a formula for the n-th prime | n up to 5 million | 24 values of n between 100 million and 30 billion | how many primes away the answer lands (median) |
| **K**, constant | one number that holds all the primes in its digits | | the first million primes | digits needed per prime |
| **T**, time limit | any method that returns the exact n-th prime | | n = 1, 10, 100, … | the largest n = 10<sup>k</sup> answered exactly within 10 seconds on one core |

## Rules that stop cheating

1. **Test far away.** Every test range starts 10 to 1,000 times beyond the training range.
2. **New test numbers every time.** The test values are drawn at random when scoring starts, so nobody can learn them in advance.
3. **Formulas must be short.** In the formula track, an entry is one expression of at most 40 operations and 8 numbers. That is roughly 400 bits of information, far too little to hide a list of answers.
4. **No shortcuts.** No prime lists, sieves, primality tests or exact prime-counting programs are allowed. The zeta zeros are allowed: they are part of the mathematics, not a list of primes.
5. **Open track.** Any model may enter, but it may learn only from the training range and only from the number itself, and its size is reported.
6. **An independent referee.** The right answers come from exact counting methods that are not formulas, checked against published values.

## Results

![Bar chart, log scale, task C: N2 with 1,000 zeros scores 0.031 and N2 with 100 zeros 0.065 (blue); the ML hybrid 0.175 and R(x) 0.177; li(x) 1.17; symbolic regression 55.6; Legendre 424; gradient boosting 5,079; x/ln x 10,932; the neural net 126,564](/n-prime/bench/b01_counting.jpg)

**Task C, counting the primes.** Lower is better. N Prime's N2 (Riemann's formula with 1,000 zeta zeros) is best, about 6 times better than Riemann's R(x). The neural network and gradient boosting learned x up to 100 million perfectly well, then predicted nonsense beyond it: up to 126,000 RH units off. Symbolic regression, which searches for a formula, found 0.99978 × li(x) plus three small correction terms. That looks sensible but still lands 300 times further off than R(x). Training machine learning only on what R(x) gets wrong (the "hybrid") changes almost nothing: 0.177 becomes 0.175.

![Bar chart, log scale, task N: N3 with 1,000 zeros 182 primes away, N3 with 100 zeros 432, ML hybrid 999, R inverse 1,290, li inverse 8,036, Cipolla 164,302, symbolic regression 6.8 million, gradient boosting 25 million, n ln n 145 million, neural net 633 million](/n-prime/bench/b02_nth_prime.jpg)

**Task N, finding the n-th prime.** N3 lands a median of 182 primes away at sizes up to 30 billion. Here the hybrid does help: learning what R⁻¹(n) gets wrong cuts its miss from 1,290 to 999 primes. The zeta zeros still do 5 times better.

![Bar chart, task G: N5 0.280 and N1 0.236 (blue); Fung–Ruby 0.195, Euler 0.190, Legendre 0.166 (cream); the search on training counts only 0.164 (orange)](/n-prime/bench/b03_generator.jpg)

**Task G, prime generators.** Higher is better. The new **N5 = n² + n + 231,112,550,010,887** gives prime outputs 28.0% of the time on the test range, against 23.6% for N1 and 19.0% for Euler's famous n² + n + 41. A search that only counted primes on the training range, with no theory, did worst of all.

**A lesson in one table.** Judged on the training range (n below 1,000), N1 looks like the winner and N5 looks poor:

| Formula | Prime share on training range | Prime share on test range |
|---|---:|---:|
| N5 | 29.0% | **28.0%** |
| N1 | **65.6%** | 23.6% |
| Euler | 58.1% | 19.0% |

N5's numbers start large (over 200 trillion), so at first they are less likely to be prime, but they keep their rate far better as n grows. Only data the model never saw shows which formula really is better. That is the reason this benchmark exists.

![Bar chart, task K: information floor 1.27 digits per prime, N4c 2.38, N4u 2.78, Fridman et al. 6.72](/n-prime/bench/b04_constant.jpg)

**Task T, exact answers against the clock (added 10 December 2026).** Tasks C and N reward small error; task T rewards speed with no error at all. Any method may enter, sieves included, and each answer is checked against two independent referees (the segmented sieve and Lucy's π(*x*) with a local sieve).

| Method | Largest n = 10<sup>k</sup> within 10 s | Time at that n |
|---|---|---|
| Willans' formula (exact, built on Wilson's theorem) | 10<sup>1</sup> | 0.001 s; n = 100 needs 2<sup>100</sup> terms |
| Counting primes by Wilson's theorem | 10<sup>3</sup> | 1.1 s |
| Segmented sieve | 10<sup>8</sup> | 5.0 s |
| Lucy's π(*x*), then a local sieve | **10<sup>11</sup>** | 5.7 s (p = 2,760,727,302,517) |

A closed formula that deserves the name would reach far beyond the last row. The exact formulas we know (Willans, Mills, N4) sit at the bottom, which is the measured form of the point made on [why primes resist a formula](/n-prime/resist/): being exact is easy, being fast is the hard part. *(Measured; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/NPB_task_T.json).)*

**Task K, constants.** N4 needs 2.4 to 2.8 digits per prime against 6.7 for the best earlier all-primes constant, and the information in the gaps sets a floor of about 1.3. No entry can go below that floor.

## How N5 was found

1. **Block the small primes.** A prime p can divide n² + n + A for some n only if 1 − 4A has a square root modulo p. For every prime up to 41, choose A so that it does not. Then no prime up to 41 can ever divide any value.
2. **Combine the choices.** The Chinese remainder theorem turns those choices into one A below 2 × 3 × 5 × … × 41 ≈ 304 trillion (15 digits, inside the rules).
3. **Score the rest with theory.** Sample 20 million such A and rank them by the Bateman–Horn constant over the primes from 43 to 3,000. No primality test is used at any point.
4. **Test on unseen data.** The winner scores 4.94 on the Bateman–Horn scale (N1: 4.12, Euler: 3.32), and on the test range it beats N1 by 19% and Euler by 47%. For n below 10 million it gives 2,977,116 primes, against 2,742,499 for N1.

**Honest status.** The method is the one Jacobson and Williams (2003) used with discriminants up to 70 digits; this particular 15-digit A did not appear in a web search. Like N1, N5 is composite at n = 0, and like every polynomial it slowly loses primes as n grows (Goldbach, 1752). N5 is a candidate: the Principal Investigator decides whether to adopt it.

## On Kaggle (not pursued)

The counting and n-th prime tasks are packaged in the format Kaggle uses for competitions: training and test files, a hidden answer key split into public and private parts, the scoring function and a starter notebook. The real competition uses a secret test draw. Rule 4 (no exact prime counting) cannot be enforced by Kaggle's software, so winning notebooks will be re-run on fresh test numbers and checked by hand.

<details><summary>For the maths-curious</summary>

C: score = mean |F(x) − π(x)| ln x / √x over x log-uniform in [10⁹, 10¹²]. N: rank error π(⌊P(n)⌋) − n, so 0 means p_n ≤ P(n) < p_(n+1); median of |·| over n log-uniform in [10⁸, 3·10¹⁰]; Kaggle uses |P − p_n| / ln p_n instead. G: purity over three blocks of 2·10⁵ consecutive n with random starts in [10⁶, 10⁸]. Referee: Lucy–Hedgehog π(x) in O(x^¾) and a segmented sieve. Formula grammar: + − × ÷ ^, log, sqrt, exp, floor, li, R, EXPL(x, K ≤ 1000), INV_LI, INV_R, INV_EXPL. Machine-learning baselines (scikit-learn): histogram gradient boosting and an MLP (2 × 64) on ln x predicting π(x) ln x / x (or p_n / (n ln n)); sparse regression (Lasso then least squares) on 12 terms such as li(x), x/ln² x, √x/ln x; hybrid = R(x) + (√x/ln x) · boosting(ln x). N5: 1 − 4A a non-residue mod every p ≤ 41, so ω(p) = 0 there; C(f) = ∏ (1 − ω(p)/p)/(1 − 1/p), Hardy–Littlewood normalisation C/2. Mean of test draws 0, 1 and 2.
</details>

## What comes next

1. Bigger searches: cubics and two-variable forms, and N5-style searches with more primes blocked. This is where rented GPUs would help.
2. A formula-search track for task C that is allowed to combine zeta zeros: can a learned weighting of the zeros beat N2?
3. ~~Publishing on Kaggle~~: dropped on 6 December 2026 by the Principal Investigator, because pure machine learning did not extrapolate. The research moved on to [primes in nature](/n-prime/nature/).
