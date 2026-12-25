---
title: "Survey of prime research"
summary: "A cited survey of 2,300 years of prime-number research, from Euclid to the Lean-checked Riemann hypothesis proof of November 2026: what each result established, what it left open, and what N Prime can add. With an independent re-check of classic results on all 50,847,534 primes below one billion."
status: Live
order: 2.1
theme: start
date: 2026-12-06T02:35:00-05:00
links:
  - { label: "Roadmap: every approach N Prime will take", href: "/n-prime/roadmap/" }
  - { label: "Research proposal", href: "/n-prime/proposal/" }
  - { label: "All survey versions", href: "/n-prime/survey/#versions" }
versions:
  - version: "1.0"
    time: 2026-12-06T02:35:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Survey-v1.0.pdf
    changes:
      - "First version: ten parts from antiquity to December 2026, open-problem table, independent re-check on primes below 10^9, 70 references."
      - "PDF SHA-256 12f5b0f479af7ec54bfb5c55b485e713aefabf47f63970c4b8c8850e4adc1aef"
---
**N Prime survey v1.0.** Nihal Sulaiman, Principal Investigator. Compiled 6 December 2026.

**Cite as:** N. Sulaiman, *A Survey of Prime-Number Research for N Prime*, v1.0, nihalsulaiman.com, 2026.

## How to read this survey

This is the literature base for N Prime. Each result carries a status label, because the most common error in writing about primes is to blur what is proved with what is believed:

- **Theorem**: proved and accepted.
- **Conditional**: proved assuming an unproved hypothesis (usually the Riemann hypothesis, RH, or its generalisation, GRH).
- **Conjecture**: believed, supported by evidence, not proved.
- **Computation**: verified by computer up to a stated bound. Says nothing beyond it.
- **Claimed (2026)**: announced and machine-checked, but still being absorbed by the mathematical community.

Every reference is listed at the end with a link. Where a source could not be checked first-hand, the survey says so. Numbers marked *N Prime re-check* were recomputed for this survey from all primes below 10<sup>9</sup> (see [Part 10](#part-10-n-prime-re-check-on-all-primes-below-109)).

## Timeline at a glance

| Year | Who | Result | Status |
|---|---|---|---|
| c. 300 BC | Euclid | Infinitely many primes | Theorem |
| c. 240 BC | Eratosthenes | The sieve | Algorithm |
| 1737 | Euler | Product formula; the sum of 1/*p* diverges | Theorem |
| 1772 | Euler | *n*² + *n* + 41 is prime for *n* = 0 to 39 | Theorem (fails at 40) |
| 1792–1808 | Gauss, Legendre | Primes near *x* have density about 1/ln *x* | Conjecture, then theorem (1896) |
| 1837 | Dirichlet | Infinitely many primes in every coprime progression | Theorem |
| 1848–52 | Chebyshev | π(*x*) is within constant factors of *x*/ln *x*; Bertrand's postulate | Theorem |
| 1859 | Riemann | ζ(*s*) as a complex function; explicit formula; the Riemann hypothesis | RH: claimed proved 2026 |
| 1896 | Hadamard, de la Vallée Poussin | Prime number theorem | Theorem |
| 1914 | Littlewood | π(*x*) − li(*x*) changes sign infinitely often | Theorem |
| 1919 | Brun | Sum of reciprocals of twin primes converges | Theorem |
| 1923 | Hardy, Littlewood | Circle method; *k*-tuple conjectures | Method; Conjecture |
| 1937 | Vinogradov | Every large odd number is a sum of three primes | Theorem |
| 1949 | Selberg, Erdős | Elementary proof of the prime number theorem | Theorem |
| 1963 | Ulam | The Ulam spiral | Visual |
| 1965 | Bombieri, A. I. Vinogradov | Primes are well distributed in progressions on average | Theorem |
| 1973 | Montgomery, Dyson | Zeta zeros repel like eigenvalues of random matrices | Conditional; Computation |
| 1973 | Chen | Every large even number is *p* + (prime or product of two primes) | Theorem |
| 1976 | Miller | Deterministic primality test under GRH | Conditional (GRH claimed proved 2026) |
| 1977 | Rivest, Shamir, Adleman | RSA cryptography | Applied |
| 1994 | Alford, Granville, Pomerance | Infinitely many Carmichael numbers | Theorem |
| 1996 | Woltman | GIMPS begins | Computation |
| 2002 | Agrawal, Kayal, Saxena | Primality in deterministic polynomial time | Theorem |
| 2004 | Green, Tao | Arbitrarily long progressions of primes | Theorem |
| 2013 | Zhang | Bounded gaps: infinitely many gaps below 70,000,000 | Theorem |
| 2013 | Helfgott | Every odd number above 5 is a sum of three primes | Theorem |
| 2013–14 | Maynard; Polymath8b | Gap bound 600, then 246 | Theorem |
| 2016 | Lemke Oliver, Soundararajan | Last digits of consecutive primes are biased | Conjecture + Computation |
| 2021 | Platt, Trudgian | RH verified for zeros up to height 3·10<sup>12</sup> | Computation |
| 2022 | Walisch | π(10<sup>29</sup>) computed | Computation |
| 2022 | He, Lee, Oliver, Pozdnyakov | "Murmurations" found with machine learning | Computation; later theorems |
| 2024 | Durant (GIMPS) | 2<sup>136,279,841</sup> − 1, the largest known prime | Computation |
| 2024 | Guth, Maynard | First big improvement on Ingham's 1940 zero-density bound | Theorem |
| 2024 | Green, Sawhney | Infinitely many primes *p*² + 4*q*² with *p*, *q* prime | Theorem |
| 2024 | Craig, van Ittersum, Ono | Partition functions detect the primes | Theorem |
| 2025 | Lichtman and team ("Gauss") | Strong prime number theorem fully formalised in Lean | Formal proof |
| 2026 | Alpöge with Claude | Lean proof of RH and GRH for Dirichlet *L*-functions | Claimed (2026) |

## Part 1. Antiquity to 1800: existence and first formulas

**Infinitude (Euclid, Elements IX.20, c. 300 BC).** Multiply any finite list of primes and add 1; the result has a prime factor not in the list. *Theorem.* It establishes infinitude but gives no information about where primes are: the new factor can be far larger than needed. Hundreds of later proofs exist (Euler via ζ, Furstenberg via topology, Saidak 2006), each exposing a different structure [1].

**The sieve of Eratosthenes (c. 240 BC).** Cross off multiples of each prime up to √*N*; what is left is prime. Cost O(*N* log log *N*) operations. It is still the fastest way to list all primes in a range, and N Prime's data come from a segmented version of it [2]. *Limit:* it lists primes; it does not predict them.

**Fermat (1640) and Euler (1732).** Fermat's little theorem, *a*<sup>*p*</sup> ≡ *a* (mod *p*), underlies every fast primality test. Fermat also guessed that all numbers 2<sup>2<sup>*n*</sup></sup> + 1 are prime; Euler showed 641 divides the fifth one. No Fermat prime beyond the fifth (65,537) is known. This is the first famous **formula failure** and the template for N Prime's fault catalogue [3].

**Euler's product (1737).** Σ 1/*n*<sup>*s*</sup> = Π<sub>*p*</sub> (1 − *p*<sup>−*s*</sup>)<sup>−1</sup>. It encodes unique factorisation and gives a second proof of infinitude: since the harmonic series diverges, so does Σ 1/*p*. This product is the bridge from primes to analysis that Riemann later crossed [4].

**Euler's polynomial (1772).** *n*² + *n* + 41 is prime for *n* = 0, …, 39 and fails at *n* = 40 (41²). Its success is explained by the class number of ℚ(√−163) being 1 (Rabinowitsch 1913); no non-constant polynomial in one variable can be prime for every input (Goldbach, Euler), so every such formula must fail somewhere [5]. *N Prime pilot:* 48.3% of its values for *n* < 3,000 are prime.

**Goldbach's letter (1742).** Every even number above 2 is a sum of two primes. Still open (see Part 3).

## Part 2. The distribution of primes, 1792 to the present

**Gauss and Legendre.** Gauss, as a teenager around 1792 (reported in his 1849 letter to Encke), noticed that primes near *x* occur with density about 1/ln *x*, which suggests the logarithmic integral li(*x*). Legendre (1798, 1808) proposed *x*/(ln *x* − 1.08366). *Conjecture then*, both right to first order [6].

**Dirichlet (1837).** Every progression *a*, *a* + *q*, *a* + 2*q*, … with gcd(*a*, *q*) = 1 contains infinitely many primes. He introduced *L*-functions and characters, the tools of all modern work on primes in progressions. *Theorem* [7].

**Chebyshev (1848–1852).** 0.92 < π(*x*)/(*x*/ln *x*) < 1.11 for large *x*, and if the ratio has a limit it must be 1. Proved Bertrand's postulate: a prime always lies between *n* and 2*n*. *Theorem* [8]. *Limit:* constants, not an asymptotic.

**Riemann (1859).** In an eight-page paper Riemann extended ζ(*s*) to the complex plane, proved its functional equation, and wrote π(*x*) exactly as a main term minus a sum over the zeros ρ of ζ (the explicit formula). He conjectured that all non-trivial zeros have real part ½: the **Riemann hypothesis**. Each zero contributes an oscillation *x*<sup>ρ</sup>; the primes are, in a precise sense, the interference pattern of these waves [9]. This is the single most important idea for N Prime's physics track.

**The prime number theorem (1896).** Hadamard and de la Vallée Poussin independently proved π(*x*) ~ *x*/ln *x* by showing ζ has no zeros on the line Re *s* = 1. De la Vallée Poussin also gave the first error term, from a zero-free region. *Theorem* [10]. The best zero-free region still comes from Vinogradov and Korobov (1958); its error term exp(−*c* (ln *x*)<sup>3/5</sup>(ln ln *x*)<sup>−1/5</sup>) has not been qualitatively improved in nearly 70 years [11].

**Error term and RH (von Koch 1901; Schoenfeld 1976).** RH is equivalent to π(*x*) = li(*x*) + O(√*x* ln *x*). Schoenfeld made it explicit: under RH, |π(*x*) − li(*x*)| < √*x* ln *x* / (8π) for *x* ≥ 2,657 [12]. *Conditional*, and since November 2026 *claimed unconditional* (Part 9).

**Sign changes (Littlewood 1914; Skewes 1933).** li(*x*) overestimates π(*x*) for every *x* ever tested, yet Littlewood proved the difference changes sign infinitely often. The first crossing is not known exactly; it is proved to lie below about 1.4 × 10<sup>316</sup> (Bays and Hudson 2000; later refinements) [13]. *Lesson for N Prime:* numerical evidence up to any bound can be misleading.

**Zeros on the line.** Hardy (1914): infinitely many zeros on Re *s* = ½. Selberg (1942): a positive proportion. Levinson (1974): at least one third. Conrey (1989): at least two fifths [14]. *Theorems*, all superseded in strength by the 2026 claim but still the standard unconditional record before it.

**Elementary proof (Selberg; Erdős, 1949).** A proof without complex analysis. Important historically and for formalisation; it gives weaker error terms [15].

**Zero density and primes in short intervals.** Ingham (1940) bounded how many zeros can lie off the line; that bound stood for 84 years until **Guth and Maynard (2024)**, who proved *N*(σ, *T*) ≤ *T*<sup>30(1−σ)/13 + o(1)</sup> and, as a consequence, asymptotics for primes in short intervals of length *x*<sup>17/30 + o(1)</sup> [16]. Unconditionally, every interval [*x*, *x* + *x*<sup>0.525</sup>] contains a prime for large *x* (Baker, Harman and Pintz 2001) [17]. *Limit:* Legendre's conjecture (a prime between consecutive squares) needs exponent ½ and remains open even under RH.

**Biases.** Chebyshev (1853) noticed that primes 3 mod 4 usually lead primes 1 mod 4. Rubinstein and Sarnak (1994) showed, assuming GRH and a linear-independence hypothesis, that the lead holds for a logarithmic density 0.9959 of *x* [18]. Lemke Oliver and Soundararajan (2016) found that consecutive primes avoid repeating their last digit far more than randomness allows, and explained it through the Hardy–Littlewood conjectures [19]. *N Prime re-check:* among consecutive primes below 10<sup>9</sup>, the same last digit repeats only 17.9% of the time instead of 25%.

**Gaps.** Cramér (1936) modelled primes as random with probability 1/ln *n* and conjectured maximal gaps of order (ln *p*)². Granville (1995) showed the model is wrong in detail (Maier 1985 found irregularities in short intervals) and suggested a constant at least 2e<sup>−γ</sup> ≈ 1.12 [20]. Large gaps: Ford, Green, Konyagin, Maynard and Tao (2018) proved gaps larger than *c* ln *x* ln ln *x* ln ln ln ln *x* / ln ln ln *x* occur, settling Erdős's $10,000 problem [21]. Records: the largest known maximal gap is 1,854 (Smith, with Kehrig's code), after 101,412,319,996,363,309,069 [22].

## Part 3. Additive problems, sieves and patterns

**The circle method (Hardy and Littlewood, 1918–1923).** Write the count of representations as an integral of an exponential sum, split it into major and minor arcs. It predicted exact asymptotics for twin primes, prime *k*-tuples and Goldbach representations (the *k*-tuple conjecture and Conjecture F for quadratic polynomials) [23]. These predictions match all data and drive H2 and H4 of the N Prime proposal. *Conjectures*, except where proved below.

**Three primes (Vinogradov 1937; Helfgott 2013).** Vinogradov proved every sufficiently large odd number is a sum of three primes. Helfgott closed the gap to every odd number above 5, using major/minor arc estimates plus computer verification [24]. *Theorem.*

**Binary Goldbach.** Open. Chen (1973): every large even number is a prime plus a number with at most two prime factors [25]. Oliveira e Silva, Herzog and Pardi (2014) verified Goldbach up to 4 × 10<sup>18</sup> [26]. *Computation. N Prime re-check:* every even number to 10<sup>8</sup> is a sum of two primes; the hardest case needs a smallest prime of 1,093 (at 60,119,912).

**Sieve theory.** Brun (1919) built the first modern sieve and proved Σ 1/*p* over twin primes converges [27]. Selberg's Λ² sieve (1947), the large sieve (Linnik 1941, Bombieri 1965) and the Bombieri–Vinogradov theorem (1965: primes are equidistributed in progressions on average up to modulus about √*x*, "level ½") followed [28]. The Elliott–Halberstam conjecture extends level ½ to any level below 1. *Fundamental limit:* the **parity problem** (Selberg): classical sieves cannot distinguish numbers with an odd number of prime factors from those with an even number, which is why they reach "almost primes" (Chen) but not primes themselves [29].

**Bounded gaps (2005–2014).** Goldston, Pintz and Yıldırım (2005) showed gaps can be arbitrarily small relative to ln *p* [30]. **Zhang (2013)** proved infinitely many gaps below 70,000,000 by pushing past level ½ for smooth moduli [31]. The Polymath8a project cut this to 4,680. **Maynard (2013)**, and independently Tao, introduced multidimensional sieve weights, giving 600 and, for any *m*, bounded intervals with *m* primes [32]. Polymath8b reached **246** (12 under Elliott–Halberstam, 6 under its generalised form) [33]. *Theorem.* Claims of smaller bounds (240, 236, 212, 186) were not peer-reviewed as of September 2026 [22]. *Limit:* the parity problem blocks reaching 2 (twin primes) by these methods alone.

**Patterns.** **Green and Tao (2004)** proved primes contain arbitrarily long arithmetic progressions, using a transference principle that treats the primes as a dense subset of a pseudorandom set [34]. Tao and Ziegler (2008) extended this to polynomial patterns. The longest known progression of primes has 27 terms (2019, PrimeGrid) [35]. Friedlander and Iwaniec (1998) proved infinitely many primes *a*² + *b*⁴; Heath-Brown (2001) *x*³ + 2*y*³; Maynard (2019) infinitely many primes with any one decimal digit missing [36]. **Green and Sawhney (2024)** proved infinitely many primes *p*² + 4*q*² with *p*, *q* themselves prime, importing Gowers norms into prime counting [37].

**Landau's four problems (1912).** Goldbach, twin primes, Legendre's conjecture, and infinitely many primes *n*² + 1. All four are still open in December 2026, and none follows from RH [38].

## Part 4. Primes and physics

**Montgomery–Dyson (1972–1973).** Montgomery found that, assuming RH, the pair correlation of zeta zeros is 1 − (sin π*u* / π*u*)². Dyson recognised the pair correlation of eigenvalues of random Hermitian matrices (the Gaussian Unitary Ensemble, GUE) [39]. Odlyzko's computations around zero number 10<sup>20</sup> (1987 onwards) matched GUE statistics with striking precision [40]. Katz and Sarnak (1999) extended the picture to families of *L*-functions and symmetry types; Keating and Snaith (2000) used random matrices to predict moments of ζ [41]. *Status:* the GUE law for zeros is a conjecture supported by vast computation; only partial results are proved. N Prime's H5 tests it.

**Hilbert–Pólya and Hamiltonians.** The idea that the zeros are eigenvalues of a self-adjoint operator. Berry and Keating (1999) proposed a quantised *xp* Hamiltonian; Connes (1999) a trace formula in noncommutative geometry; Bender, Brody and Müller (2017) a candidate non-Hermitian operator, whose self-adjointness was disputed [42]. None has produced a proof. The 2026 claim does not go through a Hamiltonian (Part 9), so this track remains open as physics, not as a proof strategy.

**Statistical mechanics.** Julia's "primon gas" (1990) and the Bost–Connes system (1995) give ζ as a partition function, with a phase transition at *s* = 1 [43].

**Scattering and crystals.** Torquato, Zhang and de Courcy-Ireland (2018) treated primes as atoms on a line and computed the structure factor: dense Bragg-like peaks at rational wavenumbers, "effectively limit-periodic" order, between crystals and quasicrystals [44]. This is the precedent for N Prime's Fourier and scattering experiments.

**Explicit formula as wave interference.** Riemann's formula, truncated to the first *K* zeros, reconstructs the prime staircase with Gibbs-type ringing at each prime (Mazur and Stein's book gives the best visual account) [45]. N Prime already computes this.

## Part 5. Computation and algorithms

**Sieving at scale.** Atkin and Bernstein (2004) gave an asymptotically faster sieve; in practice segmented, wheel-factorised Eratosthenes (Walisch's primesieve) is fastest, generating all primes below 10<sup>10</sup> in about a second on a modern multi-core desktop [46].

**Primality testing.** Fermat tests fail on Carmichael numbers, of which there are infinitely many (Alford, Granville and Pomerance 1994) [47]. Solovay–Strassen (1977) and Miller–Rabin (1976, 1980) are probabilistic; Miller's test is deterministic if GRH holds, needing bases only up to 2(ln *n*)² (Bach 1990) [48]. Baillie–PSW (1980) has no known counterexample. ECPP (Atkin and Morain 1993) gives certificates for numbers of tens of thousands of digits. **AKS (2002)** proved primality is in P, unconditionally and deterministically [49]. *Limit:* AKS is far slower in practice than ECPP or Miller–Rabin.

**Record primes.** Mersenne numbers 2<sup>*p*</sup> − 1 have the Lucas–Lehmer test (Lucas 1878, Lehmer 1930), which is why they hold the records. GIMPS, founded by Woltman in 1996, found the last 18 record primes. The largest known prime is **2<sup>136,279,841</sup> − 1** (41,024,320 digits), found by Luke Durant in October 2024 on cloud GPUs, the first GIMPS record found on GPUs [50]. The largest known twin primes are 2,996,863,034,895 · 2<sup>1,290,000</sup> ± 1 (2016) [51].

**Counting primes without listing them.** Meissel (1870), Lehmer (1959), Lagarias–Miller–Odlyzko (1985), Deléglise–Rivat (1996) and Gourdon (2001) brought the cost to about *x*<sup>2/3</sup>. Lagarias and Odlyzko (1987) gave an analytic method through ζ, used by Büthe, Franke, Jost and Kleinjung for π(10<sup>24</sup>) and π(10<sup>25</sup>). The record is **π(10<sup>29</sup>) = 1,520,698,109,714,272,166,094,258,063** (Walisch, 2022, primecount) [52].

**Verifying RH numerically.** Platt and Trudgian (2021) rigorously verified that all zeros with imaginary part up to 3 × 10<sup>12</sup> lie on the line [53]. Gourdon (2004) reported the first 10<sup>13</sup> zeros, without full rigour. Odlyzko computed zeros near 10<sup>23</sup> [40].

**Cryptography.** RSA (1977) relies on the gap between fast primality testing and slow factoring; Shor's algorithm (1994) would factor in polynomial time on a large quantum computer [54]. This is why the cost metric in N Prime separates "recognise a prime" from "produce the next prime".

## Part 6. Formulas for primes, and why each one fails

N Prime's thesis is that every closed-form prime formula fails in a classifiable way. The literature confirms the four failure modes of H1:

| Formula | Year | What it does | How it fails |
|---|---|---|---|
| Fermat numbers 2<sup>2<sup>*n*</sup></sup> + 1 | 1640 | Guessed all prime | Impure from *n* = 5 (Euler) |
| Euler *n*² + *n* + 41 | 1772 | 40 primes in a row | Impure at 40; no polynomial avoids composites [5] |
| Wilson's theorem, (*n* − 1)! ≡ −1 mod *n* | 1770 | Exact primality criterion | Cost: factorial growth |
| Mills' constant *A*: ⌊*A*<sup>3<sup>*n*</sup></sup>⌋ prime | 1947 | Always prime | Incomplete (skips almost all primes); circular, *A* computed from primes [55] |
| Wright's constant | 1951 | Always prime, tower growth | Same as Mills |
| Willans' formula | 1964 | Exact *n*-th prime | Cost: about 2<sup>*n*</sup> Wilson terms [56] |
| Jones–Sato–Wada–Wiens polynomial | 1976 | 26 variables, positive values are exactly the primes | Positive values almost never occur; useless for generation [57] |
| Gandhi's formula | 1971 | Next prime from all previous | Circular |
| Rowland's gcd recurrence | 2008 | Generates only 1s and primes | Slow, repeats, incomplete in order [58] |
| Fridman et al. constant 2.9200509773… | 2019 | Recurrence outputs all primes in order | Circular: digits of the constant encode the primes [59] |
| Craig–van Ittersum–Ono partition identities | 2024 | Equations whose solutions are exactly the primes | A recogniser, not a generator; cost grows with *n* [60] |
| *x*/ln *x*, li(*x*), Riemann *R*(*x*) | 1792–1859 | Approximate counts | Approximation; error governed by zeta zeros |

The Matiyasevich theorem (1970) explains why a prime-representing polynomial exists at all: every listable set is Diophantine [57]. Kolpakov and Rocke (2023, revised 2024) argue from algorithmic information theory that machine learning cannot learn a prime formula; their argument is heuristic, and N Prime's H6 tests a concrete, falsifiable version of it [61].

## Part 7. Visualising primes

**Ulam spiral (1963).** Drawn during a dull talk and popularised by Gardner in *Scientific American* (1964): primes on a square spiral cluster on diagonals [62]. The diagonals are quadratic polynomials, and their densities are predicted by Hardy–Littlewood Conjecture F (Bateman–Horn 1962 in general) [23, 63]. **Sacks spiral (1994)** and the Klauber triangle (1932) are variants. **Polar plot** of (*p*, *p*) shows spiral arms set by rational approximations of 2π (22/7, 44/7, 710/113), a residue-class artifact rather than a property of primes; this is N Prime's H3 [64].

**What is missing.** The published visual literature is almost entirely two-dimensional and qualitative: pictures, not measurements. We found no peer-reviewed work that scores a visual pattern against a number-theoretic prediction at scale, or that studies primes on three-dimensional lattices, surfaces or folded manifolds with a stated null model. Torquato et al.'s scattering work [44] is the closest quantitative precedent. *This is the gap N Prime is designed to fill.*

## Part 8. Machine learning, AI and formal proof

**Machine learning on primes.** Neural networks trained on digits of *n* learn residue classes mod small numbers and little else; claims of "learning primality" usually fail on held-out ranges. Kolpakov and Rocke give the theoretical argument [61]. *Status:* no credible result shows ML predicting primes beyond sieve-level information.

**Machine learning as a microscope.** He, Lee, Oliver and Pozdnyakov (2022) used simple classifiers on elliptic-curve data and found "murmurations", oscillations in average Frobenius traces; Zubrilina (2023) and others then proved murmuration theorems for modular forms [65]. *Lesson:* ML is most useful for finding structure in big tables, which humans then prove.

**AI for search.** FunSearch (DeepMind 2023) found new cap-set constructions with LLM-guided program search; AlphaEvolve (2025) extended this to many combinatorial and analytic bounds [66]. These are the closest analogue to N Prime's phase 5 (evolutionary search for new formulas).

**Formalisation.** Mathlib formalised Dirichlet's theorem and much of analytic number theory. Kontorovich and Tao launched the strong-PNT formalisation in January 2024; it was completed in 2025 by a team led by Jared Duker Lichtman with an AI agent called Gauss [67].

## Part 9. November 2026: the Riemann hypothesis claim

On **20 November 2026**, Levent Alpöge, a mathematician at Anthropic, released a Lean library proving the Riemann hypothesis and the generalised Riemann hypothesis for Dirichlet *L*-functions, developed with Claude over about six weeks [68]. On 21 November the Lean FRO and the Mathlib Initiative stated that the theorem is exactly Mathlib's `RiemannHypothesis`, that the library compiles, and that its exported proof passed Lean's kernel and several independent checkers; the library is about 17 million lines [69]. On 25 November Luke Sernau and colleagues released a much shorter Lean proof of the same theorems, and Michael Rubinstein (Waterloo) reports that his checks of both found them to depend only on Lean's three standard axioms [70].

**What is still in progress.** Human-readable accounts are drafts: a 45-page outline of the shortened proof, and a 265-page guide for ζ that reduces the key inequality to thirteen hypotheses not proved in the text. Both rest on the Lean development for the central bound [70]. Science News (23 November) reported support from the Lean community and dissent from the Association for Human Mathematics, which argues no person can yet certify the proof [68]. N Prime has not checked the Lean code itself.

**N Prime's position.** We label RH and Dirichlet GRH *Claimed (2026): machine-verified, human exposition in progress*, and we keep the conditional label on results that depend on them, so readers can see what changes if the status changes.

**What it changes for primes, if it stands.**
- π(*x*) = li(*x*) + O(√*x* ln *x*) becomes unconditional, with Schoenfeld's explicit constant [12]. Every staircase-error plot in N Prime gets a proved envelope.
- Miller's primality test becomes unconditionally deterministic with bases up to 2(ln *n*)² [48].
- Primes in arithmetic progressions get square-root error terms; the least prime in a progression gets GRH-quality bounds.
- Primes in every interval [*x*, *x* + *c*√*x* ln *x*] for large *x* (Cramér 1920, under RH).

**What it does not change.** Twin primes, binary Goldbach, Legendre's conjecture, *n*² + 1, Cramér's gap conjecture, the GUE law for zeros, and Artin's conjecture in full (which needs GRH for Dedekind zeta functions, beyond the Dirichlet case) all stay open. The 2026 claim makes the *error term* of the prime count precise; it says almost nothing about *local* patterns, which are exactly what N Prime's visuals show.

## Open problems relevant to N Prime

| Problem | Status Dec 2026 | Best known | What N Prime can do |
|---|---|---|---|
| Riemann hypothesis | Claimed proved (Lean), exposition ongoing | Lean proofs [69, 70] | Visualise the explicit formula; show the proved envelope |
| Twin primes | Open | Gaps ≤ 246 infinitely often [33] | Measure Hardy–Littlewood fit; map twins in 2D/3D layouts |
| Binary Goldbach | Open | Verified to 4·10<sup>18</sup> [26]; Chen [25] | Visual "Goldbach comet" with predicted envelope |
| Legendre's conjecture | Open, even under RH | Exponent 0.525 [17] | Track worst-case squares-interval counts |
| *n*² + 1 primes | Open | Iwaniec: infinitely many with ≤ 2 prime factors | H2 diagonal tests |
| Cramér's gap conjecture | Open | Record maximal gap 1,854 [22] | Gap statistics and merit plots |
| GUE law for zeros | Conjecture, strong evidence | Montgomery, Odlyzko [39, 40] | H5 on 10<sup>5</sup> zeros |
| Prime *k*-tuples | Open | Maynard: bounded intervals with *m* primes [32] | Pattern-density maps vs Hardy–Littlewood |
| Last-digit bias law | Conjectural formula | Lemke Oliver–Soundararajan [19] | H4 at 10<sup>10</sup> |

## Part 10. N Prime re-check on all primes below 10<sup>9</sup>

To confirm that our pipeline reproduces the literature before we build on it, all 50,847,534 primes below 10<sup>9</sup> were generated with an odd-only sieve (NumPy, 32 s on 4 cores in the cloud) and these quantities computed. Every value matches the published one where a published one exists. These checks complement the [phase 1 results](/n-prime/results/), where the `nprime` tool verified π(10<sup>k</sup>) up to 10<sup>12</sup> and ran the first tests of H1 to H6.

| Quantity | N Prime value | Published value |
|---|---|---|
| π(10<sup>9</sup>) | 50,847,534 | 50,847,534 [52] |
| li(10<sup>9</sup>) − π(10<sup>9</sup>) | +1,701 | +1,701 |
| 10<sup>9</sup>/ln 10<sup>9</sup> − π(10<sup>9</sup>) | −2,592,592 | |
| Twin-prime pairs below 10<sup>9</sup> | 3,424,506 | 3,424,506 (OEIS A007508) |
| Hardy–Littlewood prediction 2*C*<sub>2</sub>∫ d*t*/ln²*t* | 3,425,973 (error 0.04%) | |
| Largest gap below 10<sup>9</sup> | 282, after 436,273,009 | Same [22] |
| Number of maximal gaps below 10<sup>9</sup> | 30 | |
| Same last digit for consecutive primes | 17.9% (random: 25%) | Bias reported in [19] |
| Primes 3 mod 4 ahead of 1 mod 4 (sampled at each prime) | 99.98% of the time | First reversal at 26,861 (Leech 1957) |
| Goldbach for every even number ≤ 10<sup>8</sup> | Holds; worst case needs *p* = 1,093 at 60,119,912 | Consistent with [26] |
| Normalised gaps *g*/ln *p* for *p* in [10<sup>8</sup>, 10<sup>9</sup>] | mean 1.000, variance 0.750 | Exponential model predicts variance 1 |

The last row is an *exploratory* observation, not a test: the gap variance sits well below the Cramér/exponential value at this height, consistent with Hardy–Littlewood corrections and slow convergence. It is exactly the kind of deviation H4 will test at 10<sup>10</sup> with confidence intervals.

## References

1. Euclid, *Elements*, Book IX, Prop. 20. P. Ribenboim, *The New Book of Prime Number Records*, Springer, 1996. F. Saidak, "A new proof of Euclid's theorem", *Amer. Math. Monthly* 113 (2006).
2. R. Crandall and C. Pomerance, *Prime Numbers: A Computational Perspective*, 2nd ed., Springer, 2005.
3. L. Euler, "Observationes de theoremate quodam Fermatiano", 1732 (E26).
4. L. Euler, "Variae observationes circa series infinitas", 1737 (E72).
5. G. Rabinowitsch, *J. reine angew. Math.* 142 (1913). Ribenboim [1], ch. 3.
6. C. F. Gauss, letter to Encke, 24 Dec 1849. A.-M. Legendre, *Essai sur la théorie des nombres*, 1798, 2nd ed. 1808.
7. P. G. L. Dirichlet, "Beweis des Satzes, dass jede unbegrenzte arithmetische Progression…", 1837.
8. P. L. Chebyshev, "Mémoire sur les nombres premiers", *J. Math. Pures Appl.* 17 (1852).
9. B. Riemann, "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse", *Monatsber. Berlin. Akad.*, 1859.
10. J. Hadamard, *Bull. SMF* 24 (1896); C.-J. de la Vallée Poussin, *Ann. Soc. Sci. Bruxelles* 20 (1896).
11. I. M. Vinogradov (1958); N. M. Korobov (1958). See A. Ivić, *The Riemann Zeta-Function*, 1985.
12. H. von Koch, *Acta Math.* 24 (1901). L. Schoenfeld, "Sharper bounds for the Chebyshev functions θ(x) and ψ(x) II", *Math. Comp.* 30 (1976).
13. J. E. Littlewood, *C. R. Acad. Sci.* 158 (1914). S. Skewes, *J. London Math. Soc.* 8 (1933). C. Bays and R. H. Hudson, *Math. Comp.* 69 (2000).
14. G. H. Hardy (1914); A. Selberg (1942); N. Levinson, *Adv. Math.* 13 (1974); J. B. Conrey, *J. reine angew. Math.* 399 (1989).
15. A. Selberg, *Ann. of Math.* 50 (1949); P. Erdős, *PNAS* 35 (1949).
16. L. Guth and J. Maynard, "New large value estimates for Dirichlet polynomials", [arXiv:2405.20552](https://arxiv.org/abs/2405.20552); [*Annals of Mathematics*](https://annals.math.princeton.edu/articles/22049).
17. R. C. Baker, G. Harman and J. Pintz, "The difference between consecutive primes II", *Proc. LMS* 83 (2001).
18. M. Rubinstein and P. Sarnak, "Chebyshev's bias", *Experiment. Math.* 3 (1994).
19. R. J. Lemke Oliver and K. Soundararajan, "Unexpected biases in the distribution of consecutive primes", *PNAS* 113 (2016).
20. H. Cramér, *Acta Arith.* 2 (1936). H. Maier, *Michigan Math. J.* 32 (1985). A. Granville, "Harald Cramér and the distribution of prime numbers", *Scand. Actuarial J.* (1995).
21. K. Ford, B. Green, S. Konyagin, J. Maynard and T. Tao, "Long gaps between primes", *J. Amer. Math. Soc.* 31 (2018).
22. [Prime gap](https://en.wikipedia.org/wiki/Prime_gap), Wikipedia (records section, as retrieved 30 Nov 2026), citing T. Nicely and the Prime Gap List project.
23. G. H. Hardy and J. E. Littlewood, "Some problems of 'Partitio numerorum' III", *Acta Math.* 44 (1923).
24. I. M. Vinogradov (1937). H. A. Helfgott, "The ternary Goldbach problem", [arXiv:1501.05438](https://arxiv.org/abs/1501.05438).
25. J. R. Chen, *Sci. Sinica* 16 (1973).
26. T. Oliveira e Silva, S. Herzog and S. Pardi, "Empirical verification of the even Goldbach conjecture…", *Math. Comp.* 83 (2014).
27. V. Brun, *Bull. Sci. Math.* 43 (1919).
28. E. Bombieri, *Mathematika* 12 (1965); A. I. Vinogradov (1965). P. D. T. A. Elliott and H. Halberstam (1968).
29. J. Friedlander and H. Iwaniec, *Opera de Cribro*, AMS, 2010.
30. D. Goldston, J. Pintz and C. Yıldırım, "Primes in tuples I", *Ann. of Math.* 170 (2009).
31. Y. Zhang, "Bounded gaps between primes", *Ann. of Math.* 179 (2014).
32. J. Maynard, "Small gaps between primes", *Ann. of Math.* 181 (2015).
33. D. H. J. Polymath, "Variants of the Selberg sieve, and bounded intervals containing many primes", *Res. Math. Sci.* 1 (2014).
34. B. Green and T. Tao, "The primes contain arbitrarily long arithmetic progressions", *Ann. of Math.* 167 (2008).
35. [Primes in arithmetic progression records](https://en.wikipedia.org/wiki/Primes_in_arithmetic_progression), PrimeGrid AP27 (2019).
36. J. Friedlander and H. Iwaniec, *Ann. of Math.* 148 (1998); D. R. Heath-Brown, *Acta Math.* 186 (2001); J. Maynard, "Primes with restricted digits", *Invent. Math.* 217 (2019).
37. B. Green and M. Sawhney, "Primes of the form p² + nq²", [arXiv:2410.04189](https://arxiv.org/abs/2410.04189); [Quanta, 11 Dec 2024](https://www.quantamagazine.org/mathematicians-uncover-a-new-way-to-count-prime-numbers-20241211/).
38. E. Landau, address to the ICM, Cambridge, 1912.
39. H. L. Montgomery, "The pair correlation of zeros of the zeta function", *Proc. Symp. Pure Math.* 24 (1973).
40. A. M. Odlyzko, "On the distribution of spacings between zeros of the zeta function", *Math. Comp.* 48 (1987).
41. N. Katz and P. Sarnak, *Bull. AMS* 36 (1999). J. P. Keating and N. C. Snaith, *Comm. Math. Phys.* 214 (2000).
42. M. V. Berry and J. P. Keating, *SIAM Review* 41 (1999). A. Connes, *Selecta Math.* 5 (1999). C. M. Bender, D. C. Brody and M. P. Müller, *Phys. Rev. Lett.* 118 (2017).
43. B. Julia, in *Number Theory and Physics*, Springer (1990). J.-B. Bost and A. Connes, *Selecta Math.* 1 (1995).
44. S. Torquato, G. Zhang and M. de Courcy-Ireland, "Uncovering multiscale order in the prime numbers via scattering", *J. Stat. Mech.* (2018) 093401, [arXiv:1804.06279](https://arxiv.org/abs/1804.06279).
45. B. Mazur and W. Stein, *Prime Numbers and the Riemann Hypothesis*, Cambridge, 2016.
46. A. O. L. Atkin and D. J. Bernstein, *Math. Comp.* 73 (2004). K. Walisch, [primesieve](https://github.com/kimwalisch/primesieve).
47. W. R. Alford, A. Granville and C. Pomerance, *Ann. of Math.* 139 (1994).
48. G. L. Miller, *J. Comput. System Sci.* 13 (1976). M. O. Rabin, *J. Number Theory* 12 (1980). E. Bach, *Math. Comp.* 55 (1990).
49. M. Agrawal, N. Kayal and N. Saxena, "PRIMES is in P", *Ann. of Math.* 160 (2004). A. O. L. Atkin and F. Morain, *Math. Comp.* 61 (1993).
50. [GIMPS press release, M136279841](https://mersenne.org/primes/press/M136279841.html), October 2024; [The Largest Known Primes](https://t5k.org/largest.html).
51. [The Largest Known Primes](https://t5k.org/largest.html), twin-prime table.
52. [Prime-counting function](https://en.wikipedia.org/wiki/Prime-counting_function), Wikipedia (table of π(10<sup>n</sup>)); K. Walisch, [primecount](https://github.com/kimwalisch/primecount). J. Büthe, J. Franke, A. Jost and T. Kleinjung (analytic computations).
53. D. Platt and T. Trudgian, "The Riemann hypothesis is true up to 3·10<sup>12</sup>", *Bull. LMS* 53 (2021), [arXiv:2004.09765](https://arxiv.org/abs/2004.09765).
54. R. Rivest, A. Shamir and L. Adleman, *Comm. ACM* 21 (1978). P. W. Shor, *FOCS* (1994).
55. W. H. Mills, *Bull. AMS* 53 (1947). E. M. Wright, *Amer. Math. Monthly* 58 (1951).
56. C. P. Willans, *Math. Gazette* 48 (1964).
57. Y. Matiyasevich (1970). J. P. Jones, D. Sato, H. Wada and D. Wiens, *Amer. Math. Monthly* 83 (1976).
58. E. S. Rowland, "A natural prime-generating recurrence", *J. Integer Seq.* 11 (2008).
59. D. Fridman, J. Garbulsky, B. Glecer, J. Grime and M. Tron Florentin, "A prime-representing constant", *Amer. Math. Monthly* 126 (2019).
60. W. Craig, J.-W. van Ittersum and K. Ono, "Integer partitions detect the primes", *PNAS* (2024), [arXiv:2405.06451](https://arxiv.org/abs/2405.06451).
61. A. Kolpakov and A. Rocke, "On the impossibility of discovering a formula for primes using AI", [arXiv:2308.10817](https://arxiv.org/abs/2308.10817).
62. M. L. Stein, S. M. Ulam and M. B. Wells, *Amer. Math. Monthly* 71 (1964). M. Gardner, *Scientific American*, March 1964.
63. P. T. Bateman and R. A. Horn, *Math. Comp.* 16 (1962).
64. G. Sanderson (3Blue1Brown), "Why do prime numbers make these spirals?", 2019.
65. Y.-H. He, K.-H. Lee, T. Oliver and A. Pozdnyakov, "Murmurations of elliptic curves", [arXiv:2204.10140](https://arxiv.org/abs/2204.10140); [Quanta, 5 Mar 2024](https://www.quantamagazine.org/elliptic-curve-murmurations-found-with-ai-take-flight-20240305/).
66. B. Romera-Paredes et al., "Mathematical discoveries from program search with large language models", *Nature* 625 (2024). A. Novikov et al., "AlphaEvolve", Google DeepMind (2025).
67. [Gauss: an agentic formalization of the Prime Number Theorem](https://gfs.fields.utoronto.ca/talks/Gauss-agentic-formalization-Prime-Number-Theorem), J. D. Lichtman, Fields Institute, 28 Oct 2025. [Formalizing zeta and L-functions in Lean](https://arxiv.org/abs/2503.00959).
68. ["Math's holy grail, the Riemann hypothesis, appears solved with AI's help"](https://www.sciencenews.org/article/riemann-hypothesis-solved-math-ai), *Science News*, 23 Nov 2026.
69. Lean FRO and Mathlib Initiative, ["Lean verification of the Riemann Hypothesis"](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/), 21 Nov 2026.
70. M. Rubinstein, ["Alpöge/Claude proof of the Generalized Riemann Hypothesis"](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/) (outline of the shortened proof; zeta-function guide; verification reports), University of Waterloo, Nov 2026.
