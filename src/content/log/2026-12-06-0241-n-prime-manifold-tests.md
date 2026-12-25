---
time: 2026-12-06T02:41:00-05:00
title: Tested whether prime gaps live on a hidden 3D or folded manifold. They don't; the only folds are arithmetic
project: N Prime
status: done
ref: n-prime/3d
link: /n-prime/3d/#is-there-a-hidden-manifold-the-tests
tags: [Research, Data analysis, Topology]
---
I ran four manifold tests on all 964,787 primes between 10<sup>9</sup> and 10<sup>9</sup> + 2·10<sup>7</sup>: correlation dimension, nonlinear prediction, persistent homology and TwoNN intrinsic dimension, each against shuffled gaps. Dimension kept growing with the embedding, as it does for shuffled gaps, and the next gap could not be predicted (ρ ≤ 0.016). So there is no low-dimensional manifold. Two exact structures did show up. Consecutive gaps are never both ≡ 2 or both ≡ 4 (mod 6) after (3, 5, 7), so gap triples lie on a sub-lattice. And on the residue torus ℤ/5 × ℤ/6 × ℤ/7, primes fill the 48 coprime cells more evenly than random placement would (spread 0.31% at 10<sup>8</sup>). Code: `nprime manifolds`.
