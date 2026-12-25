---
title: "Is there a relativity of entropy?"
summary: "Time is relative. Is entropy? This study works out how entropy and the count of distinguishable instants transform between moving, accelerated and gravitating observers. Counts are invariant and rates are relative, as for time. In gravity, the entropy ledger runs on far-away (Killing) time. At horizons, entropy depends on what an observer can reach. One theorem ties it together: every instant has a free-energy price, so a system in equilibrium, even one full of entropy, has no time. Entropy does not make time; entropy being produced does."
status: Live
order: 0.615
theme: time
date: 2026-12-08T02:15:00-05:00
updated: 2026-12-08T02:15:00-05:00
links:
  - { label: "Paper v1.0 (PDF)", href: "/downloads/science/n-prime/Relativity-of-Entropy-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Relativity-of-Entropy-Paper-v1.0-source.tar.gz" }
  - { label: "Code: nprime relativity (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/relativity.py" }
  - { label: "All numbers (JSON)", href: "/n-prime/relativity-of-entropy/results.json" }
  - { label: "Does motion make time?", href: "/n-prime/origin-of-time/" }
  - { label: "Flagship: how much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Entropy below the uncertainty border", href: "/n-prime/quantum-uncertainty/" }
versions:
  - version: "1.0"
    time: 2026-12-08T02:15:00-05:00
    pdf: /downloads/science/n-prime/Relativity-of-Entropy-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: Is there a relativity of entropy? How the count of distinguishable instants transforms between moving, accelerated and gravitating observers (Nihal Vellaramkallingal Sulaiman), 9 pages."
      - "PDF SHA-256 23c75250393605ba1ae36ed3dc09b726941d410ce27c0b417037d4df5e467d02"
      - "Source bundle SHA-256 614482f444b5e8d31c1fce0e2b572e7b8af6a442a673e386048a6c90d13b9c20"
parts:
  - { name: "Moving observers: counts invariant, rates relative (sandwich theorem)", done: true }
  - { name: "Free-energy price of an instant (equilibrium has no time)", done: true }
  - { name: "Gravity: Tolman ledger, clocks down a well", done: true }
  - { name: "Acceleration: Unruh price and horizon area of an instant", done: true }
  - { name: "Horizon entropy on a lattice (Bisognano–Wichmann)", done: true }
  - { name: "Accelerated quantum memory loses instants", done: true }
  - { name: "Local entropy to a global arrow in every foliation", done: true }
  - { name: "Lab test of the free-energy price in a calibrated stochastic clock", done: false, state: limit, note: "Needs a colloid in an optical trap; the protocol, expected numbers and required run count are on the page" }
  - { name: "Analogue-Unruh test: a detector counts only while it relaxes", done: false, state: limit, note: "Needs an analogue-gravity bath (for example a probe atom in a condensate); the prediction and expected numbers are on the page" }
---
**Companion to [Does motion make time?](/n-prime/origin-of-time/) and the [flagship paper](/n-prime/quantity-of-time/).** Nihal Vellaramkallingal Sulaiman, Principal Investigator. 8 December 2026, 2:15 AM ET.

**The question.** Entropy is defined for each system, and the total entropy of the universe increases. How do these local and global changes come together in one time? Time is relative, with proper time depending on the path. Is entropy relative too?

**The answer in one line.** Entropy is relative in the same ways time is (rates, slices of "now", gravity) and in one more way (horizons: what an observer can reach). But entropy as an *amount* does not make time. Only entropy being *produced* does. A horizon full of entropy, or a gas in equilibrium, has no time at all.

The tool throughout is the time count from the flagship paper, the number of instants a system can tell apart:

```math
\ln N_T = I(t;X_t) = S(\bar\rho) - \langle S(\rho_t)\rangle_t ,
```

a difference of two entropies seen by one observer. Whatever is relative about entropy is therefore also relative about time. Every statement below carries a label: **Proven**, **Established** (accepted physics with experiments), **Model**, or **Speculative**.

![How the count transforms](/n-prime/relativity-of-entropy/r1_transform.png)

## 1. Moving observers: counts are invariant, rates are relative

If the instants are events, such as ticks or records being written, every observer who reads the same events gets the same count, whatever their speed. If a clock is read at a "random moment" of a continuous time, the count depends on whose time is used, but only within a sandwich set by the time-dilation ratio:

```math
\ln N_T^{(p)} \le \Big\|\tfrac{p}{q}\Big\|_\infty \ln N_T^{(q)} ,
```

and the best count any observer could get (the capacity) is the same for all. For a uniformly accelerated clock (panel a), reading at a random proper time gives 1.254 nats, reading at a random time of the inertial observer gives 1.134, and the capacity is 1.534 for both. Two inertial observers agree exactly. **[Proven; checked]**

The entropy produced along a worldline is a Lorentz scalar (Planck, 1908). So the bound linking a clock's count to its entropy, `$N_T \lesssim \sqrt{\Sigma/4\pi k_B}$`, holds in every frame. *Entropy produced is the invariant currency of time.* The century-old dispute about how temperature transforms does not matter here, because only `$\Sigma$`, a pure number, appears.

## 2. Every instant has a free-energy price

This is the central result. For any history of states, in a bath at temperature `$T = 1/k_B\beta$`:

```math
\ln N_T \le \beta \,\big\langle F(\rho_t) - F_{\rm eq} \big\rangle_t , \qquad
\ln N_T \le \ln d - \langle S(\rho_t)\rangle_t .
```

- A system in equilibrium, or in any unchanging state, has `$N_T = 1$` exactly, however much entropy it has.
- With no bath (`$\beta = 0$`), the count is bounded by the entropy **not yet produced**: the gap between the maximum entropy `$\ln d$` and the entropy the system actually has.
- To hold `$N$` distinguishable instants against a bath you must keep at least `$k_B T \ln N$` of free energy above equilibrium.

In 400 random relaxations the bound always held and was tight to a median of 91% (panel b). **[Proven: a one-line consequence of Donald's identity; the reading is new]**

## 3. Gravity: whose clock keeps the global ledger?

Deep in a gravity well, clocks run slow and, in thermal equilibrium, baths are hotter: `$T\sqrt{g_{00}}$` is constant (Tolman and Ehrenfest, 1930). These two effects cancel exactly in the entropy made from a given amount of energy measured far away:

```math
\Delta S = \frac{Q_{\rm loc}}{T_{\rm loc}} = \frac{Q_\infty/\sqrt{g_{00}}}{T_\infty/\sqrt{g_{00}}} = \frac{Q_\infty}{T_\infty}.
```

So **the entropy ceiling on a clock's count does not depend on depth**: the global entropy ledger runs on far-away (Killing) time. **[Proven, given Tolman equilibrium]**

**Do clocks deep in a well count fewer instants?** It depends on what is held fixed (panel c, exact clocks):

- **Same laboratory** (as on Earth): the same count per *proper* second, by the equivalence principle, and fewer per far-away second (2.81 at lapse 0.5 against 3.78). Optical clocks confirm the rate difference down to millimetres. **[Established]**
- **Shared Tolman equilibrium, energy supplied from far away**: exactly the same count per far-away second at every depth (3.78 everywhere). **[Model]**
- **Shared Tolman equilibrium, fixed local drive**: fewer, because the bath is hotter (2.21 at lapse 0.5). **[Model]**

## 4. Acceleration: the Unruh price of an instant

An accelerated observer sees empty space as a warm bath at the Unruh temperature `$T_U = \hbar a/2\pi c k_B$` (`$4\times10^{-20}$` K at 1 g). Bisognano and Wichmann proved that this bath is in perfect equilibrium in the observer's own time. So:

- **The horizon has entropy but no time.** The accelerated observer assigns the vacuum entropy and counts `$N_T = 1$`. The inertial observer assigns it zero entropy and also counts `$N_T = 1$`. **[Proven]**
- **Counting instants there costs free energy** of at least `$k_B T_U \ln N$`. A steadily ticking counter needs at least 29.1 nats of entropy for the second instant (83.4 for three, 1,164 for ten).
- **Every instant costs horizon area.** By Jacobson's horizon thermodynamics, that entropy enlarges the observer's horizon by at least `$4\ell_P^2$` per nat: **at least 116 Planck areas for a counter clock's second instant**, and `$4\ell_P^2 \ln N$` to reset a record clock. **[Model: semiclassical]**

A two-level Unruh–DeWitt detector started in its ground state counts a few instants only while it heats up toward the Unruh temperature, always within the free-energy bound. Started in equilibrium, it counts nothing. **[Model; numerical]**

![Horizons and foliations](/n-prime/relativity-of-entropy/r2_horizons.png)

## 5. Horizons: entropy is relative to what you can reach

I checked this on a lattice where everything is exact. Free fermions on a chain in their ground state form a pure state with zero entropy. An observer confined to an interval of 64 sites sees a thermal state. Its local temperature follows the Bisognano–Wichmann profile `$\beta(x) = 2\pi x(\ell-x)/\ell$` to within `$2\times10^{-5}$` (panel a above). Near the edge this is `$T = 1/2\pi x$`: the Unruh temperature and Tolman's law at once. The entropy grows as `$0.333\ln\ell$`, the predicted `$\tfrac13\ln\ell$`. One state has zero entropy for one observer and a thermal entropy for another, and neither finds any time in it. **[Numerical; field theory proven]**

**An accelerated memory loses instants.** Alice's qubit clock is entangled with a Dirac field mode that Rob holds as his memory. With an inertial Rob she counts `$\ln 2$`, two instants (her clock alone counts nothing). As Rob accelerates, his memory counts fewer: 0.553 nats at `$a = 10\,\omega c$`, 0.477 in the limit (panel b). Including the mode behind Rob's horizon restores `$\ln 2$` exactly. **The instants are not destroyed; they are behind the horizon.** **[Model: single-mode approximation, exact within it]**

## 6. From local entropy to one arrow

In relativity, "the total entropy now" needs a choice of "now", and observers choose differently. The covariant second law says that entropy is produced at every event (`$\nabla_\mu s^\mu \ge 0$`). By Gauss's theorem, every observer's slices then see the total rise, while the amount "now" differs between observers (panel c: 0.4610, 0.4554 and 0.4604 through the same event for three observers). Slices that cross are not ordered at all. **[Proven (Gauss); Established]** This is how local and global come together: production is local and the arrow is global, but "how much entropy is there now" has no observer-free answer.

## Proposed lab tests

**1. The free-energy price in a calibrated stochastic clock.** Use a colloidal bead in an optical trap, the standard set-up for Landauer-erasure experiments (Bérut and colleagues 2012). Release the bead from a displacement `$x_0$` (in units of its equilibrium width σ) and record its position over a window of length T, in units of the relaxation time τ, over many runs. From the positions, estimate how many moments can be told apart, `$\ln N_T = I(t; x)$`, and compare it with the free energy above equilibrium, `$\beta\langle F(\rho_t) - F_{\rm eq}\rangle = \langle x_0^2 e^{-2t/\tau}\rangle/2$`. The bound must hold in every run. In the simulation it is used to 2% for short windows and up to 51% for `$x_0 = 1σ$` over 4τ (panel c). Resolution matters: a plain plug-in estimate from 2,000 runs is biased upward by about 0.1 nat. Use `$x_0 \ge 3σ$` and `$T \ge 2τ$`, where `$\ln N_T$` is 0.2 to 0.46 nats, and a bias-corrected (nearest-neighbour) estimator.

**2. An analogue-Unruh probe counts only while it relaxes.** In an analogue thermal bath (a probe atom in a Bose–Einstein condensate, as in the analogue-Unruh experiments of Hu and colleagues 2019), a two-level probe started in its ground state relaxes to the bath temperature. Over a window of 5 relaxation times it tells `$e^{0.025} = 1.025$` moments apart at `$\beta\omega = 0.5$`, down to 1.0009 at `$\beta\omega = 4$`, always below the free-energy bound (0.037 and 0.0013 nats). Started in equilibrium, it tells exactly 1. The effect is small, so it needs many repetitions of the probe's state readout at each time; the prediction is the ordering and the zero for a probe that starts in equilibrium.

![Expected results of the proposed experiments](/n-prime/lab-protocols/lp_protocols.png)

Code: [nprime/lab_protocols.py](https://github.com/nihalunfc/nprime/blob/main/nprime/lab_protocols.py); numbers: [results.json](/n-prime/lab-protocols/results.json).

## What this means for "entropy makes time"

The hypothesis survives in a sharper form. Entropy as an amount does not make time: horizons and equilibrium gases have plenty and no time. **Time is the spending of the entropy not yet produced.** The free-energy price bounds the count of instants by the distance from equilibrium. A universe at maximum entropy has no time left to count, and a universe that began far below its maximum, as ours did, has a great deal. **[Proven inequality; Speculative as a statement about the universe]**

It also sharpens the split between motion and entropy from the [origin-of-time study](/n-prime/origin-of-time/). Haggard and Rovelli's "thermal time" counts states a system *passes through*. That count is large even in equilibrium, and it is a count of motion. `$N_T$` counts states that can be *told apart afterwards*. It is zero in equilibrium, and it is a count of entropy production.

**Prior work, credited.** Planck and Einstein (1907–08), Ott and Landsberg on moving temperature; Dunkel, Hänggi and Hilbert (2009) on light-cone averaging; Tolman and Ehrenfest (1930); Unruh, Davies and Fulling; Bisognano and Wichmann; Jacobson (1995); Connes and Rovelli's thermal time hypothesis (1994), Rovelli and Smerlak (2011) and Haggard and Rovelli (2013), the closest work to this question; Alsing, Fuentes-Schuller, Mann and Tessier (2006) on Dirac entanglement under acceleration; Eckart and Israel on the covariant second law. What is new here is the transformation law of the time count, the free-energy price of an instant with its Unruh and Tolman forms, the depth-independent entropy ceiling, the horizon area per instant, and the separation of entropy from time at horizons.

**Next.** A lab test of the free-energy price in a calibrated stochastic clock. An analogue-gravity test of whether a detector in an analogue thermal bath counts instants only while it relaxes.
