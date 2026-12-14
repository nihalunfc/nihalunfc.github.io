---
title: "Does collectivity switch on at one nat? Emergence, time and entropy in CERN collisions"
summary: "A pre-registered test of the one-nat emergence rule on open CERN data, plus five questions about time and entropy. In heavy-ion collisions the particles of one event share a flow plane; their collective information reaches one nat at about 200 charged particles in the ALICE barrel, for lead and for xenon alike, while proton-proton and proton-lead collisions never reach it. A lead-lead collision lasts only about 4 to 9 thermal instants. The arrow of time is tiny per kaon and large per B-meson pair. Any decaying particle is the same clock, telling apart at most 1.197 instants. Multiplicities carry no prime-number pattern. 15 of 16 pre-registered bars came out as predicted (one fragile); the Λ lifetime check failed, and every fault is listed."
status: Live
order: 0.6595
theme: emergence
date: 2026-12-14T01:31:00-05:00
updated: 2026-12-14T01:31:00-05:00
links:
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/CERN_COLLISIONS_PREREG.md" }
  - { label: "Code and write-up: nprime cern", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/CERN_COLLISIONS.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/CE1_cern_collisions.json" }
  - { label: "Verdicts (JSON)", href: "/n-prime/cern-collisions/verdicts.json" }
  - { label: "When is something emergent?", href: "/n-prime/emergence-theory/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Companion: more studies on CERN open data", href: "/n-prime/cern-more/" }
parts:
  - { name: "Predictions and pass/fail bars committed before any statistic", done: true }
  - { name: "Open ALICE Pb-Pb events read, flow and the certified one-nat bound measured", done: true }
  - { name: "Published flow, strangeness, HBT and multiplicity tables (HEPData)", done: true }
  - { name: "Own LHCb B → KKK asymmetry; CPLEAR and BaBar arrow in nats", done: true }
  - { name: "Decay clocks (theorem, K0S and Λ data, PDG table) and number-pattern control", done: true }
  - { name: "Paper draft v1.0", done: true }
  - { name: "Full LHC15o sample (≈ 6.6 TB) instead of 39 files", done: false, state: limit, note: "Download rate from the analysis machine is about 7 MB/s, so the whole sample would take about 11 days" }
  - { name: "Ξ and Ω reconstruction in the own data", done: false, state: limit, note: "The simplified helix vertexer found clean K0S and Λ peaks but no cascade peak; a full Kalman-filter vertexer (ALICE O2) is needed" }
  - { name: "pp and p-Pb events from the open data", done: false, state: limit, note: "Only 2010 pp ESDs are public for ALICE; their format needs AliRoot; small-system points use published tables instead" }
---
**Study CE1.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** [When is something emergent?](/n-prime/emergence-theory/) calls a collective property emergent when the parts, taken together, carry at least one nat of information more than the same parts shuffled. Collisions at CERN are an ideal test: physicists already build the shuffled version, by "event mixing" (an artificial event made of particles from many real events), and collective flow, the way particles from one collision share a common direction, is known to grow with the number of particles. Does it switch on at one nat? The same open data also answer five questions about time and entropy from the [flagship paper](/n-prime/quantity-of-time/).

**The short answer.**

1. **Flow crosses one nat at about 200 charged particles.** Fed with published ALICE flow coefficients, the one-nat line is crossed at 211 particles in lead–lead and 238 in xenon–xenon collisions. Computed directly on 25,345 open lead–lead events, a certified lower bound crosses it at 207 tracks. Below 70 tracks the open-data bound sits above the flow-only line, because mixing also removes few-particle correlations from jets and decays.
2. **Small systems never get there.** Proton–proton collisions reach at most 0.04 nats and proton–lead 0.11. Their particles are correlated on average, but no single event knows its own flow direction.
3. **A collision lasts about ten instants.** From formation to freeze-out a central lead–lead collision passes through about 9 thermal (Planckian) instants, a peripheral one about 4. The count grows as entropy to the power 0.38: neither the record law nor the counter law.
4. **The arrow of time is tiny per kaon, large per B pair.** A kaon decay carries 8.7 × 10⁻⁵ nats of arrow, so about 38,000 decays decide the direction of time; an entangled B-meson pair carries 0.38 nats, so about 9 pairs do.
5. **Every decaying particle is the same clock.** Read as "decayed or not", any particle with an exponential lifetime tells apart at most 1.197 instants. K0S and Λ decays in the open data give 1.214 and 1.197.
6. **No primes in the multiplicities.** The control found nothing, as predicted.

## Start here: words used on this page

- **Nat:** a unit of information, about 1.44 bits.
- **Collective information C:** how much the particles of one event say about each other beyond what particles drawn from different events say. One nat is the line of the emergence rule.
- **Flow, v₂ and v₃:** the strength with which particles from one collision prefer two (or three) directions in the plane across the beam.
- **χ² = N v²:** the number of particles times the square of the flow. The collective information depends only on this number and reaches one nat at χ² = 2.05.
- **Event mixing:** building artificial events from particles of different real events; it keeps the detector but removes every correlation.
- **Planckian instant:** ħ/k_BT, the shortest time in which matter at temperature T can change its state.
- **N_T, the time count:** how many separate instants a clock's reading can tell apart.
- **Pre-registered:** every prediction and pass/fail line was committed to GitHub at 12:41 AM ET on 14 December 2026, before any statistic was computed.

## 1. The data

- **ALICE lead–lead collisions at 5.02 TeV (2015)** from the [CERN Open Data portal](https://opendata.cern.ch/): 39 files from 15 runs, streamed, reduced to one small summary per event and deleted. 25,345 events pass the selection.
- **Published tables on HEPData** (ALICE): flow in pp, p–Pb, Xe–Xe and Pb–Pb; strange-particle yields in pp; pion femtoscopy (HBT) radii; particle densities; PHOBOS gold–gold densities.
- **LHCb B → three hadrons** open data (2011, both magnet polarities).
- **The PDG table** of masses and widths.

## 2. Does collectivity switch on at one nat?

![Collective information per event against the number of charged particles in the ALICE barrel, log–log. Coloured lines from published flow: pp and p–Pb stay below 0.11 nats; Xe–Xe and Pb–Pb rise through the dashed one-nat line near 200 particles and fall again for the most central events. Open circles: the bound measured on open Pb–Pb events, crossing one nat near the same place](/n-prime/cern-collisions/ce_onset.png)

**How to read it.** Each line uses the flow measured by ALICE at that multiplicity and the exact formula for N particles sharing a random plane. The open circles are computed directly on the open events: real events against mixed events, with a bound that can only under-state the information.

**What to notice.** Lead and xenon cross one nat at nearly the same number of particles, because what matters is N v², not the size of the nucleus. The most central collisions are rounder (smaller v₂), so their information falls again. Proton–proton collisions stay 20 times below the line even in their busiest events.

![Left: v₂ and v₃ against multiplicity in the open data. Right: the four-particle cumulant c₂{4}, negative in every class](/n-prime/cern-collisions/ce_flow.png)

**Where the rule and the usual sign disagree.** Physicists call flow "collective" when the four-particle cumulant c₂{4} turns negative. In the open data it is negative from about 124 tracks, a factor 1.7 below the one-nat point, so bar E2 (within a factor 2) passed. The result is fragile: with three fewer files the same rule put the sign change at 78 tracks and E2 failed. Averaged four-particle correlations appear at lower multiplicity than one event's knowledge of its own plane.

**Strangeness.** Strange particles become more common as multiplicity grows. In proton–proton collisions the composition information reaches only 0.14 nats per event; its trend reaches one nat near dN/dη ≈ 86, within a factor 2 of the flow onset, but this is an extrapolation. In the open lead–lead data (not corrected for efficiency, so shape only) Λ per track rises by a factor 1.6 between 10 and 100 tracks and is flat above, while K0S per track stays flat: the known saturation of strange-baryon enhancement.

![Composition information per event against particle density: pp points rising from 0 to 0.14 nats, open Pb–Pb points (K0S and Λ only, detector level) rising with multiplicity; the one-nat line](/n-prime/cern-collisions/ce_strangeness.png)

## 3. How many instants does a collision last?

![Planckian instants per collision against entropy, lead–lead at 2.76 TeV, seven centralities rising from about 4 to 9 with slope 0.38, below the record and counter guides](/n-prime/cern-collisions/ce_timecount.png)

A central collision carries about 12,000 units of entropy per unit rapidity but lasts only about 12 fm/c, which is 9 instants of ħ/k_BT. A quantum speed limit would allow 50,000. The count grows as S^0.38 because the lifetime grows only as the cube root of the multiplicity (the companion study finds the same exponent, 0.28, across energies). A collision is a clock that wastes almost all of its entropy.

## 4. Entropy per collision and energy

![Particles per participant pair in central collisions from 56 GeV to 5.02 TeV, on a straight line in log–log](/n-prime/cern-collisions/ce_entropy.png)

The entropy per participant pair grows as s^0.154, the known power law. The open-data tracklet ratio between the most central and the 70–80% class is 40.1, against 43.3 published (-7%).

## 5. The arrow of time in nats

![Arrow information per event, log scale: kaon 9 × 10⁻⁵, B pair 0.12 to 0.38, own LHCb B → KKK 0.004 globally and 0.011 from the Dalitz plane; the decision line at 3.285 nats](/n-prime/cern-collisions/ce_cp_arrow.png)

The information that tells a process from its time reverse, per event: **kaons (CPLEAR)** 8.7 × 10⁻⁵ nats, so about 38,000 decays decide the arrow; **entangled B-meson pairs (BaBar)** 0.38 nats with perfect flavour tagging, 0.12 with real tagging. In the LHCb open data, the own analysis of 9,617 B± → K±K⁺K⁻ decays gives a matter–antimatter asymmetry A_CP = -0.043 ± 0.010, compatible with LHCb's published −0.036, which is 3.7 × 10⁻³ nats per decay. Across the Dalitz plane the local asymmetries carry about three times more (0.011 nats per decay above the charge-shuffled null). A matter–antimatter difference is a time asymmetry only through the CPT theorem.

## 6. Unstable particles as clocks

![Left: PDG particles by internal ticks per lifetime, from 1 to 10²⁷. Middle: K0S and Λ signal against proper decay length. Right: instants told apart by N decaying particles read together, rising as N to the 0.47](/n-prime/cern-collisions/ce_clocks.png)

A theorem with no free parameter: a particle read as decayed-or-not gives at most 0.1795 nats, N_T = 1.197, if one looks within 5.49 lifetimes. A ρ meson and a neutron are the same clock, rescaled. The internal ticks per lifetime (m/Γ) span 27 orders of magnitude across the PDG table: ticks are not instants. In the open data the K0S lifetime comes out at 2.47 cm (PDG 2.68) and N_T = 1.214; the Λ at 9.22 cm (PDG 7.89), N_T = 1.197. Many decaying particles read together are a counter: N_T grows as N^0.47.

## 7. Control: primes in the multiplicities

![−log10 p of 24 tests on event multiplicities, all below the significance line](/n-prime/cern-collisions/ce_patterns.png)

Prime multiplicities are no more or less common than their neighbours, and residues modulo 2–12 are uniform. None of 24 tests passes the significance bar.

## 8. The pre-registered bars

| | prediction | result | verdict |
|---|---|---|---|
| E1 | one-nat crossing at chi2_eff in [1.5, 2.8] | N* = 207 tracks, chi2_eff = 2.19 | **pass** |
| E2 | N* within x2 of the c2{4} < 0 onset | c2{4} < 0 above N = 124; ratio 1.7; not robust: with 36 of the 39 files the same rule gave N = 78, ratio 2.7 (fail) | **pass (fragile)** |
| E3 | no pp or p-Pb class reaches one nat | max 0.043 (pp), 0.107 (p-Pb) nats | **pass** |
| E4 | strangeness one-nat point within x3 of the flow onset | dN/deta ~ 86 (~119 in the barrel) vs 211; measured max 0.144 nats | **pass (extrapolated)** |
| E5 | smooth onset, no step beyond the chi2 law | 0 step(s) > 3 sigma | **pass** |
| H1 | time count vs entropy: records (1) or counter (1/2) | slope 0.38 | **neither (as expected)** |
| H2a | entropy per pair ~ s^alpha, alpha in [0.13, 0.18] | alpha = 0.154 | **pass** |
| H2b | own tracklet ratio within 10 % of ALICE | -7.5 % | **pass** |
| H3a | kaon arrow < 1e-3 nats per event | 8.7e-05 | **pass** |
| H3b | B0 arrow 0.01-1 nat per tagged pair | 0.38 | **pass** |
| H3c | own LHCb A_CP(KKK) within 2 sigma of -0.036 | -0.043 +- 0.010 | **pass** |
| H4a K0S | c tau within 10 % of PDG and N_T = 1.197 within 3 % | c tau = 2.47 cm (x0.920), N_T = 1.214 | **pass** |
| H4a Lambda | c tau within 10 % of PDG and N_T = 1.197 within 3 % | c tau = 9.22 cm (x1.169), N_T = 1.197 | **fail** |
| H4b | ensemble counter slope in [0.45, 0.55] | 0.47 | **pass** |
| H4c | readable count 1.197 for every species (theorem) | m/Gamma spans 10^0.1-10^27 | **pass** |
| T5 | no number-theoretic pattern (Bonferroni 0.01) | 24 tests, min p = 0.017 | **pass (null)** |

## 9. Faults, and where it got stuck

- **Only part of the open sample.** The 2015 lead–lead release is about 6.6 TB; at the download rate available here, 39 files (25,345 usable events) were read. The low-multiplicity classes are thin.
- **Ξ and Ω did not reconstruct.** The simplified vertexer re-found clean K0S and Λ peaks but no cascade peak, so the multi-strange part uses published pp yields, and the strangeness onset rests on an extrapolation.
- **Λ lifetime off by more than 10%.** Λ from Ξ decays and an efficiency that changes with decay radius bias the fit (bar failed).
- **No efficiency correction** on the own data. Two-subevent flow still holds some non-flow (jets, decays); the bound counts any correlation it can see.
- **The time count rests on a model** (Bjorken cooling, ideal-gas entropy, an assumed area and freeze-out temperature) and on HBT data at 2.76 TeV.
- **LHCb asymmetry is raw**: no correction for production or detection asymmetries.
- **Small systems from tables only.** ALICE pp events in the open portal are 2010 ESD files that need AliRoot; the pp and p–Pb points come from published tables.
- **The canonical CERN file host** presents a certificate the analysis machine does not trust; the same files were read from the opendata.cern.ch mirror path.

## 10. Paper

**Does collectivity switch on at one nat? Emergence, time and entropy tested in open CERN collision data** (draft v1.0, December 2026). PDF and source on [Publications](/publications/).
