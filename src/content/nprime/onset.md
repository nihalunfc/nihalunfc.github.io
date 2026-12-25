---
title: "When does a deep sparse network start to learn?"
summary: "A side study grown out of phase 7. A network wired by one sparse graph learns nothing until it is deep enough for the input to reach the read-out, then jumps to 97% in one layer. This page predicts that depth before training from three numbers, explains how high the jump goes, shows that the prime graph's extra layer came from where the inputs sit, and finds where the trainable window closes."
status: In progress
order: 7.55
theme: emergence
date: 2026-12-07T14:25:00-05:00
updated: 2026-12-07T16:00:00-05:00
links:
  - { label: "Paper draft (PDF, v1.0)", href: "/downloads/science/n-prime/Learning-Onset-Paper-v1.0.pdf" }
  - { label: "Code and full write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ONSET.md" }
  - { label: "All numbers (JSON)", href: "/n-prime/onset/results.json" }
  - { label: "Where it started: primes at work, X8", href: "/n-prime/nature/" }
  - { label: "Related: when emergence begins", href: "/n-prime/emergence/" }
parts:
  - { name: "Replicate the X8 jump (3 seeds, every depth)", done: true }
  - { name: "Light-cone law and a formula for the onset depth", done: true }
  - { name: "Sizes, degrees, prime graphs, per-layer wiring, ReLU, biases", done: true }
  - { name: "Six tasks, including single-input and XOR", done: true }
  - { name: "Literature check: what is known, what is new", done: true }
  - { name: "MNIST and CIFAR-10 at full size", done: false, state: limit, note: "The hosts that serve full-size MNIST and CIFAR-10 cannot be reached from the analysis environment, so the test runs on the 8×8 digits instead." }
  - { name: "Explain the one-layer XOR delay", done: true }
  - { name: "Paper draft (arXiv-ready, cs.LG)", done: true }
---
**Side study S1 of N Prime.** Nihal Vellaramkallingal Sulaiman, Independent Researcher. First run, 7 December 2026.

**The question.** In phase 7 (experiment X8 on [Primes in nature](/n-prime/nature/)), a deep network built from one sparse wiring diagram did something striking: it learned **nothing** at 1, 2 or 3 layers, then reached **97%** on handwritten digits at the next layer. Which depth is that, can it be predicted before training, how general is it, and is any of it new?

**The short answer.**

1. The network switches on **exactly** at the number of links between the input neurons and the read-out neurons. Below that depth no signal can arrive, so it can only guess. This part is a simple proof; that the jump happens *at* that depth, not later, is measured.
2. That depth can be **computed from three numbers** (how many neurons, how many links each, how many inputs). The formula was right for 16 of 16 networks.
3. **How high the jump goes** is set by how many input pixels the read-out can see. A plain linear model given only those pixels predicts the accuracy before the deep network is trained.
4. **Unexpected:** the prime graph's one-layer lag in X8 came from **where the inputs were placed**, not from the prime wiring. Placed the same way, the prime graph and a random graph behave the same.
5. **Unexpected:** without bias terms a tanh network **can never learn XOR**, at any depth, for a reason of symmetry.
6. Above the onset there is a **ceiling**: too deep and training breaks, where the established theory of signal propagation says it should.

## Start here: words used on this page

- **Neuron, link:** a network here is a set of neurons; each neuron listens to 6 others (its links) plus itself.
- **Layer:** one round in which every neuron updates from the neurons it listens to. More layers = deeper.
- **Read-out:** the 64 neurons whose values are used to make the final answer.
- **Graph distance:** the fewest links needed to get from one neuron to another.
- **Light cone:** the set of neurons that a signal can have reached after a given number of layers.
- **Expander:** a wiring where every small group of neurons has many links leaving it, so signals spread fast. Random wiring and the LPS prime graphs are expanders. A ring, where each neuron only listens to its neighbours, is not.
- **Labels:** **Proven** = a short argument shows it. **Established** = standard science. **Measured** = computed here and could change with more data. **Hypothesis** = an explanation not yet tested enough.

**Colour key.** Yellow = LPS prime graph, blue = random wiring, green = small-world (a ring with 10% of links moved at random), red = ring lattice (local wiring only).

## 1. The jump, replicated

![Line chart of test accuracy against number of layers. Blue (random wiring) is at the bottom for 1 and 2 layers and jumps to 96% at 3. Yellow (prime graph) jumps at 4 to 97%. Green (small-world) stays at the bottom until 6 layers and jumps to 85% at 7 and 95% at 8. Dotted vertical lines mark the graph distance for each, exactly where each jump happens](/n-prime/onset/s01_onset.jpg)

**What you see.** Accuracy against depth for four wirings of the same 2,184 neurons, three training runs each. Every curve is flat at the bottom, then jumps in a single layer. **Measured:** prime graph 4 layers (97.2 ± 0.2%), random 3 layers (96.4 ± 0.4%), small-world 7 layers (85%, then 95% at 8). The ring would need 343 layers.

**Why it happens (Proven).** Each layer moves information one link further. A read-out neuron 3 links away from every input cannot depend on the picture after 2 layers, so the network gives the same answer for every picture (7.8% correct, every run). This holds with or without bias terms. In graph neural networks this is known as *under-reaching* (Barceló et al. 2020; Alon & Yahav 2021).

## 2. The light cone, and why the jump is sharp

![Line chart: share of read-out neurons that can see any input, against layers. Blue goes 0, 0, 80%, 100%. Yellow 0, 0, 0, 100%. Green 0 until 6 layers, then 91%, then 100%. Red stays at 0](/n-prime/onset/s03_cones.jpg)

**What to notice.** On an expander, once the signal touches the read-out, one more layer floods all of it, because each layer multiplies the reach by about 5. That is why the jump takes one layer. On a ring the reach grows by only 3 neurons on each side per layer.

## 3. Predicting the onset depth from three numbers

![Two panels. Left: measured onset depth against graph distance; all points lie on the diagonal. Right: onset depth against number of neurons, on a log scale, for 4, 6, 10 and 16 links per neuron; crosses (formula) sit on every circle (measurement); yellow stars mark the four prime graphs](/n-prime/onset/s06_size_degree.jpg)

For s inputs scattered over a random network of n neurons with k links each, the input cone after d layers holds about **B_d = s·(1 + k·((k−1)^d − 1)/(k−2))** neurons, and a neuron is still outside it with chance about e^(−B_d/n). The read-out (the m farthest neurons) is first reached at the smallest d where **n·e^(−B_d/n) < m**.

**Measured:** the formula gives the right depth for **16 of 16** networks (512 to 12,180 neurons, 4 to 16 links, four LPS prime graphs), and the trained network switches on at that depth in all 15 that were trained. Doubling the neurons adds a layer only every few doublings: the depth grows like log n / log(k−1).

## 4. Where the inputs sit matters as much as the wiring

![Bar chart. Prime graph with inputs packed in a ball: 97% at 4 layers. Prime graph with scattered inputs: 96% at 3 layers. Random graph with inputs packed in a ball: 52% at 3 layers. Random graph with scattered inputs: 97% at 3 layers](/n-prime/onset/s02_placement.jpg)

**Unexpected (Measured).** In X8 the first 64 neurons of the prime graph were a tight ball, because the graph is built outward from one point. Packed inputs sit far from the far side, hence the extra layer. Scatter them, and the prime graph switches on at 3 layers like random wiring. Pack the inputs of the random graph, and it still switches on at 3 but reaches only **52%**: part of the picture has not arrived yet. So the X8 difference was the placement, and random wiring is, as Friedman's theorem says, nearly as good as a Ramanujan graph.

## 5. How high does the jump go?

![Four panels of accuracy against layers. In each, an orange line (the deep network) and a dashed green line (a linear model given only the pixels the read-out can see), over grey bars showing the share of pixels covered. Ring: covered pixels and accuracy rise slowly; the network stays well below the green line. 2D grid: faster rise. Random wiring with a random read-out: both lines near each other, reaching 98% by 3 layers. Small-world: in between](/n-prime/onset/s04_coverage.jpg)

**Measured.** After the onset, accuracy follows the share of input pixels inside the read-out's cones (grey bars). A simple linear model trained on only those pixels predicts it before the deep network is trained: on random wiring within 0–3 points. On the ring the deep network falls **up to 21 points** below the prediction, on small-world up to 24: the information is there, but it has to squeeze through a few links. That gap is a direct measurement of what graph-learning researchers call *over-squashing* (Alon & Yahav 2021; Topping et al. 2022).

## 6. Six tasks, and the XOR surprise

![Left: accuracy above chance against layers minus the predicted depth, for five tasks (random teacher, only input 0 matters, only input 53 matters, digits, breast cancer); all five jump at zero. Right: XOR of two inputs. Dotted lines with crosses (no bias terms) stay at 50% at every depth. Solid lines (with bias terms) jump to 99% one layer after the dotted vertical line where one neuron first sees both inputs. A dash-dot line shows 100% when both inputs are wired straight to the read-out with biases](/n-prime/onset/s05_tasks.jpg)

**Measured.** On a sparser network (4,096 neurons, 4 links each), each task switches on where the inputs it needs first reach the read-out. If only input 0 matters, the network switches on at 5 layers; if only input 53 matters, at 6. Digits, breast-cancer measurements and a random linear rule: 5 of 5 at the predicted depth.

**Unexpected (Proven).** XOR (is x_i · x_j positive?) never switches on without bias terms, even with both inputs wired straight to the read-out. The reason is symmetry: flip the signs of all inputs and a bias-free tanh network flips the sign of its output, but XOR's answer stays the same. No depth can fix that. The X8 network had no biases, so it could read digits but could never have learned this kind of interaction.

**Measured.** With bias terms, XOR switches on **one layer after** the first read-out neuron can see both inputs (7 → 8 and 5 → 6), although at the earlier depth 22 read-out neurons already see both.

**Why one layer late (Measured, follow-up of the same day).** We trained XOR on 10 pairs of inputs, three runs each, with every other input switched off. At the depth where the two inputs first meet, **10 of 30** runs learned it; one layer later, **24 of 30**. How many read-out neurons see both inputs did not predict which runs worked. What did is how strongly the two inputs reach the meeting neuron before training starts: runs with a strong start succeeded 23 times out of 31, runs with a weak start 3 times out of 16. At the first meeting depth each input arrives along shortest paths only, as a product of many random weights, so the signal is often tiny. One layer later, every route that pauses once at a neuron's self-link also arrives, the signals add up, and the typical strength is about 28 times larger. So the delay is mainly a training bottleneck: with longer training or without the other inputs, the first meeting depth can already work.

## 7. The ceiling: how deep before training breaks?

![Heat map of accuracy for tanh at gains 0.5, 1, 1.5, 2, 3, 4 and ReLU at gains 1, 1.414, 2, against 4, 8, 16 and 32 layers. Gain 1 stays at 96–99% everywhere. Gain 0.5 is 97% to 16 layers and 8% at 32. Gains 2, 3 and 4 fall to 69%, 22% and 11% at 32 layers. ReLU stays between 90% and 98%](/n-prime/onset/s07_depth_window.jpg)

**Measured, consistent with Established theory.** The starting size of the weights (the gain) decides how deep training still works. At the "edge of chaos" (gain 1 for tanh) the network still learns at 32 layers (96%). Smaller weights let the signal fade (8% at 32 layers); larger weights scramble it (11–69% at 32). This is the order-to-chaos picture of Poole et al. (2016) and Schoenholz et al. (2017), here confirmed for sparse wiring.

So a sparse network has a **trainable window**: it opens at the depth set by the wiring (sections 1–3) and closes at a depth set by the starting weights (this section).

## 8. What is known, and what is new

**Known and confirmed here:** a network cannot use information more than its depth away (under-reaching); expander wiring shortens that distance (Prabhu et al., *Deep Expander Networks*, 2018; Kepner & Robinett, *RadiX-Net*, 2019; Deac et al. 2022); narrow paths compress information (over-squashing); cutting every input-to-output path stops training (Tanaka et al. 2020; Devlin & Sanders; Pasande et al. 2026); sparse nets and Ramanujan graphs (Pal et al. 2022; Hoang et al. 2023; Biswas et al. 2024); accuracy changes smoothly with path length and clustering (You et al. 2020); the order-to-chaos depth limit (Poole et al. 2016; Schoenholz et al. 2017).

**Paper.** The results are written up as an arXiv-ready paper: [When does a deep sparse network start to learn?](/downloads/science/n-prime/Learning-Onset-Paper-v1.0.pdf) (draft v1.0, cs.LG; [LaTeX source](/downloads/science/n-prime/Learning-Onset-Paper-v1.0-source.tar.gz)). It is listed on [Publications](/publications/) as a draft; the DOI follows when it is archived.

**Not found in the literature searched (candidate contributions):**

1. A formula for the onset depth from three numbers, right on 16 of 16 networks.
2. Predicting the accuracy after the onset before training, from the pixels the read-out can see, and using the shortfall as a measured over-squashing cost.
3. Input placement as a variable as strong as the wiring, which accounts for the prime graph's lag in X8.
4. The symmetry that forbids XOR in bias-free sparse tanh networks (at most 75% accuracy), and the explanation of the one-layer XOR delay with biases.

**Limits.** Small images (8×8 digits), a small medical dataset and synthetic tasks; at most 12,180 neurons; one training method. Full-size MNIST and CIFAR-10 could not be downloaded in the cloud sandbox and are the first next step.

## Next

- MNIST and CIFAR-10 at full size, to test the formula and the coverage prediction at scale.
- Which input placement opens the window earliest for a given wiring (linked to the layout question H-E1 on [Emergence](/n-prime/emergence/)).
- Pruned real networks: compute the onset depth layer by layer from the pruning mask.
