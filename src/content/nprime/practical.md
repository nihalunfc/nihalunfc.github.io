---
title: "N6 at work"
summary: "Phase 7D: the adopted prime detector N6 taken into real systems. Can it choose the prime sizes that 4G/5G phones, radar, sonar, error-correcting codes, concert-hall diffusers and telescope masks depend on? What happens when it gets one wrong? And can either half of N6, the sieve or the zeta-zero resonance, be used directly as a design? Honest numbers against the standard designs."
status: In progress
order: 7.55
theme: primes
date: 2026-12-07T13:40:00-05:00
updated: 2026-12-10T04:49:00-05:00
links:
  - { label: "Paper v1.1 (PDF)", href: "/downloads/science/n-prime/N6-Practical-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/N6-Practical-Paper-v1.1-source.tar.gz" }
  - { label: "Code and technical write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PRACTICAL.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/practical/results.json" }
  - { label: "Primes in nature (where N6 comes from)", href: "/n-prime/nature/" }
  - { label: "Every real use of primes", href: "/n-prime/applications/" }
versions:
  - version: "1.1"
    time: 2026-12-07T18:35:00-05:00
    pdf: /downloads/science/n-prime/N6-Practical-Paper-v1.1.pdf
    changes:
      - "Fixed standard sizes below 37²: N6 as defined still applies the zero test there; every such size passes from K = 250 on, and a variant that trusts the sieve below Q′² is exact at any K. Table 2 (first wrong call 173, 331, 653, 1,259, 3,061 and the 0.0705 law) recomputed with independent code: identical. Part of the verification pass of 7 December 2026 (see /n-prime/verification-applied/)."
      - "PDF SHA-256 fcc7cbc45d3e56c6a683337f83adac3032281a88890d90efc3c7d0f510434d2c"
      - "Source bundle SHA-256 76444c45386e6e0a35c66e7414dc871eea2d12e24bf193f24ec329f6e0d2c694"
  - version: "1.0"
    time: 2026-12-07T15:50:00-05:00
    pdf: /downloads/science/n-prime/N6-Practical-Paper-v1.1.pdf
    changes:
      - "Paper v1.0: Prime sizes in real signal-processing systems: a spectral (zeta-zero) primality detector, its fail-safe errors, and what a composite size costs. 9 pages. Suggested arXiv categories eess.SP, cs.IT, math.NT."
      - "PDF SHA-256 79464059babcb46312aa4f385106f8b6e1bda9480e752a177a061ca2bd366ded"
      - "Source bundle SHA-256 f145d6a45ddf026cc08cf2e5c1d312dc3e426825bb325b756084765e963c8b0c"
parts:
  - { name: "N6 as a size-picker for 4G/5G, radar, codes, diffusers, telescopes", done: true }
  - { name: "Cost of a wrong call, system by system", done: true }
  - { name: "N6's output as radar pulse times", done: true }
  - { name: "N6's sieve half as multi-PRF radar ranging", done: true }
  - { name: "N6's resonance half as a sonar waveform", done: true }
  - { name: "Faster N6 (fewer zeros per call) for embedded use", done: true, note: "Section 'A lighter N6': below Q² the sieve half alone is exact, so Q ≥ √n needs no zeros at all." }
---
**Phase 7D of N Prime.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First version, 7 December 2026.

**The question.** N6 was adopted as N Prime's prime detector. It has two halves: a **sieve** (cross out every number with a small factor) and a **resonance** (add up waves whose frequencies are the zeros of the Riemann zeta function; the sum spikes at the primes). This phase asks whether N6 is useful in real systems that depend on primes: mobile phones, radar, sonar, error-correcting codes, concert-hall diffusers and X-ray telescope masks. Every result is compared with the design engineers already use.

**The short answer.**

1. **N6 picks the right prime sizes for current standards.** With 1,000 zeta zeros it classifies every fixed prime size correctly (the 4G/5G random-access lengths 139, 571, 839 and 1151, and the sizes used for diffusers, telescope masks, radar arrays and prime-built networks). With 5,000 zeros it picks the right 4G/5G reference-signal length for 96% of all bandwidths from 3 to 275 resource blocks.
2. **When it is wrong, it is mostly wrong in the safe direction.** Past its range N6 *misses* primes rather than inventing them. A miss just gives a slightly shorter, still valid, design.
3. **But it is slow.** One N6 decision takes about 100 times as long as the Miller–Rabin test that real systems use.
4. **Neither half beats the standard design when used directly.** Pulses timed at the primes are worse than random pulses. Prime pulse counts are not the best choice for radar ranging. Chirps tuned to the zeta zeros are Doppler-proof, but no better than any other chirp.
5. **What the systems need is a prime *size*, not the primes themselves.** A prime size gives a perfect cycle or a number system with exact division. That is why a composite size breaks every one of them.

## Start here: words used on this page

- **Prime size:** many designs have a length, a grid size or a number of wells that must be prime.
- **Zeta zeros (K):** the frequencies N6's resonance half uses. More zeros means N6 is correct for larger numbers. T is the height of the last zero used.
- **Resource block (RB):** a slice of radio bandwidth in 4G/5G. A phone's reference signal has a length set by the largest prime below 12 × (number of RBs).
- **Cross-talk / side-lobe:** how much one signal can be mistaken for another, or for itself at the wrong delay. Lower is better. 0 is perfect.
- **Miss / false prime:** a miss is a prime called composite. A false prime is a composite called prime.
- **Doppler:** a moving target squeezes or stretches the echo. A Doppler-tolerant signal is still recognised.

**Colour key** (these figures). **Blue** = the prime design or N6. **Red** = composite, or the design that fails. **Green** = the best standard design. **Orange** = a mixed design. **Grey** = random, for reference.

## The scorecard

| | Real system | What N6 does there | Result |
|---|---|---|---|
| P1 | 4G/5G, diffusers, telescope masks, radar arrays, prime networks | chooses the prime size | correct for all fixed standard sizes from 1,000 zeros; 96% of 4G/5G bandwidths with 5,000 zeros; about 100× slower than Miller–Rabin |
| P2 | the same systems, given a composite | — | every system breaks: cross-talk 2–7× higher, diffusers lose 83–94% of their spread, telescope images blur, codes cannot be decoded |
| P3 | radar pulse timing | pulses at the primes | worse than random (worst side-lobe 12 vs 3.4); the prime-built Golomb ruler is perfect (1) |
| P4 | radar ranging with several pulse rates | the sieve half (remainders) | only "no common factor" matters, not primality; consecutive numbers beat primes; noise needs a shared factor |
| P5 | sonar | the resonance half as chirps | Doppler-proof, as any hyperbolic chirp is; a bank tuned to the zeros beats random, loses to even spacing |

## P1. Picking prime sizes

![Left: on log scales, the size up to which N6 is exact rises from 173 with 250 zeros to 3,061 with 5,000 zeros, just under a dashed line at 0.56 T; horizontal lines mark 839, 1151, 1319 and 3299. Right: bars of the share of 4G/5G bandwidths where N6 picks the right reference-signal length: 30%, 34%, 44%, 60% and 96% for 250, 500, 1,000, 2,000 and 5,000 zeros](/n-prime/practical/p01_oracle.jpg)

**What you see.** Left: how far N6 is exact, against the number of zeta zeros it uses. Coloured lines mark sizes used in mobile networks. Right: for each bandwidth from 3 to 275 resource blocks, does N6 pick the same reference-signal length as the standard?

**What to notice.** N6 stays exact up to about 0.56 × T, the height of the last zero. The random-access lengths 839 and 1151 need about 1,000 zeros. The full 4G range (110 RB, length 1319) needs about 2,100. The widest 5G allocation (275 RB, length 3299) needs about 5,500.

| zeros | exact up to | false primes below 3,500 | missed primes below 3,500 | 4G/5G lengths correct |
|---|---|---|---|---|
| 250 | 172 | 4 | 268 | 30% |
| 1,000 | 652 | 2 (37², 47²) | 204 | 44% |
| 2,000 | 1,258 | 1 (47²) | 147 | 60% |
| 5,000 | 3,060 | 0 | 18 | 96% |

**Fails safe.** Almost every error is a miss. When the rule is "largest prime below M", a miss just returns the next prime down, which is still a valid length. With 5,000 zeros every wrong pick was still a prime. The few false primes are squares of primes just above the sieve's limit (37² = 1369, 47² = 2209). The resonance gives a prime square exactly half the score of a prime, right at N6's threshold.

**Cost.** One decision takes 96 microseconds with N6 (5,000 zeros), 0.84 microseconds with Miller–Rabin, and 1.4 microseconds with trial division. A real system would use Miller–Rabin.

## P2. The cost of a wrong call

![Four bar charts comparing a prime size (blue) with a nearby composite (red). Zadoff-Chu cross-talk: composites 0.15 to 0.45, primes 0.02 to 0.19. Diffuser worst diffusion: primes 1.0, composites 0.06 to 0.17. Telescope mask side-lobe: primes 0, composites 0.57 to 0.94. Reed-Solomon erasure patterns lost: primes 0, composites 100 percent](/n-prime/practical/p02_wrong_call.jpg)

**What you see.** Each system is built twice, once with a prime size and once with a composite next to it. 611, 649, 1369 and 2209 are composites that N6 really accepted when it had too few zeros. The small composites (25, 35, 55, 65) are only examples, because N6's sieve never lets those through.

| prime vs composite | phone signals: worst cross-talk | diffuser: worst spread | telescope mask: side-lobe | radar array: worst overlap | code: messages lost |
|---|---|---|---|---|---|
| 29 vs 25 | 0.19 vs 0.45 | 1.00 vs 0.17 | 0 vs 0.94 | 1 vs 4 | 0 vs 100% |
| 31 vs 35 | 0.18 vs 0.45 | 1.00 vs 0.12 | 0 vs 0.57 | 1 vs 22 | 0 vs 100% |
| 61 vs 65 | 0.13 vs 0.45 | 1.00 vs 0.06 | 0 vs 0.61 | 1 vs 52 | 0 vs 100% |
| 613 vs 611 | 0.040 vs 0.28 | | | | 0 vs 100% |
| 1367 vs 1369 | 0.027 vs 0.16 | | | | |
| 2207 vs 2209 | 0.021 vs 0.15 | | | | |

**What to notice.** For phone signals the damage follows a simple rule: the worst cross-talk becomes 1/√(smallest factor), so 1369 = 37 × 37 is as bad as a length-37 signal. Codes built over a composite size (Reed–Solomon over Z/N) fail completely, because division by a factor is impossible.

## P3. Radar pulses timed at the primes

![Left: worst side-lobe against the number of pulses on a log scale; the prime-built Golomb ruler stays at 1, random pulses at 2 to 3.4, pulses at prime positions at 4 to 12, evenly spaced pulses rise to 29. Right: for long pulse trains, the side-lobe at prime positions is about three times that of random positions](/n-prime/practical/p03_pulses.jpg)

**What you see.** A radar sends pulses at chosen times. If two pairs of pulses share the same gap, echoes can be confused. A *Golomb ruler* has no repeated gap, a side-lobe of 1.

**What to notice.** The Erdős–Turán ruler, built from a prime p, is always perfect. Pulses placed at the primes themselves are worse than random: 12 against 3.4 for 31 pulses. Prime gaps repeat in patterns (gaps of 30, 210 and 2,310 are the most common in long trains), which is exactly what a radar code must avoid.

## P4. Radar ranging with several pulse rates

![Left: unambiguous range on a log scale for nine sets of pulse counts; primes 29, 31, 37 and coprime 27, 32, 35 reach about 30,000; non-coprime sets are far lower. Right: share of targets placed correctly when each remainder can be off by one; all coprime and prime sets score 0, sets sharing a common factor score 79 to 100 percent](/n-prime/practical/p04_multiprf.jpg)

**What you see.** A radar using several pulse rates sees only the remainder of the target's distance for each rate, and rebuilds the distance with the Chinese remainder theorem. This is the same arithmetic as N6's sieve half.

**What to notice.** The range depends only on the rates having no common factor, not on being prime. For the same total, three consecutive numbers (29, 30, 31 gives 26,970) do better than three primes. With one bin of measurement error every coprime set breaks, while sets sharing a common factor (such as 18, 30, 42 = 6 × 3, 5, 7) still place 99.9% of targets correctly. That is the *robust* remainder method (Wang & Xia 2010). The primes still help here, but only as the parts that multiply the shared factor.

## P5. Zeta zeros as sonar chirps

![Left: matched-filter peak against closing speed up to 37 metres per second; the zeta-zero chirp stays above 0.93, a linear chirp in the same band falls to 0.37. Right: worst cross-talk between users against the number of users; Poisson is near 1, GUE and zeta zeros between 0.62 and 0.95, with the zeros slightly lower, evenly spaced channels at 0](/n-prime/practical/p05_sonar.jpg)

**What you see.** Each wave in N6's resonance sum is cos(γ ln t), a *hyperbolic chirp*: its pitch falls as 1/t. Bats and dolphins use chirps like this because they still match when the target moves.

**What to notice.** Left: the zeta-zero chirp keeps 93% of its match at 37 m/s, while a linear chirp keeps 37%. This is a property of every hyperbolic chirp, not of the zeta zeros (Kroszczynski 1969). Right: give each user a chirp tuned to one zero. Users interfere less than with random tunings, because the zeros repel each other, but evenly spaced tunings do not interfere at all. So the zeros are not a useful channel plan.

## Unexpected findings

1. **N6 fails safe.** Past its range it misses primes rather than inventing them: no false primes below 3,500 with 5,000 zeros.
2. **Primes are not the best radar rates.** Consecutive numbers give more range, and sets with a shared factor survive noise. This goes against the common rule of thumb "use prime pulse rates".
3. **At these heights the zeta zeros are slightly more evenly spread than random-matrix theory predicts.** 0.98% of their gaps are below a quarter of the average, against 1.7% for random matrices. This matches a known correction at finite height (Bogomolny, Bohigas, Leboeuf & Monastra 2006) and is not a new effect.
4. **The most common gaps in a long run of primes are the primorials** 30, 210 and 2,310. This is a direct, visible trace of the Hardy–Littlewood prime-pair constants.

## A lighter N6: how few zeros does a decision need?

*(Measured 10 December 2026.)* N6's sieve half crosses out every number with a prime factor up to Q. A number below Q² that survives has no factor up to its own square root, so it is prime. Below Q² the sieve half is therefore exact on its own and the zeros add nothing. The zeros are needed only for numbers that survive the sieve but are composite, and the smallest of those is the square of the first prime above Q.

For every n from 2 to 3,300 (all 4G/5G sizes) we asked, for each Q, how many zeros make N6 error-free:

| Q | first composite the sieve misses | errors with the sieve alone | fewest zeros for no error (of 1,500 tried) |
|---|---|---|---|
| 7 | 121 | 294 | more than 1,500 |
| 31 | 1,369 | 39 | more than 1,500 |
| 47 | 2,809 | 3 | more than 1,500 |
| 53 | 3,481 | 0 | 0 |

With 1,500 zeros (up to height 1,981) the resonance half blurs neighbouring numbers above roughly n ≈ 500, so it cannot remove the last few composites such as 2,809 = 53² on its own. The lightest correct N6 for this range is the sieve half with Q = 53 and no zeros at all. It takes **0.39 microseconds** a decision in plain Python, against 0.86 for Miller–Rabin and 364 for N6 with Q = 31 and 1,000 zeros: about 900 times faster than the original N6 and twice as fast as Miller–Rabin at these sizes.

The honest reading: the lightest N6 is trial division up to √n, the oldest prime test there is. The resonance half does not get cheaper; it is simply not needed once the sieve reaches √n. For sizes far above the standards (n of 10¹² or more) Miller–Rabin wins again, because trial division needs about √n / ln √n divisions. *(Data: `docs/results/N6_light.json`, code `nprime/n6_light.py`.)*

## Where this leaves N6

N6 is a correct and safe size-picker for every prime size in today's standards, but it is the slow way to do a job Miller–Rabin already does. Its two halves match two known engineering ideas: remainder ranging and hyperbolic chirps. Neither half beats the standard design when used directly. For embedded use the lighter N6 above is enough: its sieve half alone, taken to √n, is exact and fast.

**Sources.** 3GPP TS 36.211 and TS 38.211 (reference and random-access sequences). Chu 1972; Popović 1992 (Zadoff–Chu). Schroeder 1975 (diffusers). Gottesman & Fenimore 1989 (MURA). Welch and Costas 1984. Erdős & Turán 1941. Lubotzky, Phillips & Sarnak 1988. Reed & Solomon 1960. Wang & Xia 2010 (robust CRT). Kroszczynski 1969 (hyperbolic FM). Bogomolny et al. 2006. Hardy & Littlewood 1923. Full list in the [technical write-up](https://github.com/nihalunfc/nprime/blob/main/docs/research/PRACTICAL.md).
