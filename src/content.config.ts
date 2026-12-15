import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { FIELD_IDS, KIND_IDS } from './data/fields';

const field = z.enum(FIELD_IDS);   // one of the nine fields, see src/data/fields.ts
const kind = z.enum(KIND_IDS);     // bi | optimisation | tools | pipelines | ml
// Progress ticker parts. `added` marks a part added after the original plan.
// `state` says why an open part is open: running (in another study now), waiting (an outside step such as an
// arXiv endorser, specialist referees or a data release), limit (out of reach with public data and this
// project's hardware: the reason is the `note`), closed (settled without doing it, e.g. superseded).
// `note` is shown in the part list under the ticker.
const parts = z.array(z.object({ name: z.string(), done: z.boolean().default(false), added: z.coerce.date().optional(), state: z.enum(['running', 'waiting', 'limit', 'closed']).optional(), note: z.string().optional() })).default([]);

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Optional: a shorter <title> for search results (the page heading still uses `title`).
    seoTitle: z.string().optional(),
    // Optional FAQ: shown at the end of the post and sent to search engines as FAQPage data.
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['Business intelligence', 'Applied AI', 'Kaggle', 'Tools']),
    field: field.optional(),   // leave out for work meant for every sector; it shows as "Any sector"
    kind,
    parts,
    status: z.enum(['Live', 'Ongoing', 'Complete']),
    date: z.coerce.date(),
    order: z.number().default(50),
    featured: z.boolean().default(false),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    demo: z.string().optional(),   // the live dashboard or demo, shown as the first button under the title
    repo: z.string().optional(),   // the code, shown as the second button
    tags: z.array(z.string()).default([]),
    sectors: z.array(z.string()).default([]),       // who it's for, e.g. Hotels, Retail, Any business
    editions: z.array(z.object({ sector: z.string(), href: z.string().optional(), status: z.enum(['Live', 'In progress', 'Planned']) })).default([]),
    limitations: z.array(z.string()).default([]),
    roadmap: z.array(z.string()).default([]),
    updated: z.coerce.date().optional(),
  }),
});

// Kaggle competitions: same fields as projects, shown only on /kaggle/ (moved out of projects 2026-12-11).
const kaggle = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kaggle' }),
  schema: projects.schema,
});

// Tools: one file per tool, written to read as general, with sector editions.
// The #UpdateLog rules (public/update-log-rules.md) say when to add or change one.
const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    field,
    kind,
    parts,
    group: z.enum(['Pricing and revenue', 'Forecasting and planning', 'People and scheduling', 'Operations', 'Reporting', 'Energy and cost', 'Personal']),
    status: z.enum(['Live', 'Beta', 'In progress', 'Planned']),
    order: z.number().default(50),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    sectors: z.array(z.string()).default(['Any business']),
    editions: z.array(z.object({ sector: z.string(), href: z.string().optional(), status: z.enum(['Live', 'In progress', 'Planned']) })).default([]),
    open: z.string().optional(),                     // main link to use the tool
    code: z.string().optional(),
    who: z.array(z.string()).default([]),            // who can use it
    where: z.array(z.string()).default([]),          // where it's used: sectors and situations
    howto: z.array(z.string()).default([]),          // steps to use it
    limitations: z.array(z.string()).default([]),
    roadmap: z.array(z.string()).default([]),
    selfhost: z.array(z.string()).default([]),       // what a server, database or warehouse adds for this tool
    method: z.array(z.string()).default([]),         // techniques and stack
  }),
});

// Courses: one file per course in src/content/courses/<id>.md. The course itself is a
// static site in public/learn/<id>/ (progress saved in the learner's browser).
const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['Live', 'In progress', 'Planned']),
    order: z.number().default(50),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    parts,
    href: z.string(),                                // where the course lives, e.g. /learn/etl-course/
    length: z.string(),                              // e.g. "7 weeks · 49 days · about 4 hours a day"
    level: z.string().default('Intermediate'),
    topics: z.array(z.string()).default([]),
    who: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    duration: z.string().optional(),                 // calendar length, e.g. "7 weeks" or "Self-paced, 3 to 4 weeks"
    hours: z.number().optional(),                    // total study time in hours, shown on the card
    lessons: z.number().optional(),                  // number of lessons or days (taken from the lessons collection when it has them)
    progressKey: z.string().optional(),              // localStorage key the course saves ticks under, so the card can show the learner's progress
    // Module names for the card's drop-down. Courses written in src/content/lessons/<id>/ number their lessons by `module`.
    modules: z.array(z.object({ name: z.string(), summary: z.string().optional(), size: z.string().optional() })).default([]),
  }),
});

// Lessons for courses that are written in this repo and built by Astro (rather than a static
// site in public/learn/<id>/). One file per lesson: src/content/lessons/<course>/<NN>-<slug>.md,
// served at /learn/<course>/lessons/<slug>/. `page: true` files are course pages at /learn/<course>/pages/<slug>/.
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    module: z.number().default(0),
    minutes: z.number().default(20),
    page: z.boolean().default(false),
    outcomes: z.array(z.string()).default([]),
    quiz: z.array(z.object({ q: z.string(), options: z.array(z.string()), answer: z.number(), why: z.string() })).default([]),
  }),
});

// Swarm: the flagship section. One file per swarm application in src/content/swarm/<id>.md;
// the live demo is a static page at public/swarm/<id>/ (or anywhere `demo` points).
const swarm = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/swarm' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    field: field.optional(),   // leave out for work that serves every field (shows as "Any field")
    // Which part of /swarm/ it sits in: applications of the engine, LLM agent crews, or the natural swarm study.
    track: z.enum(['applications', 'crews', 'nature']).default('applications'),
    parts,
    status: z.enum(['Live', 'In progress', 'Planned', 'Paused']),
    order: z.number().default(50),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    for: z.array(z.string()).default([]),       // who it's for, e.g. Canadian provincial governments
    roadmap: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    demo: z.string().optional(),      // a live demo in public/swarm/<id>/; without one, /swarm/<id>/ is built from the Markdown body
    code: z.string().optional(),      // where the demo's code lives (a GitHub repo or folder URL)
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    project: z.string().optional(),   // a related project id, e.g. warl-wildfire
  }),
});

// N Prime: nihal's research on prime-number formulas. One file per sub-page in src/content/nprime/<id>.md,
// served at /n-prime/<id>/ by src/pages/n-prime/[page].astro. The overview is src/pages/n-prime/index.astro.
// Thesis-style parts (src/data/research-themes.ts). Papers and study pages join a part via `theme`.
const THEME_IDS = ['time', 'emergence', 'primes', 'zeros', 'clay', 'conjectures', 'indian', 'physics', 'negative', 'start', 'verification', 'atlas'] as const;

const nprime = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/nprime' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['Live', 'In progress', 'Planned']),
    order: z.number().default(50),
    tier: z.enum(['selected', 'note']).default('note'), // 'selected' = one of the few papers put forward at the top of /publications/; 'note' = working paper or study note
    theme: z.enum(THEME_IDS).optional(), // part of the study this page belongs to (grouping on /n-prime/)
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    parts,
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    // Living documents (proposal, progress report): every version is kept, newest first.
    // `time` is when the version was issued; `pdf` and `html` are the files for that version.
    versions: z.array(z.object({
      version: z.string(),
      time: z.coerce.date(),
      pdf: z.string().optional(),
      html: z.string().optional(),
      changes: z.array(z.string()).default([]),
    })).default([]),
  }),
});

// N Prime applications catalogue: real-world uses of prime numbers, one YAML file per sector in
// src/content/primeapps/, shown on /n-prime/applications/ by src/components/PrimeApps.astro.
// Checked by scripts/check-prime-apps.py (schema, primality of every listed prime) and
// scripts/check-prime-app-links.py (sources resolve); both run in CI on pull requests.
const primeapps = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/primeapps' }),
  schema: z.object({
    sector: z.string(),
    order: z.number(),
    blurb: z.string(),
    items: z.array(z.object({
      name: z.string(),
      sub: z.string(),
      major: z.boolean().default(false),
      status: z.enum(['In use', 'Emerging', 'Legacy', 'Historical', 'Research']).default('In use'),
      what: z.string(),
      why: z.string(),
      primes: z.array(z.coerce.string()).default([]),
      src: z.array(z.object({ t: z.string(), u: z.string().url() })).min(1),
      tags: z.array(z.coerce.string()).default([]),
    })),
  }),
});

// Activity log, written by the #UpdateLog skill: one file per activity,
// src/content/log/YYYY-MM-DD-HHMM-slug.md, committed with its real time as the commit date.
const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({
    time: z.coerce.date(),
    title: z.string(),
    project: z.string(),
    status: z.enum(['started', 'progress', 'done', 'blocked', 'idea']).default('progress'),
    link: z.string().optional(),     // the page or demo to look at
    repo: z.string().optional(),     // the code: a GitHub repo, folder or file URL
    commit: z.string().optional(),   // the commit with the actual work, in any repo
    ref: z.string().optional(),      // id of the project or tool page this updates, e.g. tools/shift-scheduler, projects/bi-toolkit, courses/etl-course, swarm/grid-batteries
    tags: z.array(z.string()).default([]),
  }),
});

// Publications: nihal's papers, one YAML file each in src/content/publications/<id>.yaml, listed on
// /publications/ and shown as a citation card on the paper's own page (`page`, e.g. n-prime/paper).
// status: Draft = on this site only, DOI pending; Preprint = archived with a DOI (Zenodo) or on arXiv;
// Published = peer-reviewed journal version. In preparation = still being written (no files yet).
const publications = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.object({ name: z.string(), family: z.string(), given: z.string(), affiliation: z.string().optional(), orcid: z.string().optional() })).min(1),
    status: z.enum(['In preparation', 'Draft', 'Preprint', 'Published']),
    type: z.string().default('Preprint'),
    version: z.string().optional(),
    date: z.coerce.date(),               // when this version was issued
    published: z.coerce.date().optional(), // when the DOI record went live
    abstract: z.string(),
    keywords: z.array(z.string()).default([]),
    subjects: z.array(z.string()).default([]), // e.g. arXiv categories
    license: z.string().default('CC BY 4.0'),
    pdf: z.string().optional(),
    source: z.string().optional(),
    code: z.string().optional(),
    page: z.string().optional(),         // site page the paper belongs to, e.g. n-prime/paper
    doi: z.string().optional(),          // this version's DOI
    conceptDoi: z.string().optional(),   // the DOI for all versions
    zenodo: z.string().optional(),       // record URL
    arxiv: z.string().optional(),
    journal: z.string().optional(),
    note: z.string().optional(),
    bibkey: z.string(),
    order: z.number().default(50),
    pdfSha256: z.string().optional(),
    supersededBy: z.string().optional(), // id of the publication that now carries this draft's content (merged or absorbed)
    theme: z.enum(THEME_IDS).optional(), // thesis-style part on /publications/ and /n-prime/ (src/data/research-themes.ts)
    // Negative results are published on purpose. result: 'negative' = the headline finding is a failure;
    // 'null' = a search that found nothing; 'positive' (default) = a finding, possibly with failed tests,
    // which are listed in `negatives` (one plain sentence each) and shown on the card and in Part IX.
    result: z.enum(['positive', 'negative', 'null']).default('positive'),
    negatives: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, projects, kaggle, tools, courses, lessons, swarm, nprime, primeapps, publications, log };
