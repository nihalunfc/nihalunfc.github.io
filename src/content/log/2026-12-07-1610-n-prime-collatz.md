---
time: 2026-12-07T16:10:00-05:00
title: "Study C: the Collatz (3x+1) rule as an emergent system"
project: N Prime
status: done
ref: n-prime/collatz
link: https://github.com/nihalunfc/nprime/blob/main/docs/research/COLLATZ.md
tags: [Research, Number theory, Emergence]
---
Gave the Collatz rule a control knob: halve if even, multiply by θ and round up if odd. θ = 3/2 is 3x+1, 5/2 is 5x+1, 7/2 is 7x+1, and the family tips over at θ = 2. Every start below 10⁹ was run to 1, plus 181 rules on both sides of the tipping point and the backwards tree to 10⁸. One coin-flip model predicts the steps below θ = 2 and the escape exponent above it (5x+1: 0.354 measured, 0.349 predicted, the known Kontorovich–Lagarias value). Loops are born at every number 2^(L/a): impossible just above it (proven), and their number grows like 1/distance just below it (measured at five resonances). Tests were committed before each run; five of fourteen failed and are shown as failures. No proof of the conjecture is claimed.
