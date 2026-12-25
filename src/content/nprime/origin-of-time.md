---
title: "Does motion make time, or does time make motion?"
summary: "A companion to the flagship paper. It splits time into the three things a clock gives (order, duration, direction) and tests which come from motion and which from entropy, with no background clock anywhere. Motion gives order and duration, entropy gives direction and the count of instants, and entropic time always has a finite past that starts at the entropy minimum. It also covers how local and global time fit together, in what sense entropy is relative, and what this means for the Big Bang: the direct form of 'entropy caused the Big Bang' only moves the beginning earlier, and a refined form, the Big Bang as the place where the arrow of time starts, is consistent with the data but untestable for now."
status: Live
order: 0.61
theme: time
date: 2026-12-08T00:25:00-05:00
updated: 2026-12-08T00:25:00-05:00
links:
  - { label: "Paper v2.1 (PDF, draft)", href: "/downloads/science/n-prime/Origin-of-Time-Paper-v2.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Origin-of-Time-Paper-v2.1-source.tar.gz" }
  - { label: "Code: nprime origin (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/origin.py" }
  - { label: "All numbers (JSON)", href: "/n-prime/origin-of-time/results.json" }
  - { label: "Flagship: how much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Emergence of entropy-based time", href: "/n-prime/entropic-time/" }
  - { label: "Cosmology study", href: "/n-prime/cosmology/" }
  - { label: "Follow-up: is there a relativity of entropy?", href: "/n-prime/relativity-of-entropy/" }
versions:
  - version: "1.0"
    time: 2026-12-08T00:25:00-05:00
    pdf: /downloads/science/n-prime/Origin-of-Time-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: Does motion make time, or does time make motion? Order, duration and direction without a clock, the relativity of entropy, and what the Big Bang leaves open (Nihal Vellaramkallingal Sulaiman), 11 pages."
      - "PDF SHA-256 330abb547fe04c08aabe4c4eab9d61082efddd9a6d7b1e0284facdeaeabda155"
      - "Source bundle SHA-256 1aacea2196f4254b5ea8e3c3c7695d00f70ce2fb145e1db9acb0bc4516244943"
parts:
  - { name: "Time split into order, duration and direction", done: true }
  - { name: "Motion gives order and duration (snapshots, Jacobi time)", done: true }
  - { name: "Entropy gives direction and the count of instants (records)", done: true }
  - { name: "Janus point: one minimum, two arrows", done: true }
  - { name: "Theorem: entropic time has a finite past", done: true }
  - { name: "Local vs global time; relativity of entropy", done: true }
  - { name: "Big Bang proposals compared with the hypothesis", done: true }
  - { name: "Lab test: global time with no local time (two photons)", done: false, state: limit, note: "Needs a quantum-optics lab with entangled photon pairs; the protocol and the expected counts are on the page" }
  - { name: "Lab test: entropy production rate vs height, like clocks", done: false, state: limit, note: "The predicted shift is 1.09×10⁻¹⁶ per metre. Atomic clocks resolve it in frequency, but entropy production can only be measured to about 10⁻³, so a direct test is about 13 orders of magnitude out of reach (worked out on the page)" }
---
**Companion to the [flagship paper](/n-prime/quantity-of-time/).** Nihal Vellaramkallingal Sulaiman, Principal Investigator. 8 December 2026, 12:25 AM ET. It builds on my 2021 model [Emergence of entropy-based time](/n-prime/entropic-time/) (`$S = k_B\, n \ln x$`) and on the count of distinguishable instants `$N_T = e^{I(t;X_t)}$` from the flagship paper.

**The question.** It is said that time began with the Big Bang. But for the Big Bang to happen, its conditions had to be met. Meeting a condition is a change, a change is a movement, and movement seems to need time. So did time exist before the Big Bang? Does motion make time, or does time make motion? And if entropy is what makes time, how do the entropies of separate places add up to one time, and is entropy relative the way time is?

**The answer in one line.** Motion gives time its order and its length; entropy gives it its direction and its count of distinguishable moments. Motion needs no prior time, so "something moved before the Big Bang" does not imply "time with a direction existed before it". In entropic time the past always begins at the lowest entropy, and the Big Bang is the lowest-entropy state we know.

## 1. What the Big Bang theory actually says

The singularity theorems of Penrose and Hawking, and the Borde–Guth–Vilenkin theorem (which also covers inflation), prove that in general relativity the proper time along worldlines cannot be extended back past a finite value. That is the precise meaning of "time began with the Big Bang". It is a statement that general relativity's clock stops working, not that nothing preceded it. The Big Bang is the *edge* of spacetime, not an event that happens inside time. The objection "conditions had to be met" therefore points at a real gap, the one that quantum gravity has not yet filled. **[Proven within general relativity; beyond it, no tested theory.]**

## 2. Three things a clock gives

A clock reading gives three things at once:

- **order**: which states lie between which (a line, or a loop if the motion repeats),
- **duration**: how long the stretch between two states is,
- **direction**: which end is the past.

So "does motion make time?" is three questions. I tested each with no clock: the system's states are given as an unordered pile, with no time stamps.

## 3. Motion gives order and duration, not direction

![Order without a clock](/n-prime/origin-of-time/o1_order.png)

**Order.** I shuffled 1,200 snapshots of 300 gas particles spreading from a corner, then re-ordered them by stepping to the most similar snapshot each time. The order comes back perfectly (Kendall `$|\tau| = 1.000$`). Ranking by entropy alone works only while the gas is still spreading, and once it reaches equilibrium entropy says nothing about order (`$\tau = -0.03$`). Twelve oscillators with whole-number frequencies come back as a closed **loop**: a periodic motion has a "between" but no "before". **[Model, numerical]**

**Duration.** In Newton's mechanics the time between two configurations can be calculated from the configurations alone (Jacobi's principle, used by astronomers as *ephemeris time*):

```math
dt = \sqrt{\frac{\sum_i m_i\, dq_i^2}{2\,(E - V)}}
```

For a gravitating 8-body system I threw the time stamps away and rebuilt the time from the changes. It matches the true time to `$3\times10^{-5}$`. Duration really is a measure of change, as Mach said. **[Proven; verified numerically]**

**Direction.** Newton's laws run equally well backwards. Motion gives a line with no arrow. **[Proven]**

## 4. Entropy gives direction and the count of moments

A **record** is a mark that, once made, stays. Records give an order that points one way (earlier states have fewer records), and that needs no clock. Keeping records costs entropy (Landauer: at least `$k_B T \ln 2$` per bit). Given a stretch of history that produced entropy `$\Sigma$`, the chance of mistaking its direction is `$1/(1+e^{\Sigma/k_B})$`. That is the precise sense in which **time is a consequence of entropy**: the *direction* of time, and the *number of moments that can be told apart*, both come from records, and records come from entropy. In my cavity model each change writes a new place, so `$N_T - 1 = S/k_B \ln x$` exactly. Duration does not come from entropy: a perfectly reversible motion has just as much duration. **[Proven; established physics]**

## 5. One point, two arrows: the Janus point

![Janus point](/n-prime/origin-of-time/o2_janus.png)

For any group of bodies under gravity with zero total energy, the size `$I = \sum m r^2$` obeys `$\ddot I = 4E - 2V > 0$` (Lagrange–Jacobi), so it has exactly **one minimum**. Barbour, Koslowski and Mercati named it the *Janus point*. Structure, measured as clustering and bound pairs, grows away from it **in both directions**. In 23 of 24 of my runs complexity grew on both sides, and the median number of bound pairs rose from 2 at the Janus point to 6 at the ends. An observer on either side sees an arrow pointing away from the Janus point and calls it their past. Nothing has to "happen" at the Janus point: the motion passes straight through, and the arrows begin there. **[Proven (one minimum); model, numerical (two arrows)]**

## 6. In entropic time, the past is finite

**Theorem.** If time is counted as entropy, `$\tau = (S - S_{\min})/k_B \ln x$`, and entropy never decreases and has a lowest value, then the amount of time before any moment is finite, even if the motion itself goes back for ever. Entropic time begins at the entropy minimum. **[Proven, given the definition]**

The universe today holds about `$3\times10^{104}\,k_B$` of entropy (Egan & Lineweaver 2010), out of a possible `$\sim 2.6\times10^{122}\,k_B$`. The Big Bang started with only about `$10^{88}$`–`$10^{90}\,k_B$`. It is the lowest-entropy state we have evidence of, and so the natural beginning of entropic time. Why it was so low is not explained by any established theory.

## 7. Local and global time

![Local and global time](/n-prime/origin-of-time/o3_local_global.png)

- **Entropy adds; time agrees.** For parts that are independent given the time, the count of moments is *submultiplicative*: `$N_T^{AB} \le N_T^A N_T^B$`. One record clock over 1,000 ticks tells 19.5 moments apart. 64 such clocks together tell 848 apart, not `$3.7\times10^{82}$`, while their record entropy grows 64-fold. Local clocks agree because they are redundant records of the same instants. **[Proven; exact]**
- **A global time with no local time.** Two qubits in the state `$(|00\rangle + e^{i\phi t}|11\rangle)/\sqrt2$`: each qubit on its own never changes at all, while the pair tells exactly 2 moments apart. Time can live entirely in the correlations. This is the Page–Wootters picture, demonstrated with photons by Moreva et al. (2014). **[Proven; computed]**
- **Local order, global cost.** A region can lower its own entropy (life, refrigerators), but each record it keeps is paid for out of one shared budget of low entropy that goes back to the Big Bang. **[Established; interpretation]**

## 8. Is entropy relative, like time?

Yes, in three precise ways:

1. **The amount is invariant; the rate is relative.** Entropy is a count of states, so every frame agrees on it (Planck 1908), and the count of moments `$N_T$` is the same. Entropy *produced per second of someone else's time* is relative in exactly the same way as clock ticks. Two twins with identical record clocks finish with record counts in the ratio of their ages, and in gravity every irreversible process at height `$h$` runs faster by `$gh/c^2 \approx 1.1\times10^{-16}$` per metre, as optical clocks show. How *temperature* transforms is still disputed. **[Established; temperature open]**
2. **Entropy depends on what the observer can tell apart.** One gas, seen at 4, 16 and 256 cells, has three different entropy increases (1.38, 2.75 and 4.45 nats), and all three observers agree on its direction. **[Established; numerical example]**
3. **At horizons, entropy depends on the observer's path.** An accelerating observer sees the empty vacuum as warm and assigns it entropy (Unruh). A free-falling observer assigns zero. Each de Sitter observer has their own horizon entropy. **[Established]**

## 9. Before the Big Bang: the hypothesis tested

![Three readings](/n-prime/origin-of-time/o4_readings.png)

- **H1: a one-way entropy increase ran *into* the Big Bang and produced it. Does not remove a beginning.** None of the three can be tested with current observations. H1 would make the state before the Big Bang even lower in entropy than the Big Bang, which is already the lowest-entropy state known. The beginning just moves earlier, and by the theorem the regress still ends at a finite beginning. It survives only if entropy can be *reset* between cycles, which is Penrose's conformal cyclic cosmology. Its predicted "Hawking points" in the microwave sky are claimed but not confirmed.
- **H2: the Big Bang is the entropy minimum, and motion may continue on the other side with its own arrow pointing away. Consistent with the data; an interpretation, not a result.** It matches the Janus-point and Carroll–Chen models. It is not testable at present.
- **H3: there is no fundamental time.** The universe's state is timeless (Wheeler–DeWitt), and time is a correlation between a clock and the rest (Page–Wootters, shown in the lab). This is compatible with H2.

| Proposal | What is "before" | Status |
|---|---|---|
| General relativity alone | Nothing: proper time ends (an edge, not an event) | Proven within GR |
| No-boundary (Hartle–Hawking) | No before, "like south of the South Pole" | Model, contested |
| Conformal cyclic (Penrose) | A previous aeon, entropy reset | Speculative; Hawking points disputed |
| Carroll–Chen; Janus point | The other branch, arrow pointing away | Model, no test yet |
| Bounces (loop quantum, ekpyrotic) | A contracting phase | Model; CMB tests |
| Wheeler–DeWitt / Page–Wootters | No time at all, only correlations | Lab illustration |

## 10. The answer

**Does motion cause time, or time motion?** Neither causes the other. **Motion comes first and gives time its order and its length.** **Entropy, through records, gives time its direction and its count of moments.** Time as we live it, ordered, measured and one-way, is motion that leaves records.

**And the Big Bang?** "Conditions had to be met, so something moved" is right. "So time already existed" is right only for *time without a direction*. Directed, countable time needs records, and it begins at the entropy minimum. If that minimum is the Big Bang, then entropic time began there, and whatever motion led into it would have its own arrow pointing away from it. My hypothesis holds in this refined form. Entropy did not push the universe into the Big Bang. The Big Bang is where entropy's one-way growth begins, and with it the physical time that followed.

**What can be tested.** (1) A clock's precision costs entropy, as measured by Pearson et al. (2021). (2) Global time without local time, with two entangled photons. (3) The chance of misreading the arrow, `$1/(1+e^{\Sigma/k_B})$`, with colloids. (4) Entropy production rates shifting with height exactly like clocks. (5) Hawking points in the microwave sky, for the cyclic alternative.

**What cannot be settled now.** Whether anything lies beyond the Big Bang; whether entropy is even defined for the whole universe including gravity; why the start had such low entropy.

## Proposed lab tests

**1. Global time with no local time (two photons).** Moreva and colleagues (2014) already showed the Page–Wootters effect with photon polarisations. The new measurement is the *count*. Prepare `$(|HH\rangle + e^{i\phi}|VV\rangle)/\sqrt2$` at `$\phi = 0$` and `$\pi$` (two "times"). Each photon on its own is in the same state at both times, so it tells 1 moment (0 nats); the pair tells exactly 2 (ln 2 = 0.693 nats), checked exactly in the code. Tomography of each photon and of the pair at both phases is all it takes. Adding a weak which-path record of strength ε at each tick turns this into prediction P1 of the [record-time study](/n-prime/record-time/), panel (b) below.

**2. Entropy production rate against height.** The prediction is that an irreversible process makes entropy per second of a far-away clock at a rate shifted by the gravitational redshift, `$\Delta\dot S/\dot S = g\,\Delta h/c^2$`. That is **1.09 × 10⁻¹⁶ per metre**. Optical atomic clocks resolve frequency shifts over 1 mm (Bothwell and colleagues, 2022), but they measure frequency, not entropy production, and the best calorimetric or counting measurements of entropy production reach about 10⁻³. A direct test is therefore about **13 orders of magnitude** beyond present methods. The honest statement is that the prediction follows from the redshift of every local rate, which atomic clocks have already confirmed; a separate entropy test is not possible now.

![Expected results of the proposed experiments](/n-prime/lab-protocols/lp_protocols.png)

Code: [nprime/lab_protocols.py](https://github.com/nihalunfc/nprime/blob/main/nprime/lab_protocols.py); numbers: [results.json](/n-prime/lab-protocols/results.json).

## 11. Paper

*Does motion make time, or does time make motion? Order, duration and direction without a clock, the relativity of entropy, and what the Big Bang leaves open*, Nihal Vellaramkallingal Sulaiman, draft v1.0, 11 pages. [PDF](/downloads/science/n-prime/Origin-of-Time-Paper-v1.0.pdf) · [LaTeX source](/downloads/science/n-prime/Origin-of-Time-Paper-v1.0-source.tar.gz). Every number is produced by `nprime origin` (about 20 seconds, no external data).
