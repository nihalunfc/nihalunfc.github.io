---
title: "When does a crowd become more than its members?"
summary: "A side study on emergence: at what group size does a new collective behaviour appear, and what starting conditions switch it on? Four systems measured the same way (giant clusters, fireflies flashing in step, crazes that sweep a network, and a bell curve hidden in the primes), one rule that predicts the onset size, and one unexpected result about layouts built from the primes."
status: In progress
order: 7.5
date: 2026-12-07T00:35:00-05:00
links:
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/EMERGENCE.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/emergence/results.json" }
  - { label: "Related: one law for 25 real swarms", href: "/swarm/universal-swarm-law/" }
parts:
  - { name: "Survey of known thresholds (percolation, synchronisation, cascades, Erdős–Kac)", done: true }
  - { name: "Simulations sweeping group size and starting conditions", done: true }
  - { name: "One onset test for every system (the twin test)", done: true }
  - { name: "General rule for the onset size", done: true }
  - { name: "Test hypothesis H-E1 with more layouts (Halton, Sobol, √n, n√2)", done: false }
  - { name: "Swarms and flocks (Vicsek) on the same test", done: false }
---
**Side study of N Prime.** Nihal Sulaiman, Principal Investigator. First run, 7 December 2026.

**The question.** Some things only happen in crowds. One person cannot form a traffic jam, one firefly cannot flash in step, one number cannot have a "typical" number of prime factors. Scientists call this *emergence*. But nobody can say in general **how big the crowd must be**, or **which starting conditions** switch the new behaviour on. This page measures both, exactly, in four systems where it can be done, and looks for one rule.

**The short answer.**

1. For **gradual** emergence there is a rule: the group size needed grows as a power of how close you are to the tipping point, **N\* ≈ C · ε^−ν̄**. The power ν̄ can be predicted from the behaviour of an infinitely large crowd (ν̄ = 2β + γ). We measured 2.91 where the prediction is 3, and 2.05 where it is 2.
2. Gradual emergence **forgets how it started**. Sudden emergence does the opposite: it needs a **big enough push** (a critical mass), and that push is the same share of the crowd whether the crowd has a thousand or a million members.
3. **How the members' differences are spread out** acts like a starting condition. Spreading them evenly cuts the group size needed by 10 to 16 times near the tipping point.
4. In the primes, a bell curve that is **proven** to appear (Erdős–Kac) is still far from it at 10¹⁸. Extrapolating the proven rate, it gets within 5% only near 10^(10^10).

## Start here: words used on this page

- **Tipping point (threshold):** the setting where the new behaviour first becomes possible, for example one link per dot.
- **ε (epsilon):** how far past the tipping point you are, as a fraction. ε = 0.1 means 10% past it.
- **Order:** a number that is 0 when nothing collective is happening and grows when it is: the share of dots in the biggest group, or the length of the "teamwork arrow" of the fireflies.
- **N\*:** the group size at which the new behaviour clearly shows up.
- **Labels:** **Proven** = a theorem. **Established** = standard science, checked many times. **Measured** = computed here, exactly or by simulation, and could change with more data. **Hypothesis** = our explanation, not yet tested enough.

**Colour key.** Orange is the giant cluster. Yellow is fireflies with random rhythms, blue evenly spaced rhythms, green golden-ratio spacing. Red is the gap between a theory and the real data.

## 1. A giant cluster appears

![Three panels with the same 260 grey dots. Left, 0.6 links per dot: many tiny groups, the biggest has 8 dots. Middle, 1 link per dot: still small groups, the biggest has 24. Right, 2 links per dot: one large orange web holds 213 of the 260 dots](/n-prime/emergence/e01_clusters.jpg)

**What you see.** The same 260 dots, joined by random links. Only the number of links changes. The biggest connected group is orange.

**What to notice.** At 0.6 links per dot nothing big exists. At 2 links per dot one giant group holds 82% of all dots. Nobody planned it; it appears by itself once there are more than about one link per dot. **Established** (Erdős and Rényi, 1960).

![Line chart: share of dots in the biggest group against links per dot, for groups of 100 up to 10 million dots, plus a dashed cream line for an infinite group. Small groups give a blurry, gradual curve; the largest groups follow the dashed line, which is zero until 1 and then rises sharply](/n-prime/emergence/e02_percolation.jpg)

**How to read it.** Each line is a different group size. The dashed line is the exact answer for an infinitely large group.

**What to notice.** Small groups have no clear "moment": the curve is blurry. The sharp corner at one link per dot only exists for huge groups. That blur is exactly what we measure next.

## 2. Fireflies start flashing together

![Animated: two circles of yellow dots. Left, 24 fireflies; right, 2,400. A green arrow from the centre shows how much they flash in step. The large group's arrow grows long and stays steady; the small group's arrow wobbles](/n-prime/emergence/e03_fireflies.gif)

**What you see.** Each dot is one firefly's flash cycle going round the circle. Every firefly has its own natural rhythm and nudges the others (the Kuramoto model, **established**). The green arrow is the "teamwork arrow": long means flashing together.

**What to notice.** Same coupling, same kind of fireflies. The large group settles into a steady rhythm; the small group keeps wobbling, because a few odd fireflies can pull it around.

## 3. The twin test: one way to measure "when"

![Two heat maps. Horizontal: distance above the tipping point. Vertical: group size. Colour: how many times more order the group just above the tipping point has than its twin just below. A green line runs diagonally where the ratio reaches 4](/n-prime/emergence/e04_twin_test.jpg)

**The idea.** Build two groups of the same size: one a little above the tipping point, its twin the same distance below. In a tiny group you cannot tell them apart. In a big enough group the one above is clearly more ordered. **N\*** is the size where it has 4 times more order than its twin. This works the same way for every system, which lets us compare them.

**What to notice.** The green line is straight on these log scales. Straight lines on log-log paper mean a power law.

## 4. The rule

![Log-log chart of N* against the distance above the tipping point. Orange squares for clusters lie on a straight line of slope about 3; yellow dots for fireflies on a line of slope about 2](/n-prime/emergence/e05_rule.jpg)

**The rule.** N\* ≈ C · ε^−ν̄. Halve the distance to the tipping point and you need 2^ν̄ times more members: 8 times more for clusters, 4 times more for fireflies.

| System | Measured ν̄ | Predicted (2β + γ) | Example |
|---|---|---|---|
| Giant cluster | **2.91 ± 0.05** | 3 | 10% past the tipping point: about 1,900 dots. 1% past: about 1.4 million |
| Fireflies, random rhythms | **2.05 ± 0.05** | 2 | 5% past: about 4,200 fireflies |

**Why it matters.** β and γ describe an *infinitely large* crowd: how fast order grows past the tipping point, and how strongly the crowd reacts near it. So the size at which a finite group shows the behaviour can be predicted **before** building or simulating it. The relation itself is **established** physics (mean-field hyperscaling); measuring it the same way across systems with the twin test is what this study adds. For fireflies, published work finds 5/2 right at the tipping point (Hong and co-authors, 2007); our range is a little further out, where 2 is expected.

## 5. Starting conditions I: how the differences are spread

![Left: teamwork arrow against number of fireflies for four rhythm layouts, solid 16% above and dashed 16% below the tipping point. Right: the same bell curve of rhythms filled four ways, drawn as tick marks: random, evenly spaced, golden-ratio spacing, and spacing from square roots of primes](/n-prime/emergence/e06_starting_conditions.jpg)

![Left: N* against distance above the tipping point for the four layouts, with slopes 2.01, 1.74, 1.33 and 1.26. Right: how unevenly each layout fills the bell curve, against group size; random and square-root-of-prime lines fall slowly, golden and evenly spaced fall fast](/n-prime/emergence/e09_layouts.jpg)

**What you see.** Every population has the same bell curve of natural rhythms. Only the *way* the rhythms are handed out differs: random (as nature usually does it), evenly spaced (planned), golden-ratio spacing, and a spacing built from the primes (the fractional parts of √2, √3, √5, √7, …).

**What to notice.** Planned and golden-ratio groups need about **10 to 16 times fewer** members near the tipping point. The order of the four layouts by group size needed is exactly their order by unevenness (right panel). **Measured.**

**The unexpected result.** The layout built from the primes behaves almost like random draws, not like a well-spread sequence: it fills the bell curve nearly as unevenly as random (gap shrinking like N^−0.56 against N^−0.49) and needs about 5 times more fireflies than golden-ratio spacing. That √p spreads out evenly in the long run is a known theorem; how unevenly it does so at these sizes is **measured** here. Our explanation is **Hypothesis H-E1**: *the size at which synchrony emerges is set by how unevenly the members' differences are spread.* It needs more layouts before we trust it.

## 6. Starting conditions II: forget, or push?

![Three panels. Left: chance that one person starts a craze against average number of friends, high only between about 1.5 and 5.5 friends, for groups of a thousand to a million. Middle: share who end up joining against the share who start it, at 11 friends each; every group size jumps from almost nobody to everybody at about 2%. Right: firefly teamwork against coupling, starting scattered or starting all in step: the two curves lie on top of each other](/n-prime/emergence/e07_cascades.jpg)

**Left (crazes, Watts model, established).** Each person joins once 18% of their friends have. With **one** trend-setter, a craze can sweep the network only in a window of about **1.5 to 5.5 friends** per person. Too few friends and news cannot travel; too many and everyone waits for the others. The window is the same for 100,000 and 1,000,000 people.

**Middle.** Outside the window it takes a **critical mass**: **0.7%** of people at 8 friends each, **2.2%** at 11, **3.2%** at 14. The same share for every group size from a thousand to a million (**measured**). A bigger crowd only makes the switch sharper.

**Right.** Fireflies started scattered and fireflies started all in step end up in the same place, to within 0.005. **Measured.**

**Why it matters.** There are two kinds of emergence. **Gradual** ones (clusters, fireflies) ask *how many?* and forget their start. **Sudden** ones (crazes, tipping points) ask *how big a push?*, and group size does not help.

## 7. Emergence in the primes: a bell curve at absurd scales

![Left: bar charts of how many different primes divide numbers near ten thousand, ten billion and a billion billion, with dashed bell curves; the bars are narrower and shifted from the bell curves. Right: the gap between real data and the bell curve, falling slowly from 0.17 to 0.12 across the measured range, with the proven curve extended until it reaches 0.05 only near ten to the power ten to the power ten](/n-prime/emergence/e08_erdos_kac.jpg)

**What you see.** For each whole number, count how many *different* primes divide it (12 = 2·2·3 has two). The Erdős–Kac theorem (**proven**, 1940) says that for big enough numbers these counts form a bell curve. We counted exactly, for 2 million numbers each near 10³, 10⁴, …, 10¹⁸.

**What to notice.** Over fifteen powers of ten the gap to the bell curve only falls from 0.17 to 0.12. Near 10¹⁸ the average count is 4.0 and the spread (variance) 2.0, against 3.7 and 3.7 promised by the theorem. A refined law (Sathe–Selberg, **established**) fits 2.5 times better.

**How far is "big enough"?** The gap is proven to shrink like 1/√(log log x). Fitting that shape to our data, it reaches 5% only near **10^(10^10)**, a number with ten billion digits, and 1% near 10^(10^250). This is an **extrapolation** of a proven rate with a fitted constant. It is the clearest example we know of an emergent law that is guaranteed to appear, at a scale nothing physical could ever count.

## What is new, and what is not

| Finding | Label |
|---|---|
| Gradual onset size follows N\* ≈ C ε^−(2β+γ) | established theory; measured here (2.91 vs 3, 2.05 vs 2) |
| Gradual emergence forgets its start; sudden emergence needs a size-independent critical mass | established models; size-independence measured here |
| Even spreading of differences cuts the size needed by 10–16× | measured; evenly spaced case matches published 5/4 |
| A prime-built layout (√p) acts almost like random | **measured, unexpected** |
| Onset size is set by the unevenness of the layout (H-E1) | **hypothesis** |
| Erdős–Kac bell curve within 5% only near 10^(10^10) | extrapolation of a proven rate |

Nothing here is a new law of nature yet. The result worth following up is H-E1, because if it holds, the size a group needs to act together could be read off from one number that describes how its members differ.

**Next.** Test H-E1 with more layouts (Halton, Sobol, frac(n√2), frac(√n), frac(p·φ)); run flocks (the Vicsek model) through the same twin test to connect with the [swarm study](/swarm/universal-swarm-law/); find the size where the firefly exponent crosses from 2 to 5/2.

*Reproduce:* `nprime emergence --out emergence/` in the [nprime repository](https://github.com/nihalunfc/nprime) (about 25 minutes on 4 cores; `--quick` about 10 seconds).
