---
type: "overview"
title: "Overview"
domain: "Theory of computation and computational complexity at the PhD core-course level, following Stevens CS 601 Algorithmic Complexity (Fall 2026, instructor Sandeep Bhatt) and Michael Sipser's Introduction to the Theory of Computation (3rd edition): finite automata, nondeterminism, regular expressions and Kleene's theorem, the pumping lemma and DFA minimization; context-free grammars, Chomsky normal form, pushdown automata, the CFG-PDA equivalence and the CFL pumping lemma; Turing machines and their variants, the Church-Turing thesis, recognizable versus decidable languages, diagonalization and the halting problem; undecidability by reduction, mapping reducibility, Rice's theorem, the recursion theorem, the computation-history method, linear bounded automata and the Post Correspondence Problem; time complexity, P, NP, the Cook-Levin theorem and NP-completeness reductions; approximation algorithms for NP-hard optimization problems; space complexity, Savitch's theorem, PSPACE-completeness, TQBF, formula games and generalized geography; and log space, NL-completeness, NL = coNL, the space and time hierarchy theorems, BPP and interactive proofs; taught through story-driven notes, illustrations, animated infographics, visual concept maps and interactive labs, grounded in Sipser and the original primary-source papers"
status: "active"
created: "2026-12-09"
updated: "2026-12-10"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/overview"
  - "confidence/practitioner"
confidence: "practitioner"
related:
  - "[[Index]]"
  - "[[Dashboard]]"
  - "[[Tag Taxonomy]]"
  - "[[Best Practices Kernel]]"
  - "[[Source Intake Workflow]]"
  - "[[Research Refresh Workflow]]"
source_urls: []
---

# Overview

Algorithmic Complexity Brain is a learning brain for **Stevens CS 601 Algorithmic Complexity** (Fall 2026, Prof. Sandeep Bhatt; Sipser, *Introduction to the Theory of Computation*, 3rd ed.). It teaches every lecture through a story, pictures, hands-on labs and practice, and it coaches the problem sets without solving them.

![[course-map.svg]]

## What is inside

| Layer | Where | What |
|---|---|---|
| Lectures | `wiki/lectures/` | 22 story-driven notes, one per lecture, each with infographics, Mermaid diagrams, definitions and theorems with folded proofs, constructions, a lab, worked examples, 5 practice problems, a 6-question self-check, exam traps and sources |
| Concepts | `wiki/concepts/` | 49 concept cards from DFAs to the sum-check protocol, each with intuition, formal statement, picture, example and non-example, proof patterns and common mistakes |
| Coaching | `wiki/problem-sets/` | 24 coaching notes for PS1 to PS6 with folded hint ladders (never solutions, per the Stevens Graduate Student Code of Academic Integrity) |
| Study hubs | `wiki/study/` | [[Course Map]], [[Complexity Class Zoo]], [[Reduction Atlas]], [[Proof Techniques]], [[Lab Hub]], [[Misconception Catalog]], [[Midterm Review]], [[Final Review]], [[Act IV Quiz]] |
| Infographics | `_attachments/infographics/` | 47 SVG infographics, about half of them animated |
| Labs | `labs/` | 16 browser labs with tested engines, plus deep links into the companion app (computation-theory-app) |
| Canvas | `wiki/canvases/CS 601 Course Map.canvas` | the course as a visual board |
| Sources | `references/source-ledger.json`, `references/canon/` | 193 dated sources (156 primary papers and books), 37 distilled canon entries; read them by lecture in the [[research-pack-cs601|Research Pack]] |

## How it was built

Six Gemini 4 Neon researchers (Antigravity, in Herdr panes) read the slides and wrote cluster dossiers with primary sources; every DOI was checked against Crossref. Builders then turned the dossiers into notes, infographics and labs, and a fresh-eyes cross-review checked the mathematics. The last three lectures (L20 to L22, added 2026-12-10) were built the same way by three Claude Opus builders and checked by three fresh-eyes reviewers. See [[Log]].

## Buyer

Tiran Dagan, a PhD candidate at Stevens taking the mandatory CS 601 core course, who wants to master every lecture for problem sets, the midterm and the final, and to connect the course to his own interactive Theory of Computation app.

## Related

- [[Start Here]]
- [[Index]]
- [[Course Map]]
- [[Dashboard]]
- [[Best Practices Kernel]]
