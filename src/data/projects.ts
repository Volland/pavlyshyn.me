export interface Tool {
  name: string;
  slug: string;
  tagline: string;
  body: string;
  docs: string;
  repo: string;
  marketplace: string;
  plate: 'factum' | 'lpg' | 'causal' | 'vertepnyk';
}

export const thesis = {
  headline: 'Draw the model. Ship the text.',
  body: `Four visual editors, one conviction. You model visually because a
  diagram is how a person understands structure — and then you commit plain,
  schema-validated JSON, because text is what diffs, merges, reviews and
  generates. The picture is a projection you can throw away and redraw. The
  model is the asset.`,
};

export const tools: Tool[] = [
  {
    name: 'Factum ORM',
    slug: 'factum-orm',
    tagline: 'Conceptual schemas in ORM 2 — drawn, verbalized, and checked.',
    body: `Object-Role Modeling describes a domain as elementary facts — *Person works
    for Company* — instead of tables or classes. Because those facts are
    attribute-free, every constraint is explicit and the whole model reads back as
    plain English sentences a domain expert can confirm or reject. Draw the schema,
    read the FORML verbalization, validate it, then map it to a relational **or** a
    property graph schema. In the spirit of NORMA, but native to VS Code.`,
    docs: 'https://www.factum-orm.com/',
    repo: 'https://github.com/Volland/factum-orm',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=pavlyshyn.factum-orm',
    plate: 'factum',
  },
  {
    name: 'LPG Modeler',
    slug: 'lpg-modeler',
    tagline: 'Design a property graph once. Generate every schema from it.',
    body: `Author a Labeled Property Graph schema as text, view it as an ERD-like
    diagram, and generate the artifacts from that single model: LadybugDB DDL, Neo4j
    constraints, SHACL shapes, and an OWL ontology. One source of truth instead of
    four drifting ones. VS Code extension and CLI.`,
    docs: 'https://volland.github.io/lpg-modeler/',
    repo: 'https://github.com/Volland/lpg-modeler',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=pavlyshyn.lpg-modeler',
    plate: 'lpg',
  },
  {
    name: 'Causal Canvas',
    slug: 'causal-canvas',
    tagline: 'Causal models that tell you when you are wrong.',
    body: `A visual editor for causal models whose real output is a plain,
    schema-validated JSON file — not a picture. It also knows what a causal model
    *means*: it will tell you when you are adjusting for a collider, when an
    instrument violates the exclusion restriction, and when your exposure has no
    path to your outcome at all.`,
    docs: 'https://causalcanvas.org',
    repo: 'https://github.com/Volland/causal-canvas',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=pavlyshyn.causal-canvas',
    plate: 'causal',
  },
  {
    name: 'Vertepnyk',
    slug: 'vertepnyk',
    tagline: 'Draw a statechart, then drive it with events — on the engine production runs.',
    body: `The visual designer and simulator for [Vertep](/projects/vertep) charts.
    Draw atomic, compound, parallel, final and history states in SCXML or Vertep
    YAML; every visual edit is a **minimal patch** to the file, so comments and
    formatting survive and diffs stay small. Validation and simulation run on
    Vertep's own WebAssembly interpreter: send events with payloads, watch the
    active configuration, travel back and forth through the run. In VS Code,
    Obsidian and a desktop app.`,
    docs: 'https://vertep.org/vertepnyk.html',
    repo: 'https://github.com/Volland/vertepnyk',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=pavlyshyn.vertepnyk-vscode',
    plate: 'vertepnyk',
  },
];

// Open-source products — each gets a small page at /projects/<slug>.
export interface Product {
  name: string;
  slug: string;
  tagline: string;
  summary: string;
  body: string[];
  points: { label: string; body: string }[];
  sample?: { caption: string; code: string };
  home: { label: string; href: string };
  links: { label: string; href: string }[];
  plate: 'oxigraph' | 'shacl' | 'typedgraph' | 'tiramemsu' | 'vertep';
  // 'memory' products form the Memory & agents line; the rest are graph tooling.
  group: 'memory' | 'tooling';
}

export const products: Product[] = [
  {
    name: 'OxigraphDB',
    slug: 'oxigraphdb',
    tagline: 'A graph database small enough to live where the agent lives.',
    summary:
      'An embeddable RDF / SPARQL graph database, built as the knowledge and memory layer for agentic AI running at the edge.',
    body: [
      `An agent that has to ask a cloud for its own memory does not really own it.
      OxigraphDB is an open-source, embeddable graph database for agentic AI at the
      edge: what the agent knows lives in a standards-based graph, next to the model,
      on the device.`,
      `RDF for the data, SPARQL for the questions, SHACL for the shape — so the memory
      is not a proprietary blob. It outlives the agent that wrote it, and any tool that
      speaks the standards can read it.`,
    ],
    points: [
      { label: 'Time travel', body: 'Queries over versioned graph state, so an agent can ask not only what is true, but what it knew at any point in time.' },
      { label: 'Datalog reasoning', body: 'A Datalog engine as a recursive reasoning layer: rule-based inference over the knowledge graph.' },
      { label: 'Edge first', body: 'Local-first, on-device agent memory with a lightweight footprint and no mandatory cloud dependency.' },
      { label: 'Standards, not formats', body: 'RDF, SPARQL and SHACL. Memory stays portable across agents, models and vendors.' },
    ],
    home: { label: 'Visit oxigraphdb.com', href: 'https://oxigraphdb.com' },
    links: [],
    plate: 'oxigraph',
    group: 'memory',
  },
  {
    name: 'TypedGraph',
    slug: 'typedgraph',
    tagline: 'A shared space for agents and humans.',
    summary:
      'Turns Markdown notes and code into a typed, validated knowledge graph that people and AI agents read and write together.',
    body: [
      `People keep what they know in notes and code. Agents keep it in a context
      window that is gone tomorrow. TypedGraph puts both in the same place: plain
      Markdown files in which every link is a typed, signed edge with properties — so
      a human reads a page and an agent queries a graph, and they are looking at the
      same thing.`,
      `The files stay the single source of truth. On top of them sit an openCypher
      query engine, vector search and GraphRAG, a CLI (tg) that validates the graph
      and flags drift between documentation and code, and an MCP server so Claude
      Code and other agents can use it as shared, institutional memory for a team.`,
    ],
    points: [
      { label: 'Typed, signed edges', body: 'Relationships carry a type, properties and a signature, written in plain Markdown syntax — validated against a schema.' },
      { label: 'Humans and agents, one graph', body: 'Works in Obsidian, VS Code and Cursor for people, and through an MCP server and the tg CLI for agents.' },
      { label: 'Query it', body: 'openCypher traversal, vector search and GraphRAG over the same files, with graph visualisation and query blocks inside notes.' },
      { label: 'Catches drift', body: 'Validation checks the graph against code and documentation, so shared context does not quietly go stale.' },
    ],
    home: { label: 'Visit typedgraph.org', href: 'https://typedgraph.org' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/obsigraph' },
      { label: 'VS Code extension', href: 'https://marketplace.visualstudio.com/items?itemName=pavlyshyn.typegraph-vscode' },
      { label: 'Obsidian plugin', href: 'https://community.obsidian.md/plugins/typed-graph' },
    ],
    plate: 'typedgraph',
    group: 'memory',
  },
  {
    name: 'Tiramemsu',
    slug: 'tiramemsu',
    tagline: 'Layered, never-forget memory for agents.',
    summary:
      'An embedded graph database on SQLite in which every fact has an id, so facts carry provenance and belief — and every change is kept with when it was made and when it was true.',
    body: [
      `A knowledge graph stores facts. An agent also has to say how sure it is, where it
      read something, what it concludes from it — and later, that it was wrong. Those
      are statements about statements. In Tiramemsu a fact is a row with its own id,
      and that id can be the subject of another statement: layers of provenance and
      belief, with no second data structure.`,
      `It is bitemporal — when the database believed something, and when it was true —
      and it never forgets: triggers inside the file reject deletes, so forgetting
      means retracting. SPARQL and openCypher share one store, and an MCP server
      hands the memory to Claude Code or any other client. One Rust library, one SQLite
      file, also running in the browser on WebAssembly.`,
    ],
    points: [
      { label: 'Layers', body: 'Provenance, confidence and beliefs stack to any depth. Retracting a fact retracts its layers; correcting it replays them.' },
      { label: 'Two clocks', body: 'Transaction time and valid time, with now, as_of, history and valid_at views — ask what the agent believed last Tuesday.' },
      { label: 'Never forgets', body: 'SQLite triggers reject DELETE and any second change to a row. Memory is corrected by superseding, never overwritten.' },
      { label: 'SPARQL and Cypher', body: 'One store, two query languages, one semantics. Metagraphs and named graphs are ordinary statements.' },
    ],
    home: { label: 'Visit tiramemsu.com', href: 'https://www.tiramemsu.com' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/tiramemsu' },
      { label: 'crates.io', href: 'https://crates.io/crates/tiramemsu' },
      { label: 'PyPI', href: 'https://pypi.org/project/tiramemsu/' },
    ],
    plate: 'tiramemsu',
    group: 'memory',
  },
  {
    name: 'Vertep',
    slug: 'vertep',
    tagline: 'Let a language model choose — but only among the moves your policy allows.',
    summary:
      'SCXML statecharts, durable virtual actors and AI agents in Rust. A model chooses only among the moves a chart offers, and every step is journaled before it happens, so any decision replays and explains itself without the model.',
    body: [
      `An AI agent is usually a loop around a prompt: its state is a transcript, it
      cannot be replayed, and its explanation is written afterwards by the same kind
      of system that gave the answer. That is a poor basis for a loan, a claim or a
      treatment request, where someone will later ask why.`,
      `Vertep puts the model at a choice point inside a statechart it does not
      control. At a decide state the chart offers only the moves enabled right now,
      and a model, a person or a rule picks one. Inputs, decisions and model results
      are journaled before they take effect, so a run replays with no model bound and
      reaches the same states — and the record says what was offered, who chose, and
      under which version of the rules.`,
      `The name is the vertep, the travelling puppet theatre of Ukrainian Christmas,
      whose puppets move only along slots cut in the stage floor. Whoever picks the
      next move can never cut a new slot.`,
    ],
    points: [
      { label: 'Bounded', body: 'A model cannot pick a move the chart does not offer — a theorem in the Lean model, not a prompt instruction.' },
      { label: 'Replayable', body: 'Every accepted input is journaled first. Replay the journal with no model bound and reach the same states.' },
      { label: 'Full SCXML', body: 'The W3C SCXML algorithm, checked against the W3C conformance suite. Write charts in SCXML, YAML or a Rust macro.' },
      { label: 'Durable actors', body: 'Virtual actors addressed by IRI, with transactional outboxes, durable timers, leased-shard clusters and federation across organisations.' },
      { label: 'Charts as RDF', body: 'Every chart projects losslessly to RDF with SHACL shapes; its version is the hash of its canonical form, and journals are queryable with SPARQL.' },
      { label: 'Proven in Lean', body: 'A Lean 4 model replays the Rust traces as an oracle; decider safety, grant enforcement and one writer per custody epoch are theorems.' },
    ],
    home: { label: 'Visit vertep.org', href: 'https://vertep.org' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/vertep' },
      { label: 'The book', href: 'https://leanpub.com/thegoatthatdontchooseaplay' },
      { label: 'Vertepnyk designer', href: '/projects#vertepnyk' },
      { label: 'crates.io', href: 'https://crates.io/crates/vertep' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@vertep/web' },
      { label: 'PyPI', href: 'https://pypi.org/project/vertep/' },
      { label: 'API docs', href: 'https://docs.rs/vertep' },
    ],
    plate: 'vertep',
    group: 'memory',
  },
  {
    name: 'shacl2cypher',
    slug: 'shacl2cypher',
    tagline: 'Validate a property graph with shapes, not hand-written queries.',
    summary:
      'Compiles W3C SHACL shapes into named, read-only Cypher that checks Neo4j, LadybugDB and FalkorDB and points at every broken rule.',
    body: [
      `SHACL is the W3C language for saying what a graph must look like — every
      Person has a name, works for at most one Company. shacl2cypher reads those
      shapes and compiles each constraint into a named, read-only Cypher query: one
      that lists the violations, and one that counts them.`,
      `It can run the queries itself against Neo4j 5, LadybugDB or FalkorDB and report
      what it finds as a table, JSON, JUnit or SARIF — so the same shapes that
      document a model can fail a CI build. A CLI in Rust, with Python and Node
      packages whose output is byte-identical to it.`,
    ],
    points: [
      { label: 'Read-only by construction', body: 'Neo4j queries run in a transaction that is always rolled back; LadybugDB files open read-only; FalkorDB uses GRAPH.RO_QUERY.' },
      { label: 'Most of SHACL Core', body: 'Cardinality, datatypes, ranges, patterns, sh:in, sh:closed, logical and qualified shapes, and property paths.' },
      { label: 'Deterministic output', body: 'A manifest with provenance and one structural rule id per constraint. Input order never changes a name or a query.' },
      { label: 'Tested against the standard', body: 'Conformance fixtures on all three engines, cross-checked with pySHACL, plus the W3C SHACL Core suite on Neo4j.' },
    ],
    sample: {
      caption: 'shacl2cypher validate shapes.ttl --ladybug graph.lbug --node-key id',
      code: `STATUS   SEVERITY   VIOLATIONS  RULE
failed   Violation           1  PersonShape.name.minCount
         - Person id=p3: Person needs a name
failed   Warning             1  PersonShape.name.pattern
failed   Violation           1  PersonShape.worksFor.maxCount

3 rules: 0 passed, 3 failed; 3 violations in 42 ms`,
    },
    home: { label: 'Read the documentation', href: 'https://volland.github.io/shacl2cypher/' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/shacl2cypher' },
      { label: 'SHACL on FalkorDB', href: 'https://volland.github.io/shacl2cypher/articles/falkordb.html' },
      { label: 'crates.io', href: 'https://crates.io/crates/shacl2cypher' },
      { label: 'PyPI', href: 'https://pypi.org/project/shacl2cypher/' },
      { label: 'npm', href: 'https://www.npmjs.com/package/shacl2cypher' },
    ],
    plate: 'shacl',
    group: 'tooling',
  },
];

// Verification in Lean 4: executable specifications, proof search and proven data
// layers. Each has its own site — most under lean4knowledge.com; there is no page here.
export type LeanGroup = 'specs' | 'proof' | 'data';

export interface LeanProject {
  name: string;
  tagline: string;
  body: string;
  group: LeanGroup;
  // A release number, or an honest status word (alpha, planning, preview).
  release?: string;
  home?: { label: string; href: string };
  links: { label: string; href: string }[];
}

export const leanHub = {
  name: 'Lean 4 Knowledge',
  href: 'https://lean4knowledge.com',
  tagline: 'Graph engineering meets formal reasoning.',
  body: `The home of this work: the libraries below, a free mini-book for most of them,
  short courses — Lean 4 for graph engineers, ELPI and higher-order reasoning — and
  articles on why an agent's knowledge should carry its own proof. From connected
  data to certified reasoning.`,
  links: [
    { label: 'Projects', href: 'https://lean4knowledge.com/projects/' },
    { label: 'Courses', href: 'https://lean4knowledge.com/learn/' },
    { label: 'Books', href: 'https://lean4knowledge.com/books/' },
  ],
};

export const leanGroups: { id: LeanGroup; label: string; note: string }[] = [
  {
    id: 'specs',
    label: 'Executable specifications',
    note: `A specification you can run is one you can test against, and one you can prove
    things about. Write the behaviour once, in Lean, small enough for a person to own —
    then let the implementation, often agent-written, answer to it through
    differential tests, certificates and proofs.`,
  },
  {
    id: 'proof',
    label: 'Logic, proof search and program verification',
    note: `Let logic search, let Lean check. λProlog finds the answer or the proof; the
    Lean kernel accepts it or it does not count. A bug in the search can only produce
    a rejected certificate, never a wrong answer.`,
  },
  {
    id: 'data',
    label: 'Proven memory and typed data',
    note: `The databases an agent remembers on, with the parts that matter checked by
    the compiler: a never-forget store with proven semantics, and clients in which an
    ill-typed query does not compile.`,
  },
];

export const lean: LeanProject[] = [
  // ─── Executable specifications ──────────────────────────────────────
  {
    name: 'hareL4',
    group: 'specs',
    tagline: 'Harel statecharts you can prove things about.',
    body: `A pure Lean 4 statechart library on W3C SCXML. The semantics is a
    declarative specification, written from the W3C prose as inductive relations; an
    executable interpreter that follows Appendix D is proven sound and complete
    against it. Every reachable configuration is legal and a step is deterministic;
    where the prose and Appendix D disagree, each variant is a named switch with a
    counterexample and a theorem. A total parser gives parse (print c) = c, and a
    checker turns properties of your own chart into kernel-checked theorems. Passes
    161 of 161 applicable W3C tests; the Lean model of Vertep is moving onto it.`,
    release: 'alpha',
    home: { label: 'harel4.lean4knowledge.com', href: 'https://harel4.lean4knowledge.com/' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/hareL4' },
      { label: 'Specs', href: 'https://github.com/Volland/hareL4/tree/main/openspec/specs' },
      { label: 'Vertep', href: '/projects/vertep' },
    ],
  },
  {
    name: 'The Spec Layer',
    group: 'specs',
    tagline: 'Lean 4 as the spec layer for agent-written Rust.',
    body: `Agents write Rust faster than people can review it, so trust moves out of
    the diff: a small Lean model that humans own and agents may not edit, an
    untrusted Rust implementation, and checkers that decide whether to believe it.
    Differential tests against an executable reference model, a proven sort
    checker, Charon and Aeneas proofs of the real Rust, and five gates — which stop
    all 26 planted attacks, from weakened theorems to forged translations.`,
    home: { label: 'The book', href: 'https://leanpub.com/lean4rustandagents' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/lean4-rust-and-agents-code' },
      { label: 'Lean listings', href: 'https://github.com/Volland/lean4-rust-and-agents-examples' },
    ],
  },
  {
    name: 'agent.lean',
    group: 'specs',
    tagline: 'A tiny, verifiable agent library in Lean 4 that compiles to C.',
    body: `The whole agent is one pure function from state and event to new state and
    effects, so it can be proved about, replayed exactly and embedded anywhere. Rules
    such as "send_payment only after confirm_user in the same turn" are theorems
    enforced by construction, not instructions in a prompt. Lean compiles to C, so
    the same agent runs on a Raspberry Pi, an iPhone or an Android phone — with
    Swift and Kotlin bindings and an in-process llama.cpp adapter.`,
    release: 'v0.1 preview',
    links: [{ label: 'Source', href: 'https://github.com/Volland/agent.lean' }],
  },
  {
    name: 'openspec-tg',
    group: 'specs',
    tagline: 'Specs that a pull request cannot quietly skip.',
    body: `An Archon workflow pack that ships OpenSpec changes to reviewed pull requests,
    with Typed Graph as the gate: it fails when a requirement has no implementing code,
    when a scenario has no verifying test, or when a link points at a requirement that
    does not exist. After the merge it checks the specs again and writes the change's
    intent into the graph, so the next agent that touches the code finds it.`,
    home: { label: 'volland.github.io/archon-openspec-tg', href: 'https://volland.github.io/archon-openspec-tg/' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/archon-openspec-tg' },
      { label: 'TypedGraph', href: '/projects/typedgraph' },
    ],
  },

  // ─── Logic, proof search and program verification ───────────────────
  {
    name: 'lean-elpi',
    group: 'proof',
    tagline: 'λProlog inside Lean 4, with proofs the kernel checks.',
    body: `A clean-room Lean 4 implementation of ELPI, the λProlog dialect behind
    Coq-Elpi. Write tactics, commands and proof search as logic programs, share types
    and functions with Lean in both directions (deriving Elpi, elpi_extern), and turn
    what a search finds into a certificate Lean's kernel accepts. Runs all 24 of
    ELPI's own performance programs; also ships as a standalone binary and as Python,
    Node.js and Rust packages over one native library. The engine under every book on
    the logic shelf.`,
    release: 'v0.4.3',
    home: { label: 'lean-elpi.lean4knowledge.com', href: 'https://lean-elpi.lean4knowledge.com/' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/lean-elpi' },
      { label: 'Mini-book', href: 'https://lean-elpi.lean4knowledge.com/book/' },
      { label: 'PyPI', href: 'https://pypi.org/project/leanelpi/' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@lean-elpi/leanelpi' },
      { label: 'crates.io', href: 'https://crates.io/crates/leanelpi' },
    ],
  },
  {
    name: 'LeanRDF',
    group: 'proof',
    tagline: 'RDF semantics you can prove.',
    body: `A native RDF 1.2 data model and the W3C semantics of RDF, RDFS, OWL 2 RL and
    EL, SPARQL 1.1 and SHACL Core, written as Lean definitions. Elpi saturates a graph
    and emits a certificate; a checker proven sound turns it into the theorem that the
    graph entails the answer. Where a certificate is not enough, the engine itself is
    proven: the SPARQL evaluator and the SHACL validator compute their semantics
    exactly. Passes the W3C SHACL Core suite 98 of 98 and RDFC-1.0 86 of 86; no sorry,
    no new axioms, no Mathlib.`,
    release: 'v0.14.1',
    home: { label: 'rdf-lean.lean4knowledge.com', href: 'https://rdf-lean.lean4knowledge.com/' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/rdf-lean' },
      { label: 'Mini-book', href: 'https://rdf-lean.lean4knowledge.com/book/' },
      { label: 'Examples', href: 'https://rdf-lean.lean4knowledge.com/examples/' },
    ],
  },
  {
    name: 'λHoare',
    group: 'proof',
    tagline: 'Hoare logic as clauses: run it, search it, prove it.',
    body: `Meta's Leanified Hoare Logic restated as λProlog clauses that run inside
    Lean 4 through lean-elpi. One relational definition interprets programs, searches
    for counterexamples and builds the proof terms for weakest preconditions, Hoare
    triples, verification conditions and big-step semantics — so the only creative
    input a proof needs is the loop invariants and contracts, from a person or an LLM.
    The same machinery then verifies safe Rust through Charon. ELPI does the work; the
    kernel checks every result. Early: the plan, the design and the mini-book come first.`,
    release: 'planning',
    home: { label: 'lhoare.lean4knowledge.com', href: 'https://lhoare.lean4knowledge.com/' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/lambda-hoare' },
      { label: 'Mini-book', href: 'https://lhoare.lean4knowledge.com/book/' },
      { label: 'Leanified Hoare Logic (Meta)', href: 'https://github.com/facebookresearch/leanified-hoare-logic' },
    ],
  },

  // ─── Proven memory and typed data ───────────────────────────────────
  {
    name: 'lean-tiramemsu',
    group: 'data',
    tagline: 'Tiramemsu, ported to Lean 4 with its core semantics proven.',
    body: `The never-forget memory, with its claims machine-checked. The value codec,
    the store state machine — never forget, idempotent assert, supersede replay,
    bitemporal views as log replay — and the query semantics, including joins and
    paths, are proven; no sorry, no user axioms, no native_decide, enforced by a
    policy checker in CI. The SPARQL and Cypher front ends are differential-tested
    against the Rust build, which reads and writes the same files.`,
    links: [
      { label: 'Source', href: 'https://github.com/Volland/lean-tiramemsu' },
      { label: 'Tiramemsu', href: '/projects/tiramemsu' },
    ],
  },
  {
    name: 'typedb-lean',
    group: 'data',
    tagline: 'A TypeDB 3 client where a write in a read transaction does not compile.',
    body: `Read, write and schema transactions are different types; typeql! escapes
    every interpolated value, so user data cannot change a query's structure. A
    lightweight ORM (deriving Entity, deriving Relation), versioned migrations, and
    async runs through Std.Async — over the official C driver, and as fast as the
    Rust driver on scans and lookups.`,
    release: 'v0.1.0',
    home: { label: 'volland.github.io/typedb-lean', href: 'https://volland.github.io/typedb-lean/' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/typedb-lean' },
      { label: 'Mini-book', href: 'https://volland.github.io/typedb-lean/book/index.html' },
    ],
  },
  {
    name: 'ladybug-lean',
    group: 'data',
    tagline: 'Typed Cypher for LadybugDB, checked against your schema at compile time.',
    body: `Declare Lean structures as node and relationship tables; queries — written
    with a builder or as cypher% text — fail to compile on an unknown label, a wrong
    property type or a relationship whose endpoints do not match. NULL is in the
    types. The same program runs on the native database or on a pure in-memory graph
    in #eval, and a differential suite keeps the two in agreement.`,
    release: 'v0.1.0',
    home: { label: 'volland.github.io/ladybug-lean', href: 'https://volland.github.io/ladybug-lean/' },
    links: [
      { label: 'Source', href: 'https://github.com/Volland/ladybug-lean' },
      { label: 'Mini-book', href: 'https://volland.github.io/ladybug-lean/book.html' },
    ],
  },
];

// Companion code: every snippet in these books is cut from a repository, and every
// printed output is a golden file the build checks.
export const companions: { book: string; href: string; repo: string }[] = [
  { book: 'Bulletproof Knowledge', href: 'https://leanpub.com/bulletproofknowledge-aiagents', repo: 'https://github.com/Volland/bulletproof-knowledge' },
  { book: 'The Little Leaner', href: 'https://leanpub.com/littleleaner', repo: 'https://github.com/Volland/little-leaner' },
  { book: 'The Little Elpier', href: 'https://little-elpier.org/', repo: 'https://github.com/Volland/little-elpier' },
  { book: 'Logic for Agents', href: 'https://leanpub.com/logic4agenticai', repo: 'https://github.com/Volland/logic-for-agents' },
  { book: 'Lean 4, Rust and Agents', href: 'https://leanpub.com/lean4rustandagents', repo: 'https://github.com/Volland/lean4-rust-and-agents-code' },
  { book: 'Shared Memory for Agentic Coding', href: 'https://leanpub.com/sharedmemory', repo: 'https://github.com/Volland/shared-memory-examples' },
];

export interface Research {
  name: string;
  stars?: number;
  href: string;
  body: string;
  links?: { label: string; href: string }[];
}

export const research: Research[] = [
  {
    name: 'agentic-memory',
    stars: 11,
    href: 'https://github.com/Volland/agentic-memory',
    body: 'Multi-layered memory architectures for agents — episodic, semantic, procedural.',
  },
  {
    name: 'ladybug-rag',
    stars: 9,
    href: 'https://github.com/Volland/ladybug-rag',
    body: 'Reference implementation of Hybrid Graph RAG with LadybugDB, in Python.',
  },
  {
    name: 'ladybug-rag-rs',
    stars: 5,
    href: 'https://github.com/Volland/ladybug-rag-rs',
    body: 'Four retrieval modes in one query — vector search, graph traversal, PageRank and community detection. +109% on multi-hop questions against vector-only RAG.',
  },
];
