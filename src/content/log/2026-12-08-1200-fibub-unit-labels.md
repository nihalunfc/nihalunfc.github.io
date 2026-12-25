---
time: 2026-12-08T12:00:00-05:00
title: Three unit labels on fibub science tools made explicit
project: fibub tools
status: done
link: https://fibub.com/science/photonic-bands/
repo: https://github.com/nihalunfc/fibub
commit: https://github.com/nihalunfc/fibub/pull/393
tags: [fibub, Research, Quality]
---
Writing articles that reproduce published results with fibub's own tools keeps turning up a particular kind of bug: not wrong arithmetic, but a unit the page knows and the reader does not. Three of those were fixed today. The cell tracker labels every speed and diffusion coefficient with the unit typed beside the frame interval, so that box now says what it sets, and a file that carries its own interval sets the unit to seconds and says so. The photonic band solver uses the photonic-crystal naming where TM means the electric field along the rods, which is the opposite of the names much of the waveguide literature uses, so every menu and legend now also names the field direction, which cannot be misread. The spin-chain solver's switch between spin operators and Pauli matrices is a factor of four on the couplings, and it now prints which convention is in force, including in the downloaded report. No default and no computed number changed; only what the page tells you about them.
