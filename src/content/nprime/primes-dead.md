---
title: "The primes as a decentralised system"
summary: "Study PD. The sieve of Eratosthenes is a society of local agents: each prime strikes its own multiples and reads no other. Following 2 × 10^8 integers above 10^12 through every sieve depth shows the order is made by the first few agents and dissolved by the rest; the one global correction (e^γ/2) comes from a boundary, not an agent. The gaps pass the one-nat test, but one independent agent read through differences explains the pass exactly. The present is a legal, readable record of the sieve: a few hundred gaps name the prime that struck almost every composite. 10 of 15 registered predictions passed. Paper draft v1.0."
status: Live
order: 0.661
theme: emergence
date: 2026-12-14T16:15:00-05:00
updated: 2026-12-14T16:15:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Primes-DEAD-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Primes-DEAD-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (committed before any run)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PRIMES_DEAD_PREREG.md" }
  - { label: "Write-up and double-check (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/PRIMES_DEAD.md" }
  - { label: "Code: nprime/primes_dead.py (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/primes_dead.py" }
  - { label: "All numbers (JSON)", href: "/n-prime/primes-dead/results.json" }
  - { label: "The DEAD model: local rules without a controller", href: "/n-prime/dead-model/" }
  - { label: "When is something emergent? (one-nat rule)", href: "/n-prime/emergence-theory/" }
  - { label: "Prime-gap entropy limit D (Kerr)", href: "/n-prime/gap-entropy/" }
  - { label: "Why primes resist a formula", href: "/n-prime/resist/" }
parts:
  - { name: "Fifteen predictions registered before any run", done: true }
  - { name: "Order across sieve depth: density, clock, pair order, gap law", done: true }
  - { name: "One-nat test, with the agent-shuffle null", done: true }
  - { name: "Retrodiction: legality, agent phases, which prime struck each composite", done: true }
  - { name: "Who makes the order: primes, Granville, Cramér, Hawkins", done: true }
  - { name: "Independent double-check (gmpy2 primes, separate estimators)", done: true }
  - { name: "Paper draft v1.0", done: true }
  - { name: "Longer blocks, more heights, observers that also use composites (next)", done: false }
versions:
  - version: "1.0"
    time: 2026-12-14T16:15:00-05:00
    pdf: /downloads/science/n-prime/Primes-DEAD-Paper-v1.0.pdf
    changes:
      - "Paper draft v1.0 (Nihal Vellaramkallingal Sulaiman), 6 pages: sieve depth study near 10^12, one-nat test, retrodiction, model comparison; 10 of 15 registered predictions passed."
      - "PDF SHA-256 74c651460d3943a722274ab484d1ccf2c34f04e27aad8285db69b73644b8faa1"
      - "Source bundle SHA-256 fa82f2975e081f650ec2194a8d3b25dc7b460975836b88c8f8d154114fe61a69"
---
**Study PD.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** In the [DEAD model](/n-prime/dead-model/) a system is Decentralised, Evolving, Adaptive and self-Determining: every part acts only on what it can reach, and nothing reads the whole. The sieve of Eratosthenes is the purest example. Each prime p is an agent with one fixed phase, the class 0 mod p, and strikes its own multiples without consulting any other prime. Yet the primes it leaves have famous global regularities. Do the local rules make that order? Is the order *emergent* in the [one-nat sense](/n-prime/emergence-theory/), more than one nat of information beyond the shuffled parts? Where in the sieve does it appear? And how much of the sieve's history can be read back from the gaps it leaves?

**The method.** A window of 2 × 10^8 integers above 10^12 (7,237,499 primes) is followed through every sieve depth z, the state after every prime up to z has struck, from z = 2 to z = √x. Fifteen predictions were written down and committed before any code ran. A check run at 10^9 and an independent recomputation with different code agree.

## 1. Order is made early and dissolved late

![Density, clock and gap-law order across sieve depth](/n-prime/primes-dead/pd1_depth.png)

- **Pair order is a product of local agents.** The chance that n and n + h both survive equals the product of one independent factor per agent (the truncated Hardy–Littlewood singular series), within 0.08 % at every depth. That is a theorem (Chinese remainder theorem), and the data follow it. The pair order is settled by z ≈ 100. Each later agent changes the pair order by about 1/p² but thins the survivors by 1/p: late agents thin the primes without ordering them.
- **The gap law.** The gap distribution is furthest from random at z = 3 (gaps 2, 4, 2, 4, …: 0.2616 nats of order) and loses order at every later depth, ending at 0.0576 nats for the primes on its way to Kerr's limit D = 0.0696 ([prime-gap entropy](/n-prime/gap-entropy/)).
- **The clock.** The prime clock ratio falls monotonically from 1 to 0.7090 and never goes below e^{γ−1}, the value of a maximum-entropy clock. Local agents push the state towards maximum entropy under their own constraints. What order is left is what the first few constraints leave.

**The one global effect no agent makes.** Every agent removes exactly 1/p of its residues, so the survivors should follow Mertens' product. They do, until the sieve is deep. Then they fall below it, following Buchstab's function e^γ ω(u) within 0.01 %, and at depth √x they are 0.8905 = e^γ/2 of the product: the classic discrepancy. It comes from the finite range of the integers (a number below x cannot carry many large prime factors), a **boundary condition**, not any rule.

## 2. The one-nat test, and a trap in it

![Collective information across depth and the agent-shuffle null](/n-prime/primes-dead/pd2_onenat.png)

Coded by size, consecutive prime gaps are nearly independent (0.0034 nats over 8 gaps). Coded by residue mod 6, they pass one nat at block length 5 and carry 2.31 nats over 8 gaps. The registered prediction said they would fail, and it **missed**.

The pass is not collective. The gap class mod 6 is the *difference* of the phase of agent 3 at two neighbouring primes. If those phases were completely independent coin flips, the differences would still carry exactly (k/2 − 1 + 2^−k) ln 2 nats over k gaps, which first passes one nat at k = 5 (proved in the paper). Shuffling agent 3's phases before differencing leaves 2.082 nats, exactly that formula. The genuine excess is 0.230 nats (0.292 at 10^9), the known Lemke Oliver–Soundararajan bias between consecutive primes, and it shrinks with height. The residues of the primes themselves carry only 0.026 nats over eight steps mod 6.

**Lesson for the one-nat test:** shuffling quantities that are built from shared neighbours (like differences) manufactures emergence. The null must shuffle the independent units.

## 3. What the gaps remember

![Reading the sieve's past from the present gaps](/n-prime/primes-dead/pd4_retro.png)

An observer sees only k consecutive gaps, with no address. Each prime in view rules out one candidate phase for every agent q, so the phases can be read back.

- **The present is legal.** Every real window is consistent with the sieve; 99.9 % of windows built from shuffled gaps of the same sizes are impossible. The present is a record that only these local rules could have written.
- **Agents are read faster than chance.** Pinning agent q's phase takes 0.87–1.00 of the coupon-collector time, because consecutive primes avoid repeating residues. Up to agent q ≈ k/ln k is read from k gaps.
- **The history comes back.** Which prime struck each composite is the sieve's history. Eight gaps name it for 75.4 % of composites (agents 2, 3 and 5 strike most numbers); 512 gaps name it for 91.2 %, which is every composite struck by the 25 agents up to 97 that were tracked. Larger agents can only be read back logarithmically in the window. In the reversible automata of the DEAD model, the past comes back inside a light cone that grows in step with the window; in the sieve, the memory of large agents is long but faint.

## 4. Which models make the order

![Models: gap information mod 6, illegal windows, clock](/n-prime/primes-dead/pd5_models.png)

Near 10^7, the primes and Granville's model, which keeps fixed phases for the agents up to 13 and then flips coins, carry the same consecutive-gap information (0.2163 and 0.2166 nats). Cramér's coins and Hawkins' random sieve, whose local agents strike at random places, carry none, and none of their windows is legal. The order is made by a handful of small agents with **fixed phases**.

![Pair order across depth](/n-prime/primes-dead/pd3_pairs.png)

## 5. Verdict

| DEAD letter | The primes |
|---|---|
| Decentralised | Yes, by construction: each agent reads only n mod p. |
| Evolving | Yes, in sieve depth, but towards maximum entropy: the first agents make the order and later ones dissolve it. |
| Adaptive | No: the rules never change. |
| Self-determining | Yes, strictly: every present is a legal output of the local rules and names its makers, small agents first. |

The global order of the primes is an **aggregate of independent agents, not an emergent collective**. Against a null that shuffles the agents, it does not reach one nat at short block lengths. The one effect that no agent makes, e^γ/2, is set by a boundary.

## Registered predictions: 10 of 15 passed

| # | Prediction | Result |
|---|---|---|
| S1 | Density follows a registered Buchstab formula within 1 % | **Failed**: the registered formula had a spurious derivative term (3.7 % off); the plain e^γ ω(u) holds within 0.01 % |
| S2 | Clock 1 → [0.69, 0.73], monotone, above e^{γ−1} | Worked (0.7090) |
| S3 | Pair order = truncated singular series; primes = Hardy–Littlewood | Worked (0.08 %, 0.16 %) |
| S3b | Pair order settled by z = 100 | Worked |
| S4 | Gap-law order peaks at z ≤ 13, ends 0.050–0.065 nats | Worked (z = 3; 0.0576) |
| S5a | One-nat block length never shrinks with depth | **Failed** at z = 2 (all gaps equal, no information at all); holds from z = 3 on |
| S5b | Primes fail one nat at 8 gaps | **Failed** in mod-6 coding (explained by differencing) |
| S5c | Collective information falls with depth | Worked (5.00 → 2.31 nats) |
| S5d | Primes need more than 50 gaps to reach one nat | **Failed** (5 gaps) |
| R1 | Real windows legal; shuffled ones not | Worked (99.9 %) |
| R2 | Phase reading within 20 % of a coupon collector | Worked (0.87–1.00) |
| R3 | Reading horizon about k/ln k | Worked (within 1.41×) |
| R4 | History share 0.80–0.91 at 512 gaps, closed-form law within 0.05 | **Failed**: 0.912, and the closed form undercounted by up to 0.12 |
| M1 | Only fixed-phase models give legal windows | Worked |
| M2 | Granville matches the primes; coins and Hawkins carry nothing | Worked |

**Prior work.** Mertens' theorem; Buchstab (1937); Hardy and Littlewood (1923); Granville (1995) on the e^γ/2 discrepancy; Hawkins (1958); Lemke Oliver and Soundararajan (2016); the gap-entropy limit D was first found by J. C. Kerr (2026). New here: the depth-resolved account, the differencing result for the one-nat test, and the retrodiction measures.
