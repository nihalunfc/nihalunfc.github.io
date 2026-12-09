---
title: "Zeta zeros against real nuclei"
summary: "Study Z1: the zeros of the zeta function are spaced like the energy levels of a random quantum system. Heavy nuclei were the first systems described that way. So do real nuclear energy levels look like the zeros? Odlyzko's zeros up to height 10²² against 4,224 measured neutron resonances in 31 nuclei, one pipeline, honest comparison of GOE vs GUE."
status: In progress
order: 6.65
theme: zeros
date: 2026-12-07T15:45:00-05:00
updated: 2026-12-07T18:34:00-05:00
links:
  - { label: "Paper draft (PDF)", href: "/downloads/science/n-prime/Zeta-Nuclear-Paper-v1.1.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Zeta-Nuclear-Paper-v1.1-source.tar.gz" }
  - { label: "Code and technical write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ZETA_NUCLEAR.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/zeta-nuclear/results.json" }
  - { label: "Where the primes enter physics", href: "/n-prime/zeta-physics/" }
  - { label: "Primes in nature", href: "/n-prime/nature/" }
versions:
  - version: "1.1"
    time: 2026-12-07T18:34:00-05:00
    pdf: /downloads/science/n-prime/Zeta-Nuclear-Paper-v1.1.pdf
    changes:
      - "Full rerun reproduces every data statistic. GUE is rejected for 30 of 31 nuclei in two independent calibration runs; Dy-162 (68 levels) is Monte Carlo-marginal; 17–18 consistent with GOE. 9 pages. Part of the verification pass of 7 December 2026 (see /n-prime/verification-physics/)."
      - "PDF SHA-256 061454a2e6db3105f7a5f4ba1973444d0111c83f54c1d806ad1e32491e7ec224"
      - "Source bundle SHA-256 961cf043fbea63be61b37bf84616eb27caef1363d691c257f2c23f272fbca541"
  - version: "1.0"
    time: 2026-12-07T16:01:00-05:00
    pdf: /downloads/science/n-prime/Zeta-Nuclear-Paper-v1.0.pdf
    changes:
      - "Draft paper v1.0."
parts:
  - { name: "Public data: zeros to height 10²², resonances from three evaluated libraries", done: true }
  - { name: "One unfolding and test pipeline for both, checked against theory", done: true }
  - { name: "Spacing, gap ratio, number variance, rigidity, calibrated by simulation", done: true }
  - { name: "Second test of time-reversal symmetry: Porter–Thomas widths", done: true }
  - { name: "How imperfect data fakes or hides a symmetry class", done: true }
  - { name: "Round 2: low-lying ENSDF levels of 98 heavy nuclei, by shape", done: true }
  - { name: "Paper draft (on Publications as Draft)", done: true }
---
**Study Z1 of N Prime.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First version 3:45 PM ET, 7 December 2026; round 2 (low-lying levels) and paper draft 4:01 PM ET.

**Why this study.** In 1972 Hugh Montgomery found a formula for how the zeros of the zeta function are spaced. Freeman Dyson saw at once that it was the formula for the energy levels of a large random quantum system, the one physicists had been using to describe heavy nuclei since Wigner. This "Montgomery–Dyson link" is usually cited, not tested. Here it is tested: the zeros and real nuclear measurements go through the same pipeline, and we compare them directly.

**The short answer.**

1. **The zeros match random-matrix theory (GUE) at every height tested**, from the first zero to zero number 10²².
2. **No nucleus matches the zeros.** 30 of the 31 nuclei reject GUE, and the last (Dy-162, 68 levels) is too short to decide. Most are consistent with GOE, the other random-matrix class.
3. **The difference is time-reversal symmetry.** A nucleus runs the same forwards and backwards in time (GOE). The zeros behave like a system that does not (GUE). The neutron widths confirm it in a second, independent way.
4. **So nuclei support the random-matrix picture behind the zeros, but they are not a copy of them.** A physical system whose levels match the zeros would need broken time-reversal symmetry, which no nucleus has.
5. **Near the ground state, nuclei are almost random (Poisson)**, whatever their shape. Chaos (GOE) only appears high up, where neutrons are captured. GUE appears nowhere.
6. **Unexpected, not about primes:** an instrument that cannot separate two close levels can make a GOE spectrum look GUE. Missing weak levels push the other way. The two can cancel, so short-range tests on real data cannot settle the class alone.

## Start here: words used on this page

- **Spectrum:** the list of allowed energies of a quantum system, like the notes a drum can play.
- **Neutron resonance:** when a slow neutron hits a heavy nucleus, it is captured strongly at certain exact energies. Each one is an energy level of the new, heavier nucleus. Hundreds are measured for nuclei such as uranium-238.
- **Unfolding:** levels get denser as energy rises (and zeros get denser with height). Unfolding rescales so that the average gap is 1 everywhere, leaving only the fluctuations.
- **Spacing s:** the gap between two neighbouring levels after unfolding.
- **Level repulsion:** in a quantum system, levels avoid each other, so very small gaps are rare. How rare is measured by β: the chance of a gap near s grows like s^β.
- **Poisson, GOE, GUE:** three reference models. Poisson = levels thrown at random (β = 0, no repulsion). GOE = random quantum system that is the same forwards and backwards in time (β = 1). GUE = random quantum system without that symmetry, for example in a magnetic field (β = 2).
- **Number variance Σ²(L) and rigidity Δ₃(L):** how much the number of levels in a window of length L wobbles. They test long-range order. Random levels wobble a lot (Poisson), quantum levels very little.
- **Gap ratio ⟨r⟩:** the average of (smaller gap ÷ larger gap) for neighbouring gaps. It needs no unfolding at all. Poisson 0.386, GOE 0.531, GUE 0.600.

## The data

| What | Source | Size |
|---|---|---|
| Zeta zeros | A. Odlyzko's tables | first 100,000 zeros, plus 10,000 each near zeros #10¹², #10²¹ and #10²² |
| Nuclear levels | ENDF/B-VIII.1 (USA), JENDL-5 (Japan), JEFF-4.0 (Europe): evaluated neutron resonance files, as shipped with the TALYS code | s-wave resonances on 31 even-even nuclei (thorium, uranium, plutonium, curium, rare earths, tungsten, osmium, platinum, nickel and others), 4,224 levels |

Why even-even nuclei: their spin is 0, so every s-wave resonance has the same spin and parity (1/2⁺). Each nucleus gives one clean sequence, which the theory needs. All data are public and downloaded by the code; none of it is stored in the repository.

## How the test works

1. **Unfold.** Zeros: exact smooth zero count N(T) (Riemann–von Mangoldt). Nuclei: a smooth curve fitted to each level staircase.
2. **Measure.** Spacings, β, ⟨r⟩, Σ², Δ₃ and the neutron widths.
3. **Calibrate.** For each nucleus, simulate 300 random-matrix sequences of exactly the same length (Poisson, GOE, GUE) and unfold them the same way. A nucleus "rejects GUE" only if it falls outside what GUE sequences of its own length do. This takes sample size and unfolding bias into account.
4. **Check the checker.** The simulated sequences reproduce the published theory (⟨r⟩ to 0.001, Σ² and Δ₃ to 1%).

## 1. Spacings: zeros vs nuclei

![Two histograms of spacings. Left, zeta zeros near zero number 10 to the 22: the bars follow the orange GUE curve, rising like s squared from zero and peaking near 0.9; fitted beta 2.04. Right, neutron resonances of 15 complete-looking nuclei pooled: bars start higher near zero, peak around 0.7, and lie between the blue GOE curve and the grey Poisson curve; fitted beta 0.54](/n-prime/zeta-nuclear/zn01_spacing.jpg)

**What you see.** Left: gaps between 10,000 zeros near zero number 10²². Right: gaps between 2,330 neutron resonances pooled from 15 nuclei whose level lists look complete. Curves: Poisson (grey), GOE (blue), GUE (orange).

**What to notice.** The zeros sit on the orange GUE curve (β = 2.04). The nuclei sit below the blue GOE curve, with too many small gaps (β = 0.54). They look nothing like the zeros.

**Why the nuclei fall below GOE.** Weak resonances are hard to see, so some are missing from every measured list. A missing level joins two gaps into one and makes the list look more random. A simulated GOE spectrum with 20% of levels removed gives β = 0.55, ⟨r⟩ = 0.514 and Δ₃(10) = 0.301; the pooled nuclei give 0.54, 0.509 and 0.299. All three match.

## 2. Long-range order

![Two log-log panels. Number variance and rigidity against window length L. Zeros near 10 to the 22 (red squares) follow the orange GUE curve up to L about 20 to 30, then level off below it. The first 100,000 zeros (yellow dots) level off earlier, near L 5 to 10. U-238 resonances (green diamonds) start on the blue GOE curve and rise above it towards Poisson at larger L](/n-prime/zeta-nuclear/zn02_long_range.jpg)

**What to notice.** The zeros follow GUE, then stop wobbling more at a certain window length. This is a real feature of the zeros: Michael Berry showed in 1985 that the shortest "orbit" in the prime-number world (the prime 2) caps the long-range wobble. Lower zeros cap earlier. Uranium-238 starts on GOE and drifts towards random at long range, as missing levels predict.

## 3. Every nucleus, one by one

![For each of 31 nuclei, a dot with a bar showing the fitted beta and its 68 percent range, sorted from 1.2 (dysprosium-162) down to 0.05. Blue dots: GOE not rejected; cream: between GOE and Poisson; grey: only Poisson fits. Hollow dots mark nuclei whose level density drifts by more than 25 percent. Four orange squares at the top for the zeros sit at beta 2.0 to 2.3, on the GUE line](/n-prime/zeta-nuclear/zn03_beta.jpg)

**What to notice.** All 31 nuclei lie between Poisson (0) and a little above GOE (1). GUE is rejected for 30 of them (28–29 at the strongest level 300 simulations can give, in two independent runs); the 31st, Dy-162 with only 68 levels, sits at p = 0.04–0.06 and is undecided. GOE is not rejected for 17–18 of 31. The four blocks of zeros sit on GUE. Yellow ticks show the lower-energy half of each nucleus, where instruments resolve best: there the values are usually closer to GOE.

**How to read hollow dots.** The true level density hardly changes over a few thousand electron-volts, so a list whose average gap grows by more than 25% from its bottom to its top is missing levels. This screen uses only the average, not the fluctuations being tested.

## 4. The zeros get closer to GUE as they get higher

![Mean gap ratio against the height of the zeros on a log scale. The first 100,000 zeros, in blocks of 10,000, give 0.609 to 0.615, above the GUE line at 0.5996. Blocks near heights 10 to the 11, 10 to the 20 and 10 to the 21 give 0.600, 0.597 and 0.602, inside the GUE band](/n-prime/zeta-nuclear/zn04_height.jpg)

**What to notice.** Low zeros are a little *more* orderly than GUE. Far up, they settle on GUE. This is known (Bogomolny and co-workers, 2006): low zeros behave like a small random matrix whose size grows like the logarithm of the height. Reproduced here.

## 5. Would we have noticed if nuclei were GUE?

![Percent of sequences classified correctly as GOE or GUE against sequence length on a log scale. With 30 levels: 76 to 85 percent; with 100 levels: 90 to 97 percent; from 200 levels: 96 to 99 percent; from 400 levels: 99 to 100 percent. Grey vertical lines mark the lengths of the 31 nuclear sequences, between 60 and 895](/n-prime/zeta-nuclear/zn05_power.jpg)

**What to notice.** With 100 levels, the tests tell GOE from GUE correctly 97% of the time. As a direct check, zeros near 10²² were cut into blocks the size of nuclear lists and put through the nuclear pipeline: 99% of 100-level blocks and 100% of 250- and 900-level blocks came out GUE. So if the nuclei were GUE, the test would have shown it.

## 6. A trap in real data (unexpected finding)

![Left: fitted beta of a GOE spectrum against the distance below which close pairs merge into one, for 0, 10, 20 and 30 percent of levels missed. With nothing missed, beta climbs from 0.93 to 1.92 as the merge distance grows to 0.4, reaching the GUE line at 2.0. Right: gap ratio climbs the same way, from 0.53 to 0.62, past the GUE line at 0.60. A red star marks plutonium-240's top energy quarter at 0.669](/n-prime/zeta-nuclear/zn06_imperfect.jpg)

**What you see.** A perfect GOE spectrum, damaged in two realistic ways: some weak levels missed (colours) and close pairs that an instrument cannot separate merged into one (left to right).

**What to notice.** Merging pairs closer than 0.4 average gaps turns GOE into something that looks like GUE (β = 1.92, ⟨r⟩ = 0.617). Merged pairs also add their widths, which pushes the width test towards GUE as well. Missing levels push the other way, and the two can cancel. So the short-range "fingerprints" of broken time-reversal symmetry can be produced by an instrument, and real data need long-range tests (Δ₃ moves much less) and care with resolution.

**A data point that fits the warning.** In the ENDF/B-VIII.1 file for plutonium-240, the top quarter (4.1 to 5.7 keV) is *more* regular than GUE (⟨r⟩ = 0.669, no small gaps at all) while 34% of its levels seem to be missing. That pattern looks like merged or reconstructed resonances in the evaluation, not like nuclear physics.

## 7. Second test: how strongly each level couples

![For each nucleus, the fitted chi-square degrees of freedom nu of the neutron widths with a 68 percent bar. Most lie between 0.5 and 2; the pooled complete-looking value at the top is 1.10 with a bar from 1.00 to 1.15, on the blue GOE line at 1 and far from the orange GUE line at 2. Hafnium-176 sits alone near 4](/n-prime/zeta-nuclear/zn07_widths.jpg)

**What you see.** Each resonance has a width (how strongly the neutron couples to it). Theory says the widths follow a χ² law with ν = 1 if the system keeps time-reversal symmetry (Porter–Thomas, 1956) and ν = 2 if not.

**What to notice.** Pooled, ν = 1.10 (1.00 to 1.15) from 1,793 widths, and ν = 1.00 (0.95 to 1.05) from all 3,301. That is GOE, and ν = 2 is far outside. Some single nuclei are low (osmium-188 0.30, uranium-234 0.55, gadolinium-154 and platinum-196 0.65); a low value for platinum was also reported from direct measurements by Koehler and co-workers in 2010. Hafnium-176 (JEFF file) gives about 4, which no model predicts and most likely comes from how its widths were filled in.

## 8. Round 2: the lowest levels of 98 heavy nuclei

![Three histograms of spacings between low-lying levels with the same spin and parity, for spherical (44 nuclei), transitional (18) and deformed (36) even-even nuclei with at least 50 protons. All three follow the grey Poisson curve, with the most gaps near zero; mean gap ratios 0.437, 0.451 and 0.412 against Poisson 0.386, GOE 0.531 and GUE 0.601](/n-prime/zeta-nuclear/zn08_lowlying.jpg)

**What you see.** Gaps between the lowest energy levels (from the ENSDF database) that share the same spin and parity, in 98 even-even nuclei from tin to curium. Only levels with a firm spin and parity, and only up to where each level scheme is known to be complete. Nuclei are sorted by shape using the energy ratio E(4⁺)/E(2⁺): round (spherical), in between, or rugby-ball shaped (deformed).

**What to notice.** All three groups look close to random (Poisson): ⟨r⟩ = 0.437, 0.451 and 0.412, far below GOE (0.531) and GUE (0.601). Near the ground state a nucleus moves in orderly ways (rotating or vibrating as a whole), and orderly motion gives nearly random-looking spacings. In deformed nuclei each spin splits into separate bands that hardly talk to each other. This matches earlier studies (von Egidy and co-workers 1988; Shriner, Mitchell and von Egidy 1991). Chaos only takes over at higher energy, where the neutron resonances live.

**Why it matters here.** Neither the lowest levels nor the resonances look like the zeros. Nuclei never show GUE.

## The paper

A paper draft with all methods, tables and figures: [Riemann zeros and real nuclear spectra: a calibrated test of the Montgomery–Dyson correspondence (PDF)](/downloads/science/n-prime/Zeta-Nuclear-Paper-v1.0.pdf), [LaTeX source](/downloads/science/n-prime/Zeta-Nuclear-Paper-v1.0-source.tar.gz). It is listed as a Draft on [Publications](/publications/).

## Where this breaks (honest limits)

- **Evaluated files are not raw measurements.** Evaluators may merge, add or re-assign resonances. The classic 1982 "Nuclear Data Ensemble" hand-picked the most complete lists; this study uses what today's libraries contain, with a stated screen.
- **Spin assignments.** Some resonances labelled s-wave may be p-wave. Mixing two sequences looks like missing levels: more random.
- **β is a summary.** Missing levels also lengthen the tail of the gap distribution, which lowers β. All decisions use the calibrated tests, not β alone.
- **Low-lying levels.** Only firm spin assignments are used, which favours well-studied collective states; incomplete schemes also look more random.

## What this changes for N Prime

The zeros behave like the energy levels of a chaotic quantum system without time-reversal symmetry. Nuclei, the most famous chaotic quantum systems, have that symmetry and so are the wrong class. The search for a "Riemann operator" (Hilbert–Pólya, Berry–Keating) therefore has to look at systems with broken time-reversal symmetry, not at nuclei. Every number on this page is in the [JSON file](/n-prime/zeta-nuclear/results.json) and can be rebuilt with `nprime zetanuclear`.

## Sources

Montgomery 1973; Dyson & Mehta 1963; Porter & Thomas 1956; Haq, Pandey & Bohigas 1982 (Physical Review Letters 48, 1086); Bohigas, Giannoni & Schmit 1984; Berry 1985 (Proc. R. Soc. A 400, 229); Odlyzko 1987 and his zero tables; Berry & Keating 1999; Dumitriu & Edelman 2002; Mehta, Random Matrices (2004); Bogomolny, Bohigas, Leboeuf & Monastra 2006 (J. Phys. A 39, 10743); Oganesyan & Huse 2007; von Egidy, Behkami & Schmidt 1988; Shriner, Mitchell & von Egidy 1991; Weidenmüller & Mitchell 2009; Mitchell, Richter & Weidenmüller 2010 (Rev. Mod. Phys. 82, 2845); Koehler et al. 2010 (Physical Review Letters 105, 072502); Atas, Bogomolny, Giraud & Roux 2013 (Physical Review Letters 110, 084101); ENDF/B-VIII.1, JENDL-5, JEFF-4.0; TALYS (Koning, Hilaire & Goriely 2023).
