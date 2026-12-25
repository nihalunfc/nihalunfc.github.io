---
title: "Does gravity pass the emergence test?"
summary: "The one-nat test of the general theory of emergence, run inside models where gravity and spacetime are built from known parts: random tensor networks, the SYK model of a black hole, causal sets, and the renormalisation flow of the Standard Model. Geometry turns out to be an ordered phase of entanglement that switches on at a definite bond dimension, with Newton's constant diverging at the threshold and an 'area' grade of emergence."
status: In progress
order: 0.66
theme: emergence
date: 2026-12-08T02:25:00-05:00
updated: 2026-12-10T04:56:00-05:00
links:
  - { label: "All numbers (JSON)", href: "/n-prime/emergent-gravity/results.json" }
  - { label: "Code (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/emergent_gravity.py" }
  - { label: "Study G2b numbers (JSON)", href: "/n-prime/emergent-gravity/g2b_results.json" }
  - { label: "Study G2b code (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/gravity_onset.py" }
  - { label: "Paper section (LaTeX, GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/paper/emergence-theory/gravity.tex" }
  - { label: "The general theory of emergence", href: "/n-prime/emergence-theory/" }
  - { label: "Flagship: How much time is there?", href: "/n-prime/quantity-of-time/" }
parts:
  - { name: "Random tensor networks: when geometry switches on, exact", done: true }
  - { name: "SYK and JT gravity: when the gravitational sector carries one nat", done: true }
  - { name: "Jacobson's equation of state: the one-nat patch", done: true }
  - { name: "Causal sets: when a spacetime is recognisable", done: true }
  - { name: "Dimensionless constants: output of the renormalisation flow or input?", done: true }
  - { name: "Section 13 of the emergence-theory paper (draft v2.0)", done: true }
  - { name: "Quenched threshold and hyperbolic (curved) bulk (study G2b, section 6)", done: true }
  - { name: "Two-loop flow of the constants", done: true, note: "Section 5: at two loops every reading stands; nats forgotten change by at most 0.18, and lambda(M_Pl) = 0 now gives 129 GeV." }
---
**Study G2, companion to the general theory of emergence.** Nihal Vellaramkallingal Sulaiman, 8 December 2026.

**The question.** The [general theory of emergence](/n-prime/emergence-theory/) says something is emergent when the whole carries at least one nat of information beyond a shuffled copy of its parts. Applied to fundamental physics it left gravity and spacetime "open", because nobody knows the parts of our spacetime. Are gravity, spacetime and the physical constants emergent, and if so, when do they switch on and how does their information grow with size?

**What can be done.** The test can run wherever the parts *are* known: in models where geometry or gravity is built from microscopic pieces. This study runs it in four such models and in the renormalisation flow of the Standard Model. Every claim is labelled **proven**, **exact**, **derived**, **measured**, **model** (true inside the model, not yet about nature) or **speculative**.

**The short answer.**

1. **Geometry is an ordered phase of entanglement** (**exact**, **model**). In a random tensor network the "area" that measures entanglement is the surface tension of a hidden magnet, and it has a closed form: τ(D) = ln[D(D−1)/(D+1)] nats per bond. Geometry switches on at bond dimension D_c = 1 + √2 ≈ 2.414 (0.881 nat per bond). Below that the two ends of the network have entanglement but no geometry between them.
2. **Newton's constant is an output, and it diverges at the threshold** (**derived**, **model**): G = a / 4τ in lattice units. Gravity is the stiffness of the entanglement pattern.
3. **A new grade of emergence: area** (**exact**, **model**). The general theory found three grades: bounded, √N at a tipping point, N in an ordered phase. Geometry grows with the *area* of a region, N^((d−1)/d): sub-extensive, but deep inside an ordered phase. The onset size scales as ε^−2, the finite-size exponent of the hidden magnet, as the flagship's onset rule predicts.
4. **In the SYK model of a black hole, the gravitational sector is extensive** (**measured**, **derived**). It carries c·N·T/J nats of entropy, with c = 0.395, so the gravitational sector holds one nat when βJ ≤ cN; colder than that, the geometry becomes quantum. This counts thermodynamic entropy, an analogue of the one-nat test rather than information beyond shuffled parts.
5. **In nature, gravity's one-nat patch is four Planck areas** (**speculative**). A horizon patch of area A carries A/4ℓ_P² nats, so the Planck scale is where gravity would stop being emergent.
6. **Spacetime dimension shows almost at once** (**measured**): a sprinkled causal set tells 2 dimensions from 3 by one nat at 6 elements, and tells a spacetime from a random order of the same density at about 24 elements (4D) to 35 (2D).
7. **Some constants are outputs of the flow, some are inputs** (**measured**, one loop). Running from the Planck scale to the top mass, the Higgs coupling forgets 2.80 nats of its starting value and the top Yukawa 1.93 (they are pulled to quasi-fixed points), hypercharge 1.04 (borderline: 0.75 on a narrower starting range); the strong coupling *amplifies* its starting value (−1.76 nats), and the proton's mass scale magnifies it 47-fold.

**Verdict.** In every model where the parts are known, gravity and geometry pass the test. Whether *our* gravity is emergent still cannot be decided by this test, because it needs the parts; what the study adds is the form any answer must take: an ordered phase of entanglement, a nat threshold per micro-link, and a Planck patch as the one-nat scale.

## 1. Random tensor networks: geometry switches on

![Three panels. Left: the area coefficient per bond against bond dimension D; it is zero up to D_c = 1 + √2 and then rises toward ln D, and exact transfer-matrix fits sit on the Onsager curve. Middle: entropy of one end of the network against boundary size W for D = 2, 3, 4 and 6; it is flat at zero for D = 2 and grows in straight lines for the others. Right: the one-nat onset size W* against the tension on log axes, following W* = 2/τ.](/n-prime/emergent-gravity/g2_tensor.jpg)

**What you see.** Left: how many nats of entanglement each cut bond carries, as the bond dimension D grows. Middle: the entanglement of one end of a network grows in straight lines with the size of its boundary: an area law. Right: how large the network must be before its two ends share one nat.

**How it works.** A random tensor network places a random tensor on every site of a grid and joins neighbours by bonds that carry D states each (Hayden et al. 2016). It is a toy model of holography: in the limit of large D, the entanglement of a boundary region equals the length of the shortest cut through the network, the Ryu–Takayanagi formula, "entanglement is area". Averaged over the random tensors, the second Rényi entropy maps exactly onto a magnet (an Ising model) whose domain walls cost ln D per bond (Hayden et al. 2016; Vasseur, Potter, You and Ludwig 2019). I checked this mapping by sampling 20,000 networks on four small grids: the largest difference is 0.004 nats.

**The result.** On a square grid the area coefficient is Onsager's surface tension of that magnet, which gives the closed form τ(D) = ln[D(D−1)/(D+1)]. An exact transfer-matrix calculation on grids up to 16 × 48 reproduces it to four digits (0.8757 against 0.8755 at D = 4). It approaches the large-D value ln D, and it is zero below D_c = 1 + √2. Below the threshold the magnet is disordered: the two ends of a long network decouple, and there is no geometry between them.

**Why it matters.** Gravity enters this model with no gravity put in. Reading the area law as S = area/4G gives Newton's constant G = a/4τ, which becomes infinite (gravity infinitely weak, no geometry) exactly where the ordered phase ends. The two ends of the network share one nat once the boundary reaches W* ≈ 2/τ sites, so the onset size in tensors scales as ε^−2 with ε = ln(D/D_c): the finite-size exponent of the two-dimensional magnet, as the flagship's onset rule predicts.

**Where it breaks.** The exact results are for the averaged ("annealed") Rényi-2 entropy. Networks sampled directly are more entangled than the average at every size I could reach (1.67 against 1.46 nats at D = 3 on a 4 × 4 grid), so real random networks acquire geometry at a smaller bond dimension, in line with the estimate 1 < D_c < 2 of Vasseur et al. A flat grid also gives flat geometry. Section 6 measures the sampled threshold and repeats the test in a curved (hyperbolic) bulk.

## 2. SYK and Jackiw–Teitelboim gravity

![Two panels. Left: entropy per Majorana against temperature; the large-N curve starts at 0.2324 at zero temperature and rises along the straight line s0 + cT/J, and exact-diagonalisation curves for N = 12 to 22 approach it from below as N grows. Right: on log axes, the line βJ = cN separates the semiclassical region below from a shaded quantum region above.](/n-prime/emergent-gravity/g2_syk.jpg)

**What you see.** Left: the entropy of the Sachdev–Ye–Kitaev (SYK) model, N particles with random four-body couplings, against temperature. Right: the line where its gravitational part carries one nat.

**How it works.** At low temperature SYK behaves like a black hole in two-dimensional anti-de Sitter space: its low-energy motion is the boundary dynamics of Jackiw–Teitelboim gravity (Kitaev 2015; Maldacena and Stanford 2016). Its entropy is a ground part s0 plus a gravitational part c·T/J per particle. Solving the large-N equations gives s0 = 0.2324 (Kitaev's exact value) and c = 0.395.

**The result.** The gravitational part carries c·N·T/J nats, so it passes the one-nat test when βJ ≤ cN, and its information grows in proportion to N: an extensive grade, the statement "1/G grows with N" in information units. Colder than βJ = cN the gravitational mode is below one nat and quantum. Exact diagonalisation for N = 8 to 22 approaches the large-N curve, and the finite-N deficit steepens with N (slope −0.89 at N = 8, −1.26 at N = 22) toward the one-loop value −3/2, though these sizes are too small to reach it.

## 3. Jacobson: the one-nat patch

Jacobson (1995) derived Einstein's equation from the first law of thermodynamics applied to every small horizon, with entropy proportional to area: S = ηA. Newton's constant then comes out as G = 1/(4ħη). In the tensor network η = τ(D)/a, so the two pictures agree: gravity exists when the micro-state's entanglement is ordered, and its strength is set by how stiff that order is (**derived**, **model**). With the measured G, a horizon patch carries A/4ℓ_P² nats, so it passes one nat at four Planck areas. On this reading the Planck scale is where gravity stops being emergent (**speculative**: it needs the parts of our spacetime).

## 4. Causal sets and 5. constants

![Two panels. Left: twin information against the number of causal-set elements on log axes; dimension 2 against 3 crosses one nat near 6 elements and 3 against 4 near 8, while sprinkled spacetimes against random orders of the same density cross near 24 to 32 elements in this run (a larger independent run puts the 2D crossing near 35). Right: horizontal bars of nats forgotten from the Planck scale to the top mass: Higgs quartic 2.8, top Yukawa 1.9, hypercharge 1.0 at the one-nat line, SU(2) −0.5 and SU(3) −1.8.](/n-prime/emergent-gravity/g2_causal_constants.jpg)

**Causal sets.** In causal set theory spacetime is a set of events ordered by cause and effect (Bombelli, Lee, Meyer and Sorkin 1987). Scatter points at random into a patch of spacetime and keep only "which can affect which". The fraction of related pairs (Myrheim–Meyer) tells 2 dimensions from 3 by one nat at 6 points and 3 from 4 at 8. Against a random-order null (orders tuned to the same fraction), the share of direct links tells a real spacetime apart at about 35 points in 2 dimensions (between 32 and 40) and 24 in 4. A dimension is a small amount of information and shows almost immediately. The caveat is a known one: almost all possible orders are three-layer orders that look nothing like spacetime (Kleitman and Rothschild 1975); the test shows a spacetime is recognisable almost at once, not why nature picks one.

**Constants.** A dimensionless constant has no parts, but it has a flow: its value changes with the energy scale. If a low-energy value is an *output* of that flow, it should be insensitive to where it started, the way critical exponents are. The test: start each Standard Model coupling at the Planck scale across a wide range, run it down to the top mass (one loop), and count how many nats of the starting value it forgets. One nat or more: output. Below zero: the flow amplifies the start.

| Coupling | Nats forgotten | Reading |
|---|---|---|
| Higgs quartic λ | 2.80 | Output; λ = 0 at the Planck scale gives a Higgs mass of 134 GeV at one loop, 126 GeV at two loops (Shaposhnikov and Wetterich 2010); measured 125 GeV |
| Top Yukawa | 1.93 | Output; pulled toward a quasi-fixed point near 221 GeV (Pendleton–Ross, Hill 1981); measured 173 GeV, below it |
| Hypercharge | 1.04 | Borderline output (bounded by its Landau pole) |
| SU(2) | −0.51 | Input, mildly amplified |
| Strong coupling | −1.76 | Amplified; the proton's mass scale magnifies its Planck-scale value 47-fold |

**At two loops (10 December 2026).** We repeated the test with two-loop running: the three gauge couplings at full two loops, the top Yukawa at two loops, and the Higgs quartic at two loops with its λ, top and strong-coupling terms (its small electroweak two-loop terms are left out). Every reading stands. Nats forgotten, one loop against two: Higgs quartic 2.80 → 2.62, top Yukawa 1.93 → 1.81, hypercharge 1.04 → 1.07, SU(2) −0.51 → −0.49, strong −1.76 → −1.75. The checks move the right way: λ = 0 at the Planck scale now gives a Higgs mass of 129 GeV (134 at one loop; 126 in Shaposhnikov and Wetterich), and the quartic at the Planck scale is −0.016 (Buttazzo et al. 2013, with full NNLO matching, also find it slightly negative, about −0.01). The top's quasi-fixed point moves from 221 to 228 GeV. *(Measured; data `docs/results/G2_constants_twoloop.json`.)*

So the fine-structure constant (a mix of hypercharge and SU(2)) is in between, and mass ratios such as proton to electron are magnifiers of whatever happened at the highest energies, not outputs. These readings assume the Standard Model holds up to the Planck scale and depend on the starting range.

## 6. Where geometry really switches on: sampled networks and a curved bulk

*Study G2b, 8 December 2026.*

![Three panels. Left: for flat square networks built from actual random tensors, the change of entropy with network size against bond dimension, for three ways of making the bond dimension continuous; it is negative below about 1.8 and positive above, well left of the averaged threshold 1 + √2 marked in red and slightly left of Levy and Clark's band at 2.02. Middle: for a hyperbolic network, the entropy added per layer against bond dimension, computed exactly; it is zero up to about 1.77 and then rises in a straight line. Right: the same quantity for sampled hyperbolic networks, which turns on at a smaller bond dimension still.](/n-prime/emergent-gravity/g2b_threshold.jpg)

![Three panels. Left: information between the two ends of flat sampled networks against their size; above the threshold it keeps growing and crosses one nat. Middle: entropy of an interval on the boundary of a large hyperbolic network against the logarithm of its length; the points lie on straight lines, a log law. Right: information shared by two opposite arcs of fixed shape against network size; for each bond dimension it levels off, and it only reaches one nat for bond dimension above about 1.95.](/n-prime/emergent-gravity/g2b_grade.jpg)

**The question.** The threshold 1 + √2 of section 1 is for the *averaged* network. A network built from actual random tensors is more entangled than the average, so its geometry should switch on earlier. And holography lives in a curved (hyperbolic) bulk, while section 1 used a flat grid. So: where does geometry really switch on, and do the one-nat onset law and the area grade survive?

**How it works.** Three tools. First, an exact solver for the averaged network on *any* flat-drawable bulk: the hidden magnet of section 1 has no external field, so its partition function is a determinant (Kac and Ward 1952), and the boundary is fixed by a ring of extra "ghost" spins. It agrees with brute-force counting and with section 1's transfer matrix to 10⁻¹³. Second, sampled ("quenched") networks: complex Gaussian tensors on square grids up to 9 × 9, contracted exactly, 200 to 800 samples per point. Integer bond dimensions are made continuous three ways: bonds of 2 or 1 (diluted), bonds of 3 or 2, and every bond 2 with unequal weights (1, t). D̃ = exp⟨ln D⟩ is the effective bond dimension, the convention of Levy and Clark (2021). Third, the hyperbolic plane as the binary tiling: each ring has twice as many sites as the one inside it, every site has one parent and two children. The averaged network is solved exactly on disks with up to 131,072 boundary sites; sampled networks on hyperbolic wedges are contracted outward layer by layer as a matrix product state (checked against direct contraction).

**The results.**

1. **Sampled flat networks switch on near D̃ ≈ 1.8, not 2.414** (**measured**, **model**). At fixed shape, the entropy of one end of the network shrinks with size below the threshold and grows above it. The sign change is at D̃ = 1.84 ± 0.02 for diluted bonds and 1.80 ± 0.02 for weighted bonds: 0.59 to 0.61 nat per bond, against 0.881 for the average. A network of plain qubit bonds (D = 2) is already past the threshold. This fits the expectation 1 < D_c < 2 of Vasseur et al. (2019) and sits about two standard errors below the first direct measurement, D_c = 2.02 ± 0.07 by Levy and Clark (2021), on a different network shape.
2. **A curved bulk switches geometry on earlier** (**exact**, **model**). On the hyperbolic tiling the averaged threshold is D_c = 1.772 (0.572 nat per bond), against 2.414 on the flat grid. The entropy added per layer rises from zero in a straight line, about 2.5 nats per unit of D. Sampled hyperbolic networks switch on lower still, between D̃ ≈ 1.2 and 1.4 (**measured**): with weighted bonds the entropy added per layer is zero at 1.18 and positive from 1.33, with diluted bonds it becomes positive near 1.41.
3. **The grade changes from area to logarithm** (**exact**, **model**). In the curved bulk, the entropy of a boundary interval grows by a fixed amount every time the interval doubles: 0.55 nats at D = 2 and 1.98 at D = 3. This is the log law of a critical chain, S = (c/3) ln ℓ, with an effective central charge c ≈ 2.4 at D = 2 and 8.6 at D = 3. In holography c = 3R/2G, so here Newton's constant is again an output, set by c(D), and it diverges at the threshold (**derived**, **model**).
4. **The one-nat onset law breaks in a curved bulk** (**exact**, **model**). On a flat grid any bond dimension above the threshold reaches one nat if the network is large enough: the onset size grows as ε⁻², as section 1 found. In the curved bulk the information shared by two regions of fixed shape *levels off* as the network grows. For two opposite arcs of 3/8 of the boundary each it reaches one nat only above D₁ = 1.954. Between 1.772 and 1.954 geometry exists but never carries one nat between those regions, at any size. Size no longer rescues weak order: the onset becomes a threshold in the coupling (and the shape), not in the number of parts.

**Why it matters.** The averaged model overstates how much entanglement geometry needs: real random networks get it with about 0.6 nat per bond, and a curved network with less still. For the theory of emergence, the hyperbolic result is a new failure case of the onset rule N* ∝ ε^−x, next to the first-order transitions and frozen disorder found in the [flagship's onset theorem](/n-prime/quantity-of-time/). The rule assumes that order, once present, grows with size. With a scale-free (logarithmic) grade it does not. What replaces it is a threshold on the coupling alone.

**Where it breaks.** The flat grids are small (W ≤ 9), and the threshold comes from a fixed-shape criterion that corner effects at a critical point could shift. A second test, how fast information leaks along a long strip, is flat within its errors over the whole range 1.74 to 2.13 at these sizes, so it neither confirms nor contradicts the value. The honest bracket is 1.8 to 2.0. The threshold depends on how bond dimensions are mixed (Vasseur et al. call it non-universal), so D̃_c is a property of each ensemble, not a constant of nature. The hyperbolic results are for one tiling. The exact hyperbolic numbers are for the averaged Rényi-2 entropy, and the sampled hyperbolic wedges reach 512 boundary sites.

## How this changes the verdict table

| Candidate | Before (v1.0) | Now |
|---|---|---|
| Gravity | Open; plausibly emergent | Emergent in every model with known parts (tensor networks, SYK, Jacobson); open for nature |
| Spacetime geometry | Emergent in holographic models | An ordered phase of entanglement. Threshold 1 + √2 (averaged) and about 1.8 (sampled) on a flat grid; 1.772 (averaged) and 1.2 to 1.4 (sampled) in a curved bulk. Grade: area when flat, logarithm when curved |
| Dimensionless constants | Untestable | Mixed: Higgs and top couplings partly outputs of the flow, the strong coupling an amplifier |
| c, ħ, G | Outside the test | Still outside; G in lattice units is an output of the models |

## Code and data

`nprime emergent-gravity` (about 5 minutes on four cores) and `nprime emergent-gravity-paper` in the open [nprime repository](https://github.com/nihalunfc/nprime). All numbers: [results.json](/n-prime/emergent-gravity/results.json). Section 6 is `nprime gravity-onset` (about 85 minutes on four cores) and `nprime gravity-onset-figures`, numbers in [g2b_results.json](/n-prime/emergent-gravity/g2b_results.json). Prior work is credited throughout: Hayden et al. (2016) and Vasseur et al. (2019) for the tensor-network mapping and threshold, Onsager (1944) for the tension, Levy and Clark (2021) for the first direct measurement of the sampled threshold, Lopez-Piqueres, Ware and Vasseur (2020) for tree networks and the log law, Kac and Ward (1952) for the determinant, Kitaev and Maldacena–Stanford for SYK, Jacobson (1995), Bombelli et al. (1987) and Myrheim–Meyer for causal sets, Pendleton–Ross, Hill and Shaposhnikov–Wetterich for the fixed points.
