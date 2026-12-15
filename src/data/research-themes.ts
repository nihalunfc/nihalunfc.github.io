// N Prime research themes: the thesis-style "parts" that group the papers on /publications/ and the
// study pages on /n-prime/. A paper (src/content/publications/<id>.yaml) or a study page
// (src/content/nprime/<id>.md) joins a part through its `theme` field. Order here = order on the pages.
// To add a part: add an entry here and to THEME_IDS in src/content.config.ts.

export interface Theme {
  id: string;
  part: string;        // Roman numeral shown before the title; '' for project groups
  title: string;
  short: string;       // one line for the contents list
  intro: string;       // a short paragraph under the heading
  research: boolean;   // false = project group (start here, verification, tools); has no papers
}

export const THEMES: Theme[] = [
  {
    id: 'time', part: 'I', research: true,
    title: 'How much time is there? Time, entropy and records',
    short: 'Counting distinguishable instants; entropy-based time; the origin and direction of time',
    intro: 'The flagship question. Time is measured as the number of instants a system can tell apart: records give a linear count, counters a square root, and the primes a fixed fraction e^(γ−1). The companion work asks where the direction of time comes from, how the count transforms between observers, and where it stops working.',
  },
  {
    id: 'emergence', part: 'II', research: true,
    title: 'When is something emergent?',
    short: 'Onset sizes in units of information: hierarchies, the brain, learning and patterns',
    intro: 'Finite-size scaling read in units of information: a whole is called collective when it holds at least one nat that its shuffled parts do not. One nat is a convention; it fixes constants, not exponents. These papers give the onset sizes, apply the test level by level (magnets, networks, Turing patterns, molecules to organisms) and report the tests on real brain recordings, most of which it did not pass.',
  },
  {
    id: 'primes', part: 'III', research: true,
    title: 'Formulas for the primes and how the primes are spread',
    short: 'The fault atlas, primes in nature and engineering, prime gaps, Goldbach, Legendre, Mersenne',
    intro: 'Where N Prime began: every known prime formula drawn against the true primes and measured where it fails, then the primes as they are actually spread out: gaps from typical to record size, Goldbach partitions, Legendre’s conjecture and the Mersenne and Fermat heuristics, plus the places where nature and engineering really use primes.',
  },
  {
    id: 'zeros', part: 'IV', research: true,
    title: 'The Riemann zeros as data',
    short: 'Zero-spacing entropy, zeros in class numbers, zeros against real nuclei',
    intro: 'The zeros of the zeta function decide where the primes fall. These papers treat them as measured data: how much information sits in their spacings, how they show up in class numbers through the Selberg formula, and whether real nuclear spectra are a copy of them (they are not).',
  },
  {
    id: 'clay', part: 'V', research: true,
    title: 'Computations around five hard problems',
    short: 'Elliptic-curve statistics, Hodge classes on Fermat varieties, satisfiability thresholds, lattice gauge theory, model blow-ups',
    intro: 'Reproducible computations in the neighbourhood of five famous open problems. They are not attempts at the problems. Each paper reproduces known numerics, says what the data show and cannot show, and records where the usual heuristics break.',
  },
  {
    id: 'conjectures', part: 'VI', research: true,
    title: 'Open conjectures in number theory, by computation',
    short: 'abc, Erdős problems, Pillai, Lehmer, odd perfect numbers, Collatz',
    intro: 'Famous open problems pushed as far as exhaustive search allows, with pre-registered tests of the probabilistic models that are supposed to explain them. Failures of those models are reported as results.',
  },
  {
    id: 'indian', part: 'VII', research: true,
    title: 'The Indian tradition, from Brahmagupta to Bose',
    short: 'Chakravala, Mādhava, Ramanujan, Kaprekar, Bose and Saha',
    intro: 'Methods and questions from Indian mathematics and physics, re-examined with modern computation: why the chakravala is fast, Mādhava’s correction terms at every depth, Ramanujan’s open ends, Kaprekar’s routine in every base, and Bose–Einstein counting inside the integers.',
  },
  {
    id: 'physics', part: 'VIII', research: true,
    title: 'Physics: cosmology, turbulence and “useless” mathematics',
    short: 'Dark energy against DESI, intermittency in turbulence, physical tests of pure mathematics',
    intro: 'Tests against real physical data: six dark-energy models against DESI, Pantheon+ and Planck, intermittency models against public turbulence simulations, and a search for physical meaning in mathematics with no known use.',
  },
  {
    id: 'negative', part: 'IX', research: true,
    title: 'Negative and null results',
    short: 'Every failed prediction, null search and unsupported hypothesis, in one place',
    intro: 'Negative and null results show where the methods stop. The register paper below collects every negative and null result of the study; the list after it points to the same failures inside each topical paper.',
  },
  {
    id: 'start', part: '', research: false,
    title: 'Start here: the project',
    short: 'Plain-language findings, proposal, progress reports, research log, survey and roadmap',
    intro: 'What N Prime is, what it has found, and how it has progressed, with every version kept.',
  },
  {
    id: 'verification', part: '', research: false,
    title: 'Verification and machine-checked proofs',
    short: 'Internal checks of every paper and Lean 4 proofs',
    intro: 'Every paper went through internal checks before it was archived: a second reading of its assumptions and proofs, and reruns of its numbers with separate code. These are not peer review. Some finite statements are machine-checked in Lean 4 with Mathlib.',
  },
  {
    id: 'atlas', part: '', research: false,
    title: 'The prime atlas: pictures, tools and data',
    short: 'Gallery, 3D lab, generator, tools and the catalogue of real uses of primes',
    intro: 'The visual side of N Prime: the gallery, new ways of seeing the primes, the 3D lab and the open tools for images, GIFs, video and wallpapers.',
  },
];

export const themeById = (id?: string) => THEMES.find((t) => t.id === id);
export const themeLabel = (t: Theme) => (t.part ? `Part ${t.part}. ${t.title}` : t.title);
