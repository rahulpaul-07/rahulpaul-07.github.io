// Every piece of text on the site lives here.
// Edit this file to update the portfolio; components only handle layout.

export const person = {
  name: "Rahul Paul",
  role: "Computer Science (Cyber Security) undergraduate",
  headline: "A product-minded engineer",
  summary:
    "I start from the person a product fails, decide what 'working' means before I build, and ship with the failure modes designed in. Seven projects shipped end to end, each with a number that says whether it works.",
  location: "Bengaluru, India",
  status: "Open to APM and engineering roles, 2027",
  email: "rpaul1b78@gmail.com",
  phone: "+91 91631 30524",
  links: {
    github: "https://github.com/rahulpaul-07",
    linkedin: "https://www.linkedin.com/in/rahul-paul-554225251",
    leetcode: "https://leetcode.com/u/rahul_paul07/",
  },
};

export const about = [
  "I'm a Computer Science (Cyber Security) student at MSRIT who learned mostly by building, and the habit that stuck is asking who a product is for and how it will fail them before writing code. That question decided the features of my best work: a reconciliation engine that explains every record it can't match, a DNS detector tuned to a false-positive budget so analysts can trust it, and an AppSec agent that has to prove a bug before it is allowed to report one.",
  "My engineering and security background is how I turn those decisions into things that run. I set the success metric first, wire it into CI so a regression fails the build, and publish the numbers, including the ones that don't flatter me. I'm looking for Associate Product Manager roles and software and security engineering roles: internships from January to June 2027, and full-time positions after I graduate in 2027.",
];

// The strip of headline numbers under the hero. `accent` is drawn in the accent colour.
export const stats = [
  { value: "7", accent: "", label: "projects shipped end to end, six with live demos" },
  { value: "0.85", accent: "", label: "address-fact recall in Saathi, up from 0.70" },
  { value: "407→21", accent: "", label: "false positives in DNSentinel, at the same recall" },
  { value: "6.8", accent: "×", label: "smaller on-device model at Samsung PRISM" },
];

// Rendered in the about section as the "at a glance" list
export const glance = [
  { k: "Available", v: "Internships Jan – Jun 2027, full-time 2027" },
  { k: "Last role", v: "Project Intern, Samsung PRISM" },
  { k: "Shipped", v: "7 projects, 6 with live demos" },
  { k: "Study", v: "B.E. CSE (Cyber Security), CGPA 9.52" },
  { k: "Writing", v: "Springer Nature book chapter, 2025" },
  { k: "Problem solving", v: "LeetCode Knight, top 6.13%" },
];

// The three ways of looking at a problem that the site is organised around
export type Lens = "product" | "engineering" | "security";
export const lenses: Record<Lens, { label: string; blurb: string; title: string; example: string }> = {
  product: {
    label: "Product",
    blurb: "Who is this for, what does success look like, and what are we trading away?",
    title: "Find the real problem.",
    example: "Saathi doesn't try to translate better. It makes sure the gate number survives the translation.",
  },
  engineering: {
    label: "Engineering",
    blurb: "Can it run fast, stay up when a dependency doesn't, and prove it in CI?",
    title: "Make it hold up.",
    example: "The reconciliation engine fails its own build if measured accuracy moves.",
  },
  security: {
    label: "Security",
    blurb: "How will it be attacked or misused, and what happens when it is wrong?",
    title: "Assume it will go wrong.",
    example: "DNSentinel's block rules expire after 24 hours, so one false positive can't take the network down.",
  },
};

// "How I build": each principle is backed by something I actually shipped
export const principles = [
  {
    title: "Start from the person it fails",
    body: "An alert nobody trusts gets ignored, and a block rule that never expires can take a network down. DNSentinel's key decisions were about the analyst and the admin, not the model.",
    proof: "407 → 21 false positives, same recall",
    project: "dnsentinel",
  },
  {
    title: "Define 'working' before building",
    body: "The reconciliation engine is graded against an answer key it never reads, and CI fails the build if measured accuracy moves. The metric came first; the matchers were built to it.",
    proof: "90.8% resolved at 100% accuracy",
    project: "recon",
  },
  {
    title: "Spend latency where users feel it",
    body: "A full course takes minutes to generate. Streaming it lesson by lesson puts the first output on screen in seconds, and a multi-provider router degrades the answer instead of failing it.",
    proof: "first output in seconds, not minutes",
    project: "courses",
  },
  {
    title: "Ship the bad numbers too",
    body: "Sentinel reports a range over three runs, including a false proof on the clean control. A metric that only ever goes up is a metric nobody can make decisions with.",
    proof: "60–80% strict recall, published as a range",
    project: "sentinel",
  },
  {
    title: "Put it in front of real users early",
    body: "A native Kannada speaker used Saathi live and found seven problems. The worst, a door number 57 reaching the rider as 507 with no warning, got a fix with tests that failed first, deployed the next day. The next live re-test still lost a number, and the README says so.",
    proof: "7 issues found, 4 fixed, 3 listed openly",
    project: "saathi",
  },
];

export const education = [
  {
    school: "MS Ramaiah Institute of Technology",
    detail: "B.E. Computer Science and Engineering (Cyber Security)",
    period: "2023 – 2027",
    score: "CGPA 9.52 / 10",
  },
  {
    school: "Bhavan's Gangabux Kanoria Vidyamandir, Kolkata",
    detail: "Class XII (AISSCE)",
    period: "2021 – 2022",
    score: "96.33%",
  },
];

export const experience = [
  {
    role: "Project Intern",
    org: "Samsung PRISM, Samsung R&D Institute India",
    period: "Dec 2025 – Jul 2026",
    summary: "The goal was a captioner that could run on the phone in someone's hand, so size and latency were the product requirements, not afterthoughts.",
    points: [
      "Took EmoCapNet from research prototype to an on-device build. Distilled a ViT + GPT-2 captioner into a TinyCLIP-ViT-8M + DistilGPT-2 student, then used quantization-aware training for INT8: 6.8x smaller at 146 MB and about 450 ms per caption on CPU, with KV-cache decoding written from scratch and an ONNX/TorchScript export path.",
      "Designed the model to be steered by a continuous valence-arousal-dominance (VAD) vector instead of discrete emotion labels, using cross-attention fusion and VAD-FiLM conditioning trained multi-task on an emotion-augmented Flickr30k corpus. Continuous control halved directional error against a discrete-label baseline.",
    ],
  },
];

// The EmoCapNet path from research model to phone, drawn as an animated pipeline
export const pipeline = [
  { id: "teacher", title: "Teacher", detail: "ViT + GPT-2 captioner" },
  { id: "distill", title: "Distil", detail: "soft-logit + feature losses" },
  { id: "student", title: "Student", detail: "TinyCLIP-ViT-8M + DistilGPT-2" },
  { id: "int8", title: "INT8", detail: "quantization-aware training" },
  { id: "device", title: "On-device", detail: "146 MB, ~450 ms on CPU" },
];

export type Project = {
  id: string; // used by the terminal: `open <id>`
  name: string;
  tagline: string;
  period?: string;
  lenses: Lens[];
  // case-study framing shown in the detail view
  problem: string;
  builtFor: string;
  decisions: string[];
  size: "lg" | "md" | "sm"; // width in the bento grid
  points: string[]; // engineering and security detail
  // `text` is the plain version (terminal, screen readers); the rest drives the count-up animation
  metric?: {
    text: string;
    label: string;
    before?: string;
    from?: number;
    to: number;
    decimals?: number;
    after?: string;
  };
  stack: string[];
  links: { label: string; href: string }[];
  image?: string; // path under public/
  diagram?: "recon";
};

export const projects: Project[] = [
  {
    id: "saathi",
    name: "Saathi",
    tagline: "Delivery directions across 10 Indian languages, with the address facts checked rather than trusted to translation",
    period: "Oct – Nov 2026",
    size: "lg",
    image: "/assets/saathi.jpg",
    lenses: ["product", "engineering", "security"],
    problem: "A fluent translation can still send a delivery rider to the wrong gate. Numbers and local address words are exactly what machine translation rewrites without anyone noticing: on 90 test turns, plain translation kept only 70% of the address facts.",
    builtFor: "Delivery riders and customers who don't share a language, offered to a delivery platform as a link with the order, not as a consumer app",
    decisions: [
      "Take the facts from what the customer said, not from the translation. Gate, floor, cross, main and landmark appear as large tiles, and the translated audio is only the backup, so the two channels fail independently.",
      "Never speak an unverified translation. Numbers and address words are held out of the translation and checked when they come back; if one is lost, the rider hears a short fact summary instead.",
      "Let the rider confirm or question each fact with one tap, and mark a fact that changes (\"gate 4, was gate 2\") instead of silently replacing it.",
      "Write down what isn't proven. A PRD with launch gates, a pilot experiment design, market sizing and a competitive analysis that names Google Translate's live conversation mode as the main threat. Rider interviews are the first gate before any pilot.",
    ],
    points: [
      "Each turn runs Gnani Prisma speech to text, IndicTrans2 translation on my own server, and Gnani Timbre text to speech. No hosted LLM. Median turn time 2.9 s and p95 4.0 s (n=20, one laptop GPU).",
      "Masking numbers and address words through translation, with a fact-summary fallback, raised address-fact recall from 0.70 to 0.85 on 90 turns. The speech service's character error rate is 0.067 on 100 real read-speech clips and 0.101 with street noise.",
      "On a held-out set of 50 synthetic clips across 10 languages, 23 came out with exactly the expected facts on the first pass. The guided demo only replays the 34 that pass after fixes, and the README says that too.",
      "Privacy and abuse by design: short-lived rooms, no accounts, no stored transcripts, a Content-Security-Policy on every response, a written threat model, and spending guards on the public mode.",
      "Playwright journey tests across 10 language pairs, failure-injection and load tests, and CI. All 90 ordered language pairs pass a stored-clip replay.",
    ],
    metric: { text: "0.70 → 0.85", before: "0.70 → ", from: 0.7, to: 0.85, decimals: 2, label: "address-fact recall, 90 turns" },
    stack: ["Python", "FastAPI", "IndicTrans2", "Gnani STT / TTS", "TypeScript", "Playwright", "Azure"],
    links: [
      { label: "Live app", href: "https://saathi.indiasouthcentral.cloudapp.azure.com/" },
      { label: "Product docs (PRD, pilot, competition)", href: "https://github.com/rahulpaul-07/saathi/tree/main/docs/product" },
      { label: "Demo video", href: "https://youtu.be/SPwJ9-t3WUc" },
      { label: "Source", href: "https://github.com/rahulpaul-07/saathi" },
    ],
  },
  {
    id: "recon",
    name: "Three-Way Reconciliation Engine",
    tagline: "Matches the order ledger, gateway report and bank statement, and explains every record it can't",
    period: "Aug – Sep 2026",
    size: "lg",
    diagram: "recon",
    lenses: ["product", "engineering"],
    problem: "Merchants get paid through three systems that never quite agree: their order ledger, the payment gateway's report and the bank statement. Finance teams reconcile them by hand, and the records that don't line up are where lost money hides.",
    builtFor: "Finance and operations teams at online merchants",
    decisions: [
      "Explain, don't just match. Every record the engine can't resolve lands in an exception report with its reason, so a person knows exactly what to chase.",
      "Accuracy before coverage. It resolves 90.8% of entities at 100% accuracy and hands the rest to a human instead of guessing.",
      "Resolve contested matches jointly, not greedily, so one early wrong match can't cascade into others.",
    ],
    points: [
      "Tiered deterministic matchers reconcile a merchant order ledger against a payment-gateway report and a bank statement. On the 141-entity benchmark, 90.8% of entities resolve at 100% accuracy across 14 defect classes, graded against a ground-truth answer key the engine never reads.",
      "Every unresolved record lands in a categorised exception report with its reason. Nothing is silently dropped.",
      "The Hungarian algorithm, written from scratch, resolves contested bank-to-settlement matches jointly instead of greedily, behind a verification gate that encodes paise-exact money, method-dependent MDR and T+1 working-day settlement.",
      "Sustains about 233K entities per second, flat from 141 to 5,022 entities. Guarded by 111 mutation-verified tests and a CI check that fails the build if measured accuracy moves.",
    ],
    metric: { text: "90.8%", to: 90.8, decimals: 1, after: "%", label: "resolved at 100% accuracy" },
    stack: ["Python", "FastAPI", "Hungarian algorithm", "pytest", "Mutation testing", "Render"],
    links: [
      { label: "Live app", href: "https://recon-engine-yjim.onrender.com" },
      { label: "Walkthrough video", href: "https://youtu.be/NjFKpmBX1Zk" },
      { label: "Source", href: "https://github.com/rahulpaul-07/Three-Way-Financial-Reconciliation-Engine" },
    ],
  },
  {
    id: "sentinel",
    name: "Sentinel",
    tagline: "An AppSec agent that has to prove every bug before it reports it",
    period: "Jun – Sep 2026",
    size: "md",
    lenses: ["security", "product", "engineering"],
    problem: "AI code scanners produce plausible-sounding findings, and many of them aren't real. Every false alarm costs a developer time and costs the tool their trust.",
    builtFor: "Developers and AppSec teams triaging vulnerability reports",
    decisions: [
      "Proof is the product. A finding is reported only if a generated exploit makes the accused line actually execute.",
      "Humans approve every change. Fixes apply only through an approval gate, after the proving exploit is replayed against them.",
      "Limit the agent's own blast radius with read-only, path-scoped tools, because a security tool is itself an attack surface.",
    ],
    points: [
      "An LLM proposes candidate vulnerabilities, and each one is tested by a generated exploit that must drive the real code in an ephemeral Docker sandbox (no network, 256 MB and 1 CPU, 20-second hard kill) while a line tracer records what ran. A finding counts only if the accused line executed.",
      "The agent's own blast radius is limited to read-only, path-scoped tools that reject directory escapes. Fixes apply only through a human approval gate, after the proving exploit is replayed against them.",
      "Measured on 5 vulnerability classes plus a clean control: strict recall 60–80% and precision 75–100% over three runs, with a false proof on the control in two of them, published with the results.",
    ],
    metric: { text: "60–80%", before: "60–", to: 80, after: "%", label: "strict recall, line-proven, 3 runs" },
    stack: ["Python", "Docker", "LiteLLM", "Python ast", "pytest", "GitHub Actions"],
    links: [
      { label: "Project page", href: "https://rahulpaul-07.github.io/Sentinel-Autonomous-AppSec-Agent/" },
      { label: "Source", href: "https://github.com/rahulpaul-07/Sentinel-Autonomous-AppSec-Agent" },
    ],
  },
  {
    id: "dnsentinel",
    name: "DNSentinel",
    tagline: "Real-time DNS threat detection with containment that can't wedge the network",
    period: "Apr – Jun 2026",
    size: "md",
    image: "/assets/dnsentinel.jpg",
    lenses: ["security", "product", "engineering"],
    problem: "A DNS threat detector is only useful if analysts trust its alerts and the network survives its mistakes. At the default threshold it raised 407 false positives, enough to bury the real threats.",
    builtFor: "SOC analysts and the admins who run the network",
    decisions: [
      "Make the false-positive budget the success metric, then trace the noise to its cause: the 0.5 threshold, not the features.",
      "Design for being wrong. Block and sinkhole rules expire after 24 hours, so one bad call can't wedge the network.",
      "Fail visibly. A liveness probe returns 503 when the database degrades instead of serving stale answers.",
    ],
    points: [
      "A FastAPI service with 21 REST endpoints and SSE streaming to a React analyst dashboard classifies DNS traffic for DGA, tunnelling and exfiltration with a 22-feature Random Forest + Isolation Forest ensemble.",
      "Traced 407 false positives to the default 0.5 decision threshold rather than the features, and recalibrated against an explicit false-positive budget: 407 to 21 at unchanged 100% recall on a family-stratified benchmark of 12,000 domains across 4 DGA families.",
      "Block and sinkhole rules auto-expire after 24 hours so a false positive can't wedge the network, and a liveness probe returns 503 when the database degrades.",
    ],
    metric: { text: "407 → 21", before: "407 → ", from: 407, to: 21, label: "false positives, same recall" },
    stack: ["Python", "FastAPI", "SQLAlchemy", "React", "scikit-learn", "SHAP", "Docker", "CodeQL"],
    links: [
      { label: "Live demo", href: "https://dns-sentinel.vercel.app" },
      { label: "Source", href: "https://github.com/rahulpaul-07/dns-sentinel" },
    ],
  },
  {
    id: "courses",
    name: "Smart Course Generator",
    tagline: "Generates full courses and streams them lesson by lesson",
    period: "May – Jun 2026",
    size: "md",
    image: "/assets/smart-course-generator.jpg",
    lenses: ["product", "engineering"],
    problem: "Generating a full course with an LLM takes minutes, and any single provider can rate-limit or go down halfway through. Users are left watching a spinner.",
    builtFor: "Learners who want a structured course on any topic",
    decisions: [
      "Stream lesson by lesson over SSE, so the first output appears in seconds instead of after the whole course is done.",
      "Route across three providers with circuit breakers, so an outage degrades the response instead of failing it.",
      "Build the quality gate with the feature: an LLM-as-judge eval harness and Playwright end-to-end tests in CI.",
    ],
    points: [
      "A multi-provider AI router (Gemini, then Groq, then OpenRouter) with per-provider circuit breakers, retry with backoff, timeouts and key rotation, so one upstream outage degrades the response instead of failing it.",
      "Courses stream lesson by lesson over SSE, so users see output in seconds instead of waiting on a long generation.",
      "Ten MongoDB collections with compound indexes chosen per access pattern and a TTL index bounding telemetry growth. Playwright end-to-end tests, autocannon load tests and an LLM-as-judge eval harness run in CI.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "SSE", "Zod", "Playwright"],
    links: [
      { label: "Live demo", href: "https://smart-course-generator.vercel.app" },
      { label: "Source", href: "https://github.com/rahulpaul-07/smart-course-generator" },
    ],
  },
  {
    id: "cube",
    name: "Rubik's Cube Studio",
    tagline: "Kociemba's two-phase solver, written from scratch, with webcam scanning",
    size: "md",
    image: "/assets/rubiks-cube-studio.jpg",
    lenses: ["engineering"],
    problem: "To solve a real cube, its state has to get into the computer, and a short solution has to be found quickly without freezing the page.",
    builtFor: "Cubers who want a short solution for the cube in their hand",
    decisions: [
      "Scan the cube with a webcam instead of entering colours by hand.",
      "Run the search in a Web Worker so the 3D view never stalls.",
      "Re-verify every solution with an independent engine, across 1,500+ random scrambles.",
    ],
    points: [
      "Cubie model, coordinate reduction, BFS-built pruning tables and IDA* search in TypeScript: about 20.6 moves on average and every cube within 26 moves across 1,500+ random scrambles, each re-verified by an independent engine.",
      "The 0.7-second table build and the search run in a Web Worker so the Three.js render loop never blocks.",
      "Found and fixed an unbounded rejection-sampling loop in scramble generation that was silently hanging CI up to the 6-hour job limit.",
    ],
    metric: { text: "~20.6", before: "~", to: 20.6, decimals: 1, label: "average moves, 1,500+ cubes" },
    stack: ["TypeScript", "Three.js", "Web Workers", "Vitest", "Playwright", "PWA"],
    links: [
      { label: "Live demo", href: "https://rubiks-cube-studio.vercel.app" },
      { label: "Source", href: "https://github.com/rahulpaul-07/rubiks-cube-studio" },
    ],
  },
  {
    id: "choke",
    name: "Autonomous Choke Controller",
    tagline: "Constrained MPC for a production choke on a flowing oil well",
    size: "sm",
    lenses: ["engineering"],
    problem: "On a naturally flowing oil well, the production choke has to be adjusted continuously to keep output up while staying inside safe operating limits.",
    builtFor: "Production operators, from the Honeywell Campus Connect brief",
    decisions: [
      "Treat operating limits as hard constraints in the controller, not as warnings after the fact.",
      "Ship it as an interactive simulator anyone can try in the browser.",
    ],
    points: [
      "A model predictive controller that adjusts a production choke on a naturally flowing well while respecting operating constraints.",
      "Built for the Honeywell Campus Connect hackathon round, with an interactive simulator deployed on Streamlit Cloud.",
    ],
    stack: ["Python", "Model predictive control", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://autonomous-choke-controller-v1.streamlit.app" },
      { label: "Source", href: "https://github.com/rahulpaul-07/autonomous-choke-controller" },
    ],
  },
];

export const moreRepos = [
  { name: "Rubiks-Cube-Solver", lang: "C++", desc: "IDA* with pattern-database heuristics on a bitboard; solves scrambles in under a second.", url: "https://github.com/rahulpaul-07/Rubiks-Cube-Solver" },
  { name: "multi-source-candidate-transformer", lang: "Python", desc: "Merges conflicting candidate data into one deduplicated profile with provenance on every field.", url: "https://github.com/rahulpaul-07/multi-source-candidate-transformer" },
  { name: "AI-Botnet-Traffic-Detection", lang: "Python", desc: "XGBoost/LightGBM on live Scapy captures, with a FastAPI + Streamlit dashboard and SHAP.", url: "https://github.com/rahulpaul-07/AI-Botnet-Traffic-Detection" },
  { name: "AI-Help-Extension", lang: "JavaScript", desc: "A Gemini tutor inside a CP platform that reads the problem and your code to give hints.", url: "https://github.com/rahulpaul-07/AI-Help-Extension" },
];

export const writing = [
  {
    title: "Applications of Quantum Computing for Internet of Things",
    venue: "Springer Nature, book chapter, pp. 79–121, 2025",
    desc: "A 43-page co-authored survey of 70+ papers across quantum ML, post-quantum cryptography and quantum sensing for IoT.",
    url: "https://link.springer.com/chapter/10.1007/978-981-95-6276-3_3",
  },
];

// Grouped by lens; the terminal prints the same object as a tree
export const skills: Record<string, string[]> = {
  product: ["Problem framing and scoping", "Success metrics and evaluation design", "Trade-off analysis (precision vs recall, size vs latency)", "Live user testing and iteration", "Technical writing (43-page Springer chapter)"],
  languages: ["C / C++", "Python", "TypeScript", "JavaScript", "SQL", "Bash"],
  engineering: ["FastAPI", "Node.js / Express", "React", "REST", "SSE", "SQLAlchemy", "MongoDB", "Docker", "GitHub Actions"],
  quality: ["pytest", "Jest", "Vitest", "Playwright", "autocannon", "Mutation testing", "LLM-as-judge evals"],
  "ml": ["PyTorch", "ViT / GPT-2", "Knowledge distillation", "INT8 quantization", "ONNX", "scikit-learn", "SHAP"],
  security: ["Threat detection", "Sandboxed execution", "AppSec and exploit validation", "CodeQL", "DNS and network traffic analysis"],
  foundations: ["Data structures & algorithms", "Object-oriented design", "Operating systems", "Computer networks", "DBMS"],
};

// How the toolkit section lays the skill groups out under each lens
export const toolkit: { lens: Lens; groups: string[] }[] = [
  { lens: "product", groups: ["product"] },
  { lens: "engineering", groups: ["languages", "engineering", "quality", "ml"] },
  { lens: "security", groups: ["security", "foundations"] },
];

export const credentials = [
  { issuer: "IBM", name: "Threat Intelligence & Hunting", url: "https://www.credly.com/badges/d973a340-5ddd-49d3-bda6-c90b5bc82f2b" },
  { issuer: "IBM", name: "Security Operations in Practice", url: "https://drive.google.com/file/d/1VPYKnCyhQOloXV3urAZihbwFMKYOWd4f/view" },
  { issuer: "Infosys Springboard", name: "Data Structures & Algorithms", url: "https://drive.google.com/file/d/1Ef33ABXVbxE5kVSE1aSBLS805-bxT-1o/view" },
  { issuer: "Kshitij, IIT Kharagpur", name: "Campus Ambassador", url: "https://drive.google.com/file/d/1JfqzSKolcQtHw-9cKlz9MjxJQ-6qsqJg/view" },
  { issuer: "LeetCode", name: "Knight, max rating 1858 (top 6.13%, 22 contests)", url: "https://leetcode.com/u/rahul_paul07/" },
];

// Rendered in the "Beyond the code" section
export const interests = [
  { id: "sport", title: "Sport", icon: "trophy", items: ["European football", "Cricket", "Tennis"] },
  { id: "world", title: "The world", icon: "earth", items: ["Geopolitics", "Politics", "Current affairs"] },
  { id: "intel", title: "Intelligence", icon: "radar", items: ["Intelligence operations", "Espionage history"] },
  { id: "humanities", title: "Humanities", icon: "library", items: ["History", "Art", "Culture"] },
];

export const music = {
  title: "Songs",
  tracks: 377, // update now and then; the player picks a random start within this range
  playlistId: "PLT18kL3REqq6xjF97Ib2gZGZao-T1128d",
  url: "https://www.youtube.com/playlist?list=PLT18kL3REqq6xjF97Ib2gZGZao-T1128d",
};

// Top navigation; the index is the keyboard shortcut
export const sections = [
  { id: "about", label: "about" },
  { id: "approach", label: "approach" },
  { id: "work", label: "work" },
  { id: "projects", label: "case studies" },
  { id: "skills", label: "toolkit" },
  { id: "interests", label: "interests" },
  { id: "contact", label: "contact" },
];
