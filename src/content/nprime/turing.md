---
title: "When do Turing patterns appear, and why are they robust?"
summary: "Study T2. Leopard spots, zebrafish stripes and finger bones are thought to come from Turing's reaction-diffusion mechanism, but the maths says it should need fine tuning. Five mechanisms tested with one yardstick: random chemistry, parameter jitter, molecular noise, cell-to-cell differences and network shape. Two new scaling laws for how sharply a pattern switches on, one simple robustness law, one negative result, and one surprise on networks."
status: In progress
order: 7.56
theme: emergence
date: 2026-12-07T16:14:00-05:00
updated: 2026-12-10T05:05:00-05:00
links:
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TURING.md" }
  - { label: "Paper draft v1.1 (PDF)", href: "/downloads/science/n-prime/Turing-Onset-Paper-v1.1.pdf" }
  - { label: "All numbers (JSON)", href: "/n-prime/turing/results.json" }
  - { label: "Related: when does a crowd become more than its members?", href: "/n-prime/emergence/" }
parts:
  - { name: "Literature check: the robustness problem (Turing 1952 to Shaberi 2024)", done: true }
  - { name: "R1 Random chemistry: how often is there a pattern? (atlas, 2 and 3 species)", done: true }
  - { name: "R2 Robustness to 10% jitter, and a law that predicts it", done: true }
  - { name: "R3 Molecular noise: how many molecules are needed to see the onset?", done: true }
  - { name: "R4 Cell-to-cell differences: how much spread can a pattern tolerate?", done: true }
  - { name: "R5 Networks: the onset becomes subcritical", done: true }
  - { name: "Paper draft", done: true }
  - { name: "Real biological data (bacterial colonies, zebrafish, digits)", done: false, state: limit, note: "The image and measurement archives for these systems cannot be reached from the analysis environment, and no copy of a dataset with a measured distance from threshold was found where it can." }
  - { name: "Two-dimensional sheets and growing tissues", done: true, note: "Section 7: on a sheet the onset law is eps^-1.0 because hexagons appear at full strength; in a growing tissue a pattern stays once the tissue has M* ~ eps^-0.57 cells." }
versions:
  - version: "1.1"
    time: 2026-12-07T18:35:00-05:00
    pdf: /downloads/science/n-prime/Turing-Onset-Paper-v1.1.pdf
    changes:
      - "States that the spectral prediction takes the simulated amplitude above threshold as its only input, and that the random-kinetics noise scan uses white (identity-covariance) noise, which limits the negative result to that noise. Derivations of Ω* ∝ ε^−(2β+γ) and h* ∝ ε^(5/4)–ε^(3/2) and the Turing boundary d_c re-derived; unchanged. Part of the verification pass of 7 December 2026 (see /n-prime/verification-applied/)."
      - "PDF SHA-256 08cad0f85d0b08aa62d96ef11a8d8530de62f13042dbcbf024dd00865ecf47d7"
      - "Source bundle SHA-256 ba81aea1fd6d59072d6c4b05399d2af9520963edc1fe2c90a3c0801eb2486025"
---
**Study T2 of N Prime.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First run, 7 December 2026.

**The question.** In 1952 Alan Turing showed that two chemicals that react and spread can turn a smooth, uniform tissue into spots or stripes all by themselves. Biologists now think this is how fingers get spaced, how zebrafish get stripes and how hair follicles are laid out. But there is a well-known problem, called the **robustness problem**: on paper, Turing's mechanism only works in a thin slice of conditions. One chemical has to spread much faster than the other, and the reaction rates must be just right. Living things are noisy and every cell is a bit different, yet patterns form reliably. **Why?** And how sharply does a pattern switch on when conditions cross the line?

**The short answer.**

1. **Random chemistry rarely makes patterns.** With equal spreading speeds two chemicals never do; at 100x different speeds about 6 in 100 stable random chemistries do. A third chemical that does not move helps a little (0.6% even at equal speeds). This repeats known results.
2. **Molecular noise does not rescue it.** Noise makes faint "ghost" patterns only where real patterns are already possible. *Negative result.*
3. **Fragility has a one-line law.** How often a pattern survives a 10% wobble in every rate is predicted, without simulation, from how far the chemistry sits from two edges. The surprise: at small speed ratios the pattern is lost mostly because the **chemistry itself becomes unstable**, not because the speed ratio drops too low.
4. **How many molecules are needed to see a pattern switch on** grows as **Ω\* ∝ ε^−3/2**, where ε is how far past the threshold you are. This is the emergence onset rule from our [emergence study](/n-prime/emergence/), with one twist (an exponent from Brazovskii, 1975). The whole curve is predicted from the shape of the tissue alone, with no fitted number. *Candidate-new.*
5. **Cell-to-cell differences blur the onset much more than noise.** A pattern 10% past its threshold can only be told apart from "not yet" if cells differ by less than about 3 to 4% in one rate. The tolerance shrinks as **ε^1.5**. *Candidate-new.*
6. **On a random network the pattern switches on suddenly and stays on** even 5% below the threshold, while on a ring it does not. Once a pattern forms on a network, it is robust. *Flag.*

## Start here: words used on this page

- **Activator / inhibitor:** the two chemicals. The activator makes more of itself; the inhibitor stops it. A pattern needs the inhibitor to spread faster.
- **d (spreading ratio):** how much faster the inhibitor spreads than the activator.
- **Threshold:** the setting where the uniform state first becomes unstable and a pattern can grow.
- **ε (epsilon):** how far past (or before) the threshold you are, as a fraction. ε = 0.1 means 10%.
- **Ω (omega):** how many molecules sit in one cell. Few molecules means a lot of random noise (noise ∝ 1/√Ω).
- **Twin test:** compare the pattern strength 10% *after* the threshold with the strength 10% *before* it. The onset is "visible" once the first is 4 times the second.
- **Labels:** **Established** = standard science. **Replicated** = a published result we reproduced. **Measured** = computed here. **Candidate-new** = we did not find it in the papers we checked. **Negative** = a mechanism that did not help.

**Colour key.** Blue = real (deterministic) Turing patterns, or the long ring. Orange = noise-driven ghost patterns, or the short ring. Green = the random network. Grey = reference slopes. Red = the 4x line of the twin test.

## 1. What a Turing pattern looks like when it switches on

![Six panels showing position on a ring (vertical) against time (horizontal), coloured by the amount of activator. Bottom row, 10% above threshold: clean horizontal stripes form and stay; with few molecules (left) they are noisy but visible. Top row, 10% below threshold: faint, short-lived streaks that come and go, strongest with few molecules](/n-prime/turing/t09_kymographs.jpg)

**What you see.** A ring of 128 cells running the Brusselator, a standard model with an activator and an inhibitor. Each panel shows the activator in every cell (up the side) over time (left to right). Top row: 10% *before* the threshold. Bottom row: 10% *after*. Columns: 100, 1,000 and 100,000 molecules per cell. Each column uses one colour scale.

**What to notice.** After the threshold, stripes grow and lock in place. Before it, noise still makes faint, flickering stripes, the "ghost" pattern. With 100 molecules per cell the two rows look alike; with 100,000 they are completely different. **How many molecules you need before the switch-on is clear** is the question of section 4.

## 2. How often does random chemistry make a pattern?

![Two log-scale panels: share of stable random chemistries that make a pattern against the spreading ratio d from 1 to 100. Left, two chemicals: the blue curve for real patterns is zero at d = 1 and rises to about 6% at d = 100; orange curves for noise-only ghost patterns lie below it. Right, three chemicals with one that does not move: blue starts at about 0.6% at d = 1 and reaches 6% at d = 100](/n-prime/turing/t01_atlas.jpg)

**What we did.** We drew tens of thousands of random chemistries (random reaction rates between 0.1 and 10, random signs) and checked each one exactly: does it make a pattern? We also checked for "ghost" patterns, where the uniform state is stable but molecular noise is amplified at one wavelength (a peak in the noise spectrum at least 2 or 10 times its background).

**What to notice.**

- **Replicated.** Two chemicals never pattern when they spread equally fast (d = 1), and only about 6% of stable chemistries pattern at d = 100 (Haas and Goldstein, 2021, found the same trend).
- **Replicated.** A third chemical that does not move lets patterns form at equal speeds (Marcon and colleagues, 2016), but most of what it makes (about 14% of chemistries) is "type II": stripes as thin as a single cell, set by the cell size, not by the chemistry. Only 0.6% are proper patterns (Shaberi and colleagues, 2024, report the same).
- **Negative.** Ghost patterns add 30–55% to the real ones only where real ones already exist (large d), and essentially nothing at d = 1 to 2. Noise alone does not solve the robustness problem for random chemistry. The few chemistries that do make strong ghost patterns are strongly "non-normal" (a measure of hidden amplification: 0.81–0.90 against 0.53–0.57 for the rest), as Biancalani, Jafarpour and Goldenfeld predicted in 2017.

## 3. How fragile is a pattern, and a law that predicts it

![Line chart: share of patterns that survive a 10% random wobble of every rate, against d. Blue (real patterns) rises from 46% at d = 5 to 85% at d = 100. Orange (ghost patterns) stays low, 6% to 36%](/n-prime/turing/t02_robustness.jpg)

**What we did.** We took every pattern-making chemistry and jiggled all its rates and the spreading ratio by about 10% at random, 60 times each, and counted how often the pattern survived.

**What to notice.** Real patterns survive 46% of the time at d = 5 and 85% at d = 100. Ghost patterns are far more fragile (6% to 36%).

![Two scatter plots of predicted against measured survival share, one dot per chemistry. Left, the full law: dots hug the diagonal. Right, the spreading margin alone: dots sit to the right of the diagonal, meaning it over-predicts survival](/n-prime/turing/t03_margin_law.jpg)

**The law (Measured).** For two chemicals every condition for a pattern can be written exactly, so we can say how far a chemistry is from each edge, in units of the wobble. The share that survives is about

  P(survive) ≈ Φ(spreading margin) × Φ(stability margin of the chemistry) × Φ(damping margin),

where Φ is the bell-curve area to the left. **No simulation is needed.** It matches the wobble experiment with correlation 0.85 to 0.97 and an average error of 3 to 7 percentage points.

**The surprise.** The spreading margin alone (right panel) over-predicts survival. **At small d, patterns die mostly because the wobble makes the chemistry unstable on its own**, not because the spreading ratio falls below its threshold. Turing chemistries must sit close to the edge of instability, and that edge is the bigger danger. The law itself is simple first-order maths; the finding about which edge matters is what is useful.

## 4. How many molecules does it take to see a pattern switch on?

![Log-log chart: for each line the amplitude ratio above/below threshold rises with the number of molecules per cell, Omega; a red dashed line marks the 4x level. Curves closer to the threshold (smaller eps) need more molecules to reach 4x](/n-prime/turing/t04_twin_ratio.jpg)

**How to read it.** Each curve is one distance from the threshold. Moving right means more molecules per cell, so less noise. The onset is "visible" where a curve crosses the red 4x line. That crossing is **Ω\***.

![Log-log chart of Omega-star against eps. Orange (short ring) and blue (long ring) dots fall on straight lines of slope about -1.5 to -1.6, and the thin lines from the spectral prediction run right through them. Green (random network) dots shoot up steeply at small eps, far above their own prediction](/n-prime/turing/t05_onset_size.jpg)

**The rule.** In the emergence study we found that the group size needed to see a collective grows as N\* ∝ ε^−(2β+γ). Here the "group size" is the number of molecules per cell. For Turing patterns the strength grows as ε^(1/2) above threshold (β = 1/2), and below it the noise excites a whole band of nearby wavelengths at once. Brazovskii worked out in 1975 that summing over such a band makes the response grow as ε^−1/2 instead of ε^−1. So the rule predicts **Ω\* ∝ ε^−3/2**, changing to ε^−2 when the tissue is so small that only one wavelength fits in the band.

**What we measured (Candidate-new).**

- Long ring (about 28 stripes): Ω\* ∝ ε^**−1.55**. Short ring (about 3.5 stripes): ε^**−1.62**.
- The **spectral prediction**, computed only from the list of vibration modes of the ring and the measured pattern strength, gives −1.55 and −1.63 and lands within 10% of every one of the 14 simulated points. **No number was fitted.**
- Example: to see the switch-on 2% past threshold you need about 3,500 molecules per cell; 12% past it, about 230.

![Chart of the effective exponent gamma against eps for three shapes. The long ring sits flat at 0.5 over a wide range; the short ring climbs towards 1 at very small eps; the network sits a little below 0.5](/n-prime/turing/t06_gamma_crossover.jpg)

**What to notice.** The long ring stays at exactly ½ (Brazovskii's value) from ε = 0.002 to 0.05. The short ring climbs towards 1 as ε gets tiny, because only one stripe pattern fits in its unstable band. **The shape of the tissue decides the exponent.**

![Scatter of simulated against predicted noise variance below threshold; ring points lie on the diagonal](/n-prime/turing/t07_linear_noise_check.jpg)

**Check.** Below the threshold the simulated noise strength matches the prediction to within 1–7% on both rings. On the network it does not, and section 6 explains why.

## 5. How different can neighbouring cells be?

![Log-log chart of the largest tolerable cell-to-cell spread h-star against eps. Orange and blue dots rise with slope about 1.5; thin prediction lines follow them. At eps = 0.12 the tolerance is about 4%](/n-prime/turing/t08_heterogeneity.jpg)

**What we did.** No noise this time. Instead every cell gets its own, fixed value of one reaction rate, spread by h (for example h = 3% means a typical cell is 3% off). Below the threshold this frozen spread "pins" a messy, permanent pattern. The twin test then asks: up to what spread h\* can you still tell 10% after the threshold apart from 10% before it?

**What to notice (Candidate-new).** The tolerance shrinks as **h\* ∝ ε^1.44–1.52**. At 2% past threshold cells must agree to within 0.3%; at 12% past, within about 4%; at 30%, within about 17%. Maths predicts ε^5/4 when many stripes fit and ε^3/2 when one does, and the static-response formula lands within about 20% of every point. **Frozen differences between cells blur the onset far more than molecular noise does.** In "group size" language this is N\* ∝ ε^−3, against ε^−3/2 for noise.

## 6. The surprise on networks: patterns that stay on

![Log-log chart of final pattern strength against the distance below threshold. On the random network, starting from a big random state, a strong pattern survives down to 5% below the threshold and vanishes at 7%. From a tiny start, and on the ring from either start, nothing survives](/n-prime/turing/t10_hysteresis.jpg)

**What we did.** Same chemistry on a random network of 296 cells (each linked to about 4 others), run without noise below the threshold, once from an almost uniform start and once from a big random kick.

**What to notice.**

- On the network a big kick leaves a **strong, permanent pattern down to 5% below the threshold** (covering 155–252 of the 296 cells). A tiny start stays uniform. Two states exist side by side: the switch-on is **subcritical** and has **memory** (hysteresis). On the ring nothing like this happens.
- **Replicated + Measured.** Nakao and Mikhailov (2010) found the same kind of memory for Turing patterns on networks. Here we measured how far below the threshold it reaches for this chemistry.
- This is why the twin test fails on the network (green dots in section 4): below the threshold, noise kicks the network into the patterned state.
- **Hypothesis.** This could be part of the answer to the robustness problem in real tissues, which are networks of cells rather than smooth sheets: once a pattern has formed, it survives conditions that could not have started it.

## 7. Sheets and growing tissues (10 December 2026)

**A flat sheet.** We repeated the molecule-count test of section 4 on a 16 × 16 sheet (256 cells, the same count as the long ring), wrapped at the edges. *(Measured.)*

| ε | 0.02 | 0.035 | 0.05 | 0.08 | 0.12 | 0.2 | 0.3 |
|---|---|---|---|---|---|---|---|
| Ω\*, simulation (4×) | 269 | 170 | 131 | 82 | 54 | 31 | 19 |
| Ω\*, from the sheet's modes | 257 | 170 | 127 | 83 | 55 | 30 | 18 |

On the sheet Ω\* grows only as **ε^−0.98**, much more gently than the ε^−1.55 of the ring. The reason is in the pattern's strength. On the ring the pattern starts weak and grows in proportion to ε (A² ∝ ε, the usual β = 1/2). On the sheet it starts strong: A² is already 0.36 at ε = 0.02, six times the ring's, and grows only as ε^0.50. That is the mark of hexagonal spots, which three waves at 120° build together, so the pattern arrives almost at full strength. Put β = 1/4 and the many-mode γ = 1/2 into the onset rule: 2β + γ = 1.0, as measured. The prediction from the sheet's modes and the measured strength matches the simulation within 5% at every ε, again with no fitted number. A deterministic search for a hidden pattern just below threshold (ε = −0.02 to −0.1, small and large starts) found none, so the bistable window, if there is one, is narrower than 2%.

**A growing tissue.** A tissue that adds one cell at a time (a ring of M cells) can only hold whole waves, so a small tissue misses the best wavelength and needs a stronger push. At distance ε past the threshold of a very large tissue, a pattern first becomes possible at 7 to 9 cells, but it comes and goes as cells are added, and only from M\* cells on does every larger tissue hold it: M\* = 113, 68, 32 and 23 at ε = 0.001, 0.003, 0.01 and 0.03 (5 to 7 cells for ε ≥ 0.1). M\* grows as ε^−0.57, close to the expected ε^−1/2, because a tissue of M cells misses the best wavelength by at most half a step, which costs about 1/M² in ε. *(Exact, from the tissues' modes.)* So in growing tissue the size at which a stable pattern appears follows a square-root law in the distance from threshold, a different onset from the molecule count. *(Data: `docs/results/T2_sheet.json`, code `nprime/turing_sheet.py`.)*

## What survived

| Result | Status |
|---|---|
| Onset size under noise Ω\* ∝ ε^−3/2 (→ ε^−2 for one mode), predicted from the tissue's modes with no fitted number | Candidate-new |
| Tolerance to cell-to-cell differences h\* ∝ ε^(5/4 … 3/2), a few % at 10% past threshold | Candidate-new |
| Survival law under 10% wobble; stability of the chemistry, not the spreading ratio, is the weak point at small d | Measured |
| Noise does not rescue random chemistry at small d | Negative |
| Patterns on random networks are subcritical and survive 5% below threshold | Replicated + Measured (flag) |
| Pattern shares for random 2- and 3-chemical systems | Replicated |
| On a sheet the onset law is Ω\* ∝ ε^−1.0, because hexagons arrive strong (A² ∝ ε^0.5); predicted from the modes within 5% | Candidate-new |
| Growing tissue holds a pattern for good from M\* ∝ ε^−1/2 cells | Measured (exact) |

## What was not done yet

- **Real biological data.** Pattern contrast against distance from threshold in synthetic bacterial colonies (Karig and colleagues, 2018), zebrafish skin or digit spacing would test both scaling laws. The computer used here cannot reach most data archives; this is the first next step.
- How the network memory window depends on how uneven the links are. (Sheets and growing tissues are now in section 7.)

## Credits and prior work

Turing 1952; Gierer and Meinhardt 1972; Brazovskii 1975; Swift and Hohenberg 1977; Crampin, Gaffney and Maini 1999; Page, Maini and Monk 2005; Butler and Goldenfeld 2009, 2011; Biancalani, Fanelli and Di Patti 2010; Nakao and Mikhailov 2010; Kondo and Miura 2010; Woolley and colleagues 2011; Maini and colleagues 2012; Asllani and colleagues 2014; Raspopovic and colleagues 2014; Marcon and colleagues 2016; Biancalani, Jafarpour and Goldenfeld 2017; Karig and colleagues 2018; Diego and colleagues 2018; Scholes and colleagues 2019; Krause and colleagues 2020; Haas and Goldstein 2021; Vittadello and colleagues 2021; Shaberi, Kappassov, Matas-Gil and Endres 2024. Full references in the [write-up](https://github.com/nihalunfc/nprime/blob/main/docs/research/TURING.md).
