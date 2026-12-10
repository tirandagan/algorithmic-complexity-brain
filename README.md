# Algorithmic Complexity Brain

<p align="center">
  <img src="assets/template-brain/_attachments/infographics/course-map.svg" alt="CS 601 in four acts: 22 lectures, one story" width="100%"/>
</p>

**A study partner for Stevens CS 601 Algorithmic Complexity, for you and your
AI agent.** Open it in Obsidian to read each lecture as a story with pictures
that move, labs you can run, and practice that checks you. Ask Claude about it
and get answers grounded in the same notes: explanations, quizzes, proof
checks, and problem-set hints that stop short of the answer.

It follows the Fall 2026 course (Prof. Sandeep Bhatt) lecture by lecture, from
finite automata to interactive proofs, and Michael Sipser's *Introduction to
the Theory of Computation* (3rd edition), the course textbook.

> **Status:** maturity `market-ready`. The Brainstein audit scores it SSS+,
> and its 193 dated sources were verified fresh on 2026-12-10. All 22 lectures
> are in, including L20 to L22 (log space, NL = coNL, hierarchy theorems, BPP
> and interactive proofs), added on 2026-12-10. It
> coaches, it never solves: graded problem sets get hint ladders only, under
> the Stevens Graduate Student Code of Academic Integrity.

## What it does

- **Teaches every lecture as a story.** 22 lecture notes tell who asked the
  question, why it mattered, and how the original paper answered it, from
  McCulloch and Pitts (1943) and Turing (1936) to Cook (1971), Karp (1972),
  Savitch (1970), Immerman and Szelepcsényi (1988) and Shamir (1992), then give the definitions and theorems with Sipser's numbers
  and proofs folded until you want them.
- **Shows it.** 47 infographics, about half of them animated (an NFA's clones
  spawning and dying, a single tape simulating two, a Cook-Levin window
  sliding across a tableau, a prover caught lying by one random number), plus
  109 diagrams and a visual course map.
- **Lets you run it.** 16 browser labs: pumping-lemma games against an
  adversary, GNFA state elimination, CNF conversion with CYK, dovetailing, a
  quine builder, computation-history dominoes, the Cook-Levin tableau, NP
  reduction gadgets, approximation ratios, Savitch's recursion, a TQBF and
  geography arena, NL inductive counting, BPP amplification with a graph
  non-isomorphism protocol, and the sum-check protocol. Each lecture also links straight into the matching lab of
  [computation-theory-app](https://computation-theory-app.vercel.app).
- **Checks you.** 110 practice problems and 132 self-check questions with folded
  answers, 150 exam traps in a Misconception Catalog, two mock exams, and a
  24-question quiz on the last three lectures.
- **Coaches the problem sets without solving them.** One note per problem
  (PS1 to PS6, 24 problems): what it exercises, a ladder of hints you open one
  at a time, a parallel worked example, and a checklist of what a complete
  answer must contain.
- **Keeps the big picture.** A Complexity Class Zoo (what is proved and what is
  open), a Reduction Atlas (every reduction in the course, with the direction
  rule), and fifteen Proof Technique cards.

## Quick start

### Obsidian

1. Open Obsidian, choose **Open folder as vault**, and pick the
   `assets/template-brain` folder (not the repository root, so the brain's
   styling and graph colors load).
2. Open [`Start Here`](assets/template-brain/wiki/meta/Start%20Here.md), then
   the [Course Map](assets/template-brain/wiki/study/Course%20Map.md).

### Claude Code (recommended)

Run these inside Claude Code:

```text
/plugin marketplace add tirandagan/algorithmic-complexity-brain
/plugin install algorithmic-complexity-brain@tirandagan-algorithmic-complexity-brain
```

Then run `/reload-plugins` or restart Claude Code. Until the repository is
published, you can instead open Claude Code inside this folder; it picks up the
brain's instructions on its own.

### Other agents

```bash
./install.sh --target codex      # or: gemini, claude, all
```

## Use it in Obsidian

Think of the vault as your course binder, with one rhythm per lecture.

| When | Open | Do |
|---|---|---|
| Before class | The lecture note in [Lectures](assets/template-brain/wiki/lectures/_index.md) | Read the summary, **The story**, and **Picture it**. Five minutes. |
| After class | The same note | Run the lab in **Run it**, work the five **Practice problems** with solutions folded, then take the **Self-check**. |
| Stuck on an idea | The linked [concept card](assets/template-brain/wiki/concepts/_index.md) | Intuition, formal statement, example and non-example, common mistakes. |
| Writing a proof | [Proof Techniques](assets/template-brain/wiki/study/Proof%20Techniques.md) and the [Reduction Atlas](assets/template-brain/wiki/study/Reduction%20Atlas.md) | Pick the template; check the direction of every reduction. |
| Problem-set week | The coaching note in [Problem Sets](assets/template-brain/wiki/problem-sets/_index.md) | Try first. Open Hint 1 only when stuck, then try again before Hint 2. |
| Before the midterm | [Midterm Review](assets/template-brain/wiki/study/Midterm%20Review.md) | Ten-day plan and a mock exam on Acts I and II. |
| Before the final | [Final Review](assets/template-brain/wiki/study/Final%20Review.md), the [Act IV Quiz](assets/template-brain/wiki/study/Act%20IV%20Quiz.md) and the [Misconception Catalog](assets/template-brain/wiki/study/Misconception%20Catalog.md) | Classification drill, mock final, the quiz on L20 to L22, then drill every trap you miss. |

A few things that make the vault pleasant to use:

- **Folded boxes.** Proofs, solutions, answers, hints and exam traps sit in
  boxes that open on a click, so you can test yourself before you peek.
- **Moving pictures.** Infographics ending in `-anim` play inside the note.
- **Labs open in your browser.** Click a lab link in **Run it** or go to the
  [Lab Hub](assets/template-brain/wiki/study/Lab%20Hub.md).
- **The canvas.** `wiki/canvases/CS 601 Course Map.canvas` lays out all 22
  lectures in four acts with their concepts hanging below.
- **Graph view.** Lecture, concept, coaching and hub notes each have their own
  color; search `tag:#type/lecture` to see just the lectures.

## Use it in Claude

In Claude Code, type `/algorithmic-complexity-brain` (with the plugin:
`/algorithmic-complexity-brain:algorithmic-complexity-brain`), or just mention
"Algorithmic Complexity Brain" in your request. Claude reads the matching note
before it answers, names the note it used, and cites the original paper for
any history.

You get the best help when you say three things:

1. **Where you are:** the lecture number or topic.
2. **What you have:** your attempt, your proof, or the exact sentence that
   confuses you.
3. **What you want:** an explanation, a quiz, a check, or the next hint.

### Example prompts

**Learn a topic**

```text
Use Algorithmic Complexity Brain. Teach me L07, PDA and CFG equivalence, in 20
minutes: the big idea, the picture, then one worked example in each direction.
```

```text
Explain the subset construction as a story, then point me to the infographic
and the lab that show it.
```

**Check your understanding**

```text
Quiz me on L10 one question at a time. Grade each answer against the
self-check and tell me which concept card to reread when I miss one.
```

```text
Give me ten rapid-fire languages and make me classify each as regular,
context-free, decidable, recognizable, or none of these.
```

**Check your proof**

```text
Here is my proof that {a^i b^j : i > j} is not regular. Check the order of
the quantifiers and whether I handled every split.
```

```text
I want to show LONGEST-PATH is NP-complete by reducing from HAMPATH. Check my
direction, both halves of the iff, and the running time.
```

**Problem sets (hints only)**

```text
I'm stuck on PS5 Problem 2. Give me only the first hint from the ladder.
```

```text
Here is my attempt at PS6 Problem 1(a). Tell me what is missing or wrong
without writing the solution.
```

**Exam prep**

```text
Build me a 90-minute mock midterm from the L01 to L12 practice problems, then
grade my answers.
```

```text
Which traps in the Misconception Catalog cost students the most points on
reductions? Drill me on them.
```

**History, sources and the big picture**

```text
Tell me the story of Cook and Levin with the original papers, and explain
what each of them actually proved.
```

```text
Has P versus NP been solved? Cite your sources.
```

```text
Walk me through the sum-check protocol for #SAT on a two-variable formula over
F_13, then let me play the verifier against a lying prover.
```

```text
Using the Course Map, explain how the computation-history method in L12 sets
up the Cook-Levin tableau in L14.
```

### What you get back

Here is the opening of a real note from the vault,
[`L14 NP and the Cook-Levin Theorem`](assets/template-brain/wiki/lectures/L14%20NP%20and%20the%20Cook-Levin%20Theorem.md):

> NP is the class of languages whose **yes**-instances have short proofs
> (certificates) that a deterministic machine can check in polynomial time;
> equivalently, the languages decided by polynomial-time nondeterministic TMs.
> Polynomial-time reductions let us compare problems, and an NP-complete
> problem is one every NP problem reduces to. The Cook-Levin theorem supplies
> the first one: for any NP machine M and input w, a polynomial-size CNF
> formula can say "this T×(T+3) grid is an accepting computation of M on w",
> using nothing but **local** 2×3 window checks.
>
> **The story.** On 20 March 1956, Kurt Gödel wrote from Princeton to John von
> Neumann, who was by then gravely ill with cancer. Gödel imagined a machine
> that decides whether a formula of first-order logic has a proof of length at
> most n, and asked how fast the number of steps must grow... Fifteen years
> after the letter, the question took its modern form independently on both
> sides of the Iron Curtain. ([Cook 1971](https://doi.org/10.1145/800157.805047),
> [Levin 1973](https://www.mathnet.ru/eng/ppi914))

Every lecture note follows the same shape: the big idea, At a glance, The
story, Picture it, Core ideas, Constructions step by step, Run it, Worked
examples, Practice problems, Self-check, Exam traps, Connections, Sources.

## What's inside

| Component | Count | What it holds |
|---|---:|---|
| [Lecture notes](assets/template-brain/wiki/lectures/_index.md) | 22 | One per lecture, L01 to L22, about 118,000 words |
| [Concept cards](assets/template-brain/wiki/concepts/_index.md) | 49 | From finite automata to the sum-check protocol, about 57,000 words |
| [Problem-set coaching](assets/template-brain/wiki/problem-sets/_index.md) | 24 | Hint ladders for PS1 to PS6 |
| [Study hubs](assets/template-brain/wiki/study/_index.md) | 9 | [Course Map](assets/template-brain/wiki/study/Course%20Map.md), [Complexity Class Zoo](assets/template-brain/wiki/study/Complexity%20Class%20Zoo.md), [Reduction Atlas](assets/template-brain/wiki/study/Reduction%20Atlas.md), [Proof Techniques](assets/template-brain/wiki/study/Proof%20Techniques.md), [Lab Hub](assets/template-brain/wiki/study/Lab%20Hub.md), [Misconception Catalog](assets/template-brain/wiki/study/Misconception%20Catalog.md), [Midterm Review](assets/template-brain/wiki/study/Midterm%20Review.md), [Final Review](assets/template-brain/wiki/study/Final%20Review.md), [Act IV Quiz](assets/template-brain/wiki/study/Act%20IV%20Quiz.md) |
| [Labs](assets/template-brain/labs/) | 16 | Browser labs, each with a tested engine |
| [Infographics](assets/template-brain/_attachments/infographics/) | 47 | Two per lecture plus three course-wide maps |
| [Canon](references/canon/_index.md) | 37 | The works the course stands on, distilled: what each proved, what it did not, and why it matters for CS 601 |
| [Research pack](assets/template-brain/wiki/sources/research-pack-cs601.md) | 1 | Every source, grouped by lecture cluster, with the claim it supports |
| [Source ledger](references/source-ledger.json) | 193 | The master record of every source, with dates and claims |
| [Course requirements](references/current-requirements.md) | 1 | The course's grading, textbook, integrity policy and open-problem status, dated |
| [Study-resource landscape](references/market-research.md) | 1 | How this brain compares with Sipser, MIT 18.404J, JFLAP, Automata Tutor and the companion app |
| [Agents](agents/) | 12 | A grounded secretary plus topic curators |
| [Evals](tests/eval_suite.json) | 46 | Questions the brain must answer correctly, 43 written for this course |
| [Confidence tags](references/CONFIDENCE_TAGS.md) | 4 | What `evidence-based`, `practitioner`, `contested` and `folklore` mean |
| [Safety gates](references/safety-gates.md) | 1 | What the brain refuses to do, and why |

### Where the facts live

Mathematics comes from Sipser and the lectures; every definition and theorem
cites a Sipser number or section. History and attribution come from the
[source ledger](references/source-ledger.json): 193 entries, each with the
authors, year and venue, a canonical link (a DOI for most papers), the date it
was retrieved, its type, a confidence level, and the specific claims it
supports. The [canon](references/canon/_index.md) turns the 37 most important
entries, from Turing 1936 to Reingold 2008 and Fortnow 2009, into short notes you can read, and
the [research pack](assets/template-brain/wiki/sources/research-pack-cs601.md)
lists them all by lecture.

## By the numbers

The brain was built from 2026-12-09 to 2026-12-10, about 11 hours from the
first spec to the final audit, including about 5 hours paused overnight when
the Gemini quota ran out. Lectures L20 to L22 were added later on 2026-12-10,
within a few hours of the instructor posting them.

**Content**

- **22 lectures**, **49 concepts**, **24 coaching notes**, **9 hubs**: about
  215,000 words joined by about 4,600 links.
- **110 practice problems** with worked solutions, **132 self-check questions**,
  **150 exam traps**, **26 mock-exam problems**, and a **24-question quiz**.
- **47 infographics** (about half animated), **109 diagrams**, **16 labs**
  backed by 165 automated checks.
- **193 sources**: 156 primary papers and books, 184 primary, official or
  authority sources in all.

**Tokens used to build it**

| Who did the work | Model calls | Tokens |
|---|---:|---:|
| Antigravity researchers and builders (Gemini 4 Neon) | 274 | 42.5 million |
| Antigravity builders after the Gemini quota ran out (Claude Opus 5.5) | 36 | 11.4 million |
| Claude Code lead agent (Claude Opus 5.5) | 270 | 100.3 million |
| Claude Code builders and reviewers (Claude Opus 5.5) | 533 | 174.3 million |
| Their sub-agents (Claude Opus 5.5) | 390 | 144.6 million |
| **Total** | **1,503** | **about 473 million** |

About 97% of those tokens (459 million) were cache reads: agents re-reading
context they had already loaded, which costs far less than new input. New
input came to about 11.4 million tokens and output to about 2.6 million. The
counts come from the local Claude Code and Antigravity session logs at the time
of writing, and cover the 1.0.0 build. The L20 to L22 update (1.1.0) used six
more Claude Opus 5.5 agents, three builders and three reviewers, and is not in
the table.

## How it stays honest

- **Six research teams.** Six Gemini 4 Neon researchers, each working in its
  own pane, read one cluster of lectures in full and wrote a research dossier
  with primary sources. Every DOI was checked against Crossref; 4 of 129 were
  wrong and were corrected.
- **Fresh-eyes review.** Every lecture, concept card and coaching note was
  checked by a different builder than the one who wrote it, recomputing
  examples by hand. The review fixed 98 errors and flagged 17 items for a
  final decision; the same review of L20 to L22 made 26 more fixes, including a
  parser bug in the sum-check lab and two slips in the slides, which the notes
  now flag as traps.
- **Academic integrity built in.** CS 601 is a 600-level course, so the brain
  follows the Stevens Graduate Student Code of Academic Integrity. Coaching
  notes give hints, never graded solutions; two practice problems and three
  hints that came too close to a graded answer were rewritten.
- **Open problems stay open.** P versus NP, NP versus coNP, L versus NL and P
  versus PSPACE are labeled open everywhere, and an eval checks it.
- **Labs and pictures are checked.** Every lab's logic is tested against
  hand-computed cases, every diagram is validated, and every infographic was
  rendered and inspected.
- **The instructor's materials stay private.** The lecture slides and problem
  sets were read to build the brain but are kept local and never published.

## Reference

### Buyer

Tiran Dagan, a PhD candidate at Stevens Institute of Technology taking the
mandatory CS 601 core course, who wants to master every lecture topic for the
problem sets, the midterm and the final, and to connect the course to his own
interactive Theory of Computation app.

### Outputs

Your agent can produce these from the notes:

- Lecture explanations with the story, the picture and a worked example
- Concept cards (definition, intuition, formal statement, example, non-example, source)
- Proof checks for pumping arguments, constructions and reductions
- Quizzes drawn from the practice problems and self-checks
- Problem-set hint ladders and pre-submission checklists (never solutions)
- Reduction maps and class classifications
- Mock midterms and finals with grading
- Misconception drills

### Boundaries

V1 is advisory and read-only. It never writes the solution to an assigned,
graded problem-set problem. It never re-hosts the lecture slides, problem sets
or textbook; it gives paraphrases, links and short attributed quotes. It states
open problems as open. It is not affiliated with Stevens, the instructor,
Sipser or Cengage. It stores no credentials. Exam dates and scope are not in
the supplied materials, so the review packs say what they assume. The full list
is in [Product Boundaries](docs/PRODUCT_BOUNDARIES.md) and the
[safety gates](references/safety-gates.md).

### Maturity gates

1. Scaffolded: the vault, source pack, tests and demo exist.
2. Researched: dated, trustworthy sources replace placeholder research.
3. Domain-adapted: course-specific evals pass against the real notes.
4. Demo-verified: the sample vault regenerates identically, and notes cite sources.
5. Market-ready: the audit score is at least 90, with no critical failures.

### Research policy

Sipser and the original papers first, then authoritative references
(standard textbooks, MacTutor, the Stanford Encyclopedia of Philosophy, ACM
Turing Award citations). Every source goes in the
[source ledger](references/source-ledger.json). Papers and textbooks are
evergreen; the course rules are re-checked each term and the status of open
problems once a year.

## Contributing and support

Algorithmic Complexity Brain was created by Tiran Dagan (tdagan@stevens.edu).

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SUPPORT.md](SUPPORT.md), or open a
GitHub issue. Licensed under Apache-2.0; see
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for cited works.
