---
title: "Altermagnets as emergent clocks"
summary: "Study AM1. Altermagnets are a new kind of magnet: no net magnetism, yet their electrons and spin waves split by spin like a ferromagnet's. Two questions from this project, asked of them. Is altermagnetic order emergent in the one-nat sense, and do the split bands form a second level? And how much time can a spin-wave (magnon) clock tell, with and without the altermagnet's chiral splitting? Answers: the order emerges exactly like an ordinary antiferromagnet's; the split bands are a perfect copy of it, not a new level, but they let a simple probe read which way the order points; and the chiral splitting turns a spin wave into a clock with a second, slow hand."
status: In progress
order: 0.657
theme: emergence
date: 2026-12-08T16:25:00-05:00
updated: 2026-12-10T06:18:00-05:00
links:
  - { label: "Paper draft v0.1 (PDF)", href: "/downloads/science/n-prime/Altermagnet-Clocks-Paper-v0.1.pdf" }
  - { label: "Code and write-up: nprime altermagnet", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/ALTERMAGNET.md" }
  - { label: "Every number (JSON)", href: "/n-prime/altermagnet-clocks/results.json" }
  - { label: "Try it: altermagnet tools on fibub.com (checker, bands, spin splitter, chiral magnons)", href: "https://fibub.com/science/physics/" }
  - { label: "The emergence test used here: When is something emergent?", href: "/n-prime/emergence-theory/" }
  - { label: "The time count used here: How much time is there?", href: "/n-prime/quantity-of-time/" }
parts:
  - { name: "Minimal d-wave altermagnet: spin waves, checked two independent ways", done: true }
  - { name: "One-nat test of the spin order (Monte Carlo, altermagnet vs antiferromagnet)", done: true }
  - { name: "Second level? Electrons on the spin configurations (split bands)", done: true }
  - { name: "Magnon clocks: how many instants one snapshot can tell", done: true }
  - { name: "Comparison with MnTe neutron data and prior work", done: true }
  - { name: "Paper draft v0.1", done: true }
  - { name: "Freely decaying magnons", done: true, note: "Section 4: a magnon excited once and left to decay; two hands give 4 to 12 times the instants of one." }
  - { name: "Many-wavevector packets (many hands)", done: true }
  - { name: "A 3D MnTe model with the published couplings", done: false, state: limit, note: "The fitted exchange couplings that split MnTe's magnons are given in papers on arxiv.org, which this analysis cannot reach, so a 3D model with the published values could not be built and checked here" }
---
**Study AM1.** Nihal Vellaramkallingal Sulaiman, 8 December 2026.

**The question.** An **altermagnet** is a magnet whose atoms' spins point up and down in equal numbers, so it has no overall magnetism, like an ordinary antiferromagnet. But the up-spin atoms and the down-spin atoms sit in rotated surroundings, and that rotation splits the electrons' energy bands and the spin waves by spin direction, like a ferromagnet does. The idea was proposed in 2022 by Šmejkal, Sinova and Jungwirth, and the splitting has since been seen in MnTe by photoemission (electrons) and neutron scattering (spin waves). This page asks two questions from this project about altermagnets:

1. **Emergence.** Does altermagnetic order pass the [one-nat emergence test](/n-prime/emergence-theory/)? And is there a hierarchy, with the spin order at the first level and the spin-split electron bands at a second?
2. **Time.** A spin wave (a **magnon**) precesses like the hand of a clock. How many instants can you tell apart by looking at it, in the sense of the [quantity of time](/n-prime/quantity-of-time/)? Does the altermagnet's **chiral splitting** (the two spin-wave handednesses get different frequencies) change the answer?

**The short answer.**

1. **The order emerges exactly like an ordinary antiferromagnet's.** In a simulation of up to 256 spins at nine temperatures, the information the order carries beyond its shuffled parts is the same, with and without the altermagnetic twist, within the 10 % noise of the simulation. Below the ordering temperature it grows with size (105 nats at 256 spins); above it, it stays bounded, and it is above one nat up to about 1.5 times the coupling energy in both cases.
2. **The split bands are not a second level.** They copy the spin order's information almost one to one (88 to 103 % for 64 or more spins) and add nothing new. In the language of the emergence paper, nothing new condenses out of them.
3. **But they change who can read it.** A single uniform measurement of the bands (the kind a current or photoemission makes) tells which way the order points, carrying 97 to 103 % of that information. In an ordinary antiferromagnet the same measurement carries exactly zero. This is why altermagnets are proposed as readable magnetic memories.
4. **A spin wave becomes a clock with two hands.** In an antiferromagnet the two handednesses turn together, so one look can only tell where the hand is within one turn: at most about √(2Q) instants, where Q is how clean the spin wave is (its quality factor). In an altermagnet the two turn at slightly different rates, and their slow drift apart is a **second hand** that counts the turns, like a vernier. The best count then grows as **Q^(2/3)** instead of Q^(1/2): 2.8 times more instants at Q = 3000. *Candidate-new.*
5. **MnTe.** With MnTe's measured splitting (2 meV out of 33 meV), the second hand helps once the spin waves are clean enough: 1.4 times at Q = 1000, 2.25 times at Q = 3000, best near Q ≈ 6000. MnTe's intrinsic magnon linewidth has not been measured yet, so this is a prediction.

## Start here: words used on this page

- **Antiferromagnet:** neighbouring spins point opposite ways, so the magnetism cancels.
- **Altermagnet:** an antiferromagnet whose two kinds of site are related by a rotation of the crystal, not a shift. Its bands and spin waves split by spin with a four-leaf (**d-wave**) pattern.
- **Néel order, m_s:** how strongly the up/down pattern holds; its sign says which sites are up.
- **Nat:** a unit of information (about 1.44 bits). **One-nat test:** an order counts as emergent if its summary number carries at least one nat more than the same parts would carry if shuffled independently.
- **Magnon:** a spin wave. **Chiral splitting:** the two handednesses of a magnon have different energies.
- **Q (quality factor):** how many turns a spin wave makes before its phase is lost, roughly.
- **Snapshot clock:** you look at the clock once, at an unknown time, and ask how many different times you could tell apart.

## 1. The model

A square grid of spins with neighbours pointing opposite ways. Second neighbours along the two diagonals couple with strengths that differ by sublattice: up-sites prefer one diagonal, down-sites the other. That one change turns an antiferromagnet into a d-wave altermagnet. The spin-wave energies have a closed form; the two handednesses differ by −8 S J₂ δ sin kₓ sin k_y, the four-leaf pattern on the right below. I checked the formula against a completely separate calculation (linearising the spin equations of motion on the grid itself): they agree to 3 parts in 10¹⁴.

![Chiral magnon branches and their d-wave splitting](/n-prime/altermagnet-clocks/am1_magnons.png)

## 2. Does the order emerge?

The emergence test compares the Néel order's distribution with what it would be if every spin were drawn on its own (the shuffle). The simulation (Monte Carlo, 3000 snapshots per point, grids of 4×4 to 16×16) gives the curves below. Solid lines are the altermagnet, dashed the antiferromagnet: they lie on top of each other at every temperature. The ordering temperature is about 0.86 to 0.92 J₁ for both. A short calculation shows why: the altermagnetic twist changes the spin-wave free energy only at second order, by 2 parts in 10⁴.

![One-nat test: altermagnet vs antiferromagnet](/n-prime/altermagnet-clocks/am1_onenat.png)

## 3. Are the split bands a second level?

I put electrons on every simulated spin pattern and measured one number for the bands: the four-leaf (d-wave) spin imbalance of the electron sea, Φ₂, which is the band splitting summed up. Left: the bands' emergence information against the spin order's. Blue (altermagnet) sits on the line of equality, never above it; grey (antiferromagnet) collapses towards zero. Right: the share of the "which way does the order point" information that the bands carry: all of it in the altermagnet, none in the antiferromagnet.

![Split bands copy the spin order](/n-prime/altermagnet-clocks/am1_level2.png)

## 4. How much time can a magnon clock tell?

Two spin-wave modes at the same wavelength, one of each handedness, kept going at constant size and slowly losing their phase to heat. One snapshot shows both phases. I computed exactly how many instants such a snapshot can tell apart for a history of any length, and took the best length.

![Chiral splitting turns a snapshot into a vernier clock](/n-prime/altermagnet-clocks/am1_clocks.png)

Left: the best count against Q. Grey (antiferromagnet) follows √(2Q) to within 3 %. Coloured (altermagnets with splittings from 3 % to 25 % of the frequency) climb faster; the best of them grows as Q^(2/3) (fitted 0.67). The lines are a simple vernier rule: the slow hand can count turns until its own error is half a turn, or until it has gone round once, whichever comes first; the best splitting is about (4/πQ)^(1/3) of the frequency. The rule is within 0.77 to 1.4 of the exact numbers. Right: the count against history length at Q = 1000. The antiferromagnet peaks after one turn and then forgets; the altermagnets keep counting for 5 to 15 turns.

**What it means for time.** The second hand does not raise the ceilings of the [flagship paper](/n-prime/quantity-of-time/): if you could record the whole history, two hands add at most a factor √2. What it changes is how much a **single look** can tell, because the slow relative phase stores how many turns have passed. It is the flagship's lesson again, "direction before duration": a clock needs a memory of the count, and the altermagnet's crystal symmetry supplies one.

**A spin wave that is left alone (10 December 2026).** The count above assumes the spin waves are kept going. A spin wave excited once by a short pulse and then left alone instead dies away, and a fixed amount of read-out noise σ (relative to its starting size) hides the phase more and more as it fades. We repeated the exact count for this case, with lifetimes of 3, 10 and 30 turns. *(Measured.)*

| read-out noise σ | lifetime (turns) | one hand (antiferromagnet) | two hands (altermagnet, best split) | gain |
|---|---|---|---|---|
| 0.1 | 3 | 15.6 | 59.7 | 3.8× |
| 0.1 | 10 | 19.6 | 133 | 6.8× |
| 0.1 | 30 | 20.2 | 242 | 12× |
| 0.03 | 3 | 59.3 | 225 | 3.8× |
| 0.03 | 10 | 63.7 | 640 | 10× |

One hand can only tell where it is within one turn, so its count is set by the read-out noise alone (about 2π/σ divided by a constant) and hardly grows with the lifetime. Two hands keep counting turns for as long as the signal lasts, so the gain grows roughly as the square root of the lifetime. The best split here is 10–20% of the frequency, larger than for a driven spin wave, because a fading signal leaves less time for a slow hand. For MnTe's measured split of about 6% the advantage needs spin waves that last tens of turns. *(Data: `docs/results/AM_decay.json`, code `nprime/altermagnet_decay.py`.)*

### Packets of many wavevectors (added 10 December 2026)

A real spin-wave signal is rarely one wave. A packet holds several wavevectors, and each one ticks at its own rate, so the packet is a clock with many hands. Here each hand has its own phase noise, the quality is Q = 300, and the count is the exact information about the time carried by one snapshot of all the hands (estimated by Monte Carlo and checked against the exact two-hand calculation to within 1%).

| hands | best count N_T |
|---|---|
| 1 | 16 |
| 2 | 44 |
| 3 | 69–75 |
| 4 | 104 |
| 6 | at least 137 |

**More hands, more instants, roughly in proportion.** Beyond two hands each extra hand adds about 20–30 instants. The best spread of rates grows with the number of hands: about 25% of the mean frequency for two hands, 40–60% for three and four. Spreading the rates evenly works about as well as nesting them like the hands of a watch. The six-hand value was only scanned up to a 25% spread, so it is a lower bound.

**The altermagnet's edge shrinks in a packet.** In an ordinary antiferromagnet the two spin-wave chiralities have the same frequency, so each wavevector gives two hands that tick together; an altermagnet splits them. With MnTe's measured split (6%) and both antiferromagnet hands counted:

| wavevectors | spread of rates | antiferromagnet | altermagnet | gain |
|---|---|---|---|---|
| 1 | 0 | 22.8 | 25.9 | 1.14× |
| 2 | 5% | 38.6 | 50.9 | 1.32× |
| 2 | 15% | 70.8 | 84.9 | 1.20× |

Different wavevectors already tick at different rates in any magnet, so a packet gives an antiferromagnet its own second hand. The altermagnet still wins, but by 15–30% rather than by the larger factors of a single, isolated wave. Counting only one antiferromagnet hand per wavevector, as a single chirality measurement would, the gain is about 2× for packets and 1.6× for a single wave. *(Data: `docs/results/AM_packets.json`, code `nprime/altermagnet_packets.py`.)*

## Prior work and credit

Altermagnetism: Šmejkal, Sinova, Jungwirth, *Phys. Rev. X* 12, 031042 and 040501 (2022). Chiral magnons: Šmejkal *et al.*, *Phys. Rev. Lett.* 131, 256703 (2023, RuO₂). MnTe: band splitting, Krempaský *et al.*, *Nature* 626, 517 (2024); chiral split magnons by neutrons, Liu *et al.*, arXiv:2408.16490; switchable chirality, Liu *et al.*, arXiv:2605.14124; chiral altermagnon by RIXS, Jost *et al.*, arXiv:2501.17380. FeF₂ splitting about 35 μeV: Sears *et al.*, arXiv:2601.04303. RuO₂ is contested (no order seen by muons and neutrons: Hiraishi *et al.* 2024; Kessler *et al.* 2024). Magnon interactions: Gohlke *et al.*, *Phys. Rev. Lett.* 131, 186702 (2023). Magnon pseudospin precession in altermagnets: Denisov and Žutić, arXiv:2610.09035. Oscillator linewidth model: Kim, Tiberkevich, Slavin, *Phys. Rev. Lett.* 100, 017207 (2008). New here: the one-nat comparison, the band-level information budget, and the snapshot time count with its Q^(2/3) vernier law.

## Limits

Classical spins and linear spin waves; a 2D grid with an easy axis stands in for the real 3D crystals; spin waves are driven at constant size or, in the last part of section 4, left to decay; the simulation's information values carry about 10 % noise; the vernier rule is a heuristic, not a proof; the packet calculation treats the phase noise of different wavevectors as independent. A 3D MnTe model with the published couplings is still to be built.

## Try it

The interactive altermagnet tools on fibub.com let you check a crystal for altermagnetism, explore split bands, compute spin-splitter conductivity and draw chiral magnon bands: [fibub.com/science/physics](https://fibub.com/science/physics/). The code here runs with `nprime altermagnet --out am1/`.
