---
title: "Turbulence: testing Kolmogorov's intermittency problem on real data"
summary: "A phase 7 study on one of the famous open problems of physics. Why do the violent small-scale events in a turbulent flow break Kolmogorov's 1941 scaling law, and which formula gets the correction right? Two independent simulations (one public, one our own) and a shell model up to a Reynolds number of a billion, six models scored, a test that separates models the usual fit cannot, the Reynolds number where intermittency switches on, and what entropy, networks and geometry add."
status: In progress
order: 7.7
theme: physics
date: 2026-12-07T16:36:00-05:00
updated: 2026-12-10T05:29:00-05:00
links:
  - { label: "Paper draft (PDF, v1.1)", href: "/downloads/science/n-prime/Turbulence-Bridge-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Turbulence-Bridge-Paper-v1.1-source.tar.gz" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/TURBULENCE.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/turbulence/results.json" }
  - { label: "Public data used: NREL OEDI Multiple Scalar Mixing", href: "https://data.openei.org/submissions/8763" }
  - { label: "Related: where emergence begins", href: "/n-prime/emergence/" }
versions:
  - version: "1.1"
    time: 2026-12-07T18:34:00-05:00
    pdf: /downloads/science/n-prime/Turbulence-Bridge-Paper-v1.1.pdf
    changes:
      - "Bridge-test distances stated with their scope (measured-slope error only): log-Poisson and the p-model consistent, K62 about 2σ off, She–Lévêque already misfits Sabra; derivative statistics at k_max·η ≈ 1 read as lower estimates. 6 pages. Part of the verification pass of 7 December 2026 (see /n-prime/verification-physics/)."
      - "PDF SHA-256 7bb62cb8fd7e2e9da8703efa0a58c081bca765ffc0538b9dbf97252db23263b5"
      - "Source bundle SHA-256 8c58ae42d545708d06b5e5cd44726976b1c20035eebcbb02c01607012e3bf682"
  - version: "1.0"
    time: 2026-12-07T16:42:00-05:00
    pdf: /downloads/science/n-prime/Turbulence-Bridge-Paper-v1.0.pdf
    changes:
      - "Draft paper v1.0."
parts:
  - { name: "Public DNS read from Amazon S3 (NREL OEDI, 256³) and own DNS (128³)", done: true }
  - { name: "Sabra shell model, Reynolds number 3 to 10⁹", done: true }
  - { name: "Six intermittency models scored on five data sets", done: true }
  - { name: "Bridge test: inertial exponents predict the small scales", done: true }
  - { name: "Onset of intermittency against Reynolds number", done: true }
  - { name: "Entropy, network and geometry views", done: true }
  - { name: "Own DNS at 256³ (higher Reynolds number)", done: false, state: limit, note: "Timed on the cloud machine: one time step at 256³ takes 8 s on 4 cores, so spin-up plus five large-eddy times (about 5,000 steps) needs about 11 hours, longer than one run can stay alive. The public NREL run already covers 256³; a 256³ run of our own needs a GPU or a local machine" }
  - { name: "Bridge test in DNS above Re_λ = 200 (needs JHTDB or BLASTNet from a local machine)", done: false, state: limit, note: "The public turbulence databases above Re_λ = 200 (JHTDB, BLASTNet) serve data only to registered accounts or large downloads that this project's cloud runs cannot reach" }
---
**Phase 7 study of N Prime.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First run, 7 December 2026.

**The question.** Stir a cup of coffee and the swirls break into smaller and smaller swirls until they are so small that friction turns them into heat. In 1941 Andrey Kolmogorov gave a beautiful rule for how fast the swirling changes from one size to the next. It is almost right. The part it gets wrong is called **intermittency**: every so often, in a tiny region, the flow does something far more violent than the rule allows. After 80 years nobody can derive the correct rule from the equations of fluid motion. This page does not solve that. It tests the candidate formulas on real simulation data, finds one test that tells them apart, and measures where the violence first appears.

**The short answer.**

1. Two simulations that share nothing (a public one from the US National Renewable Energy Laboratory and our own) give the **same correction to Kolmogorov's rule to three decimal places**.
2. Of six well-known formulas, **only one family (log-Poisson) fits every data set**. Kolmogorov's 1941 rule and the β-model fail everywhere; the famous She–Lévêque formula fits one direction of the flow but not the other.
3. The usual fit cannot separate the good formulas, but a **"bridge" test can**: the correction measured at middle sizes predicts how violent the smallest sizes get as the flow speeds up. In a shell model the log-Poisson formula predicts this to 1% (0.233 against a measured 0.230 ± 0.011). The p-model is also consistent (0.221); Kolmogorov's 1962 formula is about 2σ off and She–Lévêque, which already misfits the shell model's exponents, misses.
4. The violence **switches on early**: at a Taylor Reynolds number of about **6.6** in our simulations, long before a real cascade exists.
5. Two new handles tried: **entropy** gives a clean measured relation; **networks** (visibility graphs) do not see the effect at all, a negative result worth recording.

## Start here: words used on this page

- **Turbulence:** chaotic fluid motion with swirls (eddies) of many sizes, as in a river, smoke, or the wind behind a truck.
- **Reynolds number:** how fast and big a flow is compared with how sticky (viscous) it is. Higher = more turbulent. The **Taylor Reynolds number Re_λ** is the version used for simulations; a lab flow has a few hundred, the atmosphere tens of thousands.
- **Velocity difference δu(r):** how different the flow speed is at two points a distance r apart.
- **Structure function S_p(r):** the average of |δu(r)|^p. Large p looks at the rare violent events.
- **Exponent ζ_p:** S_p grows like r^ζp. Kolmogorov 1941 says ζ_p = p/3. The **anomaly** is how far the true ζ_p falls below p/3.
- **DNS (direct numerical simulation):** solving the exact equations of fluid motion on a grid, with no shortcuts. 256³ = 16.8 million points.
- **Shell model (Sabra):** a cartoon of turbulence with one number per size band. Much simpler than real fluid, but it can reach a Reynolds number of a billion on a laptop.
- **η (Kolmogorov length):** the size where friction wins. **L:** the size of the biggest eddies.
- **Labels:** **Established** = textbook science, reproduced here as a check. **Measured** = computed here and could change with more data. **Replication** = someone published it first. **New here** = we found no earlier source. **Negative** = tested and did not work. **Hypothesis** = an explanation not yet tested enough.

**Colour key.** Blue = the public NREL simulation, orange = our own simulation, purple = the Sabra shell model, red = She–Lévêque formula, green = log-Poisson formula.

## 1. Are the simulations good? (Established)

![Two panels. Left: energy spectra of the NREL and own simulations multiplied by k to the 5/3, both flat near 1.6 over a short range and falling at small scales. Right: the four-fifths law ratio against separation; the own simulation peaks at 0.88 and the NREL one at 0.56, both below the exact value 1](/n-prime/turbulence/t01_flow_checks.jpg)

**What you see.** Left: the energy at each size, scaled so that Kolmogorov's 1941 law would be a flat line. Both runs have a short flat stretch. Right: Kolmogorov's one exact result, the **4/5 law**, which only holds fully at infinite Reynolds number. Our run reaches 0.88 of it, the NREL run 0.56. Both are at Re_λ ≈ 83–91, typical of a good university simulation, not of the atmosphere.

**Where the data came from.** The Johns Hopkins Turbulence Database, the usual source, cannot be reached from the cloud computer this ran on. Instead the NREL "Multiple Scalar Mixing" data set (Yellapantula, Perry & Mueller 2026, CC BY 4.0) was read straight from Amazon S3, about 200 MB per snapshot, seven snapshots. Our own solver was written for this study.

## 2. The correction to Kolmogorov (Measured)

![Two panels. Left: exponents zeta_p against p for both simulations, longitudinal (filled) and transverse (open), and the shell model, with Kolmogorov's straight dashed line and the She-Leveque curve. Right: the same minus p/3: all data bend below zero for p above 3, the transverse points bend most](/n-prime/turbulence/t02_exponents.jpg)

| p | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| Kolmogorov 1941 | 0.667 | 1.333 | 2 | 2.667 |
| NREL (along the separation) | 0.690 | 1.287 | 1.795 | 2.226 |
| Our DNS (along the separation) | 0.691 | 1.285 | 1.793 | 2.225 |
| NREL (across) | 0.720 | 1.235 | 1.592 | 1.820 |
| Shell model, Re = 10⁹ | 0.724 | 1.259 | 1.718 | 2.148 |

**What to notice.** The two simulations agree to **0.003** on every exponent measured along the separation. That is a reproducibility check on public data that anyone can repeat with one command. The velocity component *across* the separation is more intermittent at this Reynolds number, which is known.

## 3. Which formula wins? (Measured)

![Heat map of the rms error of six models (rows: data sets; columns: K41, K62, She-Leveque, log-Poisson, beta-model, p-model). K41 and beta-model are dark (bad) everywhere; log-Poisson is bright (good) everywhere; She-Leveque is good for the longitudinal rows and bad for transverse](/n-prime/turbulence/t03_model_scoreboard.jpg)

Kolmogorov 1941 and the β-model fail everywhere. Kolmogorov's own 1962 correction (log-normal) and the p-model fit one direction of the flow; She–Lévêque's 1994 formula, which has no free numbers at all, also fits that direction to 0.01. Only the **log-Poisson family** (two free numbers) fits all five data sets.

**Negative.** In log-Poisson the number C is supposed to be the *dimension deficit* of the most violent structures (C = 2 means thin filaments). With moments up to p = 8 the data cannot pin it down: C = 2 and C = 3 fit equally well. The shape has to be seen directly (section 7).

## 4. The shell model across a billion-fold range (Replication)

![Two panels. Left: the anomaly zeta_p minus p/3 for p = 1 to 8 against Reynolds number from a thousand to a billion; curves flatten as Reynolds number grows. Right: the intermittency of the sixth moment against the number of shells in the cascade; it is already about 0.25 with three shells](/n-prime/turbulence/t04_sabra_reynolds.jpg)

As the Reynolds number grows from 10³ to 10⁹ the shell-model exponents settle on the published values (ζ_4 ≈ 1.26, ζ_6 ≈ 1.72). The anomaly is already there when the cascade is only **three steps long**.

## 5. The bridge test: the middle sizes predict the smallest (Replication, with a new use)

![Two panels. Left: gradient flatness of the shell model against Reynolds number on log axes, rising as a straight line from 10 at a thousand to 215 at a billion, with model lines: log-Poisson and p-model on the points, K62 and She-Leveque too shallow. Right: flatness of the velocity gradient in the DNS against Taylor Reynolds number, below 3 at Re 4, crossing 3 near 6.6 and rising to 4.7 at Re 90; skewness grows alongside](/n-prime/turbulence/t05_bridge_and_onset.jpg)

**The idea.** A formula for ζ_p also says, through a standard multifractal argument (Paladin & Vulpiani 1987, Nelkin 1990), how fast the smallest-scale violence must grow as the Reynolds number grows. No new free numbers: fit ζ_p at middle sizes, predict the smallest sizes.

**Measured.** In the shell model the gradient flatness grows as Re^**0.230 ± 0.011**. The predictions: log-Poisson **0.233**, p-model 0.221, K62 0.207, She–Lévêque 0.181. So the formulas that fit the middle sizes equally well **disagree about the smallest sizes**, and the data favour log-Poisson and the p-model (within 1σ) over K62 (about 2σ). These distances use only the error of the measured slope, not the uncertainty of each formula's fitted numbers, so K62 is disfavoured rather than excluded. The prediction itself was first tested on shell models by Benzi and colleagues in 1991; using it to rank the modern formulas is what this page adds.

**Not yet possible in DNS.** With the NREL exponents the formula predicts flatness ∝ Re_λ^0.33–0.36. Our simulations only span Re_λ 15–91 and give 0.19, too close to the onset. This needs simulations above Re_λ = 200 (listed as next work).

## 6. When does the violence switch on? (Measured)

Right panel above. At Re_λ = 4 the flow is a few stirred eddies and its gradients are *less* spiky than random noise (flatness 2.6 against 3 for a bell curve). The flatness crosses the bell-curve value at **Re_λ ≈ 6.6** and the gradients become lopsided (skewness 0 → −0.45) over the same range. Yakhot & Donzis (2017) found the same kind of switch at Reynolds numbers of order ten. In the shell model it happens when the cascade has two or three active steps. As in the [emergence study](/n-prime/emergence/): the new behaviour appears at one small, measurable size.

## 7. What shape are the violent events? (Established, seen directly)

![Three panels. Left: a slice of the public simulation showing intense vorticity as thin bright curving tubes. Middle: the same slice showing intense dissipation as broader sheets around them. Right: bar chart of shape measures: vorticity structures are line-like (about 0.9), dissipation structures are sheet-like (about 0.87)](/n-prime/turbulence/t08_geometry.jpg)

Every region where the spin (vorticity) is more than 8 or 16 times its average is a **thin tube**; every region where friction is that intense is a **sheet** wrapped around the tubes. This is the classic picture (She, Jackson & Orszag 1990), and it is the physical meaning behind She–Lévêque's "C = 2": the most violent events live on lines. The formula's number has a shape you can see.

## 8. Entropy view (Measured, new here as far as we found)

![Two panels. Left: relative entropy of the velocity-difference distribution against separation, falling from 0.03 at small separations to near zero at large ones for both simulations. Right: relative entropy against excess flatness on log axes; DNS and shell-model points lie close to a straight line of slope 1, above the white Castaing model curve](/n-prime/turbulence/t06_entropy.jpg)

How much information do the violent tails carry? We measured the **relative entropy** (how far the distribution is from a bell curve, in nats). Against the excess flatness it follows a straight line of **slope 0.97 in the simulations and 0.96 in the shell model**: relative entropy is close to *proportional* to how spiky the distribution is. The standard Castaing model predicts slope 2 for mildly spiky distributions and sits 2 to 4 times below the data. **Hypothesis:** much of the gap in the simulations is the lopsidedness (skewness) that the 4/5 law forces and the Castaing model leaves out.

## 9. Network view (Negative)

![Two panels: degree distributions of horizontal visibility graphs for the velocity and the log dissipation along lines, data against surrogates with the same spectrum and random phases; the curves almost coincide](/n-prime/turbulence/t07_network.jpg)

Turning a signal into a network (each point links to the points it can "see" over the values in between) is a popular way to find hidden structure. Here the networks built from the real flow and from fake flows with the **same spectrum but no intermittency** are almost identical (difference 3–7%). The network mostly sees the spectrum, not the violent events. Recorded so nobody needs to try it again on this question.

## 10. Does the cascade remember? (Measured)

![Mutual information and correlation between successive cascade steps of the shell model, about 0.15 to 0.26 bits and about minus 0.3, against a shuffle baseline near zero](/n-prime/turbulence/t09_cascade_memory.jpg)

The standard formulas imagine the cascade as independent random steps. In the shell model each step remembers the last one (correlation about −0.3, 0.14–0.26 bits shared). The formulas still fit because the memory mostly cancels in the averages. A cascade model with one-step memory is a natural next model to test.

## What this adds, honestly

- **Not solved:** nobody, including this page, has derived ζ_p from the fluid equations.
- **Adds:** a one-command, public-data pipeline that reproduces the anomalous exponents to 0.003; a cheap test (the bridge) that separates formulas the usual fit cannot; the onset at Re_λ ≈ 6.6; a measured entropy–flatness relation that the standard model misses.
- **Negative results:** visibility graphs do not see intermittency; exponents up to p = 8 cannot measure the shape of the violent structures.

## Paper

A paper draft (v1.0, physics.flu-dyn) with the bridge test, the onset and the entropy–flatness relation is on the [Publications page](/publications/) as a Draft.

## Next

- Bridge test in simulations above Re_λ = 200 (Johns Hopkins database or BLASTNet, from a computer that can reach them).
- The entropy–flatness relation on wind-tunnel and atmospheric measurements.
- A cascade model with one-step memory.
