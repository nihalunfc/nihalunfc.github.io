---
title: "Challenge: beat the time-count ceiling"
summary: "An open challenge. Find a Markov process, a model clock, whose counter tells apart more moments than its entropy production allows: N_T > 1.142 + √(Σ/4π). The bound is a conjecture. It has survived more than 300,000 exact cases and 200 adversarial searches, but it has no proof, and a version that also reads the state was refuted on the day the challenge opened. Check a candidate in your browser or with a short open-source script, then submit it through GitHub. Near misses and record shares are listed too."
status: Live
order: 0.607
theme: time
date: 2026-12-14T15:18:00-05:00
updated: 2026-12-14T15:18:00-05:00
links:
  - { label: "Submit through GitHub (issue form)", href: "https://github.com/nihalunfc/nprime/issues/new?template=ceiling-challenge.yml" }
  - { label: "Checker script: ceiling_check.py (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/ceiling_check.py" }
  - { label: "Challenge rules and records (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/challenge/README.md" }
  - { label: "All submissions (GitHub issues)", href: "https://github.com/nihalunfc/nprime/issues?q=label%3Aceiling-challenge" }
  - { label: "The theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Thirteen tests of the theory", href: "/n-prime/time-tests/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
parts:
  - { name: "Statement, conditions and known exceptions", done: true }
  - { name: "Open-source checker with two exact routes", done: true }
  - { name: "Browser checker and random search", done: true }
  - { name: "Record cases and GitHub submission form", done: true }
  - { name: "(state, K) version settled: false (equilibrium counterexample)", done: true }
  - { name: "A proof or a counterexample", done: false, state: running, note: "Open. Proofs in limits and special classes are in progress." }
---
<link rel="stylesheet" href="/n-prime/ceiling-challenge/ccx.css">

**The challenge.** A clock is anything whose state changes with time. Run it for a time *T*, pick a moment at random, and look only at what the clock itself holds at that moment. The **time count** *N*<sub>T</sub> is the number of moments that this reading can tell apart: *N*<sub>T</sub> = exp *I*(*t*; *X*<sub>t</sub>). A stopped clock holds 1 moment. Telling moments apart costs entropy: a clock that ticks forward has to dissipate. The ceiling below says how many moments a given amount of entropy production can buy. **Find a process that holds more.**

<div id="ccx">
<label>Start from<select id="ccx-example"></select></label>
<textarea id="ccx-json" spellcheck="false" aria-label="Submission JSON"></textarea>
<div class="ccx-btns"><button class="btn primary" id="ccx-run" type="button">Check it</button><button class="btn ghost" id="ccx-random" type="button">Random search (40 networks)</button><button class="btn ghost" id="ccx-download" type="button">Download JSON</button><button class="btn ghost" id="ccx-submit" type="button" hidden>Submit on GitHub</button></div>
<p class="ccx-status" id="ccx-status">Everything runs on your device. Edit the rates, the current, T or the readout, then press Check it.</p>
<div id="ccx-out"></div>
</div>

<script src="/n-prime/ceiling-challenge/core.js" defer></script>
<script src="/n-prime/ceiling-challenge/app.js" defer></script>

The browser checker handles up to 8 states and (largest exit rate × *T*) ≤ 600. The [Python checker](https://github.com/nihalunfc/nprime/blob/main/nprime/ceiling_check.py) handles up to 12 states and 3000, and it is the one used to confirm submissions. Both compute the same exact quantities; on the record cases they agree to six decimals.

## Challenge A (open): the counting ceiling

**Setting.** A continuous-time Markov jump process on finitely many states, with rates *W*<sub>ij</sub> for the jump *i* → *j*.

- **Local detailed balance:** *W*<sub>ij</sub> > 0 exactly when *W*<sub>ji</sub> > 0.
- **Steady start:** the process starts in its stationary law π.
- **Counter:** an integer current *K*<sub>t</sub> starts at *K*<sub>0</sub> = 0 and adds *C*<sub>ij</sub> on every jump *i* → *j*, with *C*<sub>ji</sub> = −*C*<sub>ij</sub>.
- **Readout:** the counter *K*<sub>t</sub> alone (`"K"`).
- **Moments:** *t* is uniform on [0, *T*].
- **Σ** is the full-state (Schnakenberg) entropy production over [0, *T*], in nats: Σ = *T* · ½ Σ<sub>ij</sub> (π<sub>i</sub>*W*<sub>ij</sub> − π<sub>j</sub>*W*<sub>ji</sub>) ln(π<sub>i</sub>*W*<sub>ij</sub> / π<sub>j</sub>*W*<sub>ji</sub>).

**Conjecture C2′ (counter readout).** For every such process and every length *T*,

**N<sub>T</sub> ≤ F0 + √(Σ / 4π),  F0 = 1.14218,**

where F0 is the time count of an unbiased counter (a symmetric random walk) as *T* → ∞.

**Status: open for the counter readout.** Proofs in limits and special classes are in progress. For long runs, the leading term √(Σ/4π) follows from the thermodynamic and kinetic uncertainty relations. The sharp form, at every length *T*, is tested but not proven.

**The (state, *K*) version is false.** The conjecture was first stated for two readouts: the counter alone, and the pair (state, *K*<sub>t</sub>). On 14 December 2026 the proof study found an equilibrium counterexample for the pair: a 4-state network with every rate in detailed balance (Σ = 0), rates between 0.0016 and 148, a steady start and *T* = 1. It holds *N*<sub>T</sub> = 1.14968 moments against the ceiling F0 = 1.14218. Both checkers on this page confirm it by every exact route and resolution (choose it in the box above). Read through *K* alone, the same network gives 1.13968, below F0. The state carries information about time that the counter does not, even with no dissipation at all. The checkers still compute `"xK"` cases, but they no longer count for the challenge.

**What counts as a break.** A valid submission that the checker reports as a **violation**: every numerical route and every resolution must put *N*<sub>T</sub> above the ceiling by more than 10<sup>−4</sup>. A confirmed break would refute the conjecture. It would be recorded here, in the [theory ledger](/n-prime/time-theory/) and in every paper that uses the ceiling, with credit to the finder.

**The record share.** Without a break, the next best thing is the largest share of the ceiling, 4π(*N*<sub>T</sub> − F0)²/Σ. A share of 1 would touch the ceiling. The best found so far for the counter readout is **0.45**.

## Challenge B (proven): the relaxation price

**Setting.** A discrete-time Markov chain with transition matrix *P*, a stationary law π of full support, a start law *p*<sub>0</sub>, and the full state as the readout, read at steps *s*, …, *s* + *m* − 1.

**Theorem C1:** ln *N*<sub>T</sub> ≤ mean<sub>t</sub> *D*(*p*<sub>t</sub> ‖ π) ≤ *D*(*p*<sub>0</sub> ‖ π). A bounded system's moments are paid for in the entropy it still has to produce while it relaxes. This is checked by machine in Lean 4 ([EntropyTime.lean](https://github.com/nihalunfc/nprime/blob/main/lean/NPrimeProofs/EntropyTime.lean)). It is a short corollary of the H-theorem and the non-adiabatic entropy of Esposito and Van den Broeck (2010).

This bound cannot be beaten under its conditions, and a deterministic cycle meets it with equality. Submissions that seem to beat it are still welcome. The checker shows which condition failed: a readout that is not the full state, a process that is not Markov, or a wrong stationary law. That is how the exceptions below were found.

## Known exceptions (outside the conditions, not counterexamples)

| Case | What happens | Source |
|---|---|---|
| Entropy production seen in visible jumps only | A counter driven through hidden states breaks the ceiling with the visible estimate of Σ in 15 of 90 cases (share up to 2.6). With the true Σ it obeys the ceiling in 90 of 90. | [Study TT, test 3](/n-prime/time-tests/) |
| Underdamped motion (resonators) | A resonator with quality factor *Q* beats the overdamped ceiling by a factor 2*Q*. Caesium and GNSS clocks sit above it, as predicted. | [Physical clocks](/n-prime/physical-clocks/) |
| Quantum coherence | Coherent qubits and qutrits use 0.39–0.53 of the relaxation price in six of ten bins of excess entropy. Continuous-time classical chains of the same size use at most 0.08. No bound was broken in 1,108 open quantum systems, but the classical statement does not cover them, so quantum entries are listed separately. | [Study TT, test 2](/n-prime/time-tests/) |
| Non-steady starts | Tested on 400 random starts with the entropy counted in full: no violation. They are not part of the conjecture. | Study TT, test 1 |

## Current records

Numbers from the Python checker at its finest resolution (800 time points). Each case is a file in [docs/challenge/examples](https://github.com/nihalunfc/nprime/tree/main/docs/challenge/examples).

Counter readout *K* (the open challenge):

| Record | Process | Σ (nats) | *N*<sub>T</sub> | Ceiling | Margin | Share |
|---|---|---|---|---|---|---|
| Closest approach | Unbiased 4-state counter, all rates 10, *T* = 10 | 0 | 1.14159 | 1.14218 | 0.00059 | – |
| Largest share | 3-state ring, forward rates 10, backward 3, *T* = 10 | 84.28 | 2.8728 | 3.7319 | 0.859 | 0.45 |

Readout (state, *K*) (refuted):

| Case | Process | Σ (nats) | *N*<sub>T</sub> | Ceiling | Margin | Share |
|---|---|---|---|---|---|---|
| Counterexample, 14 Dec 2026 | 4-state complete graph at equilibrium, rates 0.0016–148, *T* = 1 | 0 | 1.14967 | 1.14218 | −0.0075 | – |
| Largest share before the refutation | 3-state driven network from an adversarial search, *T* ≈ 32 | 491.3 | 5.9916 | 7.3950 | 1.403 | 0.60 |

**Searched before the counterexample, with no violation for either readout:** the full registered grid of 304,964 ring cases (3 and 4 states, seven lengths, two readouts), 200 adversarial searches on random 3–5-state networks, 400 non-steady starts, and an earlier stress test of 24 rings, 160 random networks and 12 searches.

**Submissions:** none yet (the challenge opened on 14 December 2026). Every valid submission will be listed here with credit, including near misses.

## Hints

- For the counter, the ceiling is tight only as Σ → 0, where an unbiased counter approaches F0 from below. The (state, *K*) counterexample came from a region the registered search did not cover: a complete graph at equilibrium, short *T*, and rates spread over five orders of magnitude. Whether the counter alone can be pushed past F0 there is the open question. Away from equilibrium the margins grow: no case with Σ ≥ 1, 5 or 20 came closer than 0.29, 0.59 or 0.71.
- Smooth drift–diffusion stays far inside the ceiling. At Péclet number 8 it gives *N*<sub>T</sub> = 1.42 against a ceiling of 1.94, and at large Péclet number *N*<sub>T</sub> − √(Pe/4π) tends to about 0.41. A break, if one exists, is more likely to come from lattice or multi-state effects near equilibrium at intermediate *T*.
- *N*<sub>T</sub> depends on the rates only through rate × *T*, so time can be rescaled freely.

## How to take part

1. **Try it here** with the box at the top, or get the checker: copy [ceiling_check.py](https://github.com/nihalunfc/nprime/blob/main/nprime/ceiling_check.py). It is one file and needs only Python 3.10+, numpy and scipy.
2. **Start from a template:** `python ceiling_check.py --example counter > mine.json`
3. **Check it:** `python ceiling_check.py mine.json`. Use `--quick` while searching and the full run before submitting. Exit code 2 means a confirmed violation.
4. **Submit** with the [GitHub issue form](https://github.com/nihalunfc/nprime/issues/new?template=ceiling-challenge.yml), or press *Submit on GitHub* after a browser check (the form opens filled in). You can also open a pull request that adds your file to `docs/challenge/submissions/`, where a workflow checks every file.

A submission is a small JSON file:

```json
{
  "kind": "counter",
  "name": "short description",
  "author": "name to credit",
  "rates":    [[0, 10, 3], [3, 0, 10], [10, 3, 0]],
  "currents": [[0, 1, -1], [-1, 0, 1], [1, -1, 0]],
  "T": 10,
  "readout": "K"
}
```

For Challenge B use `"kind": "relaxation"` with `transition`, `p0`, `steps` and `start`.

## How the checker computes

No simulation is involved. The joint law of (state, *K*<sub>t</sub>) is computed exactly by two independent routes: Fourier inversion of the tilted generator, and direct integration of the truncated (state, *K*) chain. The browser uses a third route, uniformisation. The random moment *t* is sampled at *M* midpoints, and every result is recomputed at 2*M* and 4*M* points and with a doubled *K* window. A violation is declared only when all runs agree.

## Credits and prior work

- The time count of a clock, the number of time points it can tell apart, is used for biochemical clocks by Monti and ten Wolde (Phys. Biol. 2016) and by Monti, Lubensky and ten Wolde (PRL 121, 078101, 2018).
- The asymptotic ceiling rests on the thermodynamic uncertainty relation (Barato and Seifert, PRL 114, 158101, 2015; Gingrich, Horowitz, Perunov and England, PRL 116, 120601, 2016) and the kinetic uncertainty relation (Di Terlizzi and Baiesi, J. Phys. A 52, 02LT03, 2019).
- The relaxation price uses the non-adiabatic entropy production of Esposito and Van den Broeck (PRL 104, 090601, 2010).
