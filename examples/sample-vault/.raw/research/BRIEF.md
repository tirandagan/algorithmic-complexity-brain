# CS 601 Research Team Brief

You are one researcher on a team building a learning "brain" (an Obsidian vault) for **CS 601 Algorithmic Complexity** at Stevens Institute of Technology, Fall 2026, instructor Sandeep Bhatt. The textbook is Michael Sipser, *Introduction to the Theory of Computation*, 3rd edition (2012). The learner is a PhD candidate who must master every lecture topic for problem sets, a midterm (30%) and a final (40%).

The learner also built an interactive Theory of Computation web app. Its live URL is https://computation-theory-app.vercel.app and any topic deep-links as `https://computation-theory-app.vercel.app/learn?topic=<id>`. The topic ids are listed in `app-topics.tsv` in this directory.

## Your inputs (all in this working tree)

- Lecture slides as PDF: `../sources/cs601/pdf/<file>.pdf` (read the PDF itself when diagrams or math matter; the text extracts mangle subscripts)
- Lecture text extracts: `../sources/cs601/text/<file>.txt`
- Problem sets: `../sources/cs601/pdf/PS*.pdf` and `../sources/cs601/text/PS*.txt`
- App topic ids: `app-topics.tsv`

## Your output

Write exactly two files in this directory, named in your assignment:

1. `R<n>-<slug>.md`: the research dossier (Markdown)
2. `R<n>-sources.json`: a JSON array of source-ledger entries

Do not write anywhere else. Do not modify any other file.

## Dossier structure (repeat sections 1 to 9 for EACH lecture in your assignment)

### 1. Lecture map
Slide-by-slide outline of what the lecture actually covers, in order. Record the instructor's notation and any place where it differs from Sipser. Note every named example, machine, language or puzzle used on the slides.

### 2. Definitions and theorems
Every definition, lemma, theorem and corollary in the lecture, stated precisely. Give the matching Sipser 3rd-edition number (for example "Definition 1.5", "Theorem 1.25", "Theorem 7.37") only when you are confident it is right; otherwise write "Sipser section X.Y" or "not in Sipser". Mark anything that goes beyond Sipser and name the source it comes from.

### 3. Constructions and proofs
For each key construction or proof: the idea in one sentence, then numbered steps, then the reason it is correct, then the running time or size bound if relevant. Proof sketches must be mathematically correct. Get reduction directions right (A ≤ B means a solver for B solves A; to prove B hard, reduce a known-hard A to B).

### 4. The story
The history behind the topic, told as a narrative a PhD student will remember: who asked the question, when, why it mattered, what the original paper did, and what happened next. Every factual historical claim (names, years, venues, awards, quotes) must carry a source. Prefer primary sources: the original paper (DOI or publisher URL), the author's own page, ACM Turing Award citations (amturing.acm.org), Clay Mathematics Institute, MacTutor (mathshistory.st-andrews.ac.uk), Stanford Encyclopedia of Philosophy. Quotes must be verbatim and attributed; otherwise write "Paraphrase:". If two sources disagree, say so.

### 5. Visual and interactive design
Concrete specs the build team can implement:
- 2 or more **static illustrations or infographics**: what is drawn, the layout, the labels, the one insight it shows.
- 1 or more **animations**: the frames or states in order, what moves, what the learner should notice.
- 1 or more **interactive exercises or labs**: what the learner manipulates, what the system computes or checks, the success condition, and 3 test inputs with expected outputs so the build team can verify correctness.
- Which existing app topic ids (from `app-topics.tsv`) already cover part of this, and what is missing.

### 6. Practice problems with full solutions
5 original practice problems per lecture, ranging easy to exam-hard, each with a complete worked solution. These must be DIFFERENT from the assigned problem-set problems (they may be similar in kind). Prefer problems in the style of Sipser's exercises and problems; cite the Sipser exercise number if you adapt one.

### 7. Self-check quiz
6 quick questions per lecture (multiple choice or true/false or short answer), each with the answer and a one-line explanation.

### 8. Misconceptions and exam traps
The errors students actually make on this topic, each with the correction.

### 9. Connections
What earlier lectures this depends on, what later lectures use it, and one link to research or practice (for example regular expressions in grep, CFGs in compilers, NP-hardness in scheduling, PSPACE in game AI).

## Problem-set coaching section (once, at the end of the dossier)

For each problem-set problem assigned to you: the concepts and lectures it exercises, a hint ladder of 3 hints that get progressively more specific without giving the full solution, and a pointer to the parallel practice problem in section 6. **Do not write the full solution to any problem-set problem.** This follows the Stevens Honor System.

## Sources JSON

Each entry in `R<n>-sources.json` must use exactly this shape:

```json
{
  "id": "stable-kebab-slug",
  "title": "Author(s) (Year). Title. Venue.",
  "url": "https://doi.org/... or the canonical publisher/author/official URL",
  "source_type": "primary",
  "retrieved": "2026-12-10",
  "refresh_due": "2027-12-10",
  "evergreen": true,
  "confidence": "high",
  "claims": ["One concrete claim this source supports.", "Another."]
}
```

- `source_type` is one of: `primary` (original paper or textbook), `official` (Clay Institute, ACM, university pages), `authority` (MacTutor, Stanford Encyclopedia, standard textbooks), `supporting` (lecture notes from other universities, surveys).
- `evergreen: true` for papers and textbooks; `false` for web pages that can change.
- **URLs must be canonical** (doi.org, dl.acm.org, publisher, author homepage, official site). Never cite a `vertexaisearch.cloud.google.com` or other search redirect URL. If you cannot resolve a source to a canonical URL, leave it out.
- Aim for 15 to 30 sources for your cluster, with at least one primary source per lecture.

## Quality bar

- Correctness first. If you are not sure of a fact, theorem number or date, say so rather than guess.
- Open problems (P vs NP, NP vs coNP, L vs NL, P vs PSPACE, and so on) are stated as open.
- Write for a strong PhD student: rigorous, but with intuition before formalism.
- Be thorough. A good dossier is long (roughly 600 to 1200 lines for a 3 to 4 lecture cluster).
