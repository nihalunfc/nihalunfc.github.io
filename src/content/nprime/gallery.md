---
title: "Visual gallery"
summary: "Figures from N Prime, starting with the six pilot figures in the proposal: an Ulam spiral with Euler's polynomial, its falling purity, the error of three prime-counting formulas, Riemann's explicit formula, polar primes and prime gaps."
status: In progress
order: 4
date: 2026-12-06T01:28:00-05:00
parts:
  - { name: "Pilot figures (primes below 10 million)", done: true }
  - { name: "Fault atlas: eleven formula families", done: false }
  - { name: "Interactive gallery", done: false }
  - { name: "Wallpapers, GIFs and videos", done: false }
---
Every figure uses one visual grammar: verified primes in neutral ink, primes a formula produces in blue, composites it produces in red, and primes it misses left uncoloured. Each figure can be downloaded as a PNG. Figures are CC BY 4.0: free to use with credit to Nihal Sulaiman, N Prime, nihalsulaiman.com.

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

The fault atlas: every formula family rendered on the same layouts, at up to billions of primes, with an interactive gallery and wallpaper, GIF and video exports.
