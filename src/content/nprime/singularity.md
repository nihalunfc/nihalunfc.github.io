---
title: "Density is not order: the densest objects, and what still works at a singularity"
summary: "Study S2: is the densest structure the lowest-entropy one, and what still works where the rules break? An entropy ladder from a kilogram of water to the Sun, a white dwarf, neutron stars, black holes and the early universe, with a new measure, the order deficit, that separates density from order. Tested on six neutron-star measurements (NICER, GW170817), 167 black-hole mergers (GWTC-4) and the EHT shadows; Einstein's equations integrated toward a singularity, where the bounces follow the continued-fraction map to one part in a billion. Paper draft v0.1."
status: In progress
order: 6.86
theme: time
date: 2026-12-08T00:44:00-05:00
updated: 2026-12-10T05:29:00-05:00
links:
  - { label: "Paper draft v0.1 (PDF)", href: "/downloads/science/n-prime/Density-Is-Not-Order-Paper-v0.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Density-Is-Not-Order-Paper-v0.1-source.tar.gz" }
  - { label: "Code and write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/SINGULARITY.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/singularity/results.json" }
  - { label: "The universe as an entropy optimisation", href: "/n-prime/entropy-optimisation/" }
  - { label: "Does motion make time, or time make motion?", href: "/n-prime/origin-of-time/" }
  - { label: "How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Einstein, Boltzmann and the cosmic horizon", href: "/n-prime/cosmology/" }
parts:
  - { name: "Order deficit: a measure that separates density from order", done: true }
  - { name: "Entropy ladder, water to black holes to the early universe", done: true }
  - { name: "Neutron stars against the compactness bounds (NICER, GW170817)", done: true }
  - { name: "Hawking's area law on 167 GWTC-4 mergers", done: true }
  - { name: "EHT shadows of Sgr A* and M87*", done: true }
  - { name: "Einstein's equations toward a singularity (Bianchi IX vs the BKL map)", done: true }
  - { name: "Paper draft v0.1", done: true }
  - { name: "Inhomogeneous (Weyl) entropy measure along the approach to a singularity", done: true }
  - { name: "Full posterior samples for the area test", done: false, state: limit, note: "The posterior-sample releases sit on gwosc.org and Zenodo (many gigabytes per catalogue); neither host is reachable from this analysis, so the test uses the catalogue medians and 90% ranges" }
versions:
  - version: "0.1"
    time: 2026-12-08T00:44:00-05:00
    pdf: /downloads/science/n-prime/Density-Is-Not-Order-Paper-v0.1.pdf
    changes:
      - "Draft v0.1: Density is not order. 7 pages."
      - "PDF SHA-256 14866ce08ef67b8f4cdb227f32e505ae62b9ee586ea05fb3f7e95cd387e1eb7b"
      - "Source bundle SHA-256 b67f5fbfa21da4e999ef372d253c02a7fd5c7049957d4f1c9a17d169248cf808"
---
**Study S2 of N Prime.** Nihal Vellaramkallingal Sulaiman, 8 December 2026. The questions: what is the structure of a singularity? What is the densest structure we can imagine, and is it the lowest entropy anything can reach? Can that be tested on data from the densest objects in the universe? And since the normal rules break at a singularity, what still works around it?

Every claim carries a label: **Proven** (a theorem inside its assumptions), **Established** (textbook physics or a published measurement), **Model** (our calculation with simplified physics) or **Speculative** (no data yet).

## Short answer

- **Density and order are two different axes.** Squeezing matter does order it: the entropy per particle falls all the way to a cold neutron star, the most ordered matter known. But the moment a horizon forms, the same mass holds the **maximum** entropy it can. A black hole is the densest object and the least ordered one.
- **The boundary between dense and ordered is the horizon.** No static star can be more compact than Buchdahl's limit 4/9 (Proven); a black hole sits at 1/2. The densest *ordered* thing that can exist is a cold neutron star near the maximum mass.
- **The lowest-entropy state is not a dense object but the early universe.** Its matter was hot, yet gravity was almost perfectly smooth (one part in about 22,000), which put it 32 decades below its maximum entropy. That is the "most structured" state.
- **At a singularity, four things still work:** the conserved charges (mass, spin, charge), the area law (entropy only grows), the holographic bound, and an arithmetic: on the way into a singularity, Einstein's equations compute a continued fraction.

## A measure that tells density from order

Density is easy to measure: the **compactness** C = GM/(Rc²), from about 10⁻²⁶ for a kilogram of water to 1/2 for a black hole. For order we need a different number. Define the **order deficit**

```math
\Delta S = S_{\max}(M,R) - S,\qquad \mathcal{D}=\log_{10}\frac{S_{\max}}{S},
```

where $S_{\max}$ is the most entropy that mass-energy can hold in that size once gravity is allowed: the larger of (the same energy as black-body radiation in the same volume) and (a black hole of the same mass, $S_{\rm BH}=4\pi GM^2/\hbar c$). The **order depth** $\mathcal{D}$ counts how many decades of entropy the object is *not* using. A black hole has $\mathcal{D}=0$ by construction: nothing of that mass can hold more (Established: Bekenstein, Hawking; the bound for systems that can collapse is a well-supported conjecture).

![Two panels. Left, log scale of compactness: water at order depth 4.7, the Sun at 18.7 and a white dwarf at 20. Right, linear scale from 0.1 to 0.5: neutron stars at compactness 0.17 with order depth climbing from 20 (hot) to 25 (cold), the measured neutron stars as bars near 24, vertical lines at the photon sphere 1/3, Buchdahl 4/9 and the horizon 1/2, and every black hole at order depth zero on the horizon line.](/n-prime/singularity/sg02_order_plane.jpg)

## The entropy ladder

| object | entropy per baryon (k_B) | compactness | order depth | label |
|---|---|---|---|---|
| 1 kg of water, 25 °C | 0.47 | 10⁻²⁶ | 4.7 | Established |
| Sun (n = 3 polytrope) | 17.4 | 2 × 10⁻⁶ | 18.7 | Model |
| white dwarf, Sirius B | 0.90 | 3 × 10⁻⁴ | 20.0 | Model |
| newborn neutron star | ~1 | 0.17 | 20.1 | Established |
| neutron star at 10⁹ K | 6 × 10⁻³ | 0.17 | 22.3 | Model |
| neutron star at 10⁶ K | **6 × 10⁻⁶** | 0.17 | **25.3** | Model |
| black hole, 10 Suns | 9 × 10²⁰ | 1/2 | 0 | Established |
| GW150914's final black hole (spin 0.69) | 5 × 10²¹ | 1/2 | 0.065 | Established |
| M87* | 6 × 10²⁹ | 1/2 | 0 | Established |
| early universe (radiation) | 1.15 × 10¹⁰ | | 32.5 | Model |
| universe today, with its black holes | | | 18.0 | Model |

![Entropy per baryon (vertical, log) against mean density (horizontal, log). Ordinary matter, a white dwarf and neutron stars sit low, with neutron stars dropping to 10 to the minus 6 as they cool; green lines show degenerate gas entropy falling as density rises. Black holes sit 20 to 30 decades higher. A dotted line far to the right marks the loop-quantum-cosmology density cap.](/n-prime/singularity/sg01_ladder.jpg)

**Finding 1: squeezing orders matter (Established physics, our numbers).** In a degenerate gas, the Pauli exclusion principle fills the low-energy states and freezes them out, and the entropy per particle is $s=\pi^2 k_BT/(p_Fv_F)$: it falls as density rises. A cold neutron star holds about 6 millionths of k_B per baryon, five decades less than water. Up to nuclear density, *densest = most ordered* is right.

**Finding 2: the horizon flips it (Established).** At C = 1/2 the entropy per baryon jumps by about 26 decades and the order depth drops to zero. The only order a black hole can keep is its **spin** (and charge): a spinning hole holds (1 + √(1 − χ²))/2 of the maximum, so GW150914's remnant keeps 14% order and the typical GWTC-4 remnant 13%.

**Finding 3: two different minima (Established measurement, Model reading).** Matter's entropy minimum is a cold neutron star. Gravity's is a smooth, uniform state, which is what the Big Bang was: the measured primordial fluctuations are only $A_s = 2.1\times10^{-9}$ in power (ζ ≈ 4.6 × 10⁻⁵). A black hole made of all the baryons in the observable universe would hold 6 × 10¹²² k_B, Penrose's famous 10¹²³; the early universe held about 10⁹⁰. Since then the universe has spent 14 decades of order, mostly by making black holes. This is why the start of the universe and the inside of a black hole are opposites, though both are "singularities": one is the lowest-entropy state for gravity, the other the highest. This matches the finding in [the universe as an entropy optimisation](/n-prime/entropy-optimisation/) that, for gravity, uniform means minimum entropy, and it is the low-entropy start that [the origin-of-time study](/n-prime/origin-of-time/) needs for an arrow of time.

## Tests on the densest objects

**Neutron stars (Established measurements, our compactness).** Six published mass-radius measurements give compactness 0.12 to 0.25. The heaviest, PSR J0740+6620 (2.07 Suns, 12.5 km), reaches 0.25, with only a 0.02% chance of being past the photon sphere. Every measured star sits well inside every bound; their mean densities are 0.9 to 1.9 times that of an atomic nucleus.

![Compactness distributions for six neutron stars between 0.1 and 0.3, with vertical lines for the photon sphere, the causal limit, Buchdahl's limit and the black-hole horizon at 0.5.](/n-prime/singularity/sg03_neutron_stars.jpg)

**Black-hole mergers and Hawking's area law (Model consistency check; direct tests Established).** Hawking proved in 1971 that the total area of black-hole horizons can never shrink, the black-hole version of the second law. Across **167 black-hole mergers in GWTC-4**, the final horizon area is larger than the two initial areas in every one (median ratio 1.51, smallest 1.13; GW150914: 1.57), each merger radiates far less energy than the area law allows (4.4% of its mass against a limit near 22%), and each creates about 10⁸⁰ k_B of entropy, half of what it started with: 2.3 × 10⁸² k_B for the whole catalogue. Because catalogue final masses come from general-relativity fits, this checks consistency; the direct tests, which measure the area before and after from separate parts of the signal, confirmed the law for GW150914 (97%, Isi et al. 2021) and GW250114 (high credibility, LVK 2025).

![Left: area ratio for each of 167 mergers, all between 1.1 and 1.7, above a red line at 1. Right: radiated energy (about 2 to 9%) against the most the area law allows (about 12 to 25%); every point lies far below the red diagonal.](/n-prime/singularity/sg04_gwtc_area.jpg)

**Black-hole shadows (Established).** General relativity predicts a shadow 51.0 to 53.3 microarcseconds across for Sgr A*; the Event Horizon Telescope measured a ring of 51.8 ± 2.3, a deviation of −0.04 to −0.08 ± 0.09. M87*'s deviation is −0.01 ± 0.17. The geometry right at the horizon is the one Einstein's equations predict, to about 10%.

## What still works at a singularity

1. **Conserved charges (Proven for stationary black holes).** Whatever falls in, the outside keeps exactly three numbers: mass, spin and charge.
2. **The second law (Proven classically, tested above).** Horizon area, and so entropy, only grows.
3. **The holographic bound (Established, no counterexample).** No region holds more than its area in Planck units divided by four.
4. **An arithmetic (Proven map; our integration).** Near a generic singularity, neighbouring points stop talking to each other, and each one goes through a sequence of "Kasner epochs", stretching in one direction while squeezing in the others, then bouncing to a new set of directions (Belinski, Khalatnikov, Lifshitz 1970). The bounce rule, u → u − 1 or u → 1/(u − 1), is exactly the **continued-fraction map** of number theory. We integrated Einstein's vacuum equations for the Mixmaster (Bianchi IX) universe toward the singularity: over **137 bounces the measured u matches the map to 1.1 × 10⁻⁹**. Two million eras reproduce the Gauss–Kuzmin law of continued-fraction digits to 0.0008, and the chaos rate π²/(6 ln 2) = 2.373 per era to 0.03%. It is the same Gauss map behind [the chakravala study](/n-prime/chakravala/) and [Madhava's corrections](/n-prime/kerala/).

![Left: the Kasner parameter at successive epochs from Einstein's equations (blue dots) falling exactly inside the circles predicted by the continued-fraction map. Right: probability of era lengths 1 to 12, bars from the map and orange dots from the Gauss–Kuzmin law, matching.](/n-prime/singularity/sg05_bkl.jpg)

5. **A count of epochs (Model; the time-count link is Speculative).** Each epoch takes longer in log-time than the one before, so between the Hubble length and the Planck length there is room for only about **eight** Kasner epochs. If quantum gravity cuts the approach off at the Planck scale, a singularity has a small, finite number of distinguishable instants, a finite [quantity of time](/n-prime/quantity-of-time/).
6. **A Weyl measure (Computation; exact formula).** Penrose proposed the Weyl curvature, the part of gravity that distorts shape rather than squeezing volume, as the entropy of the gravitational field: zero for a smooth Friedmann start, large for a generic collapse. In empty space it is the whole curvature, and for a Kasner epoch it has a closed form. Measured against the expansion rate, **W = C²/H⁴ = 1296 u²(1+u)²/(1+u+u²)³**: at most **192** (at u = 1), close to 0 in long eras where the universe stretches almost along one axis. So W does not climb as the singularity nears; it jumps up and down with every bounce. Over two million eras of the map, each era adds a Weyl sum of about **310** (median 283), and the values read off the Bianchi IX integration agree with the formula to 10⁻¹³. A Friedmann start has W = 0. In Penrose's measure the generic singularity is a high-Weyl, high-entropy state and a smooth Big Bang the special, low one; the measure records how far the shape is from round, not how near the singularity is. *(Data: `docs/results/S2_weyl.json`, code `nprime/singularity_weyl.py`.)*

7. **A density cap (Model).** In loop quantum cosmology the singularity is replaced by a bounce at 0.41 times the Planck density (about 2 × 10⁹⁶ kg/m³). Planck stars and fuzzballs carry the same idea into black holes (Speculative: no signal seen yet).

![Density against time near t = 0: the classical curve shoots to infinity, the loop-quantum-cosmology curve turns over smoothly at 0.41 of the Planck density.](/n-prime/singularity/sg06_lqc_bounce.jpg)

## Limits

The Sun, white dwarf and neutron-star entropies are estimates with simplified physics (uniform density, ideal gases), good to an order of magnitude, which is all the ladder needs. The GWTC-4 check treats each parameter's uncertainty as independent and sets both spins to the effective spin; the event-by-event probabilities are therefore conservative, and the published direct tests remain the real evidence. The Planck-scale epoch count assumes classical gravity all the way down. Data: GWTC-4 parameters from GWOSC (CC BY 4.0); neutron-star, EHT and Planck numbers from the published papers cited in the PDF.
