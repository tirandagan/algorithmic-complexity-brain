# CS 601 Build Brief (phase 2: turn your dossier into the learning brain)

You already wrote a research dossier for your cluster. Now you build the parts of the Obsidian vault that teach it. You keep full ownership of your cluster: write only the files assigned to you below.

**Vault root (use absolute paths):** `<vault root>`
Below, `VAULT/` means that root.

The learner is a PhD student. The goal is mastery for problem sets, the midterm and the final, through great storytelling, pictures, animation and hands-on labs. Correctness beats length. If unsure, say so in the note.

---

## A. Lecture notes: `VAULT/wiki/lectures/<exact title>.md`

One note per lecture. Exact titles (file name = title + `.md`):

| Lecture | Title |
|---|---|
| L1 | L01 Introduction and Deterministic Finite Automata |
| L2 | L02 Regular Operations and NFAs |
| L3 | L03 NFA to DFA and Regular Expressions |
| L4 | L04 GNFAs and the Pumping Lemma |
| L5 | L05 Context-Free Grammars |
| L6 | L06 CFL Pumping Lemma and Pushdown Automata |
| L7 | L07 PDA and CFG Equivalence |
| L8 | L08 Turing Machines |
| L9 | L09 Church-Turing Thesis and Decidability |
| L10 | L10 Undecidability and Reductions |
| L11 | L11 The Recursion Theorem |
| L12 | L12 The Computation History Method |
| L13 | L13 Time Complexity |
| L14 | L14 NP and the Cook-Levin Theorem |
| L15 | L15 NP-Complete Problems |
| L16 | L16 NP-Completeness and Approximation I |
| L17 | L17 Approximation Algorithms II |
| L18 | L18 Space Complexity |
| L19 | L19 PSPACE-Completeness |

### Frontmatter (copy exactly, fill the angle brackets)

```yaml
---
type: "lecture"
title: "<exact title>"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: <number>
sipser: "<sections, e.g. 1.1, 1.2>"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[<wikilink>]]"
source_urls:
  - "<canonical URL from your sources JSON>"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=<id>"
---
```

### Body (these sections, in this order)

1. `# <title>` then a 2 to 4 sentence **answer-first summary**: the one big idea of the lecture.
2. `> [!abstract] At a glance` callout: 4 to 6 bullets on what the lecture covers, `Sipser:` sections, `Builds on:` wikilinks, `Unlocks:` wikilinks.
3. `## The story`: 300 to 600 words of narrative history. Cite inline as markdown links, e.g. `[Rabin and Scott 1959](https://doi.org/10.1147/rd.32.0114)`. Use a `> [!story]` callout for one memorable anecdote or verbatim quote (verbatim and attributed only).
4. `## Picture it`: embed your infographics with `![[<file>.svg]]` (see section C), plus at least one **Mermaid** diagram (```` ```mermaid ````). Use `stateDiagram-v2` for automata, `flowchart LR` for constructions and reductions. Each picture gets a one-line caption in italics saying what to notice.
5. `## Core ideas`: every definition and theorem as callouts:
   - `> [!definition] Definition 1.5 (Sipser): Finite automaton` then the precise statement.
   - `> [!theorem] Theorem 1.25 (Sipser): ...` then the statement, followed by a **folded** proof: `> [!proof]- Proof sketch` (the `-` folds it).
   - Use Sipser numbers only where you are confident; otherwise `(Sipser §1.2)` or `(lecture; not in Sipser)`.
   - Use LaTeX math: `$...$` inline and `$$...$$` display.
6. `## Constructions step by step`: numbered steps for each key construction, why it is correct, and its size or time bound.
7. `## Run it`: a `> [!lab]` callout linking your new lab(s) with a relative link from the note, e.g. `[Open the GNFA elimination lab](../../labs/gnfa-elimination.html)`, plus the matching companion-app deep links from `app-topics.tsv`. Then 3 guided experiments: "Try X. Predict Y. Check."
8. `## Worked examples`: at least 2 fully worked examples.
9. `## Practice problems`: your 5 practice problems; each solution in a folded callout `> [!example]- Solution`.
10. `## Self-check`: your 6 quiz questions; each answer in a folded callout `> [!question]- Answer`.
11. `## Exam traps`: each misconception as `> [!trap] <the wrong belief>` followed by the correction.
12. `## Connections`: backward and forward wikilinks with one sentence each, plus one real-world link.
13. `## Sources`: bullet list of the sources used, each `Author (Year). Title. [link](canonical URL)`.
14. `## Related`: 6 or more wikilinks.

Target 250 to 450 lines per lecture note. At least 10 wikilinks per lecture note.

---

## B. Concept notes: `VAULT/wiki/concepts/<exact title>.md`

Some concept notes already exist as empty seeds. **Overwrite** the seed completely. Create the ones that do not exist. Frontmatter is the same as above except `type: "concept"`, tag `"type/concept"`, no `lecture`, `app_labs` optional.

Body: `# Title`, answer-first summary, `> [!definition]` formal statement, `## Intuition`, `## Picture` (Mermaid or an embedded SVG of yours), `## Example and non-example`, `## How it is used` (proof patterns, templates), `## Common mistakes`, `## Where it appears` (lecture wikilinks), `## Sources`, `## Related`. Target 70 to 140 lines and at least 6 wikilinks.

---

## C. Infographics: `VAULT/_attachments/infographics/<Lnn>-<slug>.svg`

Two per lecture: one **static infographic** and one **animated** one (`<Lnn>-<slug>-anim.svg`). Rules:
- Self-contained SVG with `viewBox="0 0 960 540"` (or 960 by up to 720), `xmlns` set, no external references, **no `<script>`** (Obsidian embeds SVG as an image, so scripts never run).
- Animate with SMIL (`<animate>`, `<animateTransform>`, `<set>`) or CSS `@keyframes` inside `<style>`. Loop the animation (`repeatCount="indefinite"`) with a pause at the end so the learner can read the final frame. Include step captions that appear in sync.
- Draw an opaque rounded background rect (`#fbfaf7`) so it reads in both light and dark Obsidian themes. Ink `#1d1d1f`, muted `#5f6368`, accent blue `#1a73e8`, accept green `#188038`, reject red `#d93025`, gold `#b06000`, violet `#7b1fa2`. Fonts: `font-family="system-ui, -apple-system, Segoe UI, sans-serif"`, math and labels in `ui-monospace, Menlo, monospace`.
- Every label must be mathematically correct. Text at least 14px. A title at top and one-line takeaway at bottom.
- Embed in your lecture note with `![[<file>.svg]]`.

---

## D. Interactive labs: `VAULT/labs/`

Each lab is three files:
1. `VAULT/labs/engines/<slug>.js`: the pure logic, **no DOM**, wrapped as UMD so it works from `file://` and Node:
   ```js
   (function (root, factory) {
     const api = factory();
     if (typeof module === 'object' && module.exports) module.exports = api;
     else root.Lab_<camelSlug> = api;
   })(typeof self !== 'undefined' ? self : this, function () {
     // pure functions only
     return { /* exported functions */ };
   });
   ```
2. `VAULT/labs/engines/<slug>.test.cjs`: Node tests using `require('node:assert')` and `require('./<slug>.js')`, covering at least the 3 test inputs from your dossier section 5 plus edge cases. It must print `PASS <n>/<n>` and exit 0 when all pass, and exit 1 otherwise. Run it yourself with `node` and make it pass.
3. `VAULT/labs/<slug>.html`: the UI. Plain HTML, no build step, no frameworks, no CDN. Load `<link rel="stylesheet" href="lab.css">` and `<script src="engines/<slug>.js"></script>`, then a classic inline `<script>` for the UI. Use the classes in `lab.css` (`.lab`, `.lab-head`, `.tag`, `.lab-goal`, `.grid`, `.panel`, `.stage`, `.row`, `button.primary`, `.status ok|bad|note`, `.challenges`, `.challenge`, `.notice`, `table.grid-table`, `.svg-state`, `.svg-edge`, `.svg-label`). Read `VAULT/labs/lab.css` first.

Lab structure: header (`<span class="tag">L04 · Sipser 1.3</span>` and `<h1>`), one-line goal, a controls panel (inputs, presets dropdown with 3+ worked presets, Step / Play / Reset buttons), a stage that visualizes the state with SVG and animates each step, a status line explaining the current step in words, a **Challenges** section with 3 to 5 auto-checked tasks, a **What to notice** panel tying it to the theorem, and footer links back to the lecture (`../wiki/lectures/...md` as plain text path) and to the companion app. It must work at phone width. Keyboard accessible buttons. No `localStorage` needed.

---

## E. Problem-set coaching notes: `VAULT/wiki/problem-sets/PS<n> Problem <k> Coaching.md`

One note per assigned problem. Frontmatter as above with `type: "coaching"`, tag `"type/coaching"`. Body:
- `# PS<n> Problem <k> Coaching` and a one-sentence paraphrase of what is asked (do not paste the full problem text).
- `> [!abstract] What this exercises` with wikilinks to the lecture and concept notes.
- `## Hint ladder`: three **separately folded** callouts `> [!hint]- Hint 1`, `> [!hint]- Hint 2`, `> [!hint]- Hint 3`, each more specific. **Never the full solution.**
- `## Parallel worked example`: link the practice problem in your lecture note (`[[L13 Time Complexity#Practice problems]]`) and say how it is similar.
- `## Self-check before you submit`: a checklist of what a complete answer must contain (directions of a reduction, both inclusions, running time, edge cases), without the answer itself.
- `## Related` wikilinks.

---

## F. Wikilinks: allowed targets

Link only to notes that will exist. Allowed targets:
- The 19 lecture titles above.
- Concept titles: What Is a Computation, Deterministic Finite Automata, Regular Operations and Closure Properties, Nondeterministic Finite Automata, Subset Construction, Regular Expressions and Kleene's Theorem, GNFA State Elimination, Pumping Lemma for Regular Languages, Myhill-Nerode and DFA Minimization, Context-Free Grammars, Chomsky Normal Form, Pushdown Automata, CFG-PDA Equivalence, Pumping Lemma for Context-Free Languages, Turing Machines, Turing Machine Variants, Church-Turing Thesis, Decidable and Recognizable Languages, Diagonalization and the Halting Problem, Reducibility, Mapping Reducibility, Rice's Theorem, The Recursion Theorem, Computation History Method, Linear Bounded Automata, Post Correspondence Problem, Big-O and Time Complexity, The Class P, The Class NP, Polynomial-Time Reductions, Cook-Levin Theorem, NP-Complete Problems, P versus NP, Approximation Algorithms, Vertex Cover Approximation, Set Cover Greedy Approximation, TSP Approximation, Hardness of Approximation, Space Complexity, Savitch's Theorem, PSPACE-Completeness and TQBF, Formula Games and Generalized Geography.
- Coaching notes: `PS<n> Problem <k> Coaching` for every problem in every set (PS1 P1-4, PS2 P1-3, PS3 P1-6, PS4 P1-5, PS5 P1-3, PS6 P1-3).
- Hubs that the lead will create: `Course Map`, `Proof Techniques`, `Reduction Atlas`, `Complexity Class Zoo`, `Misconception Catalog`, `Midterm Review`, `Final Review`, `Lab Hub`.
- Header links like `[[L04 GNFAs and the Pumping Lemma#Core ideas]]` are fine.

Do not invent other link targets.

---

## G. Rules

- Write only your assigned files. Do not edit other researchers' files, `BRIEF.md`, this file, or anything outside the paths above.
- No full solutions to problem-set problems anywhere (Stevens Honor System). Practice problems are original.
- Open problems stay open. Reduction directions must be right.
- Run every lab test with `node` until it passes. Open nothing in a browser; the lead will check the UI.
- Work autonomously; do not stop to ask questions. When finished, reply with exactly one line:
  `BUILT <Rn> lectures=<k> concepts=<k> svgs=<k> labs=<k> tests=<passed>/<total> coaching=<k>`
