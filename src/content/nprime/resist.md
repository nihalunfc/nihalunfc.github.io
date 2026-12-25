---
title: "Why primes resist a formula"
summary: "Why has nobody cracked the primes with one simple equation? Exact formulas already exist, and every one is useless for a reason we can show. This study separates what is proven from what is open: the walls every simple formula hits, how random the primes really look, why sieves are blind to them, and why encryption depends on a different hardness altogether. Eleven figures a school student can follow."
status: In progress
order: 6.4
theme: primes
date: 2026-12-07T00:03:00-05:00
updated: 2026-12-10T03:42:00-05:00
links:
  - { label: "Code and technical write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/RESIST.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/resist/results.json" }
  - { label: "Where the classic formulas fail", href: "/n-prime/results/" }
  - { label: "New equations N1–N5", href: "/n-prime/equations/" }
  - { label: "Every real use of primes", href: "/n-prime/applications/" }
parts:
  - { name: "The question made precise: what a 'useful' formula would be", done: true }
  - { name: "Every exact formula checked: hidden test or hidden list", done: true }
  - { name: "Proven walls drawn: polynomials, sieves (parity), automata, weak circuits", done: true }
  - { name: "Randomness measured: addition vs multiplication, Cramér model, last digits", done: true }
  - { name: "Encryption: testing vs factoring, timed", done: true }
  - { name: "Add an evaluation-time limit to N Prime Bench (task T)", done: true }
---
**Phase 7C of N Prime.** Nihal Sulaiman, Principal Investigator. First draft, 7 December 2026.

**The question.** Why has nobody been able to crack the primes with a single equation? Why is it so hard? And can we answer that with logic, rather than by starting from an unlikely idea and hunting for support?

**The short answer.** Single equations for the primes already exist. Every one of them is useless, because it either hides a primality test inside itself or hides the list of primes inside a constant. The real question is whether a *useful* formula exists: one that is much faster than simply checking the numbers. **Nobody knows.** What we do know is that every simple kind of formula hits a proven wall. The reason is that a prime is a fact about **multiplication**, but we count numbers by **addition**, and the two barely talk to each other. That makes the primes look random to every fast test we have. Encryption does not rely on this. It relies on a different problem: splitting a big number back into its two primes.

## Start here: words used on this page

- **Prime:** a whole number above 1 that is not a product of two smaller whole numbers.
- **Useful formula:** a formula that gives the n-th prime with work that grows with the *number of digits* of n, not with n itself, and whose constants are much shorter than the primes it produces.
- **Circular:** a formula that needs the primes to be known before it can produce them.
- **Proven / exact / open / conjecture:** proven = a published theorem; exact = computed here with no error over the stated range; open = nobody knows; conjecture = widely believed but not proven.

**The colour key** (all figures). Cream is the true primes. **Blue** and **green** are things that behave like the primes or that work. **Orange** is a comparison group. **Red** marks a failure. Grey is pure chance.

## 1. A prime is defined by what it is not

![Left: the multiplication table from 2 to 12, all cells blue. Right: the numbers 1 to 400 in a 20 by 20 grid. Numbers that appear in some multiplication table are blue, darker when they appear in more ways. The primes, such as 2, 3, 5, 7, 11 and 397, are cream: they never appear](/n-prime/resist/r01_multiplication.jpg)

**What you see.** Every number in the multiplication table is a product. On the right, every number from 1 to 400 that appears somewhere in a big enough table is blue. The cream ones never appear. Those are exactly the primes.

**Why it matters.** Most formulas *build* numbers. To land on primes, a formula has to *avoid* every product of every smaller pair of numbers at once. That is a process of elimination, a sieve, not a calculation. This is the root of the whole difficulty.

## 2. Single equations already exist, and each one fails

| Formula | What it does | The catch | Status |
|---|---|---|---|
| Wilson (1770) | n is prime exactly when (n−1)! + 1 is divisible by n | (n−1)! is enormous: slower than just testing divisors | proven |
| Willans (1964) | an exact formula for the n-th prime | built from Wilson's test; needs 2ⁿ factorials for the n-th prime | proven, useless |
| Mills (1947) | ⌊A^(3ⁿ)⌋ is always prime, A ≈ 1.30638 | gives only a few rare primes; A is calculated *from* the primes | proven, circular |
| Our N4 (2026) and Fridman (2019) | one constant whose digits decode every prime | the constant is the list of primes in disguise | proven, circular |
| Jones, Sato, Wada, Wiens (1976) | a polynomial in 26 letters whose positive values are exactly the primes | it is positive only when its inputs spell out a full proof that a number is prime | proven, useless |

![Left: work needed to get the n-th prime, on a log scale. Willans' formula (red) shoots off the top before n = 200. Wilson's test (orange) climbs steadily. The sieve (cream) and the Lucy count (blue) stay low. A dashed green line shows where a useful formula would sit, lower still. Right: digits a formula must already contain, against how many primes it returns. Mills' constant (red) needs over a billion digits for just 20 primes. The N4 constant (blue) and writing the primes out in full (cream) grow together](/n-prime/resist/r05_cost_and_digits.jpg)

**What you see.** Left: how much work each exact method needs for the n-th prime. Right: how many digits a formula's constant must already hold, compared with how many primes it gives back.

**What to notice.** Willans' formula is exact, but it needs more than 10⁵⁰ steps by the time n reaches 170. Mills' constant needs more than **a billion digits** to give back just 20 primes. Our own N4 constant holds the first 1.27 million primes in 3.04 million digits, against 8.68 million to write them out. That is good compression, but it is still the list.

**Why it matters.** An exact formula is easy. A formula that is exact *and* cheaper than the sieve is the thing nobody has found.

![Bar chart on a log scale: how many of the 14 hidden equations inside the Jones et al. prime polynomial a random input happens to solve. With inputs from 0 to 9, most solve none, a few solve up to 5, and none solve all 14. With inputs up to 1,000, almost all solve none. A dashed box at 14 marks the only place a prime would come out. Zero positive values out of 200,000 tries in both cases](/n-prime/resist/r06_prime_polynomial.jpg)

**The prime polynomial, tried.** The 1976 polynomial hides 14 equations. It gives a positive number (a prime) only when all 14 are solved at once. We tried 200,000 random inputs: **zero** positive values. The best random input solved 5 of the 14. A formula like this is not a shortcut; it is a proof-checker written as algebra.

## 3. Adding and multiplying barely talk to each other

![Left: bars for shifts h from 1 to 30, showing how often λ(n) and λ(n+h) agree, for n up to 10 million. Blue bars (the primes' sign pattern) and grey bars (fair coin flips) are both tiny, inside a grey band that shows pure chance. Right: for multiplying, λ(n) times λ(kn) is exactly −1 for k = 2, 3 and 5 and exactly +1 for k = 4, 6 and 9](/n-prime/resist/r02_shift_vs_scale.jpg)

**What you see.** Every whole number gets a sign λ(n): +1 if it has an even number of prime factors, −1 if odd. For example 12 = 2 × 2 × 3 has three, so λ(12) = −1. On the left we compare each number with the number h steps later. On the right we compare it with k times itself.

**What to notice.** Multiplying is perfectly predictable: λ(2n) is *always* the opposite of λ(n), for every one of the 5 million numbers checked. Adding tells you nothing: whether n and n + 1 agree is as unpredictable as a coin flip. For 10 million numbers, every shift from 1 to 30 agrees with chance.

**Why it matters.** This is the heart of the difficulty. We find "the next number" by adding 1, but primality is about multiplying. Knowing everything about how n factors tells you almost nothing about how n + 1 factors. Mathematicians believe this is exactly true (Chowla's conjecture and Sarnak's conjecture, both **open**), and have proved parts of it (Matomäki and Radziwiłł 2016, Tao 2016).

![A log-scale chart up to 10 million. A grey band shows plus and minus the square root of x. The blue Mertens walk, the orange Liouville walk and a grey coin-flip walk all wander inside it](/n-prime/resist/r03_mobius_walk.jpg)

**The walk test.** Add up the signs as you go and you get a walk. The primes' walk (blue) looks like a coin-flip walk (grey) and stays inside the band of ±√x. **Proven:** the Riemann Hypothesis is true exactly when this walk never grows much faster than √x. **Open:** whether it does.

**A warning about patterns.** The orange walk stays below zero for every x up to 10 million here. In 1919 Pólya guessed it always would. He was wrong: it first goes above zero at 906,150,257 (Tanaka, 1980). This is exactly the trap of believing a pattern because a lot of data agrees.

## 4. Every polynomial must fail

![Top: Euler's n² + n + 41 for n from 0 to 120: cream cells for prime values, red for composite ones, the first red at n = 40. Bottom: one row per prime p from 41 to 113. Red squares mark where p divides a bigger value, so that value is composite; they repeat every p steps. Every red cell above lines up with a red square below](/n-prime/resist/r04_polynomial_trap.jpg)

**What you see.** Euler's famous n² + n + 41 gives primes for n = 0 to 39, then fails. Below, each row shows where one prime divides the output.

**What to notice.** Every one of the 18 failures up to n = 120 sits on a regular stripe: once a prime p divides an output, it divides another one every p steps.

**Why it matters.** **Proven (Goldbach, 1752):** if f(n) = m, then m also divides f(n + m), f(n + 2m) and so on. So *no* polynomial can give only primes, in any number of variables. Also proven: no simple machine that reads digits one by one can recognise the primes (Hartmanis and Shank, 1968), and neither can a certain kind of very shallow circuit (Allender, Saks and Shparlinski, 2001).

## 5. Random, but not that random

![Two bar charts of gaps between neighbouring primes near one billion. Top: real primes (cream) against Cramér's random model (red). The red bars include every odd gap and are flat; the real bars appear only at even gaps and peak at 6, 12, 18 and 30. Bottom: real primes against a random model that never picks multiples of 2, 3 or 5 (blue). The two sets of bars nearly match](/n-prime/resist/r07_cramer.jpg)

**What you see.** In 1936 Cramér pretended each number is "prime" by a coin toss with odds 1 in ln n. Top: his model against the real primes near one billion. Bottom: the same idea, but never choosing a multiple of 2, 3 or 5.

**What to notice.** Pure randomness is badly wrong: half its gaps are odd, and real gaps (after 2) never are. Remove the pattern of the small primes and randomness fits almost perfectly (the difference drops from 0.49 to 0.02 on a 0-to-1 scale).

**Why it matters.** The primes are **structured** at the small primes and **random-looking** beyond them. A formula would have to capture the random-looking part, and that part is exactly what the zeros of the zeta function encode, one wave per zero, infinitely many of them. Riemann's formula *is* an exact single formula for counting primes; it just needs every one of infinitely many zeros.

![A 4 by 4 grid of percentages: the last digit of a prime (rows 1, 3, 7, 9) against the last digit of the next prime (columns). Repeats on the diagonal are low, about 17%; 9 followed by 1 is highest at 33%. True randomness would give 25% everywhere](/n-prime/resist/r10_last_digits.jpg)

**Even the last digits remember.** If primes were truly random, a prime ending in 1 would be followed by one ending in 1 a quarter of the time. Below 100 million it happens 17.7% of the time. This was explained in 2016 by Lemke Oliver and Soundararajan. Random-looking, but not perfectly.

## 6. The parity problem: sieves cannot see the primes

![Left: for every divisor d from 2 to 100, the share of numbers divisible by d in set A (odd number of prime factors, orange) and set B (even number, blue), scaled so that 1 is normal. All points sit on the line at 1. Right: set A holds 664,579 primes up to 10 million; set B holds 0](/n-prime/resist/r08_parity.jpg)

**What you see.** Split the numbers up to 10 million into set A (an odd number of prime factors) and set B (an even number). Left: for every d up to 100, how many in each set are divisible by d. Right: how many primes each set holds.

**What to notice.** Every divisibility count is the same for both sets, within 0.3%. Yet set A holds **all 664,579 primes** and set B holds **none**.

**Why it matters.** A sieve works only with counts like "how many are divisible by d". Selberg proved that this information can never tell set A from set B, so it can never prove there are primes where we want them. This **parity problem** is why the twin prime conjecture is still open, and why the best sieves stop at "numbers with at most two prime factors" (Chen, 1973). Breaking it needs outside ideas, which happened only for special cases (Friedlander and Iwaniec, 1998).

## 7. Encryption: testing is easy, splitting is hard

![Log-log chart of time against number size. Testing whether a number is prime (green) takes about a millionth of a second for 10 digits and 0.04 seconds for 1,000 digits. Splitting a product of two primes (red) takes 0.4 milliseconds at 10 digits and about 9 seconds at 46 digits, rising steeply. An orange star marks the RSA-250 record: a 250-digit number that took about 2,700 computer-years](/n-prime/resist/r09_test_vs_factor.jpg)

**What you see.** Green: time to *test* whether a number is prime. Red: time to *split* a product of two primes back into its factors, on one ordinary processor.

**What to notice.** Testing a 1,000-digit number takes 0.04 seconds. Splitting a 46-digit number already takes about 9 seconds, and the time keeps exploding. The record, a 250-digit number, took about 2,700 computer-years in 2020.

**Why it matters.** Encryption such as RSA uses this gap. Finding big primes is fast; undoing their product is slow. So encryption does **not** depend on primes lacking a formula. Even a perfect formula for the n-th prime would not, by any known argument, split a number into its factors. Two honest notes:

- **"Splitting is hard" is not proven.** It is an assumption, and a large enough quantum computer could split numbers fast (Shor, 1994).
- **Structured primes do break encryption.** In 2017, security chips used in hundreds of thousands of ID cards and laptops (the ROCA flaw) made their primes from a hidden formula, and that structure let attackers split the keys. Encryption needs primes chosen *at random*, and there are so many (about 10⁶¹⁴ primes below a 2048-bit key size) that guessing is hopeless.

## 8. Where the frontier is

![Log-log chart of seconds needed to count the primes up to x exactly. The measured sieve (cream) reaches 10¹⁰ in 2 seconds. The measured Lucy method (blue) reaches 10¹⁴ in 38 seconds. Dashed lines show the growth of the best known methods, x^(2/3) and x^(1/2); both pass one year of computing well before 10²⁴. A dotted red line shows how a true formula would grow: almost flat](/n-prime/resist/r11_count_cost.jpg)

**What you see.** How long it takes to count the primes up to x exactly, measured with our own tools, with the growth of the best known methods.

| Question | Best known | Status |
|---|---|---|
| count the primes up to x exactly | work about √x (Lagarias and Odlyzko, 1987; Hirsch, Kessler and Mendlovic, 2022) | proven method |
| find a prime with k digits, without guessing | about 10^(k/2) steps, the "square-root barrier" (Polymath project, 2009–10) | **open** whether it can be fast |
| find a prime with k digits, same answer every time, using coin flips inside | fast, for infinitely many k (Chen, Lu, Oliveira, Ren and Santhanam, 2023) | proven |
| a formula for the n-th prime that is fast | none known; no proof that it cannot exist | **open** |

**The honest answer.** We cannot find a fast formula, and we cannot prove there is none. Proving that something *cannot* be computed fast is itself one of the hardest open problems in computer science, the same family as P versus NP.

## In one paragraph

A prime is defined by the *absence* of a multiplication. We step through the numbers by *addition*, and the two barely interact, so the factorisation of n + 1 is unpredictable from that of n. Every simple kind of formula fails for a proven reason: polynomials (Goldbach), digit-reading machines (Hartmanis and Shank), sieves (the parity problem), shallow circuits (Allender, Saks and Shparlinski). Every exact formula hides either a primality test or the list itself. What is left looks random to every fast test we know, and the size of that randomness is set by the zeta zeros, which is what the Riemann Hypothesis is about. That is why it is hard. Whether a fast formula exists at all is open.

## What this changes for N Prime

- New equations will be judged on **speed and size**, not only on being exact. Being exact is easy; N4 is exact. [N Prime Bench](/n-prime/bench/) now has task T for this: the largest n = 10<sup>k</sup> whose n-th prime a method returns exactly within 10 seconds. Willans' formula reaches 10, Wilson counting 1,000, a sieve 10<sup>8</sup>, and Lucy's π(*x*) 10<sup>11</sup>.
- The most promising honest target is narrow and testable: beat the square-root barrier for some explicit family of numbers, or reduce how many zeta zeros N2 needs for a given accuracy.
- Every new idea is set up so that it can fail on numbers it has never seen. No unlikely idea propped up by picked examples.

## Anything unexpected?

Nothing here contradicts the published mathematics. Three things are worth flagging:

1. The "random, but never a multiple of 2, 3 or 5" model over-counts twin primes by 6.9%. The Hardy–Littlewood twin-prime constant predicts 6.5%: a simple check that the twin-prime constant is just "randomness plus small-prime corrections".
2. The 1976 prime polynomial never came closer than 5 of its 14 hidden equations on 200,000 random inputs.
3. Not about primes: the sign pattern λ(n) is perfectly predictable under multiplying and coin-flip random under adding. That makes it a clean teaching example of two operations that ignore each other, and a possible test sequence for checking random-number generators.

*Technical write-up with every number and reference: [RESIST.md on GitHub](https://github.com/nihalunfc/nprime/blob/main/docs/research/RESIST.md).*
