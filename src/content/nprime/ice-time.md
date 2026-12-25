---
title: "How much time does an ice sheet keep? The records law tested on ice cores"
summary: "Annual ice layers are the longest record clocks on Earth. Two chronologies counted independently on Greenland and Antarctic ice, compared at shared volcanic eruptions, show that a stack of layers read by counting behaves like a counter, not a record: the 11,500 Holocene layers hold only about 100 to 200 distinguishable instants. In glacial ice the counting errors become drifting rates and the count stops growing. Anchors, not layers, make an archive a linear clock."
status: In progress
order: 0.658
theme: time
date: 2026-12-10T02:50:00-05:00
updated: 2026-12-10T02:50:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Ice-Time-Paper-v1.0.pdf" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ARCHIVES_PREREG.md" }
  - { label: "Code and write-up: nprime archives", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ARCHIVES.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/K2_archives.json" }
  - { label: "Summary (JSON)", href: "/n-prime/ice-time/results.json" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
parts:
  - { name: "Pre-registration committed before any chronology was analysed", done: true }
  - { name: "Theory: time count for any power-law dating error", done: true }
  - { name: "Independent counts: WAIS Divide vs Greenland at 180 volcanic ties", done: true }
  - { name: "Where the record degrades: error rate vs layer thickness", done: true }
  - { name: "Second checks: surrogates, jackknife, Monte Carlo", done: true }
  - { name: "Varved lake sediments", done: false }
  - { name: "Absolute checks with radiocarbon and U/Th", done: false }
---
**Study K2.** Nihal Vellaramkallingal Sulaiman, 10 December 2026.

**The question.** The flagship paper [How much time is there?](/n-prime/quantity-of-time/) counts time as N_T, the number of instants a system can tell apart. A clock that keeps ordered records gains instants in proportion to its records; a clock that only counts gains them as a square root. Ice sheets lay down one layer of snow a year and keep it for tens of thousands of years. Do they obey the records law?

**The short answer.**

1. **A stack of layers read by counting is a counter, not a record.** An ice core is dated by counting layers from the surface, so one missed layer shifts every older age. Two chronologies counted independently on Greenland (GICC05/GICC21) and Antarctic (WD2014) ice disagree at shared eruptions in exactly the way a counter does in the Holocene.
2. **11,500 layers, about 100 to 200 instants.** Read by counting alone, the Holocene ice tells apart between 84 and 187 instants, not 11,500.
3. **In glacial ice the errors become drifting rates.** Between 11,700 and 30,500 years ago the two counts drift apart by up to 380 years and back: the error behaves like a rate that wanders over centuries, and the time count from counting stops growing.
4. **Thinner layers, more error.** The rate at which counting error accumulates rises as the annual layer thins (ρ = −0.66): below about 3 cm of ice per year roughly one layer in ten is uncertain.
5. **Anchors make the clock.** Each independently dated marker (a volcanic eruption, a radiocarbon tie) resets the error. With one anchor every 500 years the same ice would hold about ten times as many instants.

## Start here: words used on this page

- **N_T, the time count:** how many separate moments a record can tell apart, e^I with I the information the record gives about a randomly chosen year.
- **Indexed record:** each entry carries its own date. **Counted record:** an entry's date is its position in the stack, so errors pile up.
- **GICC05, GICC21:** the Greenland ice-core chronologies, built by counting annual layers in several cores. **WD2014:** the WAIS Divide (Antarctica) chronology, counted to 31,200 years ago.
- **MCE:** the maximum counting error that GICC05 reports, about two standard deviations.
- **Pre-registered:** predictions and pass/fail rules committed to GitHub before any chronology was analysed.

## 1. The law for a dated archive

![Distinguishable instants against record length for four kinds of dating error: an indexed record grows linearly, counted layers as a square root, persistent errors more slowly, and a rate error reaches a ceiling](/n-prime/ice-time/k2_regimes.png)

If the dating error grows as σ = c·t^H, the record holds **N_T = e^H T^(1−H) / (√(2πe) c)** instants over T years. H = 0 is a record whose entries are dated independently (linear: the records law). H = ½ is a layer count with independent mistakes (square root: the counter law). H = 1 is a rate error, such as missing a fixed fraction of layers everywhere: the count stops at 0.658/c however long the record. The formula agrees with an exact year-by-year computation to better than 1 % (4 % for H = 1) and with a separate Monte Carlo estimate.

## 2. Two ice sheets, counted independently

![Left: WAIS Divide minus Greenland age at Holocene volcanic ties, near zero to 3,700 years and drifting to minus 84 years by 11,500 years. Right: the same in glacial ice, swinging between minus 100 and plus 380 years](/n-prime/ice-time/k2_ties.png)

**What to notice.** Each point is one volcanic eruption found in both hemispheres. The difference is the Antarctic count minus the Greenland count. In the Holocene (left) it wanders like a random walk around a slow drift: a model with a random-walk term beats a constant drift by a wide margin (p = 6×10⁻¹¹; the same for the newer GICC21, p = 4×10⁻⁴). In glacial ice (right) the wander is a long swing: the counts drift apart by 380 years between 15,600 and 18,500 years ago and come back by 25,000.

## 3. How much time is in the ice?

![Time count against record length: the independent Holocene counts grow as a square root to about 190 instants, the glacial error rate gives far fewer, and the counts implied by the published error bars peak near 5,000 years and then fall](/n-prime/ice-time/k2_timecount.png)

**What to notice.** The dotted line is what the records law would give if every layer kept its own date. The blue line, from the two independent counts, grows as a square root (slope 0.500) to 187 instants at 11,500 years; with the measured error exponent it is 84. The published error bars (orange, yellow) are conservative: the real Holocene disagreement, once the drift is removed, is 11 years against 35 years of published uncertainty. They also grow faster than the age itself, so the count they imply peaks near 5,000 years.

## 4. Where the record fails

![Counting error added per year against annual layer thickness on log axes: thick Holocene layers add almost none, thin glacial layers about 0.05 years per year](/n-prime/ice-time/k2_thinning.png)

**What to notice.** Thick layers (more than about 10 cm of ice a year) add almost no counting error. Below about 3 cm, each year adds about 0.05 years of error: about one layer in ten is uncertain. The trend holds across the whole record (ρ = −0.66) and at WAIS Divide (ρ = −0.57), but it is weak inside the glacial alone (−0.37).

## 5. What failed, and what could not be done

- **A registered prediction failed.** I expected the published Greenland error (MCE) to grow in proportion to age. It grows faster (slope 2.2), because thinner and dustier ice is harder to count.
- **The main test is weaker than it looks.** A second check on simulated data showed that the random-walk test also passes when the error is a rate that changes slowly (99 of 100 runs). It rules out a single fixed rate error, not every alternative. The exponent of the error growth, fitted afterwards, is what tells the cases apart: compatible with a random walk in the Holocene, clearly a drifting rate in the glacial.
- **Thickness is not the only cause.** The Greenland chronology changed core and method at 7,900 and 14,700 years, and glacial ice is dustier; these coincide with thinner layers.
- **Varved lake sediments were not tested.** The varve records and the radiocarbon and U/Th checks of the ice chronology sit on the NOAA paleoclimate archive, which could not be reached from the analysis environment.
- **Some glacial ties are unpublished.** The tie list used includes links marked as unpublished (2025) in its public repository.

## 6. What it means for time

An ice sheet has ticked about 60,000 times since the last glacial period, but a reading that only counts can return a few hundred distinguishable instants. A record is a linear clock only when each entry carries its own index. That is why ice-core dating leans on volcanic eruptions, radiocarbon and cosmogenic spikes: every independent anchor turns part of the stack back into a record clock. Time is made by ticking; it is kept only where it is indexed.

**Data.** GICC05 (Rasmussen, Svensson & Vinther 2022, PANGAEA 943193), GICC21 (Sinnl et al. 2022), WD2014 (Sigl et al. 2016, PANGAEA 902577), bipolar volcanic ties (Svensson et al. 2020), all read from the public BICC repository (github.com/qmackay/BICC). Code: `nprime archives`.
