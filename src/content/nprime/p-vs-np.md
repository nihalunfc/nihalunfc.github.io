---
title: "P vs NP, seen through phase transitions"
summary: "Random puzzles flip from almost-always-solvable to almost-never at a razor-sharp clause density. This study watches that flip for four problem families, measures the shape of the solution space on both sides, and times how hard a real solver works near the edge. Two clean results: the 2-SAT window closes exactly as the proven N^(-1/3) law, and factoring written as a puzzle costs a solver the same square-root work as schoolbook trial division. A documented negative too: a problem that is genuinely easy can still defeat the obvious heuristic. Nothing here touches the real, worst-case P vs NP question, and the page says so throughout."
status: In progress
order: 6.76
theme: clay
date: 2026-12-07T17:15:00-05:00
updated: 2026-12-10T04:09:00-05:00
links:
  - { label: "Paper draft (PDF, v1.1)", href: "/downloads/science/n-prime/P-vs-NP-Phase-Transitions-Paper-v1.1.pdf" }
  - { label: "Code and technical write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/SATPHASE.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/p-vs-np/results.json" }
  - { label: "The Clay problems, with data (baseline)", href: "/n-prime/clay/" }
  - { label: "Why primes resist a formula", href: "/n-prime/resist/" }
  - { label: "Where emergence begins (onset scaling)", href: "/n-prime/emergence/" }
  - { label: "Publications", href: "/publications/" }
parts:
  - { name: "The transition: four families, one knob; sharpness is not set by complexity class", done: true }
  - { name: "Finite-size scaling: 2-SAT window closes as the proven N^(-1/3)", done: true }
  - { name: "Solution space freezes and shatters before the threshold (exact enumeration)", done: true }
  - { name: "Easy-hard-easy: solver cost peaks at the threshold, grows exponentially", done: true }
  - { name: "A problem in P where the natural heuristic still fails (3-XORSAT)", done: true }
  - { name: "Factoring as a puzzle: no shortcut past the square root", done: true }
  - { name: "A finite-size twin-onset test linking the SAT window to the emergence exponents", done: true, note: "Section 7: onset size N* grows as eps^-2.6 to eps^-2.9, approaching the predicted eps^-3 as eps shrinks." }
---
**Clay problem track of N Prime, study C1.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First version, 7 December 2026. This page goes deeper than the P-vs-NP section of the [Clay problems](/n-prime/clay/) page, which is its starting point.

**The question.** P vs NP asks whether every problem whose answer is quick to *check* is also quick to *solve*. It is one of the seven Clay Millennium problems, and nobody knows the answer. This page does **not** try to answer it — that is a question about the hardest possible case, and no amount of experiment can settle it (more on why at the end). What it does is take random versions of these problems, where a sharp "phase transition" appears, and measure that structure carefully. A failed search is still a study: some of what follows is a clean negative, recorded honestly.

## Start here: words used on this page

- **SAT:** a puzzle of on/off switches (variables) and rules (clauses). A **clause** is a rule like "switch 3 is on, OR switch 7 is off, OR switch 9 is on". A formula is satisfiable if some setting of the switches obeys every rule.
- **Clause density α:** rules divided by switches. The one knob we turn. Few rules are easy to satisfy; many rules contradict each other.
- **2-SAT / 3-SAT:** two or three switches per rule. 2-SAT is **easy** (solvable in time that grows gently). 3-SAT is **NP-complete** — the hardest kind of checkable problem.
- **3-XORSAT:** each rule is a parity ("an odd number of these three switches are on"). This is also **easy** — it is just solving linear equations.
- **Threshold:** the clause density where a formula flips from almost always solvable to almost never. Sharp, like water freezing.
- **Backbone:** the switches forced to the same value in *every* solution.
- **Proven / exact / empirical / open / conjecture:** a published theorem; computed here with no error; measured on a seeded sample; nobody knows; widely believed but unproven.

**The colour key.** Orange is 3-SAT (the hard, NP-complete family); blue is 2-SAT and green is 3-XORSAT (both easy, in P); grey or dashed lines are references and predictions the data is tested against.

## 1. The flip is razor-sharp — and being "hard" does not make it sharper

![Probability a puzzle is solvable against clause density, for 2-SAT, 3-SAT and 3-XORSAT. Each curve sits at 1, then falls steeply to 0 across a narrow band. Dotted vertical lines mark the known thresholds at density 1, 4.267 and 0.918.](/n-prime/p-vs-np/s01_transition.jpg)

Turn the knob and every family does the same thing: solvable, then a cliff, then unsolvable. The cliffs sit at the known thresholds — 2-SAT at density 1 (**proven**), 3-XORSAT at 0.918 (**proven**), 3-SAT near 4.267 (**conjecture**, proven for large clause sizes). At a fixed puzzle size the cliff looks just as sharp for the easy problems as for the hard one — but that is only what the eye sees. As the next section shows, the *rate* at which each cliff sharpens as the puzzle grows is governed by a different, class-dependent number. The sharp edge itself is a feature of random puzzles; the exponent that measures it is not.

## 2. Two textbook laws, one subtle trap (figure s02)

![Two panels. Left: 2-SAT solvability curves for sizes from 2,000 to 128,000 switches; the bigger the puzzle, the sharper the step at density 1. Right: the width of the step against size, on a log-log plot, with two straight lines — 2-SAT at slope -0.30 and 3-XORSAT at slope -0.61.](/n-prime/p-vs-np/s02_window.jpg)

A small puzzle flips gradually; a big one flips sharply. The width of the flip (the **scaling window**) shrinks as a power of the size. One trap decides whether you measure the right power: the density grid has to be *finer than the window itself*, or the measured width just sticks at the grid spacing and the answer is garbage. On a fine grid, both easy families give clean power laws — but **different** ones:

> **2-SAT: width ∝ (size)^(−0.30)** — the **proven** law (size)^(−1/3) of Bollobás and co-authors (2001).
> **3-XORSAT: width ∝ (size)^(−0.61)** — the **proven** (size)^(−1/2) law for parity puzzles.

Both are measurements from scratch landing on rigorously known exponents. The 1/3 of 2-SAT is shared with the sudden appearance of a giant cluster in a random network (2-SAT is a percolation transition in disguise); the 1/2 of 3-XORSAT is a different number for a different kind of transition. The lesson corrects an earlier version of this page, which reported "no power law" for 3-XORSAT — that was only the coarse-grid trap. And because the two exponents differ, the sharpening *does* depend on the kind of problem, even though the fixed-size curves in Section 1 looked alike.

## 3. The solutions freeze and shatter before the puzzle becomes impossible (figures s03, s04)

Because small puzzles can be solved by listing *every* answer, we can watch the set of solutions itself, not just whether it is empty.

![Two panels. Left: the backbone — the share of switches frozen to one value in all solutions — rising from near zero to near one as density grows, for both 3-SAT and 3-XORSAT. Right: the number of separate solution clusters, large at low density and collapsing to one near the threshold.](/n-prime/p-vs-np/s03_geometry.jpg)

![Solution count per switch falling from near its maximum toward zero as density rises to the threshold, for 3-SAT and 3-XORSAT, with dashed reference curves for the simple counting bounds.](/n-prime/p-vs-np/s04_entropy.jpg)

Three things happen together as the knob turns up (all **exact**, computed by full enumeration):

- **The backbone freezes.** For 3-SAT the frozen share of switches climbs from about 3% to over half well before the puzzle becomes unsolvable, and to about 89% by density 6.
- **The solutions shatter into clusters.** 3-XORSAT starts with dozens of separate clusters of solutions and collapses to one at the threshold; 3-SAT shatters more gently.
- **The solutions run out.** The number of answers per switch drains smoothly to zero at the threshold.

An instance is already **structurally hard** — few answers, frozen, scattered far apart — some way *below* the point where it tips into having no answer at all. That is where hardness lives, in the shape of the solution space.

## 4. Easy, hard, easy — and the cost at the edge grows exponentially (figures s05, s06)

![Median solver effort against clause density, for several puzzle sizes, each curve a single peak centred on density 4.267, on a logarithmic scale.](/n-prime/p-vs-np/s05_cost.jpg)

![The height of that hard peak against puzzle size, on a doubling scale, with the points lying on a straight line — meaning the cost doubles at a steady rate as the puzzle grows.](/n-prime/p-vs-np/s06_rate.jpg)

Letting a real, modern solver (MiniSat) loose across the density range gives the famous **easy–hard–easy** shape: cheap when there are few rules, cheap when there are so many that a contradiction turns up at once, and a sharp spike of effort right at the threshold. At that spike the cost grows **exponentially** with puzzle size — it doubles roughly every 18 switches (rate ≈ 0.055 per switch, fit quality r² = 0.998). The best general tool we have shows no hint of an easy law on the hardest random puzzles. But this is a statement about **one solver on random puzzles**, not a proof and not a statement about P vs NP.

## 5. A genuinely easy problem that still defeats the obvious method (figure s07)

![Two panels. Left: for 3-SAT, the effort of a simple "fix-a-broken-rule" search rising steeply as density approaches the threshold. Right: for 3-XORSAT, that same search solving everything below density 0.6 then failing completely above it, while the exact linear-algebra method (a flat green line) solves every case in milliseconds.](/n-prime/p-vs-np/s07_localsearch.jpg)

This is the sharpest lesson, and it warns against the easy misreading of the last section. 3-XORSAT is **easy** — the schoolbook method of solving linear equations cracks every instance in a few **milliseconds**, even at the threshold. But the *natural guess-and-fix heuristic* — repeatedly repair a broken rule — solves instances only up to about density 0.6, then **fails outright** above it (0 of 10 solved within a generous budget). The same instances the heuristic cannot touch, the exact method solves instantly. The stall sets in *below* the density (≈ 0.818) where the solutions split into far-apart clusters, so it is not that splitting that stops it — it is the simpler "whitening" transition where a guess-and-fix search loses its guide (Semerjian–Monasson 2003). (An earlier version blamed the clustering; corrected here.)

**"Hard for this method" and "hard in principle" are different things.** A problem that is genuinely easy can still stop the obvious algorithm cold. It is a standing caution for anyone who points at a stuck algorithm and declares a problem intractable.

## 6. Factoring as a puzzle: no shortcut past the square root (figure s08)

![Solver effort to factor a semiprime against its length in bits, on a doubling scale, lying on a line of slope 0.46 just below a dashed reference line of slope 0.5 for schoolbook trial division.](/n-prime/p-vs-np/s08_factoring.jpg)

Online security rests on the hardness of **factoring** a large number into its two prime pieces — not on primes lacking a formula (the point of the [resist](/n-prime/resist/) page). We wrote "N = P × Q" as a multiplication puzzle in switches and rules and asked the solver to find the factors. Its effort grows as

> **effort ∝ N^0.46** (fit quality r² = 0.99) — against schoolbook trial division's √N = N^0.5.

(Trial division tries the primes up to √N, about √N/ln√N of them, so its own effort grows a touch slower than exactly √N over this range — close to N^0.45.) The two are almost indistinguishable, not only in the exponent but in the raw count: at 40 bits the solver needed about 56,000 steps and trial division tries about 58,000 primes. A general-purpose solver on this encoding gets **no real speedup over the method a child could use** (**empirical**). That is exactly how a problem believed to sit *between* easy and hardest should behave: factoring's yes/no form is in both NP and co-NP (a factor proves "yes"; the full list of prime factors, each with a certificate that it is prime, proves "no"), so it is not expected to be NP-complete at all.

## 7. The same window, read as an onset

The [emergence study](/n-prime/emergence/) asks how many parts a system needs before a collective behaviour switches on. For a system at distance ε from its tipping point, the rule there is N\* ∝ ε^−(2β+γ). For the giant cluster of random graphs (mean-field percolation) the exponents give 2β + γ = 3. Random 2-SAT is built on the same random graph, and its window closes as N^(−1/3), which is the same statement read the other way: to see the switch at distance ε you need about ε^−3 variables.

We tested this directly. For each ε from 0.4 down to 0.1 we generated 2,000 random 2-SAT puzzles at density 1 + ε, at sizes from 25 to 51,200 variables, and read off N\*, the size at which half of them (or 80%) are impossible. Each puzzle was solved exactly through its implication graph.

| ε | N\* (50% impossible) | N\* (80% impossible) |
|---|---|---|
| 0.4 | 74 | 206 |
| 0.3 | 150 | 446 |
| 0.2 | 430 | 1,286 |
| 0.15 | 885 | 2,809 |
| 0.1 | 2,716 | 9,237 |

Fitted over the whole range, N\* grows as ε^−2.6 (50% level) and ε^−2.7 (80% level). Between the two smallest ε the exponent is 2.8 and 2.9. The exponent rises towards 3 as ε shrinks, which is what a law of the form ε^−3 with corrections at larger ε looks like. The SAT window and the emergence onset rule are the same law in this family (**empirical**, with the exponent 3 itself proven for 2-SAT by Bollobás, Borgs, Chayes, Kim and Wilson, 2001).

A first reading, the size where impossible puzzles above the threshold outnumber those below it by four to one, turned out to be useless: below the threshold almost no puzzle is impossible even at 25 variables, so that ratio passes four before the smallest size tested. The 50% and 80% readings above replace it. Data: `docs/results/PNP_twin_2sat.json`, code `nprime/sat_twin.py`.

## 8. What was learned, and the honest caveat

**Data-backed positives:** the 2-SAT window closes as the proven N^(−1/3) and the 3-XORSAT window as the proven N^(−1/2) (both on fine grids); solutions freeze, cluster and run out below the threshold (three agreeing measurements, exact at size 18 and read as trends); solver cost peaks at the threshold and grows exponentially; factoring-as-a-puzzle tracks trial division's √N count to within about 15% at 40 bits.

**Informative negatives:** the sharpening exponent *differs* by family (so the transition's sharpness is not the same across complexity classes, though the fixed-size curves look alike); and a problem in P (3-XORSAT) can completely defeat its natural heuristic, through the whitening transition, below the clustering density.

**The caveat, stated plainly.** Everything here is about *random* puzzles — the **average case**. P vs NP is about the **worst case**, and three deep results (relativization, natural proofs, algebrization) show that the usual tools cannot settle it even in principle. Measured hardness of random instances is **not** evidence that P ≠ NP. This page maps the terrain; it does not claim to have crossed it.

---

*Companion pages: [the Clay problems, with data](/n-prime/clay/) (baseline), [why primes resist a formula](/n-prime/resist/) (factoring hardness), [where emergence begins](/n-prime/emergence/) (onset scaling). Code is MIT; figures CC BY 4.0.*
