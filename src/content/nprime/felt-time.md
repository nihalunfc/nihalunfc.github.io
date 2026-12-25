---
title: "Does felt time count instants? A pre-registered test with human duration judgements"
summary: "If the length of an interval as we feel it were the number of moments we can tell apart in it, a stream of pictures should feel longer than one still picture over the same clock time. Tested on open data from 23 people who judged yoked blocks of one picture, a watched picture stream and a self-scrolled stream: the opposite happened. Twelve distinct pictures felt 22% shorter than one picture (22 of 23 people), scrolling felt shorter still, and memory for the pictures was better, not worse. Felt time is not the time count; it behaves as if moments spent on content are taken from moments spent on time."
status: Live
order: 0.608
theme: time
date: 2026-12-14T15:45:00-05:00
updated: 2026-12-14T15:45:00-05:00
links:
  - { label: "Paper v1.0, draft (PDF)", href: "/downloads/science/n-prime/Felt-Time-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Felt-Time-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/FELT_TIME_PREREG.md" }
  - { label: "Full results and limits (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/FELT_TIME.md" }
  - { label: "Every number (JSON)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/results/FT_felt_time.json" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
  - { label: "Brain time count vs entropy production", href: "/n-prime/time-dissipation/" }
parts:
  - { name: "Pre-registration committed before any outcome was opened (3:35 PM ET)", done: true }
  - { name: "Exact time count of each picture stream", done: true }
  - { name: "Five registered tests on 23 people, 799 blocks", done: true }
  - { name: "Post-diction on a working-memory timing data set", done: true }
  - { name: "Retrospective judgements (storage version of the idea)", done: false }
---
**Study FT.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** The flagship paper [How much time is there?](/n-prime/quantity-of-time/) counts the time held by a system as N_T, the number of instants its state can tell apart. Is the time we *feel* the same kind of count? If so, an interval full of distinct things should feel longer than an empty one of the same clock length. Ornstein's storage-size model (1969) and the network model of Roseboom and colleagues (Nature Communications, 2019), which accumulates salient changes in what is seen, both point that way.

**The short answer: no, it goes the other way.**

1. **A stream of pictures feels shorter than one picture.** Over exactly the same clock time, watching about twelve distinct pictures felt 22% shorter than looking at one picture. This held for 22 of 23 people.
2. **Scrolling feels shorter still**, by another 7%, although the pictures and their timing were identical to watching.
3. **Memory does not rescue the idea.** People recognised the pictures slightly *better* after scrolling, and those whose eyes made the most extra fixations while scrolling lost the most felt time.
4. **A simple law fits all 799 judgements** (found after the registered tests, so it is labelled post hoc): felt duration ∝ T^0.96 · N^−0.11, about 11% less felt time per nat of the stream's time count.

## Start here: words used on this page

- **N_T, the time count:** how many separate moments a stream lets one tell apart. For a picture stream it is exact: e raised to the entropy of the share of time each picture was on screen. One picture: N = 1. Twelve pictures shown equally long: N = 12.
- **Yoked blocks:** three blocks with the same clock duration and the same picture schedule: one picture held still, a stream that plays by itself (watching), and the same stream advanced by the viewer (scrolling).
- **Prospective judgement:** the person knows they will be asked how long it lasted. All judgements here are of this kind.
- **Pre-registered:** the hypotheses and pass/fail rules were committed to GitHub with a timestamp before the outcomes were opened.

## 1. One picture feels longest

![Per-person ratios of felt duration between yoked blocks of the same clock time; almost all points lie below 1](/n-prime/felt-time/ft1_ratios.jpg)

**What you see.** Each column is one person. Blue: watching the stream divided by one picture. Orange: scrolling divided by one picture. Green: scrolling divided by watching. Below 1 means the first felt shorter.

**What to notice.** Nearly every point lies below the line. The registered prediction was the opposite (above 1).

## 2. More distinct moments, less time felt

![Felt over clock duration against the time count of the picture stream for all blocks, with a gently falling fitted line](/n-prime/felt-time/ft2_count_law.jpg)

**How to read it.** Each dot is one block. Left: one picture (N = 1). Right: streams of 9, 12 and 18 pictures (N about 8 to 18). The line is the fit N^−0.11.

## 3. Memory and eye movements point the wrong way too

![Two scatter plots: scrolling-over-watching felt ratio against change in fixation count (falling) and change in recognition (no clear trend)](/n-prime/felt-time/ft3_retained.jpg)

If felt time counted the moments a person actually took in, scrolling should have been remembered worse. It was remembered slightly better (91% against 88%), and people whose fixations rose most while scrolling compressed time most (ρ = −0.53; the registered sign was positive).

## 4. A second data set: holding things in mind

![Bar chart: change of reproduced duration per extra colour held in working memory, by where the load falls; negative during encoding, positive during reproduction](/n-prime/felt-time/ft4_load.jpg)

In an open study of duration reproduction, people held 1, 3 or 5 colours in mind. Load while the interval ran made it feel shorter; load while reproducing it made people hold the key longer. The result was already in that study's abstract, so it counts only as a consistency check, not a test.

## Registered results

| | Registered test | Result | Verdict |
|---|---|---|---|
| H1 | Stream feels longer than one picture | 0.78 watching, 0.73 scrolling; 1 of 23 positive | **failed** (reverse) |
| H2 | More picture count, longer, within streams | two people's block lengths and counts too entangled; rule says undecidable; estimates −0.24 and −0.01 | limit |
| H3 | Same count, so scrolling = watching | 0.93, p = 0.005 (answer known from the source title) | **failed** |
| H4 | Rescue by moments retained (memory, fixations) | recognition better when scrolling; fixation link reversed | **failed** |
| H5 | Felt time grows like N^β with 0 < β < 1 | β = −0.10 [−0.14, −0.07] | **failed** |
| C1 | Working-memory post-diction | signs as expected (−0.45% and +1.07% per item) | consistent |

## What it means

The idea that felt duration *is* the time count of the experienced stream is rejected for judgements made while knowing the question is coming. So is the version that counts only the moments kept in memory.

**A speculative reading** (post hoc, not tested): a budget. The mind tells apart a roughly fixed number of moments per second; moments spent on content are not spent on time. Felt duration then counts only the time-watching moments, ln E ≈ ln T − β ln N_content, with β near 0.1 per nat here. In this reading the physical count N_T is the whole budget and felt time is one account in it. This is the attentional-gate model of time perception (Zakay and Block) written in nats; its only new claim is that the price is set by the stream's count, which a future experiment could test by changing the count at fixed effort.

## Limits

- All judgements were prospective. Judgements made in hindsight, where storage models are strongest, were not available, so the storage version of the idea is **untested**, not refuted.
- The human data of Roseboom and colleagues and the later fMRI study by Sherman and colleagues are hosted where this study's computers could not reach.
- One memory probe per block; eye fixations per condition, not per block; the count uses whole pictures, not what was seen inside them.

**Data and credit.** Picture-stream data: Qu, Zinchenko, Chen and Shi, "The attentional thief" (open data, CC BY 4.0). Working-memory data: Zang, Wu, Zhu, Allenmark, Müller, Glasauer and Shi. Prior ideas: Ornstein (1969), Roseboom et al. (2019), Zakay and Block (1997), Block, Hancock and Zakay (2010). The time count follows Monti and ten Wolde (2016).
