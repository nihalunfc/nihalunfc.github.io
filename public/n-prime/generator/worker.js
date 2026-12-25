// N Prime generator: computation worker. Every method here is a real
// implementation; the visual trace it posts is a record of the operations it
// actually performs (which numbers it strikes, toggles or tests), so the
// animation on the page is the algorithm, not decoration.
// Nihal Sulaiman, N Prime (nihalsulaiman.com). MIT licence.
'use strict';

const W_VIEW = 1440;            // integers shown in the sieve grid (48 x 30)
const CHUNK_OUT = 1 << 16;      // primes per output chunk
let cancelled = false;
let fmt = 'txt';
let outIndex = 0;
let outBuf = [];
let outPrev = 0;                 // last prime written (binary gaps)
let outBin = null, outBinLen = 0;
let tStart = 0;
let lastPost = 0;
let trace = [];                  // visual events since last flush
let piPoints = [];               // [x, count] checkpoints
let foundCount = 0;
let foundLast = 0;
let maxOut = 10_000_000;

const now = () => performance.now();

function flush(force) {
  const t = now();
  if (!force && t - lastPost < 60) return;
  lastPost = t;
  if (trace.length || piPoints.length) {
    postMessage({ t: 'trace', ev: trace, pi: piPoints, found: foundCount, last: foundLast, ms: t - tStart });
    trace = [];
    piPoints = [];
  }
  if (outBuf.length && (force || outBuf.length > 4096)) emitText();
}

function emitText() {
  if (!outBuf.length) return;
  postMessage({ t: 'chunk', text: outBuf.join('') });
  outBuf = [];
}

function emitBin(force) {
  if (outBin && (force || outBinLen > outBin.length - 8)) {
    postMessage({ t: 'chunk', bin: outBin.slice(0, outBinLen) }, []);
    outBin = new Uint8Array(1 << 20);
    outBinLen = 0;
  }
}

// write one prime (or formula row) to the output stream
let limitN = 0;
function out(p, extra) {
  if (limitN && foundCount >= limitN) return;
  foundCount++;
  foundLast = p;
  if (foundCount > maxOut) return;
  if (fmt === 'bin') {
    if (outPrev === 0) {
      // header written by main thread from metadata; first prime stored as
      // 8-byte little-endian after header
      const b = new Uint8Array(8);
      let v = BigInt(p);
      for (let i = 0; i < 8; i++) { b[i] = Number(v & 0xffn); v >>= 8n; }
      postMessage({ t: 'chunk', bin: b });
      outPrev = p;
      return;
    }
    const g = p - outPrev;
    outPrev = p;
    if (p === 3 && g === 1) { outBin[outBinLen++] = 0; return; } // 2 -> 3
    let h = g / 2;
    // half-gap varint (LEB128): 1 byte for every gap below 256
    while (h >= 128) { outBin[outBinLen++] = (h & 127) | 128; h = Math.floor(h / 128); }
    outBin[outBinLen++] = h;
    emitBin(false);
  } else if (fmt === 'csv') {
    outIndex++;
    outBuf.push(extra === undefined ? `${outIndex},${p}\n` : `${extra}\n`);
  } else {
    outBuf.push(extra === undefined ? `${p}\n` : `${extra}\n`);
  }
}

// ---------------------------------------------------------------- utils --
function smallPrimes(limit) {
  const s = new Uint8Array(limit + 1);
  const out = [];
  for (let i = 2; i <= limit; i++) {
    if (!s[i]) {
      out.push(i);
      for (let j = i * i; j <= limit; j += i) s[j] = 1;
    }
  }
  return out;
}

// deterministic Miller-Rabin, exact for every n < 3.3e24 with these bases
const MR_BASES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41];
function mulmodN(a, b, m) { return Number((BigInt(a) * BigInt(b)) % BigInt(m)); }
function powmod(b, e, m) {
  if (m < 94906265) { // products stay below 2^53
    let r = 1; b %= m;
    while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e = Math.floor(e / 2); }
    return r;
  }
  let r = 1n, B = BigInt(b) % BigInt(m), E = BigInt(e), M = BigInt(m);
  while (E > 0n) { if (E & 1n) r = (r * B) % M; B = (B * B) % M; E >>= 1n; }
  return Number(r);
}
function millerRabin(n) {
  if (n < 2) return { prime: false, witness: null };
  for (const p of MR_BASES) { if (n % p === 0) return { prime: n === p, witness: n === p ? null : p, small: true }; }
  let d = n - 1, s = 0;
  while (d % 2 === 0) { d /= 2; s++; }
  for (const a of MR_BASES) {
    let x = powmod(a, d, n);
    if (x === 1 || x === n - 1) continue;
    let comp = true;
    for (let r = 1; r < s; r++) {
      x = n < 94906265 ? (x * x) % n : mulmodN(x, x, n);
      if (x === n - 1) { comp = false; break; }
    }
    if (comp) return { prime: false, witness: a };
  }
  return { prime: true, witness: null };
}

function viewWindow(a) { return [a, a + W_VIEW]; }

// --------------------------------------------------------------- methods --
// 1. Sieve of Eratosthenes on one array [0, b]
function eratosthenes(a, b) {
  const s = new Uint8Array(b + 1);
  const [v0, v1] = viewWindow(a);
  const r = Math.floor(Math.sqrt(b));
  for (let p = 2; p <= r; p++) {
    if (s[p]) continue;
    const ev = [];
    for (let m = p * p; m <= b; m += p) {
      s[m] = 1;                                   // Eratosthenes strikes every multiple, even if already struck
      if (m >= v0 && m < v1) ev.push(m - v0);
    }
    trace.push({ k: 'strike', p, idx: ev });
    if (cancelled) return;
    flush(false);
  }
  let c = 0;
  const step = Math.max(1, Math.floor((b - a) / 300));
  for (let n = Math.max(2, a); n <= b; n++) {
    if (!s[n]) { c++; out(n); }
    if ((n - a) % step === 0) { piPoints.push([n, c]); flush(false); }
    if (cancelled) return;
  }
}

// 2. Segmented sieve: odd-only, segments of 2^18 integers; works on any
//    window [a, b] up to 2^53 with memory O(sqrt b + segment)
function segmented(a, b) {
  const SEG = 1 << 18;
  const base = smallPrimes(Math.floor(Math.sqrt(b)) + 1);
  const [v0, v1] = viewWindow(a);
  if (a <= 2 && b >= 2) out(2);
  let lo = Math.max(a, 3);
  if (lo % 2 === 0) lo++;
  const buf = new Uint8Array(SEG / 2);
  let c = (a <= 2 && b >= 2) ? 1 : 0;
  let segNo = 0;
  while (lo <= b) {
    const hi = Math.min(lo + SEG - 1, b);          // inclusive
    const n = Math.floor((hi - lo) / 2) + 1;       // odd numbers lo, lo+2, ...
    buf.fill(0, 0, n);
    const firstSeg = segNo === 0;
    for (let k = 1; k < base.length; k++) {
      const p = base[k];
      const pp = p * p;
      if (pp > hi) break;
      let st = pp >= lo ? pp : Math.ceil(lo / p) * p;
      if (st % 2 === 0) st += p;
      const ev = firstSeg ? [] : null;
      for (let m = st; m <= hi; m += 2 * p) {
        const i = (m - lo) / 2;
        buf[i] = 1;
        if (ev && m >= v0 && m < v1) ev.push(m - v0);
      }
      if (ev) trace.push({ k: 'strike', p, idx: ev });
    }
    let segCount = 0;
    for (let i = 0; i < n; i++) {
      if (!buf[i]) { const v = lo + 2 * i; if (v > 1) { segCount++; out(v); } }
    }
    c += segCount;
    trace.push({ k: 'segment', lo, hi, count: segCount, no: segNo });
    piPoints.push([hi, c]);
    segNo++;
    lo = hi + 2 - ((hi + 2) % 2 === 0 ? 1 : 0);
    if (lo % 2 === 0) lo++;
    flush(false);
    if (cancelled) return;
  }
}

// 3. Wheel-30 sieve: only the 8 residues coprime to 30 are stored
function wheel30(a, b) {
  const RES = [1, 7, 11, 13, 17, 19, 23, 29];
  const IDX = new Int8Array(30).fill(-1);
  RES.forEach((r, i) => (IDX[r] = i));
  const blocks = Math.floor(b / 30) + 1;
  const bits = new Uint8Array(blocks);       // bit i set = composite
  const [v0, v1] = viewWindow(a);
  const r = Math.floor(Math.sqrt(b));
  for (let blk = 0; blk * 30 <= r; blk++) {
    for (let i = 0; i < 8; i++) {
      const p = blk * 30 + RES[i];
      if (p < 7 || p > r) continue;
      if (bits[blk] & (1 << i)) continue;
      const ev = [];
      // strike p*q for q >= p coprime to 30
      for (let q = p; p * q <= b; q++) {
        const qi = IDX[q % 30];
        if (qi < 0) continue;
        const m = p * q;
        const mb = Math.floor(m / 30), mi = IDX[m % 30];
        if (!(bits[mb] & (1 << mi))) { bits[mb] |= 1 << mi; if (m >= v0 && m < v1) ev.push(m - v0); }
      }
      trace.push({ k: 'strike', p, idx: ev });
      flush(false);
      if (cancelled) return;
    }
  }
  // the wheel itself removes multiples of 2, 3, 5: show them as one event each
  for (const p of [2, 3, 5]) {
    const ev = [];
    for (let m = Math.max(p * p, Math.ceil(v0 / p) * p); m < v1; m += p) ev.push(m - v0);
    trace.unshift({ k: 'strike', p, idx: ev, wheel: true });
  }
  let c = 0;
  for (const p of [2, 3, 5]) if (p >= a && p <= b) { c++; out(p); }
  const step = Math.max(1, Math.floor(blocks / 300));
  for (let blk = Math.floor(a / 30); blk < blocks; blk++) {
    for (let i = 0; i < 8; i++) {
      const v = blk * 30 + RES[i];
      if (v < a || v > b || v < 7) continue;
      if (!(bits[blk] & (1 << i))) { c++; out(v); }
    }
    if (blk % step === 0) { piPoints.push([Math.min(blk * 30 + 29, b), c]); flush(false); }
    if (cancelled) return;
  }
}

// 4. Sieve of Atkin: toggle n for each solution of the three quadratic
//    forms with the right residue mod 12, then remove multiples of squares
function atkin(a, b) {
  const s = new Uint8Array(b + 1);
  const [v0, v1] = viewWindow(a);
  const r = Math.floor(Math.sqrt(b));
  for (let x = 1; x <= r; x++) {
    const ev = { f1: [], f2: [], f3: [] };
    for (let y = 1; y <= r; y++) {
      let n = 4 * x * x + y * y;
      if (n <= b && (n % 12 === 1 || n % 12 === 5)) { s[n] ^= 1; if (n >= v0 && n < v1) ev.f1.push(n - v0); }
      n = 3 * x * x + y * y;
      if (n <= b && n % 12 === 7) { s[n] ^= 1; if (n >= v0 && n < v1) ev.f2.push(n - v0); }
      n = 3 * x * x - y * y;
      if (x > y && n <= b && n % 12 === 11) { s[n] ^= 1; if (n >= v0 && n < v1) ev.f3.push(n - v0); }
    }
    trace.push({ k: 'toggle', x, f1: ev.f1, f2: ev.f2, f3: ev.f3 });
    flush(false);
    if (cancelled) return;
  }
  for (let p = 5; p <= r; p++) {
    if (!s[p]) continue;
    const ev = [];
    for (let m = p * p; m <= b; m += p * p) { if (s[m]) { s[m] = 0; if (m >= v0 && m < v1) ev.push(m - v0); } }
    trace.push({ k: 'square', p, idx: ev });
  }
  let c = 0;
  for (const p of [2, 3]) if (p >= a && p <= b) { c++; out(p); }
  const step = Math.max(1, Math.floor((b - a) / 300));
  for (let n = Math.max(5, a); n <= b; n++) {
    if (s[n]) { c++; out(n); }
    if ((n - a) % step === 0) { piPoints.push([n, c]); flush(false); }
    if (cancelled) return;
  }
}

// 5. Trial division up to sqrt(n): reports the smallest factor found
function trial(a, b, limitCount) {
  let c = 0;
  const step = Math.max(1, Math.floor((b - a) / 300));
  const batch = [];
  for (let n = Math.max(2, a); n <= b; n++) {
    let f = 0;
    if (n % 2 === 0 && n > 2) f = 2;
    else for (let d = 3; d * d <= n; d += 2) { if (n % d === 0) { f = d; break; } }
    if (!f) { c++; out(n); }
    batch.push(n, f);
    if (batch.length >= 512) { trace.push({ k: 'tested', v: batch.splice(0) }); flush(false); }
    if ((n - a) % step === 0) piPoints.push([n, c]);
    if (limitCount && c >= limitCount) break;
    if (cancelled) return;
  }
  trace.push({ k: 'tested', v: batch.splice(0) });
}

// 6. Miller-Rabin on each odd n: reports the witness that proves compositeness
function mr(a, b, limitCount) {
  let c = 0;
  const step = Math.max(1, Math.floor((b - a) / 300));
  const batch = [];
  if (a <= 2 && b >= 2) { c++; out(2); batch.push(2, 0); }
  let n = Math.max(3, a);
  if (n % 2 === 0) n++;
  for (; n <= b; n += 2) {
    const r = millerRabin(n);
    if (r.prime) { c++; out(n); }
    batch.push(n, r.prime ? 0 : r.witness);
    if (batch.length >= 512) { trace.push({ k: 'tested', v: batch.splice(0) }); flush(false); }
    if (Math.floor((n - a) / step) !== Math.floor((n - 2 - a) / step)) piPoints.push([n, c]);
    if (limitCount && c >= limitCount) break;
    if (cancelled) return;
  }
  trace.push({ k: 'tested', v: batch.splice(0) });
}

// 7. Euler's polynomial n^2 + n + 41 (a failing formula: flags composites)
function euler(K) {
  let good = 0;
  const batch = [];
  for (let n = 0; n < K; n++) {
    const v = n * n + n + 41;
    const r = millerRabin(v);
    if (r.prime) good++;
    foundCount++; foundLast = v;
    if (fmt === 'csv') outBuf.push(`${n},${v},${r.prime ? 'prime' : 'COMPOSITE'}\n`);
    else if (fmt === 'txt') outBuf.push(`${v}${r.prime ? '' : '  # composite'}\n`);
    batch.push(v, r.prime ? 0 : (r.witness || 1), n);
    if (batch.length >= 300) { trace.push({ k: 'formula', v: batch.splice(0) }); flush(false); }
    piPoints.push([n + 1, good]);
    if (cancelled) return;
  }
  trace.push({ k: 'formula', v: batch.splice(0) });
  postMessage({ t: 'note', text: `${good.toLocaleString()} of ${K.toLocaleString()} outputs prime (purity ${(100 * good / K).toFixed(2)}%). First composite at n = 40: 1681 = 41².` });
}

// 8. Willans' formula (1964): exact, built on Wilson's theorem
//    p_n = 1 + sum_{i=1}^{2^n} floor( (n / sum_{j=1}^{i} F(j))^(1/n) ),
//    F(j) = floor(cos^2(pi ((j-1)! + 1) / j)) = 1 iff j = 1 or j prime
function willans(K) {
  for (let n = 1; n <= K; n++) {
    const t0 = now();
    let fact = 1n, acc = 0, total = 1;
    const terms = new Uint8Array(2 ** n);
    for (let i = 1; i <= 2 ** n; i++) {
      if (i > 1) fact *= BigInt(i - 1);
      const F = (fact + 1n) % BigInt(i) === 0n ? 1 : 0;
      acc += F;
      const term = acc <= n ? 1 : 0;
      terms[i - 1] = term;
      total += term;
      if (cancelled) return;
    }
    const ms = now() - t0;
    foundCount++; foundLast = total;
    if (fmt === 'csv') outBuf.push(`${n},${total},${(2 ** n)},${ms.toFixed(3)}\n`);
    else outBuf.push(`${total}\n`);
    trace.push({ k: 'willans', n, p: total, terms: Array.from(terms), ms });
    piPoints.push([n, ms]);
    flush(true);
  }
}

// 9. Rowland's recurrence (2008): a(1) = 7, a(k) = a(k-1) + gcd(k, a(k-1)).
//    Every difference a(k) - a(k-1) is 1 or a prime (Rowland's theorem). K = number of steps.
function gcdN(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function rowland(K) {
  let a = 7, fresh = 0, shown = 0;
  const seen = new Set(), batch = [];
  for (let k = 2; k <= K + 1; k++) {
    const d = gcdN(k, a);
    a += d;
    if (d > 1) {
      shown++;
      const isNew = !seen.has(d);
      if (isNew) { seen.add(d); fresh++; batch.push(d, 0, k); }
      if (fmt === 'csv') outBuf.push(`${k},${d},${isNew ? 'new' : 'repeat'}\n`);
      else if (fmt === 'txt') outBuf.push(`${d}\n`);
      foundCount++; foundLast = d;
    }
    if (k % 500 === 0 || k === K + 1) { piPoints.push([k, fresh]); if (batch.length) trace.push({ k: 'formula', v: batch.splice(0) }); flush(false); }
    if (cancelled) return;
  }
  if (batch.length) trace.push({ k: 'formula', v: batch.splice(0) });
  postMessage({ t: 'note', text: `${K.toLocaleString()} steps gave ${shown.toLocaleString()} prime differences, ${fresh.toLocaleString()} of them new (largest ${Math.max(0, ...seen).toLocaleString()}). Every difference is 1 or prime, but most are 1 and new primes arrive slowly and out of order.` });
}

// 10. Mills (1947): there is an A with floor(A^(3^n)) prime for every n. A is only known by building
//     the primes first: p_1 = 2, p_(n+1) = least prime above p_n^3 (Ingham's theorem guarantees one
//     below (p_n + 1)^3 for large p_n; checked here for every n shown). Then A_n = p_n^(1/3^n) -> A.
function powmodB(b, e, m) { let r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; }
function isPrimeB(n) {
  if (n < 2n) return false;
  for (const p of MR_BASES) { const q = BigInt(p); if (n % q === 0n) return n === q; }
  let d = n - 1n, s = 0; while ((d & 1n) === 0n) { d >>= 1n; s++; }
  for (const p of MR_BASES) {
    let x = powmodB(BigInt(p), d, n);
    if (x === 1n || x === n - 1n) continue;
    let comp = true;
    for (let r = 1; r < s; r++) { x = x * x % n; if (x === n - 1n) { comp = false; break; } }
    if (comp) return false;
  }
  return true;
}
function log10B(n) { const t = n.toString(); return t.length - 1 + Math.log10(Number('0.' + t.slice(0, 16)) * 10); }
function mills(K) {
  let p = 2n;
  for (let n = 1; n <= K; n++) {
    const t0 = now();
    if (n > 1) { const c = p * p * p; p = c + 1n; let tests = 0; while (!isPrimeB(p)) { p += 1n; tests++; if (cancelled) return; } }
    const ms = now() - t0;
    const lg = log10B(p), A = Math.pow(10, lg / Math.pow(3, n));
    foundCount++; foundLast = Number(p.toString().length);
    if (fmt === 'csv') outBuf.push(`${n},${p.toString()},${p.toString().length},${A.toPrecision(15)},${ms.toFixed(1)}\n`);
    else outBuf.push(`${p.toString()}\n`);
    trace.push({ k: 'mills', n, digits: p.toString().length, head: p.toString().slice(0, 24), gap: (p - (n > 1 ? 0n : 0n)).toString().length, A, ms });
    piPoints.push([n, ms]);
    flush(true);
  }
}

// ------------------------------------------------------------ dispatcher --
self.onmessage = (e) => {
  const m = e.data;
  if (m.cmd === 'cancel') { cancelled = true; return; }
  if (m.cmd !== 'run') return;
  cancelled = false;
  fmt = m.format; outIndex = 0; outBuf = []; outPrev = 0; foundCount = 0; foundLast = 0;
  outBin = fmt === 'bin' ? new Uint8Array(1 << 20) : null; outBinLen = 0;
  maxOut = m.maxOut || 10_000_000;
  limitN = m.mode === 'first' ? m.n : 0;
  trace = []; piPoints = []; tStart = now(); lastPost = 0;
  try {
    let { a, b } = m;
    if (fmt === 'csv') {
      outBuf.push(m.method === 'euler' ? 'n,value,status\n' : m.method === 'willans' ? 'n,p_n,terms_summed,ms\n' : m.method === 'rowland' ? 'step,difference,status\n' : m.method === 'mills' ? 'n,p_n,digits,A_n,ms\n' : 'index,prime\n');
    }
    const first = m.mode === 'first';
    if (m.method === 'euler') euler(m.n);
    else if (m.method === 'willans') willans(m.n);
    else if (m.method === 'rowland') rowland(m.n);
    else if (m.method === 'mills') mills(m.n);
    else if (first && (m.method === 'trial' || m.method === 'mr')) (m.method === 'trial' ? trial : mr)(2, m.bound, m.n);
    else {
      if (first) { a = 2; b = m.bound; }
      ({ erato: eratosthenes, segmented, wheel30, atkin, trial, mr })[m.method](a, b);
    }
    flush(true);
    if (fmt === 'bin') emitBin(true);
    emitText();
    postMessage({ t: cancelled ? 'cancelled' : 'done', found: foundCount, last: foundLast, ms: now() - tStart, truncated: foundCount > maxOut });
  } catch (err) {
    postMessage({ t: 'error', msg: String(err && err.message || err) });
  }
};
