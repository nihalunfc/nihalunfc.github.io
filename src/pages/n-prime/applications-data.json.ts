// Machine-readable copy of the N Prime applications catalogue (/n-prime/applications-data.json),
// for other studies to load. Built from src/content/primeapps/*.yaml.
import { getCollection } from 'astro:content';
export async function GET() {
  const sectors = (await getCollection('primeapps')).map((s) => s.data).sort((a, b) => a.order - b.order);
  const items = sectors.flatMap((s) => s.items.map((i) => ({ sector: s.sector, ...i })));
  const body = { title: 'N Prime: applications of prime numbers', author: 'Nihal Sulaiman', url: 'https://nihalsulaiman.com/n-prime/applications/', license: 'CC BY 4.0', generated: new Date().toISOString(), count: items.length, sectors: sectors.map((s) => ({ sector: s.sector, blurb: s.blurb, count: s.items.length })), items };
  return new Response(JSON.stringify(body, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
