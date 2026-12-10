// N Prime generator: page logic, live visual and downloads.
// The canvas on the left replays the worker's real operation trace; the
// chart on the right plots the real running count against theory.
// Nihal Sulaiman, N Prime (nihalsulaiman.com). MIT licence.
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const root = $('#npg');
  if (!root) return;

  // ------------------------------------------------------------ methods --
  const M = {
    erato: {
      name: 'Sieve of Eratosthenes', family: 'sieve', view: 'grid', max: 1e8, firstMax: 5e6,
      eq: 'For each prime <i>p</i> ≤ √<i>b</i>: cross out <i>p</i>², <i>p</i>² + <i>p</i>, <i>p</i>² + 2<i>p</i>, … ≤ <i>b</i>. What is never crossed out is prime.',
      why: 'Every composite <i>n</i> has a prime factor ≤ √<i>n</i>, so it is crossed out by that factor. Starting at <i>p</i>² is enough because smaller multiples of <i>p</i> were already crossed out by smaller primes.',
      cost: 'Time O(<i>b</i> log log <i>b</i>), memory O(<i>b</i>).', verdict: ['ok', 'Exact. An algorithm, not a formula.'],
      visual: 'Each cell is an integer. When a prime <i>p</i> crosses out its multiples, they take <i>p</i>\'s colour; numbers below <i>p</i>² that are still uncrossed are now proven prime and turn gold.'
    },
    segmented: {
      name: 'Segmented sieve', family: 'sieve', view: 'grid', max: 9e15, span: 2e9, firstMax: 1e7,
      eq: 'Split [<i>a</i>, <i>b</i>] into windows of 2<sup>18</sup>. In each window, cross out odd multiples of every prime <i>p</i> ≤ √<i>b</i>, starting at max(<i>p</i>², ⌈<i>a</i>/<i>p</i>⌉·<i>p</i>).',
      why: 'The same mathematics as Eratosthenes, but only one window is in memory at a time, so it can sieve a slice near 10<sup>15</sup> without storing everything below it. This is the method the N Prime study uses for its ground truth.',
      cost: 'Time O((<i>b</i> − <i>a</i>) log log <i>b</i> + √<i>b</i>), memory O(√<i>b</i>).', verdict: ['ok', 'Exact. The study\'s ground truth.'],
      visual: 'The grid shows the first window being sieved, odd numbers only (even cells stay dark). The strip under it fills one block per window, shaded by how many primes it held.'
    },
    wheel30: {
      name: 'Wheel-30 sieve', family: 'sieve', view: 'grid', max: 1e9, firstMax: 1e7,
      eq: 'Keep only <i>n</i> ≡ 1, 7, 11, 13, 17, 19, 23, 29 (mod 30). For each prime <i>p</i> ≥ 7, cross out <i>p</i>·<i>q</i> for every <i>q</i> ≥ <i>p</i> on the wheel.',
      why: 'Every prime above 5 is coprime to 30 = 2·3·5, so 22 of every 30 numbers can be skipped before sieving. Eight residues fit exactly in one byte.',
      cost: 'Time O(<i>b</i> log log <i>b</i>), memory <i>b</i>/30 bytes (73% less than a plain sieve).', verdict: ['ok', 'Exact.'],
      visual: 'Multiples of 2, 3 and 5 vanish first, all at once: that is the wheel. Then each prime from 7 crosses out its wheel multiples.'
    },
    atkin: {
      name: 'Sieve of Atkin', family: 'sieve', view: 'grid', max: 5e7, firstMax: 2e6,
      eq: 'Flip <i>n</i> for every solution of 4<i>x</i>² + <i>y</i>² = <i>n</i> (<i>n</i> mod 12 ∈ {1, 5}), 3<i>x</i>² + <i>y</i>² = <i>n</i> (<i>n</i> mod 12 = 7) and 3<i>x</i>² − <i>y</i>² = <i>n</i> (<i>x</i> > <i>y</i>, <i>n</i> mod 12 = 11). Then remove multiples of <i>p</i>².',
      why: 'Atkin and Bernstein (2004) proved that a squarefree <i>n</i> in those residue classes is prime exactly when its form has an odd number of solutions. So primality becomes counting lattice points on ellipses and hyperbolas.',
      cost: 'Time O(<i>b</i>) (O(<i>b</i>/log log <i>b</i>) when optimised), memory O(<i>b</i>).', verdict: ['ok', 'Exact.'],
      visual: 'For each <i>x</i>, cells flip on and off as quadratic forms hit them: blue for 4<i>x</i>² + <i>y</i>², orange for 3<i>x</i>² + <i>y</i>², green for 3<i>x</i>² − <i>y</i>². Then purple marks the multiples of squares that are removed. Cells left "on" are prime.'
    },
    trial: {
      name: 'Trial division', family: 'test', view: 'spiral', max: 1e12, span: 2e6, firstMax: 2e5,
      eq: '<i>n</i> is prime if no <i>d</i> with 2 ≤ <i>d</i> ≤ √<i>n</i> divides <i>n</i>.',
      why: 'If <i>n</i> = <i>uv</i> with 1 < <i>u</i> ≤ <i>v</i>, then <i>u</i> ≤ √<i>n</i>, so a divisor would be found. The oldest test, and the slowest.',
      cost: 'Time O(√<i>n</i>) per number, O(<i>b</i>√<i>b</i>) for a range.', verdict: ['slow', 'Exact, but far slower than a sieve.'],
      visual: 'An Ulam spiral of the numbers as they are tested, starting from <i>a</i> at the centre. Primes are gold. Composites are coloured by the smallest divisor the test found: 2 grey, 3 blue, 5 teal, 7 violet, larger dark red.'
    },
    mr: {
      name: 'Miller–Rabin test', family: 'test', view: 'spiral', max: 9e15, span: 2e6, firstMax: 2e5,
      eq: 'Write <i>n</i> − 1 = 2<sup><i>s</i></sup><i>d</i>. <i>n</i> is a strong probable prime to base <i>a</i> if <i>a</i><sup><i>d</i></sup> ≡ 1 or <i>a</i><sup>2<sup><i>r</i></sup><i>d</i></sup> ≡ −1 (mod <i>n</i>) for some 0 ≤ <i>r</i> < <i>s</i>. Bases 2, 3, 5, …, 41.',
      why: 'Fermat\'s little theorem gives <i>a</i><sup><i>n</i>−1</sup> ≡ 1 for primes, and the only square roots of 1 mod a prime are ±1. With the first 13 prime bases the test is proven exact for every <i>n</i> < 3.3 × 10<sup>24</sup>, which covers every number a browser can hold exactly.',
      cost: 'Time O(log³ <i>n</i>) per number.', verdict: ['ok', 'Exact in this range (deterministic bases).'],
      visual: 'An Ulam spiral of the odd numbers tested from <i>a</i>. Primes are gold. Composites are coloured by the base that proved them composite: a small-prime factor in grey, otherwise base 2 blue, base 3 teal, base 5 or more violet. Most are caught by base 2.'
    },
    euler: {
      name: 'Euler\'s polynomial (failing formula)', family: 'formula', view: 'formula', max: 1e6, firstOnly: true,
      eq: '<i>f</i>(<i>n</i>) = <i>n</i>² + <i>n</i> + 41, for <i>n</i> = 0, 1, 2, …',
      why: 'Prime for <i>n</i> = 0 to 39, then <i>f</i>(40) = 1681 = 41². No polynomial produces only primes (Goldbach, 1752), and this one\'s share of primes falls like <i>C</i>/ln <i>n</i>. Each output is checked with Miller–Rabin and composites are flagged.',
      cost: 'O(1) per output, plus the primality check.', verdict: ['fail', 'Fails: lets composites through and misses most primes.'],
      visual: 'Outputs placed on the Ulam spiral at their own value: they line up on one diagonal. Gold is prime, red is composite.'
    },
    willans: {
      name: 'Willans\' formula (failing formula)', family: 'formula', view: 'willans', max: 13, firstOnly: true,
      eq: '<i>p</i><sub><i>n</i></sub> = 1 + Σ<sub><i>i</i>=1</sub><sup>2<sup><i>n</i></sup></sup> ⌊ (<i>n</i> / Σ<sub><i>j</i>=1</sub><sup><i>i</i></sup> <i>F</i>(<i>j</i>))<sup>1/<i>n</i></sup> ⌋, where <i>F</i>(<i>j</i>) = ⌊cos²(π((<i>j</i> − 1)! + 1)/<i>j</i>)⌋',
      why: 'By Wilson\'s theorem, <i>F</i>(<i>j</i>) = 1 exactly when <i>j</i> is 1 or prime, so the inner sum is 1 + π(<i>i</i>), and each outer term is 1 while π(<i>i</i>) < <i>n</i>. The formula is exact, but it needs 2<sup><i>n</i></sup> factorials to find one prime.',
      cost: 'Exponential: 2<sup><i>n</i></sup> terms, each with a factorial of up to 2<sup><i>n</i></sup> digits.', verdict: ['fail', 'Fails on cost: exact, but exponentially slow.'],
      visual: 'One row per <i>n</i>: every term of the outer sum, green when it adds 1 and grey when it adds 0. The green count plus one is <i>p</i><sub><i>n</i></sub>. The chart shows the time per prime exploding.'
    },
    rowland: {
      name: 'Rowland\'s recurrence (failing formula)', family: 'formula', view: 'formula', max: 2e6, firstOnly: true,
      spiralN: (n) => 3 * n + 50,
      eq: '<i>a</i>(1) = 7, <i>a</i>(<i>k</i>) = <i>a</i>(<i>k</i> − 1) + gcd(<i>k</i>, <i>a</i>(<i>k</i> − 1)). The differences <i>a</i>(<i>k</i>) − <i>a</i>(<i>k</i> − 1) are 1 or prime.',
      why: 'Rowland proved (2008) that every difference is 1 or a prime, so the recurrence never outputs a composite. But most differences are 1, primes repeat, and a new prime <i>p</i> appears only after about <i>p</i> steps, so it is slower than trial division.',
      cost: 'One gcd per step; roughly <i>p</i> steps for each new prime <i>p</i>.', verdict: ['fail', 'Fails on speed: never wrong, but new primes come slowly and out of order.'],
      visual: 'Each new prime difference placed on the Ulam spiral at its own value. Gold dots fill in slowly and in no order; the chart shows how many distinct primes each number of steps has produced.'
    },
    mills: {
      name: 'Mills\' constant (failing formula)', family: 'formula', view: 'mills', max: 7, firstOnly: true,
      eq: '<i>p</i><sub><i>n</i></sub> = ⌊<i>A</i><sup>3<sup><i>n</i></sup></sup>⌋ with <i>A</i> ≈ 1.3063778838630806904686144926…',
      why: 'Mills (1947) proved such an <i>A</i> exists. The only known way to get its digits is to build the primes first: <i>p</i><sub>1</sub> = 2 and <i>p</i><sub><i>n</i>+1</sub> = the least prime above <i>p</i><sub><i>n</i></sub>³ (Ingham\'s bound on prime gaps guarantees one below (<i>p</i><sub><i>n</i></sub> + 1)³). Then <i>A</i> = lim <i>p</i><sub><i>n</i></sub><sup>1/3<sup><i>n</i></sup></sup>. The page does exactly that, so the formula is circular.',
      cost: 'The <i>n</i>-th prime has about 3<sup><i>n</i></sup>·0.116 digits (85 digits at <i>n</i> = 6, 254 at <i>n</i> = 7). Each step needs a search for a prime of that size.', verdict: ['fail', 'Fails: it gives primes only because the primes were used to make A.'],
      visual: 'One row per <i>n</i>: the number of digits of <i>p</i><sub><i>n</i></sub>, its first digits, and the estimate <i>A</i><sub><i>n</i></sub> = <i>p</i><sub><i>n</i></sub><sup>1/3<sup><i>n</i></sup></sup>, which settles on Mills\' constant.'
    },
  };

  const PCOL = ['#f2a600', '#257de0', '#00b894', '#ee7fac', '#6a4ce2', '#f47230', '#008a17', '#ec4647'];
  const colourFor = (p) => {
    if (p === 2) return '#8a8f98';
    if (p === 3) return '#257de0';
    if (p === 5) return '#00b894';
    if (p === 7) return '#6a4ce2';
    const h = (p * 47) % 360;
    return `hsl(${h} 55% 45%)`;
  };

  // ------------------------------------------------------------- maths --
  // inner sum per Ramanujan: sum_{k=0}^{floor((n-1)/2)} 1/(2k+1)
  function liR(x) {
    if (x < 2) return 0;
    const L = Math.log(x), g = 0.5772156649015329;
    let s = 0, fact = 1, inner = 0;
    for (let n = 1; n < 220; n++) {
      fact *= n;
      if (n % 2 === 1) inner += 1 / n;  // adds 1/(2k+1) with k=(n-1)/2
      const t = ((n % 2 ? 1 : -1) * Math.pow(L, n)) / (fact * Math.pow(2, n - 1)) * inner;
      s += t;
      if (!isFinite(s)) break;
      if (n > 20 && Math.abs(t) < 1e-16 * Math.abs(s)) break;
    }
    return g + Math.log(L) + Math.sqrt(x) * s;
  }
  const xlnx = (x) => (x < 2 ? 0 : x / Math.log(x));
  function nthPrimeBound(n) {
    if (n < 6) return 15;
    const L = Math.log(n);
    return Math.ceil(n * (L + Math.log(L)));
  }

  // --------------------------------------------------------------- UI ----
  const methodSel = $('#npg-method'), modeSel = $('#npg-mode');
  const nIn = $('#npg-n'), aIn = $('#npg-a'), bIn = $('#npg-b'), fmtSel = $('#npg-format');
  const runBtn = $('#npg-run'), stopBtn = $('#npg-stop'), dlBtn = $('#npg-dl');
  const info = $('#npg-info'), status = $('#npg-status'), note = $('#npg-note');
  const cv = $('#npg-canvas'), ctx = cv.getContext('2d');
  const ch = $('#npg-chart'), cx = ch.getContext('2d');
  const strip = $('#npg-strip'), sx = strip.getContext('2d');
  const runsBody = $('#npg-runs tbody');

  for (const [k, m] of Object.entries(M)) {
    const o = document.createElement('option'); o.value = k; o.textContent = m.name; methodSel.appendChild(o);
  }
  const parseN = (s) => { const v = Number(String(s).replace(/[,_\s]/g, '')); return Number.isFinite(v) ? Math.floor(v) : NaN; };

  function showMethod() {
    const key = methodSel.value, m = M[key];
    const formula = m.family === 'formula';
    modeSel.disabled = formula;
    if (formula) modeSel.value = 'first';
    $('#npg-range').hidden = modeSel.value !== 'range';
    $('#npg-first').hidden = modeSel.value !== 'first';
    $('#npg-n-label').textContent = m.view === 'willans' ? 'How many primes (n ≤ 13)' : m.view === 'mills' ? 'How many primes (n ≤ 7)' : key === 'rowland' ? 'How many steps' : formula ? 'How many outputs (n)' : 'How many primes (n)';
    fmtSel.querySelector('option[value=bin]').disabled = formula;
    if (formula && fmtSel.value === 'bin') fmtSel.value = 'csv';
    const [vk, vt] = m.verdict;
    info.innerHTML = `<h3>${m.name}</h3><p class="npg-eq">${m.eq}</p><p>${m.why}</p>
      <p class="npg-meta"><b>Cost:</b> ${m.cost} <span class="npg-v npg-v-${vk}">${vt}</span></p>
      <p class="npg-meta"><b>What you will see:</b> ${m.visual}</p>`;
  }
  methodSel.addEventListener('change', showMethod);
  modeSel.addEventListener('change', showMethod);

  // ----------------------------------------------------------- visuals ---
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  function fitCanvas(c) {
    const w = c.clientWidth, h = c.clientHeight;
    c.width = Math.round(w * DPR); c.height = Math.round(h * DPR);
    c.getContext('2d').setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  const css = (v) => getComputedStyle(root).getPropertyValue(v).trim();

  let V = null; // visual state
  function initVisual(m, a, b, run) {
    fitCanvas(cv); fitCanvas(ch); fitCanvas(strip);
    const W = cv.clientWidth, H = cv.clientHeight;
    ctx.fillStyle = css('--npg-bg'); ctx.fillRect(0, 0, W, H);
    sx.clearRect(0, 0, strip.clientWidth, strip.clientHeight);
    strip.hidden = m.view !== 'grid' || run.method !== 'segmented';
    V = { m, a, b, run, queue: [], processed: 0, label: '', piPts: [], done: false, frames: 0 };
    if (m.view === 'grid') {
      V.cols = 48; V.rows = 30;
      V.cell = Math.min(W / V.cols, H / V.rows);
      V.ox = (W - V.cell * V.cols) / 2; V.oy = (H - V.cell * V.rows) / 2;
      V.state = new Uint8Array(1440);     // 0 unknown, 1 struck, 2 prime, 3 toggled-on (Atkin), 4 removed
      V.strikes = new Uint16Array(1440);
      V.colour = new Array(1440).fill(null);
      V.maxP = 0;
      for (let i = 0; i < 1440; i++) drawCell(i);
    } else if (m.view === 'spiral' || m.view === 'formula') {
      // spiral sized for the numbers to be shown
      let N = m.spiralN ? m.spiralN(run.n) : m.view === 'formula' ? (run.n - 1) ** 2 + run.n + 41 : (run.mode === 'first' ? run.bound - 1 : b - a + 1);
      N = Math.max(N, 50);
      V.side = Math.min(801, Math.ceil(Math.sqrt(N)) | 1);
      V.px = Math.min(W, H) / V.side;
      V.cx = W / 2; V.cy = H / 2;
      V.origin = m.view === 'formula' ? 1 : (run.mode === 'first' ? 2 : a);
    } else if (m.view === 'willans' || m.view === 'mills') {
      V.row = 0;
    }
  }

  function drawCell(i) {
    const c = V.cell, x = V.ox + (i % V.cols) * c, y = V.oy + Math.floor(i / V.cols) * c;
    const n = V.a + i;
    const st = V.state[i];
    let fill;
    if (n < 2) fill = css('--npg-dim');
    else if (st === 2) fill = '#ffc93c';
    else if (st === 1) fill = V.colour[i] || '#555';
    else if (st === 3) fill = V.colour[i] || '#257de0';
    else if (st === 4) fill = '#6a4ce2';
    else fill = css('--npg-cell');
    if (V.run.method === 'segmented' && n % 2 === 0 && n !== 2) fill = css('--npg-dim');
    ctx.fillStyle = css('--npg-cell');
    ctx.fillRect(x + 0.6, y + 0.6, c - 1.2, c - 1.2);
    ctx.globalAlpha = st === 1 ? 0.5 : 1;   // crossed-out cells are muted so primes stand out
    ctx.fillStyle = fill;
    ctx.fillRect(x + 0.6, y + 0.6, c - 1.2, c - 1.2);
    ctx.globalAlpha = 1;
    if (st === 2) { ctx.strokeStyle = '#fff6'; ctx.lineWidth = 1; ctx.strokeRect(x + 1.2, y + 1.2, c - 2.4, c - 2.4); }
    if (st === 1 && V.strikes[i] > 1) {   // multiply-struck: darker edge
      ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = Math.min(3, V.strikes[i] * 0.6);
      ctx.strokeRect(x + 1.5, y + 1.5, c - 3, c - 3);
    }
    if (c >= 15 && n >= 0) {
      ctx.fillStyle = st === 2 ? '#1b1300' : css('--npg-num');
      ctx.font = `${Math.max(7, c * 0.36)}px system-ui, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const txt = n < 1e5 ? String(n) : String(n).slice(-3);
      ctx.fillText(txt, x + c / 2, y + c / 2);
    }
  }

  function ulamXY(k) { // k >= 1 -> integer lattice point
    if (k <= 1) return [0, 0];
    let r = Math.ceil((Math.sqrt(k) - 1) / 2);
    while ((2 * r - 1) ** 2 >= k) r--;
    while ((2 * r + 1) ** 2 < k) r++;
    const t = 2 * r, m = (t + 1) ** 2;
    if (k >= m - t) return [r - (m - k), -r];
    if (k >= m - 2 * t) return [-r, -r + (m - t - k)];
    if (k >= m - 3 * t) return [-r + (m - 2 * t - k), r];
    return [r, r - (m - 3 * t - k)];
  }
  function dot(k, col) {
    const [x, y] = ulamXY(k);
    const s = V.px;
    if (Math.abs(x) > V.side / 2 || Math.abs(y) > V.side / 2) return;
    ctx.fillStyle = col;
    const sz = Math.max(1, s * 0.9);
    ctx.fillRect(V.cx + x * s - sz / 2, V.cy - y * s - sz / 2, sz, sz);
  }

  function applyEvent(ev) {
    const m = V.m;
    if (ev.k === 'strike') {
      // numbers below p^2 that are still unstruck are now proven prime
      const p = ev.p, pp = p * p;
      if (!ev.wheel) for (let i = 0; i < 1440; i++) {
        const n = V.a + i;
        if (n >= pp) break;
        if (n >= 2 && V.state[i] === 0 && !(V.run.method === 'segmented' && n % 2 === 0 && n !== 2)) { V.state[i] = 2; drawCell(i); }
      }
      const col = colourFor(p);
      for (const i of ev.idx) { V.strikes[i]++; if (V.state[i] !== 1) { V.state[i] = 1; V.colour[i] = col; } drawCell(i); }
      V.maxP = p;
      V.label = ev.wheel ? `Wheel: removing multiples of ${p}` : `Crossing out multiples of ${p} from ${p}² = ${pp.toLocaleString()}` + (ev.idx.length ? ` (${ev.idx.length} in view)` : '');
    } else if (ev.k === 'toggle') {
      const cols = [['f1', '#257de0'], ['f2', '#f47230'], ['f3', '#00b894']];
      for (const [f, col] of cols) for (const i of ev[f]) {
        V.state[i] = V.state[i] === 3 ? 0 : 3; V.colour[i] = col; drawCell(i);
      }
      V.label = `x = ${ev.x}: flipping solutions of 4x²+y², 3x²+y², 3x²−y²`;
    } else if (ev.k === 'square') {
      for (const i of ev.idx) { V.state[i] = 4; drawCell(i); }
      V.label = `Removing multiples of ${ev.p}² = ${(ev.p * ev.p).toLocaleString()}`;
    } else if (ev.k === 'segment') {
      const w = strip.clientWidth, h = strip.clientHeight;
      const segs = Math.max(1, Math.ceil((V.b - Math.max(V.a, 3)) / (1 << 18)));
      const bw = Math.max(1, w / Math.min(segs, 600));
      const idx = segs > 600 ? Math.floor(ev.no * 600 / segs) : ev.no;
      const expect = (1 << 17) / Math.log((ev.lo + ev.hi) / 2);
      const r = Math.max(0, Math.min(1, 0.5 + (ev.count - expect) / (6 * Math.sqrt(expect))));
      sx.fillStyle = `hsl(${40 + 180 * (1 - r)} 70% ${35 + 25 * r}%)`;
      sx.fillRect(idx * bw, 0, Math.ceil(bw), h);
      V.label = `Window ${ev.no + 1} of ${segs}: [${ev.lo.toLocaleString()}, ${ev.hi.toLocaleString()}], ${ev.count.toLocaleString()} primes`;
    } else if (ev.k === 'tested') {
      const v = ev.v;
      for (let j = 0; j < v.length; j += 2) {
        const n = v[j], f = v[j + 1];
        const k = n - V.origin + 1;
        let col;
        if (!f) col = '#f2a600';
        else if (m === M.mr) col = f === 2 ? '#257de0' : f === 3 ? '#00b894' : f > 41 ? '#8a8f98' : '#6a4ce2';
        else col = f === 2 ? '#4a4f58' : f === 3 ? '#257de0' : f === 5 ? '#00b894' : f === 7 ? '#6a4ce2' : '#7a2430';
        dot(k, col);
      }
      if (v.length) V.label = `Tested up to ${Number(v[v.length - 2]).toLocaleString()}`;
    } else if (ev.k === 'formula') {
      const v = ev.v;
      for (let j = 0; j < v.length; j += 3) dot(v[j], v[j + 1] ? '#ec4647' : '#f2a600');
      if (v.length) V.label = `n = ${v[v.length - 1].toLocaleString()}: f(n) = ${v[v.length - 3].toLocaleString()}`;
    } else if (ev.k === 'mills') {
      const H = cv.clientHeight, rh = Math.min(34, (H - 20) / V.run.n), y = 12 + (ev.n - 1) * rh;
      ctx.fillStyle = css('--npg-num'); ctx.font = '13px ui-monospace, monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const wide = cv.clientWidth > 560, hd = wide ? ev.head : ev.head.slice(0, 10);
      ctx.fillText(`n=${ev.n} ${String(ev.digits).padStart(3)} digits ${hd}${ev.digits > hd.length ? '…' : ''}`, 8, y + rh / 2);
      ctx.fillStyle = '#f2a600'; ctx.textAlign = 'right';
      ctx.fillText(`A_${ev.n} = ${ev.A.toPrecision(wide ? 12 : 9)}`, cv.clientWidth - 8, y + rh / 2);
      V.label = `p_${ev.n} has ${ev.digits} digits (${ev.ms.toFixed(0)} ms); A_${ev.n} = ${ev.A.toPrecision(12)}`;
    } else if (ev.k === 'willans') {
      const W = cv.clientWidth, H = cv.clientHeight;
      const rows = V.run.n, rh = Math.min(26, (H - 20) / rows);
      const y = 10 + (ev.n - 1) * rh;
      const total = ev.terms.length, cw = (W - 120) / Math.max(total, 1);
      ctx.fillStyle = css('--npg-num'); ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(`n=${ev.n}  p=${ev.p}`, 4, y + rh / 2);
      for (let i = 0; i < total; i++) {
        ctx.fillStyle = ev.terms[i] ? '#00b894' : css('--npg-cell');
        ctx.fillRect(110 + i * cw, y + 2, Math.max(cw - (cw > 3 ? 1 : 0), 0.5), rh - 4);
      }
      V.label = `p_${ev.n} = 1 + ${ev.p - 1} terms equal to 1, out of 2^${ev.n} = ${total.toLocaleString()} (${ev.ms.toFixed(1)} ms)`;
    }
  }

  function finishGrid() {
    if (!V || V.m.view !== 'grid') return;
    for (let i = 0; i < 1440; i++) {
      const n = V.a + i;
      if (n > V.b) { V.state[i] = 0; ctx.fillStyle = css('--npg-bg'); const c = V.cell; ctx.fillRect(V.ox + (i % V.cols) * c, V.oy + Math.floor(i / V.cols) * c, c, c); continue; }
      if (V.m === M.atkin) { if (V.state[i] === 3 || n === 2 || n === 3) V.state[i] = 2; else if (V.state[i] !== 4) V.state[i] = 1; }
      else if (V.state[i] === 0 && n >= 2 && !(V.run.method === 'segmented' && n % 2 === 0 && n !== 2)) V.state[i] = 2;
      drawCell(i);
    }
    V.label = 'Done: gold cells are the primes';
  }

  function drawChart() {
    const W = ch.clientWidth, H = ch.clientHeight;
    cx.clearRect(0, 0, W, H);
    const pts = V.piPts;
    const pad = { l: 52, r: 10, t: 10, b: 28 };
    const ink = css('--npg-num'), grid = css('--npg-grid');
    cx.strokeStyle = grid; cx.lineWidth = 1;
    cx.beginPath(); cx.moveTo(pad.l, pad.t); cx.lineTo(pad.l, H - pad.b); cx.lineTo(W - pad.r, H - pad.b); cx.stroke();
    if (pts.length < 2) return;
    const m = V.m;
    let series = [], xlab = 'x', ylab = 'primes found';
    const xs = pts.map((p) => p[0]);
    const x0 = m.family === 'formula' ? 0 : (V.run.mode === 'first' ? 2 : Math.max(V.a, 2));
    const x1 = Math.max(xs[xs.length - 1], x0 + 1);
    if (m.view === 'willans') {
      xlab = 'n'; ylab = 'ms per prime (log)';
      series.push({ col: '#f47230', pts: pts.map(([n, ms]) => [n, Math.log10(Math.max(ms, 1e-3))]) , label: 'Willans time' });
    } else if (m.view === 'mills') {
      xlab = 'n'; ylab = 'ms per prime (log)';
      series.push({ col: '#f47230', pts: pts.map(([n, ms]) => [n, Math.log10(Math.max(ms, 1e-3))]), label: 'Mills time' });
    } else if (m === M.rowland) {
      xlab = 'steps'; ylab = 'distinct primes';
      series.push({ col: '#f2a600', pts: pts.map(([k, c]) => [k, c]), label: 'distinct primes from Rowland' });
      series.push({ col: css('--npg-num'), dash: [5, 4], pts: pts.map(([k]) => [k, xlnx(Math.max(k, 3))]), label: 'primes below the step count (x / ln x)' });
    } else if (m === M.euler) {
      xlab = 'n'; ylab = 'purity';
      series.push({ col: '#f2a600', pts: pts.map(([n, g]) => [n, g / n]), label: 'share of outputs prime' });
    } else {
      const lx0 = liR(Math.max(x0 - 1, 2)), xl0 = xlnx(Math.max(x0 - 1, 2));
      const startCount = x0 <= 2 ? 0 : 0;
      series.push({ col: css('--npg-num'), dash: [5, 4], pts: pts.map(([x]) => [x, liR(x) - (x0 > 2 ? lx0 : 0)]), label: x0 > 2 ? 'li(x) − li(a)' : 'li(x)' });
      series.push({ col: '#8a8f98', dash: [2, 3], pts: pts.map(([x]) => [x, xlnx(x) - (x0 > 2 ? xl0 : 0)]), label: x0 > 2 ? 'x/ln x − a/ln a' : 'x / ln x' });
      series.push({ col: '#f2a600', pts: pts.map(([x, c]) => [x, c + startCount]), label: 'primes found (exact)' });
    }
    let ymin = Infinity, ymax = -Infinity;
    for (const s of series) for (const [, y] of s.pts) { if (y < ymin) ymin = y; if (y > ymax) ymax = y; }
    if (m === M.euler) { ymin = 0; ymax = 1; }
    if (ymax === ymin) ymax = ymin + 1;
    const xmin = m.family === 'formula' ? xs[0] : x0;
    const X = (x) => pad.l + (x - xmin) / (x1 - xmin) * (W - pad.l - pad.r);
    const Y = (y) => H - pad.b - (y - ymin) / (ymax - ymin) * (H - pad.t - pad.b);
    for (const s of series) {
      cx.strokeStyle = s.col; cx.lineWidth = 2; cx.setLineDash(s.dash || []);
      cx.beginPath();
      s.pts.forEach(([x, y], i) => (i ? cx.lineTo(X(x), Y(y)) : cx.moveTo(X(x), Y(y))));
      cx.stroke();
    }
    cx.setLineDash([]);
    cx.fillStyle = ink; cx.font = '11px system-ui, sans-serif';
    cx.textAlign = 'right'; cx.textBaseline = 'middle';
    const fmt = (v) => (m.view === 'willans' || m.view === 'mills' ? `10^${v.toFixed(1)}` : Math.abs(v) >= 1e4 ? v.toExponential(1) : (Math.round(v * 100) / 100).toLocaleString());
    cx.fillText(fmt(ymax), pad.l - 4, Y(ymax)); cx.fillText(fmt(ymin), pad.l - 4, Y(ymin));
    cx.textAlign = 'center'; cx.textBaseline = 'top';
    cx.fillText(Number(xmin).toLocaleString(), X(xmin) + 14, H - pad.b + 6);
    cx.fillText(Number(x1).toLocaleString(), W - pad.r - 30, H - pad.b + 6);
    cx.fillText(xlab, (pad.l + W) / 2, H - pad.b + 6);
    // legend
    cx.textAlign = 'left'; cx.textBaseline = 'middle';
    series.forEach((s, i) => {
      const y = pad.t + 8 + i * 15;
      cx.strokeStyle = s.col; cx.setLineDash(s.dash || []); cx.beginPath(); cx.moveTo(pad.l + 10, y); cx.lineTo(pad.l + 30, y); cx.stroke();
      cx.setLineDash([]); cx.fillStyle = ink; cx.fillText(s.label, pad.l + 36, y);
    });
  }

  // animation loop: replays the real trace; early events slowly, then faster
  function frame() {
    if (!V) return;
    V.frames++;
    const q = V.queue;
    let budget;
    if (V.m.family === 'sieve') budget = V.processed < 6 ? (V.frames % 10 === 0 ? 1 : 0) : V.processed < 30 ? (V.frames % 3 === 0 ? 1 : 0) : Math.max(1, Math.ceil(q.length / 30));
    else budget = Math.max(1, Math.ceil(q.length / 20));
    while (budget-- > 0 && q.length) {
      const ev = q.shift();
      if (ev.k === 'tested' && ev.v.length > 64) { // feed long batches in pieces
        q.unshift({ k: 'tested', v: ev.v.slice(64) }); ev.v = ev.v.slice(0, 64);
      }
      applyEvent(ev); V.processed++;
    }
    $('#npg-label').textContent = V.label;
    if (V.piDirty) { drawChart(); V.piDirty = false; }
    if (V.done && !q.length) { finishGrid(); $('#npg-label').textContent = V.label; drawChart(); V.anim = null; return; }
    V.anim = requestAnimationFrame(frame);
  }

  // --------------------------------------------------------------- run ---
  let worker = null, chunks = [], meta = null;
  function setStatus(t) { status.textContent = t; }

  function startRun() {
    const key = methodSel.value, m = M[key];
    const mode = m.family === 'formula' ? 'first' : modeSel.value;
    const format = fmtSel.value;
    let a = 0, b = 0, n = 0, bound = 0;
    if (mode === 'first') {
      n = parseN(nIn.value);
      if (!(n >= 1)) return setStatus('Enter how many.');
      const cap = m.family === 'formula' ? m.max : m.firstMax;
      if (n > cap) return setStatus(`For ${m.name}, n can be at most ${cap.toLocaleString()} in the browser.`);
      bound = nthPrimeBound(n);
      a = 2; b = bound;
    } else {
      a = parseN(aIn.value); b = parseN(bIn.value);
      if (!(a >= 0 && b >= a)) return setStatus('Enter a range with a ≤ b.');
      if (b > m.max) return setStatus(`For ${m.name}, b can be at most ${m.max.toLocaleString()} in the browser.`);
      if (m.span && b - a > m.span) return setStatus(`For ${m.name}, the range can span at most ${m.span.toLocaleString()} numbers.`);
      if (b > Number.MAX_SAFE_INTEGER) return setStatus('b must be below 2^53.');
    }
    if (worker) worker.terminate();
    worker = new Worker('/n-prime/generator/worker.js');
    chunks = []; meta = { key, mode, a, b, n, format, t0: performance.now() };
    if (format === 'bin') chunks.push(new TextEncoder().encode('NPRIMEV1'));
    note.textContent = '';
    dlBtn.disabled = true; runBtn.disabled = true; stopBtn.disabled = false;
    initVisual(m, a, b, { method: key, mode, n, bound });
    V.anim = requestAnimationFrame(frame);
    setStatus('Computing…');
    worker.onmessage = (e) => {
      const d = e.data;
      if (d.t === 'trace') {
        V.queue.push(...d.ev);
        if (d.pi.length) { V.piPts.push(...d.pi); V.piDirty = true; }
        setStatus(`${d.found.toLocaleString()} found · ${(d.ms / 1000).toFixed(2)} s`);
      } else if (d.t === 'chunk') {
        chunks.push(d.text !== undefined ? d.text : d.bin);
      } else if (d.t === 'note') {
        note.textContent = d.text;
      } else if (d.t === 'done' || d.t === 'cancelled') {
        V.done = true;
        if (!V.anim) V.anim = requestAnimationFrame(frame);
        runBtn.disabled = false; stopBtn.disabled = true; dlBtn.disabled = d.t !== 'done';
        meta.found = d.found; meta.ms = d.ms; meta.last = d.last;
        const rate = d.found / Math.max(d.ms / 1000, 1e-6);
        setStatus(d.t === 'done'
          ? `Done: ${d.found.toLocaleString()} ${m.family === 'formula' ? 'outputs' : 'primes'} in ${(d.ms / 1000).toFixed(3)} s${d.truncated ? ' (download holds the first 10,000,000)' : ''}.`
          : 'Stopped.');
        if (d.t === 'done') addRun(m, meta, rate);
      } else if (d.t === 'error') {
        setStatus('Error: ' + d.msg); runBtn.disabled = false; stopBtn.disabled = true;
      }
    };
    worker.postMessage({ cmd: 'run', method: key, mode, a, b, n, bound, format });
  }

  function addRun(m, meta, rate) {
    const tr = document.createElement('tr');
    const input = meta.mode === 'first' ? `first ${meta.n.toLocaleString()}` : `[${meta.a.toLocaleString()}, ${meta.b.toLocaleString()}]`;
    tr.innerHTML = `<td>${m.name}</td><td>${input}</td><td>${meta.found.toLocaleString()}</td><td>${(meta.ms / 1000).toFixed(3)} s</td><td>${m.family === 'formula' ? '—' : Math.round(rate).toLocaleString() + '/s'}</td>`;
    runsBody.prepend(tr);
    $('#npg-runs').hidden = false;
  }

  function download() {
    if (!meta) return;
    const ext = meta.format === 'bin' ? 'npg' : meta.format;
    const type = meta.format === 'bin' ? 'application/octet-stream' : meta.format === 'csv' ? 'text/csv' : 'text/plain';
    const range = meta.mode === 'first' ? `first-${meta.n}` : `${meta.a}-${meta.b}`;
    const blob = new Blob(chunks, { type });
    const url = URL.createObjectURL(blob);
    const el = document.createElement('a');
    el.href = url; el.download = `nprime_${meta.key}_${range}.${ext}`;
    document.body.appendChild(el); el.click(); el.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  runBtn.addEventListener('click', startRun);
  stopBtn.addEventListener('click', () => {
    if (!worker) return;
    worker.terminate(); worker = null;
    if (V) { V.done = true; V.queue.length = 0; }
    runBtn.disabled = false; stopBtn.disabled = true; dlBtn.disabled = true;
    setStatus('Stopped.');
  });
  dlBtn.addEventListener('click', download);
  showMethod();
})();
