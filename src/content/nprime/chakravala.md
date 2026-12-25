---
title: "Why is the chakravala so efficient?"
summary: "Phase 7E. Brahmagupta's and Bhaskara II's cyclic method for x² − dy² = 1, measured exactly against continued fractions for every d up to 50,000,000. Two separate reasons for its speed, which multiply: the nearest-square step needs log₂φ = 69.42% of the continued-fraction steps, and Bhaskara's stopping rule fires at exactly the middle of the cycle for every prime p ≢ 5 (mod 8). Every variant tested, negative results included. Paper draft v1.2."
status: Live
order: 7.65
theme: indian
date: 2026-12-07T16:30:00-05:00
updated: 2026-12-10T06:02:00-05:00
links:
  - { label: "Machine-checked proof (Lean 4)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/Chakravala.lean" }
  - { label: "Paper draft v1.3 (PDF)", href: "/downloads/science/n-prime/Chakravala-Paper-v1.3.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Chakravala-Paper-v1.3-source.tar.gz" }
  - { label: "Code: nprime chakravala (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/CHAKRAVALA.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/chakravala/chakravala.json" }
  - { label: "Ramanujan's open ends (phase 7)", href: "/n-prime/ramanujan/" }
versions:
  - version: "1.3"
    time: 2026-12-07T18:22:00-05:00
    pdf: /downloads/science/n-prime/Chakravala-Paper-v1.3.pdf
    changes:
      - "Theorem 4, case 4 stated in full: an odd ±4 (d ≡ 5 mod 8) sits at 2ε^(i/6) with i in {1, 2, 4, 5} (or 2ε^(1/3), 2ε^(2/3)), up to four times per cycle; the first occurrence, where Bhaskara's rule fires, is unchanged. Verified for every d ≤ 60,000. Part of the verification pass of 7 December 2026 (see /n-prime/verification/)."
      - "PDF SHA-256 50abbac05b5f69522ef011293ea1e54ee1a5dcff0b6aa5a8c0acabd76cf54bca"
      - "Source bundle SHA-256 e4c7842a84fa75f4eee5c2cd85b301beabb45b33006b6e0f7d53b1264f7c84db"
  - version: "1.2"
    time: 2026-12-07T17:56:00-05:00
    pdf: /downloads/science/n-prime/Chakravala-Paper-v1.2.pdf
    changes:
      - "Section 6 rewritten: the exact-middle stop is now proved for every prime p ≢ 5 (mod 8), and for p ≡ 5 (mod 8) with unit index 1, from the palindrome of the continued fraction and Ayyangar's nearest-square description of the chakravala. Checked element by element for every d below 10⁶. The v1.1 mirror condition is no longer needed."
      - "PDF SHA-256 79f5babdcc0838c711884db32f895b7df21f027ed577b02e5802f74c8f2f6572"
      - "Source bundle SHA-256 75ef487b1864374fd00f1caa9af63a5fda23195542f026acbbbc03fd0af9cb86"
  - version: "1.1"
    time: 2026-12-07T17:05:00-05:00
    pdf: /downloads/science/n-prime/Chakravala-Paper-v1.1.pdf
    changes:
      - "New section 6: a mirror symmetry of the cycle proves that Bhaskara's stop is exactly in the middle for every prime p ≡ 3 (mod 4), given one condition checked for every d ≤ 200,000. Ties provably re-merge after one step."
      - "Fluctuations: the palindrome doubling holds; the half-periods are calmer than random; a cap effect and a start effect are identified, and part of the gap stays open."
      - "PDF SHA-256 28210854ab7ecea3a0c162fd9da8296d423d3e80d6ce120de41cd13ae448b0fd"
      - "Source bundle SHA-256 bb4b95f7898751df91552ff71f2d2914a8e67eb018aed932f39a8ba3d37a1118"
  - version: "1.0"
    time: 2026-12-07T16:30:00-05:00
    pdf: /downloads/science/n-prime/Chakravala-Paper-v1.0.pdf
    changes:
      - "First draft: exact scan to 5×10⁷, log₂φ law, stop-position theorem, all variants."
parts:
  - { name: "Literature: Ayyangar, Selenius, Matthews–Robertson–White, Williams–Buhr, Bosma", done: true }
  - { name: "Exact scan of every non-square d ≤ 50,000,000", done: true }
  - { name: "log₂φ law and sharp per-d bounds", done: true }
  - { name: "Bhaskara's stopping rule: position theorem and the prime midpoint law", done: true }
  - { name: "Every variant of step, start and stop; the RCF with the same shortcuts", done: true }
  - { name: "Negative results: fluctuations, no closed form", done: true }
  - { name: "Paper draft v1.0", done: true }
  - { name: "Proof of the exact middle for every prime p ≢ 5 (mod 8) (v1.2)", done: true }
  - { name: "Fluctuations: doubling confirmed, cap and start effects found", done: true }
  - { name: "Intrinsic proof of the mirror condition (no longer needed for the theorem)", done: false, state: closed, note: "Superseded: the v1.2 palindrome proof gives the exact-middle law without the mirror condition" }
  - { name: "Explain the remaining calm of the half-periods", done: true }
---
**Phase 7E of N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Part of the push to find what Indian mathematicians left unexplained.

**✓ Machine-checked in part (Lean 4 + Mathlib).** As part of [machine-checked proofs](/n-prime/proofs/), the arithmetic steps of the first (v1.1) proof of the exact-middle stop are checked: the middle element has |k| = 1 or 2, there are no ties for p ≡ 3 (mod 4), and the odd-length case can only happen for p = 3 or 5. The check confirms why the law is stated for p > 7. At p = 3 the method stops at its first step (2² − 3 = 1), which is the one prime ≡ 3 (mod 4) the v1.1 argument did not cover. The current v1.3 proof goes through the continued-fraction palindrome; its counting core (removals split exactly in half around a middle quotient other than 1, so the cycle length is even) is machine-checked, and the palindrome itself and the singularisation rule are cited.

## The question

Pell's equation asks for whole numbers with x² − d·y² = 1. For d = 61 the smallest answer is x = 1,766,319,049 and y = 226,153,980. Brahmagupta found in 628 how to combine two near-solutions into a new one. Jayadeva and Bhaskara II (1150) turned that into a loop, the **chakravala** ("wheel"), that always reaches the answer. It is famous for being quick. The standard modern method, the regular continued fraction (RCF), finds the same answer but takes more steps. We wanted to know exactly how many fewer, and why.

## The short answer

There are two separate reasons, and they multiply.

1. **Bhaskara always picks the nearest square.** Each step moves to a new number m chosen so that m² is as close to d as the rules allow. The RCF sometimes takes tiny steps; in its expansion these show up as partial quotients equal to 1. The nearest-square choice jumps over them. Over all d this saves a fraction 1 − log₂φ = 30.58% of the steps, where φ is the golden ratio. Measured over every d up to 50,000,000: the chakravala needs **0.6942471** of the RCF steps, against log₂φ = 0.6942419.
2. **Bhaskara stops early.** When the loop reaches k = −1, ±2 or ±4, he combines the current near-solution with itself (Brahmagupta's rule) and is done. We prove that these values can only appear at a few fixed places in the cycle, set by the final answer. For every prime d = p with p ≢ 5 (mod 8), the place is **exactly the middle**. This held for all 2,250,698 such primes up to 50,000,000. So for those primes the method does half the work.

Together, Bhaskara's method needs about **29%** of the RCF steps for primes and 52% for composite d.

## What is known and what is new

| Result | Status |
|---|---|
| Steps: C(d) = R(d) − S(d), where S counts the skipped 1s | Known (Ayyangar 1941; Matthews and Robertson 2011). Checked here for all 49,992,929 d with no exception |
| Pooled ratio tends to log₂φ | Conjectured from data by Matthews, Robertson and White (2010). Extended here to 50,000,000, with a derivation from the Lévy constants |
| Every single d has 1/2 ≤ C/R ≤ 1, with both ends reached and described | Elementary; we did not find it written down |
| Bhaskara's stop values can only sit at √ε, √(2ε), 2√ε, 2ε^(1/6) or 2ε^(1/3) | New here as stated, with proof; the tools are classical |
| For primes p ≡ 1, 3, 7 (mod 8) the stop is exactly at the middle of the cycle | New here as stated. Proved in v1.2, using Ayyangar's nearest-square description of the method (checked element by element for every d below a million). Verified for every prime in range |
| For p ≡ 5 (mod 8) the stop is near one sixth in 67.6% of cases | Explained by the unit index 3; the fraction drifts toward 2/3 |
| Composing at any k for which the square divides out stops near the middle for every d | New as a rule; it is the chakravala form of the 2010 midpoint criteria |
| Full table of step, start and stop variants, and the RCF with the same shortcuts | New |

## Measured: the log₂φ law

![Pooled ratio of chakravala steps to RCF steps](/n-prime/chakravala/k01_ratio.png)

**What you see.** For each X, all chakravala steps for d ≤ X divided by all RCF steps for the same d. The dashed line is log₂φ.

| X | chakravala / RCF | minus log₂φ | growth per RCF step | growth per chakravala step |
|---|---|---|---|---|
| 10^3 | 0.6964049 | +2.2e-03 | 1.2148 | 1.7443 |
| 10^4 | 0.6940927 | -1.5e-04 | 1.2141 | 1.7492 |
| 10^5 | 0.6941779 | -6.4e-05 | 1.2064 | 1.7379 |
| 10^6 | 0.6942326 | -9.4e-06 | 1.1981 | 1.7258 |
| 10^7 | 0.6942565 | +1.5e-05 | 1.1929 | 1.7183 |
| 5×10^7 | 0.6942471 | +5.2e-06 | 1.1906 | 1.7150 |
| limit | 0.6942419 | | π²/(12 ln 2) = 1.1866 | π²/(12 ln φ) = 1.7092 |

**Why log₂φ.** The growth columns show how much ln(x + y√d) grows per step. The limits are the Lévy constants of the two kinds of continued fraction. Both methods end at the same answer, so the number of steps is inversely proportional to the growth per step, and the ratio of the two Lévy constants is log₂φ. **Something we noticed:** each growth column is still about 0.3% off its limit at 50,000,000, but the ratio is right to five decimals. The bias is shared and cancels, which is why the law shows up so early.

![Ratio for single d](/n-prime/chakravala/k02_spread.png)

**One d at a time.** A single d can sit anywhere between 1/2 and 1. It is 1 when the RCF has no 1s at all (for example d = n² + 1). It is exactly 1/2 when every run of 1s is odd and no two larger quotients are adjacent (138,938 values of d up to 50,000,000). Long periods crowd onto log₂φ.

## Proved and measured: where Bhaskara stops

![Stop position for every prime, by class mod 8](/n-prime/chakravala/k03_bhaskara.png)

Let ε be the final answer x + y√d. If the loop shows k = −1, the current number is exactly √ε. If it shows ±2, the number is √(2ε). If it shows ±4 with an even first coordinate, it is 2√ε. If it shows ±4 with both coordinates odd, then d ≡ 5 (mod 8) and the number is 2ε^(1/6) or 2ε^(1/3). The proof is a size argument: composing gives a solution of x² − dy² = 1 that must be a power of ε, and it is too small to be anything but ε itself.

For a prime p ≢ 5 (mod 8) only the first two cases can happen, and Legendre's classical results say one of them does. So Bhaskara can never stop before the middle. In the data he stops exactly at the middle every time.

**Why exactly the middle (proved in v1.2).** Line up the chakravala next to the continued fraction. The chakravala keeps exactly the continued-fraction convergents, except that in every run of m quotients equal to 1 it drops ⌊(m+1)/2⌋ of them. This is Ayyangar's description of the method as the nearest-square continued fraction; we also checked it element by element for every d below a million. The continued fraction reads the same backwards, so every run of 1s before the centre has a twin of the same length after it, and both lose the same number of steps. The central quotient is never 1, so the centre is never dropped and lands exactly in the middle of the chakravala. For a prime p the centre is the solution of x² − py² = −1 (p ≡ 1 mod 4) or ±2 (p ≡ 3 mod 4), which is Bhaskara's stopping value, and nothing earlier can stop him. That proves the law for every prime p ≢ 5 (mod 8), and for p ≡ 5 (mod 8) whenever the early one-sixth stop is not available. It no longer needs the v1.1 "mirror condition", and ties play no role.

For p ≡ 5 (mod 8) there is a second, earlier place. It is used when the unit (x + y√p)/2 with odd x, y exists; then the stop comes near one sixth of the cycle. That happens for 67.6% of these primes (750,432 of them). A simple model gives 2/3, and the data drift toward it slowly. **Bhaskara's own example, d = 61, is one of these:** 8² − 61 = 3, then 39² − 61·5² = −4 with 39 and 5 odd, and one cube and one squaring finish it. The example he chose to show off is exactly the case where his shortcut is strongest.

**Pushing his idea further.** Compose at any k where (a + b√d)²/k comes out whole. That result also solves the equation. For every d up to 200,000 this always gave the right answer, stopped within one step of the middle for 98.1% of d, and needed 34.2% of the RCF steps.

![Growth of the answer per step](/n-prime/chakravala/k04_growth.png)

## Every variant we could build

Pooled over all non-square d ≤ 20,000, steps divided by plain RCF steps. Columns are the stop rules: k = 1 only; also k = −1; also ±2; also ±4 (Bhaskara's rule).

| Step rule | Start | k = 1 | + (−1) | + (±2) | + (±4) |
|---|---|---|---|---|---|
| nearest square, ties to larger m (Bhaskara) | nearest | 0.694 | 0.601 | 0.525 | 0.439 |
| nearest square, ties to larger m (Bhaskara) | floor | 0.703 | 0.610 | 0.534 | 0.447 |
| nearest square, ties to smaller m | nearest | 0.694 | 0.601 | 0.525 | 0.439 |
| nearest square, ties to smaller m | floor | 0.703 | 0.610 | 0.534 | 0.448 |
| largest m below sqrt d (gives the RCF) | nearest | 0.989 | 0.855 | 0.746 | 0.621 |
| largest m below sqrt d (gives the RCF) | floor | 1.000 | 0.866 | 0.757 | 0.632 |
| smallest m above sqrt d (ceiling rule) (9989 d never stop) | nearest | 2.912 | 2.912 | 2.792 | 2.374 |
| smallest m above sqrt d (ceiling rule) | floor | never stops for 19859 d | | | |
| nearest square but never repeat m (anti-backtrack) | nearest | 0.712 | 0.616 | 0.538 | 0.448 |
| nearest square but never repeat m (anti-backtrack) | floor | 0.720 | 0.625 | 0.546 | 0.456 |
| random of the two neighbours | nearest | 1.095 | 0.947 | 0.826 | 0.687 |
| random of the two neighbours | floor | 1.108 | 0.960 | 0.838 | 0.700 |
| **regular continued fraction, same stop rules** | floor | 1.000 | 0.866 | 0.757 | 0.632 |

**What this shows.** The tie rule never matters. Starting at ⌊√d⌋ instead of the nearest integer costs about 1.3%. Always choosing the m just below √d gives back the RCF exactly, which also checks the code. Always choosing the m above √d is about three times slower and sometimes never stops. Random choices and a rule that forbids repeating m are both worse. With the same shortcuts the RCF still loses, and by the same factor of about log₂φ. Bhaskara's step is the best of everything tested.

## What did not work

* **Fluctuations.** Periods of √d read the same backwards (they are palindromes). A model in which each half behaves like a typical random number predicts a scatter of about 0.40·√ℓ in the number of skipped steps at period length ℓ. The data say otherwise: the scatter falls from 0.39·√ℓ at ℓ ≈ 20 to 0.28·√ℓ at ℓ ≈ 15,000. **Second look (v1.1):** the doubling itself is right, but each half-period is calmer than random digits: 0.22 to 0.25 times √(ℓ/2) against 0.284. Two causes are measurable. Long periods sit near the largest size the answer can have, which squeezes the count of 1s (0.237 against 0.260). And just after the big quotient 2⌊√d⌋ the next quotient is 1 half the time (0.4996 measured), against 41.5% for random digits. **Third look (10 December 2026): the rest of the gap is the size of the answer.** For random digits the number of skipped steps and the size of the continuant are tied: more 1s mean a smaller number (correlation −0.47 per half-period, simulated on 100,000 Gauss-typical strings). For √d the size is not free, because long periods sit at the largest size the answer can have. Holding the size fixed in the random model lowers the scatter from 0.284·√(ℓ/2) to **0.250·√(ℓ/2)**, the top of the measured 0.22 to 0.25. What is left at the very longest periods (0.22) fits an even tighter pin on the size there. *(Observation; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/CH_calm.json).)*
* **No formula for the step count.** Outside short families such as d = n² ± 1, n² ± 2, n² ± 4, we have no closed form for C(d), and none is expected: C(d) carries the size of the answer, which has no known formula.

## Credits

The step identity and the 70% observation come from A. A. Krishnaswami Ayyangar (1929–41) and K. R. Matthews, J. P. Robertson and J. White (2010–11). C.-O. Selenius (1975) explained why Bhaskara's process works. H. C. Williams and P. A. Buhr (1979) saw the same ratio for the nearest-integer continued fraction. W. Bosma (1987) described the optimal continued fraction. Full references are in the paper.

## Reproduce

`pip install -e .` in the [nprime repository](https://github.com/nihalunfc/nprime), then `nprime chakravala --upto 5e7 --out chakravala/` (about half an hour on four cores; `--quick` checks d ≤ 10⁵ in ten seconds). No data files: every number is recomputed.
