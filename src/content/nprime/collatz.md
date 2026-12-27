---
title: "Collatz as an emergent system: where the 3x+1 rule changes behaviour"
summary: "The Collatz rule (halve if even, 3n+1 if odd) studied as a system with a control knob. One family of rules contains 3x+1, 5x+1 and 7x+1; a single random-walk model predicts both sides of its tipping point at θ = 2; cycles are born at every number 2^(L/a); and the 3x+1 tree has traffic highways. Tests fixed in advance, failures shown. No proof is claimed."
status: In progress
order: 7.57
theme: conjectures
date: 2026-12-07T16:10:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Machine-checked proof (Lean 4)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/Collatz.lean" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/COLLATZ.md" }
  - { label: "Tests fixed before each run (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/COLLATZ_PREREG.md" }
  - { label: "Paper draft v1.2 (PDF)", href: "/downloads/science/n-prime/Collatz-Family-Paper-v1.2.pdf" }
  - { label: "All verdicts (JSON)", href: "/n-prime/collatz/results.json" }
  - { label: "Related: when does a crowd become more than its members?", href: "/n-prime/emergence/" }
parts:
  - { name: "3x+1 run for every start below 10⁹ (steps, spread, record)", done: true }
  - { name: "The θ family: 181 rules either side of the tipping point θ = 2", done: true }
  - { name: "Where cycles are born (resonances at 2^(L/a))", done: true }
  - { name: "Entropy and information in the odd/even pattern", done: true }
  - { name: "The 3x+1 tree as a network (traffic, highways)", done: true }
  - { name: "Paper draft (on Publications as Draft)", done: true }
  - { name: "Constant C(a, L) of the cycle law, and the highway exponent at larger sizes", done: true, note: "C(a, L) derived with no free parameter (0.94 to 1.22 of measured); highway exponent 1.88 to 2.18 at 10× size" }
versions:
  - version: "1.4"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Collatz-Family-Paper-v1.4.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 086a94f6ec76fe82284b3633694797a74f46c4578560320c7d3240b3513eb261"
  - version: "1.2"
    time: 2026-12-07T18:30:00-05:00
    pdf: /downloads/science/n-prime/Collatz-Family-Paper-v1.2.pdf
    changes:
      - "At θ = 5/2 the random-walk law gives 1 − r = 0.65092, within 0.07% of the Kontorovich–Lagarias exponent η₅ ≈ 0.65049. The family n/2, ⌈θn⌉ is credited to Mignosi (1995), with Brocco (1995). Part of the verification pass of 7 December 2026 (see /n-prime/verification-b/)."
      - "PDF SHA-256 ff6dc4c983d1b53034a8aebea066d96d1e898c300206d53b1eae65b4e48c097f"
      - "Source bundle SHA-256 e2a907396c11f3573a02c41bf8c94c706ebd23ea2f0f09469a3f2e00fc372aad"
  - version: "1.1"
    time: 2026-12-07T18:06:00-05:00
    pdf: /downloads/science/n-prime/Collatz-Family-Paper-v1.1.pdf
    changes:
      - "Second, larger pre-registered test of the loop law: 21 resonances, complete counts."
  - version: "1.0"
    time: 2026-12-07T16:14:00-05:00
    pdf: /downloads/science/n-prime/Collatz-Family-Paper-v1.0.pdf
    changes:
      - "First draft."
---
**N Prime study C.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First run, 7 December 2026.

**✓ Machine-checked (Lean 4 + Mathlib).** As part of [machine-checked proofs](/n-prime/proofs/), the cycle theorem is checked in full (θ^a < 2^L, the smallest odd member is below 1/(2^(L/a) − θ), and so no cycle exists just above 2^(L/a)), together with the exact 2-cycle count. The condition that θy is never a whole number is proved for irrational θ and for every θ = p/2^k used in the runs.

**The rule.** Pick a whole number. If it is even, halve it. If it is odd, triple it and add one. Repeat. Start at 27 and you climb to 9,232 before falling to 1 after 111 steps. The Collatz conjecture says every start ends at 1. It has been checked by computer up to about 2.4 × 10²¹ (2⁷¹), and Terence Tao proved in 2019 that almost every orbit gets almost as low as you like, but nobody has a proof. **This page does not claim one.**

**The question here is different.** Physicists study a system by turning a knob and watching where its behaviour changes. The Collatz rule has no knob, so this study gives it one, and asks: where does the behaviour change, what creates loops, and is there a law that predicts all of it?

**The short answer.**

1. The Collatz rule is one point (θ = 3/2) on a family of rules, *halve if even, multiply by θ and round up if odd*. The same family contains 5x+1 (θ = 5/2) and 7x+1 (θ = 7/2). It has a **tipping point at θ = 2**: below it orbits come down, above it they fly off.
2. **One coin-flip model predicts both sides**: how long orbits take to come down (2/ln(2/θ) steps per factor e), and, above the tipping point, how rare it is for an orbit to come back (a power law n^−r). For 5x+1 it comes within 0.07% of a known exponent of Kontorovich and Lagarias; for the whole family it is new.
3. **Loops are born at every number 2^(L/a)**, such as √2, ∛2 and 2^(2/3). Just above such a number, loops of that kind cannot exist (proven, elementary). Just below it, their number grows like 1/distance (measured at 21 resonances, 16 of them fixed in advance, including four above θ = 2). It looks like a whole staircase of tipping points.
4. The odd/even pattern is a **fair coin** while the number is large, and loses entropy only in the final funnel where all orbits merge.
5. Run backwards, 3x+1 is a tree with **highways**: 94% of all starts pass through 5.
6. **Primes are ordinary** to this rule. A useful negative.

## Start here: words used on this page

- **Orbit:** the list of numbers you get by applying the rule again and again.
- **Steps to 1:** how long the orbit takes to reach 1. Here we use the *shortcut* rule, which does "3n+1, then halve" as one step, so 27 takes 70 steps.
- **θ (theta):** the multiplier for odd numbers. θ = 3/2 is the Collatz rule, because (3n+1)/2 is 3n/2 rounded up.
- **Cycle (loop):** an orbit that returns to where it started, like 1 → 2 → 1.
- **Labels:** **Proven** = a theorem (with the reference). **Known** = published before, reproduced here. **Measured** = computed here, could change with more data. **Model** = agrees with the coin-flip model. **Failed** = a test we set in advance that did not pass.

**Colour key.** Cream is the Collatz rule, orange is the model's prediction, blue and red are measurements below and above the tipping point.

## 1. One knob, three famous rules

![Line chart: size of the number (log scale) against step, for the start 27 under four rules. The cream 3x+1 line climbs to about 10^4 and falls to 1 after 70 steps; θ = 1.9 wanders and comes down later; θ = 2.1 and 5x+1 climb off the top of the chart](/n-prime/collatz/k01_orbits.jpg)

**What you see.** The same start, 27, under four rules. Each odd step multiplies by θ (rounded up), each even step halves.

**Why it happens.** Roughly half the steps are odd and half are even, like coin flips. An odd step multiplies by θ, an even step by ½. Over two steps the number changes by θ/2 on average. If θ is below 2 that shrinks, if above it grows. So θ = 2 is the tipping point. This coin-flip picture is a standard heuristic (Lagarias and Weiss, 1992), **not a proof**.

## 2. The known part, checked at scale

![Left: scatter of steps to reach 1 against the start, up to 10^9, with an orange line 6.95 ln n through the middle. Right: histogram of steps for starts between 10^8 and 10^9, with an orange bell curve on top](/n-prime/collatz/k02_stopping.jpg)

**What we did.** Ran every start below one billion to 1 (13.5 seconds, using the answers for smaller starts).

**What to notice.** The average number of steps grows as 6.966 · ln n, against the model's 6.952 (0.2% off). The spread is a bell curve, and its width is 7% below the model value but closing in as n grows. The longest orbit below a billion starts at 670,617,279. **Known** (Borovkov and Pfeifer 2000; Kontorovich and Lagarias 2009). We reproduced it to make sure the code is right.

## 3. The model predicts the whole family

![Left: steps needed per factor e of the start, against θ from 1 to 2, log scale. Blue dots follow the orange model curve 2/ln(2/θ), which shoots up near θ = 2. Right: the exponent r against θ from 2 to 3.6; red dots follow the orange model curve, with 5x+1 and 7x+1 marked](/n-prime/collatz/k03_family.jpg)

**Left, below the tipping point.** For 140 rules between θ = 1.02 and 1.995, we ran two million starts each. The steps needed follow the model, 2/ln(2/θ), and blow up at θ = 2, the same "critical slowing down" seen in physical phase transitions. **Model.** But our pre-set bar (90% of rules within 5%) was **failed**: 79% passed, and the misses sit at two loop-rich multipliers (1.188 and 1.413, see section 4) and near θ = 2, where two million starts are too few and some orbits get caught in the loops of section 4.

![Log-log chart: share of orbits that ever fall below 64, against the start n up to 10^12, for four rules above θ = 2, with straight-line predictions of slope −r](/n-prime/collatz/k04_fall.jpg)

**Right, above the tipping point.** Most orbits escape for ever (as far as we can follow them). The share that ever comes back falls as a power of the start, about n^−r. The coin-flip model gives r exactly: it is the positive solution of ½θ^−r + ½·2^r = 1. Across 41 rules, 90% matched within 15%. For 5x+1: measured 0.354, model 0.349. For 7x+1: 0.623 against 0.626. **Model.** For 5x+1, 1 − r = 0.6509, within 0.07% of the exponent 0.6505 that Kontorovich and Lagarias found for 5x+1 in 2009 from the backwards tree (their model also tracks residue classes, which accounts for the small difference). Seeing it as one point of a curve over the family is, as far as we can tell, new.

**A consequence.** Just above θ = 2, the start size where escape becomes the rule grows like e^(c/ε), much faster than the power law found for crowds on the [emergence page](/n-prime/emergence/). Model only; not tested separately.

## 4. Where loops are born (flagged)

![Number of distinct cycles against θ from 1 to 2. Most rules have only a few. Tall spikes stand just left of dotted lines at 2^(1/4), 2^(1/3), 2^(1/2) and 2^(2/3). Near θ = 2 an orange staircase of proven 2-cycles rises](/n-prime/collatz/k05_cycles.jpg)

**What we found.** Most rules have 0 to 3 loops besides 1 → 2 → 1. A few have many: 66 at θ = 1.41284, 18 at 1.2585, 11 at 1.1882. Those sit just below √2, ∛2 and 2^(1/4). That was a surprise, so we stopped, wrote down why, fixed a new test, and only then ran it.

**Why.** A loop with *a* odd steps and *L* halvings multiplies by θ (plus a little from rounding up) *a* times and halves *L* times, and must end where it started. Rounding up only ever adds. So

> θ^a < 2^L, and the smallest odd number in the loop is below 1 / (2^(L/a) − θ).

So every number 2^(L/a) is a birth point. Just above it, that kind of loop is impossible. Just below it, the loops are allowed up to a size that grows like 1/distance. **Proven** (elementary; for 3x+1 it is the classical loop inequality of Steiner 1977 and Eliahou 1993). All 1,378 loops we found obey it.

![Log-log chart: number of loops of each kind against the distance δ below 2^(L/a), for five resonances. All five lines fall with slope near −1, parallel to a dashed line for the proven 2-cycle case](/n-prime/collatz/k09_resonance.jpg)

**The new measurement.** The number of loops actually present also grows like 1/δ, at all five resonances we tested (slopes −0.80 to −1.09), and is zero just above. **Measured**, candidate-new. The size of the constant in front, and why it falls for longer loops, is open.

**More tests (fixed before measuring).** After nihal asked for more tests, a second, larger test was written down and committed before any of it was run: all 17 resonances 2^(L/a) with L smaller than a and a up to 7 (12 of them never looked at before), plus four resonances **above** the tipping point (2^(4/3), 2^(3/2), 2^(5/3) and 4), each at distances from 0.00001 to 0.01 on both sides, with every start below a million. Because of the proven bound, these counts are complete: every loop of each kind was found, not a sample.

![Left: fitted exponent for each of 21 resonances, labelled L/a, all between 0.94 and 1.12, blue below θ = 2 and red above it, inside a ±15% band around 1. Right: the constant C(a, L) on a log scale, falling from 0.5 for a = 1 to below 0.01 for a = 7](/n-prime/collatz/k10_resonances.jpg)

**Result.** All 21 exponents lie between 0.94 and 1.12, so the 1/distance law held at every resonance tested (the bar was 80% within 15%). It holds above θ = 2 too, where almost every orbit escapes: loops are still born at the resonances there. Of 144,589 loops, none breaks the bound and none appears just above a resonance. **Measured.** The number in front, C(a, L), falls fast as loops get longer (0.5 for one odd step, about 0.09 for two, 0.0006 to 0.005 for seven) and grows with L. Its form is derived in the next paragraph.

**The constant C(a, L), derived (added 10 December 2026).** Count the loops by their parity pattern. A loop with a odd steps and L halvings has a pattern of a + L symbols, and for coprime a and L there are binom(a+L, a)/(a+L) distinct patterns up to rotation. Treat the parities along an orbit as fair coin flips, so a given pattern of a + L steps is followed with probability 2^−(a+L). Over one loop the start is multiplied by θ^a/2^L = 1 − ε, with ε ≈ a·δ·2^(−L/a) just below the resonance, while the rounding up at each odd step adds a bounded amount R. A start x closes the loop when εx = R, and summing over x gives 1/ε loops per pattern. Together:

```math
C(a, L) \approx \frac{1}{a+L}\binom{a+L}{a}\, 2^{-(a+L)}\, \frac{2^{L/a}}{a}.
```

There is no free parameter. It gives exactly 1/2 for a = 1 (the proven 2-cycle count) and 0.0884 for a = 2, L = 1 (measured 0.0884). Across all 21 measured resonances, measured over predicted is between 0.94 and 1.22, median 1.06 ([numbers](https://github.com/nihalunfc/nprime/blob/main/docs/results/collatz/C_followup.json)). The excess grows with L/a, which points to the coin-flip assumption: after many halvings the parities are not quite fair. **Model (heuristic derivation), exact for a = 1.**

**Why it matters.** The Collatz rule sits at θ = 3/2. The resonances closest above it are 2^(3/5), 2^(10/17), 2^(17/29), ... which come ever closer to 3/2. A loop in 3x+1 would have to be one of these, with its smallest member below 1/(2^(L/a) − 3/2). The computer checks to 2⁷¹ already rule out every such loop up to enormous lengths. This page re-derives that picture from the family; it does not add a new bound for 3x+1.

## 5. Order and disorder in the odd/even pattern

![Left: entropy per step against block length; the blue line for orbits above about a million stays at 1 bit, the red line for whole orbits drops to 0.95. Right: share of the variance of the step count explained by the lowest k binary digits of n, rising in a straight line along an orange model line](/n-prime/collatz/k06_information.jpg)

**Left.** Write each orbit as a string of odd (1) and even (0). While the number is above about a million, that string is as random as fair coin flips (0.997 bits per step for blocks of 12, and 49.98% odd). Over whole orbits it drops to 0.954 bits per step, because every orbit ends in the same few paths (… 40, 20, 10, 5, 8, 4, 2, 1). Order emerges only at the end, where orbits merge. Our pre-set test on whole orbits **failed** for that reason; the test on the large part **passed**.

**Right.** If you know the last k binary digits of a start, you know its first k odd/even moves exactly (Terras, 1976). Each extra digit explains the same small slice of the step count: 0.79% per digit at n near 5 × 10⁸, against 0.73% from the model. **Model.**

## 6. The tree of all orbits

![Left: log-log scatter of how many starts below 10^8 pass through each number m, coloured by m mod 3, around an orange line 6.95·N/m. Right: share of numbers whose traffic exceeds w, falling with slope near −2 at the end](/n-prime/collatz/k07_tree.jpg)

**What you see.** Run backwards, every number m comes from 2m, and also from (2m − 1)/3 when that is a whole number. So the orbits form a tree with 1 at the root. We counted, for every m below a million, how many of the 100 million starts pass through it.

**What to notice.**
- On average a number of size m is visited by 6.95 · N/m starts. That 6.95 is the same constant as in section 2. It has to be: adding up all visits adds up all steps.
- Numbers of the form 3k+2 carry twice the traffic of numbers 3k+1 (13.6 against 6.84), as a two-type branching model predicts. Multiples of 3 carry almost none: you can only reach them by halving.
- There are **highways**: 94% of all starts pass through 5, 48% through 13, 46% through 40 and 17.

**What failed.** We predicted (in advance) that the heaviest highways thin out with tail exponent 2. On the planned range we measured 1.65: **failed**. A follow-up on larger numbers moves it to 1.95 to 2.1, so it may hold in the limit, but we did not plan that follow-up, so it stays a hint.

**At ten times the size (added 10 December 2026).** We repeated the tail measurement with every start below 10⁹ and every node below 10⁷, ten times the earlier sizes. In the decade 10⁵ to 10⁶ the Hill estimate is 1.95 to 2.18, as before, and in the new decade 10⁶ to 10⁷ it is 1.88 to 2.01 (nodes 1 and 2 mod 3, top 1% and 0.2%). At both sizes the exponent sits within about 0.2 of 2 and does not drift away. That supports exponent 2 in the limit, but the pre-registered test on the planned range still counts as failed. **Measured.**

## 7. Things that gave nothing

![Number of loops of the rule 3n + b against b for odd b below 1000. Most b have 1 to 15 loops; b = 499 stands out with 53](/n-prime/collatz/k08_affine.jpg)

- **Primes are not special.** Primes take 0.005 ± 0.007 more steps than odd non-primes of the same size and the same last binary digits. Nothing.
- **3n + b.** Prime b have far fewer loops than other b (4.6 against 12.0 on average), but only because a loop of 3n + d, scaled up, is a loop of 3n + b whenever d divides b. Counting only new loops, prime and other b are the same (3.6 against 3.8). The outlier b = 499, with 53 loops mostly 16 or 32 steps long, comes from 13 × 499 = 2¹⁶ − 3¹⁰. **Known** mechanism (Lagarias 1990).
- **No escapes** for any 3n + b with b below 1000 and start below a million.

## Every pre-set test

| Test | Prediction | Result | Verdict |
|---|---|---|---|
| Steps to 1 | 6.952 · ln n | 6.966 · ln n | pass |
| Spread | variance 101.4 · ln n | 94.4 · ln n, rising | pass |
| Coin-fair pattern, whole orbits | ≥ 0.99 bit/step | 0.954 | **fail** |
| Coin-fair pattern, large part | ≥ 0.995 bit/step | 0.997 | pass |
| Digits know a fixed slice | 0.0073 per digit | 0.0079 | pass |
| Steps below θ = 2 | 90% of rules within 5% | 79% | **fail** |
| 2-cycles n → 2n → n | exactly odd n < 1/(2 − θ) | exact at all 140 rules | pass |
| Escape exponent above θ = 2 | 80% of rules within 15% | 90% | pass |
| Loop bound | no loop breaks it | 0 of 1,378 | pass |
| Loops grow like 1/δ | 4 of 5 slopes within 20% of −1 | 4 of 5 | pass |
| No loops just above 2^(L/a) | none | none | pass |
| Loop law, 17 more resonances below 2 (fixed in advance) | 80% within 15% of 1/δ | 17 of 17 | pass |
| Loop law, 4 resonances above 2 | 3 of 4 within 15% | 4 of 4 | pass |
| Bound and one-sidedness, second test | no exception | 0 of 144,589 | pass |
| Traffic ∝ N/m, single numbers | slope −1 ± 3% | −0.71 | **fail** |
| Traffic ∝ N/m, averaged | slope −1 ± 5% | −1.053 | **fail** (just) |
| Highway tail | exponent 2 ± 15% | 1.65 | **fail** |

## What is new and what is not

**Known, reproduced:** the family itself (Mignosi's map T_β, 1995, with Brocco's 1995 result that it has infinitely many loops when β is a Pisot or Salem number), the step count and its spread, the 5x+1 exponent (to 0.07%), the loop inequality for 3x+1, the 3n + b inheritance and the case b = 499.
**Candidate-new** (checked by literature searches, not by an expert yet): one escape law for every θ above 2; loops born at every 2^(L/a) with a 1/δ count law; the digit-information line; the traffic sum rule, the factor-2 split and the highway tail of the tree.

**References.** Terras (1976) Acta Arithmetica 30; Steiner (1977); Lagarias (1985) American Mathematical Monthly 92; Lagarias (1990) Acta Arithmetica 56; Lagarias and Weiss (1992) Annals of Applied Probability 2; Eliahou (1993) Discrete Mathematics 118; Borovkov and Pfeifer (2000); Simons and de Weger (2005) Acta Arithmetica 117; Kontorovich and Lagarias (2009) arXiv:0910.1944; Tao (2022) Forum of Mathematics Pi 10, arXiv:1909.03562; Barina (2025) Journal of Supercomputing; Vasilyev (2026) arXiv:2611.10311; Mignosi (1995) Journal of Number Theory 55; Brocco (1995) Journal of Number Theory 52.
