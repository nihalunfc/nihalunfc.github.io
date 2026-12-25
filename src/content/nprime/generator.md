---
title: "Prime generator"
summary: "Generate primes in your browser with the method of your choice: four sieves, two primality tests, or four famous failing formulas. Watch the algorithm work in a live, mathematically exact visual, then download the result as CSV, TXT or compact binary."
status: Live
order: 5.5
theme: atlas
date: 2026-12-06T02:35:00-05:00
updated: 2026-12-10T03:37:00-05:00
links:
  - { label: "Command-line tool for bigger runs", href: "/n-prime/tools/" }
  - { label: "Source of this page (GitHub)", href: "https://github.com/nihalunfc/nihalunfc.github.io/tree/main/public/n-prime/generator" }
parts:
  - { name: "Eratosthenes, segmented, wheel-30 and Atkin sieves", done: true }
  - { name: "Trial division and Miller–Rabin", done: true }
  - { name: "Failing formulas: Euler, Willans", done: true }
  - { name: "Live algorithm visual and π(x) chart", done: true }
  - { name: "CSV, TXT and binary download", done: true }
  - { name: "More formulas: Mills' constant and Rowland's recurrence", done: true }
  - { name: "WebAssembly speed-up", done: false, state: closed, note: "Measured instead: the segmented sieve finds all 50,847,534 primes below 10⁹ in about 7 seconds in a browser worker, within a small factor of a plain C sieve. The page limits are set by memory, the 10-million download cap and the live visual, so a WebAssembly port would not raise them" }
---
<link rel="stylesheet" href="/n-prime/generator/gen.css">

Everything on this page runs on your own device: nothing is sent to a server and no data is downloaded. Choose a method, then either "the first *n* primes" or a range [*a*, *b*]. The picture is not a progress bar. It replays the actual operations of the algorithm (which numbers it crosses out, flips or tests), and the chart plots the exact running count against the classical estimates li(*x*) and *x*/ln *x*.

<div id="npg">
<div class="npg-controls">
<label>Method<select id="npg-method"></select></label>
<label>What to generate<select id="npg-mode"><option value="first">The first n primes</option><option value="range">All primes in a range [a, b]</option></select></label>
<span id="npg-first"><label><span id="npg-n-label">How many primes (n)</span><input id="npg-n" value="1000" inputmode="numeric"></label></span>
<span id="npg-range" hidden><label>From a<input id="npg-a" value="1000000" inputmode="numeric"></label><label>To b<input id="npg-b" value="1100000" inputmode="numeric"></label></span>
<label>Download as<select id="npg-format"><option value="csv">CSV (index, prime)</option><option value="txt">TXT (one per line)</option><option value="bin">Binary .npg (≈1 byte per prime)</option></select></label>
</div>
<div class="npg-btns"><button class="btn primary" id="npg-run" type="button">Generate</button><button class="btn ghost" id="npg-stop" type="button" disabled>Stop</button><button class="btn ghost" id="npg-dl" type="button" disabled>Download</button></div>
<div class="npg-info" id="npg-info"></div>
<p class="npg-status" id="npg-status">Ready.</p>
<p class="npg-note" id="npg-note"></p>
<div class="npg-stage">
<div><canvas id="npg-canvas"></canvas><canvas id="npg-strip" hidden></canvas><p class="npg-label" id="npg-label"></p></div>
<div><canvas id="npg-chart"></canvas></div>
</div>
<table id="npg-runs" hidden><thead><tr><th>Method</th><th>Input</th><th>Found</th><th>Time</th><th>Rate</th></tr></thead><tbody></tbody></table>
</div>

<script src="/n-prime/generator/gen.js" defer></script>

## Limits in the browser

| Method | Largest *b* | Largest range | First *n* up to |
|---|---|---|---|
| Sieve of Eratosthenes | 10<sup>8</sup> | — | 5,000,000 |
| Segmented sieve | 9 × 10<sup>15</sup> | 2 × 10<sup>9</sup> numbers | 10,000,000 |
| Wheel-30 sieve | 10<sup>9</sup> | — | 10,000,000 |
| Sieve of Atkin | 5 × 10<sup>7</sup> | — | 2,000,000 |
| Trial division | 10<sup>12</sup> | 2 × 10<sup>6</sup> numbers | 200,000 |
| Miller–Rabin | 9 × 10<sup>15</sup> | 2 × 10<sup>6</sup> numbers | 200,000 |
| Euler's polynomial | — | — | 1,000,000 outputs |
| Willans' formula | — | — | 13 primes |
| Rowland's recurrence | — | — | 2,000,000 steps |
| Mills' constant | — | — | 7 primes (254 digits) |

Downloads hold up to 10 million primes. For anything bigger, such as every prime below 10<sup>12</sup>, use the [command-line tool](/n-prime/tools/).

## The binary format (.npg)

The file starts with the 8 ASCII bytes `NPRIMEV1`, then the first prime as an 8-byte little-endian integer. After that, each prime is stored as half its gap to the previous one, written as a LEB128 varint. Every gap below 512 fits in one byte, and that covers every prime gap below about 3 × 10<sup>15</sup>. A 0 byte stands for the gap from 2 to 3. Ten lines of Python read it back:

```python
def read_npg(path):
    b = open(path, "rb").read()
    assert b[:8] == b"NPRIMEV1"
    p = int.from_bytes(b[8:16], "little"); out = [p]; i = 16
    while i < len(b):
        h = s = 0
        while True:
            c = b[i]; i += 1; h |= (c & 127) << s; s += 7
            if c < 128: break
        p += 1 if h == 0 else 2 * h; out.append(p)
    return out
```

## How this connects to the research

Each method here is one row of the N Prime [fault table](/n-prime/results/). The four sieves and Miller–Rabin are exact, and they differ only in cost, which the Runs table under the visual measures on your own machine. Trial division is exact but slow. Euler's polynomial and Willans' formula show two of the four ways a prime formula fails: impurity (composites get through) and cost (an exact answer at exponential price).
