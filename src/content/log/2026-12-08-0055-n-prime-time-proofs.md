---
time: 2026-12-08T00:55:00-05:00
title: "Machine-checked: the quantity-of-time laws verified in Lean 4"
project: N Prime
status: done
ref: n-prime/proofs
link: /n-prime/proofs/
repo: https://github.com/nihalunfc/nprime
tags: [Research, Proofs, Time, Entropy]
---
The core laws of the flagship paper "How much time is there?" are now checked by computer in Lean 4 with Mathlib. They are the definition of the quantity of time N_T = e^I, the memory bound N_T ≤ d, the entropic-time law N_T − 1 = S/(k ln x), the classical record law N_T/(N+1) → e^(−h(p)/p), proved as a limit for every 0 < p < 1, and the exact prime-clock identity. Together with the finite bounds added for the predictions note, that makes 73 checked theorems in total. The quantum law 1 + Np and Holevo's bound cannot be stated in Mathlib yet, and the prime limit e^(γ−1) is conditional on Hardy–Littlewood.
