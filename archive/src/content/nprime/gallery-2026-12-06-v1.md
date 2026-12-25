---
title: "Visual gallery"
summary: "Figures from N Prime, starting with the six pilot figures in the proposal: an Ulam spiral with Euler's polynomial, its falling purity, the error of three prime-counting formulas, Riemann's explicit formula, polar primes and prime gaps."
status: In progress
order: 4
date: 2026-12-06T01:28:00-05:00
updated: 2026-12-06T02:52:00-05:00
parts:
  - { name: "Pilot figures (primes below 10 million)", done: true }
  - { name: "Phase 1 atlas: layouts, overlays and animations", done: true, added: 2026-12-06 }
  - { name: "Phase 2a: Goldbach comet and Gaussian primes", done: true, added: 2026-12-06 }
  - { name: "Fault atlas: eleven formula families", done: false }
  - { name: "Interactive gallery", done: false }
  - { name: "Wallpapers, GIFs and videos", done: false }
---
Every figure uses one visual grammar: verified primes in neutral ink, primes a formula produces in blue, composites it produces in red, and primes it misses left uncoloured. Each figure can be downloaded as a PNG. Figures are CC BY 4.0: free to use with credit to Nihal Sulaiman, N Prime, nihalsulaiman.com.

## Phase 2a visuals (6 December 2026, 2:52 AM)

![Goldbach's comet: the number of ways each even number up to 2 million splits into two primes, in bands by residue](/n-prime/atlas/goldbach_comet.jpg)

**Goldbach's comet to 2 × 10<sup>6</sup>.** For each even number *n*, the number of ways to write it as a sum of two primes. The comet splits into bands because *n* divisible by 3, 5 or 7 has more ways, exactly as the Hardy–Littlewood singular series predicts. No even number has zero ways. `nprime atlas2`

![Gaussian primes: the primes of the complex integers a + bi, an eightfold symmetric lattice pattern](/n-prime/atlas/gaussian_primes.jpg)

**Gaussian primes with norm up to 220².** The primes of the complex integers *a* + *bi*. The pattern has the eightfold symmetry of the units ±1, ±*i* and conjugation; rational primes ≡ 3 (mod 4) stay prime and sit on the axes. A 3D version is in the [3D lab](/n-prime/3d/).

## Phase 1 atlas (6 December 2026, 2:27 AM)

Made with the open tool [`nprime`](https://github.com/nihalunfc/nprime) from primes verified to 10<sup>12</sup>. Each image below is a web-size preview. Run the command under it to make the full-size version (4K, 8K or any wallpaper size). Every image carries a small "N Prime · nihalsulaiman.com" mark and the same credit in its file metadata.

![Ulam spiral with Euler's polynomial: its outputs line up on one diagonal, primes in gold, composites in red](/n-prime/atlas/ulam_euler.jpg)

**Ulam spiral, 4 million integers, with Euler's *n*² + *n* + 41.** Every output of Euler's polynomial falls on one diagonal: gold where it is prime, red where it is not. The diagonal is dense with primes because of the Bateman–Horn constant (6.64 for this polynomial), as hypothesis H2 confirms on 1,005 diagonals. `nprime render ulam --size 4096 --overlay euler`

![Close-up of the Ulam spiral centre with Euler's polynomial](/n-prime/atlas/ulam_closeup_euler.jpg)

**Close-up of the centre**, one integer per 4 × 4 pixel cell. The first red cell is 1,681 = 41², Euler's first failure.

![Sacks spiral of the integers to one million with Euler's polynomial as a gold and red curve](/n-prime/atlas/sacks_euler.jpg)

**Sacks spiral, 1 million integers.** Each integer *n* sits at radius √*n* and angle 2π√*n*, so perfect squares lie on one ray and quadratic polynomials become smooth curves. Euler's polynomial is the gold curve.

![Primes up to 300,000 in polar coordinates showing straight rays](/n-prime/atlas/polar_200k.jpg)

**Primes in polar coordinates (*p*, *p* radians), radius 200,000.** The straight rays are residue classes modulo 710, because 710/113 ≈ 2π. No prime falls in the 844 empty rays: they are multiples of 2, 5 and 71 (hypothesis H3).

![Primes in polar coordinates at small radius showing spiral arms](/n-prime/atlas/polar_spirals.jpg)

**The same plot at radius 6,000:** the rays become spiral arms from 44/7 ≈ 2π.

![Animated zoom out of the polar prime plot](/n-prime/atlas/polar_zoom.gif)

**Zoom out from radius 30 to 3 million:** 6 arms, then 44 spirals, then 710 rays. `nprime animate polar-zoom --out zoom.mp4`

![Animated reconstruction of the prime counting function from zeta zeros](/n-prime/atlas/explicit_formula.gif)

**π(*x*) rebuilt from the zeros of ζ(*s*).** Riemann's explicit formula with 0, 1, 2 … 1,000 zero pairs. Each zero adds one wave, and the sum steps up at every prime. `nprime animate explicit --out explicit.gif`

![Primes on a hexagonal spiral](/n-prime/atlas/hex_spiral.jpg)

**Primes on a hexagonal spiral.** The same idea as Ulam's on a triangular lattice. The streaks change direction with the grid, which shows how much of any spiral's pattern belongs to the layout.

![4K desktop wallpaper of the polar prime plot](/n-prime/atlas/wallpaper_polar_4k.jpg)

**Wallpapers.** `nprime wallpaper polar --preset 4k` (also `1440p`, `8k`, `ultrawide`, `macbook`, `iphone`, `android`, `ipad`, `square`, `instagram`).

![Phone wallpaper of the Sacks spiral](/n-prime/atlas/wallpaper_sacks_iphone.jpg)

## Pilot figures (6 December 2026)

Computed from all 664,579 primes below 10<sup>7</sup> and the first 100 non-trivial zeta zeros.

![Ulam spiral of 1 to 160,801 with Euler's n² + n + 41 on one diagonal: primes in blue, composites as red crosses](/n-prime/fig/ulam.png)

**Figure 1.** Ulam spiral of the integers 1 to 160,801, primes in black. Outputs of Euler's *n*² + *n* + 41 lie on one diagonal: primes in blue, composites as red crosses. The first composite appears at *n* = 40 (1,681 = 41²).

![Cumulative purity of Euler's polynomial for n below 3,000](/n-prime/fig/euler.png)

**Figure 2.** Cumulative purity of Euler's polynomial for *n* < 3,000. Purity falls from 100% to 48.3%, still about eight times the rate expected for a random integer of the same size. Failure mode: impurity.

![Error of x/ln x, Li(x) and Riemann's R(x) against the true prime count up to 10 million](/n-prime/fig/counting.png)

**Figure 3.** Error of three counting approximations up to 10<sup>7</sup>. At *x* = 10<sup>7</sup>, *x*/ln *x* undercounts by 44,158 (6.6%), Li(*x*) overcounts by 338, and Riemann's *R*(*x*) is off by 88 while oscillating in sign. Failure mode: approximation.

![Chebyshev's psi function rebuilt from Riemann's explicit formula with 3, 20 and 100 zeta zeros](/n-prime/fig/explicit.png)

**Figure 4.** Chebyshev's ψ(*x*) rebuilt from Riemann's explicit formula with 3, 20 and 100 zeta zeros. Each zero adds one wave; the staircase sharpens at prime powers, with ringing that never vanishes for a finite number of zeros.

![Primes below 200,000 plotted in polar coordinates (p, p radians)](/n-prime/fig/polar.png)

**Figure 5.** Primes below 200,000 in polar coordinates (*p*, *p* radians). The arms come from residue classes modulo 44 and 710 (hypothesis H3).

![Distribution of gaps between consecutive primes below 10 million, multiples of 6 highlighted](/n-prime/fig/gaps.png)

**Figure 6.** Gaps between consecutive primes below 10<sup>7</sup>, log scale; multiples of 6 in blue. The largest gap in this range is 154.

## Coming next

The full fault atlas (every formula family overlaid on every layout), an interactive gallery, and the full-size videos as downloads. The paper figures are on the [results page](/n-prime/results/).
