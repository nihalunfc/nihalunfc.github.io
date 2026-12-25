// Citation text for entries of the `publications` collection (src/content/publications/*.yaml):
// APA 7 and BibTeX, built from the entry's fields so the Publications page and each paper page agree.
export interface Pub {
  title: string;
  authors: { name: string; family: string; given: string; affiliation?: string; orcid?: string }[];
  status: string; type: string; version?: string; date: Date; published?: Date;
  doi?: string; zenodo?: string; arxiv?: string; journal?: string; pdf?: string; license: string; keywords: string[];
}
export const SITE = 'https://nihalsulaiman.com';
const initials = (given: string) => given.split(/[\s-]+/).filter(Boolean).map((g) => g[0].toUpperCase() + '.').join(' ');
const apaName = (a: Pub['authors'][number]) => `${a.family}, ${initials(a.given)}`;
function apaAuthors(list: Pub['authors']) {
  const n = list.map(apaName);
  if (n.length === 1) return n[0];
  return n.slice(0, -1).join(', ') + ', & ' + n[n.length - 1];
}
export const year = (p: Pub) => (p.published ?? p.date).getUTCFullYear();
export const doiUrl = (doi: string) => `https://doi.org/${doi}`;
export function pdfUrl(p: Pub) { return p.pdf ? (p.pdf.startsWith('http') ? p.pdf : SITE + p.pdf) : undefined; }

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const plain = (s: string) => s.replace(/\^(\d+)/g, (_m, d: string) => [...d].map((c) => SUP[c]).join(''));
export function apa(p: Pub) {
  const ver = p.version ? ` (Version ${p.version})` : '';
  if (p.doi) return `${apaAuthors(p.authors)} (${year(p)}). ${plain(p.title)}${ver} [${p.type}]. Zenodo. ${doiUrl(p.doi)}`;
  if (p.arxiv) return `${apaAuthors(p.authors)} (${year(p)}). ${plain(p.title)}${ver} [${p.type}]. arXiv. https://arxiv.org/abs/${p.arxiv}`;
  const where = pdfUrl(p) ? ` ${pdfUrl(p)}` : '';
  return `${apaAuthors(p.authors)} (${year(p)}). ${plain(p.title)}${ver} [Preprint draft; DOI pending].${where}`;
}

const tex = (s: string) => s.replace(/([&%#_$])/g, '\\$1').replace(/–/g, '--').replace(/—/g, '---').replace(/\^(\d+)/g, '\\textsuperscript{$1}');
export function bibtex(p: Pub, key: string) {
  const f: [string, string][] = [
    ['author', p.authors.map((a) => `${a.family}, ${a.given}`).join(' and ')],
    ['title', `{${tex(p.title)}}`],
    ['year', String(year(p))],
  ];
  if (p.version) f.push(['version', p.version]);
  if (p.doi) { f.push(['publisher', 'Zenodo'], ['doi', p.doi], ['url', doiUrl(p.doi)]); }
  else if (p.arxiv) { f.push(['eprint', p.arxiv], ['archivePrefix', 'arXiv'], ['url', `https://arxiv.org/abs/${p.arxiv}`]); }
  else if (pdfUrl(p)) f.push(['url', pdfUrl(p)!]);
  f.push(['note', p.doi || p.arxiv ? p.type : `${p.type} draft, DOI pending`]);
  const w = Math.max(...f.map(([k]) => k.length));
  return `@misc{${key},\n${f.map(([k, v]) => `  ${k.padEnd(w)} = {${v}}`).join(',\n')}\n}`;
}
