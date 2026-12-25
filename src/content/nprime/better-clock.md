---
title: "Can the time count design a better clock?"
summary: "A clock that pays entropy only at its tick and keeps the motion between ticks lossless holds 34.9 instants where the classical counting price allows 10.75 for the same entropy, twelve times the ceiling's share. The best spend is 8–11 nats per tick. Seven of eleven pre-registered predictions failed as written, mostly because the couplings chosen in advance make bad clocks. On real clock noise, steering quartz with GPS gains 1.75× instants; steering it with caesium gains nothing."
status: Live
order: 0.6065
theme: time
date: 2026-12-14T17:30:00-05:00
updated: 2026-12-14T17:38:00-05:00
links:
  - { label: "Paper draft v1.1 (PDF)", href: "/downloads/science/n-prime/Better-Clock-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Better-Clock-Paper-v1.1-source.tar.gz" }
  - { label: "Pre-registration and amendments (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BETTER_CLOCK_PREREG.md" }
  - { label: "Full results, faults and checks (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/BETTER_CLOCK.md" }
  - { label: "Code: nprime/better_clock.py (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/better_clock.py" }
  - { label: "Every number (JSON)", href: "/n-prime/better-clock/results.json" }
  - { label: "The theory ledger", href: "/n-prime/time-theory/" }
  - { label: "Thirteen tests of the theory", href: "/n-prime/time-tests/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
versions:
  - version: "1.1"
    time: 2026-12-14T17:38:00-05:00
    pdf: /downloads/science/n-prime/Better-Clock-Paper-v1.1.pdf
    changes:
      - "States that the sharp form of the counting ceiling is known to fail near equilibrium (study CP), and that the classical ring's share uses a different entropy convention from earlier searches."
      - "PDF SHA-256 d0993d217ec847afea047efefea3c5b7e9a917d61567e47599dd689949d260e8"
      - "Source bundle SHA-256 b10be18be643f5aab92eac7dcde3e3d7010e6fd9d085fa4a8d7adb2779ee7925"
  - version: "1.0"
    time: 2026-12-14T17:30:00-05:00
    pdf: /downloads/science/n-prime/Better-Clock-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman), 4 pages: eleven pre-registered predictions, exact computation and public clock noise."
      - "PDF SHA-256 fbeaba73922e2720064ce29b8ead6a7a2b9e81642e22d40846ac5b2892f72cd6"
      - "Source bundle SHA-256 12ec7b487add3ec2d7e28da62ac9f45e950cb27c155b6d3bc9534fe55dc0f4eb"
parts:
  - { name: "Eleven predictions registered before any computation (3:04 PM ET), two dated amendments", done: true }
  - { name: "Exact time counts: coherent ring clocks against classical rings (43 runs)", done: true }
  - { name: "Budget rule, dephasing and full-state reading", done: true }
  - { name: "Steering tests on caesium, GPS and quartz noise records", done: true }
  - { name: "Tuned couplings at 48 and 64 sites", done: false }
---
**Study BC1.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** The theory counts the time a clock holds as N_T, the number of instants its own state can tell apart, and gives a price for ordinary (classical, jumping) counters: about N_T ≤ 1.142 + √(Σ/4π), where Σ is the entropy the clock produces. The square-root part holds for classical counters; the exact constant fails by small amounts near equilibrium (see [the counting ceiling](/n-prime/counting-ceiling/)). Can the theory say how to build a clock that gets more instants out of each unit of entropy, and does that clock work? Eleven predictions were committed to GitHub before any computation.

**The short answer.**

1. **Yes, in exact computation.** The design rule is to pay entropy only at the tick (the escapement) and to keep the motion between ticks lossless. One excitation runs coherently around a ring of 16 quantum sites, and the only irreversible step is the tick that closes the ring. This clock tells apart **34.9 instants for 1,161 nats, where the ceiling allows 10.75**: 12.3 times the ceiling's share. A classical clock would need about 15,300 nats for the same count. The best classical ring of the same size uses 0.83 of it.
2. **Spend 8–11 nats per tick.** With a fixed budget, a classical clock wants its ticks as cheap as possible. The coherent clock does best at 8 nats per tick (8 and 16 sites) and 11 nats (32 sites). With 2,000 nats a 32-site ring holds about 80 instants against a ceiling of 13.8. Below about 3 nats per tick it is no better than a classical clock.
3. **Coherence is the resource.** A little dephasing (1 % of the hopping rate) cuts the advantage from 12.3 to 1.4, and 3 % puts the clock below the classical ceiling.
4. **The design rule is not enough by itself.** The two coupling patterns registered in advance make clocks with precision below one. Perfect-state-transfer couplings hide part of the excitation in states that barely touch the tick site, and uniform couplings bounce it back. Only couplings tuned numerically work: they rise slowly along the ring and sharply at the tick link, and their precision grows about as size^1.33.
5. **Real clocks.** Steering a quartz oscillator with GPS holds 1.75 times more instants over 40 minutes than either part alone. Steering it with a caesium record gave no gain, because that caesium record is limited by its measurement noise. Where phase noise dominates, real clocks follow the theory's linear record law.

**Credit.** Coherent ring clocks with a single dissipative link are the design of Meier, Minoguchi, Sundelin, Apollaro, Erker, Gasparinetti and Huber (*Nature Physics*, 2025), who showed that their precision beats the classical entropy bound. New here: scoring clocks by the time count, the classical ceiling they break, the rule for how much to spend per tick, and the registered failures.

![Count against ticks, and share of the ceiling, for the coherent and classical clocks](/n-prime/better-clock/bc1_ceiling.png)

## Start here: words used on this page

- **N_T, the time count:** how many separate moments a clock's state can tell apart over a run.
- **Counting price 1.142 + √(Σ/4π):** about the most instants an ordinary (classical) counter can hold for Σ nats of entropy; the √Σ growth is a law for such counters, the constant 1.142 is exceeded slightly near equilibrium. **Share** 4π(N_T − 1.142)²/Σ is the fraction of that ceiling a clock uses: above 1 means the clock beats it.
- **Escapement:** the part of a clock that releases one tick at a time. In a pendulum clock it is the only place energy is lost; the swing in between is nearly lossless.
- **Coherent:** moving as a quantum wave, without random jumps. **Dephasing** destroys that.
- **Precision R:** ticks before the clock's error reaches one tick.

## The design

1. **Pay only at the escapement.** Keep the motion between ticks lossless, so the noise per tick is not tied to the entropy per tick. Classical clocks cannot do this: their precision per tick is at most half the entropy per tick.
2. **Spend the right amount per tick.** For a fixed budget, the count is about √(nR/2π) with n ticks. Cheaper ticks give more ticks. But a coherent clock needs enough entropy per tick that backward ticks are rare.
3. **Read the whole state.** Where the excitation is inside the ring tells the time within a tick (a vernier).
4. **Combine parts.** Use one part that is good over short times and another good over long times.

## Results

| | Prediction | As registered | Tuned couplings (amendment, made before any count) |
|---|---|---|---|
| H1 | Coherent clock uses ≥ 2× the ceiling | failed (0.10) | **works**: 12.3; classical 0.83 |
| H2 | Precision grows with size | failed (falls with size) | grows as size^1.33 (descriptive) |
| H3 | Best entropy per tick in the middle of the range | failed | **works**: 8, 8, 11 nats |
| H4 | Dephasing removes the advantage | failed (dephasing *helps* the bad design) | **works** |
| H5 | Full-state reading ≥ 3× early | failed (1.57) | failed (1.96; late 1.05) |
| H6 | Linear count early, square-root late | failed | failed narrowly (0.79 against 0.8; late and law hold) |
| H7 | Uniform couplings worse than perfect-transfer | failed (uniform better) | — |
| D1 | Quartz steered by caesium beats both | failed (0.86×; forecast off by 41 %) | |
| D2 | Quartz steered by GPS beats both | **works** (1.75×) | |
| D3 | Real clocks follow the linear and square-root laws | partial (linear part only) | |
| D4 | Steering raises instants per nat over caesium | failed | |

![Left: count at a fixed budget against entropy per tick. Right: share of the ceiling against dephasing](/n-prime/better-clock/bc1_budget.png)

![Left: count of three real clocks against horizon. Right: steered clocks over 2,400 s](/n-prime/better-clock/bc1_data.png)

## What this changes in the theory

The square-root counting price holds for the classical ring (0.83 of it; its entropy is counted from a fresh start, so the share is not comparable with earlier searches). A coherent clock exceeds it by 24 instants, far beyond the small equilibrium failures of the sharp constant, as resonators do, and for the same reason: its dissipation is confined to the escapement. The theory tells you where to look and how much to spend per tick. It does not give you the couplings; those still have to be found numerically.

## Faults and limits

- The tuned couplings were added after the registered ones failed (amendment A1, before any time count). Their size scaling is descriptive, because precision was the optimisation target.
- Counts at a fixed budget come from the exact counter law, checked to 1 % against direct computation at 800 ticks.
- Dephasing is charged no entropy, which favours the quantum clock; charging it would only lower the dephased shares.
- The data tests use existing noise records with simulated steering. No hardware was built. An experiment needs a coherent ring with dephasing below about 1 % of its hopping rate.
- Tuned couplings for 48 and 64 sites were not finished.
