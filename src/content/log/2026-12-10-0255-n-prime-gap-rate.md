---
time: 2026-12-10T02:55:00-05:00
title: "Prime-gap entropy: how fast the limit D is approached, proved"
project: N Prime
status: done
ref: n-prime/gap-entropy
link: /n-prime/gap-entropy/
tags: [Research, Paper, Number theory]
---
Version 1.1 of the prime-gap entropy paper (companion to J. C. Kerr) proves how quickly the Hardy–Littlewood model approaches the limit D: the distance is [ℓ ln ℓ + c₁ℓ + ln(4π) ln ℓ + c₀ + O(1/ℓ)]/(2L) with ℓ = ln(L/2), c₁ = γ − 2 − ln 2 − D and c₀ in closed form, so it shrinks like ln L · ln ln L/(2L). The earlier fitted slope 0.537 turns out to be the average of a slope that grows like ½ ln ln L. The same expansion holds for the primes up to the constant term under a quantitative Hardy–Littlewood hypothesis, and in Kerr's normalisation the model must return to κ from below. Checked against the exact model to L = 2 × 10⁶; the elementary steps are machine-checked in Lean 4. Paper v1.1 is on Publications.
