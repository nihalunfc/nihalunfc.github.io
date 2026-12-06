---
title: "Tools"
summary: "Open tools to rebuild every N Prime figure on your own computer and export images, GIFs, videos and wallpapers, with a light watermark that never blocks the picture."
status: Live
order: 5
date: 2026-12-06T01:28:00-05:00
updated: 2026-12-06T02:35:00-05:00
links:
  - { label: "Source code (GitHub)", href: "https://github.com/nihalunfc/nprime" }
  - { label: "Prime generator in your browser", href: "/n-prime/generator/" }
parts:
  - { name: "Core library: prime store, sieve, layouts, scoring harness", done: true }
  - { name: "Command line and Python API", done: true }
  - { name: "Exports: PNG, GIF, MP4, WebM, wallpapers", done: true }
  - { name: "Prime generator in the browser", done: true, added: 2026-12-06 }
  - { name: "SVG export", done: false }
  - { name: "Local web studio", done: false }
---
**No install needed for a quick look:** the [prime generator](/n-prime/generator/) runs eight methods in your browser, with a live visual and CSV, TXT or binary download.

**`nprime` v0.1.0 is out.** It is free and open source (MIT), and the images it makes are CC BY 4.0. Code: [github.com/nihalunfc/nprime](https://github.com/nihalunfc/nprime).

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
| `nprime render ulam --size 4096 --overlay euler --out ulam.png` | Still image. Scenes: `ulam`, `sacks`, `polar`, `hex`, `wheel`, `density`. Overlays: `euler`, `legendre`, `fung_ruby`, `euler79` |
| `nprime wallpaper polar --preset iphone --out wall.png` | Wallpaper presets: `4k`, `1440p`, `1080p`, `8k`, `ultrawide`, `macbook`, `iphone`, `android`, `ipad`, `square`, `instagram` |
| `nprime animate polar-zoom --out zoom.mp4` | Animation as `.mp4`, `.webm` or `.gif`; also `explicit` (π(*x*) from zeta zeros) |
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

Every export has a small "N Prime · nihalsulaiman.com" mark, about 1.5% of the image height, at 18% opacity. It goes in whichever corner has the least detail, so it never covers the pattern. The same credit is written into the file metadata (PNG text chunks, MP4 tags), so it survives cropping.

## Data

Primes are never downloaded: the sieve regenerates any range faster than most connections could download it. For anyone who wants to host data, the repository's [storage notes](https://github.com/nihalunfc/nprime/blob/main/docs/STORAGE.md) give measured sizes. Primes to 10<sup>9</sup> take 28.5 MB, about 4.5 bits per prime. The first 12,000 zeta zeros take 52 KB.

## Coming next

A local web studio, SVG export, and the full fault-atlas overlays for every formula family.
