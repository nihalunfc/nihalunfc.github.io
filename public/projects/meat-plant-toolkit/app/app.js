/* Meat Plant Floor Toolkit: the page. One view per tab, drawn from the data in data.js.
   Charts are Chart.js; colours come from CSS variables so light, dark and night themes all work. */
'use strict';
(function (M) {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = M.esc, num = M.num;
  const S = () => M.state.settings;
  const rows = (k) => M.state.rows[k];
  const views = $('#views');
  let tab = 'dash';
  const filt = { from: '', to: '', line: '', shift: '' };
  const ui = { qcProduct: '', qcAttr: '', qaTrend: '', fifoProduct: '' };

  /* ---------- formatting ---------- */
  const f0 = (x) => (x == null || !isFinite(x) ? '–' : Math.round(x).toLocaleString('en-CA'));
  const f1 = (x) => (x == null || !isFinite(x) ? '–' : x.toLocaleString('en-CA', { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
  const f2 = (x) => (x == null || !isFinite(x) ? '–' : x.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const pct = (x, d = 1) => (x == null || !isFinite(x) ? '–' : x.toFixed(d) + '%');
  const money = (x) => (x == null || !isFinite(x) ? '–' : '$' + Math.round(x).toLocaleString('en-CA'));
  const sum = (a, fn) => a.reduce((s, x) => s + (fn ? fn(x) : x), 0);
  const groupBy = (a, fn) => { const m = new Map(); for (const x of a) { const k = fn(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; };
  const tag = (t, c) => `<span class="tag ${c}">${esc(t)}</span>`;
  const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); };
  // status of a value against a target: higher or lower is better
  const status = (v, target, higherBetter, slack = 0.15) => {
    if (v == null || !isFinite(v) || target == null) return '';
    const ok = higherBetter ? v >= target : v <= target;
    if (ok) return 'good';
    const off = higherBetter ? (target - v) / Math.max(Math.abs(target), 1e-9) : (v - target) / Math.max(Math.abs(target), 1e-9);
    return off <= slack ? 'warn' : 'bad';
  };
  const tile = (k, v, d, cls) => `<div class="tile ${cls || ''}"><div class="k">${esc(k)}</div><div class="v">${v}</div>${d ? `<div class="d">${d}</div>` : ''}</div>`;
  const statusWord = { good: 'On target', warn: 'Close', bad: 'Off target' };

  /* ---------- filters ---------- */
  const inRange = (d) => (!filt.from || d >= filt.from) && (!filt.to || d <= filt.to);
  const fr = (k) => rows(k).filter((r) => inRange(r.date || '') && (!filt.line || r.line === filt.line) && (!filt.shift || r.shift === filt.shift));
  const latestDate = () => { let m = ''; for (const r of rows('runs')) if (r.date > m) m = r.date; return m || M.today(); };
  function fillFilters() {
    const l = $('#f-line'), s = $('#f-shift');
    l.innerHTML = '<option value="">All lines</option>' + S().lines.map((x) => `<option${x === filt.line ? ' selected' : ''}>${esc(x)}</option>`).join('');
    s.innerHTML = '<option value="">All shifts</option>' + S().shifts.map((x) => `<option${x === filt.shift ? ' selected' : ''}>${esc(x)}</option>`).join('');
    $('#f-from').value = filt.from; $('#f-to').value = filt.to;
  }

  /* ---------- charts ---------- */
  const charts = [];
  const cv = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const series = (i) => cv('--s' + ((i % 6) + 1));
  const killCharts = () => charts.splice(0).forEach((c) => c.destroy());
  const refPlugin = {
    id: 'refLines',
    afterDatasetsDraw(c, _a, o) {
      const lines = (o && o.lines) || []; const { ctx, chartArea: a } = c;
      for (const l of lines) {
        const sc = l.axis === 'x' ? c.scales.x : c.scales.y; if (!sc || l.value == null) continue;
        const p = sc.getPixelForValue(l.value); if (!isFinite(p)) continue;
        ctx.save(); ctx.strokeStyle = l.color || cv('--ink-2'); ctx.lineWidth = 1.5; ctx.setLineDash(l.dash || [5, 4]);
        ctx.beginPath(); if (l.axis === 'x') { ctx.moveTo(p, a.top); ctx.lineTo(p, a.bottom); } else { ctx.moveTo(a.left, p); ctx.lineTo(a.right, p); } ctx.stroke();
        ctx.setLineDash([]); ctx.fillStyle = cv('--ink-2'); ctx.font = '11px system-ui, sans-serif';
        if (l.label) { if (l.axis === 'x') { ctx.textAlign = 'left'; ctx.fillText(l.label, Math.min(p + 4, a.right - 60), a.top + 10); } else { ctx.textAlign = 'right'; ctx.fillText(l.label, a.right - 2, p - 4); } }
        ctx.restore();
      }
    },
  };
  function baseOpts(o = {}) {
    const ink = cv('--ink-2'), grid = cv('--grid'), axis = cv('--axis');
    const ax = (extra) => Object.assign({ grid: { color: grid, drawTicks: false }, border: { color: axis }, ticks: { color: ink, padding: 6, maxRotation: 0, autoSkip: true } }, extra || {});
    return {
      responsive: true, maintainAspectRatio: false, animation: false,
      indexAxis: o.horizontal ? 'y' : 'x',
      interaction: { mode: o.line ? 'index' : 'nearest', intersect: !o.line, axis: o.horizontal ? 'y' : 'x' },
      plugins: {
        legend: { display: !!o.legend, position: 'top', align: 'start', labels: { color: ink, boxWidth: 10, boxHeight: 10, useBorderRadius: true, borderRadius: 2 } },
        tooltip: { callbacks: o.tip ? { label: o.tip } : {} },
        refLines: { lines: o.ref || [] },
      },
      scales: {
        x: ax(Object.assign(o.horizontal ? { beginAtZero: true, title: o.unit ? { display: true, text: o.unit, color: ink } : undefined } : { grid: { display: false }, border: { color: axis } }, o.stacked ? { stacked: true } : {}, o.xmax != null ? { max: o.xmax } : {})),
        y: ax(Object.assign(o.horizontal ? { grid: { display: false }, ticks: { color: ink, autoSkip: false } } : { beginAtZero: o.zero !== false, title: o.unit ? { display: true, text: o.unit, color: ink } : undefined }, o.stacked ? { stacked: true } : {}, o.ymin != null ? { min: o.ymin } : {}, o.ymax != null ? { max: o.ymax } : {})),
      },
    };
  }
  function draw(id, type, labels, datasets, o) {
    const el = document.getElementById(id); if (!el || !window.Chart) return;
    if (!labels.length) { el.parentElement.innerHTML = '<p class="muted">No data for these filters.</p>'; return; }
    const ds = datasets.map((d, i) => Object.assign(type === 'line'
      ? { borderColor: d.color || series(i), backgroundColor: d.color || series(i), borderWidth: 2, pointRadius: d.points ? 3 : 0, pointHoverRadius: 5, tension: 0, spanGaps: true }
      : { backgroundColor: d.color || series(i), borderRadius: 4, borderSkipped: false, maxBarThickness: 26, borderColor: cv('--panel'), borderWidth: o && o.stacked ? { right: 2, top: 2 } : 0 }, d));
    charts.push(new Chart(el, { type, data: { labels, datasets: ds }, options: baseOpts(o), plugins: [refPlugin] }));
  }
  const canvas = (id, cls = '') => `<div class="chart ${cls}"><canvas id="${id}" role="img" aria-label="Chart"></canvas></div>`;
  const htable = (head, body, opts = {}) => `<div class="tbl-wrap"><table><thead><tr>${head.map((h) => `<th${/^#|kg|%|\$|min|n$|Cpk|Cp|Mean|SD|Cases|Days|Done|Missed|Due|Readings|Stops|Runs|Packs/i.test(h) && !opts.noNum ? ' class="n"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${body.length ? body.join('') : `<tr><td colspan="${head.length}" class="muted">Nothing to show.</td></tr>`}</tbody></table></div>`;
  const td = (v, n) => `<td${n ? ' class="n"' : ''}>${v}</td>`;

  /* ---------- shared calculations ---------- */
  function prodSummary(runs, waste) {
    const ms = runs.map((r) => Object.assign({ r }, M.runMetrics(r)));
    const input = sum(ms, (m) => m.input), labelKg = sum(ms, (m) => m.labelKg), packedKg = sum(ms, (m) => m.packedKg);
    const giveKg = sum(ms, (m) => m.giveKg), giveCost = sum(ms, (m) => m.giveCost), wasteKg = sum(waste, (w) => num(w.kg) || 0);
    return { runs: ms.length, ms, input, labelKg, packedKg, giveKg, giveCost, wasteKg, packs: sum(ms, (m) => m.packs), planned: sum(ms, (m) => m.planned),
      yield: input ? labelKg / input * 100 : null, give: labelKg ? giveKg / labelKg * 100 : null, wastePct: input ? wasteKg / input * 100 : null,
      unacc: Math.max(0, input - packedKg - wasteKg) };
  }
  function qaSummary(runs, qa) {
    const missed = M.missedChecks(runs, qa);
    const due = sum(missed, (x) => x.expected), done = sum(missed, (x) => x.done);
    const fails = qa.filter((q) => M.qaResult(q) === 'Fail');
    return { missed, due, done, miss: due - done, completion: due ? done / due * 100 : null, fails, open: fails.filter((q) => !String(q.action || '').trim()) };
  }
  function subgroupsFor(product, attr, list) {
    const g = groupBy(list.filter((r) => r.product === product && r.attr === attr && num(r.value) != null), (r) => r.date + '|' + r.shift + '|' + (r.sample || r.time || ''));
    return [...g.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, v]) => ({ key: k, date: v[0].date, shift: v[0].shift, vals: v.map((x) => num(x.value)) }));
  }
  const A2 = { 2: 1.88, 3: 1.023, 4: 0.729, 5: 0.577, 6: 0.483, 7: 0.419, 8: 0.373, 9: 0.337, 10: 0.308 };
  const D3 = { 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0.076, 8: 0.136, 9: 0.184, 10: 0.223 };
  const D4 = { 2: 3.267, 3: 2.574, 4: 2.282, 5: 2.114, 6: 2.004, 7: 1.924, 8: 1.864, 9: 1.816, 10: 1.777 };
  const d2 = { 2: 1.128, 3: 1.693, 4: 2.059, 5: 2.326, 6: 2.534, 7: 2.704, 8: 2.847, 9: 2.97, 10: 3.078 };
  function spcStats(groups, sp) {
    const all = groups.flatMap((g) => g.vals); const n = all.length;
    if (!n) return null;
    const mean = sum(all) / n; const sd = n > 1 ? Math.sqrt(sum(all, (x) => (x - mean) ** 2) / (n - 1)) : 0;
    const gs = groups.filter((g) => g.vals.length >= 2);
    const size = Math.min(10, Math.max(2, Math.round(gs.length ? sum(gs, (g) => g.vals.length) / gs.length : 2)));
    const xbars = groups.map((g) => sum(g.vals) / g.vals.length);
    const ranges = groups.map((g) => (g.vals.length > 1 ? Math.max(...g.vals) - Math.min(...g.vals) : null));
    const rr = ranges.filter((x) => x != null); const rbar = rr.length ? sum(rr) / rr.length : null;
    const xbb = sum(xbars) / xbars.length;
    const sw = rbar != null ? rbar / d2[size] : null; // within-group sigma
    const lsl = num(sp && sp.lsl), usl = num(sp && sp.usl);
    const capab = (s) => (s && lsl != null && usl != null ? { cp: (usl - lsl) / (6 * s), cpk: Math.min(usl - mean, mean - lsl) / (3 * s) } : { cp: null, cpk: null });
    const within = capab(sw), overall = capab(sd);
    const out = lsl != null && usl != null ? all.filter((x) => x < lsl || x > usl).length : 0;
    const ucl = rbar != null ? xbb + A2[size] * rbar : null, lcl = rbar != null ? xbb - A2[size] * rbar : null;
    // run rules: beyond control limits, and 7 group means in a row on one side of the centre line
    const beyond = ucl != null ? xbars.map((x, i) => (x > ucl || x < lcl ? i : -1)).filter((i) => i >= 0) : [];
    let runFrom = -1, run = 0, side = 0;
    xbars.forEach((x, i) => { const s = Math.sign(x - xbb); if (s && s === side) run++; else { side = s; run = 1; } if (run === 7 && runFrom < 0) runFrom = i - 6; });
    return { n, mean, sd, size, xbars, ranges, rbar, xbb, ucl, lcl, uclR: rbar != null ? D4[size] * rbar : null, lclR: rbar != null ? D3[size] * rbar : null, cp: within.cp, cpk: within.cpk, pp: overall.cp, ppk: overall.cpk, out, outPct: out / n * 100, beyond, runFrom };
  }

  /* ---------- generic add/edit form and record lists ---------- */
  function guessShift() {
    const h = new Date().getHours() + new Date().getMinutes() / 60; const sh = S().shifts;
    const want = h >= 6 && h < 14.5 ? 'Day' : h >= 14.5 && h < 23 ? 'Evening' : 'Night';
    return sh.includes(want) ? want : sh[0];
  }
  const nowTime = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  function fieldInput(k, f) {
    const id = `in-${k}-${f.k}`; const req = f.req ? ' required' : '';
    let inp;
    if (f.type === 'select') { const o = f.opts(S()); inp = `<select id="${id}" name="${f.k}"${req}>${f.req ? '' : '<option value=""></option>'}${o.map((x) => `<option>${esc(x)}</option>`).join('')}</select>`; }
    else if (f.type === 'photo') inp = `<input id="${id}" name="${f.k}" type="file" accept="image/*" capture="environment">`;
    else if (f.type === 'num') inp = `<input id="${id}" name="${f.k}" type="number" step="any" inputmode="decimal"${req}>`;
    else inp = `<input id="${id}" name="${f.k}" type="${f.type === 'text' ? 'text' : f.type}"${req}>`;
    return `<label${f.k === 'notes' || f.k === 'note' || f.k === 'action' ? ' class="wide"' : ''} for="${id}">${esc(f.label)}${f.req ? ' *' : ''}${inp}${f.hint ? `<span class="muted">${esc(f.hint)}</span>` : ''}</label>`;
  }
  function formBlock(k, title) {
    const T = M.TABLES[k];
    return `<details class="card add" data-form="${k}"><summary>${esc(title || 'Add a ' + T.one)}</summary>
      <form class="form" novalidate><input type="hidden" name="id">${T.fields.map((f) => fieldInput(k, f)).join('')}
      <div class="actions"><button class="btn" type="submit">Save</button><button class="btn ghost" type="button" data-cancel hidden>Cancel editing</button><span class="muted" data-msg></span></div></form></details>`;
  }
  function resetForm(form, k) {
    form.reset(); form.elements.id.value = '';
    const set = (n, v) => { if (form.elements[n] && !form.elements[n].value) form.elements[n].value = v; };
    set('date', M.today()); set('made', M.today()); set('time', nowTime()); set('shift', guessShift());
    if (filt.line && form.elements.line) form.elements.line.value = filt.line;
    if (k === 'stock' && form.elements.status) form.elements.status.value = 'Released';
    if (k === 'recv' && form.elements.result) form.elements.result.value = 'Accepted';
    $('[data-cancel]', form).hidden = true; $('summary', form.parentElement).textContent = 'Add a ' + M.TABLES[k].one;
  }
  function bindForms(root) {
    $$('details[data-form]', root).forEach((det) => {
      const k = det.dataset.form; const form = $('form', det); resetForm(form, k);
      if (form.elements.product && form.elements.line) form.elements.product.addEventListener('change', () => { const p = M.product(form.elements.product.value); if (p && S().lines.includes(p.line)) form.elements.line.value = p.line; });
      $('[data-cancel]', form).addEventListener('click', () => resetForm(form, k));
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const T = M.TABLES[k]; const msg = $('[data-msg]', form);
        const missing = T.fields.filter((f) => f.req && !String(form.elements[f.k].value).trim());
        if (missing.length) { msg.textContent = 'Please fill: ' + missing.map((f) => f.label).join(', '); return; }
        msg.textContent = 'Saving…';
        const id = form.elements.id.value; const old = id ? rows(k).find((r) => r.id === id) : null;
        const row = old ? Object.assign({}, old) : { id: M.uid() };
        for (const f of T.fields) {
          if (f.type === 'photo') { const file = form.elements[f.k].files[0]; if (file) { const pid = M.uid(); await M.photoSet(pid, await M.shrinkPhoto(file)); row[f.k] = pid; } continue; }
          const v = form.elements[f.k].value; row[f.k] = f.type === 'num' ? (v === '' ? '' : +v) : v.trim();
        }
        if (k === 'runs' && row.label_g === '') { const p = M.product(row.product); if (p) row.label_g = p.label_g; }
        if (old) rows(k)[rows(k).indexOf(old)] = row; else rows(k).push(row);
        M.state.demo = M.state.demo && true; M.save(); toast((old ? 'Updated ' : 'Saved ') + T.one + '.');
        render(); const again = $(`details[data-form="${k}"]`); if (again) again.open = true;
      });
    });
  }
  function editRow(k, id) {
    const det = $(`details[data-form="${k}"]`); const r = rows(k).find((x) => x.id === id); if (!det || !r) return;
    const form = $('form', det); form.reset(); form.elements.id.value = r.id;
    for (const f of M.TABLES[k].fields) if (f.type !== 'photo' && form.elements[f.k]) form.elements[f.k].value = r[f.k] ?? '';
    $('[data-cancel]', form).hidden = false; $('summary', det).textContent = 'Edit ' + M.TABLES[k].one;
    det.open = true; det.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function recordsBlock(k, list, opts = {}) {
    const T = M.TABLES[k]; const cols = T.fields.filter((f) => f.type !== 'photo' && !(opts.hide || []).includes(f.k));
    const hasPhoto = T.fields.some((f) => f.type === 'photo');
    const sorted = list.slice().sort((a, b) => ((b.date || b.made || '') + (b.time || b.start || '')).localeCompare((a.date || a.made || '') + (a.time || a.start || '')));
    const shown = sorted.slice(0, 300);
    const body = shown.map((r) => `<tr class="click" data-edit="${k}" data-id="${r.id}">${cols.map((f) => td(f.k === 'result' && k === 'qa' ? (M.qaResult(r) === 'Fail' ? tag('Fail', 'bad') : esc(M.qaResult(r))) : esc(r[f.k] ?? ''), f.type === 'num')).join('')}${hasPhoto ? `<td>${r.photo ? `<img class="thumb" data-photo="${r.photo}" alt="Photo">` : ''}</td>` : ''}<td><button class="btn small danger" data-del="${k}" data-id="${r.id}" aria-label="Delete">Delete</button></td></tr>`);
    return `<div class="card no-print"><h3>${esc(opts.title || T.name)} <span class="muted">(${list.length.toLocaleString('en-CA')} rows${list.length > 300 ? ', newest 300 shown' : ''}; tap a row to edit)</span></h3>
      <div class="records">${htable(cols.map((f) => f.label.replace(/ \(.*\)$/, '')).concat(hasPhoto ? ['Photo'] : [], ['']), body, { noNum: true })}</div></div>`;
  }
  async function loadThumbs(root) {
    for (const img of $$('img[data-photo]', root)) { const b = await M.photoGet(img.dataset.photo); if (b) img.src = URL.createObjectURL(b); else img.remove(); }
  }

  /* ---------- alerts ---------- */
  function alerts() {
    const out = []; const T = S().targets;
    const runs = fr('runs'), waste = fr('waste'), qa = fr('qa');
    const q = qaSummary(runs, qa);
    q.open.slice(0, 5).forEach((x) => out.push(['bad', 'QA', `${x.check} out of limit (${x.value !== '' ? x.value + ' ' + ((M.check(x.check) || {}).unit || '') : 'Fail'}) on ${x.date} ${x.shift}, ${x.line}: no corrective action recorded.`]));
    const byShift = groupBy(q.missed.filter((m) => m.missed), (m) => m.date + '|' + m.shift + '|' + m.line);
    [...byShift.entries()].sort((a, b) => sum(b[1], (m) => m.missed) - sum(a[1], (m) => m.missed)).slice(0, 3).forEach(([k, v]) => { const [d, s, l] = k.split('|'); out.push(['warn', 'QA', `${sum(v, (m) => m.missed)} checks missed on ${d} ${s}, ${l} (${v.map((m) => m.check).slice(0, 3).join(', ')}${v.length > 3 ? '…' : ''}).`]); });
    const P = prodSummary(runs, waste);
    for (const [key, ms] of groupBy(P.ms, (m) => m.r.line + '|' + m.r.shift)) {
      const lk = sum(ms, (m) => m.labelKg), gk = sum(ms, (m) => m.giveKg), g = lk ? gk / lk * 100 : 0;
      if (g > T.giveaway) out.push([g > T.giveaway * 1.4 ? 'bad' : 'warn', 'Giveaway', `${key.replace('|', ', ')} packs run ${pct(g)} over label weight (target ${T.giveaway}%): ${f0(gk)} kg, about ${money(sum(ms, (m) => m.giveCost))}.`]);
    }
    const D = fr('down'); const planned = groupBy(runs, (r) => r.line);
    for (const [line, rs] of planned) { const dm = sum(D.filter((d) => d.line === line), (d) => num(d.minutes) || 0), pm = sum(rs, (r) => num(r.planned_min) || 0); if (pm && dm / pm * 100 > T.downtime) out.push(['warn', 'Downtime', `${line} lost ${pct(dm / pm * 100)} of planned time (${f0(dm)} min; target under ${T.downtime}%).`]); }
    for (const sp of S().specs) { const st = spcStats(subgroupsFor(sp.product, sp.attr, fr('qc')), sp); if (st && st.cpk != null && st.n >= 20 && st.cpk < T.cpk) out.push([st.cpk < 1 ? 'bad' : 'warn', 'QC', `${sp.product}: ${sp.attr} Cpk ${f2(st.cpk)} (target ${T.cpk}), ${pct(st.outPct)} out of spec.`]); }
    const today = M.today();
    const stock = rows('stock').filter((r) => r.status !== 'Shipped');
    const expired = stock.filter((r) => M.bestBefore(r) && M.bestBefore(r) < today);
    if (expired.length) out.push(['bad', 'Warehouse', `${expired.length} lot${expired.length > 1 ? 's' : ''} past best-before still in stock (${expired.map((r) => r.lot).slice(0, 4).join(', ')}).`]);
    const soon = stock.filter((r) => { const b = M.bestBefore(r); return b && b >= today && M.daysBetween(today, b) <= T.expiryDays; });
    if (soon.length) out.push(['warn', 'Warehouse', `${soon.length} lot${soon.length > 1 ? 's' : ''} reach best-before within ${T.expiryDays} days: ship first.`]);
    const hold = stock.filter((r) => r.status === 'On hold'); if (hold.length) out.push(['warn', 'Warehouse', `${hold.length} lot${hold.length > 1 ? 's' : ''} on hold waiting for QA.`]);
    const rej = fr('recv').filter((r) => r.result === 'Rejected'); if (rej.length) out.push(['info', 'Receiving', `${rej.length} deliver${rej.length > 1 ? 'ies' : 'y'} rejected (${rej.slice(0, 2).map((r) => r.supplier + ', ' + r.temp + ' °C').join('; ')}).`]);
    const order = { bad: 0, warn: 1, info: 2 };
    return out.sort((a, b) => order[a[0]] - order[b[0]]);
  }
  const alertList = (list, max = 12) => list.length ? `<ul class="alerts">${list.slice(0, max).map(([c, a, t]) => `<li>${tag(a, c)}<span>${esc(t)}</span></li>`).join('')}</ul>${list.length > max ? `<p class="muted">${list.length - max} more…</p>` : ''}` : '<p class="muted">Nothing needs attention for these filters.</p>';

  /* ---------- views ---------- */
  const V = {};
  function emptyHint() { return M.rowCount() ? '' : `<div class="card"><h2>Start here</h2><p>Press <b>Load sample data</b> to explore with a fictional plant, or open <b>Data</b> to import your Excel or CSV sheets, or add entries on any tab.</p></div>`; }

  V.dash = () => {
    const T = S().targets; const runs = fr('runs'), P = prodSummary(runs, fr('waste')), q = qaSummary(runs, fr('qa'));
    const dm = sum(fr('down'), (d) => num(d.minutes) || 0), dp = P.planned ? dm / P.planned * 100 : null;
    const qcAll = fr('qc').filter((r) => num(r.value) != null); const qcIn = qcAll.filter((r) => { const sp = M.spec(r.product, r.attr); return !sp || (r.value >= sp.lsl && r.value <= sp.usl); });
    const qcPct = qcAll.length ? qcIn.length / qcAll.length * 100 : null;
    const today = M.today(); const stock = rows('stock').filter((r) => r.status !== 'Shipped');
    const soon = stock.filter((r) => { const b = M.bestBefore(r); return b && M.daysBetween(today, b) <= T.expiryDays; }).length;
    const sY = status(P.yield, T.yield, true, 0.02), sG = status(P.give, T.giveaway, false, 0.3), sW = status(P.wastePct, T.waste, false, 0.25), sD = status(dp, T.downtime, false, 0.3), sQ = status(q.completion, T.qa, true, 0.03);
    return `${emptyHint()}<div class="tiles">
      ${tile('Yield (label weight ÷ meat in)', pct(P.yield), `Target ${T.yield}% · ${statusWord[sY] || ''}`, sY)}
      ${tile('Giveaway over label', pct(P.give, 2), `${f0(P.giveKg)} kg ≈ ${money(P.giveCost)} · target ${T.giveaway}%`, sG)}
      ${tile('Waste', pct(P.wastePct), `${f0(P.wasteKg)} kg · target under ${T.waste}%`, sW)}
      ${tile('Downtime', pct(dp), `${f0(dm)} min of ${f0(P.planned)} planned`, sD)}
      ${tile('QA checks done', pct(q.completion), `${f0(q.miss)} missed of ${f0(q.due)} due`, sQ)}
      ${tile('Open corrective actions', f0(q.open.length), `${q.fails.length} readings out of limit`, q.open.length ? 'bad' : 'good')}
      ${tile('QC readings in spec', pct(qcPct), `${f0(qcAll.length)} measurements`, status(qcPct, 99, true, 0.02))}
      ${tile('Lots to watch', f0(soon + stock.filter((r) => r.status === 'On hold').length), `${soon} near or past best-before · ${stock.filter((r) => r.status === 'On hold').length} on hold`, soon ? 'warn' : 'good')}
    </div>
    <div class="grid2">
      <div class="card"><h2>Needs attention</h2>${alertList(alerts())}</div>
      <div class="card"><h2>Where the meat was lost</h2><p class="hint">For every 100 kg of meat in, how many kg did not leave as label weight: given away in heavy packs, wasted, or not accounted for (purge, trim not logged, scale error).</p>${canvas('c-mass')}</div>
    </div>
    <div class="grid2">
      <div class="card"><h2>Yield by day</h2>${canvas('c-yield')}</div>
      <div class="card"><h2>Downtime by reason</h2><p class="hint">Minutes lost, biggest first.</p>${canvas('c-down')}</div>
    </div>`;
  };
  V.dash.after = () => { massChart('c-mass'); yieldChart('c-yield'); downReasonChart('c-down'); };

  function massChart(id) {
    const P = prodSummary(fr('runs'), fr('waste')); const lines = S().lines.filter((l) => P.ms.some((m) => m.r.line === l));
    const parts = lines.map((l) => { const x = prodSummary(fr('runs').filter((r) => r.line === l), fr('waste').filter((w) => w.line === l)); return x.input ? [x.giveKg / x.input * 100, x.wasteKg / x.input * 100, x.unacc / x.input * 100] : [0, 0, 0]; });
    const names = ['Giveaway over label', 'Waste', 'Not accounted for'];
    draw(id, 'bar', lines, names.map((n, i) => ({ label: n, data: parts.map((p) => +p[i].toFixed(2)), color: [cv('--s2'), cv('--s1'), cv('--s3')][i] })), { horizontal: true, stacked: true, legend: true, unit: '% of meat in that did not leave as label weight', tip: (c) => `${c.dataset.label}: ${c.raw}% of meat in` });
  }
  function yieldChart(id) {
    const runs = fr('runs'); const days = [...new Set(runs.map((r) => r.date))].sort();
    const lines = S().lines.filter((l) => runs.some((r) => r.line === l));
    const data = lines.map((l, i) => ({ label: l, color: series(i), points: days.length < 25, data: days.map((d) => { const P = prodSummary(runs.filter((r) => r.line === l && r.date === d), []); return P.yield == null ? null : +P.yield.toFixed(2); }) }));
    draw(id, 'line', days.map((d) => d.slice(5)), data, { line: true, legend: lines.length > 1, zero: false, unit: 'Yield %', ref: [{ value: S().targets.yield, label: 'Target ' + S().targets.yield + '%', color: cv('--ink-2') }], tip: (c) => `${c.dataset.label}: ${c.raw}%` });
  }
  function downReasonChart(id, list) {
    const D = list || fr('down'); const g = [...groupBy(D, (d) => d.reason)].map(([k, v]) => [k, sum(v, (d) => num(d.minutes) || 0)]).sort((a, b) => b[1] - a[1]);
    const total = sum(g, (x) => x[1]); let cum = 0; const cumPct = g.map((x) => (cum += x[1], cum / total * 100));
    draw(id, 'bar', g.map((x) => x[0]), [{ label: 'Minutes', data: g.map((x) => x[1]), color: series(0) }], { horizontal: true, unit: 'Minutes', tip: (c) => `${f0(c.raw)} min · ${pct(c.raw / total * 100)} of all · top ${c.dataIndex + 1} = ${pct(cumPct[c.dataIndex])}` });
  }

  V.prod = () => {
    const T = S().targets; const runs = fr('runs'), waste = fr('waste'); const P = prodSummary(runs, waste);
    const rowsLS = [...groupBy(runs, (r) => r.line + '|' + r.shift)].sort().map(([k, rs]) => { const x = prodSummary(rs, waste.filter((w) => w.line + '|' + w.shift === k)); const [l, s] = k.split('|');
      return `<tr>${td(esc(l))}${td(esc(s))}${td(x.runs, 1)}${td(f0(x.input), 1)}${td(f0(x.packs), 1)}${td(`${pct(x.yield)} ${x.yield < T.yield ? tag('low', 'warn') : ''}`, 1)}${td(`${pct(x.give, 2)} ${x.give > T.giveaway ? tag('high', x.give > T.giveaway * 1.4 ? 'bad' : 'warn') : ''}`, 1)}${td(f0(x.giveKg), 1)}${td(money(x.giveCost), 1)}${td(pct(x.wastePct), 1)}</tr>`; });
    return `<div class="tiles">
      ${tile('Meat in', f0(P.input) + ' kg', `${P.runs} runs`)}
      ${tile('Good packs', f0(P.packs), `${f0(P.labelKg)} kg at label weight`)}
      ${tile('Yield', pct(P.yield), `Target ${T.yield}%`, status(P.yield, T.yield, true, 0.02))}
      ${tile('Giveaway', pct(P.give, 2), `${f0(P.giveKg)} kg over label`, status(P.give, T.giveaway, false, 0.3))}
      ${tile('Giveaway cost', money(P.giveCost), 'At product cost per kg (Setup)')}
      ${tile('Yearly at this rate', money(P.runs ? P.giveCost / Math.max(1, new Set(runs.map((r) => r.date)).size) * 250 : null), '250 production days')}
    </div>
    <div class="card"><h2>By line and shift</h2>${htable(['Line', 'Shift', 'Runs', 'Meat in kg', 'Packs', 'Yield %', 'Giveaway %', 'Giveaway kg', 'Giveaway $', 'Waste %'], rowsLS, {})}</div>
    <div class="grid2">
      <div class="card"><h2>Giveaway by product</h2><p class="hint">How far the average pack runs over its label weight. Each 1% on a 375 g pack is about 3.8 g of free meat.</p>${canvas('c-give')}</div>
      <div class="card"><h2>Yield by day</h2>${canvas('c-yield2')}</div>
    </div>
    ${formBlock('runs')}
    ${recordsBlock('runs', runs)}`;
  };
  V.prod.after = () => {
    const runs = fr('runs'); const g = [...groupBy(runs, (r) => r.product)].map(([p, rs]) => [p, prodSummary(rs, []).give]).sort((a, b) => b[1] - a[1]);
    draw('c-give', 'bar', g.map((x) => x[0]), [{ label: 'Giveaway %', data: g.map((x) => +x[1].toFixed(2)), color: series(1) }], { horizontal: true, unit: '% over label weight', ref: [{ axis: 'x', value: S().targets.giveaway, label: 'Target', color: cv('--ink-2') }], tip: (c) => `${c.raw}% over label` });
    yieldChart('c-yield2');
  };

  V.waste = () => {
    const T = S().targets; const W = fr('waste'), P = prodSummary(fr('runs'), W);
    const g = [...groupBy(W, (w) => w.reason)].map(([k, v]) => [k, sum(v, (w) => num(w.kg) || 0)]).sort((a, b) => b[1] - a[1]);
    const top2 = g.length ? sum(g.slice(0, 2), (x) => x[1]) / P.wasteKg * 100 : null;
    const byLS = [...groupBy(fr('runs'), (r) => r.line + '|' + r.shift)].sort().map(([k, rs]) => { const x = prodSummary(rs, W.filter((w) => w.line + '|' + w.shift === k)); const [l, s] = k.split('|'); return `<tr>${td(esc(l))}${td(esc(s))}${td(f0(x.input), 1)}${td(f1(x.wasteKg), 1)}${td(pct(x.wastePct) + (x.wastePct > T.waste ? ' ' + tag('high', 'warn') : ''), 1)}${td(money(x.wasteKg * (x.ms.length ? sum(x.ms, (m) => (M.product(m.r.product) || {}).cost_kg || 0) / x.ms.length : 0)), 1)}</tr>`; });
    return `<div class="tiles">
      ${tile('Waste', f0(P.wasteKg) + ' kg', `${W.length} entries`)}
      ${tile('Waste % of meat in', pct(P.wastePct), `Target under ${T.waste}%`, status(P.wastePct, T.waste, false, 0.25))}
      ${tile('Top two reasons', pct(top2, 0), g.slice(0, 2).map((x) => esc(x[0])).join(' + ') || '–')}
      ${tile('Not accounted for', f0(P.unacc) + ' kg', 'Meat in − packed − waste')}
    </div>
    <div class="grid2">
      <div class="card"><h2>Waste by reason</h2><p class="hint">Fix the top bars first; hover for the running share.</p>${canvas('c-wr')}</div>
      <div class="card"><h2>Waste % by day</h2>${canvas('c-wd')}</div>
    </div>
    <div class="card"><h2>By line and shift</h2>${htable(['Line', 'Shift', 'Meat in kg', 'Waste kg', 'Waste %', 'Waste $ (approx.)'], byLS)}</div>
    ${formBlock('waste')}${recordsBlock('waste', W)}`;
  };
  V.waste.after = () => {
    const W = fr('waste'); const g = [...groupBy(W, (w) => w.reason)].map(([k, v]) => [k, sum(v, (w) => num(w.kg) || 0)]).sort((a, b) => b[1] - a[1]);
    const total = sum(g, (x) => x[1]); let cum = 0; const cp = g.map((x) => (cum += x[1], cum / total * 100));
    draw('c-wr', 'bar', g.map((x) => x[0]), [{ label: 'kg', data: g.map((x) => +x[1].toFixed(1)), color: series(3) }], { horizontal: true, unit: 'kg', tip: (c) => `${c.raw} kg · top ${c.dataIndex + 1} = ${pct(cp[c.dataIndex])}` });
    const runs = fr('runs'); const days = [...new Set(runs.map((r) => r.date))].sort(); const lines = S().lines.filter((l) => runs.some((r) => r.line === l));
    draw('c-wd', 'line', days.map((d) => d.slice(5)), lines.map((l, i) => ({ label: l, color: series(i), points: days.length < 25, data: days.map((d) => { const x = prodSummary(runs.filter((r) => r.line === l && r.date === d), W.filter((w) => w.line === l && w.date === d)); return x.wastePct == null ? null : +x.wastePct.toFixed(2); }) })), { line: true, legend: lines.length > 1, unit: 'Waste %', ref: [{ value: S().targets.waste, label: 'Target', color: cv('--ink-2') }] });
  };

  V.down = () => {
    const T = S().targets; const D = fr('down'), runs = fr('runs'); const dm = sum(D, (d) => num(d.minutes) || 0); const pm = sum(runs, (r) => num(r.planned_min) || 0);
    const long = D.filter((d) => (num(d.minutes) || 0) >= 30).sort((a, b) => b.minutes - a.minutes).slice(0, 15).map((d) => `<tr>${td(esc(d.date))}${td(esc(d.shift))}${td(esc(d.line))}${td(esc(d.start || ''))}${td(f0(d.minutes), 1)}${td(esc(d.reason))}${td(esc(d.notes || ''))}</tr>`);
    const avail = S().lines.filter((l) => runs.some((r) => r.line === l)).map((l) => { const p = sum(runs.filter((r) => r.line === l), (r) => num(r.planned_min) || 0), m = sum(D.filter((d) => d.line === l), (d) => num(d.minutes) || 0); const dp = p ? m / p * 100 : null; return `<tr>${td(esc(l))}${td(f0(p), 1)}${td(f0(m), 1)}${td(pct(dp) + ' ' + (dp > T.downtime ? tag('high', 'warn') : ''), 1)}${td(pct(dp == null ? null : 100 - dp), 1)}${td(D.filter((d) => d.line === l).length, 1)}</tr>`; });
    return `<div class="tiles">
      ${tile('Minutes lost', f0(dm), `${D.length} stops`)}
      ${tile('Downtime % of planned', pct(pm ? dm / pm * 100 : null), `Target under ${T.downtime}%`, status(pm ? dm / pm * 100 : null, T.downtime, false, 0.3))}
      ${tile('Average stop', f1(D.length ? dm / D.length : null) + ' min', 'Many short stops point to settings; few long ones to breakdowns')}
      ${tile('Longest stop', f0(Math.max(0, ...D.map((d) => num(d.minutes) || 0))) + ' min', '')}
    </div>
    <div class="grid2">
      <div class="card"><h2>Minutes by reason</h2>${canvas('c-dr')}</div>
      <div class="card"><h2>Minutes by line and shift</h2>${canvas('c-dls')}</div>
    </div>
    <div class="card"><h2>Availability by line</h2>${htable(['Line', 'Planned min', 'Lost min', 'Downtime %', 'Availability %', 'Stops'], avail)}</div>
    <div class="card"><h2>Long stops (30 min or more)</h2>${htable(['Date', 'Shift', 'Line', 'Start', 'Minutes', 'Reason', 'Notes'], long)}</div>
    ${formBlock('down', 'Log a stop')}${recordsBlock('down', D)}`;
  };
  V.down.after = () => {
    downReasonChart('c-dr'); const D = fr('down'); const lines = S().lines.filter((l) => D.some((d) => d.line === l));
    draw('c-dls', 'bar', lines, S().shifts.filter((s) => D.some((d) => d.shift === s)).map((s, i) => ({ label: s, color: series(i), data: lines.map((l) => sum(D.filter((d) => d.line === l && d.shift === s), (d) => num(d.minutes) || 0)) })), { stacked: true, legend: true, unit: 'Minutes' });
  };

  V.qa = () => {
    const T = S().targets; const runs = fr('runs'), qa = fr('qa'); const q = qaSummary(runs, qa);
    const numChecks = S().checks.filter((c) => c.unit !== 'pass/fail');
    if (!ui.qaTrend || !numChecks.some((c) => c.name === ui.qaTrend)) ui.qaTrend = (numChecks[0] || {}).name || '';
    const fails = q.fails.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)).slice(0, 30).map((x) => `<tr class="click" data-edit="qa" data-id="${x.id}">${td(esc(x.date))}${td(esc(x.time || ''))}${td(esc(x.shift))}${td(esc(x.line))}${td(esc(x.check))}${td(esc(x.value), 1)}${td(x.action ? esc(x.action) : tag('No action recorded', 'bad'))}</tr>`);
    const missed = [...groupBy(q.missed.filter((m) => m.missed), (m) => m.date + '|' + m.shift + '|' + m.line)].sort((a, b) => b[0].localeCompare(a[0])).slice(0, 25).map(([k, v]) => { const [d, s, l] = k.split('|'); return `<tr>${td(esc(d))}${td(esc(s))}${td(esc(l))}${td(sum(v, (m) => m.missed), 1)}${td(esc(v.map((m) => m.check + (m.missed > 1 ? ' ×' + m.missed : '')).join(', ')))}</tr>`; });
    const byShift = S().shifts.map((s) => { const m = q.missed.filter((x) => x.shift === s); const due = sum(m, (x) => x.expected), done = sum(m, (x) => x.done); return due ? `<tr>${td(esc(s))}${td(due, 1)}${td(done, 1)}${td(due - done, 1)}${td(pct(done / due * 100) + ' ' + (done / due * 100 < T.qa ? tag('below target', 'warn') : tag('ok', 'good')), 1)}</tr>` : ''; }).filter(Boolean);
    return `<div class="tiles">
      ${tile('Checks done on time', pct(q.completion), `Target ${T.qa}%`, status(q.completion, T.qa, true, 0.03))}
      ${tile('Checks missed', f0(q.miss), `of ${f0(q.due)} due (from the schedule in Setup)`, q.miss ? 'warn' : 'good')}
      ${tile('Out of limit', f0(q.fails.length), 'Readings or checks that failed')}
      ${tile('No corrective action', f0(q.open.length), 'Every failure needs one written down', q.open.length ? 'bad' : 'good')}
    </div>
    <div class="grid2">
      <div class="card"><h2>Completion by check</h2>${canvas('c-qc')}</div>
      <div class="card"><h2>Readings over time</h2><div class="row no-print"><select id="qa-trend">${numChecks.map((c) => `<option${c.name === ui.qaTrend ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>${canvas('c-qt')}</div>
    </div>
    <div class="grid2">
      <div class="card"><h2>Completion by shift</h2>${htable(['Shift', 'Due', 'Done', 'Missed', 'Done %'], byShift)}</div>
      <div class="card"><h2>Missed checks</h2><p class="hint">Shifts where the schedule says a check was due but none was logged.</p><div class="records">${htable(['Date', 'Shift', 'Line', 'Missed', 'Which'], missed)}</div></div>
    </div>
    <div class="card"><h2>Out of limit</h2><p class="hint">Tap a row to add the corrective action.</p><div class="records">${htable(['Date', 'Time', 'Shift', 'Line', 'Check', 'Reading', 'Corrective action'], fails)}</div></div>
    ${formBlock('qa', 'Log a check')}${recordsBlock('qa', qa)}
    <p class="muted">The checks, limits and how often each is due are examples. Set them from your plant's own HACCP plan and food safety programme in Setup. This page helps spot gaps; it is not the official record.</p>`;
  };
  V.qa.after = () => {
    const q = qaSummary(fr('runs'), fr('qa')); const g = S().checks.map((c) => { const m = q.missed.filter((x) => x.check === c.name); const due = sum(m, (x) => x.expected); return [c.name, due ? sum(m, (x) => x.done) / due * 100 : null]; }).filter((x) => x[1] != null).sort((a, b) => a[1] - b[1]);
    draw('c-qc', 'bar', g.map((x) => x[0]), [{ label: 'Done %', data: g.map((x) => +x[1].toFixed(1)), color: series(2) }], { horizontal: true, unit: '% of due checks done', xmax: 100, ref: [{ axis: 'x', value: S().targets.qa, label: 'Target', color: cv('--ink-2') }], tip: (c) => `${c.raw}% done` });
    const c = M.check(ui.qaTrend); const list = fr('qa').filter((r) => r.check === ui.qaTrend && num(r.value) != null).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    if (c) draw('c-qt', 'line', list.map((r) => r.date.slice(5) + ' ' + (r.time || '')), [{ label: c.name, color: series(0), points: true, pointRadius: 2, borderWidth: 1.5, data: list.map((r) => num(r.value)), pointBackgroundColor: list.map((r) => M.qaResult(r) === 'Fail' ? cv('--crit') : series(0)) }], { line: true, zero: false, unit: c.unit, ref: [num(c.max) != null ? { value: num(c.max), label: 'Max ' + c.max, color: cv('--crit') } : null, num(c.min) != null ? { value: num(c.min), label: 'Min ' + c.min, color: cv('--crit') } : null].filter(Boolean) });
    const sel = $('#qa-trend'); if (sel) sel.onchange = () => { ui.qaTrend = sel.value; render(); };
  };

  V.qc = () => {
    const T = S().targets; const specs = S().specs; const qc = fr('qc');
    if (!specs.length) return '<div class="card"><p>Add product specs in Setup first (what you measure, the target and the limits).</p></div>';
    if (!specs.some((s) => s.product === ui.qcProduct && s.attr === ui.qcAttr)) { ui.qcProduct = specs[0].product; ui.qcAttr = specs[0].attr; }
    const sp = M.spec(ui.qcProduct, ui.qcAttr); const st = spcStats(subgroupsFor(sp.product, sp.attr, qc), sp);
    const summary = specs.map((x) => { const s = spcStats(subgroupsFor(x.product, x.attr, qc), x); const cl = s && s.cpk != null ? (s.cpk >= T.cpk ? 'good' : s.cpk >= 1 ? 'warn' : 'bad') : ''; return `<tr class="click" data-spec="${esc(x.product)}|${esc(x.attr)}">${td(esc(x.product))}${td(esc(x.attr))}${td(`${x.lsl}–${x.usl} ${esc(x.unit)}`)}${td(s ? s.n : 0, 1)}${td(s ? f2(s.mean) : '–', 1)}${td(s ? f2(s.cpk) + ' ' + (cl ? tag({ good: 'capable', warn: 'marginal', bad: 'not capable' }[cl], cl) : '') : '–', 1)}${td(s ? pct(s.outPct) : '–', 1)}</tr>`; });
    const n = S().subgroup || 5; const lineOf = (M.product(sp.product) || {}).line || S().lines[0];
    const flags = st ? [st.beyond.length ? `${st.beyond.length} sample group${st.beyond.length > 1 ? 's' : ''} outside the control limits` : '', st.runFrom >= 0 ? `7 groups in a row on one side of the average from group ${st.runFrom + 1}: the process has shifted` : ''].filter(Boolean) : [];
    return `<div class="card no-print"><h2>Measure</h2><p class="hint">Pick what you're measuring, type each reading (vernier, tape or scale) and press Enter to move on. The readings are saved together as one sample group.</p>
      <div class="row"><label>Product and measure <select id="qc-spec">${specs.map((x) => `<option value="${esc(x.product)}|${esc(x.attr)}"${x === sp ? ' selected' : ''}>${esc(x.product)} · ${esc(x.attr)}</option>`).join('')}</select></label>
      <span class="muted">Spec ${sp.lsl}–${sp.usl} ${esc(sp.unit)}, target ${sp.target}</span></div>
      <div class="row" style="margin-top:6px"><label>Date <input type="date" id="qc-date" value="${M.today()}"></label><label>Shift <select id="qc-shift">${S().shifts.map((s) => `<option${s === guessShift() ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select></label><label>Line <select id="qc-line">${S().lines.map((l) => `<option${l === lineOf ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label><label>Initials <input id="qc-by" size="4" maxlength="6"></label></div>
      <div class="qc-entry" id="qc-entry">${Array.from({ length: n }, (_, i) => `<input type="number" step="any" inputmode="decimal" aria-label="Reading ${i + 1}" placeholder="#${i + 1}">`).join('')}</div>
      <div class="row" style="margin-top:8px"><button class="btn" id="qc-save" type="button">Save sample group</button><span class="muted" id="qc-live"></span></div></div>
    ${st ? `<div class="tiles">
      ${tile('Readings', f0(st.n), `${st.xbars.length} sample groups of about ${st.size}`)}
      ${tile('Average', f2(st.mean) + ' ' + esc(sp.unit), `Target ${sp.target}`)}
      ${tile('Spread (SD)', f2(st.sd), esc(sp.unit))}
      ${tile('Cpk', f2(st.cpk), `Cp ${f2(st.cp)} · Ppk ${f2(st.ppk)} · target ${T.cpk}`, st.cpk == null ? '' : st.cpk >= T.cpk ? 'good' : st.cpk >= 1 ? 'warn' : 'bad')}
      ${tile('Out of spec', pct(st.outPct), `${st.out} readings`, st.out ? 'bad' : 'good')}
    </div>
    ${flags.length ? `<div class="card"><ul class="alerts">${flags.map((f) => `<li>${tag('Check', 'warn')}<span>${esc(f)}</span></li>`).join('')}</ul></div>` : ''}
    <div class="grid2">
      <div class="card"><h2>Average chart (X̄)</h2><p class="hint">Each point is one sample group's average. Points outside the dashed control limits, or long runs on one side, mean something changed.</p>${canvas('c-xbar')}</div>
      <div class="card"><h2>Range chart (R)</h2><p class="hint">Spread inside each sample group. A jump means the process got less consistent.</p>${canvas('c-r')}</div>
    </div>
    <div class="card"><h2>Distribution against the spec</h2>${canvas('c-hist')}</div>` : '<div class="card"><p class="muted">No readings for this product and measure in the filters yet.</p></div>'}
    <div class="card"><h2>All specs</h2><p class="hint">Cpk of ${T.cpk} or more means the process fits well inside the limits. Tap a row to chart it.</p><div class="records">${htable(['Product', 'Measure', 'Spec', 'Readings n', 'Mean', 'Cpk', 'Out of spec %'], summary)}</div></div>
    ${recordsBlock('qc', qc.filter((r) => r.product === sp.product && r.attr === sp.attr), { title: 'Readings for this measure' })}
    ${formBlock('qc', 'Add or edit one reading')}`;
  };
  V.qc.after = () => {
    const sel = $('#qc-spec'); if (sel) sel.onchange = () => { [ui.qcProduct, ui.qcAttr] = sel.value.split('|'); render(); };
    $$('tr[data-spec]').forEach((tr) => tr.addEventListener('click', () => { [ui.qcProduct, ui.qcAttr] = tr.dataset.spec.split('|'); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    const sp = M.spec(ui.qcProduct, ui.qcAttr); if (!sp) return;
    const ins = $$('#qc-entry input'); const live = $('#qc-live');
    const update = () => { const v = ins.map((i) => num(i.value)).filter((x) => x != null); const bad = v.filter((x) => x < sp.lsl || x > sp.usl).length; live.textContent = v.length ? `${v.length} readings · average ${f2(sum(v) / v.length)} ${sp.unit}${bad ? ` · ${bad} out of spec` : ''}` : ''; ins.forEach((i) => { const x = num(i.value); i.style.borderColor = x == null ? '' : x < sp.lsl || x > sp.usl ? cv('--crit') : cv('--good'); }); };
    ins.forEach((inp, i) => { inp.addEventListener('input', update); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (ins[i + 1]) ins[i + 1].focus(); else $('#qc-save').click(); } }); });
    $('#qc-save').onclick = () => {
      const v = ins.map((i) => num(i.value)).filter((x) => x != null); if (!v.length) { toast('Type at least one reading.'); return; }
      const date = $('#qc-date').value || M.today(), shift = $('#qc-shift').value, line = $('#qc-line').value, by = $('#qc-by').value.trim(), time = nowTime();
      const sample = date.slice(5) + '-' + shift[0] + '-' + time.replace(':', '');
      v.forEach((value) => rows('qc').push({ id: M.uid(), date, time, shift, line, product: sp.product, attr: sp.attr, value, sample, by }));
      M.save(); toast(`Saved ${v.length} readings.`); render(); const f = $('#qc-entry input'); if (f) f.focus();
    };
    const st = spcStats(subgroupsFor(sp.product, sp.attr, fr('qc')), sp); if (!st) return;
    const g = subgroupsFor(sp.product, sp.attr, fr('qc')); const labels = g.map((x) => x.date.slice(5) + ' ' + x.shift[0]);
    const crit = cv('--crit');
    const xs = st.xbars.concat([st.ucl, st.lcl].filter((v) => v != null)); const pad = (Math.max(...xs) - Math.min(...xs)) * 0.08 || 0.1;
    draw('c-xbar', 'line', labels, [{ label: 'Group average', color: series(0), points: true, data: st.xbars.map((x) => +x.toFixed(3)), pointBackgroundColor: st.xbars.map((x, i) => st.beyond.includes(i) || (st.runFrom >= 0 && i >= st.runFrom && i < st.runFrom + 7) ? crit : series(0)) }], { line: true, zero: false, unit: sp.unit, ymin: +(Math.min(...xs) - pad).toFixed(3), ymax: +(Math.max(...xs) + pad).toFixed(3), ref: [{ value: st.ucl, label: 'UCL ' + f2(st.ucl), color: crit }, { value: st.xbb, label: 'Average', color: cv('--ink-2'), dash: [2, 3] }, { value: st.lcl, label: 'LCL ' + f2(st.lcl), color: crit }] });
    draw('c-r', 'line', labels, [{ label: 'Range', color: series(1), points: true, data: st.ranges.map((x) => (x == null ? null : +x.toFixed(3))) }], { line: true, unit: sp.unit, ymax: st.uclR != null ? +(Math.max(st.uclR, ...st.ranges.filter((x) => x != null)) * 1.08).toFixed(3) : undefined, ref: [{ value: st.uclR, label: 'UCL ' + f2(st.uclR), color: crit }, { value: st.rbar, label: 'Average range', color: cv('--ink-2'), dash: [2, 3] }] });
    const all = g.flatMap((x) => x.vals); const lo = Math.min(sp.lsl, ...all), hi = Math.max(sp.usl, ...all); const bins = 16; const w = (hi - lo) / bins || 1;
    const counts = Array(bins).fill(0); all.forEach((x) => { counts[Math.min(bins - 1, Math.floor((x - lo) / w))]++; });
    const pos = (v) => (v - lo) / w - 0.5;
    draw('c-hist', 'bar', counts.map((_, i) => f2(lo + (i + 0.5) * w)), [{ label: 'Readings', data: counts, color: series(0), barPercentage: 1, categoryPercentage: 0.96 }], { unit: 'Readings', ref: [{ axis: 'x', value: pos(sp.lsl), label: 'LSL ' + sp.lsl, color: crit }, { axis: 'x', value: pos(sp.target), label: 'Target', color: cv('--ink-2'), dash: [2, 3] }, { axis: 'x', value: pos(sp.usl), label: 'USL ' + sp.usl, color: crit }], tip: (c) => `${c.raw} readings near ${c.label} ${sp.unit}` });
  };

  V.wh = () => {
    const T = S().targets; const today = M.today(); const stock = rows('stock'); const live = stock.filter((r) => r.status !== 'Shipped');
    const days = (r) => (M.bestBefore(r) ? M.daysBetween(today, M.bestBefore(r)) : null);
    const prods = [...new Set(live.map((r) => r.product))];
    if (ui.fifoProduct && !prods.includes(ui.fifoProduct)) ui.fifoProduct = '';
    const fifoRows = []; for (const p of prods.filter((p) => !ui.fifoProduct || p === ui.fifoProduct)) {
      live.filter((r) => r.product === p && r.status === 'Released').sort((a, b) => (M.bestBefore(a) || '9').localeCompare(M.bestBefore(b) || '9')).forEach((r, i) => { const d = days(r); fifoRows.push(`<tr>${td(i === 0 ? tag('Pick first', 'info') : '')}${td(esc(p))}${td(esc(r.lot))}${td(esc(M.bestBefore(r)))}${td(d == null ? '–' : d < 0 ? tag('Expired ' + -d + ' d ago', 'bad') : d <= T.expiryDays ? tag(d + ' days', 'warn') : d, 1)}${td(f0(r.cases), 1)}${td(esc(r.location || ''))}</tr>`); });
    }
    const hold = live.filter((r) => r.status === 'On hold').map((r) => `<tr>${td(esc(r.lot))}${td(esc(r.product))}${td(esc(r.made))}${td(f0(r.cases), 1)}${td(esc(r.notes || ''))}${td(`<button class="btn small" data-status="Released" data-id="${r.id}">Release</button>`)}</tr>`);
    const recv = fr('recv'); const rej = recv.filter((r) => r.result !== 'Accepted');
    return `<div class="tiles">
      ${tile('Cases in stock', f0(sum(live, (r) => num(r.cases) || 0)), `${live.length} lots`)}
      ${tile('Near best-before', f0(live.filter((r) => { const d = days(r); return d != null && d >= 0 && d <= T.expiryDays; }).length), `Within ${T.expiryDays} days`, 'warn')}
      ${tile('Past best-before', f0(live.filter((r) => { const d = days(r); return d != null && d < 0; }).length), 'Still in stock', live.some((r) => days(r) < 0) ? 'bad' : 'good')}
      ${tile('On hold', f0(live.filter((r) => r.status === 'On hold').length), 'Waiting for QA')}
      ${tile('Deliveries refused', f0(rej.length), `of ${recv.length} received`)}
    </div>
    <div class="card"><h2>FIFO pick list</h2><p class="hint">Released lots, oldest best-before first. Ship from the top.</p>
      <div class="row no-print"><select id="fifo-p"><option value="">All products</option>${prods.map((p) => `<option${p === ui.fifoProduct ? ' selected' : ''}>${esc(p)}</option>`).join('')}</select></div>
      <div class="records">${htable(['', 'Product', 'Lot', 'Best before', 'Days left', 'Cases', 'Location'], fifoRows)}</div></div>
    <div class="grid2">
      <div class="card"><h2>On hold</h2>${htable(['Lot', 'Product', 'Made', 'Cases', 'Why', ''], hold)}</div>
      <div class="card"><h2>Cases by location</h2>${canvas('c-loc', 'short')}</div>
    </div>
    <div class="card"><h2>Receiving temperatures</h2><p class="hint">Chilled raw meat at the dock, with your accept limit (set in the chart as 4 °C; change it in your own procedure).</p>${canvas('c-rt', 'short')}</div>
    ${formBlock('stock', 'Add a finished lot')}${recordsBlock('stock', stock)}
    ${formBlock('recv', 'Log a delivery')}${recordsBlock('recv', recv)}`;
  };
  V.wh.after = () => {
    const sel = $('#fifo-p'); if (sel) sel.onchange = () => { ui.fifoProduct = sel.value; render(); };
    $$('button[data-status]').forEach((b) => b.addEventListener('click', () => { const r = rows('stock').find((x) => x.id === b.dataset.id); if (r) { r.status = b.dataset.status; M.save(); toast('Lot ' + r.lot + ' ' + r.status.toLowerCase() + '.'); render(); } }));
    const live = rows('stock').filter((r) => r.status !== 'Shipped'); const locs = [...new Set(live.map((r) => r.location || 'Unknown'))];
    draw('c-loc', 'bar', locs, ['Released', 'On hold'].map((s, i) => ({ label: s, color: i ? cv('--s4') : series(0), data: locs.map((l) => sum(live.filter((r) => (r.location || 'Unknown') === l && r.status === s), (r) => num(r.cases) || 0)) })), { horizontal: true, stacked: true, legend: true, unit: 'Cases' });
    const recv = fr('recv').filter((r) => num(r.temp) != null).sort((a, b) => a.date.localeCompare(b.date));
    draw('c-rt', 'line', recv.map((r) => r.date.slice(5)), [{ label: 'Temperature', color: series(2), points: true, data: recv.map((r) => num(r.temp)), pointBackgroundColor: recv.map((r) => (num(r.temp) > 4 ? cv('--crit') : series(2))), borderWidth: 1 }], { line: true, zero: false, unit: '°C', ref: [{ value: 4, label: 'Limit 4 °C', color: cv('--crit') }] });
  };

  V.calc = () => `<div class="grid2">
    <div class="card calc" data-calc="give"><h2>Giveaway cost</h2><p class="hint">What overfilling costs over a year.</p>
      <div class="form"><label>Label weight (g)<input name="label" type="number" value="375"></label><label>Average pack weight (g)<input name="avg" type="number" value="381"></label><label>Packs a day<input name="packs" type="number" value="12000"></label><label>Meat cost ($/kg)<input name="cost" type="number" value="11.5"></label><label>Production days a year<input name="days" type="number" value="250"></label></div><div class="out"></div></div>
    <div class="card calc" data-calc="yield"><h2>Yield and mass balance</h2><p class="hint">Where the meat went on one run.</p>
      <div class="form"><label>Meat in (kg)<input name="in" type="number" value="1400"></label><label>Good packs<input name="packs" type="number" value="3520"></label><label>Label weight (g)<input name="label" type="number" value="375"></label><label>Average pack weight (g)<input name="avg" type="number" value="379"></label><label>Waste (kg)<input name="waste" type="number" value="22"></label></div><div class="out"></div></div>
    <div class="card calc" data-calc="pump"><h2>Brine pump %</h2><p class="hint">For injected or tumbled products.</p>
      <div class="form"><label>Green (raw) weight (kg)<input name="green" type="number" value="500"></label><label>Target pump %<input name="target" type="number" value="25"></label><label>Weight after pumping (kg)<input name="pumped" type="number" value="618"></label></div><div class="out"></div></div>
    <div class="card calc" data-calc="bb"><h2>Best-before date</h2><p class="hint">From the pack date and shelf life.</p>
      <div class="form"><label>Packed on<input name="made" type="date" value="${M.today()}"></label><label>Shelf life (days)<input name="days" type="number" value="60"></label></div><div class="out"></div></div>
    <div class="card calc" data-calc="pallet"><h2>Pallet builder</h2><p class="hint">Cases per layer and per pallet.</p>
      <div class="form"><label>Case length (cm)<input name="cl" type="number" value="40"></label><label>Case width (cm)<input name="cw" type="number" value="30"></label><label>Case height (cm)<input name="ch" type="number" value="15"></label><label>Case weight (kg)<input name="ckg" type="number" value="5.2"></label><label>Pallet length (cm)<input name="pl" type="number" value="122"></label><label>Pallet width (cm)<input name="pw" type="number" value="102"></label><label>Max load height (cm)<input name="mh" type="number" value="150"></label><label>Max load weight (kg)<input name="mkg" type="number" value="1000"></label></div><div class="out"></div></div>
    <div class="card calc" data-calc="sample"><h2>Pack weight sample check</h2><p class="hint">Paste checkweigher or scale readings (one per line or comma-separated).</p>
      <div class="form"><label>Label weight (g)<input name="label" type="number" value="375"></label><label class="wide">Weights (g)<textarea name="w">376, 379, 381, 374, 378, 383, 377, 380, 379, 382</textarea></label></div><div class="out"></div></div>
    <div class="card calc" data-calc="conv"><h2>Unit converter</h2>
      <div class="form"><label>°F<input name="f" type="number" value="40"></label><label>lb<input name="lb" type="number" value="10"></label><label>inches<input name="in" type="number" value="6"></label></div><div class="out"></div></div>
    <div class="card calc" data-calc="cool"><h2>Cooling check</h2><p class="hint">Did the product drop fast enough? Enter two readings and compare with the limits in your own cooling procedure.</p>
      <div class="form"><label>First reading (°C)<input name="t1" type="number" value="54"></label><label>Time of first<input name="h1" type="time" value="10:00"></label><label>Second reading (°C)<input name="t2" type="number" value="25"></label><label>Time of second<input name="h2" type="time" value="11:20"></label><label>Your limit for this drop (hours)<input name="lim" type="number" value="1.5"></label></div><div class="out"></div></div>
  </div>`;
  V.calc.after = () => {
    const CALC = {
      give: (v) => { const over = v.avg - v.label; const kgDay = over * v.packs / 1000; return over <= 0 ? 'Packs are at or under label weight: no giveaway (check you are not under-filling).' : `Each pack is <b>${f1(over)} g</b> (${pct(over / v.label * 100, 2)}) over. That is <b>${f0(kgDay)} kg a day</b>, <b>${money(kgDay * v.cost)}</b> a day and <b>${money(kgDay * v.cost * v.days)}</b> a year. Cutting the average by 1 g saves ${money(v.packs / 1000 * v.cost * v.days)} a year.`; },
      yield: (v) => { const lab = v.packs * v.label / 1000, packed = v.packs * v.avg / 1000, un = v.in - packed - v.waste; return `Yield <b>${pct(lab / v.in * 100)}</b> at label weight. Packed ${f1(packed)} kg (giveaway ${f1(packed - lab)} kg), waste ${f1(v.waste)} kg (${pct(v.waste / v.in * 100)}), not accounted for <b>${f1(un)} kg</b> (${pct(un / v.in * 100)}).`; },
      pump: (v) => `Brine to add for ${v.target}%: <b>${f1(v.green * v.target / 100)} kg</b> (target weight ${f1(v.green * (1 + v.target / 100))} kg). Actual pump: <b>${pct((v.pumped - v.green) / v.green * 100)}</b>.`,
      bb: (v, raw) => { if (!raw.made) return ''; const d = M.addDays(raw.made, v.days); const left = M.daysBetween(M.today(), d); return `Best before <b>${d}</b> (${new Date(d + 'T12:00:00').toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}). ${left >= 0 ? left + ' days from today.' : 'Already ' + -left + ' days past.'}`; },
      pallet: (v) => { const fit = (L, W) => Math.floor(v.pl / L) * Math.floor(v.pw / W); const a = fit(v.cl, v.cw), b = fit(v.cw, v.cl); const per = Math.max(a, b); const layers = Math.floor(v.mh / v.ch); let cases = per * layers; let lim = ''; if (cases * v.ckg > v.mkg) { cases = Math.floor(v.mkg / v.ckg); lim = ' (limited by weight)'; } return per ? `<b>${per}</b> cases a layer (${a >= b ? 'long side along the pallet length' : 'turned 90°'}), <b>${layers}</b> layers → <b>${cases}</b> cases${lim}, about <b>${f0(cases * v.ckg)} kg</b> of product. Simple block pattern; a pinwheel pattern may fit more.` : 'The case is bigger than the pallet.'; },
      sample: (v, raw) => { const w = String(raw.w).split(/[\s,;]+/).map(Number).filter((x) => isFinite(x) && x > 0); if (!w.length) return ''; const m = sum(w) / w.length, sd = w.length > 1 ? Math.sqrt(sum(w, (x) => (x - m) ** 2) / (w.length - 1)) : 0; const under = w.filter((x) => x < v.label).length; return `${w.length} packs: average <b>${f1(m)} g</b>, SD ${f2(sd)} g, lightest ${Math.min(...w)} g, heaviest ${Math.max(...w)} g. <b>${under}</b> under label weight. Giveaway ${pct((m - v.label) / v.label * 100, 2)}. Check the result against your plant's net quantity rules and Measurement Canada's tolerances.`; },
      conv: (v) => `${v.f} °F = <b>${f1((v.f - 32) * 5 / 9)} °C</b> · ${v.lb} lb = <b>${f2(v.lb * 0.45359237)} kg</b> · ${v.in} in = <b>${f1(v.in * 25.4)} mm</b>`,
      cool: (v, raw) => { const t = (s) => { const [h, m] = String(s).split(':').map(Number); return h + m / 60; }; let hrs = t(raw.h2) - t(raw.h1); if (hrs < 0) hrs += 24; const rate = (v.t1 - v.t2) / hrs; return `Dropped ${f1(v.t1 - v.t2)} °C in <b>${f2(hrs)} h</b> (${f1(rate)} °C an hour). ${hrs <= v.lim ? tag('Within your limit', 'good') : tag('Too slow: follow your corrective action', 'bad')}`; },
    };
    $$('[data-calc]').forEach((card) => {
      const run = () => { const raw = {}, v = {}; $$('input,textarea', card).forEach((i) => { raw[i.name] = i.value; v[i.name] = num(i.value) ?? 0; }); try { $('.out', card).innerHTML = CALC[card.dataset.calc](v, raw); } catch (e) { $('.out', card).textContent = ''; } };
      card.addEventListener('input', run); run();
    });
  };

  V.data = () => `<div class="grid2">
    <div class="card"><h2>Bring data in</h2><p class="hint">Drop Excel (.xlsx, .xls) or CSV files. Each sheet is matched to a table by its name or its column headings; check the matches, then add the rows. Photos go in through the forms on each tab.</p>
      <label class="drop" id="drop">Drop files here or <u>choose files</u><input type="file" id="imp-file" accept=".csv,.tsv,.txt,.xlsx,.xls,.xlsm,.ods" multiple hidden></label>
      <div id="imp-area"></div>
      <div class="row" style="margin-top:10px"><button class="btn ghost" id="tpl">Download blank Excel template</button><button class="btn ghost" id="tpl-data">Download current data as Excel</button></div>
      <p class="muted">Dates like 2026-12-10 work best. For 12/10/2026 the month is read first, unless the first number is over 12.</p></div>
    <div class="card"><h2>Power BI</h2><p class="hint">A star schema ready for Power BI: fact tables (production, waste, downtime, QA checks, missed checks, QC measurements, receiving, stock snapshot) and dimension tables (date, line, shift, product, check, spec, reason, targets). Every fact row has a stable id, so you can keep appending new packs to one folder.</p>
      <label class="row"><input type="checkbox" id="pbi-new" checked> Only rows not exported before (for appending)</label>
      <div class="row" style="margin-top:8px"><button class="btn" id="pbi">Download Power BI pack (.xlsx)</button><button class="btn ghost" id="dax">Starter DAX measures</button></div>
      <p class="muted" id="pbi-msg"></p>
      <details><summary>How to set it up in Power BI Desktop</summary><ol class="muted">
        <li>Save each pack into one folder, for example Documents\\PlantData\\PowerBI.</li>
        <li>Get data → Folder → pick the folder → Combine and transform data.</li>
        <li>For each fact_ sheet keep that sheet only, then Remove duplicates on its id column. New packs are appended on Refresh.</li>
        <li>For dim_ sheets load only the newest file (sort by Date modified, keep top 1).</li>
        <li>Relate every fact's date to dim_date, and line, shift, product and check name to their dims.</li>
        <li>Paste the starter DAX measures, then build your report.</li></ol></details></div>
  </div>
  <div class="grid2">
    <div class="card"><h2>Backups and moving between devices</h2><p class="hint">One file with every table, your setup and the photos.</p>
      <div class="row"><button class="btn" id="bk-save">Save a backup file</button><label class="btn ghost">Restore (replace)<input type="file" id="bk-load" accept=".json" hidden></label><label class="btn ghost">Merge another device's file<input type="file" id="bk-merge" accept=".json" hidden></label></div>
      <p class="muted">Merge adds rows that aren't here yet, so two phones on the floor can be combined into one computer.</p>
      <h3 style="margin-top:12px">Keep a file on this computer up to date</h3>
      <p class="hint">${M.fsSupported ? 'Pick a file once; every change is written to it automatically (Chrome and Edge on computers).' : 'This browser can\'t write to a file directly. Use Save a backup file instead (works everywhere).'}</p>
      <div class="row">${M.fsSupported ? `<button class="btn ghost" id="link">${M.linked ? 'Linked: ' + esc(M.linked.name) : 'Choose a file to keep updated'}</button>${M.linked ? '<button class="btn ghost" id="unlink">Stop</button>' : ''}` : ''}</div><p class="muted" id="link-msg"></p></div>
    <div class="card"><h2>What's stored</h2><div id="store-table"></div>
      <p class="hint" style="margin-top:8px">Everything is kept in this browser on this device (IndexedDB). Nothing is sent anywhere. Clearing the browser's site data deletes it, so save backups.</p>
      <div class="row"><button class="btn danger" id="clear">Delete all data and photos</button></div></div>
  </div>`;
  V.data.after = async () => {
    const counts = M.TABLE_KEYS.map((k) => `<tr>${td(esc(M.TABLES[k].name))}${td(f0(rows(k).length), 1)}</tr>`);
    let est = ''; try { const e = await navigator.storage.estimate(); est = `<p class="muted">Using about ${f1(e.usage / 1048576)} MB of ${f0(e.quota / 1048576)} MB this browser allows.</p>`; } catch (e) { /* not available */ }
    const ph = (await M.photoKeys()).length;
    $('#store-table').innerHTML = htable(['Table', 'Rows'], counts.concat([`<tr>${td('Photos')}${td(f0(ph), 1)}</tr>`])) + est;
    // import
    const drop = $('#drop'), fileIn = $('#imp-file');
    const handle = async (files) => {
      const area = $('#imp-area'); area.innerHTML = '<p class="muted">Reading…</p>'; const sheets = [];
      for (const f of files) { try { (await M.readFile(f)).forEach((s) => sheets.push(Object.assign(s, { file: f.name }))); } catch (e) { toast('Could not read ' + f.name); } }
      if (!sheets.length) { area.innerHTML = '<p class="muted">No rows found.</p>'; return; }
      area.innerHTML = sheets.map((s, i) => { const t = M.guessTable(s.name, s.headers); return `<div class="card" data-sheet="${i}" style="margin-top:10px"><h3>${esc(s.file)}${s.file.endsWith('.csv') ? '' : ' · ' + esc(s.name)} <span class="muted">(${s.rows.length} rows)</span></h3>
        <label>Add to <select data-table>${M.TABLE_KEYS.map((k) => `<option value="${k}"${k === t ? ' selected' : ''}>${esc(M.TABLES[k].name)}</option>`).join('')}<option value="">Skip this sheet</option></select></label><div class="map" data-map></div></div>`; }).join('') + '<div class="row" style="margin-top:10px"><button class="btn" id="imp-go">Add the rows</button></div>';
      const drawMap = (box, s) => { const k = $('[data-table]', box).value; const m = $('[data-map]', box); if (!k) { m.innerHTML = ''; return; } const auto = M.autoMap(k, s.headers);
        m.innerHTML = M.TABLES[k].fields.filter((f) => f.type !== 'photo').map((f) => `<label>${esc(f.label)}${f.req ? ' *' : ''}<select data-f="${f.k}"><option value="">(none)</option>${s.headers.map((h) => `<option${auto[f.k] === h ? ' selected' : ''}>${esc(h)}</option>`).join('')}</select></label>`).join(''); };
      $$('[data-sheet]', area).forEach((box) => { const s = sheets[+box.dataset.sheet]; drawMap(box, s); $('[data-table]', box).onchange = () => drawMap(box, s); });
      $('#imp-go').onclick = () => {
        let added = 0, skipped = 0;
        $$('[data-sheet]', area).forEach((box) => { const k = $('[data-table]', box).value; if (!k) return; const s = sheets[+box.dataset.sheet]; const map = {}; $$('[data-f]', box).forEach((sel) => { if (sel.value) map[sel.dataset.f] = sel.value; });
          for (const src of s.rows) { const r = M.convertRow(k, src, map); const ok = M.TABLES[k].fields.filter((f) => f.req).every((f) => r[f.k] !== '' && r[f.k] != null); if (ok) { if (k === 'runs' && (r.label_g === '' || r.label_g == null)) { const p = M.product(r.product); if (p) r.label_g = p.label_g; } rows(k).push(r); added++; } else skipped++; } });
        M.state.demo = false; M.save(); toast(`Added ${added} rows${skipped ? `, skipped ${skipped} with missing required values` : ''}.`); area.innerHTML = `<p>Added ${added} rows${skipped ? `; ${skipped} rows were skipped because a required column (marked *) was empty` : ''}. New products, lines or reasons? Add them in Setup so the forms and charts know them.</p>`; updateStatus();
      };
    };
    fileIn.onchange = () => handle([...fileIn.files]);
    drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); handle([...e.dataTransfer.files]); });
    $('#tpl').onclick = () => M.saveWorkbook(M.templateWorkbook(false), 'meat-plant-template.xlsx');
    $('#tpl-data').onclick = () => M.saveWorkbook(M.templateWorkbook(true), `meat-plant-data-${M.stamp()}.xlsx`);
    $('#pbi').onclick = () => { const only = $('#pbi-new').checked; const { wb, counts } = M.powerBIWorkbook(only); const facts = Object.entries(counts).filter(([k]) => k.startsWith('fact_')); M.saveWorkbook(wb, `meat-plant-powerbi-${M.stamp()}.xlsx`); M.markExported(); $('#pbi-msg').textContent = 'Saved: ' + facts.map(([k, v]) => `${k.replace('fact_', '')} ${v}`).join(', ') + '. Next pack will hold only new rows.'; };
    $('#dax').onclick = () => M.download(new Blob([M.DAX], { type: 'text/plain' }), 'meat-plant-measures.dax.txt');
    $('#bk-save').onclick = async () => { M.download(new Blob([JSON.stringify(await M.backupObject())], { type: 'application/json' }), `meat-plant-backup-${M.stamp()}.json`); };
    const loadBk = (merge) => async (e) => { const f = e.target.files[0]; if (!f) return; try { const n = await M.applyBackup(JSON.parse(await f.text()), merge); toast(merge ? `Merged ${n} new rows.` : 'Backup restored.'); fillFilters(); render(); updateStatus(); } catch (err) { toast(err.message); } };
    $('#bk-load').onchange = loadBk(false); $('#bk-merge').onchange = loadBk(true);
    const link = $('#link'); if (link) link.onclick = async () => { try { if (M.linked && (await M.linkNeedsPermission())) { await M.regrant(); await M.writeLinkedFile(true); } else if (!M.linked) await M.linkFile(); else await M.writeLinkedFile(true); render(); toast('File updated.'); } catch (e) { if (e.name !== 'AbortError') toast('Could not link the file.'); } };
    const un = $('#unlink'); if (un) un.onclick = async () => { await M.unlinkFile(); render(); };
    if (M.linked) $('#link-msg').textContent = (await M.linkNeedsPermission()) ? 'Press the button to allow writing again (browsers ask once per visit).' : M.lastWrite ? 'Last written ' + M.lastWrite.toLocaleTimeString() : '';
    $('#clear').onclick = async () => { if (!confirm('Delete every row and photo stored by this page on this device? Save a backup first if you need it.')) return; M.TABLE_KEYS.forEach((k) => (M.state.rows[k] = [])); for (const id of await M.photoKeys()) await M.photoDel(id); M.state.demo = false; M.state.exported = {}; M.save(); render(); updateStatus(); toast('All data deleted.'); };
  };

  V.setup = () => {
    const s = S(); const t = s.targets;
    const grid = (key, cols) => `<div class="tbl-wrap"><table class="edit-grid" data-grid="${key}"><thead><tr>${cols.map((c) => `<th>${esc(c[1])}</th>`).join('')}<th></th></tr></thead><tbody>${s[key].map((r, i) => `<tr data-i="${i}">${cols.map((c) => `<td><input data-c="${c[0]}" value="${esc(r[c[0]] ?? '')}"${c[2] ? ' type="number" step="any"' : ''}></td>`).join('')}<td><button class="btn small danger" data-rm="${key}" data-i="${i}">✕</button></td></tr>`).join('')}</tbody></table></div><button class="btn small ghost" data-addrow="${key}">Add a row</button>`;
    const list = (key, label) => `<label>${label}<textarea data-list="${key}" rows="4">${esc(s[key].join('\n'))}</textarea></label>`;
    return `<div class="card"><h2>Targets</h2><div class="form">
      ${[['yield', 'Yield target (%)'], ['giveaway', 'Max giveaway (%)'], ['waste', 'Max waste (%)'], ['downtime', 'Max downtime (% of planned)'], ['qa', 'QA checks done (%)'], ['cpk', 'Cpk target'], ['expiryDays', 'Warn this many days before best-before']].map(([k, l]) => `<label>${l}<input type="number" step="any" data-target="${k}" value="${t[k]}"></label>`).join('')}
      <label>Readings per QC sample group<input type="number" min="1" max="10" id="sg" value="${s.subgroup}"></label></div></div>
    <div class="card"><h2>Lists</h2><p class="hint">One per line. These fill the drop-downs.</p><div class="grid3">${list('lines', 'Lines')}${list('shifts', 'Shifts')}${list('locations', 'Storage locations')}${list('wasteReasons', 'Waste reasons')}${list('downReasons', 'Downtime reasons')}</div></div>
    <div class="card"><h2>Products</h2>${grid('products', [['name', 'Product'], ['line', 'Line'], ['label_g', 'Label g', 1], ['case_packs', 'Packs a case', 1], ['shelf_days', 'Shelf life days', 1], ['cost_kg', 'Cost $/kg', 1]])}</div>
    <div class="card"><h2>QC specs</h2><p class="hint">What QC measures for each product, with the target and the lower and upper limits.</p>${grid('specs', [['product', 'Product'], ['attr', 'Measure'], ['unit', 'Unit'], ['target', 'Target', 1], ['lsl', 'Lower limit', 1], ['usl', 'Upper limit', 1]])}</div>
    <div class="card"><h2>QA check schedule</h2><p class="hint">Each check, its limits (leave blank for pass/fail checks) and how many are due per line per shift. Use your plant's HACCP plan.</p>${grid('checks', [['name', 'Check'], ['unit', 'Unit'], ['min', 'Min', 1], ['max', 'Max', 1], ['perShift', 'Due per shift', 1]])}</div>
    <div class="row"><button class="btn" id="setup-save">Save setup</button><button class="btn ghost" id="setup-reset">Reset setup to the sample plant</button></div>`;
  };
  V.setup.after = () => {
    const read = () => {
      const s = S();
      $$('[data-target]').forEach((i) => (s.targets[i.dataset.target] = num(i.value) ?? s.targets[i.dataset.target]));
      s.subgroup = Math.min(10, Math.max(1, Math.round(num($('#sg').value) || 5)));
      $$('[data-list]').forEach((ta) => { const v = ta.value.split('\n').map((x) => x.trim()).filter(Boolean); if (v.length) s[ta.dataset.list] = v; });
      $$('[data-grid]').forEach((tb) => { const key = tb.dataset.grid; s[key] = $$('tbody tr', tb).map((tr) => { const o = {}; $$('input', tr).forEach((i) => (o[i.dataset.c] = i.type === 'number' ? (i.value === '' ? '' : +i.value) : i.value.trim())); return o; }).filter((o) => Object.values(o).some((v) => v !== '')); });
    };
    $$('[data-addrow]').forEach((b) => (b.onclick = () => { read(); S()[b.dataset.addrow].push({}); render(); }));
    $$('[data-rm]').forEach((b) => (b.onclick = () => { read(); S()[b.dataset.rm].splice(+b.dataset.i, 1); render(); }));
    $('#setup-save').onclick = () => { read(); M.save(); fillFilters(); toast('Setup saved.'); render(); };
    $('#setup-reset').onclick = () => { if (!confirm('Replace your setup with the sample plant\'s lines, products, specs and checks? Your data rows stay.')) return; M.state.settings = M.defaultSettings(); M.save(); fillFilters(); render(); };
  };

  /* ---------- render ---------- */
  function updateStatus() {
    const n = M.rowCount(); $('#store-status').textContent = n ? `${n.toLocaleString('en-CA')} rows saved in this browser${M.linked ? ' · file linked' : ''}` : 'No data yet';
    $('#demo-note').hidden = !M.state.demo;
  }
  function render() {
    killCharts();
    $$('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    $('#filters').hidden = ['calc', 'data', 'setup'].includes(tab);
    if (window.Chart) { Chart.defaults.font.family = cv('--sans') || 'system-ui'; Chart.defaults.color = cv('--ink-2'); }
    views.innerHTML = `<section class="view" data-view="${tab}">${V[tab]()}</section>`;
    bindForms(views); if (V[tab].after) V[tab].after();
    loadThumbs(views); updateStatus();
  }
  M.render = render;

  /* ---------- events ---------- */
  $$('.tabs button').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; render(); }));
  ['f-from', 'f-to', 'f-line', 'f-shift'].forEach((id) => $('#' + id).addEventListener('change', (e) => { filt[{ 'f-from': 'from', 'f-to': 'to', 'f-line': 'line', 'f-shift': 'shift' }[id]] = e.target.value; render(); }));
  $$('[data-range]').forEach((b) => b.addEventListener('click', () => { const n = +b.dataset.range; if (n) { filt.to = latestDate(); filt.from = M.addDays(filt.to, -(n - 1)); } else { filt.from = filt.to = ''; } fillFilters(); render(); }));
  document.addEventListener('click', async (e) => {
    const del = e.target.closest('[data-del]');
    if (del) { e.stopPropagation(); const k = del.dataset.del; const r = rows(k).find((x) => x.id === del.dataset.id); if (r && confirm('Delete this ' + M.TABLES[k].one + '?')) { if (r.photo) await M.photoDel(r.photo); rows(k).splice(rows(k).indexOf(r), 1); M.save(); render(); } return; }
    const img = e.target.closest('img[data-photo]');
    if (img) { e.stopPropagation(); $('#photo-img').src = img.src; $('#photo-cap').textContent = ''; $('#photo-dlg').showModal(); return; }
    const tr = e.target.closest('tr[data-edit]'); if (tr) editRow(tr.dataset.edit, tr.dataset.id);
  });
  $('[data-act="demo"]').addEventListener('click', () => {
    if (M.rowCount() && !M.state.demo && !confirm('Replace your data with the sample plant? Save a backup first if you need your rows.')) return;
    const d = M.makeDemo(); M.state.settings = d.settings; M.state.rows = d.rows; M.state.demo = true; M.state.exported = {}; M.save(); filt.from = filt.to = filt.line = filt.shift = ''; fillFilters(); render(); toast('Sample plant loaded: three weeks of made-up data.');
  });
  $('[data-act="print"]').addEventListener('click', () => window.print());
  window.addEventListener('themechange', () => setTimeout(render, 30));
  M.onLinkedWrite = () => updateStatus();

  (async function start() {
    await M.load(); await M.restoreLink();
    if (!M.rowCount()) { const d = M.makeDemo(); M.state.settings = d.settings; M.state.rows = d.rows; M.state.demo = true; M.save(); }
    fillFilters(); render();
  })();
})(window.MPT);
