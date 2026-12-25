---
title: "Do abilities in AI models switch on at one nat?"
summary: "The one-nat emergence test applied, with pass/fail rules fixed in advance, to 'emergent abilities' of neural networks: small transformers trained from scratch, the public BIG-bench logs of the BIG-G models (2m to 128b) and the Pythia training curves. The parts are the pieces of one answer, and the shuffled-parts null is exactly the claim that emergent abilities are an artefact of exact-match scoring. Sharp switches in exact match came with independent parts; one nat appeared only where one choice set the whole answer, such as copying a listed candidate. Verdict: not supported."
status: Live
order: 0.662
theme: emergence
date: 2026-12-14T17:02:00-05:00
updated: 2026-12-14T17:02:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/AI-Onset-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/AI-Onset-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/AI_ONSET_PREREG.md" }
  - { label: "Results and verdict table (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/AI_ONSET.md" }
  - { label: "Code: nprime ai-onset (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/ai_onset.py" }
  - { label: "Every number (JSON)", href: "/n-prime/ai-onset/results.json" }
  - { label: "The test being applied: When is something emergent?", href: "/n-prime/emergence-theory/" }
  - { label: "When does chemistry become biology?", href: "/n-prime/life-onset/" }
  - { label: "Learning onset in sparse networks", href: "/n-prime/onset/" }
versions:
  - version: "1.0"
    time: 2026-12-14T17:02:00-05:00
    pdf: /downloads/science/n-prime/AI-Onset-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman): pre-registered one-nat test on own transformers, BIG-bench BIG-G logs and Pythia curves; ceiling proposition; positive control."
      - "PDF SHA-256 3e51dce0b3c6b68e8172dcfe34bb47ddaf9f371ef39d41c17558aadb3c986ece"
      - "Source bundle SHA-256 259b7c43cc6dcbcbb31cc974f792c4eb2473259f95878ed06e741d26b9803dfb"
parts:
  - { name: "Pre-registration (rules fixed before any model was trained or any log read)", done: true }
  - { name: "Own transformers: addition, modular addition with bit heads, induction copying", done: true }
  - { name: "Positive control: copying one of two strings", done: true }
  - { name: "BIG-bench per-item logs of the BIG-G models, 2m to 128b", done: true }
  - { name: "Pythia training curves (aggregate scores)", done: true }
  - { name: "Per-item outputs of open language models on natural-language tasks", done: false, state: limit, note: "Per-item evaluation outputs of open checkpoints are hosted on a server this analysis cannot reach" }
---
**Study AI1.** Nihal Vellaramkallingal Sulaiman, 14 December 2026. Paper draft v1.0 (6 pages). The rules were [committed](https://github.com/nihalunfc/nprime/blob/main/docs/research/AI_ONSET_PREREG.md) at 4:00 PM ET, before any model was trained or any per-item log was read.

**The question.** Large language models were said to show *emergent abilities*: near chance up to some size, then a sudden jump. A well-known reply (Schaeffer, Miranda and Koyejo, 2023) is that the jump is made by the scoring. If each digit of an answer gets better smoothly and on its own, "all digits right" is a product of smooth curves and looks like a switch. The [emergence test](/n-prime/emergence-theory/) of this project settles which case holds without choosing a score. The parts are the pieces of one answer. The test asks whether the count of right pieces carries at least **one nat** more than it would if each piece were right on its own. That "on its own" case is exactly the artefact claim.

**The short answer.**

1. **Sharp switches, independent parts.** Small transformers trained from scratch on 3-digit addition, on addition modulo 97 with one output per bit, and on copying a repeated sequence (the induction-head task) all switch on sharply. Copying goes from 0 to 99 % right in about 40 training steps. Yet the pieces of their answers never act together. The largest collective information is **0.007, 0.22 and 0.001 nats**, and "all right" equals the product of the per-piece accuracies to within 0.014 (addition) and 0.004 (copying). The artefact reading holds in every run that learned its task.
2. **One nat appears in a large model, and it is copying.** In the public BIG-bench logs, the BIG-G models jump at **244 million parameters**: exact match rises from about 2 % to 20 to 50 %, and collective information jumps past one nat in the same step, up to 3.9 nats. The prompts of this task list candidate answers, and from that size on the models copy them. At 1 billion parameters 62 % of answers are the first listed choice, and from 2 billion on more than 90 % are some listed choice. When the right answer is not listed first, the models get it right at most 20 % of the time. The one-nat jump is the switch to copying a whole listed answer, not the arrival of arithmetic.
3. **The measure does see real coupling.** A network that must copy one of two strings, and has not yet learned which, commits to one string per question. It carries **1.57 nats** when its own answers are fed back. Scored the usual way (each piece given the true earlier pieces) it shows none, because the first true piece gives the choice away.
4. **One nat needs at least three pieces, and only during the switch.** Proven: with L yes/no pieces, collective information is at most (L − 1) ln 2, reached only when all pieces are right or wrong together, half the time. A one- or two-piece answer can never pass one nat. Even a perfectly coupled ability loses its nat once it is fully learned. All 7 BIG-bench sub-tasks that failed the rule have at most three pieces.
5. **Pythia rises smoothly with loss.** Across 16 Pythia models and their training checkpoints, LAMBADA accuracy is one smooth function of the per-token loss (R² = 0.9985). The largest jumps in the training curves sit between steps 1,000 and 3,000 in every model size, a jump in training time rather than in scale.

**Verdict of the rules fixed in advance: not supported.** Abilities in these models do not switch on at one nat. One nat in an answer marks a single choice behind its pieces, not the arrival of a skill.

## Start here: words used on this page

- **Collective information C (nats):** how far the count of right pieces is from what it would be if each piece were right on its own, with its own accuracy. One nat is the threshold for calling something emergent.
- **Exact match:** the share of questions where every piece of the answer is right.
- **Parts (L):** the pieces of one answer: digits of a sum, bits of a number, copied tokens, characters of a generated answer.
- **Teacher forcing:** scoring each piece of an answer with the true earlier pieces given, the usual way token accuracy is measured.
- **Induction head:** a small circuit in transformers that finds an earlier copy of the current token and predicts what came next.

## 1. Own models

![Top row: exact match during training for addition, modular addition with bit outputs, induction copying and the copy-A-or-B control; a dashed line for the independent-pieces prediction lies on top of the measured curve. Bottom row: collective information stays near zero in the first three tasks through sharp switches; in the control it is zero when scored with teacher forcing and about 1.5 nats when the network's own answers are fed back](/n-prime/ai-onset/ai1_own_models.png)

Eighteen runs on a CPU: addition at three widths and three seeds, modular addition and copying at three seeds, and the two-string control at three seeds. One addition run (width 32, seed 2) did not learn its task in 4,000 steps. Modular addition with one output per bit generalised together with its training accuracy and levelled at 85 to 93 % right, without the long delay of classic grokking. There, "all bits right" ran up to 0.15 above the independent-bits prediction: a weak coupling, far below one nat.

## 2. BIG-bench: the 244 m switch

![Left: collective information against model size for 20 arithmetic sub-tasks, coloured by answer length; near zero up to 125 million parameters, then above one nat for long answers from 244 million. Middle: exact match, jumping at the same size. Right: share of answers that are the first listed choice, any listed choice, and exact match when the right answer is not listed first](/n-prime/ai-onset/ai1_bigbench.png)

The logs hold every generated answer of the twelve dense BIG-G models (2 million to 128 billion parameters) on 20 arithmetic sub-tasks, 51 questions each. The test, as fixed in advance, asked for one nat next to each sub-task's 50 % crossing: it held in 5 of 12 and **failed**. All five passes are answers of four or more characters.

## 3. The ceiling and Pythia

![Left: largest collective information against the number of pieces per answer, under the proven ceiling (L − 1) ln 2; BIG-bench sub-tasks reach roughly half of it, own models sit at zero. Right: LAMBADA accuracy of 16 Pythia models at every checkpoint falls on one smooth curve against per-token loss](/n-prime/ai-onset/ai1_ceiling.png)

![Left: LAMBADA accuracy against the log of perplexity for all Pythia models and checkpoints, on one logistic curve. Right: accuracy on nine benchmarks against training compute](/n-prime/ai-onset/ai1_pythia.png)

The Pythia files on GitHub hold only total scores, so collective information cannot be computed there. They test the other half of the critique. LAMBADA passed (one smooth curve, R² = 0.9985). One smooth curve in training compute fitted only 4 of 9 tasks (**failed**). The misfit comes from models of different size reaching the same compute at different accuracy, not from jumps with size.

## 4. What failed, in one place

- One nat in own models: addition 0 of 8 runs, modular addition 0 of 3, copying 0 of 3.
- One nat at BIG-bench crossings: 5 of 12 sub-tasks.
- One smooth Pythia curve in compute: 4 of 9 tasks.
- The control as first written, scored with teacher forcing, could not show coupling. Its scoring was changed in a dated note before its results were seen.
- One addition run did not learn.

## 5. Double-check

A second, independent program (law of the count by listing every pattern of right and wrong pieces, its own parser and its own shuffles) reproduces all 240 BIG-bench cells within 0.022 nat, and every exact match and copy share exactly. Three own-model runs trained again from scratch reproduce every number at all 353 evaluations exactly.

## Prior work

Wei et al. (2022) and Ganguli et al. (2022) reported emergent abilities; Srivastava et al. (2022) built BIG-bench; Schaeffer, Miranda and Koyejo (2023) argued that the sharpness comes from the metric; Biderman et al. (2023) released Pythia; Power et al. (2022) found grokking; Olsson et al. (2022) described induction heads. The one-nat test, the ceiling proposition and the copying finding are from this project.
