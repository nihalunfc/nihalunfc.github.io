---
title: "Machine-checked proofs"
summary: "The proofs in the N Prime studies, checked by a computer proof assistant. 97 theorems from nine studies are written in Lean 4 and verified against Mathlib, with no unproved steps and only Lean's three standard axioms. One gap was found, in an earlier version of the chakravala paper. Results that cannot be checked yet are listed with the reason."
status: Live
order: 1.65
theme: verification
date: 2026-12-07T18:43:00-05:00
updated: 2026-12-10T06:02:00-05:00
links:
  - { label: "Lean source (GitHub)", href: "https://github.com/nihalunfc/nprime/tree/main/lean" }
  - { label: "What is and is not verified (PROOFS.md)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PROOFS.md" }
  - { label: "Continuous check (GitHub Actions)", href: "https://github.com/nihalunfc/nprime/actions/workflows/lean.yml" }
parts:
  - { name: "Lean 4 + Mathlib project with a CI check that forbids unproved steps and extra axioms", done: true }
  - { name: "Odd perfect numbers: parity lemma (full)", done: true }
  - { name: "Erdős #458: lcm reformulation and exponent budget, at least three prime powers per failing gap", done: true }
  - { name: "Collatz family: cycle bound and no cycles just above 2^(L/a) (full)", done: true }
  - { name: "Entropic time: W = x^n and S = k n ln x (full)", done: true }
  - { name: "Hodge H1: coset characters and the (p+1)!(m−p)/p count", done: true }
  - { name: "Kaprekar: two-digit step and the primitive-root criterion", done: true }
  - { name: "Chakravala: arithmetic of the v1.1 middle-stop proof", done: true }
  - { name: "Chakravala v1.3 palindrome proof (counting core)", done: true }
  - { name: "Kaprekar cycle length λ(p) for every state, prime B + 1", done: true }
  - { name: "Kaprekar orbit count φ(d)/(2λ(d)) for composite B + 1 (group count)", done: true }
  - { name: "Quantity of time: N_T definition, memory bound, cavity N_T − 1 = S/(k ln x), prime-clock identity", done: true }
  - { name: "Quantity of time: classical record law N_T/(N+1) → e^(−h(p)/p)", done: true }
  - { name: "Quantity of time: quantum record law 1 + Np and Holevo's bound", done: false, state: limit, note: "Mathlib has no quantum information theory yet (no density matrices with von Neumann entropy, no quantum channels), so Holevo's bound cannot be stated in it, and the 1 + Np law rests on a Szegő-type asymptotic that is also missing. Both stay as pen-and-paper proofs on the Quantity of Time page" }
---
**N Prime.** Nihal Vellaramkallingal Sulaiman, 7 December 2026.

**Why this page exists.** A proof written in a paper can hide a slip that a reader does not notice. A proof checked by a *proof assistant* cannot. Every step is reduced to a few logical rules and checked by a small, independent program, the kernel. We use [Lean 4](https://lean-lang.org) with [Mathlib](https://leanprover-community.github.io/mathlib4_docs/), the largest library of checked mathematics, which many mathematicians use for exactly this purpose.

**The rules we hold the code to.** The check runs on every change in GitHub Actions. It fails if any file has an unproved step (`sorry`), adds an axiom, or uses `native_decide`, which would trust compiled code instead of the kernel. It also prints the axioms behind each of the 97 headline theorems and fails if anything beyond Lean's standard three appears (`propext`, `Classical.choice`, `Quot.sound`). Anyone can rerun it with `lake build` in the [lean folder](https://github.com/nihalunfc/nprime/tree/main/lean).

## What is checked

| Study | What the computer checked | Status |
|---|---|---|
| [Odd perfect numbers](/n-prime/odd-perfect/) | An odd Descartes-type spoof (σ(m)(x+1) = 2mx) with odd x needs m to be a perfect square, with d(m) dividing m and x ≡ 1 (mod 4). If m is not a square, x is even. | Full statement |
| [Erdős problems](/n-prime/erdos/) | For #458: lcm(1..p'−1) = lcm(1..p) · J, so the problem at p is exactly J < p. A short prime gap holds at most one d-th power, the exponents in a gap are distinct and coprime, and a failure needs at least three prime powers in one gap | Reformulation lemma, and parts 1 and 3 of the exponent-budget lemma |
| [Collatz as an emergent system](/n-prime/collatz/) | A cycle with a odd and L even steps needs θ^a < 2^L, and its smallest odd member is below 1/(2^(L/a) − θ). So no cycle of that type exists for θ ≥ 2^(L/a). The 2-cycles are counted exactly. | Full statement |
| [Entropic time](/n-prime/entropic-time/) | There are exactly x^n jump histories, so S = k ln W = k n ln x (Boltzmann and Shannon forms) | Full statement |
| [Hodge conjecture study](/n-prime/hodge/) | The coset characters are non-zero, distinct and pair-free, and meet the Hodge condition for every unit. There are exactly (p+1)!(m−p)/p of them, which is 144(m − 5) for p = 5. | Character statement. The step to Hodge classes is Shioda's and Ran's cited theorems |
| [Kaprekar](/n-prime/kaprekar/) | The two-digit routine acts by j ↦ \|B+1−2j\| ≡ ±2j. When B + 1 = p is prime, every state has cycle length exactly λ(p), so there are (p−1)/(2λ(p)) cycles, and a single cycle exactly when 2 or −2 is a primitive root mod p. For every odd d > 2, prime or not: (ℤ/d)^×/{±1} has φ(d)/2 elements, the order of 2 there is λ(d) (the least k with 2^k ≡ ±1), every orbit of doubling has exactly λ(d) elements, so there are φ(d)/(2λ(d)) cycles. | Theorem for prime B + 1, and the criterion; for composite B + 1 the count on the quotient (the map from digit states to the quotient is checked numerically to base 10⁴) |
| [Quantity of time](/n-prime/quantity-of-time/) and [its predictions](/n-prime/time-predictions/) | A clock read through d possible values tells at most d instants apart; a clock that records every tick tells all n + 1 apart, so in the entropic-time cavity N_T − 1 = S/(k ln x); the uncertainty relation caps a counter at √(Σ/4πk); a resonator beats that cap by 2Q; the quantum record count is at least (N+1)p/(2−p); Planck times per Hubble time = √(S/π) | Finite statements (the asymptotic laws are not formalised) |
| [Chakravala](/n-prime/chakravala/) | Arithmetic of the first (v1.1) proof of the exact-middle stop: \|k\| = 1 or 2 at the middle, no ties for p ≡ 3 (mod 4), and an odd cycle only at p = 3 or 5. For the v1.3 proof: removals add up across any quotient other than 1, do not depend on reading direction, and for a palindrome with middle quotient ≠ 1 split exactly in half, so the chakravala length is even | Core of v1.1; counting core of v1.3 (the continued-fraction palindrome and the singularisation rule are cited) |
| [How much time is there?](/n-prime/quantity-of-time/), mutual-information form and limits | The quantity of time `N_T = e^{I(t;X_t)}` is defined from the Shannon mutual information. For a deterministic clock, ln N_T = ln M − (1/M) Σ g ln g over its cells, 1 ≤ N_T ≤ M, a readout with d values gives N_T ≤ d, and reading less never tells more instants apart. In the cavity, after n changes N_T = n + 1, so **N_T − 1 = S/(k ln x)**. A record clock with write probability p has **N_T/(N+1) → e^(−h(p)/p)**, proved as a limit. The prime clock identity ln N_T = ln(N−2) − (1/(N−2)) Σ g ln g holds exactly, and each cell is a prime gap. | Full statements for the entropic-time law, the classical record law and the exact prime identity |
| [Prime-gap entropy](/n-prime/gap-entropy/), rate of approach (v1.1) | The elementary steps of the rate theorem: under the geometric law the multiples of d carry mass (1−r)r^(d−1)/(1−r^d) ≤ 1/d; the local identities a_p(1 − 1/p) = 1, b_p(1 + 1/(p−2)) = a_p and a_p/p + (1 − 1/p)b_p = 1, which make the constant −ln 2 appear; every term of the constant R₁ is non-negative; and the second-order step from Z and Y to the deficit, with an explicit error. | Elementary steps (the contour integral is not formalised: Mathlib has no Mellin inversion with contour shifts yet) |

## What the check found

**One gap, already fixed.** The first version (v1.1) of the chakravala paper stated the exact-middle stop for *every* prime p ≡ 3 (mod 4). The Lean check shows that the argument works for all of them except p = 3. There the method stops at its very first step (2² − 3 = 1), so the cycle has one element and has no middle. The current paper (v1.3) states the law for p > 7 and proves it by a different route, so nothing in it changes. The check confirms that p = 3 was the only prime the old argument missed.

**Shorter or stronger than written.** The odd-perfect parity lemma needs neither |x| ≥ 2 nor m > 1, and it has a shorter proof that avoids the case split on powers of 2. The Erdős #458 conclusion needs only that the exponents are *distinct*, not that they are coprime. The Hodge bound uses only gcd(s, 2(p−1)(p+1)) = 1, which follows from the stated condition on prime factors.

## What is not checked, and why

- **Record time, e^E ≃ 1 + Np.** This is a limit law proved through Szegő's theorem on Toeplitz matrices, which is not yet in Mathlib.
- **Holevo's bound N_T ≤ e^E.** Mathlib has no density matrices or von Neumann entropy yet, so the quantum statement cannot be written down. Its classical, deterministic case (a coarser readout never tells more instants apart) is checked.
- **The prime-clock limit e^(γ−1) and the counter law L1.** The first rests on the Hardy–Littlewood conjectures, so it is conditional, not a theorem. The second is an asymptotic statistical result (Clarke–Barron) that Mathlib does not have.
- **Hodge classes themselves.** Hodge theory of complex varieties is not in Mathlib. The computer checks the characters, and the link to geometry rests on Shioda's and Ran's published theorems.
- **Kaprekar: the step from digit states to the quotient, and the 3A/2 density.** The count φ(d)/(2λ(d)) is checked on (ℤ/d)^×/{±1}; the bijection from two-digit states of a given gcd to that quotient is checked by computer for every base to 10⁴ but not yet written in Lean. The density depends on Hooley's theorem, which assumes the generalised Riemann hypothesis.
- **Chakravala v1.3: the two cited inputs.** The counting is checked. The palindrome of the continued fraction of √d (Lagrange, Legendre) and the rule that the chakravala removes, from each run of ones, a number of steps that depends only on the run's length, are cited; Mathlib does not yet have periodic continued fractions of square roots.
- **Computations.** Exhaustive searches (for example, odd squares up to 2.25 × 10^18) are checked by independent code and exact arithmetic, not by Lean.
