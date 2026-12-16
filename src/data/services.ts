export interface Offer {
  name: string;
  shape: string;
  body: string;
  fit: string[];
  deliverables: string[];
}

export const offers: Offer[] = [
  {
    name: 'Agentic memory architecture',
    deliverables: [
      'A memory architecture covering storage, retrieval and consolidation.',
      'A prioritised implementation plan with trade-offs and evaluation criteria.',
    ],
    shape: 'Design partner, ongoing',
    body: `Designing the memory an agent actually needs: episodic, semantic and
    procedural layers, the knowledge-graph substrate underneath them, and the
    extraction-consolidation pipeline that keeps the whole thing from rotting. Plus
    retrieval that does more than nearest-neighbour — graph traversal, PageRank and
    community detection fused into one query.`,
    fit: [
      'Your agent forgets things it was told last week.',
      'Retrieval returns plausible chunks and the agent still cannot answer multi-hop questions.',
      'You have a vector store and have started to suspect that is not a memory.',
    ],
  },
  {
    name: 'Executable specifications for agent-written code',
    deliverables: [
      'A small Lean 4 specification of your most critical component, owned by your team, that agents can read but not edit.',
      'A differential test harness and CI gates that check the implementation against it, with proofs where they pay for themselves.',
    ],
    shape: 'Project, with handover',
    body: `Coding agents write more code than anyone can review. Instead of longer
    reviews, move the trust into a spec: a short Lean model of what the component
    must do, run as a reference implementation and checked against the real code
    by differential tests, certificates and — for the parts that justify it — proofs
    of the actual Rust through Charon and Aeneas. Gates in CI keep the spec intact,
    reject unapproved axioms and stop an agent from weakening a theorem to make it
    pass. The method from Lean 4, Rust and Agents, fitted to your codebase.`,
    fit: [
      'Agents now write most of a component nobody can afford to get wrong.',
      'Your tests pass and you still do not trust the change.',
      'You want formal methods where they matter, without turning the team into a proof shop.',
    ],
  },
  {
    name: 'Provable agent behaviour',
    deliverables: [
      'Your agent’s workflow and policies modelled as a statechart with a formal semantics, and the properties that matter stated as theorems.',
      'A design for proof-carrying answers: certificates the agent must produce and a small verified checker that accepts or rejects them.',
    ],
    shape: 'Design partner or project',
    body: `For agents that will be asked why: lending, claims, compliance, anything
    regulated. The workflow becomes a Harel statechart with W3C SCXML semantics, so
    a model chooses only among the moves the chart offers and every run replays.
    Rules such as "no payment before the user confirms" become theorems rather than
    prompt instructions, and answers drawn from a knowledge graph carry a
    certificate a proven checker accepts — the model proposes, Lean decides. Built on
    hareL4, Vertep, lean-elpi and LeanRDF.`,
    fit: [
      'An auditor or regulator will ask why your agent did what it did.',
      'Your guardrails are prompts, and you need them to be guarantees.',
      'Hallucinated facts reaching memory or a customer would be expensive.',
    ],
  },
  {
    name: 'Lean 4 & formal verification training',
    deliverables: [
      'A course for working engineers: dependent types, propositions as types, specifications, proofs and certificate checking in Lean 4.',
      'Exercises on your own domain — a state machine, a data model or a protocol of yours, specified and checked by the end.',
    ],
    shape: 'Multi-day, on-site or remote',
    body: `Lean 4 for engineers who ship software, not for mathematicians: how to
    write a specification you can run, when a test is enough and when to prove,
    how λProlog searches while the Lean kernel checks, and Hoare-style reasoning
    about imperative code. Taught from The Little Leaner, Logic for Agents and the
    courses at lean4knowledge.com, around your team’s real systems.`,
    fit: [
      'Your team wants to adopt formal verification and does not know where to start.',
      'You are evaluating Lean, and want an honest account of what it costs and what it buys.',
      'Your engineers write Rust or TypeScript and have never written a proof.',
    ],
  },
  {
    name: 'Fractional architect',
    deliverables: [
      'Senior architecture ownership for your agent and data platform, on a regular cadence.',
      'Decision records, design reviews and mentoring that stay with the team after I leave.',
    ],
    shape: 'Ongoing, part-time',
    body: `Principal-level architecture without a full-time principal hire. A fixed
    rhythm of design reviews, architecture decisions and pairing with your tech leads,
    for teams building agents, knowledge graphs or memory-heavy products who need
    someone who has made these calls before — and written down why.`,
    fit: [
      'You are building agents and nobody on the team has designed agent memory before.',
      'Your tech leads are strong, but architecture decisions keep getting made by default.',
      'You need principal-level judgement now, ahead of a principal-level hire.',
    ],
  },
  {
    name: 'Agent identity & trust',
    deliverables: [
      'An identity and trust model for your agents and their integrations.',
      'Protocol recommendations, trust boundaries and an implementation plan.',
    ],
    shape: 'Project or advisory',
    body: `Identity for agents, and trust between them. DID methods — did:web,
    did:webvh, did:webs — KERI, verifiable credentials, GLEIF vLEI, agent reputation
    and trust registry design. Built from founding-engineer work on a production SSI
    platform, including a COVID verifiable-credentials system taken from zero to a
    live airport integration in four weeks.`,
    fit: [
      'Your agents need to prove who they are to something that is not your own backend.',
      'You are designing a trust registry and want to know what breaks at scale.',
      'Someone said "just use OAuth" and you suspect that answer is incomplete.',
    ],
  },
  {
    name: 'Architecture review',
    deliverables: [
      'A written assessment of strengths, risks and architectural trade-offs.',
      'Prioritised recommendations and a walkthrough with your team.',
    ],
    shape: 'Time-boxed, written findings',
    body: `A senior read of an existing system, ending in a written document you can
    hand to your board or your team — what is sound, what will hurt, what to do
    first. Frequently the cheapest way to find out whether you need anything else on
    this page.`,
    fit: [
      'A system works but nobody can say why, or what happens next.',
      'You are about to commit to a data architecture you cannot easily undo.',
      'You need an outside opinion your team will actually respect.',
    ],
  },
  {
    name: 'Workshops & training',
    deliverables: [
      'Team sessions on agent architecture, knowledge graphs and local-first AI.',
      'Exercises and reference material tied to your team’s engineering questions.',
    ],
    shape: 'Multi-day, on-site or remote',
    body: `Teaching engineering teams the material behind the books: agent
    architecture, knowledge graphs as agent memory, and local-first and edge AI.
    Built around your team's real systems and decisions rather than assembled for a
    conference slot.`,
    fit: [
      'Your team is shipping agents by pattern-matching on blog posts.',
      'You want a shared vocabulary before a big architectural decision, not after.',
      'You would rather your engineers learned this from someone who has shipped it.',
    ],
  },
];

export const howItWorks = [
  'A short call to work out what you actually need — often not what the enquiry said.',
  'A written proposal with scope, shape and price.',
  'The work, with whatever cadence of contact suits you.',
];
