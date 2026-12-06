---
title: "Results"
summary: "The scored comparison of prime formulas and the tests of the seven pre-registered hypotheses, published here as they come in."
status: Planned
order: 6
date: 2026-12-06T01:28:00-05:00
parts:
  - { name: "Pilot results (below 10 million)", done: true }
  - { name: "Comparison table of formula families", done: false }
  - { name: "Hypothesis tests H1 to H5", done: false }
  - { name: "Machine-learning benchmark (H6)", done: false }
  - { name: "Paper", done: false }
---
Results will appear here as each analysis is run on the verified data. Every number will come from a real run, with the code and recipe that produced it.

## Pilot results (6 December 2026)

From all primes below 10<sup>7</sup>:

| Quantity | Value |
|---|---|
| Primes below 10<sup>7</sup> | 664,579 |
| First composite from Euler's *n*² + *n* + 41 | *n* = 40 (1,681 = 41²) |
| Purity of Euler's polynomial for *n* < 3,000 | 48.3% |
| Error of *x*/ln *x* at 10<sup>7</sup> | −44,158 |
| Error of Li(*x*) at 10<sup>7</sup> | +338 |
| Error of Riemann's *R*(*x*) at 10<sup>7</sup> | about 88 |
| Largest prime gap below 10<sup>7</sup> | 154 |

## Planned

- The comparison table: eleven formula families scored on coverage, purity, cost and accuracy.
- Tests of hypotheses H1 to H5, with test statistics, thresholds and multiple-comparison correction as fixed in the [proposal](/n-prime/proposal/).
- The machine-learning learnability benchmark (H6).
- The paper, published here first, then as a preprint.
