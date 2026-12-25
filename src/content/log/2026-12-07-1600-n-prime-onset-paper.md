---
time: 2026-12-07T16:00:00-05:00
title: "Learning onset: the XOR delay explained, and a paper draft"
project: N Prime
status: done
ref: n-prime/onset
link: /n-prime/onset/
tags: [Research, Machine learning, Paper]
---
Follow-up to side study S1. Why does a network with bias terms learn XOR one layer after the two inputs first meet? Tested on 10 input pairs with 3 runs each: 10 of 30 runs learn it at the first meeting depth, 24 of 30 one layer later. The number of neurons that see both inputs does not predict success; how strongly the two inputs reach the meeting neuron before training does (23 of 31 strong starts succeed, 3 of 16 weak ones). One layer later, routes that pause at a self-link add up and the signal is about 28 times stronger. The whole study is now an arXiv-ready paper draft (cs.LG), listed on Publications as "Preprint draft · DOI pending".
