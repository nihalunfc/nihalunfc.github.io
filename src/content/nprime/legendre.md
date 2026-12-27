---
title: "How far is Legendre's conjecture from failing? Three independent routes"
summary: "Legendre's conjecture says there is always a prime between n² and (n+1)². It is unproved, even if the Riemann hypothesis is true. We measured how close it comes to failing in three ways that share no input: exact data (every n up to 10⁸, blocks up to 10¹⁶), a square-aware sieve model, and what proven theorems guarantee. All three agree: the worst case grows like log² n, while the conjecture allows 2n + 1. Several small exact facts are proved along the way, and the Erdős problem #458 range to 10²⁴ no longer assumes Legendre's conjecture. Paper v1.2 (draft, independently verified)."
status: In progress
order: 7.74
theme: primes
date: 2026-12-07T18:40:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v1.3 (PDF, draft)", href: "/downloads/science/n-prime/Legendre-Margin-Paper-v1.3.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Legendre-Margin-Paper-v1.3-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/LEGENDRE_PREREG.md" }
  - { label: "Code and write-up: nprime legendre", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/LEGENDRE.md" }
  - { label: "All results (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/L1_legendre.json" }
versions:
  - version: "1.3"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Legendre-Margin-Paper-v1.3.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 506b540ffcac56ec3b0051736fbe9db5817dd057876654fb6e98742e30e688e2"
  - version: "1.0"
    time: 2026-12-07T18:40:00-05:00
    pdf: /downloads/science/n-prime/Legendre-Margin-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: How far is Legendre's conjecture from failing? Three independent routes: exact data, sieve models, and explicit theorems. 9 pages, 5 figures."
      - "PDF SHA-256 8f403fbcbb4705c4dc91d22c72e7888744ff69d775063c684edc65643bd9b664"
      - "Source bundle SHA-256 8d7af9b86285d31675878ff1679eb280315bbcd613063be8f14f66b320c29c2f"
parts:
  - { name: "Pre-registration committed before any data", done: true }
  - { name: "Literature check (Sorenson–Webster, Bazzanella, CMS, BHP)", done: true }
  - { name: "Route 1: first prime after every n², n ≤ 10⁸, and blocks to 10¹⁶", done: true }
  - { name: "Route 1: exact counts of primes n² + k, k ≤ 100", done: true }
  - { name: "Route 2: square-aware sieve model and worst-case bands", done: true }
  - { name: "Route 3: theorems made explicit", done: true }
  - { name: "Erdős #458 tie-in", done: true }
  - { name: "Higher-order model to remove the small M2 residual", done: true }
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Study L1 of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026.

## The question

In 1912 Edmund Landau listed four problems about primes that he called unattackable. The third is **Legendre's conjecture**: between any two consecutive squares, n² and (n+1)², there is always a prime. Between 1 and 4 there is 2 and 3; between 100 and 121 there are 101, 103, 107, 109 and 113. Nobody has proved it will never fail, and even the Riemann hypothesis, if proved, would not be enough.

Two stronger relatives are tested too. **Oppermann's conjecture** puts a prime in each half of the interval. **Andrica's conjecture** says that √(next prime) − √(prime) is always below 1. Either one implies Legendre's.

The conjecture has already been checked by computer for every n up to 7 × 10¹³ (Sorenson and Webster). So this study does not try to check further. It asks a different question: **how big is the safety margin, and do independent ways of measuring it agree?**

## Three routes that share no input

1. **Exact data.** For every n up to 100 million we found the first prime after n² and the last prime before it, exactly. We did the same for a million consecutive n at each of 10⁹, 10¹⁰, …, 10¹⁶. We also counted exactly how many n up to 10⁸ make n² + k prime, for each k from 1 to 100.
2. **A model.** A "square-aware" random model: take the true numbers n² + 1, n² + 2, …, cross out those with a small prime factor, and treat the rest as prime with the right probability. It has no fitted parameter.
3. **Theorems.** What the best proven results guarantee, written out as numbers.

The tests and their pass marks were [published before any data was computed](https://github.com/nihalunfc/nprime/blob/main/docs/research/LEGENDRE_PREREG.md).

## Result 1: the margin is enormous, and all three routes agree

![Offset of the first prime after n² against what Legendre allows](/n-prime/legendre/l1_margin.png)

*What you see:* how far you have to walk past n² to reach a prime (dots), against how far Legendre's conjecture allows (red line, 2n + 1). *How to read it:* both axes are logarithmic. *What to notice:* the dots creep up like (log n)², the red line climbs straight up. Near n = 10¹⁶ the worst walk in a million squares was 1,076 steps; Legendre allows 20,000,000,000,000,001. *Where it breaks:* a picture is not a proof; the curves only show the trend in the data.

| Route | What it says about the worst case | What it says about failures |
|---|---|---|
| Data | at most 0.58 × log²(n²) up to 10⁸ and in every block to 10¹⁶ | none up to 10⁸ here, none up to 7 × 10¹³ in the literature |
| Model | same order; its 95% band holds 12 of 14 observed maxima | chance of any failure beyond 7 × 10¹³ below 10^(−10¹²) |
| Theorems | the Riemann hypothesis guarantees only about (44/25) n log n, short by a factor (22/25) log n | failures up to M are at most about √M (Bazzanella 2000) |

## Result 2: the first prime after a square is not a random gap

![Distribution of the first prime offset after n² against three models](/n-prime/legendre/l1_hist.png)

Squares have a fixed pattern of remainders. A square is never 2 more than a multiple of 3, so n² + 2 is a multiple of 3 whenever 3 does not divide n. We proved the general rule: **the first prime after n² can never sit at the offset −n² mod p, for any odd prime p not dividing n.** The effect is large: about **half** of all first-prime offsets are 1 more than a multiple of 3, where a random starting point gives one third. The data say 0.499; the square-aware model says 0.50; a model that ignores the square says 0.34. The square-aware model fits the whole distribution in all 8 blocks up to 10¹⁶; Cramér's classic model and a random-start model fail by factors of 10 to 50 in χ².

A second exact fact, on the other side: **for n ≥ 3, the gap from n² down to the previous prime is never a perfect square.** (If n² − p = m², then p = (n − m)(n + m), which forces p = 2n − 1, and Bertrand's postulate rules that out.)

## Result 3: the Bateman–Horn constants work to 0.04%

![Density of primes n² + k for k up to 100](/n-prime/legendre/l1_offsets.png)

How often n² + k is prime depends strongly on k: n² + 58 is prime almost 3 times as often as a random number of that size, n² + 89 only a third as often. The Bateman–Horn conjecture gives these constants C(k) through quadratic residues (computed here exactly through class numbers). Across all 100 values of k, the observed counts up to n = 10⁸ match to **0.041%** (root mean square), with no count more than 1.7 standard errors off. Ignoring the constants misses by 50%.

## Andrica and the interval counts

![Andrica differences and normalised interval counts](/n-prime/legendre/l1_andrica.png)

Below 10¹⁰ the largest Andrica difference ever is still √11 − √7 = 0.671, set at the very start; the largest value per decade falls like log² p / (2√p). The number of primes between consecutive squares, divided by its expected value, has mean 1.000 and spread 0.007 near n = 10⁵.

**A higher-order model (10 December 2026).** The square-aware model crosses out numbers with a prime factor below 100 and treats the rest as prime with the right probability. Its mean first-prime offset ran about 1% of log n² too high in every block. Raising the sieve limit from 100 to 1,000 removes it. With the model's exact expected offset for each n, paired against the true offset on 40,000 random n per block:

| Block of n | Sieve to 100 | Sieve to 1,000 | Sieve to 3,000 |
|---|---|---|---|
| 10⁴ to 10⁵ | +0.015 ± 0.004 | +0.004 ± 0.004 | −0.003 ± 0.004 |
| 10⁶ to 10⁷ | +0.014 ± 0.004 | +0.005 ± 0.004 | +0.004 ± 0.004 |
| 10⁸ to 10⁹ | +0.009 ± 0.005 | −0.001 ± 0.004 | −0.002 ± 0.004 |

(model minus data, in units of log n²). The reason is the same square pattern as above: a prime p between 100 and 1,000 can divide n² + j only when −j is a square mod p, so after a square these primes cross out a different set of offsets than they would after a random start, and treating them as random leaves the 1% bias. With the deeper sieve no residual is left at the 0.5% level. *(Measured; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/L2_legendre_deeper_sieve.json).)*

## Worst case against the model

![Observed worst normalised offset against the model band](/n-prime/legendre/l1_worst.png)

With each n's own logarithm, the square-aware model's 95% band holds 12 of the 14 observed block maxima: the block [10², 10³) sits below its band and [10⁶, 10⁷) just above it (0.580 against 0.573). Over all n ≤ 10⁸ the single pre-registered band, [0.48, 0.69], holds the observed worst case 0.580 (chance of a larger one 0.21).

## Erdős problem #458 to 10²⁴ no longer assumes Legendre

Our [Erdős study](/n-prime/erdos/) proved a statement about least common multiples across prime gaps up to 4 × 10¹⁸, and up to 10²⁴ *if* no prime gap contains two squares of primes. That condition follows from Legendre's conjecture for n up to 10¹². Since Legendre's conjecture is already verified to 7.05 × 10¹³ (Sorenson and Webster), the condition is met, and the #458 result up to 10²⁴ no longer assumes Legendre's conjecture. Like the rest of that range, it still relies on the BPSW test above 2⁶⁴ to locate the gaps.

## What this is not

It is not a proof. Data stop at a finite height, models are not theorems, and the theorems fall short by a factor of log n even on the Riemann hypothesis. What is new is the measured margin with a fixed design, the first-prime distribution after a square and its explanation, a simultaneous test of Bateman–Horn for 100 quadratics, and the unconditional #458 range. Verification of the conjecture itself is due to Oliveira e Silva, Herzog and Pardi (to 2 × 10⁹) and Sorenson and Webster (to 7 × 10¹³).

**Run it yourself:** `pip install -e .` in [nprime](https://github.com/nihalunfc/nprime), then `nprime legendre --out legendre/` (about 25 minutes on 4 cores) and `nprime legendre-paper --data legendre/`.
