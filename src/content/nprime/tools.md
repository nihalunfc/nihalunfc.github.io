---
title: "Tools"
summary: "Open tools to rebuild every N Prime figure on your own computer and export images, GIFs, videos and wallpapers, with a light watermark that never blocks the picture."
status: In progress
order: 5
date: 2026-12-06T01:28:00-05:00
parts:
  - { name: "Core library: prime store, sieve, layouts, scoring harness", done: false }
  - { name: "Command line and Python API", done: false }
  - { name: "Exports: PNG, SVG, GIF, MP4, WebM, wallpapers", done: false }
  - { name: "Local web studio", done: false }
---
The tools are being built now. This page will hold the download, the install command and a guide for each tool as it is released.

## What they will do

- **Map the primes on your own machine.** A fast segmented sieve regenerates the primes locally, up to 10<sup>10</sup> and beyond, so no huge data files need to be downloaded.
- **Draw any layout.** Ulam spiral, Sacks spiral, polar plot, residue grids, number line, prime staircase, gap and error plots.
- **Test any formula.** Overlay a prime formula on a layout and see which primes it finds, which composites it lets through and which primes it misses, with its coverage, purity, cost and accuracy scores.
- **Export.** PNG and SVG up to 8K, GIF, MP4 and WebM, and wallpaper presets for phones and desktops.
- **Light watermark.** "N Prime · nihalsulaiman.com" in one corner at about 1.5% of the image height and low opacity, plus credit in the file metadata. An academic option keeps the credit in metadata only, for figures in papers.

## Front-ends

One core library with a command line, a Python API (used by the paper's notebooks) and, later, a local web studio. Code will be MIT licensed and released on GitHub.
