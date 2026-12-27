---
title: "Kaprekar's unexplained patterns: 6174 in every base, self numbers, and where the primes enter"
summary: "Phase 7. D. R. Kaprekar's digit routine (6174), self numbers and Kaprekar numbers, tested exhaustively in every base. Results: a complete two-digit theorem; the one place primes enter (2 or −2 a primitive root, share 3A/2 = 0.5609, checked on 11 million primes); a rule for four digits in even bases that holds on all 3,000 bases tested and explains a 2026 open remark; new infinite families of unique cycles for five and seven digits; and the density of self numbers as an exact carry series, which shows that the near-perfect fit 22/225 in base 10 is not the true value. Plus the null results."
status: Live
order: 7.62
theme: indian
date: 2026-12-07T16:12:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Machine-checked proof (Lean 4)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/Kaprekar.lean" }
  - { label: "Paper draft v1.1 (PDF)", href: "/downloads/science/n-prime/Kaprekar-Paper-v1.1.pdf" }
  - { label: "Self-number density bounds (JSON)", href: "/n-prime/kaprekar/selfdensity.json" }
  - { label: "Code: nprime kaprekar (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/KAPREKAR.md" }
  - { label: "All check results (JSON)", href: "/n-prime/kaprekar/results.json" }
  - { label: "Ramanujan's open ends", href: "/n-prime/ramanujan/" }
  - { label: "Publications", href: "/publications/" }
versions:
  - version: "1.3"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Kaprekar-Paper-v1.3.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 ad49abf5d559098022117ab1cccbf48b08bdc1cb7e6c33cfd4c63eb101cdf9d2"
  - version: "1.1"
    time: 2026-12-07T18:07:00-05:00
    pdf: /downloads/science/n-prime/Kaprekar-Paper-v1.1.pdf
    changes:
      - "Round 2: the self-number density as an exact carry series. The rational value 22/225 is refuted: the true base-10 density is higher by at least 1.028·10⁻¹¹."
      - "PDF SHA-256 ab0a5e8ba8fd1c3e2350cb94ccd4861ec039171f8c27fd998b03cb9bf59b3c51"
  - version: "1.0"
    time: 2026-12-07T16:12:00-05:00
    pdf: /downloads/science/n-prime/Kaprekar-Paper-v1.0.pdf
    changes:
      - "First version: 2 theorems, 1 GRH-conditional density, 3 conjectures with out-of-sample checks, 4 null results."
      - "PDF SHA-256 cbc344cc60c999773e47ab832894f2bdbac8ddcb15611a005dba9f8ca01c9af8"
parts:
  - { name: "Two digits: complete cycle theorem (proved)", done: true }
  - { name: "Where primes enter: Artin-type density 3A/2 (GRH), checked on 11M primes", done: true }
  - { name: "Four digits, even bases: decomposition rule, all 3,000 bases", done: true }
  - { name: "Five and seven digits: new unique-cycle families (existence proved)", done: true }
  - { name: "Self numbers: density as an exact carry series (rational guess refuted)", done: true }
  - { name: "Null results: self primes, Harshad, Demlo, Kaprekar numbers", done: true }
  - { name: "Proof of the even-base rule", done: false, state: limit, note: "Still a conjecture. The route would be the projective-doubling method of the 2026 paper with a 2-adic layer on top, and the extra loops would have to be found as fixed classes of doubling mod 2ᵉ; this pass did not produce a proof. The rule holds on every even base to 3,000" }
  - { name: "Self-number density: is it irrational for every base?", done: false, state: limit, note: "Open in every base: no method is known to prove that a density given by a carry series is irrational. The exact series and its bounds are on the page; the best we can state is that the rational guess 22/225 is refuted" }
---
**Phase 7.** Nihal Vellaramkallingal Sulaiman. 7 December 2026.

**✓ Machine-checked (Lean 4 + Mathlib).** As part of [machine-checked proofs](/n-prime/proofs/), the two-digit step (the routine acts by j ↦ |B + 1 − 2j| ≡ ±2j), the cycle length λ(p) of every state when B + 1 = p is prime, and the criterion (λ(p) = (p − 1)/2 exactly when 2 or −2 is a primitive root mod p) are checked. For composite B + 1 the orbit count φ(d)/(2λ(d)) is checked on the group (ℤ/d)^×/{±1} for every odd d > 2; the step from digit states to that group is checked by computer to base 10⁴. The GRH density 3A/2 is not part of the formal check.

**The short answer.** D. R. Kaprekar (1905–1986) was a school teacher in Devlali who found 6174: take any four-digit number with two different digits, sort its digits high-to-low and low-to-high, subtract, and repeat. Within seven steps you reach 6174, and 7641 − 1467 = 6174 again. He also found *self numbers*: numbers that are not "a number plus its own digit sum" (20 is one; 21 = 15 + 1 + 5 is not). Both were published as puzzles. This study runs them in **every base and every digit length** a computer can reach, and asks why they behave as they do and whether prime numbers play any part.

What came out:

1. **Primes enter in exactly one place.** For two digits, the routine in base B has a single loop only when B + 1 is a prime p for which 2 or −2 is a "primitive root" (repeated doubling, with signs, reaches every remainder mod p). That is the same condition that decides the longest four-digit loops in odd bases (Chen, Ono, Schwartz and Thakur, 2026). The share of primes that qualify is predicted to be **3A/2 = 0.560934** (A = Artin's constant, assuming the generalised Riemann hypothesis). Measured on all 11,078,936 odd primes below 200 million: **0.560921**.
2. **Even bases are odd bases plus a 2-adic correction.** For four digits in an even base B = 2ᵉ·u, the loops are the loops of the odd base u plus a short, explicit list that depends only on e. The rule was read off bases up to 1,500 and then held, unchanged, on **all 750 even bases from 1,502 to 3,000**. It explains a pattern the 2026 paper had left as a numerical remark: which even bases have one single loop (10 with 6174, 40, 160, 640, 2560, …; 6, 24, 96, 384, 1536, …; 14, 28, 112, 224, 896, 1792, …).
3. **New infinite families of "6174-like" constants.** With five digits, every odd base B ≡ 3 (mod 6) has one fixed point, (2B/3, B/3), that every number reaches; bases B ≡ 5 (mod 6) have one 4-step loop. With seven digits, bases ≡ 2 (mod 4) have one 4-step loop and bases ≡ 3 (mod 4) one 8-step loop. That these loops exist in **every** such base is proved; that every number falls into them is checked for every base up to 800 (five digits) and 130 (seven digits).
4. **Self numbers: a near miss, explained.** Counting to one billion, the share of self numbers in every even base from 8 up matched **(b − 2)(b + 1) / (b²(b − 1))** to eight digits, which is **22/225** in base 10. In the second round this was tested by an exact method, and it turned out to be a near miss. The density is an exact series of carry probabilities. Its "two-digit" part adds up to exactly 22/225, but the true density is higher by **at least 1.028·10⁻¹¹** (between 0.0977777777880577 and 0.0977777777896397).
5. **What does not connect to primes.** Self primes occur exactly as often as their remainders predict (no special link). Harshad primes, Demlo numbers and the decimal constants 495 and 6174 carry no prime structure.

## Start here: four ideas used on this page

- **Kaprekar routine:** sort digits down, sort them up, subtract, repeat. It always ends in a *loop*; a loop of length 1 is a *fixed point* like 6174.
- **Base:** how many digit symbols you use. Base 10 is normal counting; base 2 is binary. The routine works in any base.
- **Primitive root:** a number g such that g, g², g³, … mod p hit every nonzero remainder. Artin (1927) conjectured that 2 is a primitive root for about 37.4% of primes (Artin's constant A); Hooley proved it in 1967 assuming the generalised Riemann hypothesis.
- **Self number:** a number that no m + (digit sum of m) produces. 1, 3, 5, 7, 9, 20, 31, 42, 53, 64, 75, 86, 97, 108, …

## How it was done

For n digits sorted as a₁ ≥ … ≥ aₙ, the result of one step depends only on the differences d₁ = a₁ − aₙ, d₂ = a₂ − aₙ₋₁, …. So the routine can be run on these short vectors instead of on every number: base 3,000 with four digits is 4.5 million states instead of 81 trillion numbers. Every loop of every base was found by following every state. Each test below was written down before its confirming run, and the ranges used to *find* a pattern are kept separate from the ranges used to *test* it.

| Test | Statement | Confirming range | Result |
|---|---|---|---|
| K1 | Two-digit loops: for each divisor d > 1 of the odd part of B + 1, φ(d)/(2λ(d)) loops of length λ(d) | every base ≤ 3,000 | holds, and proved |
| K2 | Share of prime bases with one loop → 3A/2 | 11.1 million primes | 0.560921 vs 0.560934 (z = −0.1) |
| K3a | Chen–Ono–Schwartz–Thakur loop counts, odd bases | every odd base ≤ 1,500 | reproduced |
| K3b | Even-base rule (below) | 750 even bases 1,502–3,000 | holds on all |
| K4 | Which even bases have one loop | every even base ≤ 3,000 | matches the 2026 remark |
| K5 | Five- and seven-digit families | bases ≤ 800 and ≤ 130 | hold; existence proved for all bases |
| K6 | Self-number density (b−2)(b+1)/(b²(b−1)) | bases 14, 18, 20, 22, 24, 30 to 10⁹ (found on 8, 10, 12, 16) | 8-digit agreement |
| K7 | Self primes have no special link to primes | all 50.8 million primes ≤ 10⁹ | z = −1.4 (null) |
| K8 | Kaprekar numbers: 2^ω(10ⁿ−1) of them (Iannucci 2000) | n ≤ 14 | reproduced |

## 1. Two digits, solved completely

![Two-digit loops by base](/n-prime/kaprekar/k01_two_digit.jpg)

**What you see:** for each base B up to 400, how many loops the two-digit routine has. Green bars are bases with one single loop.

**Why:** with digits x > y, one step gives (x − y)(B − 1), whose digits are j − 1 and B − j where j = x − y. So the routine sends j to |B + 1 − 2j|, which is "double j, then fold" modulo B + 1. Powers of 2 in B + 1 only add a few starting steps; the loops are the loops of doubling (up to sign) modulo the odd part u of B + 1. Each divisor d of u contributes φ(d)/(2λ(d)) loops of length λ(d), where λ(d) is how many doublings it takes to get back to ±1 mod d. In base 10, u = 11 and λ(11) = 5: the single loop 9 → 81 → 63 → 27 → 45 → 9. **Label: theorem** (proof in the paper). A 2021 paper found when loops exist but not this exact count.

## 2. Where the primes enter

![Share of prime bases with one loop](/n-prime/kaprekar/k02_artin.jpg)

One loop needs u to be a prime p with λ(p) = (p − 1)/2, which is the same as "2 or −2 is a primitive root mod p". By Hooley's method (assuming GRH) the share of such primes is 3A/2 = 0.5609337…, because the condition fails only when p ≡ 1 (mod 8) or when 2 is a q-th power mod p for an odd prime q. The measured share climbs onto that line: 0.576 for the first 1,000 primes, 0.5612 at a million, 0.560921 at 11 million. The same primes give the longest possible four-digit loops in odd bases (Chen–Ono–Schwartz–Thakur 2026, Corollary 3). **Label: proved if GRH holds; numerically confirmed.**

## 3. Four digits in even bases

![Even bases with a single loop](/n-prime/kaprekar/k03_even_bases.jpg)

**What you see:** every even base B = 2ᵉ·u up to 1,500 placed by its power of 2 (across) and its odd part u (up). Green dots have one single four-digit loop.

**The rule (conjecture).** For u ≥ 5 the loops of base 2ᵉ·u are the loops of odd base u, plus one loop of length e + 1 if u divides 2ᵉ − 1, plus one loop of length 2(e + 1) if u = 5 and e ≡ 2 (mod 4). For u = 3: one loop of length 3(e + 1) if e is odd, two loops (e + 1 and 2(e + 1)) if e is even. Powers of 2 have their own explicit list. Combined with the 2026 result that only odd bases 3, 5 and 7 have one loop, the rule gives exactly the list the 2026 paper observed numerically: 2²ⁿ⁺¹·3, 2²ⁿ⁺¹·5 and 2³ⁿ±¹·7. Base 10 = 2·5 is the first of the middle family, which is why 6174 exists. **Label: conjecture**, exact on all 1,499 even bases up to 3,000 (750 of them tested after the rule was fixed).

## 4. Five and seven digits: new families of constants

![Atlas of loops](/n-prime/kaprekar/k06_atlas.jpg)

**What you see:** the number of end loops for every base up to 40 and lengths from 3 to 11 digits (the longest lengths only for smaller bases). The darkest cells have a single loop: these are "Kaprekar constants" like 6174.

Three digits always have one loop (known). Beyond that, two clean stripes appear: five digits in odd bases ≡ 3 or 5 (mod 6), and seven digits in bases ≡ 2 or 3 (mod 4). In base 15 (five digits) every number ends at the fixed point with differences (10, 5); in base 99 at (66, 33). We proved, by doing the subtraction with the base as a symbol, that these loops exist in every base of the family. That nothing else survives is checked, not proved. **Labels: existence = theorem; uniqueness = conjecture.** Kay and Downes-Ward (2022) treat bases 5, 7 and 9 in depth; these all-base families were not stated there.

## 5. Self numbers

![Density of self numbers by base](/n-prime/kaprekar/k04_self_density.jpg)

**What you see:** the share of self numbers below one billion in each base (dots) and the formula (b − 2)(b + 1)/(b²(b − 1)) (line). Blue bases were used to find the formula, green ones were tested afterwards, grey ones are outside it (odd bases are exactly 1/2; bases 2, 4, 6 have other values).

The density in base 10 has been quoted as 0.0977778 since Guaraldo (1978). The first round found that every even base from 8 to 30 matches (b − 2)(b + 1)/(b²(b − 1)) to about 10⁻⁸ (22/225 in base 10). Bases 2, 4 and 6 do not.

**Second round: the exact answer, and why the guess was so close.** A number x has two "parents" m and m + d (both with m + digit sum = x) only if adding d to m carries exactly (d + s(d))/(b − 1) times. So every collision is a carry pattern, and its frequency is an exact fraction. The share of self numbers equals the share of x with two parents, minus a small correction for x with three. For gaps of up to two digits the pair frequency has a closed form: P_j = (b − 1) j b^−(j+2) ((b − j) + (j − 1)/b). Summed over all j, that expression gives exactly (b − 2)(b + 1)/(b²(b − 1)), which is where the rational number came from. For gaps of three or more digits the true terms are different. The exact bounds are:

| Base | Lower bound | Upper bound | (b−2)(b+1)/(b²(b−1)) |
|---|---|---|---|
| 8 | 0.1205357220564377 | 0.1205357234279559 | 0.1205357142857143 |
| 10 | 0.0977777777880577 | 0.0977777777896397 | 0.0977777777777777 (22/225) |
| 12 | 0.0820707070707166 | 0.0820707070707179 | 0.0820707070707070 |

So the base-10 density is **not** 22/225, by about one part in ten billion, far too small for a count to a billion to see. The same picture explains bases 4 and 6: there, x with three parents are common enough (2·10⁻⁴ and 4·10⁻⁷) and the long-gap terms large enough to move the density visibly. **Labels: the carry-series identity is a theorem; "δ₁₀ ≠ 22/225" is a computer-assisted theorem; whether δ is irrational for b ≥ 8 (as it is for b = 2) is open.**

![Self primes z-scores](/n-prime/kaprekar/k05_self_primes.jpg)

**Self primes (null result).** Whether a number is a self number depends on its remainder mod 9 and its last digits. Once those are accounted for (mod 990), the 50.8 million primes below 10⁹ contain 5,263,827 self primes against 5,266,421 expected (z = −1.4). Primes are not special among self numbers.

## 6. The rest, honestly

- **Kaprekar numbers** (297² = 88209, 88 + 209 = 297): Iannucci (2000) showed they come from the unitary divisors of 10ⁿ − 1, so there are 2^ω(10ⁿ−1) of them. Reproduced for n ≤ 14. Primes enter only through how 10ⁿ − 1 factors.
- **Harshad numbers** (divisible by their digit sum): the only Harshad primes are 2, 3, 5, 7. Trivial, but it closes the question.
- **Demlo numbers** 1, 121, 12321, …: squares of repunits, so never prime.
- **Prime Kaprekar numbers:** a prime k is one exactly when k divides 10ⁿ − 1 once and (10ⁿ − 1)/k divides k − 1. None exist below 14 digits; the smallest is the 19-digit repunit 1111111111111111111 (already noted by C. Rivera in Prime Curios). The next known ones are the probable-prime repunits with 109,297 and 270,343 digits.
- **6174, 495, 549945, 631764:** no prime structure of their own; their existence is decided by the base, not by primes.

## What this adds, and what is next

The new mathematics here is the two-digit theorem, the even-base rule, the five- and seven-digit families, and the carry series for self numbers (which corrected the first-round guess). The prime link is a corollary of known Artin-conjecture methods, stated here for this routine for the first time as far as we found. Open next steps: a proof of the even-base rule (it should follow from the projective-doubling method of the 2026 paper with a 2-adic layer), whether the self-number density is irrational in every base, and the same reduced-state method for 8 and more digits.

A paper draft is on the [Publications](/publications/) page.
