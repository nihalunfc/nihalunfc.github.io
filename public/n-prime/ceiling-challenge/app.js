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
    'counterexample-xK': '(state, K) readout: the equilibrium counterexample (beats the ceiling)',
    'record-share-climb': '(state, K) readout, refuted: largest share before the refutation (0.60)',
    'record-share-grid': 'Record: largest share of the ceiling (0.45)',
    'record-margin-equilibrium': 'Record: closest approach (equilibrium counter)',
    'relaxation-cycle': 'Relaxation price: deterministic cycle (equality)',
    'relaxation-lazy': 'Relaxation price: lazy 3-state chain',
  };
  const fmt = (x, n = 6) => (x === null || x === undefined ? '–' : Number(x).toFixed(n));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const compact = (o) => JSON.stringify(o, null, 1).replace(/\[\s+([^\[\]]*?)\s+\]/g, (m, inner) => '[' + inner.replace(/\s+/g, ' ') + ']');

  fetch('/n-prime/ceiling-challenge/examples.json').then((r) => r.json()).then((ex) => {
    examples = ex;
    for (const k of Object.keys(ex)) { const o = document.createElement('option'); o.value = k; o.textContent = LABELS[k] || k; sel.appendChild(o); }
    sel.value = 'record-share-grid'; ta.value = compact(ex[sel.value]);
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
        ['N_T, the time count', fmt(r.NT)], ['Ceiling F0 + √(Σ/4π)', fmt(r.ceiling)],
        ['Margin (ceiling − N_T)', fmt(r.margin)], ['Share of the ceiling 4π(N_T − F0)²/Σ', fmt(r.share, 4)],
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
    status.textContent = 'Searching 40 random networks…';
    setTimeout(() => {
      let best = null; const t = performance.now();
      for (let n = 0; n < 40; n++) {
        const d = 3 + (Math.random() < 0.4 ? 1 : 0), W = [], C = [];
        for (let i = 0; i < d; i++) { W.push(new Array(d).fill(0)); C.push(new Array(d).fill(0)); }
        for (let i = 0; i < d; i++) for (let j = i + 1; j < d; j++) {
          if (j !== i + 1 && !(i === 0 && j === d - 1) && Math.random() < 0.5) continue;
          W[i][j] = +Math.exp(3 * Math.random()).toFixed(3);
          W[j][i] = +Math.exp(3 * Math.random() - 2).toFixed(3);
          const c = (j === i + 1) ? 1 : (i === 0 && j === d - 1 ? -1 : 0); C[i][j] = c; C[j][i] = -c;
        }
        const rmax = Math.max(...W.map((r) => r.reduce((a, b) => a + b, 0)));
        const T = +(Math.min([2, 8, 20, 40][Math.floor(Math.random() * 4)], 120 / rmax)).toFixed(3);
        const sub = { kind: 'counter', name: 'random search (browser)', rates: W, currents: C, T, readout: 'K' };
        const r = CC.check(sub, 100);
        if (r.valid && (!best || r.share > best.r.share)) best = { sub, r };
      }
      if (best) { ta.value = compact(best.sub); render(best.sub, best.r); }
      status.textContent = `Best of 40 by share of the ceiling, in ${((performance.now() - t) / 1000).toFixed(1)} s. The record is 0.45.`;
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
      title: '[ceiling challenge] ' + (sub.name || (r.kind === 'counter' ? `share ${fmt(r.share, 3)}` : 'relaxation')),
      submission: JSON.stringify(sub, null, 1),
      output: JSON.stringify(Object.assign({ checked_with: 'browser checker on nihalsulaiman.com' }, r, { stationary: undefined }), null, 1),
    });
    window.open('https://github.com/nihalunfc/nprime/issues/new?' + q.toString(), '_blank', 'noopener');
  });
})();
