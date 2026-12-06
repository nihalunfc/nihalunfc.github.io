// Spreadsheet copy of the N Prime applications catalogue (/n-prime/applications-data.csv).
import { getCollection } from 'astro:content';
export async function GET() {
  const sectors = (await getCollection('primeapps')).map((s) => s.data).sort((a, b) => a.order - b.order);
  const q = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = [['sector', 'sub_sector', 'name', 'major', 'status', 'what', 'why_primes', 'primes', 'sources', 'tags'].join(',')];
  for (const s of sectors) for (const i of s.items) rows.push([s.sector, i.sub, i.name, i.major ? 'yes' : 'no', i.status, i.what, i.why, i.primes.join('; '), i.src.map((x) => `${x.t} <${x.u}>`).join('; '), i.tags.join('; ')].map((v) => q(String(v))).join(','));
  return new Response('﻿' + rows.join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
