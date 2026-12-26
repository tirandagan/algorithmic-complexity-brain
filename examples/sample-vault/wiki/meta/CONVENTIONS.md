---
type: "meta"
title: "CONVENTIONS"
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
  - "[[Start Here]]"
  - "[[Index]]"
  - "[[Dashboard]]"
  - "[[Tag Taxonomy]]"
  - "[[Source Intake Workflow]]"
  - "[[Claim Verification Flow]]"
  - "[[Corpus Scope Policy]]"
  - "[[Memory Governance Policy]]"
source_urls: []
---

# Conventions

This is the master vault operating contract. Agent harness files summarize it, but this note owns note shape, frontmatter, tags, confidence, and release hygiene.

## Layers

- `.raw/` stores immutable source material with sha256 provenance in `.raw/.manifest.json`.
- `wiki/` stores curated notes, hubs, flows, concepts, questions, gaps, experiments, deliverables, and reports.
- `references/` stores source ledgers, adapter manifests, claim ledgers, canon, and release evidence.
- `agents/` stores grounded operating roles.

## Frontmatter Contract

Use flat YAML. Required fields for wiki notes: type, title, domain, status, created, updated, tags, confidence, related, and source_urls. Use ISO dates after client vault creation. Keep titles unique across the vault.

Tags are quoted YAML list items written without the leading `#` (`"type/concept"`, not `"#type/concept"`). Each note has exactly one domain tag, one type tag, and one confidence tag. In search and graph queries they read as:

- `#domain/theory-of-computation-and-computational-complexity-at-the-phd-co`
- `#type/<type>`
- `#confidence/evidence-based`, `#confidence/practitioner`, `#confidence/contested`, or `#confidence/folklore`

See [[Tag Taxonomy]] before adding a new tag family or graph color.

## Body Contract

Start with an answer-first summary. Then include sources, related links, confidence, caveats, and next action where relevant. Deliverables and reports must cite a wiki source note, `.raw/` path, or sha256.

## Confidence Contract

Confidence policy: evidence-based | practitioner | contested | folklore. Every claim uses exactly one lowercase confidence value and matching `#confidence/<level>` tag. Ledger confidence maps high -> evidence-based, med -> practitioner, and low -> contested. SINGLE-SOURCE rows stay visibly marked in `references/claim-ledger.md`.

## Quote And Paraphrase Contract

Prefer paraphrase with a source URL or source note. When exact words matter, use a short attributed quote, keep it visibly sourced, and do not copy long passages into wiki notes.

## Link Contract

Prefer resolving wikilinks to wiki notes. Use plain markdown links or code paths for reference files when a vault linter cannot resolve them.

## Publish Contract

Public publishing follows `PUBLISHING_NOTICE.md`, the `site/` sanitizer, and public exclusions. `.raw/` is never public.

## Related

- [[Start Here]]
- [[Index]]
- [[Dashboard]]
- [[Tag Taxonomy]]
- [[Source Intake Workflow]]
- [[Claim Verification Flow]]
- [[Corpus Scope Policy]]
- [[Memory Governance Policy]]
