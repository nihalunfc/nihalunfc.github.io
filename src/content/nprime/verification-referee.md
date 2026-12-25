---
title: "Referee reports: the flagship and the DEAD model"
summary: "The flagship paper How much time is there? and the DEAD model paper were each sent through two hostile referee reports of the kind a leading statistical-mechanics or cosmology journal would write. Every point was answered. The flagship's every-length counting ceiling is withdrawn as refuted; a uniqueness theorem and an every-length event ceiling replace it. Both papers are revised: flagship v1.7, DEAD model v1.2."
status: Live
order: 1.635
theme: verification
date: 2026-12-14T16:10:00-05:00
updated: 2026-12-14T16:10:00-05:00
links:
  - { label: "Full reports and fix log (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-14-referee-flagship-dead.md" }
  - { label: "Independent check of the counterexample", href: "https://github.com/nihalunfc/nprime/tree/main/docs/reviews/referee-2026-12-14" }
  - { label: "Flagship paper v1.7 (PDF)", href: "/downloads/science/n-prime/Quantity-of-Time-Paper-v1.7.pdf" }
  - { label: "DEAD model paper v1.2 (PDF)", href: "/downloads/science/n-prime/DEAD-Model-Paper-v1.2.pdf" }
  - { label: "The flagship's page", href: "/n-prime/quantity-of-time/" }
  - { label: "The DEAD model's page", href: "/n-prime/dead-model/" }
  - { label: "Break-the-ceiling challenge", href: "/n-prime/ceiling-challenge/" }
  - { label: "Earlier verification of the flagship", href: "/n-prime/verification-flagship/" }
parts:
  - { name: "Two referee reports on the flagship (statistical mechanics; cosmology and foundations)", done: true }
  - { name: "Two referee reports on the DEAD model (complex systems; cosmology)", done: true }
  - { name: "Counterexample to the sharp ceiling recomputed with separate code", done: true }
  - { name: "Flagship v1.7 and letter v1.7", done: true }
  - { name: "DEAD model v1.2", done: true }
  - { name: "Same correction in the papers that repeat the ceiling (time currencies, time tests, physics laws, time review)", done: false, state: waiting, note: "Each paper carries it in its next version" }
  - { name: "Zenodo: new versions in the next batch", done: false, state: waiting }
---
**Referee pass, 14 December 2026.** Two papers were read as hostile referees would read them, two reports each, and every point was answered: fixed in the text, answered by a check, or kept as a stated limitation. The full reports and the point-by-point log are [on GitHub](https://github.com/nihalunfc/nprime/blob/main/docs/reviews/2026-12-14-referee-flagship-dead.md).

## How much time is there? (v1.6 → v1.7)

**The strongest objection was correct.** Earlier versions conjectured that a counting clock never holds more than `$F_0+\sqrt{\Sigma/4\pi}$` instants at any length, with `$F_0=1.14218$`, the value an unbiased counter tends to. A four-state network in detailed balance, with no entropy production at all (`$\Sigma=0$`) and rates from 0.0016 to 148, holds **1.1497** instants at T = 1 read with its state and current, and **1.1468** at T = 2 read from the current alone. Both are above `$F_0$`. The values were recomputed for this pass with separate code (dense matrix exponential of the joint generator, three time resolutions): 1.149681 and 1.146847, detailed balance to `$10^{-14}$`. The cause is intermittency at short times; a Gaussian counter with the same variance gives 1.1398. The conjecture is withdrawn.

**What holds instead.**
- *The square-root law* `$N_T\simeq\sqrt{J^2T/4\pi D}\le\sqrt{\Sigma/4\pi}$` as the history grows (unchanged, proven).
- *An event ceiling at every length* (new Theorem 5): `$N_T\le N_{\rm Poi}(\Gamma T)$`, the count of a Poisson counter at the clock's event rate, by data processing. It covers every Markov jump process. From it the accuracy–resolution trade-off of clocks, `$NR\le\Gamma$` (Meier, Schwarzhans, Erker and Huber, 2023), follows as a corollary.
- *Why `$\exp I$`* (new Proposition 1): five axioms for a count of instants (exact blocks, Faddeev grouping, multiplication for independent clocks, data processing, a stage rule) leave only `$N_T=e^{I(t;X_t)}$`. Without the stage rule a one-parameter family survives; the scaling laws do not depend on it, the constants do.
- *Open:* whether some larger constant `$F^*$` makes the every-length form true. With rates spread up to about 3,000 an equilibrium network reaches 1.1996 (state and current) and 1.1815 (current alone). The excess grows as the time scales spread, so whether any finite `$F^*$` exists is open.

| Referee point | Verdict | Change |
|---|---|---|
| Sharp counting ceiling is false | Fixed | Withdrawn; refutation, cause and what survives stated in Sec. 4, abstract and letter |
| Is there any bound at every length? | Fixed | Event ceiling theorem; Meier corollary |
| Why `$\exp I$` and not another measure? | Fixed | Uniqueness theorem with its axioms; classical characterisations cited |
| Prior work on the measure | Fixed | Monti–ten Wolde in the abstract; Sumaya-Martínez (2026) and Su et al. (2025) added |
| Caesium clock "above the ceiling" | Fixed | Wall power, and the relation does not cover coherent clocks |
| Why one nat? | Fixed | Any fixed threshold gives the same exponent; the value only sets the constant |
| Loschmidt's paradox "settled" | Fixed | "a reading of", given that records begin blank |
| Born rule "traced" | Fixed | Stated as an interpretation |
| P10 is an identity | Fixed | Relabelled; nine predictions remain |
| "Tested in five systems" | Fixed | "Consistent with"; three used the twin ratio |

## The DEAD model (v1.1 → v1.2)

| Referee point | Verdict | Change |
|---|---|---|
| "Same entropy budget" | Fixed | Same measurement information; communication is not charged |
| Hub loses by assumption | Fixed | One tree hop per world tick stated with the headline |
| Curie–Weiss is not decentralised | Fixed | Marked as an exactly solvable reference |
| Closure measured by linear R² | Fixed | Stated as a proxy; critical slowing down named as an alternative reading |
| Summary said "above the transition" | Fixed | Disordered side, near the transition; ordered side excluded |
| Rosas' Ψ | Fixed | Ψ > 0 is sufficient, not necessary; the miss agrees with its authors |
| Registered predictions miscounted | Fixed | Fifteen, not eight |
| Backreaction is disputed | Fixed | Green and Wald (2011) cited; claims limited to the ensembles run |
| Curvature data | Fixed | DESI DR2 cited for `$\Omega_k=0.0023\pm0.0011$` |
| Open boundary "at light speed, half a crossing time" | Fixed | Near chance within one crossing time; information moves to the bath |
| "Recurrence", "bounded by recurrence time" | Fixed | Partial recurrence; at most the number of states |

**What stands in the DEAD model.** Every measured number, the exact cellular-automaton results, the replicator and Price identities, and the scorecard of 7 passes in 15. The changes are to scope and wording.

## Elsewhere in the programme

The refuted ceiling also appears as a surviving conjecture in *Which entropy pays for time?*, *Thirteen pre-registered tests* (its registered grid result stands; the conjecture it tested does not), *Physics laws in time-count form* (the zeroth-law certificate) and the time-theme review. Each will carry the correction in its next version. The theory ledger and the axioms study are already corrected.
