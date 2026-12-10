---
title: "Tools"
summary: "Open tools to rebuild every N Prime figure on your own computer and export images, GIFs, videos and wallpapers, with a light watermark that never blocks the picture."
status: Live
order: 5
theme: atlas
date: 2026-12-06T01:28:00-05:00
updated: 2026-12-10T03:39:00-05:00
links:
  - { label: "Source code (GitHub)", href: "https://github.com/nihalunfc/nprime" }
  - { label: "Prime Atlas v1.0.0 downloads (GitHub release)", href: "https://github.com/nihalunfc/nprime/releases/tag/v1.0.0" }
  - { label: "Prime generator in your browser", href: "/n-prime/generator/" }
parts:
  - { name: "Core library: prime store, sieve, layouts, scoring harness", done: true }
  - { name: "Command line and Python API", done: true }
  - { name: "Exports: PNG, GIF, MP4, WebM, wallpapers", done: true }
  - { name: "Prime generator in the browser", done: true, added: 2026-12-06 }
  - { name: "Prime Atlas v1.0.0 release with a ready-made render pack", done: true, added: 2026-12-07 }
  - { name: "SVG export", done: true }
  - { name: "Local web studio", done: true }
---
**No install needed for a quick look:** the [prime generator](/n-prime/generator/) runs eight methods in your browser, with a live visual and CSV, TXT or binary download.

## Prime Atlas v1.0.0 (7 December 2026)

**Download ready-made visuals** from the [v1.0.0 release](https://github.com/nihalunfc/nprime/releases/tag/v1.0.0): 4096-pixel stills, 4K, ultrawide, iPhone and Android wallpapers, GIFs and 1080p videos, or all of them in one zip. They are free to use, share and adapt under CC BY 4.0, with the credit "N Prime by Nihal Sulaiman, nihalsulaiman.com".

**Or make your own at any size** with the open tool `nprime` (MIT licence, code at [github.com/nihalunfc/nprime](https://github.com/nihalunfc/nprime)). Eight still scenes, four animations, eleven wallpaper presets or any width × height, and three colour themes.

![Twin primes in gold on the Ulam spiral](/n-prime/atlas/atlas-twins.jpg)

**Twin primes on the Ulam spiral.** Every prime *p* where *p* + 2 or *p* − 2 is also prime, in gold, over all other primes. `nprime render twins --size 4096 --out twins.png`

![Gaussian primes as an ultrawide wallpaper](/n-prime/atlas/atlas-gaussian-ultrawide.jpg)

**Gaussian primes, ultrawide wallpaper.** `nprime wallpaper gaussian --preset ultrawide --out gaussian.png`

![The Ulam spiral filling in from the centre](/n-prime/atlas/atlas-ulam-grow.gif)

**The Ulam spiral filling in**, one ring at a time. `nprime animate ulam-grow --out ulam.gif`

## Install

```bash
pip install git+https://github.com/nihalunfc/nprime
```

You need Python 3.10 or newer. For MP4 and WebM export, also install [ffmpeg](https://ffmpeg.org/). Everything runs on your own computer, and prime data is computed locally, so there is nothing large to download.

## Commands

| Command | What it does |
|---|---|
| `nprime count 1e10` | Exact π(*x*) by segmented sieve (455,052,511 in about 3 s) |
| `nprime verify --upto 1e12` | Checks every π(10<sup>k</sup>) against the published values |
| `nprime store build store/ --upto 1e9` | Writes the compact prime store (1 byte per prime) with a SHA-256 manifest |
| `nprime list` | Lists every scene, animation, wallpaper preset, theme and overlay |
| `nprime render ulam --size 4096 --overlay euler --out ulam.png` | Still image. Scenes: `ulam`, `twins`, `sacks`, `polar`, `hex`, `wheel`, `gaussian`, `density`. Overlays (Ulam and Sacks): `euler`, `legendre`, `fung_ruby`, `euler79` |
| `nprime render polar --n 20000 --out polar.svg` | Vector export: give the output a `.svg` name. Each prime becomes one circle at its exact position, so the file scales to any print size. Scenes with more than 250,000 points, or drawn as a density map, keep a raster layer inside the SVG, because no browser can draw millions of circles |
| `nprime studio` | Local web studio: opens a page at `http://localhost:8765/` to pick a scene, size, theme and count, see the picture, and download it as PNG or SVG. It runs on your own computer and listens only on localhost |
| `nprime wallpaper polar --preset iphone --out wall.png` | Wallpaper presets: `4k`, `1440p`, `1080p`, `8k`, `ultrawide`, `macbook`, `iphone`, `android`, `ipad`, `square`, `instagram`, or any `WxH` |
| `nprime animate polar-zoom --out zoom.mp4` | Animation as `.mp4`, `.webm` or `.gif`: `polar-zoom`, `sacks-grow`, `ulam-grow`, `explicit` (π(*x*) from zeta zeros) |
| `nprime pack --out my-pack/` | Renders the whole release pack: stills, wallpapers, GIFs and videos (about 2 minutes) |
| `nprime score` | Prints the fault table: purity, coverage and first failure of every formula |
| `nprime atlas --out atlas/` | Rebuilds every figure and result on the [results page](/n-prime/results/) |

Options for images: `--theme night|paper|aurora`, `--corner auto|br|bl|tr|tl`, and `--academic` (no visible mark, credit kept in the file metadata).

## Python API

```python
from nprime.sieve import prime_pi, primes_between
from nprime import scenes
from nprime.export import save_png

prime_pi(10**10)                     # 455052511
p = primes_between(10**12, 10**12 + 10**6)
save_png(scenes.sacks(2048, 2048, n=10**6, overlay="euler"), "sacks.png")
```

## Watermark

Every export has a small "N Prime · nihalsulaiman.com" mark, about 1.5% of the image height, at 18% opacity. It goes in whichever corner has the least detail, so it never covers the pattern. The same credit is written into the file metadata (PNG text chunks, MP4 tags, SVG `<metadata>`), so it survives cropping.

## Data

Primes are never downloaded: the sieve regenerates any range faster than most connections could download it. For anyone who wants to host data, the repository's [storage notes](https://github.com/nihalunfc/nprime/blob/main/docs/STORAGE.md) give measured sizes. Primes to 10<sup>9</sup> take 28.5 MB, about 4.5 bits per prime. The first 12,000 zeta zeros take 52 KB.

## Coming next

The full fault-atlas overlays for every formula family.
