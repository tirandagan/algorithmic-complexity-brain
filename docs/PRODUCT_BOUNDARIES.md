# Product Boundaries

Algorithmic Complexity Brain is an advisory, read-only Obsidian brain for Theory of computation and computational complexity at the PhD core-course level, following Stevens CS 601 Algorithmic Complexity (Fall 2026, instructor Sandeep Bhatt) and Michael Sipser's Introduction to the Theory of Computation (3rd edition): finite automata, nondeterminism, regular expressions and Kleene's theorem, the pumping lemma and DFA minimization; context-free grammars, Chomsky normal form, pushdown automata, the CFG-PDA equivalence and the CFL pumping lemma; Turing machines and their variants, the Church-Turing thesis, recognizable versus decidable languages, diagonalization and the halting problem; undecidability by reduction, mapping reducibility, Rice's theorem, the recursion theorem, the computation-history method, linear bounded automata and the Post Correspondence Problem; time complexity, P, NP, the Cook-Levin theorem and NP-completeness reductions; approximation algorithms for NP-hard optimization problems; space complexity, Savitch's theorem, PSPACE-completeness, TQBF, formula games and generalized geography; and log space, NL-completeness, NL = coNL, the space and time hierarchy theorems, BPP and interactive proofs; taught through story-driven notes, illustrations, animated infographics, visual concept maps and interactive labs, grounded in Sipser and the original primary-source papers.

## It Does

- Preserve raw sources under `.raw/`.
- Synthesize source-cited notes and deliverables.
- Maintain action queues, reports, and next actions.
- Keep decisions auditable through source links and rollback notes.
- Gate maturity through `references/source-ledger.json`,
  `references/adapter-manifest.json`, and `scripts/audit_brain.py`.

## It Does Not

- No complete solution to a currently assigned, graded CS 601 problem set problem; give concept maps, hint ladders and parallel worked examples instead, following the Stevens Graduate Student Code of Academic Integrity
- No theorem, definition or historical claim without a citation to Sipser (chapter and theorem number) or a dated primary source
- No claim that an open problem is resolved: P vs NP, NP vs coNP, L vs P, P vs PSPACE and similar separations are stated as open
- No re-hosting of the lecture slides, problem sets or textbook text in public output; short quotes and paraphrase only
- No credentials, tokens, cookies, or private data in repo artifacts, fixtures, or reports
- No account mutation or auto-publishing in V1; advisory read-only study material

## Safety Risks

- Academic-integrity drift: coaching that turns into writing graded problem-set answers
- Wrong reduction direction or quantifier order taught as correct
- Notation drift from Sipser that confuses the operator in exams graded against the lecture conventions
- Overstated historical or attribution claims (for example Cook versus Levin priority) without sources
- Stating open problems as settled or folklore results as theorems
- Interactive labs that compute the wrong answer and teach a false intuition
- Generated reports leaking local filesystem paths

## Maturity Boundary

This repo starts as `scaffolded`. Market-ready quality requires current
research, domain adapters, deterministic demo verification, source citations,
Obsidian graph hygiene, and release scans. The audit score is capped below 90
until those stages are complete.
