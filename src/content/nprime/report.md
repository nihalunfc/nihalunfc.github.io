---
title: "Progress report"
summary: "Where N Prime stands now: what is done, what is in progress, results so far and what comes next. Readable here and downloadable as a PDF, with every earlier report kept and timestamped."
status: Live
order: 2
date: 2026-12-06T01:36:00-05:00
links:
  - { label: "All report versions", href: "/n-prime/report/#versions" }
  - { label: "Research log", href: "/n-prime/research-log/" }
versions:
  - version: "1"
    time: 2026-12-06T01:36:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Progress-Report-1.pdf
    changes:
      - "First report, at the end of day one: proposal v1.0 issued, site section live, tool build started."
      - "PDF SHA-256 54b1d5d2ea1f348c49120d8a7da9249f348d58bfb0c901d4d29b4251d2a5ee9f"
---
**N Prime progress report 1.** Nihal Sulaiman, Principal Investigator. Status as of 6 December 2026, 1:36 AM Eastern time.

## Summary

N Prime started on 6 December 2026. On day one the research question, the thesis and the methods were set; the formal research proposal (v1.0) was written with seven pre-registered hypotheses and six pilot figures; this section of nihalsulaiman.com went live as the public, timestamped record of the work; and the build of the open tools began. No hypothesis has been tested yet.

## Status by phase

| Phase | Status | Notes |
|---|---|---|
| 0 Proposal | Done | [Proposal v1.0](/n-prime/proposal/) issued 6 Dec 2026, 1:18 AM. Scope uses working defaults until the Principal Investigator confirms them. |
| 1 Foundations | Started | Tool build begun: prime store and sieve, layouts, scoring harness. Target: verified primes to 10<sup>10</sup>. |
| 2 Fault atlas | Not started | Eleven formula families to implement, score and visualise. |
| 3 Tools v1 | Not started | Image, GIF, video and wallpaper export with a light watermark. |
| 4 Paper and site | Site live | The [N Prime section](/n-prime/) is live; the paper comes after the fault atlas. |
| 5 New equations | Not started | Designed from the catalogued faults and released on GitHub. |

## Done so far

- **1:09 AM** Started the study: map as many primes as possible, classify prime equations, compare where each fails and why, and build open tools for images, GIFs, videos and wallpapers.
- **1:11 AM** Set the thesis: visual fault analysis of prime formulas, ending with new equations of my own on GitHub.
- **1:14 AM** Set the methods: mathematics, physics, data analysis, machine learning and AI. Started the tool build.
- **1:18 AM** Issued [proposal v1.0](/n-prime/proposal/) with hypotheses H1 to H7 and six pilot figures.
- **1:28 AM** Published this section on nihalsulaiman.com, with a timestamped [research log](/n-prime/research-log/).
- **1:36 AM** Made the proposal a living, versioned document and started these progress reports.

## Results so far (pilot, primes below 10<sup>7</sup>)

| Quantity | Value |
|---|---|
| Primes below 10<sup>7</sup> | 664,579 |
| First composite from Euler's *n*² + *n* + 41 | *n* = 40 (1,681 = 41²) |
| Purity of Euler's polynomial for *n* < 3,000 | 48.3% |
| Error at 10<sup>7</sup>: *x*/ln *x*, Li(*x*), *R*(*x*) | −44,158, +338, about 88 |
| Largest prime gap below 10<sup>7</sup> | 154 |

These come from the pilot run in the proposal and are shown in the [gallery](/n-prime/gallery/).

## Hypotheses

All seven hypotheses (H1 to H7) were fixed in proposal v1.0 before any full-range data was analysed. None has been tested yet; results will be reported here and on the [results page](/n-prime/results/) as each test is run.

## Open decisions

- Confirm the scope and the working defaults in section 11 of the proposal: prime-related formulas only; primes stored to 10<sup>10</sup>, designed for 10<sup>11</sup>; watermark "N Prime · nihalsulaiman.com"; MIT code and CC BY 4.0 figures; site first, preprint later.

## Next steps

1. Finish the core library: verified primes to 10<sup>10</sup>, checked against published prime counts.
2. Release the first public teaser, the Ulam spiral, through the [tools](/n-prime/tools/).
3. Implement the first formula families on the scoring harness and start the fault atlas.
