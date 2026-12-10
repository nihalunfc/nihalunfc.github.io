---
title: "Visual gallery"
summary: "Every N Prime picture explained in plain language: what you are looking at, how to read it, what to notice, why it matters and where the idea breaks. Spirals, polar rays, prime-counting formulas, Euler's prime-making formula, prime gaps, Goldbach's comet and Gaussian primes."
status: In progress
order: 4
theme: atlas
date: 2026-12-06T01:28:00-05:00
updated: 2026-12-10T04:08:00-05:00
parts:
  - { name: "Pilot figures (primes below 10 million)", done: true }
  - { name: "Phase 1 atlas: layouts, overlays and animations", done: true, added: 2026-12-06 }
  - { name: "Phase 2a: Goldbach comet and Gaussian primes", done: true, added: 2026-12-06 }
  - { name: "Plain-language explanation and colour key for every figure", done: true, added: 2026-12-06 }
  - { name: "Fault atlas: eleven formula families", done: true, note: "Section 4: one panel per family, from the sieve to Mills and Rowland, plus a purity-against-coverage summary." }
  - { name: "Interactive gallery", done: true, note: "The 3D lab (/n-prime/3d/) and the in-browser generator (/n-prime/generator/) are the interactive versions of these pictures." }
  - { name: "Wallpapers, GIFs and videos", done: true, note: "Section 7 and the Prime Atlas v1.0.0 render pack on /n-prime/tools/ (stills, wallpapers, GIFs, 1080p videos)." }
---
This gallery is written so that anyone who knows multiplication can follow it. Each picture has five short parts: **what you see**, **how to read it**, **what to notice**, **why it matters**, and **where it breaks** (every pattern and every formula here has a limit, and finding those limits is what N Prime is about). A fold-out under each picture gives the deeper maths for readers who want it.

## Start here: five words used on this page

- **Prime:** a whole number above 1 that only 1 and itself divide exactly. 2, 3, 5, 7, 11 and 13 are prime. 12 is not, because 12 = 3 × 4.
- **Composite (non-prime):** a whole number above 1 that is not prime, such as 4, 9 or 1,681 = 41 × 41.
- **Remainder:** what is left over after dividing. 17 ÷ 6 = 2 remainder 5. Mathematicians write this as "17 ≡ 5 (mod 6)". Many patterns below are really patterns in remainders.
- **Formula:** a rule that turns a number *n* into another number, such as *n*² + *n* + 41. Some formulas try to make primes; others try to count them.
- **Log scale:** an axis where each step is 10 times bigger than the last (10, 100, 1,000 …), so tiny and huge numbers fit on one chart.

**The colour key.** Every picture uses the same colours. Cream is a plain prime. **Blue** is a prime that a formula made, or the first group in a picture. **Red** is a non-prime that a formula made: a failure. **Orange** and **green** mark other groups, and each picture's legend says which. The colours are checked to stay distinct for colour-blind readers.

All figures are made by the open tool [`nprime`](https://github.com/nihalunfc/nprime) with `nprime gallery`, from primes the tool computes and checks itself. They are CC BY 4.0: free to use with credit to Nihal Sulaiman, N Prime, nihalsulaiman.com.

## 1. Primes on spirals

### The Ulam spiral

![Left: the numbers 1 to 81 written in a square spiral with the primes shaded cream. Right: 40,401 numbers in the same spiral, primes as cream dots, with the outputs of Euler's formula in blue along a diagonal and its failures as red crosses](/n-prime/gallery/g01_ulam_how.jpg)

**What you see.** On the left, the numbers 1 to 81 written in a square spiral: 1 in the middle, 2 to its right, then turning left at every corner. Primes are cream squares. On the right, the same spiral carried on to 40,401 numbers, with only the primes drawn as dots.

**How to read it.** Each dot is one prime, sitting where its number falls on the spiral. Blue squares are the outputs of Leonhard Euler's formula *n*² + *n* + 41 that are prime; red crosses are its outputs that are not.

**What to notice.** The primes are not sprinkled evenly. They bunch up along diagonal lines, and some diagonals are much busier than their neighbours. Euler's outputs all fall on one of the busiest.

**Why it matters.** Stanisław Ulam found this in 1963 while doodling in a meeting. A diagonal on the spiral is the list of outputs of one formula of the form 4*n*² + *bn* + *c*, so a busy diagonal is a formula that is unusually good at hitting primes. That turns a picture into a measurable question: which formulas hit the most primes, and why?

**Where it breaks.** No diagonal is all primes. Euler's formula fails for the first time at *n* = 40, where it gives 1,681 = 41 × 41, and it fails more and more often after that.

<details><summary>For the maths-curious</summary>

The Bateman–Horn conjecture predicts how many primes a polynomial produces, through a constant that measures how often the polynomial avoids small prime factors. For *n*² + *n* + 41 that constant is about 6.6, far above typical. N Prime's hypothesis H2 compared prime counts on 1,005 spiral diagonals with the Bateman–Horn prediction and found they agree (see the [results page](/n-prime/results/)).
</details>

### Close-up: every number in its cell

![The centre of the Ulam spiral with every number from 1 to 1,849 written in its cell, primes cream, Euler's prime outputs blue, and 1,681 red](/n-prime/gallery/g02_ulam_numbers.jpg)

**What you see.** The middle of the Ulam spiral, with every number from 1 to 1,849 written in its own square so you can check any of them by hand.

**How to read it.** Cream cells are primes, dark cells are not. Blue cells are the 40 outputs of Euler's formula from 41 to 1,601. The single red cell, near the bottom-right corner, is 1,681.

**What to notice.** Pick any cream number (other than 2, 3, 5 and 7) and try to divide it by 2, 3, 5 or 7: it will not go. The blue cells line up along diagonal lines. 1,681 is the first output of Euler's formula that is not prime.

**Why it matters.** It shows that the spiral is just ordinary counting laid out in a different shape. The diagonals are real, not an artefact of drawing millions of tiny dots.

**Where it breaks.** At this size the spiral is still too small to tell a real pattern from a lucky one. The bigger pictures and the statistics on the results page are what make the case.

### The Sacks spiral

![Primes below 250,000 on a smooth spiral, with perfect squares on a horizontal line to the right and Euler's formula as a blue curve with red crosses](/n-prime/gallery/g03_sacks.jpg)

**What you see.** The 22,044 primes below 250,000 on a smooth spiral instead of a square one.

**How to read it.** Each number *n* sits at a distance √*n* from the centre, and the spiral makes one full turn between one perfect square and the next (1, 4, 9, 16 …). So all perfect squares line up on the green line to the right. Euler's formula is the blue curve; its failures are red crosses.

**What to notice.** The green line of squares is empty, because a perfect square (bigger than 1) can never be prime. Other curves are crowded. Euler's formula follows one of the densest curves.

**Why it matters.** Robert Sacks designed this layout in 1994 so that the square spiral's broken diagonals become smooth curves. Any formula of the form *n*² + *bn* + *c* traces one curve, so the busy curves are the good prime-making formulas.

**Where it breaks.** The curves only show that a formula is better than average. None of them is made of primes only, and the red crosses on Euler's curve become more common the further out you go.

### The hexagonal spiral

![Primes below 40,000 on a hexagonal spiral, coloured blue if one more than a multiple of 6 and orange if one less](/n-prime/gallery/g04_hexagon.jpg)

**What you see.** The same counting idea on a honeycomb: numbers wind outward in hexagonal rings. Every prime below 40,000 is drawn.

**How to read it.** Every prime above 3 is either one more than a multiple of 6 (7, 13, 19 …, blue) or one less (5, 11, 17 …, orange). There is no third option, because any other number is divisible by 2 or 3.

**What to notice.** The primes form streaks, and each streak is mostly one colour. The streaks point in different directions in each of the six wedges.

**Why it matters.** It is a fair test. If a pattern were a deep property of the primes, it should look the same on any grid. Instead the streaks change direction with the grid, which shows that part of what every spiral shows comes from the grid and the remainders, not from the primes alone.

**Where it breaks.** One picture cannot say how much of the pattern is grid and how much is primes. That needs the statistical tests on the results page.

## 2. Primes as distance and angle

### Straight rays: primes up to 200,000

![Primes below 200,000 placed at distance p and angle p radians, forming straight rays, coloured by last digit](/n-prime/gallery/g05_polar_rays.jpg)

**What you see.** Each prime *p* is placed *p* units from the centre, at an angle of *p* radians (one radian is about 57°, so this turns the prime round and round many times). The result is a sunburst of straight rays.

**How to read it.** Colour is the last digit of the prime: 1 blue, 3 orange, 7 green, 9 cream. Dark gaps between rays are places where no prime ever lands.

**What to notice.** Each ray is a single colour. There are 710 possible rays, but only 280 of them carry primes.

**Why it matters.** 710 radians is almost exactly 113 full turns (because 355/113 is a famous near-perfect value of π). So numbers 710 apart land on nearly the same ray, and each ray is a set of numbers with the same remainder after dividing by 710. A ray whose remainder is even, or divisible by 5 or 71, can never hold a prime (except 2, 5 and 71 themselves). That is why rays are empty, and why each ray has one last digit: the remainder fixes it.

**Where it breaks.** The rays look like a hidden law of the primes, but they are not. They come from how 710 fits around a circle. N Prime's test H3 confirmed that the rays are explained by remainders alone, and nothing more (permutation test, *p* = 0.088).

<details><summary>For the maths-curious</summary>

Dirichlet's theorem says each of the 280 allowed remainders mod 710 gets the same share of primes in the long run, so every lit ray is equally bright on average. The plot was made popular by Grant Sanderson (3Blue1Brown) in 2019.
</details>

### Spiral arms: the same plot, zoomed in

![Primes below about 8,700 at distance p and angle p, forming curved spiral arms, coloured by remainder after dividing by 4](/n-prime/gallery/g06_polar_spirals.jpg)

**What you see.** The same rule as above, zoomed in to distance 6,000. The straight rays have become curved spiral arms.

**How to read it.** Blue primes leave remainder 1 after dividing by 4 (5, 13, 17, 29 …); orange primes leave remainder 3 (3, 7, 11, 19 …).

**What to notice.** There are 44 arms, but only 20 of them carry primes, and blue and orange arms take turns.

**Why it matters.** Close in, the trick is that 44 radians is almost exactly 7 full turns (44/7 is the school value of 2π). Numbers 44 apart sit side by side and curl into 44 arms. Arms for even numbers or multiples of 11 stay empty. Because 44 is a multiple of 4, each arm has one remainder after dividing by 4, which is why each arm is one colour.

**Where it breaks.** The two colours are almost exactly balanced, as Dirichlet's theorem predicts, but not perfectly: below a given size, orange (remainder 3) is usually slightly ahead. That small lead is called Chebyshev's bias, and it is measured on the [results page](/n-prime/results/).

### Zoom out from 200 to 2 million

<video src="/n-prime/gallery/g07_polar_zoom.mp4" poster="/n-prime/gallery/g07_polar_zoom_poster.jpg" controls autoplay muted loop playsinline style="width:100%;max-width:560px;display:block;" aria-label="Animated zoom out of the polar prime plot from radius 200 to 2 million, coloured by last digit"></video>

**What you see.** One continuous zoom out of the plot above, from distance 200 to 2 million. The caption at the top names the pattern on screen.

**How to read it.** Colours are last digits, as in the ray picture. The number under the caption is how far out the picture reaches.

**What to notice.** The picture changes character three times: loose spiral arms, then 44 curved arms, then 710 straight rays, which stay all the way out.

**Why it matters.** The same primes give completely different-looking patterns at different zoom levels. Each pattern comes from a fraction that is close to 2π (6 ≈ 2π × 1, 44 ≈ 2π × 7, 710 ≈ 2π × 113). That is a warning for every prime picture: ask whether the pattern is in the primes or in the way they are drawn.

**Where it breaks.** Further out still, the next good fraction for 2π takes over and the rays slowly bend again. No zoom level shows the primes "as they really are".

## 3. Counting primes

### Three shortcut formulas, and how wrong they are

![Error of three prime-counting formulas from 10 to 10 million: x over ln x falls further below zero, Li(x) rises slowly above, and Riemann's R(x) wobbles around zero](/n-prime/gallery/g08_counting.jpg)

**What you see.** How far three famous formulas are from the true number of primes up to *x*, for every *x* from 10 to 10 million.

**How to read it.** The horizontal line at 0 is a perfect guess. The blue-tinted area above it means the formula guesses too many primes; the orange-tinted area below means too few. Both axes use log scales so small and large errors are visible together.

**What to notice.** The orange line (*x* / ln *x*, Gauss's first guess) drifts further and further below zero: at 10 million it is 44,158 short of the true 664,579. The blue line (Li(*x*), Gauss's better guess) is always a little too high, 338 too many at 10 million. The green line (Riemann's *R*(*x*)) stays close to zero and keeps flipping between too many and too few.

**Why it matters.** Counting primes one by one gets slow for very large numbers. These formulas give the count almost instantly, and the Prime Number Theorem (proved in 1896) says the first two are right "in proportion" as *x* grows. The chart shows how good "right in proportion" really is.

**Where it breaks.** Every one of these formulas is an approximation and never exactly right. Li(*x*) looks as if it is always too high, but John Littlewood proved in 1914 that it eventually dips below the true count, somewhere far beyond anything that can be plotted.

### Building the prime staircase out of waves

![The step function psi of x up to 60, with approximations built from 3, 20 and 100 zeta zeros getting closer to the steps](/n-prime/gallery/g09_explicit_psi.jpg)

**What you see.** A staircase (cream) that jumps up at every prime, and three attempts to rebuild it from waves: with 3 waves (orange), 20 waves (green) and 100 waves (blue).

**How to read it.** The thin vertical lines mark the primes 2, 3, 5, 7, 11 … Where the staircase jumps, there is a prime (or a power of a prime such as 4, 8 or 9, which give smaller jumps). The closer a coloured line hugs the staircase, the better it has rebuilt the primes.

**What to notice.** Three waves give only a smooth wobble. One hundred waves give sharp steps in the right places, with a small ripple left at each jump.

**Why it matters.** In 1859 Bernhard Riemann showed that the primes can be rebuilt exactly from waves, one for each zero of a special function called the zeta function. This is the link between primes and the Riemann Hypothesis, for 165 years one of the most famous unsolved problems in mathematics: it says all those waves grow at the same slow rate, which would keep the prime count close to Li(*x*). A computer-checked proof was announced in November 2026 and is still being checked by others (see the [survey](/n-prime/survey/)).

**Where it breaks.** Any finite number of waves leaves a ripple at every step (like the ringing in a sound clip that has been cut off sharply). The formula is exact only with all of the infinitely many waves.

<details><summary>For the maths-curious</summary>

The staircase is Chebyshev's function ψ(*x*), the sum of ln *p* over all prime powers *p*ᵏ ≤ *x*. The explicit formula is ψ(*x*) = *x* − Σ *x*^ρ/ρ − ln 2π − ½ ln(1 − *x*⁻²), summed over the non-trivial zeros ρ = ½ + *iγ* of ζ(*s*) (taking their real parts in pairs). The ripple at each step is the Gibbs phenomenon.
</details>

### Counting primes with waves (animation)

![Animation: the count of primes up to 60 rebuilt from 0, 1, 2, 3 … 300 zeta zeros, with the error shaded red shrinking at each step](/n-prime/gallery/g10_explicit_pi.gif)

**What you see.** The number of primes up to *x* (the cream staircase, which steps up by 1 at each green tick on the bottom) and Riemann's formula (blue), rebuilt with more and more waves: 0, 1, 2, 3, 5, 10 … up to 300.

**How to read it.** The red shading is the error, the gap between the formula and the truth. The caption gives the number of waves and the average error.

**What to notice.** With no waves, the formula is a smooth curve that misses every step. Each new wave pushes it closer, and by 300 waves the red shading has almost vanished and the average error is about 0.03.

**Why it matters.** It shows the explicit formula working: information about where the primes are is stored in the zeros of the zeta function.

**Where it breaks.** Each new wave helps less than the one before, and for larger *x* you need far more waves to get the same sharpness. It is a beautiful formula, but not a fast way to find primes.

## 4. Formulas that try to make primes

### Euler's n² + n + 41: perfect for 40 steps, then it slips

![Top: one bar per output of Euler's formula for n from 0 to 99, blue for prime and red for not prime. Bottom: the share of outputs that are prime falls from 100% to 48.3% by n = 3,000, far above the dashed line for ordinary numbers](/n-prime/gallery/g11_euler_purity.jpg)

**What you see.** At the top, one bar for each of the first 100 outputs of *n*² + *n* + 41: blue if prime, red if not. At the bottom, the share of all outputs so far that are prime, up to *n* = 3,000.

**How to read it.** The green zone on the left is the perfect stretch, *n* = 0 to 39, where every output is prime. The dashed grey line is the share you would expect from ordinary numbers of the same size.

**What to notice.** The first red bar is at *n* = 40 (1,681 = 41 × 41). After that, reds appear more and more often, and the share of primes falls to 48.3% by *n* = 3,000. But it stays far above the dashed line: about 8 times better than chance.

**Why it matters.** People have looked for a formula that gives only primes for centuries. Euler's, from 1772, is one of the best simple ones, and it is a clear example of N Prime's main question: every prime formula fails, so how and where does each one fail?

**Where it breaks.** No polynomial (a formula made of powers of *n*) can produce only primes. Christian Goldbach proved this in 1752. The red bars are not bad luck: they are guaranteed.

### The fault atlas: eleven ways to make primes, and how each one fails

![Twelve panels. The sieve's prime count; four polynomials (Euler, shifted Euler, Legendre, Fung–Ruby) with blue primes and red crosses for composites; the Jones–Sato–Wada–Wiens polynomial with all 2,000 random inputs negative; Mills' primes growing in digits; Willans' formula taking twice as long for each prime; Rowland's recurrence giving primes out of order; Mersenne and Fermat numbers mostly composite; and a summary plot of purity against coverage](/n-prime/gallery/g15_fault_atlas.jpg)

**What you see.** One panel for each family of prime-making formulas, side by side: the sieve (the ground truth), four polynomials, the 26-variable polynomial of Jones, Sato, Wada and Wiens, Mills' constant, Willans' formula, Rowland's recurrence, Mersenne numbers and Fermat numbers. The last panel puts them all on one chart.

**How to read it.** In the polynomial panels, a blue dot is a prime output and a red cross is a composite one. Every panel title says in one line how that family fails. In the last panel, "purity" (up) is the share of outputs that are prime, and "coverage" (across) is the share of all primes the formula ever produces.

**What to notice.** Every polynomial has a first failure: Euler's at *n* = 40, the shifted Euler at 80, Legendre's 2*n*² + 29 at 29, Fung–Ruby at 43. The 26-variable polynomial is the opposite case: it gives every prime and nothing else as its positive values, but not one of 2,000 random inputs came out positive. Rowland's recurrence gives only primes (apart from 1), but just 29 different ones in a million steps, and out of order. Only 12 of the first 60 prime exponents give a Mersenne prime, and only the first five Fermat numbers are prime. Mills' formula and Willans' formula are pure, but Mills needs the primes before its constant can be written down, and Willans' takes twice as long for each new prime.

**Why it matters.** This is N Prime's main question in a single picture. In the summary panel, only two formulas reach the top-right corner where every output is prime and every prime appears: the sieve and Willans' formula. Willans' is far too slow to use, and the sieve is a procedure, not a formula.

**Where it breaks.** Each panel is a finite sample, so it shows where a formula fails but not that it must fail for ever. Those proofs come from theorems: Goldbach (1752) for polynomials, and the Mersenne and Fermat factorisations listed in their panels. The figure is rebuilt with `python -m nprime.fault_atlas out.jpg`.

## 5. Gaps between primes

![Bar chart of gaps between consecutive primes below 10 million on a log scale, coloured by remainder after dividing by 6; gap 6 is the tallest bar](/n-prime/gallery/g12_gaps.jpg)

**What you see.** For every pair of neighbouring primes below 10 million, the gap between them (for example 23 to 29 is a gap of 6), and how often each gap size happens.

**How to read it.** Each bar is one gap size; its height is how many times that gap appears (log scale). Colour is the remainder after dividing the gap by 6: blue for multiples of 6, orange for remainder 2, green for remainder 4. The tiny cream bar at 1 is the only odd gap, from 2 to 3.

**What to notice.** Gap 6 is the most common of all (99,987 times), more common than gap 2 (58,980) or gap 4 (58,621). All along the chart, the blue bars stand taller than their neighbours. Large gaps are rare but they do happen: the longest below 10 million is 154.

**Why it matters.** A gap that is a multiple of 6 lets both primes avoid being divisible by 2 and by 3 at the same time, so these gaps are favoured. This is the same remainder idea that drives the spirals. Small gaps also lead to famous open questions, such as whether there are infinitely many twin primes (gap 2).

**Where it breaks.** The bar chart shows how often each gap happens but not when. Simple random models of the primes (Cramér's) miss the multiples-of-6 effect; a better model (Granville's) fixes it. Both are compared on the [results page](/n-prime/results/).

## 6. Beyond ordinary primes

### Goldbach's comet

![Scatter plot of the number of ways to write each even number up to 2 million as a sum of two primes, split into coloured bands by divisibility by 3 and 5](/n-prime/gallery/g13_goldbach.jpg)

**What you see.** For every even number up to 2 million, the number of ways to write it as the sum of two primes. For example 100 = 3 + 97 = 11 + 89 = 17 + 83 = 29 + 71 = 41 + 59 = 47 + 53, so 100 has 6 ways.

**How to read it.** Each dot is one even number (across) and its number of ways (up). Colour shows what the even number is divisible by: cream for neither 3 nor 5, orange for 5 only, blue for 3 only, green for both (multiples of 15).

**What to notice.** No dot ever reaches zero: every even number has at least one way. The cloud widens like a comet's tail, and it splits into clean coloured bands. Multiples of 15 have the most ways, then multiples of 3, then multiples of 5.

**Why it matters.** In 1742 Christian Goldbach guessed that every even number above 2 is a sum of two primes. It has been checked by computer up to 4 × 10¹⁸, but nobody has proved it. The comet shows why most mathematicians believe it: the number of ways grows quickly, so running out seems impossible. The bands are predicted exactly by a formula of Hardy and Littlewood (1923).

**Where it breaks.** A picture, however big, is not a proof. Goldbach's conjecture is still open.

### Gaussian primes

![Grid of Gaussian integers a + bi from -40 to 40 with Gaussian primes marked: orange on the axes, blue elsewhere, green for 1 + i and its partners](/n-prime/gallery/g14_gaussian.jpg)

**What you see.** A grid of "complex" whole numbers *a* + *bi*, where *i* is a number with *i* × *i* = −1. Across is *a*, up is *b*. Each coloured square is a prime in this bigger number system.

**How to read it.** Orange squares on the axes are ordinary primes such as 3, 7, 11 and 19 that stay prime here. Blue squares are new primes such as 2 + *i*. The green squares in the middle are 1 + *i* and its partners.

**What to notice.** Some ordinary primes are missing. 5 is not prime here, because 5 = (2 + *i*)(2 − *i*). The whole pattern looks the same after a quarter turn or a mirror flip.

**Why it matters.** It shows that "prime" depends on which numbers you allow. A prime such as 5, 13 or 17 that is one more than a multiple of 4 splits in two, because it is a sum of two squares (5 = 2² + 1²). A prime such as 3, 7 or 11 that is one less than a multiple of 4 is never a sum of two squares, so it stays prime. Pierre de Fermat stated this rule in 1640. Gaussian primes are used in number theory and in some error-correcting codes.

**Where it breaks.** The picture's symmetry comes from the four "units" 1, −1, *i* and −*i*, which can be multiplied into any prime without changing it. Beyond that symmetry, the Gaussian primes look as irregular as the ordinary ones.

A 3D version is in the [3D lab](/n-prime/3d/).

## 7. Wallpapers

![4K desktop wallpaper of the polar prime plot](/n-prime/atlas/wallpaper_polar_4k.jpg)

![Phone wallpaper of the Sacks spiral](/n-prime/atlas/wallpaper_sacks_iphone.jpg)

**What you see.** Two of the pictures above made as wallpapers, without labels: the polar plot of primes up to 60,000 for a 4K screen, and the Sacks spiral of primes up to 400,000 for a phone.

**How to read them.** Each light dot is one prime, placed exactly as in sections 1 and 2.

Make your own at any size with the free tool: `nprime wallpaper polar --preset 4k` (also `1440p`, `8k`, `ultrawide`, `macbook`, `iphone`, `android`, `ipad`, `square`, `instagram`).

## More pictures

The interactive versions of these pictures are in the [3D lab](/n-prime/3d/) and the [prime generator](/n-prime/generator/), which runs in the browser. Full-size stills, wallpapers, GIFs and 1080p videos are in the Prime Atlas render pack on the [tools page](/n-prime/tools/). The paper figures and the statistics behind the claims on this page are on the [results page](/n-prime/results/). Earlier, unlabelled versions of these pictures are kept in the site archive.
