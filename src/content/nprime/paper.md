---
title: "Synthesis paper: where formulas for the primes fail"
summary: "One paper for the whole N Prime study. Every classic prime formula measured on one harness against exact data, a taxonomy of the four ways they fail, the candidate equations N1–N6 with an honest status for each, natural systems shown to be either a sieve or a resonance on the zeta zeros, why primes resist a useful formula, constants and numerology, and Ramanujan's open ends. Prepared for arXiv."
status: In progress
order: 1.5
theme: primes
date: 2026-12-07T13:35:00-05:00
updated: 2026-12-27T16:00:00-05:00
links:
  - { label: "Paper v1.3 (PDF)", href: "/downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.3.pdf" }
  - { label: "Paper source for arXiv (.tar.gz)", href: "/downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.3-source.tar.gz" }
  - { label: "Source in the code repository", href: "https://github.com/nihalunfc/nprime/tree/main/docs/paper/synthesis" }
  - { label: "Research proposal", href: "/n-prime/proposal/" }
versions:
  - version: "1.3"
    time: 2026-12-27T16:00:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.3.pdf
    changes:
      - "Adds one sentence to the abstract saying what “pre-registered” means here: committed to the public repository before the analysis was run, by the same author, not registered with an outside body. Nothing else changes."
      - "PDF SHA-256 9dff5b0e798d14cb47fe32f7d9348f8ce68d556d09350f084ca938bc303023d1"
  - version: "1.2"
    time: 2026-12-07T18:22:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.2.pdf
    changes:
      - "The constant D now cites its proof in the companion paper; the remark on gap ratios beyond 2^64 no longer assumes a bound below 2. Part of the verification pass of 7 December 2026 (see /n-prime/verification/)."
      - "PDF SHA-256 b3ee415ccb8d174ac4b02ab89a866e881e735f4f3fc6c18caf49e047b8e1dac7"
      - "Source bundle SHA-256 653bb7f668f1533a19e4a6b495c4d9061f07d1b96423516323a2c012951a55ad"
  - version: "1.1"
    time: 2026-12-07T13:40:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.1.pdf
    changes:
      - "The gap-information constant D is relabelled Known and credited to J. C. Kerr, The entropy deficit of prime gaps (Zenodo, 5 December 2026), whose κ − ln 2 equals D to 13 digits. Our computation is an independent rediscovery."
      - "PDF SHA-256 b0e56ac89b03ea0e20eb4756c4e258a743c93a776b0acf440cc072e1b4cdc86a"
      - "Source bundle SHA-256 c3141c8884a0b3b371a67d0b303374f377b82d5d9d1a3321576ef52e74a9d518"
  - version: "1.0"
    time: 2026-12-07T13:35:00-05:00
    pdf: /downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.0.pdf
    changes:
      - "Paper v1.0: Where formulas for the primes fail: a computational fault atlas, two natural mechanisms, and the limits of a useful formula (Nihal Vellaramkallingal Sulaiman), 15 pages, 4 figures, 62 references."
      - "PDF SHA-256 7b42f4a170c2d607761ff0d72dd20a72a02832d463155d1dfa0649bd0d61ccb4"
      - "Source bundle SHA-256 1a97d26c285542d6d1d87f9ecdbd02a20f5bdcc9d408059ad447fadb83e874da"
parts:
  - { name: "Fault atlas and taxonomy of failure", done: true }
  - { name: "Candidate equations N1–N6 and the benchmark, each with its status", done: true }
  - { name: "Natural systems: sieve or resonance", done: true }
  - { name: "Why primes resist a useful formula", done: true }
  - { name: "Constants, Ramanujan's open ends, side results", done: true }
  - { name: "arXiv submission (needs an endorser)", done: false, state: waiting, note: "The paper is ready; arXiv needs a first-time author in this category to be endorsed by an established author, and the submission is made from the author's own arXiv account" }
---
**The N Prime study in one paper.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. Version 1.1, 7 December 2026.

- [Read the paper (PDF)](/downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.1.pdf)
- [LaTeX source and figures (arXiv bundle, .tar.gz)](/downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.1-source.tar.gz)
- Earlier version: [v1.0 (PDF)](/downloads/science/n-prime/N-Prime-Synthesis-Paper-v1.0.pdf)
- [Source in the code repository](https://github.com/nihalunfc/nprime/tree/main/docs/paper/synthesis)

## What the paper says

1. **Every classic formula fails in one of four ways.** It produces composites (every polynomial, proven by Goldbach in 1752), it misses almost all primes (Mills, Rowland), it costs more than a sieve (Willans, the 26-variable polynomial of Jones et al.), or it is circular because its constant is the list of primes in disguise (Mills, Fridman et al., and our N4). In short, an exact formula either hides a primality test or hides the list.
2. **The pictures are the sieve.** Ulam diagonals follow the Bateman–Horn constant (r = 0.99989), polar spirals are residue classes, and the prime gaps show no hidden low-dimensional manifold. The only "manifold" the primes live on is the residue torus.
3. **Six candidate equations, with an honest status.** N1, N2 and N3 rediscover known mathematics. N5 uses a known method with a new coefficient. N4 (a gap-coded constant that needs 2.4 to 2.8 times fewer digits than the 2019 constant of Fridman et al.) and the normalisation of N6 were not found in the literature we searched. Pure machine learning cannot extrapolate the primes on held-out ranges.
4. **Nature uses two mechanisms.** Cicadas, clocks, wave interference and crystals are sieves (a rhythm that crosses out multiples). Quantum-chaos spectra are a resonance on the zeta zeros (the zeros act like the notes of a drum). Each has a measured size where it breaks. A spectrum with the right statistics but the wrong positions finds nothing.
5. **Why no useful formula is known.** Primes are defined by multiplication but counted by addition, and the two barely talk. Every simple kind of formula meets a proven wall (polynomials, automata, the parity barrier of sieves, weak circuits). Whether a fast formula exists is open in both directions.

## Labels

Every statement carries a label: **Proven** (published theorem), **Exact** (exact computation), **Empirical** (measured or fitted), **Known** (already in the literature; replicated here) or **Candidate** (not found in the literature searched; needs a specialist check). Most of the paper is Known, and it says so line by line.

## Submission

Suggested arXiv categories: math.NT (primary), with a cross-list to math.HO. arXiv asks first-time submitters for an endorsement from an established author in the category.
