---
title: "Seeing primes: new angles, nature and constants"
summary: "Sixteen new pictures and five animations of the primes: a landscape seen from four camera angles, a cylinder, a sunflower, a 360° dial, a clock, a calendar, cicadas, the 'sound' of the primes, a race over time, and where π, e and other constants really come out of the primes. Each one is explained for a school student and labelled as proven, conjecture or coincidence."
status: In progress
order: 4.1
theme: atlas
date: 2026-12-06T14:15:00-05:00
updated: 2026-12-06T15:38:00-05:00
links:
  - { label: "Code: creative.py (MIT)", href: "https://github.com/nihalunfc/nprime/blob/main/nprime/creative.py" }
  - { label: "Earlier figures: visual gallery", href: "/n-prime/gallery/" }
  - { label: "Fly through them in 3D", href: "/n-prime/3d/" }
  - { label: "Open the interactive versions", href: "/n-prime/3d/#seeing-primes-interactive" }
parts:
  - { name: "New angles: landscape, cylinder, Hilbert curve, sunflower, 360° dial", done: true }
  - { name: "Primes and time: race film, clock, calendar, cicadas", done: true }
  - { name: "Primes and nature: spacing of raindrops, energy levels and zeta zeros", done: true }
  - { name: "Primes and constants: π, e, γ (theorems) vs digit coincidences", done: true }
  - { name: "Interactive versions in the browser", done: true }
---
The [gallery](/n-prime/gallery/) shows the classic pictures of the primes. This page looks at the same numbers in new ways: from different camera angles, wrapped around shapes, set against time, compared with patterns in nature, and compared with π, e and other constants.

**How to read each picture.** Every picture has four short notes: *what you are looking at*, *what the colours mean*, *what it shows*, and a label saying how sure we are:

- **Proven** means a theorem: mathematicians have proved it is always true.
- **Conjecture** means strong evidence and a believed explanation, but no proof yet.
- **Coincidence** means it looks meaningful but is what chance would give.
- **Layout** means the pattern comes from how we drew the numbers, not from the primes.

A quick reminder: a **prime** is a whole number above 1 that only divides evenly by 1 and itself (2, 3, 5, 7, 11, 13 …). Every other whole number above 1 is built by multiplying primes together, which is why they are called the atoms of arithmetic.

**Interactive versions.** Ten of these pictures can also be opened live in your browser: look for *Try it yourself* under them. You can turn them to any angle, change the numbers, and zoom in. Zooming recomputes what you see, so it shows more detail instead of bigger pixels. The pictures on this page stay as they are, as a fixed record.

Every number on this page comes from the open tool [`nprime`](https://github.com/nihalunfc/nprime): run `nprime creative --out creative/` to rebuild all of it (about 4 minutes on a laptop), including a `facts.json` file with every number quoted below.

## Part 1. New angles

### 1. The prime landscape, seen from four angles

![The Ulam spiral turned into a 3D landscape and shown from four camera angles; blue ridges run diagonally where primes crowd, orange dips where they are scarce](/n-prime/seeing/terrain_4views.jpg)

**What you are looking at.** Write 1, 2, 3 … in a square spiral (the Ulam spiral, 78,961 numbers here). Then, at each spot, count how many primes sit nearby along the two diagonals, and raise the ground by that amount. The same landscape is photographed four times: from high up, from low down, from almost ground level, and straight down.

**Colours.** Blue = more primes than you would expect among random odd numbers of that size. Orange = fewer. Pale grey = about what you would expect. Height says the same thing as colour, so you can read it either way.

**What it shows.** The landscape is not random bumps: from above (view 4) you can see long blue ridges running diagonally. Each ridge is a quadratic formula like *n*² + *n* + 41 that happens to produce lots of primes. From low angles (views 2 and 3) you see how tall those ridges stand compared with the rest.

**How sure:** Conjecture. The ridges are real, and their heights are predicted by the Bateman–Horn conjecture, which our earlier tests confirmed on 1,005 diagonals ([results](/n-prime/results/)). No one has proved that any such formula gives infinitely many primes.

**Try it yourself.** [Open the interactive landscape](/n-prime/3d/landscape/): turn it with the mouse or the azimuth and elevation sliders, make the spiral bigger, change the diagonal window, and zoom onto a ridge. The landscape is recomputed for what you see, down to one value per number, with the primes drawn as dots.

![Animation: the prime landscape turning through one full orbit](/n-prime/seeing/terrain_orbit.gif)

*One full orbit around the landscape, with the camera rising and falling.*

### 2. Winding the numbers round a cylinder

![The integers wound round a cylinder 30 steps around, seen from four angles; primes form exactly 8 coloured vertical lines](/n-prime/seeing/cylinder30_4views.jpg)

**What you are looking at.** Wrap the number line around a can so that every 30th number lands in the same column: 1, 31, 61, 91 … are stacked on top of each other. Grey lines mark all 30 columns. Each prime up to 6,000 is a dot. The four panels are the same can seen from the side (two directions), tilted, and from the top.

**Colours.** One colour per column that holds primes. The legend names each column by its remainder after dividing by 30 (for example "30*k* + 7" is the column 7, 37, 67, 97 …).

**What it shows.** Every prime above 5 sits on one of just 8 columns out of 30. The other 22 columns are always empty, because every number in them can be divided by 2, 3 or 5. Seen from the top, the whole can collapses to 8 dots. The 8 columns get almost the same number of primes (between 92 and 102 each here).

**How sure:** Proven. The 8 columns follow from simple division. That each column has infinitely many primes, in equal shares in the long run, is Dirichlet's theorem (1837) and its later sharpening.

**Try it yourself.** [Open the cylinder in 3D](/n-prime/3d/helix/#m=30&N=6000&pitch=0.15&col=class): the same can, with any number of steps around (6, 10, 30, 210, 2310 …) and numbers up to 100 million.

![Animation: the cylinder of primes turning, from top view to side view](/n-prime/seeing/cylinder30_orbit.gif)

### 3. The wheel of 210

![Primes drawn in rows of 210 numbers: they fall only into 48 pale blue columns](/n-prime/seeing/wheel210.png)

**What you are looking at.** The numbers 0 to 25,199 written in rows of 210, so each row is one "lap" of 210. Each black mark is a prime.

**Colours.** Black = a prime. Pale blue columns = columns that are *allowed* to hold primes. Grey columns = columns that can never hold a prime.

**What it shows.** 210 = 2 × 3 × 5 × 7. Any number whose column shares one of those factors with 210 is divisible by it, so it cannot be prime. That leaves only 48 allowed columns out of 210, and all 2,781 primes shown are in them, except 2, 3, 5 and 7 themselves at the top-left. This is the same trick computers use to skip work when they search for primes (a "wheel").

**How sure:** Proven.

**Try it yourself.** [Open the interactive wheel](/n-prime/3d/wheel/): choose the row length, go up to 100 million, and colour the primes by column or mark the twin primes.

### 4. A Hilbert curve: when a layout shows nothing

![The numbers 1 to 262,144 laid along a Hilbert curve; primes in blue and orange look like even static](/n-prime/seeing/hilbert_curve.jpg)

**What you are looking at.** A Hilbert curve is a line that wiggles through every square of a grid without crossing itself, keeping numbers that are close together close on the page. The numbers 1 to 262,144 are laid along it.

**Colours.** Blue = primes that are 1 more than a multiple of 6. Orange = primes that are 1 less than a multiple of 6. Every prime above 3 is one or the other. There are 11,465 blue and 11,533 orange: almost exactly half each.

**What it shows.** Almost no pattern. That is the lesson: the famous lines in the Ulam spiral appear because a square spiral puts numbers from the same formula on one straight line. The Hilbert curve does not, so the primes look like static. Before trusting a pattern, always ask whether it comes from the primes or from the drawing.

**How sure:** Layout.

**Try it yourself.** [Open the interactive Hilbert curve](/n-prime/3d/hilbert/): grids up to 4,096 × 4,096 (16.7 million numbers). Zoom in and the curve itself is drawn through every square.

### 5. The sunflower spiral

![Numbers placed like sunflower seeds at the golden angle, primes in gold; on the right, a close-up where dark spiral arms hold no primes](/n-prime/seeing/sunflower_primes.jpg)

**What you are looking at.** A sunflower places each new seed 137.5° (the "golden angle", which comes from the golden ratio φ ≈ 1.618) around from the last one, a little further out each time. Here each whole number is a seed: 1 to 60,000 on the left, 1 to 4,000 close up on the right.

**Colours.** Gold = prime. On the right, light seeds are on arms that are allowed to hold primes, and dark seeds are on arms that never can.

**What it shows.** Sunflowers show spiral arms in counts of 21, 34, 55 … (Fibonacci numbers), and so does this picture. Along one arm the numbers go up in steps of 34. Half of those arms contain only even numbers (and one arm only multiples of 17), so they hold no primes. The primes do not follow the golden ratio; the golden ratio decides which arms you see, and simple division decides which arms are empty.

**How sure:** Proven (the empty arms). The golden angle in real sunflowers is a botany fact that Vogel's 1979 model explains. The link to primes is only through the layout.

**Try it yourself.** [Open the interactive sunflower](/n-prime/3d/sunflower/): change the turn per seed. A fraction such as 13/34 of a turn straightens the spirals into 34 spokes; the golden angle never does.

### 6. Primes on a 360° dial

![Primes plotted on a dial by their angle in degrees, spreading outward; they only ever point in 96 directions](/n-prime/seeing/degree_dial.jpg)

**What you are looking at.** Treat each prime as an angle in degrees: 7 means 7°, 367 means one full turn plus 7°, and so on. The prime is drawn at that angle, further out the bigger it is. 17,980 primes below 200,000 are shown. The white dots around the edge mark every direction that is used.

**Colours.** By how far away the *next* prime is: blue = 2 away (twin primes), orange = 4, green = 6, yellow = 8 to 12, pink = 14 or more.

**What it shows.** Out of 360 possible directions, primes only ever point in 96. 360 = 2 × 2 × 2 × 3 × 3 × 5, and any direction sharing a factor with 360 belongs only to numbers divisible by 2, 3 or 5. The colours are mixed on every spoke: knowing a prime's direction tells you almost nothing about how far away the next prime is.

**How sure:** Proven (the 96 directions).

**Try it yourself.** [Open the interactive dial](/n-prime/3d/dial/): change the number of steps in a turn (12, 30, 44, 360, 710 …), go up to 10 million, and lift each prime by its gap to the next one to see the gaps in 3D.

## Part 2. Primes and time

### 7. The prime race, as a film

![Animation: the race between primes of the form 4k+3 and 4k+1, and a bar chart of last digits, as counting goes up to one million](/n-prime/seeing/prime_race.gif)

**What you are looking at.** Split the odd primes into two teams. Team 1: primes that are 1 more than a multiple of 4 (5, 13, 17 …). Team 3: primes that are 3 more (3, 7, 11, 19 …). Count up through the numbers like a clock ticking, and keep score. Time runs left to right, on a stretched (log) scale so you can see the start and the end together. On the right, the primes are also sorted by their last digit.

**Colours.** Orange area = team 3 is ahead. Blue area = team 1 is ahead. The bars use one colour per last digit.

**What it shows.** Team 3 is ahead almost all the time. Team 1 takes the lead for the first time only at 26,861, and among the 78,497 odd primes below a million it is ahead after just 239 of them. Yet in the long run both teams get exactly half the primes, and the four last digits (1, 3, 7, 9) end up almost tied: 19,617, 19,665, 19,621 and 19,593. This lean towards team 3 is called **Chebyshev's bias**.

**How sure:** The equal shares are proven. That team 3 leads "most of the time" was explained by Rubinstein and Sarnak (1994), but their proof assumes two unproved conjectures (the generalised Riemann hypothesis and a condition on zeta zeros), so it counts as a conjecture.

**Try it yourself.** [Open the three races as one 3D path](/n-prime/3d/race/), counted up to 100 million.

### 8. Last digits do not like to repeat

![A 4 by 4 grid: how often a prime ending in 1, 3, 7 or 9 is followed by a prime ending in each digit](/n-prime/seeing/lastdigit_pairs.png)

**What you are looking at.** Every prime above 5 ends in 1, 3, 7 or 9. Walk through every prime from 7 up to 100 million and, for each one, note its last digit and the last digit of the very next prime. Each square shows what share of the 5,761,451 pairs has that combination.

**Colours.** If the next digit were picked like a fair dice roll, every square would be 6.25% (grey). Blue = more often than that. Orange = less often.

**What it shows.** The diagonal is orange: a prime ending in 1 is followed by another ending in 1 only 4.4% of the time, not 6.25%. Primes "prefer" not to repeat their last digit, and 9 followed by 1 is the favourite (8.3%). This was only noticed in 2016, by Lemke Oliver and Soundararajan. The bias fades as numbers grow, but very slowly.

**How sure:** The counts are exact. The explanation (and the slow fading) comes from the Hardy–Littlewood conjecture, so it counts as a conjecture.

**Try it yourself.** [Open the bars in 3D](/n-prime/3d/digits/): start counting anywhere up to a trillion, try other bases, or compare each prime with the 2nd or 3rd prime after it, and watch the bias fade.

### 9. Prime time: which minutes of the day are prime?

![A grid of the 1,440 minutes in a day; 211 minutes read as prime numbers](/n-prime/seeing/prime_clock.png)

**What you are looking at.** Read a 24-hour clock time as one number: 09:07 becomes 907, 13:27 becomes 1327. Each square is one minute of the day: hours down the side, minutes across.

**Colours.** Dark blue = a prime minute. Light blue = could be prime (ends in 1, 3, 7 or 9) but is not. Grey = can never be prime, because the number ends in 0, 2, 4, 5, 6 or 8.

**What it shows.** 211 of the 1,440 minutes in a day are prime (211 is itself prime). The longest wait between prime minutes is 42 minutes, from 13:27 to 14:09. It is no accident that this sits after 1327: the next prime after 1,327 is 1,361, the first gap of 34 between primes.

**How sure:** Just for fun, but every count is exact.

### 10. Prime days in the calendar

![Calendar heatmaps of 2026 and 2027; dark blue days are dates that read as a prime number YYYYMMDD](/n-prime/seeing/prime_days.png)

**What you are looking at.** Write each date as one number, year then month then day: 31 December 2026 is 20,261,231. Each square is one day; each row is a weekday.

**Colours.** Dark blue = prime day. Light blue = could be prime (ends in 1, 3, 7 or 9). Grey = never prime.

**What it shows.** 2026 has 24 prime days and 2027 has 19. The next one after today is **31 December 2026** (20,261,231 is prime), then 19 January 2027. Prime days are rarer than prime minutes because bigger numbers are less likely to be prime: about 1 in 17 eight-digit numbers is prime, against about 1 in 7 three- and four-digit ones.

**How sure:** Just for fun, but exact.

### 11. Cicadas: why a 13- or 17-year life cycle?

![Left: years until a cicada and a predator peak together, for cycles 10 to 18 and 2 to 9. Right: 200 years of emergences for 12-, 13- and 17-year cicadas](/n-prime/seeing/cicada_cycles.png)

**What you are looking at.** Periodical cicadas in North America spend 13 or 17 years underground, then all come out together. On the left, each square shows how many years pass before a cicada with the cycle on the side and a predator with the cycle along the bottom peak in the same year. On the right, each dot is one emergence over 204 years.

**Colours.** Left: darker blue = longer wait between meetings (better for the cicada). Orange boxes = prime cycles (11, 13, 17). Right: one colour per cicada; a black ring means a predator with a 4- or 6-year cycle peaks the same year.

**What it shows.** A prime cycle shares no factor with any shorter cycle, so it meets each predator as rarely as possible. A 12-year cicada would clash with those predators at all 17 of its emergences; a 13-year one at 4 of 15; a 17-year one at 4 of 12.

**How sure:** The arithmetic is proven. That this is *why* cicadas evolved prime cycles is a hypothesis in biology (Yoshimura 1997; Goles, Schulz and Markus 2001), still debated. Other explanations exist, such as avoiding hybrid broods.

## Part 3. Primes and nature

### 12. Gaps between primes behave like waiting for a bus that comes at random

![Five shapes, one for each size of number from 10^4 to 10^10, showing the share of prime gaps longer than x; all follow the same falling curve](/n-prime/seeing/gap_ridgeline.png)

**What you are looking at.** Take the gaps between neighbouring primes near 10,000, near 100,000 … up to near 10,000,000,000. Gaps get bigger as numbers get bigger, so divide each gap by the average gap at that size (which is ln *p*). Each blue shape shows what share of the gaps is longer than a given size.

**Colours.** Light to dark blue = small to large numbers. The orange curve is *e*<sup>−*x*</sup>, the rule for waiting times between events that happen completely at random, such as clicks of a Geiger counter or raindrops on one tile.

**What it shows.** At every size, the primes follow nearly the same shape, and it is close to the random-waiting curve. About 11 to 12% of gaps are more than twice the average; pure chance would give 13.5%. The small steps come from gaps always being even numbers.

**How sure:** Conjecture. Cramér's random model (1936) and Gallagher's theorem (1976) predict this shape, but Gallagher's result assumes the unproved Hardy–Littlewood conjecture.

**Try it yourself.** [Open the ribbons in 3D](/n-prime/3d/gapshape/): choose sizes up to 10¹⁴ and switch to a log scale, where the random curve becomes a straight line.

### 13. Raindrops, atoms and the zeros of the zeta function

![Four histograms of spacings: random arrivals, gaps between primes, gaps between zeta zeros, and energy levels of a random-matrix model of a heavy nucleus](/n-prime/seeing/spacing_nature.png)

**What you are looking at.** Four lists of spacings, each scaled so that the average spacing is 1:

1. random arrivals, like raindrops or Geiger counter clicks (simulated);
2. real gaps between the 964,786 neighbouring primes just above one billion;
3. real gaps between the first 2,000 zeros of the Riemann zeta function (the "music" that decides where primes fall, see the [explicit formula](/n-prime/gallery/));
4. energy levels of a heavy atomic nucleus, using the standard random-matrix model physicists use for them (simulated).

**Colours.** One colour per list. The dotted curve is the random-arrival rule. The solid curve is the "repelling" rule (called GUE): levels that push each other apart, so tiny spacings are rare.

**What it shows.** There are two kinds of randomness here. Primes behave like raindrops: very small gaps are common (12.7% of gaps are under a quarter of the average). Zeta zeros behave like energy levels in an atom: they avoid each other, and only 0.8% of spacings are that small. The tall spikes in the prime panel are gaps of 6, 12, 18 and 30, which are favoured because they are multiples of 2 × 3.

**How sure:** Conjecture. Montgomery (1973) proposed that the zeros follow the GUE rule (and proved part of it), and Dyson recognised the formula from nuclear physics. Odlyzko confirmed it numerically for billions of zeros, but there is no proof.

### 14. The sound of the primes

![The frequency spectrum of the primes, with peaks at rhythms 1/2, 1/3, 1/6, 1/5, 1/10, 1/7 and others](/n-prime/seeing/prime_spectrum.png)

**What you are looking at.** Turn the first 2,097,152 numbers into a signal: 1 for a prime and 0 otherwise, like a drum that beats on every prime. Then split the signal into its hidden rhythms, as a music app splits a song into frequencies (a Fourier transform). The height of each spike is how strong that rhythm is (log scale).

**Colours.** One colour: this picture shows one signal.

**What it shows.** The primes "hum" at very particular rhythms: every 2nd number, every 3rd, every 6th, every 5th, every 10th, every 7th … The strongest spikes come from the smallest primes, because primes avoid multiples of 2, 3, 5 and 7. There are no spikes at rhythms like every 4th, 8th or 9th number, which have a repeated factor. Between the spikes, the primes sound like noise.

**How sure:** Proven. The spike positions follow from the prime number theorem for arithmetic progressions.

**Try it yourself.** [Open the interactive spectrum](/n-prime/3d/spectrum/): up to 4,194,304 numbers. Zoom into any stretch and it is redrawn down to single rhythms; hover a spike to compare it with the prediction (μ(*q*)/φ(*q*))².

## Part 4. Primes and the constants π, e and γ

### 15. Where π, e and γ really come out of the primes

![Six panels showing products and sums over primes settling onto π²/6, π/4, 6/π², e^-γ, 1 and 0.2615](/n-prime/seeing/constants_from_primes.png)

**What you are looking at.** Six recipes that use only primes, each computed with all 664,579 primes below ten million. The blue line is the running answer as more primes are added; the orange dashed line is the constant it heads towards.

**Colours.** Blue = what the primes give. Orange dashed = the constant. Green label = how it is known.

**What it shows.**

- **a)** Multiply 4/3 × 9/8 × 25/24 × … (each prime *p* gives *p*²/(*p*² − 1)). The answer is π²/6 = 1.6449340668. Our ten-million-prime result agrees to 8 decimal places. Proven by Euler in 1737; it links primes to circles.
- **b)** Multiply 3/4 × 5/4 × 7/8 × 11/12 × 13/12 × … (each odd prime divided by its neighbouring multiple of 4). The answer is π/4. It wobbles and settles slowly: 0.785412 against 0.785398. Proven (Euler, made rigorous with Dirichlet's work).
- **c)** Pick two whole numbers at random. The chance that no prime divides both is 6/π² ≈ 60.8%. We tried 200,000 random pairs and got 60.7%. Proven (Dirichlet 1849, Cesàro 1881).
- **d)** Multiply (1 − 1/2)(1 − 1/3)(1 − 1/5)… up to *x*, then multiply by the natural log of *x*. The answer heads to *e*<sup>−γ</sup> = 0.561459, where *e* = 2.718… and γ = 0.5772… is Euler's constant. We get 0.561454. Proven by Mertens (1874).
- **e)** The number of primes below *x* is about *x* divided by ln *x*, the logarithm with base *e*. This is the prime number theorem, proven in 1896. The ratio heads to 1 but very slowly: still 1.07 at ten million.
- **f)** Add 1/2 + 1/3 + 1/5 + 1/7 + … and subtract ln(ln *x*). The answer heads to 0.2615 (the Meissel–Mertens constant). Proven by Mertens (1874).

**How sure:** Proven, all six. These are the real connections between the primes and π, *e* and γ.

![Animation: the products for π²/6 and π/4 being built one prime at a time](/n-prime/seeing/pi_from_primes.gif)

*Building π out of primes, one prime at a time.*

### 16. The other kind of connection: coincidences in the digits

![Dot chart of how many leading digits of π, e, the golden ratio and the square root of 2 give a prime number](/n-prime/seeing/constant_prefixes.png)

**What you are looking at.** Take the first few digits of a famous constant and ask whether that number is prime: π gives 3, 31, 314, 3141, 31415, 314159 … Each dot marks a length that gives a prime, checked for the first 300 digits.

**Colours.** One colour per constant.

**What it shows.** 3, 31 and 314159 are prime, and so is the 38-digit number 31415926535897932384626433832795028841. For *e*, lengths 1, 3, 7 and 85 give primes; for the golden ratio, 7, 13, 255 and 280; for √2, 55, 97 and 225. It looks magical, but random digits would give about 3.3 such primes in 300 digits, and each constant gets 3 or 4. (The primality of the longest ones was checked with the standard BPSW test, which has no known failures.)

**How sure:** Coincidence. No theorem links the digits of π or *e* to primes. Compare with picture 15: there the constants come out of the primes for a reason that is proven.

## What is next

- The same pictures for the formulas in the [fault atlas](/n-prime/equations/), so you can see where each one goes wrong.
- More links to nature from the [applications catalogue](/n-prime/applications/), only where the link is real.
