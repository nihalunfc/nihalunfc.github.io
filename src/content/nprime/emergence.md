---
title: "When does a crowd become more than its members?"
summary: "A side study on emergence: at what group size does a new collective behaviour appear, and what starting conditions switch it on? Four systems measured the same way (giant clusters, fireflies flashing in step, crazes that sweep a network, and a bell curve hidden in the primes), one rule that predicts the onset size, and one unexpected result about layouts built from the primes."
status: In progress
order: 7.5
theme: emergence
date: 2026-12-07T00:35:00-05:00
updated: 2026-12-10T03:59:00-05:00
links:
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/EMERGENCE.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/emergence/results.json" }
  - { label: "Real-data test: write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/EMERGENCE_REAL.md" }
  - { label: "Real-data numbers (JSON)", href: "/n-prime/emergence/results-real.json" }
  - { label: "Paper draft (PDF)", href: "/downloads/science/n-prime/Emergence-Onset-Paper-v1.1.pdf" }
  - { label: "H-E1 test numbers (JSON)", href: "/n-prime/emergence/results-he1.json" }
  - { label: "Related: one law for 25 real swarms", href: "/swarm/universal-swarm-law/" }
parts:
  - { name: "Survey of known thresholds (percolation, synchronisation, cascades, Erdős–Kac)", done: true }
  - { name: "Simulations sweeping group size and starting conditions", done: true }
  - { name: "One onset test for every system (the twin test)", done: true }
  - { name: "General rule for the onset size", done: true }
  - { name: "Test the rule on real data (fireflies, neurons, social tipping, power grids)", done: true }
  - { name: "Controlled test of hypothesis H-E1 (13 layouts, spread fixed by hand)", done: true }
  - { name: "Paper draft (arXiv-ready LaTeX)", done: true }
  - { name: "Swarms and flocks (Vicsek) on the same test", done: true }
versions:
  - version: "1.1"
    time: 2026-12-07T18:35:00-05:00
    pdf: /downloads/science/n-prime/Emergence-Onset-Paper-v1.1.pdf
    changes:
      - "Percolation: the onset rule now uses the subcritical largest component ε^−2 ln(Nε³)/N, which gives exponent 3 exactly (independent rerun: N* ≈ 2.0×10³ at ε = 0.1). H-E1: the 0.98 correlation is marked as a post-hoc subgroup and the 13-layout value 0.90 is the headline. Erdős–Kac scale stated as x ≈ 10^(4×10^9); firefly exponent and neuron onset sizes described with their limits. Part of the verification pass of 7 December 2026 (see /n-prime/verification-applied/)."
      - "PDF SHA-256 47745bdc0f08a4698ca3e1c09ef802471469be57dac0d16b72e0976e9d87212f"
      - "Source bundle SHA-256 c82b86871a2591e79b0df3d87c6ed70e2ba3f899f8605fdc35c71e053640810a"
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

## 8. Real data: does the rule hold outside a computer?

Simulations follow their rules exactly. Real fireflies, brains and people don't have to. So we checked the rule against four sets of public data. **Measured** means re-analysed here from the raw recordings. **Published** means taken from the original paper.

![Left: time between group flashes for 1, 5, 10, 15 and 20 fireflies in a tent, each dot one interval, with the middle half marked in orange and a blue "fastest firefly" baseline. Right: the spread of the beat against the number of fireflies on log scales: the orange data line is nearly flat from 5 to 10, then drops steeply to 20, far below the blue baseline and the green dotted crowd-noise line](/n-prime/emergence/r01_fireflies.jpg)

**Fireflies (measured).** Real *Photinus carolinus* fireflies were put in a tent in groups of 1, 5, 10, 15 and 20 (Sarfati, Peleg and co-authors, *eLife* 2023). One firefly flashes at random times. Up to 10 fireflies, the group beat is only as regular as "whoever flashes first", our blue baseline, to within 2%. Then it locks in. From 10 to 20 fireflies the beat becomes **4.8 times** sharper, while the baseline only improves 1.2 times. The beat becomes regular **between 10 and 15 fireflies**. Overall the spread falls like N^−1.15 (95% range −1.55 to −0.85), much faster than the N^−0.5 that crowd noise alone would give. **Why it matters:** in a tent of fixed size, more fireflies also means fireflies closer together, so the group moves further past its tipping point as it grows. In nature, size and distance to the tipping point are tied together, and that makes the switch sharper than either would on its own.

![Left: how in step a sample of neurons is, against sample size, for 14 recordings; sleep lines (orange) stay above wake lines (blue), and both level off instead of falling to zero. Right: sleep-to-wake ratio against sample size; every session levels off below the red 4 times line, and only some cross the green 2 times line](/n-prime/emergence/r02_neurons.jpg)

**Neurons (measured).** Mouse brain cells (retrosplenial cortex, 14 recordings, public on DANDI) were recorded both awake and in deep sleep. In deep sleep they fire much more in step. That gives a natural twin test: the same neurons, an ordered state (asleep) and a disordered state (awake). The result: sleeping neurons are about **3.9 times** more correlated than awake ones, but the **4× twin test is never passed**, however many neurons you sample. A 2× difference shows up in 6 of the 14 recordings, after **37 to 230 neurons**.

**Where the rule breaks.** The simulation assumes that the disordered twin becomes perfectly quiet in a big enough crowd. Awake brains never do: some correlation always stays. With a leftover order ρ_d on the quiet side and ρ_o on the ordered side, the onset size becomes N\* ≈ (f² − 1)/(ρ_o − f²·ρ_d) for a "f times more ordered" test. It is **infinite** when ρ_o < f²·ρ_d. So close to a tipping point, where the ordered side is only a little ordered, no crowd is ever big enough. **Derived here** (simple algebra; what it shows is that whether an onset exists at all depends on the leftover order).

**Crowds of people (published).** In an online experiment, 194 people in groups of 20 to 30 agreed on a name, and a committed minority then pushed a new one (Centola and co-authors, *Science* 2018). The minority **failed at 21% and won at 25%**, and the authors' model gives the same share for any group size from 20 to 100,000. That matches the "push, not crowd" half of the rule. But the number itself is about **10 times** higher than the 0.7% to 3.2% of our network simulations. The rule predicts that the critical share does not depend on group size. It does not predict what the share is.

**Power grids (published).** The frequency of an electricity grid wobbles less in bigger grids, roughly as 1/√(people served), over four orders of magnitude. Then it **stops improving** for the largest grids (Rydin Gorjão and co-authors, *Nature Communications* 2020). That is the crowd-noise part of the rule plus the same kind of floor seen in the brain. (Raw grid files were not re-analysed here.)

| Part of the rule | Fireflies | Neurons | People | Grids |
|---|---|---|---|---|
| A clear onset size exists | **yes**, 10–15 | only 2×, at 37–230; 4× never | push type | always in step |
| Crowd noise shrinks like N^−½ | **no**, faster (N^−1.15) | yes | — | **yes** (published) |
| N\* ≈ C ε^−(2β+γ) at a fixed ε | cannot separate N and ε | **broken by the floor** | — | — |
| Critical share does not depend on N | — | — | **yes** (21–25%) | — |
| H-E1 (layout of differences) | untested | untested | untested | untested |

**In short.** Both halves of the rule survive contact with real data in qualitative form. The exact power ν̄ still needs a real system where size and distance to the tipping point can be set separately. H-E1 still needs an experiment where the layout of differences can be chosen.

## 9. Testing H-E1 properly: same spread, different layout

Section 5 suggested that *how* the members' differences are laid out matters, not only how big they are. To test that claim fairly, everything else has to be held fixed. Every population below has the **same bell curve of rhythms, rescaled so its spread is exactly the same**. Only the layout changes, across 13 layouts: random draws; four "block" layouts that sit between random and planned; evenly spaced; golden-ratio and √2 spacing; the Sobol and Halton sequences used in computer graphics and finance; and three layouts built from number theory (√n, √primes, primes × golden ratio).

![Left: onset exponent against one over the unevenness exponent for 13 layouts; the points rise along a diagonal line, with one outlier labelled square root of n below it. Right: bars showing how many times fewer members each layout needs than random draws, from 1 for random up to 5 for evenly spaced](/n-prime/emergence/r03_he1.jpg)

**What we found (measured).**

- The power in N\* ≈ C·ε^−ν̄ ranges from **1.95** (random) down to **1.15** (most even). It follows the layout's unevenness exponent δ_D very closely, with **ν̄ ≈ 1/δ_D**. The correlation is **0.90** over all 13 layouts and **0.98** over the 10 constructed ones.
- The "block" family is the cleanest test, because it changes nothing but the unevenness. Step by step from random to fully even, ν̄ goes **1.95 → 1.86 → 1.49 → 1.28 → 1.16**.
- Near the tipping point (ε ≈ 0.13), evenly spaced groups need **5 times fewer** members than random ones. Golden-ratio, Sobol, Halton and stratified groups need 3.6 to 4.6 times fewer.

**Where H-E1 needs refining.**

- The layout built from √n is as unevenly spread overall as random draws, yet its power is only 1.45. Its neighbours are evenly spaced locally even though the whole set is not. So **local evenness counts too**, and the single unevenness number does not see it.
- The simple mechanism we proposed (the quiet twin calming down as fast as the layout is even) does **not** match the measurements. The rule ν̄ ≈ 1/δ_D works, but why it works is still open.
- The layouts built from primes (√p, p × golden ratio) behave **almost like random draws**, confirming the section 5 result with a fairer test.

**Status.** H-E1 is upgraded from *hypothesis* to *measured, with one known exception*. The next step is a real laboratory version, with electronic or chemical oscillators whose natural frequencies can be set by hand.

**Paper.** Everything on this page, including the real-data tests and the floor correction, is written up as a paper draft: *How large must a crowd be? A twin test for the onset of emergence, a floor correction, and the role of how differences are laid out* ([PDF](/downloads/science/n-prime/Emergence-Onset-Paper-v1.0.pdf), [LaTeX source](/downloads/science/n-prime/Emergence-Onset-Paper-v1.0-source.tar.gz)). Listed on [Publications](/publications/) as a draft. The DOI is pending.

## 10. Swarms: a flock on the same test

The Vicsek model is the standard picture of a flock: each bird moves at a fixed speed and turns toward the average heading of its neighbours, with some random error η. Little error gives a flock that moves together; much error gives a milling crowd. We ran it on the twin test with the settings used for the giant cluster: the same distance ε on either side of the tipping point, groups of 64 to 4,096 birds, four seeds each, 3,000 steps.

**The tipping point.** The order of the flock falls fastest near η ≈ 0.45 for 4,096 birds and higher for smaller flocks (0.52 for 256), the known drift of this model; we used η<sub>c</sub> = 0.45. The Binder cumulant dips instead of crossing, a sign that for very large flocks the switch becomes abrupt (bands form), as Grégoire and Chaté found in 2004.

| ε | flock size N\* where the ordered flock is 4 times more aligned than its twin |
|---|---|
| 0.40 | 84 |
| 0.25 | 326 |
| 0.15 | 1,564 |
| 0.08, 0.04 | above 4,096 (the ratio reached 2.8 and 1.6) |

**Result.** N\* grows as ε<sup>−ν̄</sup> with **ν̄ ≈ 3.0** across the three distances, the same exponent as the giant cluster and not the 2 of the fireflies. There is no equilibrium prediction to compare with: a flock is driven, and its large-size switch is abrupt, so the measured value describes flocks of tens to thousands of members, which is the range of real flocks and swarms. *(Measured; [results](https://github.com/nihalunfc/nprime/blob/main/docs/results/EM_vicsek_twin.json).)*

## What is new, and what is not

| Finding | Label |
|---|---|
| Gradual onset size follows N\* ≈ C ε^−(2β+γ) | established theory; measured here (2.91 vs 3, 2.05 vs 2) |
| Gradual emergence forgets its start; sudden emergence needs a size-independent critical mass | established models; size-independence measured here |
| Even spreading of differences cuts the size needed by 10–16× | measured; evenly spaced case matches published 5/4 |
| A prime-built layout (√p) acts almost like random | **measured, unexpected** |
| Onset power follows the unevenness of the layout, ν̄ ≈ 1/δ_D (H-E1) | **measured** (r = 0.90, 13 layouts, spread fixed); √n is an exception; mechanism open |
| Erdős–Kac bell curve within 5% only near 10^(10^10) | extrapolation of a proven rate |
| Firefly beat sharpens as N^−1.15, onset at 10–15 | **measured** on real data |
| Floor correction: no onset when ρ_o < f²·ρ_d (brain: 4× never reached) | **derived and measured, unexpected** |
| Critical share 21–25% in people vs 0.7–3.2% in network models | published data; value not universal |

Nothing here is a new law of nature yet. The result worth following up is H-E1, because if it holds, the size a group needs to act together could be read off from one number that describes how its members differ.

**Next.** Find a real system where size and distance to the tipping point vary separately (neuron cultures of set sizes, firefly playback at fixed density) to measure ν̄ itself; re-run the power-grid test on the raw files; test H-E1 in a laboratory oscillator array and explain the role of local evenness; run flocks (the Vicsek model) through the same twin test to connect with the [swarm study](/swarm/universal-swarm-law/); find the size where the firefly exponent crosses from 2 to 5/2.

*Reproduce:* `nprime emergence --out emergence/` in the [nprime repository](https://github.com/nihalunfc/nprime) (about 25 minutes on 4 cores; `--quick` about 10 seconds). Real-data test: `nprime emergence-real --cache data/ --out er/` (downloads about 1.2 GB of public data, about 8 minutes).
