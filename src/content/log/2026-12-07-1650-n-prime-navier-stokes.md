---
time: 2026-12-07T16:50:00-05:00
title: "N Prime side study: does viscosity stop a blow-up? Navier–Stokes model problems, page and paper draft"
project: N Prime
status: done
ref: n-prime/navier-stokes
link: /n-prime/navier-stokes/
repo: https://github.com/nihalunfc/nprime
tags: [Research, Fluid dynamics, Navier–Stokes, Paper]
---
Tested the standard "viscosity wins if the peak narrows fast enough" rule on three model problems, with and without viscosity. Hou–Luo wall model: viscosity always wins, and slowly (peak spin ∝ ν^−0.185, as the rule predicts). Constantin–Lax–Majda family: the rule fails, blow-up survives viscosity for 0 ≤ a ≤ 0.25 (checked under 16× grid refinement), and the switch follows a clean |a|^−2 law. 3D Taylor–Green vortex: no sign of a singularity. Spectral entropy turned out to be a poor detector of localised collapse (negative result kept). No claim about the Millennium problem. Paper draft on Publications.
