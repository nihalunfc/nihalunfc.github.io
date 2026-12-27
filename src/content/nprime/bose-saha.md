---
title: "Bose and Saha in the integers: prime factors condense into 2"
summary: "S. N. Bose's counting and Meghnad Saha's ionisation ladder, applied to the whole numbers and tested on every integer up to 10¹⁰. Integers with many prime factors behave exactly like a Bose–Einstein condensate: past k = 2 log log x every extra factor is a 2, the odd primes settle at the occupation 2/(p − 2), and everything depends on x/2^k alone. Squarefree numbers fill a Fermi sea. A search of all 5,847 NIST ionisation energies for prime structure comes back empty, and the one weak tendency is explained by atomic shell structure. Paper v1.1 (draft): the Bose–Einstein law is now proven."
status: In progress
order: 7.65
theme: indian
date: 2026-12-07T16:10:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v1.1 (PDF)", href: "/downloads/science/n-prime/Bose-Saha-Integers-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Bose-Saha-Integers-Paper-v1.1-source.tar.gz" }
  - { label: "Cite this paper (Publications)", href: "/publications/" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BOSE_SAHA.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/bose-saha/results.json" }
  - { label: "Ramanujan's open ends", href: "/n-prime/ramanujan/" }
versions:
  - version: "1.3"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/Bose-Saha-Integers-Paper-v1.3.pdf
    changes:
      - "New title: the integers are read as a condensate of the primon gas, instead of saying they are a Bose–Einstein condensate. The text is unchanged."
      - "PDF SHA-256 918bc44566f7f7126e002cb3939f3df7759b420ca959947374755bf03062185a"
  - version: "1.1"
    time: 2026-12-07T18:16:00-05:00
    pdf: /downloads/science/n-prime/Bose-Saha-Integers-Paper-v1.1.pdf
    changes:
      - "New section 4: the Bose–Einstein law 2/(p−2) proven outright in the canonical ensemble (Karamata Tauberian theorem), and in the microcanonical ensemble given the leading-order count."
      - "A second route to the log log term (saddle point over the number of odd prime factors) and a direct count of 166 million states: fitted coefficient 1.40 against the predicted 2 log 2 = 1.386."
      - "PDF SHA-256 f60a321bd5a92118a67c321db8850245a8b55d96ef016aeddad33877293a10f6"
      - "Source bundle SHA-256 40882f1055f9d49577d575bddda364aed4175e56991de1732386efccebb4190a"
  - version: "1.0"
    time: 2026-12-07T16:10:00-05:00
    pdf: /downloads/science/n-prime/Bose-Saha-Integers-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: Integers with many prime factors are a Bose–Einstein condensate: the ground level 2, the occupation law 2/(p−2), a Saha ladder, and a null test on ionisation energies."
      - "PDF SHA-256 343c1314931d464f4b32ae5455e87e563a63e7022c43d9d875ec3aeba489f1b2"
      - "Source bundle SHA-256 0166d8a3cb4a77bbadc491222c2a0c90fb65a6a36daf964a95bd7366ebdabd05"
parts:
  - { name: "Primon gas checked on real integers (Bose–Einstein law at the Hagedorn point)", done: true }
  - { name: "Condensation into the prime 2: exact bijection and scaling law", done: true }
  - { name: "Occupation law 2/(p−2) and the log log correction, tested to 10¹⁰", done: true }
  - { name: "Saha ladder for the integers", done: true }
  - { name: "Fermi sea of squarefree integers", done: true }
  - { name: "Bose's partitions (Auluck–Kothari) checked", done: true }
  - { name: "NIST ionisation energies: prime tests (null result)", done: true }
  - { name: "Literature check", done: true }
  - { name: "Paper v1.0 (arXiv-ready LaTeX)", done: true }
  - { name: "Bose–Einstein law proven (canonical ensemble; microcanonical given the leading count)", done: true }
  - { name: "Second route and direct count for the log log term", done: true }
  - { name: "Full proof of the log log term with error bounds", done: true, note: "Proved by the Selberg–Delange method with a varying exponent; error O((log log Y)²/log Y); constants checked numerically" }
  - { name: "arXiv submission (math.NT)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**Phase 7 of N Prime, Indian physics track.** Nihal Vellaramkallingal Sulaiman, 7 December 2026. Two of the great Indian results in statistical physics are Satyendra Nath Bose's way of counting identical particles (1924) and Meghnad Saha's ionisation equation (1920). This study asks what each one says about the prime numbers, and checks every answer on exact data: the full prime factorisation of every whole number up to **10¹⁰**.

**The short version.** Bose's counting turns out to describe the primes very precisely, and it predicts something sharp: whole numbers with unusually many prime factors are a *Bose–Einstein condensate*, with the prime 2 as the ground state. Saha's ionisation data, on the other hand, contain no trace of the primes. A weak early tendency turned out to be the shell structure of atoms.

## 1. Why Bose's counting fits the primes

Bose counted light by asking only *how many* quanta sit in each energy level. A whole number is fixed in exactly that way: by *how many times* each prime divides it. So a number is a "gas" of identical particles, with one energy level for each prime *p* (energy log *p*), and the number 360 = 2³·3²·5 is three particles in level 2, two in level 3 and one in level 5. Physicists call this the **primon gas** (Julia 1990, Spector 1990). Its partition function is Euler's product, which is the Riemann zeta function:

```math
\zeta(s)=\prod_{p}\frac{1}{1-p^{-s}}
```

![Left: mean exponent of each prime up to 97 among all whole numbers up to 10¹⁰ (blue dots) on log axes, lying exactly on the grey Bose–Einstein curve 1/(p−1). Right: the variance of the exponent (orange dots) lies on the bosonic curve n̄(1+n̄), above the classical Poisson line](/n-prime/bose-saha/b01_bose_occupancy.png)

**What you see.** Pick a whole number at random. On average 2 divides it once, 3 half a time, 5 a quarter of a time: the mean exponent of *p* is 1/(*p* − 1), which is exactly the Bose–Einstein occupation law at the "Hagedorn temperature" where the zeta function blows up. The fluctuations are bosonic too: the exponents bunch up, as photons do. *(Proven and elementary; this is the calibration.)*

## 2. Fixing the number of particles: the condensate

Now count the prime factors with repetition, Ω(*n*). Asking for numbers with exactly *k* prime factors is like fixing the number of particles in the gas. A Bose gas with too many particles does something famous: the extra particles all drop into the lowest level. That is Bose–Einstein condensation, seen in the laboratory in 1995.

![Mean number of factors 2 (blue) and of odd prime factors (orange) among whole numbers up to 10¹⁰ with exactly k prime factors. Both grow until a dashed red line at k = 2 log log x; after it the orange curve flattens and slowly falls, while the blue curve rises steeply in a straight line](/n-prime/bose-saha/b02_condensation.png)

**What you see.** Up to about *k* = 2 log log *x* (6.3 for *x* = 10¹⁰), extra prime factors spread over many primes. Past that line, **every extra prime factor is a 2**: the odd part stops growing and the power of 2 takes up the excess. The ground level of the primon gas is the prime 2, and it condenses.

**Making it exact.** Write *n* = 2^*a* · *m* with *m* odd. Then *n* ≤ *x* has exactly *k* prime factors precisely when

```math
m\cdot 2^{-\Omega(m)}\;\le\;\frac{x}{2^{k}}\qquad(\text{automatic once }3^{k+1}>2x).
```

So the odd parts are spread evenly over the states of a Bose gas on the odd primes whose energies are log(*p*/2): each odd prime's energy is measured from the energy of the prime 2. In physics language the chemical potential is pinned at the ground-state energy, log 2, which is exactly the condition for a condensate. *(Proven: Lemma 1 of the paper.)*

**Three consequences, all checked.**

1. **One number controls everything.** The count of such numbers, and the whole make-up of their odd parts, depend on *x* and *k* only through *Y* = *x*/2^*k*. The data obey the predicted equalities exactly: for example there are 8,510 numbers up to 10⁹ with 19 prime factors and 8,510 up to 2·10⁹ with 20.
2. **The odd primes settle at a fixed occupation.** The mean exponent of an odd prime *p* tends to **2/(*p* − 2)**: 2 for the prime 3, 2/3 for 5, 2/5 for 7. That is the Bose–Einstein law with fugacity 2, the value at which the ground level condenses.
3. **The size of the condensate involves the twin-prime constant.** The number of such integers is about (*Y*/4*C*₂)(log *Y* + 2 log 2 · log log *Y* + *c*), where *C*₂ = 0.66016… is the twin-prime constant. The leading term is Nicolas's 1984 theorem; the log log term comes from the same calculation and explains why the approach to 2/(*p* − 2) is so slow.

![Mean exponents of 3 (blue), 5 (orange) and 7 (green) against k. Points rise until the dashed transition line and then level off near 1.8, 0.6 and 0.35; solid theory lines run through the points from about k = 13 onward; dotted lines mark the limits 2, 0.667 and 0.4](/n-prime/bose-saha/b03_excited_levels.png)

**How good is the theory?** We fitted the one remaining constant (*c* = 1.33) to the counts only, then predicted the exponents of 3, 5 and 7 with nothing left to adjust. For *k* from 16 to 21 at *x* = 10¹⁰ the predictions match within **1.2%**, and within 3.4% from 14 to 23. (At 10¹⁰ the exact identity behind the theory holds only from *k* = 21; below that it is an approximation, accurate because the numbers it leaves out are few.) Nearer the transition the condensate has not formed yet, and the theory is not meant to apply there; at the largest *k* only a few thousand numbers are left and the asymptotic count loses accuracy.

![Mean exponent of 3 against Y = x/2^k on a log axis, for eight values of x from 1.25×10⁸ to 10¹⁰. At small Y the points from all x sit on one curve next to a black theory line rising slowly toward the dotted limit 2; each colour peels away downward at its own largest Y, near its transition](/n-prime/bose-saha/b04_collapse.png)

*(Proven: the bijection and the scaling law. The log log term: proved by the Selberg–Delange method (below, new on 10 December 2026). Numerical: the agreement above.)*

### New in v1.1: proofs, and a second way to the same answer

- **The 2/(*p* − 2) law is now proven.** Weight each state of the cloud by its Boltzmann factor (the *canonical* ensemble). Then, as the size grows, the exponent of every odd prime becomes geometric with ratio 2/*p*, independently of the others. That is exactly an ideal Bose gas with fugacity 2. The proof uses Karamata's Tauberian theorem on the Euler product and needs no unproven input. *(Proven, Theorems 1–2 of the paper.)*
- **The same law for plain counting** (the *microcanonical* ensemble, which is what the data measure) follows as soon as the count grows like *Y* log *Y*, which is Nicolas's theorem. *(Proven, conditional on that leading term, Theorem 3.)*
- **A second route to the log log term.** Split the cloud by its number of odd prime factors and add up the Sathe–Selberg formula: the sum peaks at 2 log log *Y* factors and gives the same coefficient 2 log 2 as the first route. *(Heuristic; the two derivations agree.)*
- **A direct count.** We listed all 166 million odd *m* with *m*/2^Ω(*m*) ≤ 2·10⁷. A two-term fit gives a log log coefficient of 1.06, which looks wrong. Adding the next-order terms that both derivations predict gives **1.40**, against 2 log 2 = 1.386. The term is real but easy to miss. *(Numerical.)*
- **The log log term, proved (added 10 December 2026).** Write each odd *m* with its "energy" *m*/2^Ω(*m*). Its Dirichlet series is an Euler product over the odd primes, G(s) = ∏ (1 − (2/p)^s)^(−1), and it factors as **ζ(s)^(2^s) · E(s)**, with E(s) analytic and bounded for Re s > ½ (every remaining factor converges there). The exponent 2^s is the whole story. At s = 1 it equals 2, which gives the double pole and the leading Y log Y. Its slope at s = 1 is 2 log 2, which turns (s − 1)^(−2^s) into (s − 1)^(−2)·(1 − 2 log 2 · (s − 1) log(s − 1) + …). Inverting term by term along a Hankel contour, the Selberg–Delange method with logarithmic factors and the classical zero-free region for ζ, gives
  (*Y*/4*C*₂)(log *Y* + 2 log 2 · (log log *Y* + γ) + a − 1 + O((log log *Y*)²/log *Y*)), with a = 2γ + E′(1)/E(1).
  Two checks: E(1) computed over the primes to 10⁸ equals 1/(4*C*₂) to 11 digits, and the predicted constant is *c* = 0.777. The value fitted to the counts, 1.33, is within the error term, which is about 0.5 at *Y* = 2·10⁷. *(Proven: a standard application of the Selberg–Delange contour method, written here as a proof sketch with its error term; the Lean files do not cover it.)*

## 3. Saha's ladder, in the integers

Saha's equation says how a hot gas splits between ionisation stages: the ratio of stage *k* + 1 to stage *k* is a counting factor times a Boltzmann factor e^(−χ/*T*). Treat the number of prime factors as the stage.

![Ratio of the number of integers with k+1 prime factors to those with k, against k. Blue points follow the orange curve log log x / k down to the dashed transition, then level off just under the dotted line at one half, where a green theory curve runs through them](/n-prime/bose-saha/b05_saha_ladder.png)

**What you see.** Below the transition the ratio is the pure counting factor log log *x* / *k* (the Sathe–Selberg law). Above it the ratio settles near **½**, the Boltzmann factor of putting one more particle in the ground level (energy log 2 at temperature 1). The two regimes meet where log log *x* / *k* = ½, which is exactly the transition *k* = 2 log log *x*. *(A new reading of known asymptotics, not a new theorem.)*

## 4. Fermions: squarefree numbers fill a Fermi sea

If each level can hold at most one particle (Pauli's rule), the numbers are the *squarefree* ones. They cannot condense. Instead, as the number of prime factors grows, the smallest primes fill up, like electrons filling a metal up to its Fermi level.

![Probability that p divides n, against p on a log axis, for squarefree n up to 10¹⁰ with ω(n) = 2 to 8 distinct prime factors. Curves get darker and higher as ω grows; dots are data, lines are Fermi–Dirac fits, the darkest one near 1 for small primes and falling steeply past 10](/n-prime/bose-saha/b06_fermi_sea.png)

Fermi–Dirac curves fit within a few per cent. The fitted temperature falls as the number of factors grows: the sea gets colder and sharper. *(Empirical description; we have not derived it.)*

## 5. Bose's counting is partition counting

The oldest link, made by D. S. Kothari and F. C. Auluck in 1946: in a random way of writing *n* as a sum of whole numbers, the number of times each part *j* appears follows the Bose–Einstein law. We checked it exactly for *n* = 2000.

![Mean number of parts equal to j in partitions of 2000, against j on a log scale: green dots lie on the grey Bose–Einstein curve](/n-prime/bose-saha/b07_partitions.png)

Partitions are the Bose gas of *adding*; the primon gas is the Bose gas of *multiplying*. Only the second has a ground level that can condense. *(Known; reproduced.)*

## 6. Saha's own data: is there any prime structure in ionisation energies?

Saha's equation runs on ionisation energies, so we searched all **5,847** ionisation energies of every element and ion in the NIST Atomic Spectra Database for any trace of the primes. Primes above 2 are odd, and atoms are sensitive to whether electrons are paired, so every test compares prime with non-prime of the *same parity*.

![Left: mean residual of the ionisation energy for each electron count from 3 to 110; red bars at the counts just past a closed shell (3, 11, 19, 29, 37, 47, 55, 69, 79, 87) are strongly negative, blue bars for other prime counts and grey bars for composite counts scatter around zero. Right: first-digit shares of all 5,847 energies next to Benford's law; the bars match closely](/n-prime/bose-saha/s01_nist_tests.png)

| Test | Result |
|---|---|
| First ionisation energy, prime atomic number vs not | no effect (*p* = 0.17) |
| All energies, prime atomic number | no effect (*p* = 0.10) |
| All energies, prime number of electrons | weak, not significant (*p* = 0.080) |
| Same, without the 10 counts just past a closed shell | **no effect** (*p* = 0.98) |
| Big jumps in each element's ladder | sit at closed shells 2, 10, 18, 36, 54, 86; only 2 is prime |
| First digits | follow Benford's law (*p* = 0.50); known since Pain (2008), a scale effect |

**The weak tendency, explained.** An electron just outside a closed shell is weakly bound (that is why sodium and potassium are reactive). Those electron counts are 3, 11, 19, 29, 37, 47, 55, 69, 79 and 87, and seven of the ten happen to be prime. Take them out and the "prime signal" disappears completely. *(Negative result: no prime structure in atomic ionisation energies.)*

## What is new, and what is not

- **Known:** the primon gas (Julia; Spector; Bakas and Bowick), Bose statistics of partitions (Auluck and Kothari 1946), the count of integers with many prime factors (Nicolas 1984; Balazard), Benford's law in atomic spectra (Pain 2008).
- **New here, as far as our literature search found:** the exact condensate reading (Lemma 1) with the chemical potential pinned at log 2; the scaling in *x*/2^*k* and its exact equalities; the occupation law 2/(*p* − 2) with its correction; the log log term in the count; the Saha-ladder reading of the transition; the Fermi-sea description; and the documented null result on NIST data.
- **Unexpected:** the twin-prime constant sets the size of the condensate, and the apparent prime signal in ionisation energies was a coincidence of atomic shell closures.

**Next.** A full proof of the log log term with error bounds; the same test for polynomials over finite fields, where the ground level is degenerate and Bose's own stars-and-bars count decides how the condensate is shared.
