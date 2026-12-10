---
title: "The Hodge conjecture, computed"
summary: "Study H1 (Clay problem track): the Hodge conjecture is one of the seven Millennium Prize problems. It cannot be settled by computer, but on Fermat varieties, K3 surfaces and CM abelian varieties every Hodge class can be listed exactly. A validated census of billions of classes, where the simple constructions stop, an exact 'atom length' for each degree, the first exceptional classes on cyclotomic CM abelian varieties, and what did not work."
status: In progress
order: 6.7
theme: clay
date: 2026-12-07T16:15:00-05:00
updated: 2026-12-10T06:04:00-05:00
links:
  - { label: "Machine-checked proof (Lean 4)", href: "https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/Hodge.lean" }
  - { label: "Paper draft (PDF)", href: "/downloads/science/n-prime/Hodge-Census-Paper-v1.3.pdf" }
  - { label: "Code and technical write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/HODGE.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/hodge/results.json" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "Exact Hodge classes on Fermat varieties (surfaces to degree 400, fourfolds to 160, sixfolds to 84, eightfolds to 36)", done: true }
  - { name: "Checked against every published value we could find (11 of 11) and by two independent methods", done: true }
  - { name: "Atom length A(d): how far the inductive structure alone reduces the conjecture", done: true }
  - { name: "Primes: reduction mod p and Tate classes", done: true }
  - { name: "Diagonal (Gepner) K3 surfaces and cyclotomic CM abelian varieties", done: true }
  - { name: "Physics: Calabi–Yau Hodge numbers and G-flux on the Fermat sextic", done: true }
  - { name: "Proof of the lower bound in the 144(m − 5) law and its extension to every prime p ≥ 5", done: true }
  - { name: "CM fields with φ(m) = 18, 20", done: true }
  - { name: "Proof that the coset classes are all of them, for m a prime power", done: true }
  - { name: "The same for m with two or more prime factors", done: false, state: limit, note: "The prime-power proof shows any extra class must contain a full coset. With two prime factors the same support argument only bounds the class size by (p − 1)/r, short of the p + 1 it needs, and no other route was found. Equality holds in every case checked by computer, up to degree 295" }
  - { name: "A(d) for every degree to 100", done: false, state: limit, note: "Computed for every prime degree (A = 2) and 52 of the 74 composite degrees up to 100, the latest 58, 62, 69, 74, 82, 86, 87, 93, 94 and 95. The other 22 composite degrees (48, 50, 54, 56, 60, 63, 66, 68, 70, 72, 75, 76, 78, 80, 84, 88, 90, 92, 96, 98, 99, 100) have many small divisors and did not finish within 25 minutes each with our Hilbert-basis code; they need a dedicated solver such as Normaliz" }
---
**Study H1 of N Prime (Clay problem track).** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First version, 7 December 2026.

**✓ Machine-checked (Lean 4 + Mathlib).** As part of [machine-checked proofs](/n-prime/proofs/), the coset lower bound is checked as a statement about characters. Each coset character is non-zero, has distinct entries, sums to zero, meets the Hodge condition for every unit t and contains no pair. There are exactly (p+1)!(m−p)/p of them, which is 144(m − 5) for p = 5. The step from characters to Hodge classes uses Shioda's and Ran's theorems, which are cited and are not in Lean's library.

**Why this study.** The Hodge conjecture is one of the seven Clay Millennium Prize problems. Roughly: on a nice geometric shape defined by polynomial equations, some "holes" in the shape are measured by special classes called Hodge classes, and the conjecture says each of them is really made of smaller shapes cut out by equations (algebraic cycles). Nobody can test the conjecture on a general shape by computer. But for some very symmetric shapes, every Hodge class can be listed exactly by arithmetic modulo a number d. This study does that at large scale, checks every number against the literature, and asks where the easy constructions stop.

**This study does not prove or disprove the Hodge conjecture.** Every claim below carries a label.

**The short answer.**

1. **The census is right.** It reproduces all 11 published values we could check, including the famous split of the 1,751 Hodge classes on the Fermat sextic fourfold into 1,001 + 720 + 30. Two independent methods (direct enumeration and a Hilbert-basis computation) agree on all 175 counts compared.
2. **Prime degrees are the easy case** (Proven, reproduced). When the degree d is prime, every Hodge class comes from flat pieces (linear subspaces). In all computed cases this happens exactly when d is prime, d = 4, or d has no prime factor up to n+1 (Observation).
3. **The atom length A(d)** (Computed, new as far as we know). Every Hodge class of degree d, in every dimension, is built from "atoms" of length at most A(d), so the conjecture for degree d reduces to dimensions below A(d). A(d) = 2 for primes. For prime powers it follows a clean pattern, A(p^k) = p^(k−1) + 1 for odd p and 2^(k−1) + 2 for powers of 2 (Observation). The rule correctly predicted five values (64, 81, 121, 125, 169) before they were computed.
4. **Honest negative result.** Below degree 65 the conjecture is still open only for degrees 44, 51 and 52. A(d) does not single them out: A(44) = A(52) = 34, the same as for the settled degrees 40 and 64, and A(51) = 18, as for the settled degree 57. Counting alone does not see where the problem is hard; constructing cycles does.
5. **A counting law, explained and extended** (Proven lower bound; equality Observation). The baseline Clay study found that certain Fermat fourfolds have exactly 144(m − 5) Hodge classes not made of flat pieces. Here that number is explained: each such class is an explicit "coset" pattern {x, x + m/5, x + 2m/5, x + 3m/5, x + 4m/5, −5x}, and 144 = 6!/5. These patterns are Aoki's standard cycles (1987; identified as such by Jumagulov 2026), so the classes were already known to be algebraic: what is new here is the exact count and the completeness proof. The same construction works for every prime p ≥ 5, giving (p+1)!(m − p)/p classes, for example 5,760(m − 7) on sixfolds. It matches the computer count exactly in every case tested, up to degree 295. **Completeness is now proved when m is a power of a single prime** (so X_{5^k}^4 has exactly 144(5^k − 5) such classes): any other class would have to contain a full coset, and there is no room for one. For m with two or more prime factors (35, 55, 77, …) the proof does not go through, and equality rests on the computer check only.
6. **Unexpected: the first "exceptional" classes on cyclotomic CM abelian varieties are in dimension 6** (Computed; flagged). Among all 394 CM types computed (φ(m) ≤ 20), the simple abelian varieties with CM by Q(ζ₂₁), Q(ζ₂₈) and Q(ζ₃₆) carry Hodge classes that do not come from divisors, two-dimensional in each case. Six is exactly the first dimension where the Hodge conjecture for abelian varieties is open. We did not find a reference that settles these particular varieties.

## Start here: words used on this page

- **Fermat variety X_d^n:** the shape x₀^d + x₁^d + … + x_{n+1}^d = 0, of dimension n and degree d. n = 2 are surfaces, n = 4 fourfolds.
- **Hodge class:** a rational cohomology class of type (k,k). On a Fermat variety each one is labelled by a list of numbers a = (a₀, …, a_{n+1}) between 1 and d−1 that passes a test modulo d (Shioda's condition).
- **Algebraic cycle:** a smaller shape cut out by polynomial equations. The conjecture says Hodge classes are combinations of these.
- **Pair, atom, width:** a list splits into pairs if its numbers pair up as a + b = d; those classes come from linear subspaces. An atom is a Hodge list that cannot be split into smaller Hodge lists. The width is the size of the largest atom needed.
- **Picard number ρ:** on a surface, the number of independent Hodge classes. For a K3 surface it is between 1 and 20.
- **CM abelian variety:** a higher-dimensional torus with extra symmetry from roots of unity ζ_m. Exceptional classes are Hodge classes not made from divisors (the simplest cycles).
- **Tate class:** the analogue of a Hodge class after reducing the equations modulo a prime p.

## Results

**Which construction reaches each Hodge class.** Blue classes come from linear subspaces, green ones need surface pieces (always algebraic by a 1924 theorem of Lefschetz), orange and red need genuine fourfold or sixfold atoms. Prime degrees (p) are all blue.

![Share of Hodge classes by width for Fermat fourfolds and sixfolds](/n-prime/hodge/h02_width_shares.png)

**The atom map.** Largest atom needed for each degree and dimension. Primes (orange ticks) stay blue in every dimension.

![Width map](/n-prime/hodge/h03_width_map.png)

**The atom length A(d).** Exact Hilbert-basis computation. The red boxes are the degrees where the conjecture is still open; they look like their settled neighbours.

![Atom length A(d)](/n-prime/hodge/h06_atom_length.png)

<!-- atom-table -->
| d | A(d) | atoms | d | A(d) | atoms |
|---|---|---|---|---|---|
| 3 | 2 | 1 | 38 | 22 | 1351 |
| 4 | 2 | 2 | 39 | 10 | 175 |
| 5 | 2 | 2 | 40 | 34 | 24660 |
| 6 | 6 | 7 | 41 | 2 | 20 |
| 7 | 2 | 3 | 42 | 22 | 45655 |
| 8 | 6 | 8 | 43 | 2 | 21 |
| 9 | 4 | 6 | 44 | 34 | 20400 |
| 10 | 6 | 17 | 45 | 22 | 3598 |
| 11 | 2 | 5 | 46 | 22 | 2337 |
| 12 | 10 | 56 | 47 | 2 | 23 |
| 13 | 2 | 6 | 49 | 8 | 30 |
| 14 | 6 | 41 | 51 | 18 | 667 |
| 15 | 6 | 25 | 52 | 34 | 79748 |
| 16 | 10 | 40 | 53 | 2 | 26 |
| 17 | 2 | 8 | 55 | 26 | 1039 |
| 18 | 14 | 353 | 57 | 18 | 1198 |
| 19 | 2 | 9 | 58 | 30 | 5909 |
| 20 | 10 | 248 | 62 | 10 | 1945 |
| 21 | 6 | 40 | 64 | 34 | 19152 |
| 22 | 14 | 211 | 65 | 30 | 3840 |
| 23 | 2 | 11 | 69 | 22 | 4352 |
| 24 | 18 | 1328 | 74 | 38 | 15265 |
| 25 | 6 | 16 | 77 | 40 | 4128 |
| 26 | 14 | 301 | 81 | 28 | 1564 |
| 27 | 10 | 35 | 82 | 22 | 13441 |
| 28 | 14 | 684 | 85 | 46 | 26418 |
| 29 | 2 | 14 | 86 | 18 | 11173 |
| 30 | 18 | 8559 | 87 | 30 | 33205 |
| 31 | 2 | 15 | 91 | 50 | 13739 |
| 32 | 18 | 420 | 93 | 30 | 66004 |
| 33 | 10 | 122 | 94 | 46 | 38001 |
| 34 | 10 | 433 | 95 | 54 | 80973 |
| 35 | 16 | 147 | 121 | 12 | 70 |
| 36 | 26 | 27620 | 125 | 26 | 210 |
| 37 | 2 | 18 | 169 | 14 | 96 |
<!-- /atom-table -->

**How rare are Hodge classes?** The share of the middle (k,k) cohomology that is Hodge at the Fermat point. It is 100% only for d = 3, 4, 6, and prime degrees are lowest.

![Hodge density](/n-prime/hodge/h01_hodge_density.png)

**Primes in reduction.** Reducing modulo a prime p can only add classes (Tate classes). When p ≡ 1 (mod d) nothing is added; when some power of p is −1 (mod d) everything becomes algebraic (supersingular). For d = 7, primes p ≡ 2 or 4 add nothing on the surface but add classes on the fourfold.

![Tate classes against Hodge classes](/n-prime/hodge/h04_tate_vs_hodge.png)

**K3 surfaces of Gepner models.** The 14 diagonal K3 surfaces with Σ 1/aᵢ = 1. ρ = 22 − φ(lcm aᵢ). For surfaces the Hodge conjecture is a theorem (Lefschetz), so this is statistics only.

![Picard numbers of diagonal K3 surfaces](/n-prime/hodge/h05_k3_picard.png)

**Cyclotomic CM abelian varieties.** All 394 Galois classes of CM types of Q(ζ_m) with φ(m) ≤ 16, plus m = 19, 25, 27, 33, 44 (φ = 18, 20). Only the group of units mod m matters, so fields with the same group give the same answer:

| m | dimension g | simple types with exceptional classes | exceptional classes |
|---|---|---|---|
| none | ≤ 5 | none | none |
| 21, 28, 36 | 6 | 2 each | 2-dimensional, in H⁶ |
| 32 | 8 | 6 | 2 in H⁸ (four types); 4, 16, 28, 16, 4 in H⁴…H¹² (two types) |
| 40, 48, 60 | 8 | 4 each | 4, 16, 28, 16, 4 in H⁴…H¹² |
| 19 (a prime), 27 | 9 | 3 each | 6, 18, 18, 6 in H⁶…H¹² |
| 25 | 10 | none | none |
| 33, 44 | 10 | 22 each | 2-dimensional, in H¹⁰ |

## Physical meaning

- **String compactifications.** The Calabi–Yau Fermat shapes (d = n+2) are the classic examples: the quartic K3 (ρ = 20), the quintic threefold (h²¹ = 101), the sextic fourfold (h³¹ = 426, h²²_prim = 1,751), the septic fivefold and the octic sixfold. All Hodge numbers are reproduced by the census.
- **Flux vacua.** In M-theory and F-theory on a Calabi–Yau fourfold, the background flux G₄ must be a Hodge class of type (2,2). So Hodge classes are exactly the allowed flux directions. On the Fermat sextic all 1,751 primitive (2,2) directions are Hodge, built 1,001 / 720 / 30 ways. Braun, Fortin, Lopez Garcia and Villaflor Loyola (2024) give evidence that a flux fixing all 426 shape parameters always breaks the tadpole bound ∫G∧G ≤ 217.5.
- **Above dimension 4 the Fermat point is no longer special.** The share of middle classes that are Hodge at the Fermat Calabi–Yau point is 100% in dimensions 2 and 4, 55% in dimension 6 and 48% in dimension 8.
- **Mirror symmetry.** In the Greene–Plesser mirror, the untwisted sector is the diagonal lists (k, k, …, k), which the census lists directly.

## What did not work

1. **Atom length as a measure of difficulty.** The open degrees look ordinary.
2. **"Unusual-shaped" atoms as a sign of exceptional classes.** They already occur for d = 6, where every class is known to be algebraic.
3. **Primes as a shortcut.** Tate classes always include the Hodge classes, and the Tate conjecture for these shapes rests on the same arithmetic, so reduction mod p adds no independent evidence.
4. **K3 surfaces.** The conjecture is already a theorem for surfaces.

## Credits and prior work

Shioda (1979) gave the arithmetic test for Hodge classes on Fermat varieties and proved the conjecture for prime degree and degree ≤ 20; Ran (1980) and Aoki (1987) extended it; Miranda, Movasati, Rufino and Villaflor (2026) settled every degree below 65 except 44, 51, 52. For fourfolds, da Silva Jr. (2021) proved the case gcd(m, 6) = 1, m ≤ 100, and Jumagulov (2026) gives a computer-assisted proof for every odd degree up to 199. The coset classes are Aoki's standard cycles (Aoki 1987; Jumagulov 2026, Prop. 1.9). The sextic split is from Braun, Fortin, Lopez Garcia and Villaflor Loyola (2024). The Hodge conjecture for abelian varieties up to dimension 5 follows from Markman's work (2025; see also Floccari and Fu). Mostaed (2026) studies Weil classes on abelian sixfolds with CM by Q(ζ₄₂) = Q(ζ₂₁). Hilbert bases by Normaliz.
