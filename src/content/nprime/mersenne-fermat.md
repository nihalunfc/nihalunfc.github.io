---
title: "Mersenne and Fermat primes: the heuristics put to the test"
summary: "Are there infinitely many Mersenne primes 2^p − 1? Is there any Fermat prime after 65537? Nobody can prove either. This study tests the heuristics that everyone relies on against every known exponent and two complete factor censuses, with all tests fixed in advance. The classical laws hold; a sharper per-exponent model adds nothing yet; a reported pattern in p − 1 replicates; our follow-up lead on it did not survive a fresh pre-registered test. Paper draft v1.1 (PDF and LaTeX)."
status: Live
order: 7.7
theme: primes
date: 2026-12-07T16:08:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper draft v1.2 (PDF)", href: "/downloads/science/n-prime/Mersenne-Fermat-Heuristics-Paper-v1.2.pdf" }
  - { label: "Paper source v1.2 (.tar.gz)", href: "/downloads/science/n-prime/Mersenne-Fermat-Heuristics-Paper-v1.2-source.tar.gz" }
  - { label: "Code: nprime mersenne (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MERSENNE_FERMAT.md" }
  - { label: "Pre-registered tests", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MERSENNE_FERMAT_PREREG.md" }
  - { label: "Round 2 pre-registration", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MERSENNE_FERMAT_PREREG2.md" }
  - { label: "Round 2 numbers (JSON)", href: "/n-prime/mersenne-fermat/round2.json" }
  - { label: "All numbers (JSON)", href: "/n-prime/mersenne-fermat/mersenne_fermat.json" }
  - { label: "Why primes resist a formula", href: "/n-prime/resist/" }
versions:
  - version: "1.4"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Mersenne-Fermat-Heuristics-Paper-v1.4.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 d0ef74c404827bbf7ebbadc802c6658f33611d57c228e0d3b5df151f18385d76"
  - version: "1.2"
    time: 2026-12-07T18:30:00-05:00
    pdf: /downloads/science/n-prime/Mersenne-Fermat-Heuristics-Paper-v1.2.pdf
    changes:
      - "Separating the two M4 hypotheses at three standard deviations needs about eight times as many exponents; Domínguez's own caveat about powers of two is credited, with the corrected title of his paper. Part of the verification pass of 7 December 2026 (see /n-prime/verification-b/)."
      - "PDF SHA-256 fd2276b8c83a5ea5b14e037238d010609347ca4e926b9bfc95bd835de7bc7a04"
      - "Source bundle SHA-256 9baba86d983e621543dc5291cadf2d59d00186a547bda32e1eb5fb1e4a217a87"
  - version: "1.1"
    time: 2026-12-07T18:06:00-05:00
    pdf: /downloads/science/n-prime/Mersenne-Fermat-Heuristics-Paper-v1.1.pdf
    changes:
      - "Round 2: the exploratory p ≡ 1 (mod 8) lead re-tested on fresh data under a new pre-registration (29 Wagstaff and 34 repunit-prime exponents). Not replicated. Paper v1.1, new section 4.5, 9 pages."
      - "PDF SHA-256 f48e1e331797cec0a472676454184dac04c04f7062976650d420392d3032e11f"
      - "Source bundle SHA-256 8dc5b8f3157114ef1dd4a71f8bf90417f816e7cbcfe46db225b5a3fc4178c510"
  - version: "1.0"
    time: 2026-12-07T16:08:00-05:00
    pdf: /downloads/science/n-prime/Mersenne-Fermat-Heuristics-Paper-v1.0.pdf
    changes:
      - "First version: 8 pre-registered tests (M1–M6, F1–F2) plus exploratory M5b and W1. Paper draft v1.0, 8 pages."
      - "PDF SHA-256 c3bd35762975eaee39e088b79268c6aabae0a0ac34d6cd52002f06a8e15cabb3"
      - "Source bundle SHA-256 e618b132aab46e981b33a585211c6f842bdbd6257604284021926eb4f23d0c9a"
parts:
  - { name: "Literature check (Wagstaff 1983, Boklan–Conway 2017, Dubner–Keller 1995, Domínguez 2026)", done: true }
  - { name: "Tests and decision rules published before any run", done: true }
  - { name: "Mersenne rate, spacings, mod 4 (M1–M3)", done: true }
  - { name: "A sharper per-exponent heuristic (M4)", done: true }
  - { name: "The divisors of p − 1 (M5, M5b)", done: true }
  - { name: "Factor laws on complete censuses (M6, F1)", done: true }
  - { name: "Chance of a sixth Fermat prime (F2)", done: true }
  - { name: "Round 2: the mod-8 lead re-tested on Wagstaff and repunit primes (not replicated)", done: true }
  - { name: "Re-test with each new Mersenne prime", done: false, state: waiting, note: "Checked 10 December 2026: no Mersenne prime has been found since 2^136,279,841 − 1 (October 2024). The pre-registered re-test runs on the next one" }
---
**Study U1 of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Part of a push on famous open problems with data. **Nothing here is a proof**, and nothing claims to be one.

## The two questions

A **Mersenne prime** is a prime of the form 2^*p* − 1. Fifty-two are known; the largest, 2^136,279,841 − 1, was found by GIMPS in October 2024. Nobody knows whether the list goes on for ever.

A **Fermat prime** is a prime of the form 2^(2^*m*) + 1. Only five are known: 3, 5, 17, 257 and 65537, all found by Fermat's time. Every Fermat number from *F*₅ to *F*₃₂ is known to be composite. Nobody knows whether a sixth exists.

What everybody uses instead of a proof is a **heuristic**: a probability argument that says how often such primes *should* turn up. The Lenstra–Pomerance–Wagstaff heuristic says Mersenne primes go on for ever, at about **e^γ ≈ 1.78 new ones each time the exponent doubles**. The same reasoning says Fermat primes stop. This study asks how well those arguments fit everything now known.

**How it was done.** Every test and its pass/fail rule was written down and [committed to GitHub before any computation](https://github.com/nihalunfc/nprime/blob/main/docs/research/MERSENNE_FERMAT_PREREG.md). Tests added later are labelled *exploratory*. Data: the 52 known exponents and the GIMPS milestones (every exponent below 84,267,107 checked twice, below 143,161,703 checked once), Keller's Fermat tables, and our own computations: Lucas–Lehmer to *p* = 5000, complete trial division of 9,424 Mersenne numbers, a complete census of 44,618 primes of the form *k*·2^*n* + 1, and a scan of Wagstaff numbers (2^*p* + 1)/3.

## 1. The Mersenne rate holds (M1–M3)

![Count of Mersenne prime exponents against the predicted rate](/n-prime/mersenne-fermat/u01_staircase.png)

**What you see.** The blue staircase steps up by one at every known Mersenne prime with *p* ≥ 521. The orange line is the heuristic's prediction, with its 95% band.

**What it shows.** In the fully checked range there are **39** exponents against **34.2** predicted (*p* = 0.45). The measured rate is **2.25 per doubling** (95% interval 1.60–3.07), which contains e^γ = 1.78. The gaps between exponents (in log₂ *p*) look exactly like the gaps of a random process (*p* = 0.45), and the famous cluster of 12 exponents between 2²⁴ and 2²⁶·³ stays inside the band. Wagstaff's finer rule says exponents ≡ 1 (mod 4) should be slightly more common: 26 of 39 are, against 20.3 predicted (*p* = 0.10, an excess but not significant). *(Supported.)*

The same rate also fits **Wagstaff primes** (2^*p* + 1)/3: our own scan of every prime *p* < 12,500 finds exactly the known list, 16 exponents in [100, 12500) against 13.4 predicted (*p* = 0.55). *(Exploratory; supported.)*

![Spacings between exponents against the exponential law](/n-prime/mersenne-fermat/u02_spacings.png)

## 2. The factor laws hold (M6, F1)

Under both heuristics lies one rule. A prime *q* = 2*kp* + 1 can divide 2^*p* − 1 only if *q* leaves remainder 1 or 7 when divided by 8, and then it divides it with probability **1/*k***. The Fermat version: a prime *k*·2^*n* + 1 divides some Fermat number with probability **1/*k***.

![Observed over predicted divisors, Mersenne and Fermat](/n-prime/mersenne-fermat/u04_factor_laws.png)

**Mersenne.** For every prime *p* from 1,000 to 100,000 we found every divisor below 2³²: **6,374 divisors against 6,281 predicted** (ratio 1.015), and every range of *k* within 2.2 standard errors. Not one divisor broke the mod-8 rule. *(Confirmed.)*

**Fermat.** A complete census of *k*·2^*n* + 1 with odd *k* < 8192 and *n* ≤ 600 found **53 Fermat divisors against 53.7 predicted** (*p* = 0.99), including Euler's 641 = 5·2⁷ + 1 dividing *F*₅. The theory also predicts how far *n* sits above *m*: half the time by exactly 2, a quarter by 3, and so on. It does (*p* = 0.94). *(Confirmed.)*

![n − m − 2 for Fermat divisors against the geometric law](/n-prime/mersenne-fermat/u05_fermat_excess.png)

## 3. A sharper heuristic: written down, not yet needed (M4)

The classical heuristic averages over all exponents of a given size. But for a particular *p* we can look at which of the numbers 2*p* + 1, 4*p* + 1, …, 2000*p* + 1 are actually prime: each one that is prime (and ≡ ±1 mod 8) is a possible divisor that lowers the chance by (1 − 1/*k*). Call this model ***S*_K**. For *k* = 1 it is Euler's theorem: if *p* ≡ 3 (mod 4) and 2*p* + 1 is prime, 2^*p* − 1 is composite.

![Log-likelihood gain of S_K and the tau(p-1) percentile](/n-prime/mersenne-fermat/u03_sharper.png)

**Result.** The pre-registered test was passed narrowly (*p* = 0.048), but taking it apart shows the whole gain is Euler's *k* = 1 theorem. The part from *k* = 2 to 1000 (left panel, red line) sits right on the "no information" distribution (grey, *p* = 0.54). With only 40 large exponents the two hypotheses differ by about one standard deviation, so roughly about eight times as many exponents would be needed to tell them apart at three standard deviations. *(Neither supported nor refuted beyond Euler.)*

## 4. A pattern in p − 1 replicates, and it is about the power of 2 (M5)

In March 2026 J. Domínguez ([arXiv:2603.08994](https://arxiv.org/abs/2603.08994)) reported that *p* − 1 has more divisors for Mersenne exponents than for nearby primes. In our own matched design it replicates: mean percentile **0.604** against 0.513 ± 0.045 (*p* = 0.021). These are the same exponents, so this is a re-analysis rather than independent confirmation. Domínguez himself noted that his data do not establish an association beyond the contribution of powers of two to the divisor count; the analysis below measures that contribution.

We had predicted in advance that the sharper model *S*_K would explain it. **That prediction failed** (right panel above: *S*_K predicts almost no shift).

![Exponents by p mod 8, and which part of p − 1 carries the signal](/n-prime/mersenne-fermat/u07_residues.png)

**Exploratory.** Splitting the divisor count into its parts, the signal sits in **how many times 2 divides *p* − 1** (*p* = 0.016), not in the factor 3. In plain terms: **18 of the 40 exponents leave remainder 1 when divided by 8, against 10.3 expected**. No heuristic we know predicts that, and after allowing for the several remainders we looked at it is not significant. It was a lead to re-test on fresh data, which round 2 below does.

## 4b. Round 2: the mod-8 lead re-tested on fresh data

A pattern found by looking at the data has to be tested on data that played no part in finding it. So we wrote a [second pre-registration](https://github.com/nihalunfc/nprime/blob/main/docs/research/MERSENNE_FERMAT_PREREG2.md) before generating the fresh data, and tested two families built like Mersenne numbers:

* **Wagstaff primes** (2^*p* + 1)/3: the 29 known exponents from 101 up to 4,031,399 (OEIS A000978, complete below 10 million).
* **Repunit primes** in other bases, (*b*^*p* − 1)/(*b* − 1) for *b* = 3, 5, 6, 7, 10, 11, 12: our own scan of every prime exponent from 30 up to about 10,000 bits, which finds 34 exponents and matches the published lists (for example 317 and 1031 in base 10).

![Exponents by p mod 8: Mersenne, Wagstaff, repunits](/n-prime/mersenne-fermat/u08_round2.png)

| test | exponents | ≡ 1 (mod 8): observed vs expected | p |
|---|---|---|---|
| R1 Wagstaff | 29 | 7 vs 6.2 | 0.43 |
| R2 repunits | 34 | 6 vs 7.1 | 0.74 |
| R3 both, power of 2 in p − 1 | 63 | 1.78 vs 1.89 | 0.77 |

**Result: the lead does not replicate.** The excess of Mersenne exponents ≡ 1 (mod 8) is most simply a chance fluctuation in 40 numbers. *(Negative result, reported as pre-registered.)*

**Something to watch (descriptive only, not tested):** 13 of the 29 Wagstaff exponents are ≡ 7 (mod 8) against 7.5 expected, a mirror image of the Mersenne pattern with *p* + 1 in place of *p* − 1. It needs its own pre-registered test on future Wagstaff primes before it means anything.

## 5. A sixth Fermat prime? (F2)

![Heuristic probability that F_m is prime](/n-prime/mersenne-fermat/u06_fermat_primes.png)

With no search at all, the heuristic expects 0.89 Fermat primes among *F*₅ … *F*₃₂, so all 28 being composite (probability 0.41) is unremarkable. Taking into account that no small factors have been found for *F*₃₃ and beyond, the expected number of new Fermat primes is **2.8 × 10⁻⁸**, mostly from *F*₃₃. Boklan and Conway's bound gives 8.2 × 10⁻¹⁰, 34 times less, because it conditions on a different fact. Either way: a sixth Fermat prime is not to be expected.

## 6. What to expect next

At 1.78 per doubling, the expected number of Mersenne primes with exponent between 143 million (today's search front) and 200 million is 0.86 (a 58% chance of at least one), and about 5 below one billion.

## Summary

| test | result | verdict |
|---|---|---|
| M1 Mersenne rate | 2.25 per doubling (1.60–3.07) vs e^γ = 1.78 | supported |
| M2 spacings | *p* = 0.45 | supported |
| M3 mod 4 | 26 vs 20.3, *p* = 0.10 | consistent |
| M4 sharper model *S*_K | gain is Euler's *k* = 1 only; *k* ≥ 2: *p* = 0.54 | not supported beyond Euler |
| M5 τ(*p* − 1) pattern | replicates, *p* = 0.021; not explained by *S*_K | replicated; our prediction failed |
| M5b (exploratory) | signal in the power of 2 dividing *p* − 1 | lead only |
| R1–R3 round 2 (fresh data, pre-registered) | 63 Wagstaff and repunit exponents: *p* = 0.43, 0.74, 0.77 | lead not replicated |
| M6 Mersenne factors | 6,374 vs 6,281 | confirmed |
| F1 Fermat factors | 53 vs 53.7 | confirmed |
| F2 sixth Fermat prime | 2.8 × 10⁻⁸ (Boklan–Conway 8.2 × 10⁻¹⁰) | negligible |
| W1 Wagstaff primes (exploratory) | 16 vs 13.4 | supported |

Reproduce everything with `nprime mersenne --out mersenne/` (about 3 minutes on 4 cores).
