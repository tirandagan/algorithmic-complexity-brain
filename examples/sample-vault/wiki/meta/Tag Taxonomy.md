---
type: "meta"
title: "Tag Taxonomy"
domain: "Theory of computation and computational complexity at the PhD core-course level, following Stevens CS 601 Algorithmic Complexity (Fall 2026, instructor Sandeep Bhatt) and Michael Sipser's Introduction to the Theory of Computation (3rd edition): finite automata, nondeterminism, regular expressions and Kleene's theorem, the pumping lemma and DFA minimization; context-free grammars, Chomsky normal form, pushdown automata, the CFG-PDA equivalence and the CFL pumping lemma; Turing machines and their variants, the Church-Turing thesis, recognizable versus decidable languages, diagonalization and the halting problem; undecidability by reduction, mapping reducibility, Rice's theorem, the recursion theorem, the computation-history method, linear bounded automata and the Post Correspondence Problem; time complexity, P, NP, the Cook-Levin theorem and NP-completeness reductions; approximation algorithms for NP-hard optimization problems; space complexity, Savitch's theorem, PSPACE-completeness, TQBF, formula games and generalized geography; and log space, NL-completeness, NL = coNL, the space and time hierarchy theorems, BPP and interactive proofs; taught through story-driven notes, illustrations, animated infographics, visual concept maps and interactive labs, grounded in Sipser and the original primary-source papers"
status: "evergreen"
created: "2026-05-16"
updated: "2026-05-16"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/meta"
  - "confidence/practitioner"
confidence: "practitioner"
related:
  - "[[CONVENTIONS]]"
  - "[[Start Here]]"
  - "[[Index]]"
  - "[[Overview]]"
  - "[[Hot]]"
  - "[[Log]]"
  - "[[Dashboard]]"
source_urls: []
---

# Tag Taxonomy

Lowercase hierarchical tags govern graph colors, Bases views, and note maintenance. Every wiki note carries one domain tag, one type tag, and one confidence tag in frontmatter.

In frontmatter, list tags without the leading `#` (for example `type/concept`), as Obsidian's properties expect. The `#` form below is how you type tags in a note body and how you search for them.

## CS 601 note types

- `#type/lecture`: one story-driven note per CS 601 lecture (`wiki/lectures/`).
- `#type/coaching`: one problem-set coaching note per assigned problem, hint ladders only (`wiki/problem-sets/`).
- `#type/hub`: study hubs such as the Course Map and Reduction Atlas (`wiki/study/`).

## Domain tags

- `#domain/theory-of-computation-and-computational-complexity-at-the-phd-co` for Theory of computation and computational complexity at the PhD core-course level, following Stevens CS 601 Algorithmic Complexity (Fall 2026, instructor Sandeep Bhatt) and Michael Sipser's Introduction to the Theory of Computation (3rd edition): finite automata, nondeterminism, regular expressions and Kleene's theorem, the pumping lemma and DFA minimization; context-free grammars, Chomsky normal form, pushdown automata, the CFG-PDA equivalence and the CFL pumping lemma; Turing machines and their variants, the Church-Turing thesis, recognizable versus decidable languages, diagonalization and the halting problem; undecidability by reduction, mapping reducibility, Rice's theorem, the recursion theorem, the computation-history method, linear bounded automata and the Post Correspondence Problem; time complexity, P, NP, the Cook-Levin theorem and NP-completeness reductions; approximation algorithms for NP-hard optimization problems; space complexity, Savitch's theorem, PSPACE-completeness, TQBF, formula games and generalized geography; and log space, NL-completeness, NL = coNL, the space and time hierarchy theorems, BPP and interactive proofs; taught through story-driven notes, illustrations, animated infographics, visual concept maps and interactive labs, grounded in Sipser and the original primary-source papers notes. This tag drives the primary graph color group in `.obsidian/graph.json`.

If a generated brain later adds a real subdomain, add the new `#domain/<subdomain>` tag here first, then add graph color coverage, then update the affected notes.

## Type tags

`#type/hot`, `#type/index`, `#type/overview`, `#type/log`, `#type/meta`, `#type/hub`, `#type/flow`, `#type/source`, `#type/concept`, `#type/entity`, `#type/account`, `#type/platform`, `#type/decision`, `#type/deliverable`, `#type/report`, `#type/question`, `#type/gap`, `#type/experiment`, `#type/lecture`, `#type/coaching`

The type tag mirrors the `type` frontmatter field and powers dashboard grouping.

## Confidence tags

`#confidence/evidence-based`, `#confidence/practitioner`, `#confidence/contested`, `#confidence/folklore`

Use the same lowercase value in the `confidence` field. Source-ledger confidence maps as follows:

| Ledger value | Note confidence | Tag |
|---|---|---|
| high | evidence-based | `#confidence/evidence-based` |
| med | practitioner | `#confidence/practitioner` |
| low | contested | `#confidence/contested` |

## Graph discipline

Graph color groups in `.obsidian/graph.json` key on `#domain/*` and `#type/*` tags, not folder paths. When notes look miscolored, fix the frontmatter tag before changing graph settings.

## Related

- [[CONVENTIONS]]
- [[Dashboard]]
- [[Index]]
- [[Start Here]]
