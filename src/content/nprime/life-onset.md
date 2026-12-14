---
title: "When does chemistry become biology? The origin of life as a one-nat onset"
summary: "The one-nat emergence test applied, with pass/fail rules fixed in advance, to the two standard routes from chemistry to life: autocatalytic sets (Kauffman, Hordijk–Steel) and copying with an error threshold (Eigen). Copying passes: it becomes emergent exactly where it can keep its sequence. Autocatalytic chemistry passes only if it can ignite; the pre-registered chemistry never did. Where it ignites, the nat sits in the switch from dead to alive, and it appears before the switch, not in the living state. Verdict: partly supported."
status: Live
order: 0.658
theme: emergence
date: 2026-12-14T15:52:00-05:00
updated: 2026-12-14T15:52:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Life-Onset-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Life-Onset-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/LIFE_ONSET_PREREG.md" }
  - { label: "Results and verdict table (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/LIFE_ONSET.md" }
  - { label: "Code: nprime life-onset (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/life_onset.py" }
  - { label: "Every number (JSON)", href: "/n-prime/life-onset/results.json" }
  - { label: "The test being applied: When is something emergent?", href: "/n-prime/emergence-theory/" }
  - { label: "Does the arrow of time emerge in stages?", href: "/n-prime/arrow-stages/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
versions:
  - version: "1.0"
    time: 2026-12-14T15:52:00-05:00
    pdf: /downloads/science/n-prime/Life-Onset-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): pre-registered one-nat test on autocatalytic sets and replicators, exploratory amendment, where the nat lives, time count, decentralised against hub chemistry."
      - "PDF SHA-256 7a9cfb7642227b9f788176315666f7a3a0b807b557cfc00bab24f20701bae793"
      - "Source bundle SHA-256 7518e283f1f0ebfaa9b0d9a7f1b3fc2d3807e03e32335679679d0786cb32e11d"
parts:
  - { name: "Pre-registration (rules fixed before any model was run)", done: true }
  - { name: "Copying with an error threshold (exact quasispecies)", done: true }
  - { name: "Autocatalytic chemistry (binary polymer model, RAF sets, stochastic dynamics)", done: true }
  - { name: "Where the nat lives: before, during and after ignition", done: true }
  - { name: "Time count of living and melting systems", done: true }
  - { name: "Decentralised against hub chemistry (link to the DEAD model)", done: true }
  - { name: "Chemostat chemistry with real concentrations, finite populations, real prebiotic networks", done: false, state: running, note: "Next step: the same test on a continuous-concentration chemistry and on published prebiotic reaction networks" }
---
**Study OL.** Nihal Vellaramkallingal Sulaiman, 14 December 2026. Paper draft v1.0 (5 pages). The rules were [committed](https://github.com/nihalunfc/nprime/blob/main/docs/research/LIFE_ONSET_PREREG.md) at 3:28 PM ET, before any code for this study existed.

**The question.** When does chemistry become biology? The [emergence test](/n-prime/emergence-theory/) calls something emergent when the whole carries at least **one nat** of information that its shuffled parts do not. Here the same test, unchanged, is applied to the two classic routes from chemistry to life.

**The short answer.**

1. **Copying passes.** A molecule that copies itself with errors keeps its sequence only below Eigen's *error threshold*. Past it, the population is exactly what independent letters would give (zero collective information). Just inside it, the kept sequence and its cloud of mutants carry up to **6 nats** beyond their letters. Copying becomes emergent exactly where it can keep its information.
2. **Autocatalytic chemistry passes only if it can ignite.** A random chemistry gets a self-sustaining set (a RAF set) once each molecule speeds up about 1.3 reactions, as Hordijk and Steel found. But a RAF on paper is not a living chemistry. In the chemistry fixed in advance, molecules wash out too fast, the sets never ignite, and none reaches one nat. **This test failed.** With slower outflow (a run fixed before it was made), the same networks ignite, and 64 % of them reach one nat while 92 % of networks without a RAF stay below.
3. **The nat lives in the switch, and it comes first.** Once alive, the molecules are present almost independently: median 0.13 nat. Before ignition, short bursts of catalysis already carry a median **1.08 nats**. One nat appears *before* the chemistry comes alive: an early warning of life, not a property of the living state.
4. **Living things are poor clocks of themselves.** A kept sequence or a living chemistry tells almost no instants apart (time count about 1); a sequence that melts away counts 2 to 4.
5. **Decentralised beats central.** The same self-sustaining set run through one hub catalyst survives the loss of a random molecule less often (90.5 % against 98.8 %) and carries far less collective information (2.9 against 52 nats).

**Verdict of the rules fixed in advance: partly supported.** Copying passed; the autocatalytic chemistry as fixed failed.

## Start here: words used on this page

- **Collective information C (nats):** how far the behaviour of the whole is from what its parts would do if each were shuffled on its own. One nat is the threshold for calling something emergent.
- **RAF set:** a set of molecules and reactions where every reaction is sped up (catalysed) by a member of the set and every member can be built from simple food molecules by reactions of the set. Kauffman's idea of life as collective autocatalysis, made exact by Hordijk and Steel.
- **Catalysis level f:** how many reactions each molecule speeds up, on average.
- **Error threshold:** a copier with sequence length L and advantage σ keeps its sequence only if its error per letter u stays below ln σ / L. ε measures the distance: ε > 0 means it keeps its sequence.
- **Time count N_T:** the number of moments the system's own state tells apart.

## 1. Copying with errors

![Left: collective information against the distance from the error threshold for three sequence lengths; zero past the threshold, a sharp peak above one nat just inside it, falling again deep inside. Middle: the length needed for one nat of difference between twin copy-error rates, against the distance from the threshold, approaching the slope −1 line for strong selection. Right: largest collective information against sequence length; it grows like L for weak selection and levels off near 6 nats for strong selection](/n-prime/life-onset/ol_replicators.png)

The calculation is exact (no sampling): the full law of how many letters differ from the master is computed for sequences up to 2,048 letters. Past the threshold the population is exactly the shuffled law and C is zero to machine precision. Just inside, C rises above one nat. The rules also predicted that the onset would follow the first-order law (length needed ∝ 1/ε); over the pre-registered range it did not (exponents 0.39 to 0.74, **failed**), because the onset there sits at only 8 to 18 letters. Closer to the threshold the exponent is 0.91 and 0.99 for strong selection, as the law says, and 0.77 for weak selection.

## 2. Autocatalytic chemistry

![Left: probability that a random chemistry holds a RAF set against catalysis level, for molecules up to length 6, 8 and 10, counted two ways. Middle: median collective information in the chemistry fixed in advance; it stays far below one nat at every catalysis level. Right: the same networks with slower outflow; collective information passes one nat near the RAF threshold and grows with chemistry size](/n-prime/life-onset/ol_chemistry.png)

Molecules are strings of 0s and 1s up to length n (6, 7, 8), the food is every string of length 1 or 2, and every molecule speeds up random joining and cutting reactions. A reaction fires often when a catalyst is present and rarely otherwise; molecules wash out at a fixed rate δ. The code check fixed in advance compared the RAF threshold with Hordijk and Steel's f ≈ 1.2 and failed as written (2.5), because it counted each direction of a reaction separately; counted their way, the same code gives 1.25 to 1.30.

## 3. Where the nat lives

![Left and middle: number of molecules present over 4,000 steps in two chemistries; a long dead stretch with small bursts, then a jump to hundreds of molecules within about 50 steps. Right: time count of one sequence over 200 generations; about 1 when the sequence is kept, 2 to 4 when it melts](/n-prime/life-onset/ol_traces.png)

Of the 76 chemistries that reached one nat, 66 ignite during the recording: a jump from a handful of molecules to hundreds within about 50 steps. Split at that jump, the living part carries a median 0.13 nat; the dead part before it, with its short bursts of catalysis, carries 1.08. This was not predicted. It says the one-nat test marks the *approach* to life, the moment a chemistry starts to act as one, rather than life once it is running.

## 4. What failed, in one place

- The chemistry fixed in advance never ignited at n = 7 and 8, so no network reached one nat (A2, A3).
- The onset law over the pre-registered range (B2).
- The code check as written, which counted reactions in a different way from the reference (A1).
- With very slow outflow, every chemistry is alive from the start, there is no switch, and nothing emerges.

## 5. Link to the DEAD model

A RAF set has no controller: every member is made and sped up by others. That is the decentralised, self-determining organisation of the DEAD model (decentralised, evolving, adaptive, self-determining), which a parallel study is building. Moving all of a set's catalysis onto one hub molecule keeps the same reactions but makes the chemistry more fragile and almost removes its collective information.

## Prior work

Kauffman (1971, 1986) proposed autocatalytic sets; Hordijk and Steel (2004) and Hordijk, Steel and Kauffman (2012) defined RAF sets and found f ≈ 1 to 2; Mossel and Steel (2005) proved the scaling; Vasas et al. (2012) showed RAFs on paper need not be viable; Eigen (1971) and Eigen and Schuster (1979) found the error threshold; Jain and Krishna (1998) saw autocatalytic sets take over abruptly; Adami (2015) framed the origin of life as information; England (2013) and assembly theory (Marshall et al. 2021, Sharma et al. 2023) give other criteria. The one-nat test, the twin onset rule and the time count are from this project.
