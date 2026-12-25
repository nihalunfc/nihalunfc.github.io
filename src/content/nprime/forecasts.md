---
title: "Forecasts put to the test: the prime clock at 10¹⁴, gap entropy to 10¹⁰⁰, record gaps above 10²⁰"
summary: "Earlier N Prime studies made forecasts: numbers fixed in writing before anyone had computed them. This study checked every forecast a computer can reach, at heights not computed before, with each new prediction committed to GitHub before the count began. The prime clock, counted exactly to 10¹⁴: 0.703472, within 0.000002 of the sharper forecast, so both forecasts hit. The gap-entropy model: six windows from 10³⁵ to 10¹⁰⁰, all within two standard errors. The largest gaps above 10²⁰: the Hardy–Littlewood model passes, while Cramér's model and the extreme-value extrapolation fail. Hits and misses are reported in full."
status: Live
order: 6.836
theme: primes
date: 2026-12-10T07:23:00-05:00
updated: 2026-12-10T07:23:00-05:00
links:
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/FORECASTS_BIG_PREREG.md" }
  - { label: "Write-up: study F1 (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/FORECASTS_BIG.md" }
  - { label: "All results (JSON)", href: "/n-prime/forecasts/F1_forecasts_big.json" }
  - { label: "Code: nprime.forecasts_big, primeclock_big, gaphist.c", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/forecasts_big.py" }
  - { label: "Ten ways to break the quantity of time", href: "/n-prime/time-predictions/" }
  - { label: "The entropy deficit of prime gaps", href: "/n-prime/gap-entropy/" }
  - { label: "Maximal prime gaps", href: "/n-prime/maxgaps/" }
parts:
  - { name: "Every open forecast collected", done: true }
  - { name: "New predictions committed before counting", done: true }
  - { name: "Prime clock exact to 10^14 (3,204,941,750,802 primes)", done: true }
  - { name: "Gap entropy, six windows 10^35 to 10^100", done: true }
  - { name: "Largest gaps, 300 blocks at 10^20 to 10^25", done: true }
  - { name: "Record gap of at least 1856 (waits for the exhaustive search)", done: false }
  - { name: "Prime clock at 10^15 to 10^18 (forecasts registered)", done: false }
---

**Study F1 of N Prime.** Nihal Vellaramkallingal Sulaiman, 10 December 2026.

## What a forecast is here

A forecast is a number written down before anyone knows the answer. Only then can the answer prove the idea wrong. Earlier studies in this project left several such numbers behind: how fast the primes tick as a clock, how much order the gaps between primes carry far out on the number line, and where the record-breaking gaps should fall. This study took every one of them that a computer can check and pushed each past anything computed before.

The rules were simple. A forecast made earlier was used as it stood. Each new prediction was committed to GitHub before the count began, and the commit time is the proof ([pre-registration](https://github.com/nihalunfc/nprime/blob/main/docs/research/FORECASTS_BIG_PREREG.md), 10 December 2026, 06:01 UTC). Every outcome, pass or fail, is reported below.

![The prime clock to 10^14 and the two registered forecasts](/n-prime/forecasts/f1_primeclock.png)

## Scorecard

| Forecast | Made | Predicted | Found | Verdict |
|---|---|---|---|---|
| Prime clock at 10¹⁴, method A (early fit, frozen) | 8 Dec | 0.70278 ± 0.00125 | 0.703472 | **hit** |
| Prime clock at 10¹⁴, method B (Hardy–Littlewood, order 3) | 8 Dec | 0.70347 ± 0.00005 | 0.703472 | **hit** |
| Gap entropy, six windows 10³⁵ to 10¹⁰⁰, three-point model | 10 Dec | each within 3 s.e., χ² < 16.8 | χ² = 9.0, largest miss 1.9 s.e. | **pass** |
| Gap entropy rises toward its limit D at every step | 10 Dec | rising, below 0.10041 bits | 0.08882 → 0.09413 bits | **pass** |
| Gap entropy stays below Kerr's κ | 10 Dec | below in all six | -1.75 × 10⁻³ nats at most | **pass** |
| Largest gaps above 10²⁰, Hardy–Littlewood order 3 | 7 Dec model, 10 Dec test | calibrated (KS p > 0.01) | p = 0.36 | **pass** |
| Largest gaps, extreme-value extrapolation | 7 Dec model, 10 Dec test | calibrated | p = 1e-07 | **fail** |
| Largest gaps, Cramér's model | 1936 | calibrated | p = 2e-43 | **fail** |
| First gap of at least 1856 near 4 × 10²⁰ | 7 Dec | median 4.0 × 10²⁰ | no record above 1854 published yet | open |

## 1. The primes as a clock, counted to 10¹⁴

**The idea.** Pick a moment at random between 2 and N and ask only "how many primes have passed?". The answer tells the moments apart, but not perfectly, because the primes come at uneven intervals. The number of moments it really distinguishes, divided by the number of primes, is the clock's rate. The [flagship paper](/n-prime/quantity-of-time/) predicts that this rate falls very slowly toward e^(γ−1) = 0.6552, a constant fixed by Euler's γ.

**What was counted.** Every prime up to 10¹⁴, all 3,204,941,750,802 of them, and the exact size of every gap between neighbours. The count used a new sieve, written for this study, that runs about five times faster than the one used for 10¹³. It reproduced π(10¹²), π(10¹³) and the earlier clock values exactly, and it matched the published π(10¹⁴) = 3,204,941,750,802.

**Result.** The exact rate at 10¹⁴ is **0.703472**. It is still 7.4% above the limit.
* Method A, a plain curve fit to values up to 4 × 10⁹, frozen on 8 December: 0.70278 ± 0.00125. Off by +0.00069: inside the registered band, a **hit**.
* Method B, the Hardy–Littlewood law for prime gaps carried to third order, plus a small offset that shrank like L^−2.84 (L = ln N): 0.70347 ± 0.00005, a band 50 times narrower. Off by +0.000002, well inside the ±0.00005 band: a **hit**.

**What it means.** Method B said the slow approach to e^(γ−1) is the Hardy–Littlewood law, with a remainder shrinking about like 1/L³. It was calibrated on values up to 10¹³ and still landed within 0.000002 of a number it had never seen. Its band was ±0.00005. The prime clock ticks exactly as the Hardy–Littlewood picture of prime gaps says. That law is a conjecture, not a theorem, so this is evidence for it, not a proof. The limit itself is still far off: the rate reaches within 1% of e^(γ−1) only near 10¹⁴⁵.

## 2. Order in the gaps, far beyond any list of primes

**The idea.** Gaps between primes are not as random as they could be: their entropy falls short of the most disordered law with the same average gap. That shortfall tends to a limit, D = 0.10041 bits per gap, which J. C. Kerr published first (as κ, in another normalisation) and the [gap-entropy study](/n-prime/gap-entropy/) proved for the model and computed to 30 digits. It approaches D very slowly. A model with no free parameter (the three-point model, built from Hardy–Littlewood's singular series) fitted the windows up to 10³⁰. The forecast: it keeps fitting much further out.

**What was counted.** Six windows of a billion integers each, starting at 10³⁵, 10⁴⁰, 10⁵⁰, 10⁶², 10⁷⁵ and 10¹⁰⁰: 49,090,361 gaps. Primes this large are found by sieving out small factors and then applying the strong BPSW test. No number has ever been found that passes BPSW and is not prime.

![Gap entropy from 10^18 to 10^100 against the forecast](/n-prime/forecasts/f1_gapentropy.png)

| Window | Gaps | Deficit (bits per gap) | Forecast | Miss in s.e. | First-order model, miss | Kerr's normalisation minus κ (10⁻³ nats) |
|---|---|---|---|---|---|---|
| 10³⁵ | 12,406,770 | 0.08882 ± 0.00015 | 0.08889 | -0.45 | +3.21 | -1.75 |
| 10⁴⁰ | 10,860,250 | 0.08975 ± 0.00016 | 0.08965 | +0.68 | +3.47 | -1.90 |
| 10⁵⁰ | 8,684,378 | 0.09117 ± 0.00018 | 0.09084 | +1.88 | +3.66 | -2.02 |
| 10⁶² | 7,004,803 | 0.09220 ± 0.00020 | 0.09192 | +1.46 | +2.61 | -2.16 |
| 10⁷⁵ | 5,791,871 | 0.09314 ± 0.00022 | 0.09280 | +1.56 | +2.34 | -2.13 |
| 10¹⁰⁰ | 4,342,289 | 0.09413 ± 0.00025 | 0.09400 | +0.52 | +0.95 | -2.18 |

**Result.** All six windows fall within two standard errors of the forecast, and χ² = 9.0 for six windows (the limit was 16.8). The simpler first-order model misses by χ² = 48.9. The deficit rises at every step and is still about 6% short of D at 10¹⁰⁰. The forecasts sit slightly low in four windows (by 1.5 to 1.9 s.e.). That is not significant, but it is noted for the next model. In Kerr's normalisation the deficit stays below his κ everywhere, as forecast. It bottoms out near 10⁶², but that dip is too shallow to see with windows of this size.

## 3. The largest gaps, above where anyone has searched

**The idea.** Cramér's 1936 model treats every number as prime with probability 1/ln n. The [maximal-gaps study](/n-prime/maxgaps/) found that this model expects big gaps far too early, and that two other routes described all 85 known record gaps. One route was the Hardy–Littlewood law carried to third order (HL3). The other was a curve fitted to the largest gaps in blocks (an extreme-value fit). The two routes agreed up to 5 × 10¹⁸, where they were built. Beyond that, the fit was only an extrapolation.

**What was counted.** Windows of 5 × 10⁹ integers at 10²⁰, 10²¹, 10²², 10²³, 10²⁴ and 10²⁵, split into 300 blocks of 10⁸, covering 582,440,302 primes. For each block the largest gap was recorded. All of these lie above the height to which the record search has been exhaustive (about 10²⁰).

![Largest gap per block against four models](/n-prime/forecasts/f1_maxgaps.png)

| Window | Primes | Median largest gap per block | HL3 | Extreme-value fit | HL2 | Cramér | Largest gap in window |
|---|---|---|---|---|---|---|---|
| 10²⁰ | 108,563,126 | 638 | 632 | 622 | 640 | 682 | 870 |
| 10²¹ | 103,406,790 | 659 | 666 | 650 | 672 | 714 | 882 |
| 10²² | 98,698,582 | 682 | 696 | 676 | 702 | 746 | 852 |
| 10²³ | 94,408,808 | 721 | 728 | 700 | 734 | 778 | 850 |
| 10²⁴ | 90,493,951 | 758 | 760 | 724 | 766 | 810 | 1040 |
| 10²⁵ | 86,869,045 | 794 | 792 | 748 | 798 | 842 | 1006 |

| Model | Mean PIT (0.5 = calibrated) | z | KS p | Verdict |
|---|---|---|---|---|
| HL3x | 0.474 | -1.6 | 0.36 | pass |
| HL2 | 0.442 | -3.5 | 0.013 | pass |
| EVT | 0.605 | +6.3 | 9.7e-08 | fail |
| C | 0.243 | -15.4 | 2.3e-43 | fail |

**Result.** The Hardy–Littlewood route keeps working: at 10²⁵ the median largest gap per block is 794, against 792 forecast. The extreme-value fit, which matched it to 10¹⁹, now forecasts gaps that are too small, and the miss grows with height. A fitted curve is only as good as the range it was fitted on. Cramér's model fails, as before. The largest gap seen is 1040, after the prime 1000000000000002492794531.

## 4. Still open

* **The next record gap.** The record search has not yet passed 1854. Both routes put the first gap of at least 1856 near 4 × 10²⁰ (80% range 1.8 to 7.4 × 10²⁰). Only the exhaustive search can settle this. The forecast stands as written.
* **The prime clock at 10¹⁵ to 10¹⁸.** These forecasts were registered on 8 December: 10¹⁵ 0.70073 ± 0.00010, 10¹⁶ 0.69832 ± 0.00020, 10¹⁸ 0.69422 ± 0.00040. A count to 10¹⁵ needs about ten times the computing of this one.

## What went wrong along the way

The first attempt at the largest-gap windows stopped on a fault in the end-of-window check, and it wrote no numbers at all. The fault was fixed, and the windows were shortened from 10¹⁰ to 5 × 10⁹ to fit the computing time. Both changes were committed as an amendment before the count restarted. A faster sieve design (buckets for large primes) was also tried. It was slower on this machine, and it first contained a bug that a comparison against the old sieve caught. It was dropped. Every count above was checked against independent results where they exist.

## Credits

Kerr (2026) first published the gap-entropy limit. The Hardy–Littlewood conjectures (1923), Gallagher's theorem (1976) and Cramér's model (1936) are classical. The record gaps come from the Prime Gap Search and the exhaustive searches of Nicely, Oliveira e Silva, Herzog, Pardi and Nyman. BPSW is the test of Baillie, Pomerance, Selfridge and Wagstaff (1980). The value of π(10¹⁴) was checked against the published value.

## Reproduce

`python -m nprime.primeclock_big run --upto 1e14 --work DIR` (resumable; about 6 hours on 4 cores, shared), then `python -m nprime.forecasts_big windows --out DIR` and `python -m nprime.forecasts_big analyse --out DIR --clock DIR --tab TAB --json F1.json --figs FIGS`.
