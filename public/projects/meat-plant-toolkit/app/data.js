/* Meat Plant Floor Toolkit: data layer.
   What the plant records (tables), browser storage (IndexedDB), sample data, import, export,
   backups and the Power BI pack. Nothing here sends data anywhere. */
'use strict';
window.MPT = window.MPT || {};
(function (M) {

  /* ---------- small helpers ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  M.fmtDate = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  M.today = () => M.fmtDate(new Date());
  M.addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return M.fmtDate(d); };
  M.daysBetween = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
  M.uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  M.num = (v) => { if (v === '' || v == null) return null; const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/[, ]/g, '')); return Number.isFinite(n) ? n : null; };
  M.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- default setup: lines, products, specs, checks ---------- */
  M.defaultSettings = () => ({
    plant: 'Sample meat plant',
    lines: ['Slicing 1', 'Slicing 2', 'Wiener line'],
    shifts: ['Day', 'Evening', 'Night'],
    targets: { yield: 96, giveaway: 1.5, waste: 2, downtime: 8, cpk: 1.33, expiryDays: 10, qa: 98 },
    subgroup: 5,
    products: [
      { name: 'Smoked turkey breast, sliced 375 g', line: 'Slicing 1', label_g: 375, case_packs: 12, shelf_days: 60, cost_kg: 11.5 },
      { name: 'Black forest ham, sliced 375 g', line: 'Slicing 1', label_g: 375, case_packs: 12, shelf_days: 60, cost_kg: 9 },
      { name: 'Genoa salami, sliced 300 g', line: 'Slicing 2', label_g: 300, case_packs: 12, shelf_days: 90, cost_kg: 14 },
      { name: 'Roast beef, sliced 300 g', line: 'Slicing 2', label_g: 300, case_packs: 12, shelf_days: 45, cost_kg: 18 },
      { name: 'Beef wieners 1 kg', line: 'Wiener line', label_g: 1000, case_packs: 8, shelf_days: 75, cost_kg: 7.5 },
      { name: 'Jumbo franks 900 g', line: 'Wiener line', label_g: 900, case_packs: 8, shelf_days: 75, cost_kg: 7 },
    ],
    specs: [
      { product: 'Beef wieners 1 kg', attr: 'Link length', unit: 'mm', target: 150, lsl: 145, usl: 155 },
      { product: 'Beef wieners 1 kg', attr: 'Diameter', unit: 'mm', target: 22, lsl: 21, usl: 23 },
      { product: 'Beef wieners 1 kg', attr: 'Pack weight', unit: 'g', target: 1010, lsl: 1000, usl: 1040 },
      { product: 'Jumbo franks 900 g', attr: 'Link length', unit: 'mm', target: 175, lsl: 170, usl: 180 },
      { product: 'Jumbo franks 900 g', attr: 'Diameter', unit: 'mm', target: 26, lsl: 25, usl: 27 },
      { product: 'Jumbo franks 900 g', attr: 'Pack weight', unit: 'g', target: 909, lsl: 900, usl: 936 },
      { product: 'Smoked turkey breast, sliced 375 g', attr: 'Slice thickness', unit: 'mm', target: 1.5, lsl: 1.2, usl: 1.8 },
      { product: 'Smoked turkey breast, sliced 375 g', attr: 'Pack weight', unit: 'g', target: 379, lsl: 375, usl: 390 },
      { product: 'Black forest ham, sliced 375 g', attr: 'Pack weight', unit: 'g', target: 379, lsl: 375, usl: 390 },
      { product: 'Genoa salami, sliced 300 g', attr: 'Slice thickness', unit: 'mm', target: 1.2, lsl: 1, usl: 1.4 },
      { product: 'Genoa salami, sliced 300 g', attr: 'Pack weight', unit: 'g', target: 303, lsl: 300, usl: 312 },
      { product: 'Roast beef, sliced 300 g', attr: 'Pack weight', unit: 'g', target: 303, lsl: 300, usl: 312 },
    ],
    checks: [
      { name: 'Cooler room temperature', unit: '°C', min: '', max: 4, perShift: 4 },
      { name: 'Product core temperature', unit: '°C', min: '', max: 4, perShift: 4 },
      { name: 'Metal detector test pieces', unit: 'pass/fail', min: '', max: '', perShift: 3 },
      { name: 'Pre-op sanitation', unit: 'pass/fail', min: '', max: '', perShift: 1 },
      { name: 'Label and date code', unit: 'pass/fail', min: '', max: '', perShift: 2 },
      { name: 'Pack seal integrity', unit: 'pass/fail', min: '', max: '', perShift: 2 },
      { name: 'Food-contact swab (ATP)', unit: 'RLU', min: '', max: 150, perShift: 1 },
    ],
    wasteReasons: ['Slicer start-up', 'Heels and ends', 'Seal failure', 'Floor drop', 'Label error', 'Metal detector reject', 'Casing break', 'Out of temperature'],
    downReasons: ['Slicer jam', 'Film or label change', 'Product changeover', 'Sanitation overrun', 'Waiting for product', 'Peeler jam', 'Metal detector fault', 'Mechanical breakdown', 'Short-staffed'],
    locations: ['Cooler A', 'Cooler B', 'Freezer 1', 'Shipping dock'],
  });

  /* ---------- the tables ---------- */
  const F = (k, label, type, o) => Object.assign({ k, label, type }, o || {});
  const common = (more) => [
    F('date', 'Date', 'date', { req: 1, alias: ['day', 'production date'] }),
    F('shift', 'Shift', 'select', { opts: (s) => s.shifts, req: 1 }),
    F('line', 'Line', 'select', { opts: (s) => s.lines, req: 1, alias: ['line name', 'area'] }),
  ].concat(more);
  const products = (s) => s.products.map((p) => p.name);

  M.TABLES = {
    runs: { name: 'Production runs', one: 'production run', fields: common([
      F('product', 'Product', 'select', { opts: products, req: 1, alias: ['sku', 'item'] }),
      F('label_g', 'Label weight (g)', 'num', { hint: 'Leave blank to use the product setting', alias: ['label weight', 'declared weight', 'net weight'] }),
      F('input_kg', 'Meat in (kg)', 'num', { req: 1, alias: ['input', 'kg in', 'raw kg', 'input weight'] }),
      F('packs', 'Good packs out', 'num', { req: 1, alias: ['packs', 'units', 'good units', 'output'] }),
      F('avg_g', 'Average pack weight (g)', 'num', { hint: 'From the checkweigher; blank = label weight', alias: ['average weight', 'avg weight', 'mean weight'] }),
      F('planned_min', 'Planned run time (min)', 'num', { alias: ['planned minutes', 'planned time'] }),
      F('crew', 'Crew size', 'num', { alias: ['people', 'staff'] }),
      F('notes', 'Notes', 'text'),
    ]) },
    waste: { name: 'Waste', one: 'waste entry', fields: common([
      F('product', 'Product', 'select', { opts: products }),
      F('kg', 'Waste (kg)', 'num', { req: 1, alias: ['weight', 'kg wasted', 'waste kg'] }),
      F('reason', 'Reason', 'select', { opts: (s) => s.wasteReasons, req: 1, alias: ['cause'] }),
      F('notes', 'Notes', 'text'),
      F('photo', 'Photo', 'photo'),
    ]) },
    down: { name: 'Downtime', one: 'stop', fields: common([
      F('start', 'Start time', 'time', { alias: ['time', 'start'] }),
      F('minutes', 'Minutes stopped', 'num', { req: 1, alias: ['duration', 'mins', 'downtime'] }),
      F('reason', 'Reason', 'select', { opts: (s) => s.downReasons, req: 1, alias: ['cause'] }),
      F('notes', 'Notes', 'text'),
      F('photo', 'Photo', 'photo'),
    ]) },
    qa: { name: 'QA checks', one: 'check', fields: common([
      F('time', 'Time', 'time'),
      F('check', 'Check', 'select', { opts: (s) => s.checks.map((c) => c.name), req: 1, alias: ['check type', 'test'] }),
      F('value', 'Reading', 'num', { hint: 'For temperatures and swabs', alias: ['reading', 'temp', 'temperature', 'result value'] }),
      F('result', 'Result', 'select', { opts: () => ['', 'Pass', 'Fail'], hint: 'Blank = worked out from the reading', alias: ['pass/fail', 'status'] }),
      F('action', 'Corrective action', 'text', { alias: ['corrective action', 'ca'] }),
      F('by', 'Checked by (initials)', 'text', { alias: ['initials', 'checked by', 'signed'] }),
      F('photo', 'Photo', 'photo'),
    ]) },
    qc: { name: 'QC measurements', one: 'measurement', fields: common([
      F('time', 'Time', 'time'),
      F('product', 'Product', 'select', { opts: products, req: 1 }),
      F('attr', 'What was measured', 'select', { opts: (s) => [...new Set(s.specs.map((x) => x.attr))], req: 1, alias: ['attribute', 'measure', 'characteristic'] }),
      F('value', 'Value', 'num', { req: 1, alias: ['reading', 'measurement'] }),
      F('sample', 'Sample group', 'text', { hint: 'Readings taken together share a group', alias: ['subgroup', 'sample no'] }),
      F('by', 'Measured by (initials)', 'text', { alias: ['initials'] }),
    ]) },
    recv: { name: 'Receiving', one: 'delivery', fields: [
      F('date', 'Date', 'date', { req: 1 }),
      F('supplier', 'Supplier', 'text', { req: 1, alias: ['vendor'] }),
      F('material', 'Material', 'text', { req: 1, alias: ['item', 'raw material'] }),
      F('lot', 'Supplier lot', 'text', { alias: ['lot', 'lot code', 'batch'] }),
      F('kg', 'Weight (kg)', 'num', { alias: ['weight', 'kg'] }),
      F('temp', 'Temperature (°C)', 'num', { alias: ['temp', 'temperature'] }),
      F('result', 'Result', 'select', { opts: () => ['Accepted', 'Rejected', 'On hold'], req: 1, alias: ['status'] }),
      F('notes', 'Notes', 'text'),
      F('photo', 'Photo', 'photo'),
    ] },
    stock: { name: 'Finished lots', one: 'lot', fields: [
      F('lot', 'Lot code', 'text', { req: 1, alias: ['lot', 'batch'] }),
      F('product', 'Product', 'select', { opts: products, req: 1 }),
      F('made', 'Made on', 'date', { req: 1, alias: ['production date', 'pack date'] }),
      F('best_before', 'Best before', 'date', { hint: 'Blank = made on + shelf life', alias: ['best before', 'expiry', 'bb'] }),
      F('cases', 'Cases', 'num', { req: 1, alias: ['qty', 'quantity'] }),
      F('location', 'Location', 'select', { opts: (s) => s.locations, alias: ['cooler', 'rack'] }),
      F('status', 'Status', 'select', { opts: () => ['Released', 'On hold', 'Shipped'], req: 1 }),
      F('notes', 'Notes', 'text'),
    ] },
    notes: { name: 'Photo notes', one: 'note', fields: common([
      F('note', 'Note', 'text', { req: 1 }),
      F('photo', 'Photo', 'photo'),
    ]) },
  };
  M.TABLE_KEYS = Object.keys(M.TABLES);

  /* ---------- state + IndexedDB ---------- */
  M.state = { settings: M.defaultSettings(), rows: {}, demo: false, exported: {} };
  M.TABLE_KEYS.forEach((k) => (M.state.rows[k] = []));

  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open('meat-plant-toolkit', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('photos'); };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function op(store, mode, fn) {
    const d = await db();
    return new Promise((res, rej) => {
      const tx = d.transaction(store, mode); const s = tx.objectStore(store);
      const out = fn(s);
      tx.oncomplete = () => res(out && 'result' in out ? out.result : undefined);
      tx.onerror = () => rej(tx.error);
    });
  }
  M.kvGet = (k) => op('kv', 'readonly', (s) => s.get(k));
  M.kvSet = (k, v) => op('kv', 'readwrite', (s) => s.put(v, k));
  M.photoGet = (id) => op('photos', 'readonly', (s) => s.get(id));
  M.photoSet = (id, blob) => op('photos', 'readwrite', (s) => s.put(blob, id));
  M.photoDel = (id) => op('photos', 'readwrite', (s) => s.delete(id));
  M.photoKeys = () => op('photos', 'readonly', (s) => s.getAllKeys());

  M.load = async function () {
    try {
      const saved = await M.kvGet('state');
      if (saved) {
        M.state.settings = Object.assign(M.defaultSettings(), saved.settings || {});
        M.state.settings.targets = Object.assign(M.defaultSettings().targets, (saved.settings || {}).targets || {});
        M.TABLE_KEYS.forEach((k) => (M.state.rows[k] = (saved.rows && saved.rows[k]) || []));
        M.state.demo = !!saved.demo; M.state.exported = saved.exported || {};
      }
    } catch (e) { console.warn('Storage unavailable', e); }
  };
  let saveTimer = null;
  M.save = function () {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try { await M.kvSet('state', { settings: M.state.settings, rows: M.state.rows, demo: M.state.demo, exported: M.state.exported }); } catch (e) { console.warn(e); }
      M.writeLinkedFile();
    }, 300);
  };
  M.rowCount = () => M.TABLE_KEYS.reduce((a, k) => a + M.state.rows[k].length, 0);

  /* ---------- photos: shrink, then keep in IndexedDB ---------- */
  M.shrinkPhoto = function (file, max = 1280, q = 0.75) {
    return new Promise((res) => {
      const img = new Image(); const url = URL.createObjectURL(file);
      img.onload = () => {
        const sc = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob((b) => res(b || file), 'image/jpeg', q);
      };
      img.onerror = () => { URL.revokeObjectURL(url); res(file); };
      img.src = url;
    });
  };

  /* ---------- metrics used by every view ---------- */
  M.product = (name) => M.state.settings.products.find((p) => p.name === name) || null;
  M.check = (name) => M.state.settings.checks.find((c) => c.name === name) || null;
  M.spec = (product, attr) => M.state.settings.specs.find((s) => s.product === product && s.attr === attr) || null;

  M.runMetrics = function (r) {
    const p = M.product(r.product) || {};
    const label = M.num(r.label_g) || M.num(p.label_g) || 0;
    const avg = M.num(r.avg_g) || label;
    const input = M.num(r.input_kg) || 0, packs = M.num(r.packs) || 0;
    const labelKg = packs * label / 1000, packedKg = packs * avg / 1000;
    const giveKg = Math.max(0, packedKg - labelKg);
    return {
      label, avg, input, packs, labelKg, packedKg, giveKg,
      yield: input ? labelKg / input * 100 : null,
      give: label ? (avg - label) / label * 100 : null,
      giveCost: giveKg * (M.num(p.cost_kg) || 0),
      planned: M.num(r.planned_min) || 0,
    };
  };
  M.qaResult = function (r) {
    if (r.result === 'Pass' || r.result === 'Fail') return r.result;
    const c = M.check(r.check); const v = M.num(r.value);
    if (!c || v == null) return '';
    const lo = M.num(c.min), hi = M.num(c.max);
    return (lo != null && v < lo) || (hi != null && v > hi) ? 'Fail' : 'Pass';
  };
  M.bestBefore = function (r) {
    if (r.best_before) return r.best_before;
    const p = M.product(r.product);
    return r.made && p && p.shelf_days ? M.addDays(r.made, +p.shelf_days) : '';
  };

  /* ---------- sample data: a fictional plant, three weeks ---------- */
  function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  M.makeDemo = function () {
    const R = rng(20261211); const s = M.defaultSettings();
    const norm = (m, sd) => { let u = 0, v = 0; while (!u) u = R(); while (!v) v = R(); return m + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const pick = (a) => a[Math.floor(R() * a.length)];
    const wpick = (pairs) => { const t = pairs.reduce((a, p) => a + p[1], 0); let x = R() * t; for (const p of pairs) { if ((x -= p[1]) <= 0) return p[0]; } return pairs[0][0]; };
    const r2 = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
    const rows = {}; M.TABLE_KEYS.forEach((k) => (rows[k] = []));
    const add = (t, o) => rows[t].push(Object.assign({ id: M.uid() }, o));
    const initials = ['AK', 'JS', 'MP', 'RT', 'DL', 'SN'];
    const shiftStart = { Day: 6, Evening: 14.5, Night: 23 };
    const hhmm = (h) => { h = ((h % 24) + 24) % 24; return pad(Math.floor(h)) + ':' + pad(Math.floor((h % 1) * 60)); };
    const end = M.today(), DAYS = 21;
    const plan = { 'Slicing 1': ['Day', 'Evening'], 'Slicing 2': ['Day', 'Evening'], 'Wiener line': ['Day', 'Evening', 'Night'] };
    const code = { 'Slicing 1': 'S1', 'Slicing 2': 'S2', 'Wiener line': 'W1' };
    const excursionDays = [M.addDays(end, -15), M.addDays(end, -4)];

    for (let i = DAYS - 1; i >= 0; i--) {
      const date = M.addDays(end, -i); const dow = new Date(date + 'T12:00:00').getDay();
      if (dow === 0) continue; // Sundays off
      const late = i < 8; // last week: diameter drift on the wiener line
      // receiving
      for (let k = 0; k < 2; k++) {
        const temp = (date === excursionDays[0] && k === 1) ? 5.6 : r2(norm(2.1, 0.7));
        add('recv', { date, supplier: pick(['Supplier A', 'Supplier B', 'Supplier C']), material: pick(['Turkey breast', 'Pork ham', 'Beef inside rounds', 'Beef trim 85/15', 'Pork trim 70/30']), lot: 'R' + date.slice(2).replace(/-/g, '') + k, kg: Math.round(norm(4200, 900)), temp, result: temp > 4 ? 'Rejected' : 'Accepted', notes: temp > 4 ? 'Truck reefer reading high; load refused' : '' });
      }
      for (const line of s.lines) {
        for (const shift of plan[line]) {
          if (dow === 6 && !(line === 'Wiener line' && shift === 'Day')) continue; // Saturday: one shift only
          const prods = s.products.filter((p) => p.line === line);
          const p = prods[(i + (shift === 'Evening' ? 1 : 0)) % prods.length];
          const wiener = line === 'Wiener line';
          const input = Math.round(norm(wiener ? 3200 : 1400, wiener ? 180 : 90));
          const wastePct = (wiener ? 1.1 : 1.6) + Math.abs(norm(0, 0.4)) + (shift === 'Night' ? 0.4 : 0);
          const wasteKg = r2(input * wastePct / 100);
          const unacc = input * (0.4 + R() * 0.5) / 100;
          let give = line === 'Slicing 2' && shift === 'Evening' ? norm(2.7, 0.35) : norm(wiener ? 0.9 : 1.1, 0.25);
          give = Math.max(0.2, give);
          const avg = r2(p.label_g * (1 + give / 100));
          const packs = Math.floor((input - wasteKg - unacc) * 1000 / avg);
          add('runs', { date, shift, line, product: p.name, label_g: p.label_g, input_kg: input, packs, avg_g: avg, planned_min: 450, crew: wiener ? 8 : 6, notes: '' });
          // waste split over reasons
          const wr = wiener ? [['Casing break', 4], ['Heels and ends', 2], ['Floor drop', 1], ['Seal failure', 2], ['Metal detector reject', 1]]
            : [['Slicer start-up', 4], ['Heels and ends', 5], ['Seal failure', 2], ['Floor drop', 1], ['Label error', 1]];
          const nW = 1 + Math.floor(R() * 3); let left = wasteKg;
          for (let w = 0; w < nW; w++) { const kg = w === nW - 1 ? left : r2(left * (0.3 + R() * 0.4)); left = r2(left - kg); add('waste', { date, shift, line, product: p.name, kg: r2(kg), reason: wpick(wr), notes: '' }); }
          // downtime
          const lam = wiener ? (shift === 'Night' ? 3.5 : 2.4) : 1.8; let nD = 0; let L = Math.exp(-lam), q = 1; do { nD++; q *= R(); } while (q > L); nD--;
          const dr = wiener ? [['Peeler jam', shift === 'Night' ? 7 : 4], ['Film or label change', 2], ['Product changeover', 1], ['Waiting for product', 2], ['Metal detector fault', 1], ['Short-staffed', shift === 'Night' ? 2 : 0.5]]
            : [['Slicer jam', 4], ['Film or label change', 3], ['Product changeover', 2], ['Sanitation overrun', 1.5], ['Waiting for product', 1.5], ['Short-staffed', 0.5]];
          for (let d = 0; d < nD; d++) {
            const big = R() < 0.03;
            add('down', { date, shift, line, start: hhmm(shiftStart[shift] + 0.5 + R() * 7), minutes: big ? Math.round(60 + R() * 70) : Math.round(4 + 26 * Math.pow(R(), 1.6)), reason: big ? 'Mechanical breakdown' : wpick(dr), notes: big ? 'Maintenance called; part replaced' : '' });
          }
          // QA checks
          const miss = shift === 'Night' ? 0.12 : shift === 'Evening' ? 0.05 : 0.02;
          for (const c of s.checks) {
            for (let n = 0; n < c.perShift; n++) {
              if (R() < miss) continue;
              const t = hhmm(shiftStart[shift] + (n + 0.5) * 8 / c.perShift);
              let value = '', result = '', action = '';
              if (c.unit === '°C') value = r2(norm(c.name.startsWith('Cooler') ? 2.2 : 2.8, 0.5));
              else if (c.unit === 'RLU') value = Math.max(5, Math.round(norm(60, 30)));
              else result = R() < 0.004 ? 'Fail' : 'Pass';
              if (c.name.startsWith('Cooler') && n === 2 && line === 'Slicing 1' && shift === 'Day' && excursionDays.includes(date)) {
                value = date === excursionDays[0] ? 5.1 : 4.8;
                action = date === excursionDays[0] ? 'Door left open; closed, product checked at 3.9 °C, lot held for review' : '';
              }
              if (result === 'Fail') action = R() < 0.6 ? 'Re-tested after adjustment; passed' : '';
              add('qa', { date, time: t, shift, line, check: c.name, value, result, action, by: pick(initials) });
            }
          }
          // QC measurements: 2 sample groups per spec
          for (const sp of s.specs.filter((x) => x.product === p.name)) {
            for (let g = 0; g < 2; g++) {
              const sample = date.slice(5) + '-' + shift[0] + (g + 1);
              let mean = sp.target, sd = (sp.usl - sp.lsl) / 10;
              if (sp.attr === 'Pack weight') { mean = avg; sd = p.label_g * 0.0025; }
              if (wiener && sp.attr === 'Diameter' && late) mean += 0.45;
              if (wiener && sp.attr === 'Link length' && shift === 'Night') sd *= 1.4;
              for (let m = 0; m < s.subgroup; m++) add('qc', { date, time: hhmm(shiftStart[shift] + 2 + g * 4), shift, line, product: p.name, attr: sp.attr, value: r2(norm(mean, sd), sp.unit === 'g' ? 0 : 2), sample, by: pick(initials) });
            }
          }
          // finished lot
          const doy = Math.floor((new Date(date + 'T12:00:00') - new Date(date.slice(0, 4) + '-01-01T12:00:00')) / 86400000) + 1;
          const age = i;
          const held = line === 'Slicing 1' && shift === 'Day' && date === excursionDays[0];
          add('stock', { lot: date.slice(2, 4) + String(doy).padStart(3, '0') + '-' + code[line] + shift[0], product: p.name, made: date, best_before: '', cases: Math.floor(packs / p.case_packs), location: wiener ? pick(['Cooler B', 'Freezer 1']) : pick(['Cooler A', 'Cooler A', 'Shipping dock']), status: held ? 'On hold' : (age > 4 && R() < 0.8 ? 'Shipped' : 'Released'), notes: held ? 'Cooler temperature excursion; QA review' : '' });
        }
      }
    }
    // older lots still in the cooler, to show FIFO and expiry warnings
    [['Roast beef, sliced 300 g', 41], ['Black forest ham, sliced 375 g', 54], ['Beef wieners 1 kg', 68]].forEach(([prod, ago], k) => {
      const p = s.products.find((x) => x.name === prod);
      add('stock', { lot: 'OLD-' + (k + 1), product: prod, made: M.addDays(end, -ago), best_before: '', cases: 14 + k * 9, location: 'Cooler A', status: 'Released', notes: 'Left behind at the back of the rack' });
      void p;
    });
    add('notes', { date: M.addDays(end, -4), shift: 'Night', line: 'Wiener line', note: 'Peeler jams again after casing change; maintenance to check peeler blade alignment.' });
    add('notes', { date: M.addDays(end, -9), shift: 'Evening', line: 'Slicing 2', note: 'Packs running heavy; scale at the slicer reads 2 g low against the checkweigher.' });
    return { settings: s, rows };
  };

  /* ---------- import from CSV / Excel ---------- */
  const normKey = (s) => String(s || '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '');
  M.fieldNames = (f) => [f.k, f.label, ...(f.alias || [])].map(normKey);
  M.autoMap = function (tableKey, headers) {
    const map = {}; const used = new Set();
    for (const f of M.TABLES[tableKey].fields) {
      if (f.type === 'photo') continue;
      const names = M.fieldNames(f);
      const h = headers.find((h) => !used.has(h) && names.includes(normKey(h)));
      if (h) { map[f.k] = h; used.add(h); }
    }
    return map;
  };
  M.guessTable = function (sheetName, headers) {
    const n = normKey(sheetName);
    for (const k of M.TABLE_KEYS) { if (n === k || n.includes(normKey(M.TABLES[k].name)) || normKey(M.TABLES[k].name).includes(n) && n.length > 3) return k; }
    let best = 'runs', score = -1;
    for (const k of M.TABLE_KEYS) { const sc = Object.keys(M.autoMap(k, headers)).length / M.TABLES[k].fields.length; if (sc > score) { score = sc; best = k; } }
    return best;
  };
  M.toISODate = function (v) {
    if (v == null || v === '') return '';
    if (v instanceof Date && !isNaN(v)) return M.fmtDate(v);
    if (typeof v === 'number' && v > 20000 && v < 80000) { const d = new Date(Math.round((v - 25569) * 86400000)); return M.fmtDate(new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); }
    const s = String(v).trim(); let m;
    if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) return m[1] + '-' + pad(m[2]) + '-' + pad(m[3]);
    if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})$/))) {
      let a = +m[1], b = +m[2], y = +m[3]; if (y < 100) y += 2000;
      const [mo, d] = a > 12 ? [b, a] : [a, b]; // month first unless the first number can't be a month
      return y + '-' + pad(mo) + '-' + pad(d);
    }
    const d = new Date(s); return isNaN(d) ? '' : M.fmtDate(d);
  };
  M.toTime = function (v) {
    if (v == null || v === '') return '';
    if (v instanceof Date && !isNaN(v)) return pad(v.getHours()) + ':' + pad(v.getMinutes());
    if (typeof v === 'number' && v < 1) { const m = Math.round(v * 1440); return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
    const m = String(v).match(/(\d{1,2}):(\d{2})\s*([ap]m)?/i); if (!m) return '';
    let h = +m[1]; if (m[3]) { const pm = /p/i.test(m[3]); if (pm && h < 12) h += 12; if (!pm && h === 12) h = 0; }
    return pad(h) + ':' + m[2];
  };
  M.convertRow = function (tableKey, src, map) {
    const row = { id: M.uid() };
    for (const f of M.TABLES[tableKey].fields) {
      const h = map[f.k]; if (!h) continue; const v = src[h];
      if (f.type === 'date') row[f.k] = M.toISODate(v);
      else if (f.type === 'time') row[f.k] = M.toTime(v);
      else if (f.type === 'num') { const n = M.num(v); row[f.k] = n == null ? '' : n; }
      else if (f.type !== 'photo') row[f.k] = v == null ? '' : String(v).trim();
    }
    return row;
  };
  M.readFile = async function (file) {
    const name = file.name;
    if (/\.(csv|txt|tsv)$/i.test(name)) {
      const text = await file.text();
      const p = Papa.parse(text, { header: true, skipEmptyLines: 'greedy', dynamicTyping: false });
      return [{ name: name.replace(/\.\w+$/, ''), headers: p.meta.fields || [], rows: p.data }];
    }
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: 'array', cellDates: true });
    return wb.SheetNames.map((sn) => {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { defval: '', raw: true });
      const headers = rows.length ? Object.keys(rows[0]) : [];
      return { name: sn, headers, rows };
    }).filter((s) => s.rows.length);
  };

  /* ---------- exports ---------- */
  M.download = function (blob, name) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.setAttribute('data-no-count', '');
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  const stamp = () => { const d = new Date(); return M.fmtDate(d) + '-' + pad(d.getHours()) + pad(d.getMinutes()); };
  M.stamp = stamp;
  M.tableAsObjects = (k) => M.state.rows[k].map((r) => { const o = {}; for (const f of M.TABLES[k].fields) if (f.type !== 'photo') o[f.label] = r[f.k] ?? ''; if (M.TABLES[k].fields.some((f) => f.type === 'photo')) o['Has photo'] = r.photo ? 'yes' : ''; return o; });
  M.templateWorkbook = function (withData) {
    const wb = XLSX.utils.book_new();
    for (const k of M.TABLE_KEYS) {
      const fields = M.TABLES[k].fields.filter((f) => f.type !== 'photo');
      const data = withData ? M.tableAsObjects(k).map((o) => { delete o['Has photo']; return o; }) : [];
      const ws = data.length ? XLSX.utils.json_to_sheet(data) : XLSX.utils.aoa_to_sheet([fields.map((f) => f.label)]);
      XLSX.utils.book_append_sheet(wb, ws, M.TABLES[k].name.slice(0, 31));
    }
    return wb;
  };
  M.saveWorkbook = (wb, name) => XLSX.writeFile(wb, name, { compression: true });

  /* Power BI pack: a star schema in one workbook. Facts carry a stable row id and the export
     batch, so files saved into one folder can be appended with Power BI's Folder connector
     and de-duplicated on the id. */
  M.powerBIWorkbook = function (onlyNew) {
    const S = M.state.settings; const batch = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const ex = M.state.exported; const isNew = (k, r) => !onlyNew || !(ex[k] && ex[k][r.id]);
    const wb = XLSX.utils.book_new(); const counts = {};
    const sheet = (name, rows, header) => { counts[name] = rows.length; XLSX.utils.book_append_sheet(wb, rows.length ? XLSX.utils.json_to_sheet(rows, header ? { header } : undefined) : XLSX.utils.aoa_to_sheet([header || ['empty']]), name); };
    const pick = (k) => M.state.rows[k].filter((r) => isNew(k, r));
    const runs = pick('runs').map((r) => { const m = M.runMetrics(r); return { run_id: r.id, date: r.date, shift: r.shift, line: r.line, product: r.product, input_kg: m.input, packs: m.packs, label_g: m.label, avg_pack_g: m.avg, label_kg: +m.labelKg.toFixed(3), packed_kg: +m.packedKg.toFixed(3), giveaway_kg: +m.giveKg.toFixed(3), giveaway_cost: +m.giveCost.toFixed(2), planned_min: m.planned, crew: M.num(r.crew) ?? '', export_batch: batch }; });
    sheet('fact_production', runs, ['run_id', 'date', 'shift', 'line', 'product', 'input_kg', 'packs', 'label_g', 'avg_pack_g', 'label_kg', 'packed_kg', 'giveaway_kg', 'giveaway_cost', 'planned_min', 'crew', 'export_batch']);
    sheet('fact_waste', pick('waste').map((r) => ({ waste_id: r.id, date: r.date, shift: r.shift, line: r.line, product: r.product || '', reason: r.reason, kg: M.num(r.kg) ?? 0, has_photo: r.photo ? 1 : 0, export_batch: batch })), ['waste_id', 'date', 'shift', 'line', 'product', 'reason', 'kg', 'has_photo', 'export_batch']);
    sheet('fact_downtime', pick('down').map((r) => ({ stop_id: r.id, date: r.date, shift: r.shift, line: r.line, start: r.start || '', reason: r.reason, minutes: M.num(r.minutes) ?? 0, export_batch: batch })), ['stop_id', 'date', 'shift', 'line', 'start', 'reason', 'minutes', 'export_batch']);
    sheet('fact_qa_checks', pick('qa').map((r) => ({ check_id: r.id, date: r.date, time: r.time || '', shift: r.shift, line: r.line, check_name: r.check, reading: M.num(r.value) ?? '', result: M.qaResult(r), corrective_action: r.action || '', action_recorded: r.action ? 1 : 0, checked_by: r.by || '', export_batch: batch })), ['check_id', 'date', 'time', 'shift', 'line', 'check_name', 'reading', 'result', 'corrective_action', 'action_recorded', 'checked_by', 'export_batch']);
    sheet('fact_qc_measurements', pick('qc').map((r) => { const sp = M.spec(r.product, r.attr) || {}; const v = M.num(r.value); return { measure_id: r.id, date: r.date, time: r.time || '', shift: r.shift, line: r.line, product: r.product, attribute: r.attr, value: v, unit: sp.unit || '', lsl: sp.lsl ?? '', usl: sp.usl ?? '', in_spec: v != null && sp.lsl != null ? (v >= sp.lsl && v <= sp.usl ? 1 : 0) : '', sample_group: r.sample || '', export_batch: batch }; }), ['measure_id', 'date', 'time', 'shift', 'line', 'product', 'attribute', 'value', 'unit', 'lsl', 'usl', 'in_spec', 'sample_group', 'export_batch']);
    sheet('fact_receiving', pick('recv').map((r) => ({ delivery_id: r.id, date: r.date, supplier: r.supplier, material: r.material, supplier_lot: r.lot || '', kg: M.num(r.kg) ?? '', temp_c: M.num(r.temp) ?? '', result: r.result, export_batch: batch })), ['delivery_id', 'date', 'supplier', 'material', 'supplier_lot', 'kg', 'temp_c', 'result', 'export_batch']);
    const today = M.today();
    sheet('fact_stock_snapshot', M.state.rows.stock.map((r) => ({ snapshot_id: today + '|' + r.id, snapshot_date: today, lot_id: r.id, lot: r.lot, product: r.product, made: r.made, best_before: M.bestBefore(r), days_left: M.bestBefore(r) ? M.daysBetween(today, M.bestBefore(r)) : '', cases: M.num(r.cases) ?? 0, location: r.location || '', status: r.status, export_batch: batch })), ['snapshot_id', 'snapshot_date', 'lot_id', 'lot', 'product', 'made', 'best_before', 'days_left', 'cases', 'location', 'status', 'export_batch']);
    const missed = M.missedChecks(M.state.rows.runs.filter((r) => isNew('runs', r)), M.state.rows.qa).map((x) => ({ missed_id: x.date + '|' + x.shift + '|' + x.line + '|' + x.check, date: x.date, shift: x.shift, line: x.line, check_name: x.check, expected: x.expected, done: x.done, missed: x.missed, export_batch: batch }));
    sheet('fact_missed_checks', missed, ['missed_id', 'date', 'shift', 'line', 'check_name', 'expected', 'done', 'missed', 'export_batch']);
    // dimensions: always complete, replace on refresh
    const dates = new Set(); M.TABLE_KEYS.forEach((k) => M.state.rows[k].forEach((r) => { if (r.date) dates.add(r.date); if (r.made) dates.add(r.made); }));
    const ds = [...dates].sort(); const dimDate = [];
    if (ds.length) for (let d = ds[0]; d <= ds[ds.length - 1]; d = M.addDays(d, 1)) { const x = new Date(d + 'T12:00:00'); dimDate.push({ date: d, year: x.getFullYear(), month: x.getMonth() + 1, month_name: x.toLocaleString('en-CA', { month: 'short' }), iso_week: isoWeek(x), weekday: x.toLocaleString('en-CA', { weekday: 'short' }), weekday_no: (x.getDay() + 6) % 7 + 1 }); }
    sheet('dim_date', dimDate, ['date', 'year', 'month', 'month_name', 'iso_week', 'weekday', 'weekday_no']);
    sheet('dim_line', S.lines.map((l, i) => ({ line: l, sort: i + 1 })), ['line', 'sort']);
    sheet('dim_shift', S.shifts.map((l, i) => ({ shift: l, sort: i + 1 })), ['shift', 'sort']);
    sheet('dim_product', S.products.map((p) => ({ product: p.name, line: p.line, label_g: p.label_g, case_packs: p.case_packs, shelf_days: p.shelf_days, cost_per_kg: p.cost_kg })), ['product', 'line', 'label_g', 'case_packs', 'shelf_days', 'cost_per_kg']);
    sheet('dim_qa_check', S.checks.map((c) => ({ check_name: c.name, unit: c.unit, min: c.min, max: c.max, per_shift: c.perShift })), ['check_name', 'unit', 'min', 'max', 'per_shift']);
    sheet('dim_qc_spec', S.specs.map((p) => ({ spec_key: p.product + '|' + p.attr, product: p.product, attribute: p.attr, unit: p.unit, target: p.target, lsl: p.lsl, usl: p.usl })), ['spec_key', 'product', 'attribute', 'unit', 'target', 'lsl', 'usl']);
    sheet('dim_reason', [...S.wasteReasons.map((r) => ({ type: 'Waste', reason: r })), ...S.downReasons.map((r) => ({ type: 'Downtime', reason: r }))], ['type', 'reason']);
    sheet('dim_targets', Object.entries(S.targets).map(([k, v]) => ({ target: k, value: v })), ['target', 'value']);
    const readme = [['Meat Plant Floor Toolkit: Power BI pack'], ['Exported', batch], [onlyNew ? 'Facts hold only rows not exported before (append these files).' : 'Facts hold every row.'], [''],
      ['How to append'], ['1. Save every pack into one folder, e.g. Documents\\PlantData\\PowerBI.'], ['2. Power BI Desktop > Get data > Folder > pick the folder > Combine and transform.'], ['3. For each fact_ sheet, keep that sheet only, then Remove duplicates on its id column (run_id, waste_id, stop_id, ...).'], ['4. For dim_ sheets, load only the newest file (sort by Date modified, keep the first) so lookups are never doubled.'], ['5. Relationships: every fact date -> dim_date[date]; line -> dim_line; shift -> dim_shift; product -> dim_product; check_name -> dim_qa_check; fact_qc_measurements product|attribute -> dim_qc_spec[spec_key].'], ['6. Measures to start with are in the DAX file the toolkit downloads next to this pack.'], [''], ['Sheets and rows']].concat(Object.entries(counts).map(([k, v]) => [k, v]));
    const ws = XLSX.utils.aoa_to_sheet(readme); XLSX.utils.book_append_sheet(wb, ws, 'README'); wb.SheetNames.unshift(wb.SheetNames.pop());
    return { wb, counts };
  };
  M.markExported = function () { for (const k of M.TABLE_KEYS) { M.state.exported[k] = M.state.exported[k] || {}; for (const r of M.state.rows[k]) M.state.exported[k][r.id] = 1; } M.save(); };
  function isoWeek(d) { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y) / 86400000 + 1) / 7); }
  M.DAX = `// Starter measures for the Meat Plant Floor Toolkit Power BI pack.
// Paste each one into New measure. Table names match the sheet names.
Meat In (kg) = SUM(fact_production[input_kg])
Label Weight Out (kg) = SUM(fact_production[label_kg])
Yield % = DIVIDE([Label Weight Out (kg)], [Meat In (kg)])
Giveaway (kg) = SUM(fact_production[giveaway_kg])
Giveaway % = DIVIDE([Giveaway (kg)], [Label Weight Out (kg)])
Giveaway Cost = SUM(fact_production[giveaway_cost])
Waste (kg) = SUM(fact_waste[kg])
Waste % = DIVIDE([Waste (kg)], [Meat In (kg)])
Unaccounted (kg) = [Meat In (kg)] - SUM(fact_production[packed_kg]) - [Waste (kg)]
Planned Minutes = SUM(fact_production[planned_min])
Downtime Minutes = SUM(fact_downtime[minutes])
Downtime % = DIVIDE([Downtime Minutes], [Planned Minutes])
Availability % = 1 - [Downtime %]
Checks Done = COUNTROWS(fact_qa_checks)
Checks Missed = SUM(fact_missed_checks[missed])
Check Completion % = DIVIDE([Checks Done], [Checks Done] + [Checks Missed])
Out Of Limit = CALCULATE(COUNTROWS(fact_qa_checks), fact_qa_checks[result] = "Fail")
Open Corrective Actions = CALCULATE(COUNTROWS(fact_qa_checks), fact_qa_checks[result] = "Fail", fact_qa_checks[action_recorded] = 0)
QC In Spec % = AVERAGE(fact_qc_measurements[in_spec])
Latest Snapshot = MAX(fact_stock_snapshot[snapshot_date])
Cases On Hand = CALCULATE(SUM(fact_stock_snapshot[cases]), fact_stock_snapshot[status] <> "Shipped", fact_stock_snapshot[snapshot_date] = [Latest Snapshot])
Cases Expiring 10d = CALCULATE([Cases On Hand], fact_stock_snapshot[days_left] <= 10)
`;

  /* ---------- missed checks: what was due on each run shift and what was done ---------- */
  M.missedChecks = function (runs, qa) {
    const done = new Map();
    for (const q of qa) { const key = q.date + '|' + q.shift + '|' + q.line + '|' + q.check; done.set(key, (done.get(key) || 0) + 1); }
    const seen = new Set(); const out = [];
    for (const r of runs) {
      const base = r.date + '|' + r.shift + '|' + r.line; if (seen.has(base)) continue; seen.add(base);
      for (const c of M.state.settings.checks) {
        const exp = +c.perShift || 0; if (!exp) continue;
        const d = done.get(base + '|' + c.name) || 0;
        out.push({ date: r.date, shift: r.shift, line: r.line, check: c.name, expected: exp, done: Math.min(d, exp), missed: Math.max(0, exp - d) });
      }
    }
    return out;
  };

  /* ---------- backup file (all data + photos) ---------- */
  const blobToDataURL = (b) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
  M.backupObject = async function () {
    const photos = {};
    for (const id of await M.photoKeys()) { const b = await M.photoGet(id); if (b) photos[id] = await blobToDataURL(b); }
    return { app: 'meat-plant-toolkit', version: 1, saved: new Date().toISOString(), settings: M.state.settings, rows: M.state.rows, photos };
  };
  M.applyBackup = async function (obj, merge) {
    if (!obj || obj.app !== 'meat-plant-toolkit') throw new Error('This file is not a Meat Plant Floor Toolkit backup.');
    if (!merge) { M.state.settings = Object.assign(M.defaultSettings(), obj.settings || {}); M.TABLE_KEYS.forEach((k) => (M.state.rows[k] = [])); }
    let added = 0;
    for (const k of M.TABLE_KEYS) {
      const have = new Set(M.state.rows[k].map((r) => r.id));
      for (const r of (obj.rows && obj.rows[k]) || []) if (!have.has(r.id)) { M.state.rows[k].push(r); added++; }
    }
    for (const [id, url] of Object.entries(obj.photos || {})) { const b = await (await fetch(url)).blob(); await M.photoSet(id, b); }
    M.state.demo = false; M.save(); return added;
  };

  /* ---------- keep a file on disk in step (Chrome and Edge on computers) ---------- */
  M.fsSupported = 'showSaveFilePicker' in window;
  M.linked = null;
  M.linkFile = async function () {
    const h = await window.showSaveFilePicker({ suggestedName: 'plant-data.json', types: [{ description: 'Toolkit data', accept: { 'application/json': ['.json'] } }] });
    M.linked = h; await M.kvSet('fileHandle', h); await M.writeLinkedFile(true); return h.name;
  };
  M.restoreLink = async function () { try { const h = await M.kvGet('fileHandle'); if (h) M.linked = h; } catch (e) { /* not supported */ } };
  M.unlinkFile = async function () { M.linked = null; await M.kvSet('fileHandle', null); };
  M.linkNeedsPermission = async function () { if (!M.linked || !M.linked.queryPermission) return false; return (await M.linked.queryPermission({ mode: 'readwrite' })) !== 'granted'; };
  M.regrant = async function () { return M.linked && (await M.linked.requestPermission({ mode: 'readwrite' })) === 'granted'; };
  let writing = false, again = false;
  M.writeLinkedFile = async function (force) {
    if (!M.linked) return; if (writing) { again = true; return; }
    if (!force && (await M.linkNeedsPermission())) return;
    writing = true;
    try { const w = await M.linked.createWritable(); await w.write(JSON.stringify(await M.backupObject())); await w.close(); M.lastWrite = new Date(); if (M.onLinkedWrite) M.onLinkedWrite(); }
    catch (e) { console.warn('Could not write the linked file', e); }
    writing = false; if (again) { again = false; M.writeLinkedFile(); }
  };
})(window.MPT);
