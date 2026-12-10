---
title: "Is the monsoon emergent, and when does a town become a city? Satellite rain and night lights over India"
summary: "Two pre-registered tests of the emergence theory and the time count on open satellite data. Rain: 43 monsoon seasons over India (1983–2025). The monsoon is not a more collective state of the rain field than the dry season, its onset over Kerala is a clear new phase in only about half the years, and entropy production predicts neither the onset nor the season's clock. Night lights: eight dry seasons (2013–2020) over Kerala and its neighbours. A settlement starts to behave as one whole at a few tens of square kilometres of lit area, but light grows with size by one smooth law: there is no special town-to-city size. 4 of 14 predictions pass."
status: In progress
order: 0.659
theme: emergence
date: 2026-12-10T03:20:00-05:00
updated: 2026-12-10T05:29:00-05:00
links:
  - { label: "Paper (Draft v1.0, PDF)", href: "/downloads/science/n-prime/Monsoon-City-Paper-v1.0.pdf" }
  - { label: "Pre-registration (GitHub)", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MONSOON_CITY_PREREG.md" }
  - { label: "Code and write-up: nprime monsoon, citylights", href: "https://github.com/nihalunfc/nprime/blob/main/docs/research/MONSOON_CITY.md" }
  - { label: "Settlements 2019 (GeoJSON, for GIS)", href: "/n-prime/monsoon-city/ge1_settlements_2019.geojson" }
  - { label: "Summary of every test (JSON)", href: "/n-prime/monsoon-city/summary.json" }
  - { label: "When is something emergent?", href: "/n-prime/emergence-theory/" }
  - { label: "The brain's time count (study G5)", href: "/n-prime/sleep-time/" }
parts:
  - { name: "Pre-registration committed before any data were analysed", done: true }
  - { name: "43 monsoon seasons of satellite rain, 293 one-degree cells", done: true }
  - { name: "8 dry seasons of clear, moon-free VIIRS nights, 146 settlements", done: true }
  - { name: "Checks after the run: rank estimator, grid oversampling, regional sharing", done: true }
  - { name: "Rerun on ISRO MOSDAC (INSAT-3D), Bhuvan land use and NASA GPM IMERG", done: false, state: limit, note: "Needs logins and hosts this analysis could not reach" }
  - { name: "Census town populations alongside lit area", done: false, state: limit, note: "Town-level Census of India tables are served from censusindia.gov.in, which this analysis cannot reach, and no verified copy is published elsewhere" }
---
**Study GE1.** Nihal Vellaramkallingal Sulaiman, 10 December 2026.

**The questions.** The emergence theory ([When is something emergent?](/n-prime/emergence-theory/)) calls a whole emergent when it carries at least one nat of information beyond its shuffled parts, and the flagship paper [How much time is there?](/n-prime/quantity-of-time/) counts the time a system keeps as the number of instants N_T its state can tell apart. Two systems that shape life in India put both to a test: (1) Is the summer monsoon an emergent state of the rain field? Is its arrival over Kerala a new phase? Does the entropy a season produces tell when the monsoon comes, and does the season's clock follow entropy? (2) As a settlement grows, when does it start to behave as one whole, and is there a size where a town becomes a city?

**The short answer.**

1. **The monsoon is not more collective than the dry season.** Rain over India is far above one nat in every season, and the pre-monsoon (March–April) is the *more* collective one in most years. The monsoon reorganises rain into regions that swing against each other.
2. **The onset over Kerala is a clear step in about half the years** (52 %, against 14 % of random dates), fast but noisy.
3. **Entropy production does not tell when the monsoon comes**, before the onset or during the season.
4. **The monsoon keeps a weak clock**: one day's rain map tells about 1.55 of twelve 10-day instants of the season apart. That clock does **not** follow entropy production, the second system after the brain where this fails.
5. **A settlement behaves as one whole from a few tens of square kilometres of lit area** (20–39 km² after correcting for the satellite grid), but **light grows with size by one smooth law**: no special town-to-city size.

## Start here: words used on this page

- **Collective information C (nats):** how much the whole's total tells beyond what its parts would give if they moved independently. One nat or more = emergent.
- **Gaussian grade G:** the same idea from variances: G = ½(R − 1 − ln R), where R is how much bigger the variance of the total is than the sum of the parts' variances.
- **Twin test:** how different the before and after look (in nats) across a change. One nat or more = a new phase.
- **Entropy production σ:** how different the rain series looks played backwards; a measure of irreversibility.
- **N_T, the time count:** how many of twelve 10-day blocks of June–September a single day's rain map can tell apart.
- **Pre-registered:** predictions, estimators and pass rules committed at 2:35 AM ET, before any rain or light value was analysed.

## 1. The data

- **Rain:** NOAA's PERSIANN-CDR satellite record, daily, 1983–2025, on 293 one-degree land cells of India (1 March–31 October each year).
- **Night lights:** NASA/NOAA VIIRS Day/Night Band, every night of January–April 2013–2020 that was clear (thermal band warmer than 288 K) and moon-free, over 8–13° N, 74.5–78.5° E: Kerala and the adjoining parts of Karnataka and Tamil Nadu. 47–64 nights a year.
- **Maps:** India and state outlines from DataMeet (Survey of India outline).
- **What could not be used:** ISRO's MOSDAC (INSAT-3D) and Bhuvan land use, NASA's GPM IMERG and the India Meteorological Department's onset archive all need a login or could not be reached from the analysis machine. The open copies above stand in; the code can be pointed at the ISRO and NASA data with one file changed.

## 2. Is the monsoon emergent?

![Left: collective information of all-India rain anomalies, pre-monsoon and monsoon of each year 1983–2025, all far above one nat and the pre-monsoon often higher. Right: Gaussian grade of random blocks of one-degree cells against block size; both seasons cross one nat at about six cells](/n-prime/monsoon-city/ge1_m1_collective.jpg)

**What to notice.** Every season of every year is far above the one-nat line (left), so at the scale of a country the test cannot tell the monsoon from the dry season. Rain becomes collective at about six one-degree cells, roughly 70,000 km², in both seasons (right). The pre-monsoon is the more collective season by the variance grade (median 18.9 against 15.5 nats) and by a rank-based check (27.9 against 15.9; higher in 88 % of years). **Prediction M1 fails.** The likely reason: in March–April a few big weather systems move most of India together, while monsoon active and break spells set central India against the south and the Himalayan foothills, and the opposite swings cancel in the all-India total.

![Left: map of India with the median local rain onset per one-degree cell, earliest in the north-east and the far south, latest in the north-west. Right: change in neighbour correlation from pre-monsoon to monsoon, positive (red) on the west coast and the Deccan, negative (blue) in the north and north-east](/n-prime/monsoon-city/ge1_map_monsoon.jpg)

**Where the monsoon does make rain shared.** The right map shows that neighbouring cells rain together more in the monsoon on the west coast and the Deccan plateau (up to +0.2) and less in the north and north-east.

## 3. Is the onset a new phase?

![Left: Kerala rain aligned on the onset day, median and middle half of 42 years, a rise over a few days. Right: twin statistic per year, about half the bars above one nat](/n-prime/monsoon-city/ge1_m2_onset.jpg)

Across the onset over Kerala the rain changes by a median 1.2 nats; 52 % of years reach one nat, against 14 % of random dates (**M2 fails**, the bar was 75 %). The rise takes about two days but is noisy, and it is clearly a step rather than a ramp in only a third of years (**M2b fails**).

**A fault to know.** The onset here is found from satellite rain alone. On the six years whose official onset date was public in news reports, this rule fires 5 to 22 days earlier than the India Meteorological Department, whose rule also uses winds and outgoing radiation; the satellite product counts May thunderstorms over Kerala as monsoon rain. So this is a test of a *rain onset*, not of the official monsoon onset.

## 4. Entropy, predictability and the monsoon's clock

![Left and middle: entropy production before the onset and during the season against how far that year's onset was from the usual date, no relation. Right: time count against entropy production, no relation](/n-prime/monsoon-city/ge1_m3_entropy.jpg)

- **Entropy and the onset (M3a, M3b: fail).** Neither the irreversibility of the rain series before the onset (ρ = −0.19) nor during the season (ρ = −0.07), nor the heat released by the rain divided by temperature (ρ = −0.09), says whether a year's onset will be near the usual date (19 May on this rule, spread 10 days).
- **The season's clock (M4a: pass).** One day's rain map names the right 10-day block 28 % of the time, against 8 % by chance: N_T ≈ 1.55 instants out of 12, in every year.
- **Time against entropy (M4b: fail).** Years that produce more entropy do not keep more time (ρ = −0.12). In the [brain](/n-prime/sleep-time/) the relation was negative (ρ = −0.31). Two systems now say the time count does not follow entropy production.

## 5. When does a town become a city?

![Map of night lights over Kerala and its neighbours, January–April 2019, with 146 settlements circled: blue below one nat, orange at one nat or more; the orange ones include the larger cities such as Bengaluru, Mysuru, Kochi, Coimbatore, Madurai and Thiruvananthapuram](/n-prime/monsoon-city/ge1_map_city_2019.jpg)

![Left: collective grade of each settlement against its lit area, rising with size, with a spliced control and a check using pixels at least 1.4 km apart. Right: total light against lit area on log axes, one straight line with slope 1.13](/n-prime/monsoon-city/ge1_u1_coherence.jpg)

1. **Bigger settlements light up as one (U1a, U1d: pass).** From night to night, the pixels of a large settlement brighten and dim together, more so the larger it is (ρ = 0.75), even after removing what the whole region shares each night. The shared part shrinks only slowly with size, so every large enough settlement crosses one nat.
2. **The one-nat size is a few tens of square kilometres.** The pre-registered fit gave 3–6 km² (**U1b passes as registered**), but the check after the run shows that neighbouring map pixels repeat the same satellite measurement. Using only pixels at least 1.4 km apart, a settlement behaves as one whole from **20–39 km² of lit area**: the size of a real city rather than a town.
3. **About half of the shared signal is regional (U1c: fails in 2019, passes in 2016).** Pixels of one settlement 2 km or more apart move together twice as strongly (correlation 0.18) as pixels of different settlements 20 km apart (0.07–0.09), but the second number is not zero: some of the night-to-night sharing is haze or the sensor.
4. **No special town-to-city size (U2: smooth).** Total light grows with lit area by one law, L ∝ A^1.13, from 1 km² villages to Bengaluru's 580 km² (right panel). A law with a break never fits better.

## 6. Growth and the lit network

![Map of change in night-light radiance from 2013 to 2020, red where lights grew: around Kochi, Thiruvananthapuram, Coimbatore, Mysuru and the edges of Bengaluru; a few city centres slightly blue](/n-prime/monsoon-city/ge1_map_city_growth.jpg)

Lights grew most around Kochi, Thiruvananthapuram, Kollam, Coimbatore, Mysuru and the outer ring of Bengaluru. A few city centres dimmed slightly; a likely reason is the switch to white LED street lights, whose blue light this sensor does not see.

![Share of lit area in the largest cluster and mean cluster size against brightness threshold, one curve per year 2013–2020; the peak lies near 1 nW, left of the shaded pre-registered range](/n-prime/monsoon-city/ge1_u3_percolation.jpg)

**Percolation (U3a, U3b: not testable).** Inside the pre-registered brightness range (2–80 nW) the lit network never joins up, so the test could not be run. Scanning lower (not pre-registered), it joins up near 1 nW, with cluster sizes that follow the exponent of two-dimensional percolation (1.92–1.99 against 2.05), and that joining point rises every year from 2013 to 2020 (ρ = 0.88): the region's carpet of light is getting denser. It sits close to the sensor's noise floor and spans a reprocessing change, so it is a lead, not a result.

## 7. Faults, dead ends and what could not be done

- ISRO MOSDAC, Bhuvan, NASA GPM IMERG and IMD's onset archive could not be reached; open copies stand in.
- The rain-only onset rule fires 1–3 weeks before the official onset.
- At the scale of all India one nat is too easy; the comparison should have been fixed at the block size where rain first becomes collective.
- The satellite grid repeats each native pixel, which inflated the pre-registered city size.
- The pre-registered percolation range was too bright.
- Without open census town populations, towns and cities are defined by lit area, not by people.

## 8. Downloads and reproduction

- [Paper, Draft v1.0 (PDF)](/downloads/science/n-prime/Monsoon-City-Paper-v1.0.pdf) and [LaTeX source](/downloads/science/n-prime/Monsoon-City-Paper-v1.0-source.tar.gz).
- [Settlements 2019 (GeoJSON)](/n-prime/monsoon-city/ge1_settlements_2019.geojson): 146 points with lit area, total light, collective grade, spliced-control grade and number of nights; opens in QGIS or any web map.
- [Summary of every test (JSON)](/n-prime/monsoon-city/summary.json).
- Code: `pip install -e .[geo]`, then `nprime geo-fetch --cache DIR`, `nprime monsoon --cache DIR`, `nprime citylights --cache DIR`, `nprime geo-figs ...` in the [nprime repository](https://github.com/nihalunfc/nprime). Data stream from public cloud buckets; nothing large is stored.

**Credits.** PERSIANN-CDR (Ashouri et al. 2015, NOAA Climate Data Record); VIIRS nightly data from the Earth Observation Group, Colorado School of Mines, via the World Bank "Light Every Night" archive; DataMeet maps.
