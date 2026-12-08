---
time: 2026-12-08T09:00:00-05:00
title: An AHP weights tool for fibub, and 26 fixes from a tool audit
project: fibub tools
status: done
link: https://fibub.com/science/ahp-weights/
repo: https://github.com/nihalunfc/fibub
commit: https://github.com/nihalunfc/fibub/pull/389
tags: [fibub, Research, Statistics]
---
Reviewing fibub's own science tools against published papers produced a list of rough edges, and this round closed twenty-six of them. The largest was a gap: nothing on the site computed Analytic Hierarchy Process weights, although AHP papers run to hundreds a year and almost none print their recipe or their consistency ratio. The new tool takes a pairwise comparison matrix, returns the consistency index and ratio against Saaty's random index, and puts all three published weight recipes side by side with a plain verdict on whether the choice of recipe changes the ranking. A sensitivity sweep shows the smallest change to one judgement that flips the winner. The rest of the round tightened physics and maths libraries: cubic anisotropy in the micromagnetics tool, unit converters and a d.c. resistivity for the dielectric-function fitter, a second-order Zeeman coefficient with its unit in the function name, lattice shell enumeration in five dimensions, twelve more named knots, and a step-series bug in the shared figure engine that had been drawing straight lines where steps were asked for.
