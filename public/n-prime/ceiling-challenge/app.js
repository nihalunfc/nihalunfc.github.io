// Page logic for /n-prime/ceiling-challenge/: load an example, check it in the browser, random search, submit.
// Nihal Vellaramkallingal Sulaiman, N Prime (nihalsulaiman.com). MIT licence.
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const root = $('#ccx');
  if (!root || !window.CeilingCheck) return;
  const CC = window.CeilingCheck;
  const ta = $('#ccx-json'), out = $('#ccx-out'), status = $('#ccx-status'), sel = $('#ccx-example');
  let examples = {}, last = null;
  const LABELS = {
    'record-equilibrium-K': 'Earlier record, counter readout K (1.14706, rates ≤ 148)',
    'record-equilibrium-xK': 'Earlier record, readout (state, K) (1.15981, rates ≤ 148)',
    'counterexample-K': 'First counterexample to the F0 ceiling, readout K',
    'counterexample-xK': 'First counterexample to the F0 ceiling, readout (state, K)',
    'record-margin-equilibrium': 'Reference: unbiased ring counter (approaches F0)',
    'record-share-grid': 'Driven 3-state ring (largest share of the old ceiling, K)',
    'record-share-climb': 'Driven 3-state graph (largest share of the old ceiling, state + K)',
    'relaxation-cycle': 'Relaxation price: deterministic cycle (equality)',
    'relaxation-lazy': 'Relaxation price: lazy 3-state chain',
  };
  const fmt = (x, n = 6) => (x === null || x === undefined ? '–' : Number(x).toFixed(n));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const compact = (o) => JSON.stringify(o, null, 1).replace(/\[\s+([^\[\]]*?)\s+\]/g, (m, inner) => '[' + inner.replace(/\s+/g, ' ') + ']');

  fetch('/n-prime/ceiling-challenge/examples.json').then((r) => r.json()).then((ex) => {
    examples = ex;
    for (const k of Object.keys(ex)) { const o = document.createElement('option'); o.value = k; o.textContent = LABELS[k] || k; sel.appendChild(o); }
    sel.value = 'record-equilibrium-K'; ta.value = compact(ex[sel.value]);
  }).catch(() => { status.textContent = 'Could not load the examples; paste a submission instead.'; });
  sel.addEventListener('change', () => { if (examples[sel.value]) { ta.value = compact(examples[sel.value]); out.innerHTML = ''; } });

  function render(sub, r) {
    last = { sub, r };
    if (!r.valid) {
      out.innerHTML = '<p class="ccx-bad"><b>Not a valid submission.</b></p><ul>' + r.problems.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>';
      $('#ccx-submit').hidden = true; return;
    }
    let rows;
    if (r.kind === 'counter') {
      rows = [['States, length T, readout', `${r.d}, ${r.T}, ${r.readout}`],
        ['Σ, full-state entropy production (nats)', fmt(r.Sigma, 4)],
        ['N_T, the time count', fmt(r.NT)], ['Excess E = N_T − √(Σ/4π)', fmt(r.excess)], ['Record for this readout', fmt(r.record, 5)],
        ['Refuted ceiling F0 + √(Σ/4π)', fmt(r.ceiling)],
        ['Runs (M time points, K window)', r.runs.map((x) => `M=${x.M}${x.pad > 1 ? ', 2× window' : ''}: ${fmt(x.NT)}`).join('; ')]];
    } else {
      rows = [['States, steps, start', `${r.d}, ${r.steps}, ${r.start}`], ['ln N_T', fmt(r.lnNT)],
        ['mean D(p_t‖π)', fmt(r.meanD)], ['D(p0‖π)', fmt(r.D0)], ['Share ln N_T / D(p0‖π)', fmt(r.share, 4)]];
    }
    const cls = r.violation ? 'ccx-hit' : r.candidate ? 'ccx-bad' : 'ccx-ok';
    out.innerHTML = '<table class="ccx-table"><tbody>' + rows.map(([a, b]) => `<tr><th>${a}</th><td>${esc(b)}</td></tr>`).join('') +
      `</tbody></table><p class="${cls}"><b>${esc(r.verdict)}</b></p>`;
    $('#ccx-submit').hidden = false;
  }

  function parse() {
    try { return JSON.parse(ta.value); } catch (e) { out.innerHTML = '<p class="ccx-bad"><b>The text is not valid JSON:</b> ' + esc(e.message) + '</p>'; return null; }
  }

  $('#ccx-run').addEventListener('click', () => {
    const sub = parse(); if (!sub) return;
    status.textContent = 'Computing the exact law of the readout…';
    setTimeout(() => { const t = performance.now(); const r = CC.check(sub); render(sub, r); status.textContent = `Done in ${((performance.now() - t) / 1000).toFixed(1)} s, on your device.`; }, 30);
  });

  $('#ccx-random').addEventListener('click', () => {
    status.textContent = 'Searching 40 random equilibrium networks…';
    setTimeout(() => {
      let best = null; const t0 = performance.now();
      for (let n = 0; n < 40; n++) {
        const d = 4, E = [0, 0, 0, 0].map((_, i) => (i ? 4 * (Math.random() - 0.5) : 0)), W = [], C = [];
        for (let i = 0; i < d; i++) { W.push(new Array(d).fill(0)); C.push(new Array(d).fill(0)); }
        for (let i = 0; i < d; i++) for (let j = i + 1; j < d; j++) {
          const B = 6 * (Math.random() - 0.5);
          W[i][j] = +Math.exp(E[i] - B).toPrecision(6); W[j][i] = +(W[i][j] * Math.exp(E[j] - E[i])).toPrecision(6);
          const c = Math.floor(3 * Math.random()) - 1; C[i][j] = c; C[j][i] = -c;
        }
        if (!C.some((r) => r.some((x) => x !== 0))) { C[0][1] = 1; C[1][0] = -1; }
        const rmax = Math.max(...W.map((r) => r.reduce((a, b) => a + b, 0)));
        const T = +(Math.min(4 / Math.max(1e-3, Math.min(...W.flat().filter((x) => x > 0))), 200 / rmax, [0.5, 1, 2, 4][Math.floor(Math.random() * 4)])).toPrecision(4);
        const sub = { kind: 'counter', name: 'random equilibrium search (browser)', rates: W, currents: C, T, readout: 'K' };
        const r = CC.check(sub, 100);
        if (r.valid && (!best || r.excess > best.r.excess)) best = { sub, r };
      }
      if (best) { ta.value = compact(best.sub); render(best.sub, best.r); }
      status.textContent = `Best of 40 by excess, in ${((performance.now() - t0) / 1000).toFixed(1)} s. The record for K is ${CC.RECORDS.K}; F0 is 1.14218.`;
    }, 30);
  });

  $('#ccx-download').addEventListener('click', () => {
    const sub = parse(); if (!sub) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(sub, null, 1)], { type: 'application/json' }));
    a.download = 'ceiling-challenge-submission.json'; a.click();
  });

  $('#ccx-submit').addEventListener('click', () => {
    if (!last) return;
    const { sub, r } = last;
    const q = new URLSearchParams({
      template: 'ceiling-challenge.yml',
      title: '[ceiling challenge] ' + (sub.name || (r.kind === 'counter' ? `excess ${fmt(r.excess, 5)} (${sub.readout})` : 'relaxation')),
      submission: JSON.stringify(sub, null, 1),
      output: JSON.stringify(Object.assign({ checked_with: 'browser checker on nihalsulaiman.com' }, r, { stationary: undefined }), null, 1),
    });
    window.open('https://github.com/nihalunfc/nprime/issues/new?' + q.toString(), '_blank', 'noopener');
  });
})();
