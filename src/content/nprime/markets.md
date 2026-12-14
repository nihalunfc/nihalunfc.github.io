---
title: "Central control and local rules in real markets"
summary: "Study MK1. Currency pegs against free floats (55 years of Federal Reserve exchange rates), issuer-backed against protocol-backed stablecoins, and the local difficulty rules of proof-of-work chains, as natural experiments in central versus decentralised adaptation. A peg stores adjustment and releases it at once when it breaks; a controller with reserves recovers faster when a shock hits everyone; a protocol-backed stablecoin is looser and inherits its collateral's failures; a local rule's memory equals its own window. 6 of 16 registered predictions passed. Paper draft v1.0."
status: Live
order: 0.661
theme: emergence
date: 2026-12-14T15:58:00-05:00
updated: 2026-12-14T15:58:00-05:00
links:
  - { label: "Paper draft v1.0 (PDF)", href: "/downloads/science/n-prime/Markets-Paper-v1.0.pdf" }
  - { label: "Paper source (.tar.gz)", href: "/downloads/science/n-prime/Markets-Paper-v1.0-source.tar.gz" }
  - { label: "Pre-registration (committed before any analysis)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MARKETS_PREREG.md" }
  - { label: "Code and write-up (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MARKETS.md" }
  - { label: "Summary of every test (JSON)", href: "/n-prime/markets/summary.json" }
  - { label: "All numbers (JSON)", href: "/n-prime/markets/results.json" }
  - { label: "The DEAD model: local rules without a controller", href: "/n-prime/dead-model/" }
  - { label: "When is something emergent?", href: "/n-prime/emergence-theory/" }
parts:
  - { name: "Pre-registration committed before any analysis (16 predictions)", done: true }
  - { name: "Currency pegs and free floats, Federal Reserve H.10, 1971–2026", done: true }
  - { name: "Stablecoins: USDT, USDC and DAI, 2019–2026", done: true }
  - { name: "Proof-of-work difficulty rules: BTC, LTC, DOGE, BCH", done: true }
  - { name: "Collective information (one-nat test) and time count of recoveries", done: true }
  - { name: "Paper draft v1.0", done: true }
  - { name: "Intraday data: exchange outages, order books, internet routing, grid frequency", done: false, state: limit, note: "Minute-level exchange data, BGP routing archives and grid-frequency records are served from hosts this analysis cannot reach" }
---
**Study MK1.** Nihal Vellaramkallingal Sulaiman, 14 December 2026.

**The question.** The same kind of price can be steered by one controller (a central bank holding a peg, a company redeeming a stablecoin) or left to many local actors (a free float, an on-chain protocol, miners following a shared rule). How do the two adapt to shocks? The [DEAD model](/n-prime/dead-model/) answered this in simulation: local rules beat a hub because the hub's messages are slow, and the hub wins only when the change is mostly global. Here the comparison is made on real public data, with sixteen predictions registered before any analysis.

**The short answer.**

1. **A peg stores adjustment and releases it at once.** In 8 of 11 pegs that ended, the move over the next 20 trading days was 1.1 to 6.5 times the 99th percentile of free-float moves (Mexico 1994 51 %, Korea 1997 55 %, Brazil 1999 54 %, Thailand 1997 27 %, EUR/CHF 2015 21 %). Over a peg's life, 58 % of the variance sits in 1 % of the days, against 16 % for free floats. Exits that the controller chose (Malaysia and China 2005, China 2015) did not jump.
2. **A controller helps when everyone is hit.** After Lehman (2008) and March 2020, managed currencies had smaller volatility peaks and recovered faster than free floats (10 against 43 trading days; 16 against 19). This reversed the registered prediction, and it is what the simulation predicts for a mostly global shock.
3. **A protocol-backed stablecoin is looser and shares its collateral's fate.** DAI sat 4 to 11 times further from $1 on an average day than USDT and USDC, and in March 2023 it fell 3.4 % when its USDC collateral fell 3.0 %. Its depeg episodes were not longer.
4. **A local rule's memory is its own window.** When Bitcoin mining left China in 2021, the block rate fell 41 %; the difficulty rule restored it 12 days after the low. With Poisson counting noise removed (a check made after the registered test failed), the memory of block-rate deviations is 14.6 days for Bitcoin and 3.2 days for Litecoin, against rule windows of 14 and 3.5 days.
5. **Control removes shared movement.** Managed currencies carry less collective information than free floats in 85–92 % of yearly windows. But market baskets reach one nat only under the Gaussian grade (about 70 % of windows), not under the registered estimator, and a recovery's time count did not grow with its length.

## Start here: words used on this page

- **Peg:** a central bank holds its currency at a set rate (or band) against another currency. A **free float** lets the market set the rate every day.
- **Stablecoin:** a crypto token meant to stay at $1. **USDT** and **USDC** are redeemed by a company that holds reserves; **DAI** is created by a smart contract against deposited collateral, with no issuer.
- **Difficulty rule:** in proof-of-work chains, every node uses the same rule to make blocks harder or easier so that they keep arriving at a target rate (Bitcoin: one block per 10 minutes, retargeted every 2016 blocks).
- **Collective information C (nats):** how much the basket's total tells beyond what its members would give if they moved independently (each member's history shifted at random). One nat or more is the emergence threshold.
- **Time count N_T:** how many stretches of a recovery its daily state can tell apart.

## 1. Pegs against free floats

![Left: move from the last controlled close around five forced exits. Right: share of variance in the top 1 % of days, pegs against the float median](/n-prime/markets/mk1_pegs.jpg)

| peg | move in 20 days | × float 99th pct | top-1 % share |
|---|---|---|---|
| Mexico 1994 | 51.5 % | 6.1 | 0.56 |
| Thailand 1997 | 27.4 % | 3.3 | 0.58 |
| Korea 1997 | 54.5 % | 6.5 | 0.77 |
| Brazil 1999 | 53.6 % | 6.4 | 0.67 |
| Malaysia 2005 | 1.4 % | 0.2 | 0.63 |
| China 2005 | 2.2 % | 0.3 | 0.87 |
| China 2015 | 3.2 % | 0.4 | 0.34 |
| EUR/CHF 2015 | 20.6 % | 2.4 | 0.79 |
| UK 1992 | 10.2 % | 1.2 | 0.13 |
| Sweden 1992 | 12.2 % | 1.5 | 0.19 |
| Norway 1992 | 9.2 % | 1.1 | 0.18 |

The registered test that a peg keeps the dollar rate below a third of float volatility passed only for Malaysia and China (3 of 11). The 1990–92 European pegs were pegs to the ECU, so against the dollar they moved like floats.

![Volatility peak against half-life after the 2008 and 2020 shocks](/n-prime/markets/mk1_shocks.jpg)

## 2. Stablecoins

![Daily deviation from $1 of USDT, USDC and DAI](/n-prime/markets/mk1_stable.jpg)

Mean distance from $1: DAI 0.200 %, USDT 0.054 %, USDC 0.018 %. On Black Thursday (March 2020) DAI went to +6.4 %, but USDT also moved 1.02 %, just over the registered 1 % line. DAI's 2025 episodes come after most DAI had moved to a successor token, so thin trading may explain part of them.

## 3. A local rule: proof-of-work difficulty

![Bitcoin's block count through the 2021 relocation, and the corrected memory against the rule window](/n-prime/markets/mk1_blocks.jpg)

The registered memory test on raw daily counts failed (Bitcoin 1.4 days, Litecoin 1.5, Dogecoin 2.2, Bitcoin Cash 0.4), because counting noise is half of the daily variance. Dogecoin, which retargets every block, has *less* day-to-day variation than counting noise alone would give.

## 4. Collective information

![Collective information of currency and crypto baskets, and managed against free-floating currencies](/n-prime/markets/mk1_collective.jpg)

## Scorecard: 6 of 16 passed

| test | result | verdict |
|---|---|---|
| F1 forced exits jump beyond float tails | 8 of 11 | pass |
| F2 pegs concentrate variance | 3.7× | pass |
| F3 pegs keep the dollar rate calm | 3 of 11 | fail |
| F4 floats recover no slower after common shocks | managed faster in 2008 and 2020 | fail |
| S1 DAI looser than USDT and USDC | 0.200 % vs 0.054 %, 0.018 % | pass |
| S2 DAI takes USDC's 2023 depeg | 1.13× | pass |
| S3 DAI episodes longer | 2 vs 4.5 days | fail |
| S4 Black Thursday pattern | USDT 1.02 % | fail |
| B1, B2 raw memory order and ranges | noise-dominated | fail, fail |
| B3 2021 block rate back within 45 days | 12 days | pass |
| C1, C2 one nat in currency and crypto baskets | 17 %, 0 % (Gaussian 71 %, 67 %) | fail, fail |
| C3 managed below floats | 85 % | pass |
| C4 crisis years above median | below | fail |
| T1 longer recovery, more instants | ρ = −0.13 | fail |

**Limits.** Daily data only, so exchange outages and intraday events are invisible. The managed group is a declared list, not a measured regime. Results labelled post hoc were not registered.
