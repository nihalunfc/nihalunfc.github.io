// Time-count ceiling challenge: exact in-browser checker (same quantities as nprime/ceiling_check.py).
// Counter: law of (state, K_t) by uniformisation of the truncated (state, K) chain, steady start,
// t sampled at M midpoints of [0, T]. Relaxation: discrete-time chain, state readout.
// Nihal Vellaramkallingal Sulaiman, N Prime (nihalsulaiman.com). MIT licence.
(function (root) {
  'use strict';
  const F0 = 1.14218, TOL = 1e-4;
  // Largest excess E = N_T - sqrt(Sigma/4pi) found so far (same values as RECORDS in ceiling_check.py).
  const RECORDS = { K: 1.14706, xK: 1.15375 };
  const LIMITS = { states: 8, jumps: 800 };

  function xlogx(p) { return p > 0 ? p * Math.log(p) : 0; }

  function miRows(rows) {
    const M = rows.length, n = rows[0].length, mean = new Float64Array(n);
    let hc = 0;
    for (const r0 of rows) {
      let s = 0; for (let i = 0; i < n; i++) s += Math.max(r0[i], 0);
      for (let i = 0; i < n; i++) { const p = Math.max(r0[i], 0) / s; mean[i] += p / M; hc += xlogx(p) / M; }
    }
    let hm = 0; for (let i = 0; i < n; i++) hm -= xlogx(mean[i]);
    return hm + hc;
  }

  function kl(p, q) {
    let s = 0;
    for (let i = 0; i < p.length; i++) if (p[i] > 0) { if (!(q[i] > 0)) return Infinity; s += p[i] * Math.log(p[i] / q[i]); }
    return s;
  }

  // Solve A x = b (dense, partial pivoting).
  function solve(A, b) {
    const n = b.length, a = A.map((r, i) => r.concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
      if (Math.abs(a[p][c]) < 1e-14) throw new Error('stationary law not unique (chain not irreducible)');
      [a[c], a[p]] = [a[p], a[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = a[r][c] / a[c][c]; for (let k = c; k <= n; k++) a[r][k] -= f * a[c][k]; }
    }
    return a.map((r, i) => r[n] / r[i]);
  }

  // Stationary law of a rate matrix W[i][j] (i -> j): sum_i pi_i W_ij = pi_j out_j, sum pi = 1.
  function stationaryCT(W) {
    const d = W.length, A = [];
    for (let j = 0; j < d - 1; j++) {
      const row = new Array(d).fill(0);
      for (let i = 0; i < d; i++) if (i !== j) { row[i] += W[i][j]; row[j] -= W[j][i]; }
      A.push(row);
    }
    A.push(new Array(d).fill(1));
    const b = new Array(d).fill(0); b[d - 1] = 1;
    const pi = solve(A, b);
    if (pi.some((x) => !(x > 1e-300))) throw new Error('stationary law not unique or not of full support');
    return pi;
  }

  function epr(p, W) {
    let s = 0; const d = W.length;
    for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) {
      if (i === j) continue;
      const a = p[i] * W[i][j], b = p[j] * W[j][i];
      if (a > 0 && b > 0) s += 0.5 * (a - b) * Math.log(a / b);
    }
    return s;
  }

  function validateCounter(s) {
    const pr = [], W = s.rates, C = s.currents, d = Array.isArray(W) ? W.length : 0;
    if (!d || !Array.isArray(C) || C.length !== d || W.some((r) => !Array.isArray(r) || r.length !== d) || C.some((r) => !Array.isArray(r) || r.length !== d))
      return ['rates and currents must be square matrices of the same size'];
    if (d < 2 || d > LIMITS.states) pr.push(`number of states must be 2..${LIMITS.states} in the browser (12 in the Python checker)`);
    let anyC = false;
    for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) {
      const w = W[i][j], c = C[i][j];
      if (typeof w !== 'number' || !isFinite(w) || w < 0) pr.push(`rate W[${i}][${j}] must be a finite number >= 0`);
      if (i === j) continue;
      if ((w > 0) !== (W[j][i] > 0)) pr.push(`jump ${i}->${j} has no reverse jump: local detailed balance needs both (otherwise Sigma is infinite)`);
      if (!Number.isInteger(c) || c !== -C[j][i]) pr.push(`currents must be integers with C[${j}][${i}] = -C[${i}][${j}]`);
      if (c !== 0 && !(w > 0)) pr.push(`current set on edge ${i}->${j}, which has no jump`);
      if (c !== 0) anyC = true;
    }
    if (!anyC) pr.push('the current must count at least one edge');
    if (!(s.T > 0)) pr.push('T must be positive');
    if (s.readout !== 'K' && s.readout !== 'xK') pr.push('readout must be "K" or "xK"');
    if (!pr.length) {
      const rmax = Math.max(...W.map((r, i) => r.reduce((a, b, j) => a + (i === j ? 0 : b), 0)));
      if (rmax * s.T > LIMITS.jumps) pr.push(`largest exit rate x T must be at most ${LIMITS.jumps} in the browser (3000 in the Python checker); N_T depends on rates x T only`);
    }
    return [...new Set(pr)];
  }

  // Readout law at the M midpoints of [0, T] by uniformisation (exact up to the Poisson tail < 1e-12).
  function counterRows(W, C, T, M, readout, pad) {
    const d = W.length, out = W.map((r, i) => r.reduce((a, b, j) => a + (i === j ? 0 : b), 0));
    const pi = stationaryCT(W);
    const lam = Math.max(...out);
    const jumps = lam * T, Kmax = Math.floor(pad * (jumps + 9 * Math.sqrt(jumps + 1) + 12)), nK = 2 * Kmax + 1, n = d * nK;
    const idx = (x, k) => x * nK + k + Kmax;
    let v = new Float64Array(n); for (let x = 0; x < d; x++) v[idx(x, 0)] = pi[x];
    const ts = Array.from({ length: M }, (_, m) => (m + 0.5) * T / M);
    const acc = ts.map(() => new Float64Array(n));
    const Nmax = Math.ceil(jumps + 12 * Math.sqrt(jumps + 1) + 30);
    const lnw = ts.map((t) => { const a = lam * t; return { a, la: a > 0 ? Math.log(a) : -Infinity }; });
    let lnfact = 0;
    const edges = [];
    for (let x = 0; x < d; x++) for (let y = 0; y < d; y++) if (x !== y && W[x][y] > 0) edges.push([x, y, W[x][y] / lam, C[x][y]]);
    for (let N = 0; N <= Nmax; N++) {
      if (N > 0) lnfact += Math.log(N);
      for (let m = 0; m < M; m++) {
        const { a, la } = lnw[m];
        const w = Math.exp(-a + N * la - lnfact);
        if (w < 1e-18) continue;
        const r = acc[m]; for (let i = 0; i < n; i++) r[i] += w * v[i];
      }
      if (N === Nmax) break;
      const nv = new Float64Array(n);
      for (let x = 0; x < d; x++) { const stay = 1 - out[x] / lam, o = x * nK; for (let k = 0; k < nK; k++) nv[o + k] += stay * v[o + k]; }
      for (const [x, y, p, c] of edges) {
        const ox = x * nK, oy = y * nK;
        const lo = Math.max(0, -c), hi = Math.min(nK, nK - c);
        for (let k = lo; k < hi; k++) nv[oy + k + c] += p * v[ox + k];
      }
      v = nv;
    }
    return acc.map((r) => {
      if (readout === 'xK') return r;
      const s = new Float64Array(nK); for (let x = 0; x < d; x++) for (let k = 0; k < nK; k++) s[k] += r[x * nK + k];
      return s;
    });
  }

  function checkCounter(s, M) {
    M = M || 200;
    const problems = validateCounter(s);
    if (problems.length) return { valid: false, problems };
    let pi;
    try { pi = stationaryCT(s.rates); } catch (e) { return { valid: false, problems: [e.message] }; }
    const Sigma = epr(pi, s.rates) * s.T, ceiling = F0 + Math.sqrt(Math.max(Sigma, 0) / (4 * Math.PI));
    const runs = [[M, 1], [2 * M, 1], [M, 2]].map(([m, pad]) => {
      const NT = Math.exp(miRows(counterRows(s.rates, s.currents, s.T, m, s.readout, pad)));
      return { M: m, pad, NT, margin: ceiling - NT };
    });
    const NT = runs[1].NT, margin = ceiling - NT, root = Math.sqrt(Math.max(Sigma, 0) / (4 * Math.PI)), excess = NT - root;
    const share = NT > F0 && Sigma > 1e-12 ? 4 * Math.PI * (NT - F0) ** 2 / Sigma : 0;
    const rec = RECORDS[s.readout], tag = s.readout === 'K' ? 'counter readout K' : 'readout (state, K)';
    const all = runs.every((r) => r.NT - root > rec + TOL), some = runs.some((r) => r.NT - root > rec + TOL);
    const beatsF0 = runs.every((r) => r.margin < -TOL);
    return { valid: true, kind: 'counter', d: s.rates.length, T: s.T, readout: s.readout, stationary: pi, Sigma, NT, ceiling, margin,
      excess, record: rec, share, runs, newRecord: all, violation: all, candidate: some && !all, beatsF0,
      verdict: all ? `NEW RECORD for the ${tag}: excess ${excess.toFixed(6)} beats ${rec}. Confirm with the Python checker and submit it.`
        : some ? `CANDIDATE record for the ${tag}: some runs beat ${rec}. Run the Python checker.`
        : `Excess ${excess.toFixed(6)}, below the record ${rec} for the ${tag}` + (beatsF0 ? '; it does beat the refuted F0 ceiling.' : '.') };
  }

  function checkRelaxation(s) {
    const P = s.transition, p0 = s.p0, d = Array.isArray(P) ? P.length : 0, m = s.steps | 0, st = s.start | 0;
    const pr = [];
    if (!d || P.some((r) => !Array.isArray(r) || r.length !== d) || !Array.isArray(p0) || p0.length !== d) return { valid: false, problems: ['transition must be d x d and p0 must have d entries'] };
    if (d > 200) pr.push('at most 200 states in the browser');
    if (P.some((r) => r.some((x) => !(x >= 0)) || Math.abs(r.reduce((a, b) => a + b, 0) - 1) > 1e-9)) pr.push('transition rows must be non-negative and sum to 1');
    if (p0.some((x) => !(x >= 0)) || Math.abs(p0.reduce((a, b) => a + b, 0) - 1) > 1e-9) pr.push('p0 must be a probability vector');
    if (m < 1 || m > 100000 || st < 0) pr.push('steps must be 1..100000 and start >= 0');
    if (pr.length) return { valid: false, problems: pr };
    let pi;
    try {
      if (s.stationary) pi = s.stationary;
      else {
        const A = []; for (let j = 0; j < d - 1; j++) { const row = new Array(d).fill(0); for (let i = 0; i < d; i++) row[i] = P[i][j] - (i === j ? 1 : 0); A.push(row); }
        A.push(new Array(d).fill(1)); const b = new Array(d).fill(0); b[d - 1] = 1; pi = solve(A, b);
      }
    } catch (e) { return { valid: false, problems: ['stationary law not unique: give it as "stationary"'] }; }
    if (pi.some((x) => !(x > 0))) return { valid: false, problems: ['the stationary law must have full support'] };
    const step = (p) => { const q = new Array(d).fill(0); for (let i = 0; i < d; i++) if (p[i]) for (let j = 0; j < d; j++) q[j] += p[i] * P[i][j]; return q; };
    let p = p0.slice(); for (let i = 0; i < st; i++) p = step(p);
    const laws = []; for (let i = 0; i < m; i++) { laws.push(p); p = step(p); }
    const lnNT = miRows(laws), meanD = laws.reduce((a, q) => a + kl(q, pi), 0) / m, D0 = kl(p0, pi);
    const viol = lnNT > meanD + 1e-9 || meanD > D0 + 1e-9;
    return { valid: true, kind: 'relaxation', d, steps: m, start: st, NT: Math.exp(lnNT), lnNT, meanD, D0, share: D0 > 0 ? lnNT / D0 : null, violation: viol,
      verdict: viol ? 'Apparent VIOLATION of a machine-checked theorem: please submit it; most likely a condition fails.' : 'No violation: ln N_T ≤ mean D(p_t‖π) ≤ D(p0‖π).' };
  }

  function check(s, M) {
    try {
      if (s && s.kind === 'counter') return checkCounter(s, M);
      if (s && s.kind === 'relaxation') return checkRelaxation(s);
    } catch (e) { return { valid: false, problems: ['could not read submission: ' + e.message] }; }
    return { valid: false, problems: ['"kind" must be "counter" or "relaxation"'] };
  }

  const api = { F0, RECORDS, LIMITS, check, checkCounter, checkRelaxation, miRows, stationaryCT, epr };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CeilingCheck = api;
})(typeof self !== 'undefined' ? self : this);
