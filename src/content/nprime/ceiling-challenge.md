---
title: "Challenge: the time-count ceiling"
summary: "An open challenge on how many moments a clock can tell apart for the entropy it produces. The sharp ceiling N_T ≤ 1.142 + √(Σ/4π) survived more than 300,000 exact cases and 200 adversarial searches, then fell on the day this challenge opened: equilibrium networks with very uneven rates beat it for both readouts, and the excess grows as the rates spread further. Open now: does any universal constant F* exist with N_T ≤ F* + √(Σ/4π)? Raise the record, find an unbounded family, or prove a bound. Check candidates in your browser or with a short open-source script, and submit through GitHub."
status: Live
order: 0.607
theme: time
date: 2026-12-14T15:18:00-05:00
updated: 2026-12-14T17:08:00-05:00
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
  - { name: "Sharp ceiling with F0 settled: false for both readouts (equilibrium counterexamples)", done: true }
  - { name: "Does any universal constant F* exist? A bound or an unbounded family", done: false, state: running, note: "Open. The excess grows with the spread of time scales (1.160 at rates up to 148, 1.200 at rates up to 2981)." }
---
<link rel="stylesheet" href="/n-prime/ceiling-challenge/ccx.css">

**The challenge.** A clock is anything whose state changes with time. Run it for a time *T*, pick a moment at random, and look only at what the clock itself holds at that moment. The **time count** *N*<sub>T</sub> is the number of moments that this reading can tell apart: *N*<sub>T</sub> = exp *I*(*t*; *X*<sub>t</sub>). A stopped clock holds 1 moment. Telling moments apart costs entropy: a clock that ticks forward has to dissipate. The question is how many moments a given amount of entropy production can buy. A sharp answer was conjectured, tested on more than 300,000 cases, and refuted on 14 December 2026. **Help find the right one.**

<div id="ccx">
<label>Start from<select id="ccx-example"></select></label>
<textarea id="ccx-json" spellcheck="false" aria-label="Submission JSON"></textarea>
<div class="ccx-btns"><button class="btn primary" id="ccx-run" type="button">Check it</button><button class="btn ghost" id="ccx-random" type="button">Random search (40 networks)</button><button class="btn ghost" id="ccx-download" type="button">Download JSON</button><button class="btn ghost" id="ccx-submit" type="button" hidden>Submit on GitHub</button></div>
<p class="ccx-status" id="ccx-status">Everything runs on your device. Edit the rates, the current, T or the readout, then press Check it.</p>
<div id="ccx-out"></div>
</div>

<script src="/n-prime/ceiling-challenge/core.js" defer></script>
<script src="/n-prime/ceiling-challenge/app.js" defer></script>

The browser checker handles up to 8 states and (largest exit rate × *T*) ≤ 800, at up to 400 time points, so the current records (rates up to 2981) need the Python checker; the box above offers the earlier records. The [Python checker](https://github.com/nihalunfc/nprime/blob/main/nprime/ceiling_check.py) handles up to 12 states and 8000, and it is the one used to confirm submissions. Both compute the same exact quantities and agree to six decimals at the same resolution. The count rises slightly with resolution, so records are quoted from the Python checker at 800 points.

## Challenge A (open): how many moments for no entropy?

**Setting.** A continuous-time Markov jump process on finitely many states, with rates *W*<sub>ij</sub> for the jump *i* → *j*.

- **Local detailed balance:** *W*<sub>ij</sub> > 0 exactly when *W*<sub>ji</sub> > 0.
- **Steady start:** the process starts in its stationary law π.
- **Counter:** an integer current *K*<sub>t</sub> starts at *K*<sub>0</sub> = 0 and adds *C*<sub>ij</sub> on every jump *i* → *j*, with *C*<sub>ji</sub> = −*C*<sub>ij</sub>.
- **Readout:** the counter *K*<sub>t</sub> alone (`"K"`), or the pair (state, *K*<sub>t</sub>) (`"xK"`).
- **Moments:** *t* is uniform on [0, *T*].
- **Σ** is the full-state (Schnakenberg) entropy production over [0, *T*], in nats: Σ = *T* · ½ Σ<sub>ij</sub> (π<sub>i</sub>*W*<sub>ij</sub> − π<sub>j</sub>*W*<sub>ji</sub>) ln(π<sub>i</sub>*W*<sub>ij</sub> / π<sub>j</sub>*W*<sub>ji</sub>).

**What was conjectured.** The sharp ceiling *N*<sub>T</sub> ≤ F0 + √(Σ/4π), with F0 = 1.14218 the time count of an unbiased counter as *T* → ∞ (conjecture C2′). It survived 304,964 exact ring cases, 200 adversarial searches and 400 non-steady starts.

**What is now known: it is false.** On 14 December 2026 the proof study found equilibrium counterexamples (Σ = 0) for both readouts. The network has 4 states, every pair connected, detailed balance, and rates between 0.0016 and 148. Read through (state, *K*) at *T* = 1, it holds *N*<sub>T</sub> = 1.14967 moments. Read through *K* alone at *T* = 2, it holds 1.14683. Both are above F0. Both checkers on this page confirm them by every exact route and resolution (pick them in the box above). The excess comes from rates on very different scales, which make the counter's spread grow unevenly in time. For long runs the leading term √(Σ/4π) still follows from the thermodynamic and kinetic uncertainty relations. What failed is the constant.

**The open question.** Does any universal constant F* exist such that **N<sub>T</sub> ≤ F* + √(Σ/4π)** for every such process and every length *T*? Equivalently: is the **excess** *E* = *N*<sub>T</sub> − √(Σ/4π) bounded?

**How to take part.**

- **Raise the record.** The checkers report *E* for every case. A submission that beats the record for its readout by more than 10<sup>−4</sup>, by every route and resolution, is a new record. Records: **1.18315** for the counter readout *K*, and **1.20000** for (state, *K*).
- **Settle it.** A family of processes whose excess grows without bound would show that no universal F* exists, and that the ceiling needs a term that depends on the network, such as its size or the spread of its rates. A proof of a bound *E* ≤ F* would settle it the other way.

### Hints

- The excess found so far needs rates on very different scales, a complete graph, and a short run (*T* of the order of the slowest relaxation). Rings with comparable rates stay below F0. The random search above samples such equilibrium networks.
- **The excess grows with the spread of time scales.** With rates capped at e<sup>5</sup> ≈ 148 the best counts were 1.147 for the counter and 1.160 with the state. With the cap raised to e<sup>8</sup> ≈ 2981 they are 1.183 and 1.200. Whether this keeps growing without bound is exactly the open question. A family whose excess grows like the logarithm of the rate spread would show that no universal F* exists.
- What is known to limit it: a counter whose speed is random but frozen provably never beats F0, and fast switching averages out to a Gaussian. So the excess needs switching on the scale of *T*, and because *t* is uniform on a linear scale, very different time scales dilute each other. The proof work is on [the counting ceiling page](/n-prime/counting-ceiling/).
- At a fixed rate cap the excess is rare. In fresh adversarial searches with rates up to 148, 5 of 24 beat F0 when the state is read too, and none of 24 did with the counter alone (best 1.1410).
- Smooth drift–diffusion stays far inside. At Péclet number 8 it gives *N*<sub>T</sub> = 1.42 against F0 + √(Pe/4π) = 1.94, and at large Péclet number *N*<sub>T</sub> − √(Pe/4π) tends to about 0.41.
- *N*<sub>T</sub> depends on the rates only through rate × *T*, so time can be rescaled freely.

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

| Record | Process | Readout | Σ (nats) | *N*<sub>T</sub> | Excess *E* |
|---|---|---|---|---|---|
| Largest excess | 4-state equilibrium network with rates from 0.05 to 2981, *T* = 1.3 | *K* | 0 | 1.18315 | 1.18315 |
| Largest excess | the same network, *T* = 1.1 | (state, *K*) | 0 | 1.20000 | 1.20000 |
| Earlier records, rates ≤ 148 | first network at *T* = 2.6; a second network at *T* = 1.5 | *K*; (state, *K*) | 0 | 1.14706; 1.15981 | the same |
| First counterexamples | first network (rates 0.0016–148), *T* = 2 and *T* = 1 | *K*; (state, *K*) | 0 | 1.14683; 1.14967 | the same |
| Reference | unbiased 4-state ring counter, all rates 10, *T* = 10 | *K* | 0 | 1.14159 | 1.14159 |
| Driven ring | 3-state ring, forward rates 10, backward 3, *T* = 10 | *K* | 84.28 | 2.8728 | 0.283 |
| Driven graph | 3-state graph from an adversarial search, *T* ≈ 32 | (state, *K*) | 491.3 | 5.9916 | −0.261 |

Before the counterexamples, the second record was the share of the old ceiling, 4π(*N*<sub>T</sub> − F0)²/Σ: 0.45 for *K* (the driven ring) and 0.60 for (state, *K*) (the driven graph).

**Searched before the counterexamples, with no case above F0:** the full registered grid of 304,964 ring cases (3 and 4 states, seven lengths, two readouts), 200 adversarial searches on random 3–5-state networks, 400 non-steady starts, and an earlier stress test of 24 rings, 160 random networks and 12 searches. None of them combined a complete graph, equilibrium, a short run and rates on very different scales.

**Submissions:** none yet (the challenge opened on 14 December 2026). Every valid submission will be listed here with credit, including near misses.

## How to take part

1. **Try it here** with the box at the top, or get the checker: copy [ceiling_check.py](https://github.com/nihalunfc/nprime/blob/main/nprime/ceiling_check.py). It is one file and needs only Python 3.10+, numpy and scipy.
2. **Start from a template:** `python ceiling_check.py --example counter > mine.json`
3. **Check it:** `python ceiling_check.py mine.json`. Use `--quick` while searching and the full run before submitting. Exit code 2 means a confirmed new record.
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

No simulation is involved. The joint law of (state, *K*<sub>t</sub>) is computed exactly by two independent routes: Fourier inversion of the tilted generator, and direct integration of the truncated (state, *K*) chain. The browser uses a third route, uniformisation. The random moment *t* is sampled at *M* midpoints, and every result is recomputed at 2*M* and 4*M* points and with a doubled *K* window. A new record is declared only when all runs agree.

## Credits and prior work

- The time count of a clock, the number of time points it can tell apart, is used for biochemical clocks by Monti and ten Wolde (Phys. Biol. 2016) and by Monti, Lubensky and ten Wolde (PRL 121, 078101, 2018).
- The asymptotic ceiling rests on the thermodynamic uncertainty relation (Barato and Seifert, PRL 114, 158101, 2015; Gingrich, Horowitz, Perunov and England, PRL 116, 120601, 2016) and the kinetic uncertainty relation (Di Terlizzi and Baiesi, J. Phys. A 52, 02LT03, 2019).
- The relaxation price uses the non-adiabatic entropy production of Esposito and Van den Broeck (PRL 104, 090601, 2010).
