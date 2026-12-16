// Essays published on this site, at /writing/<slug>. The feeds on /writing cover
// everything published elsewhere.

export interface Article {
  slug: string;
  title: string;
  standfirst: string;
  summary: string;
  date: string;
  iso: string;
  book: { title: string; href: string };
}

export const articles: Article[] = [
  {
    slug: 'executable-specs-lean',
    title: 'A spec you can run',
    standfirst:
      'Agents now write code faster than anyone can review it. Move the trust out of the diff and into a specification small enough to read, precise enough to run, and formal enough to prove things about — one artefact, written in Lean 4.',
    summary:
      'On executable specifications in Lean 4: one artefact that runs as a reference model, tests the implementation and carries the theorems — with a sort, Harel statecharts and Hoare logic as examples, and an honest list of what it does not give you.',
    date: '16 December 2026',
    iso: '2026-12-16',
    book: { title: 'Lean 4, Rust and Agents', href: 'https://leanpub.com/lean4rustandagents' },
  },
  {
    slug: 'lean-verifiable-agents',
    title: 'The LLM proposes. Lean decides.',
    standfirst:
      'Agents that remember make hallucinations permanent. Lean 4 gives them a small, fixed checker between the model and the memory — and a precise account of what it does and does not guarantee.',
    summary:
      'On Lean 4 and verifiable agents: certified memory, kernel-checked reasoning with λProlog, typed database access, and what a proof can and cannot promise.',
    date: '29 October 2026',
    iso: '2026-10-29',
    book: { title: 'Bulletproof Knowledge', href: 'https://leanpub.com/bulletproofknowledge-aiagents' },
  },
];

export const article = (slug: string) => articles.find((a) => a.slug === slug)!;
