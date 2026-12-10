# Algorithmic Complexity Brain Adapter Plan

Status: required before domain-adapted maturity.

## Raw Input Types

- CS 601 Fall 2026 lecture slides L1 to L19 (PDF) supplied by the operator, indexed by filename and never re-hosted publicly
- CS 601 Fall 2026 problem sets PS1 to PS6 (PDF) supplied by the operator, used to map topics and coach, never solved verbatim
- The operator's own interactive course app computation-theory-app (TypeScript engines and labs for DFA, NFA, subset construction, minimization, regex, pumping, CFG, CYK, PDA, Turing machines, reductions, PCP and SAT)
- The operator's own notes, questions and attempted proofs

## Required Implementation

- Define one schema per raw input type.
- Build at least one real domain importer or ingestion path.
- Build one domain-specific synthesis module.
- Build one report renderer with source citations.
- Add sanitized fixtures and tests for every supported input type.

## Safety Refusals

- No complete solution to a currently assigned, graded CS 601 problem set problem; give concept maps, hint ladders and parallel worked examples instead, following the Stevens Graduate Student Code of Academic Integrity
- No theorem, definition or historical claim without a citation to Sipser (chapter and theorem number) or a dated primary source
- No claim that an open problem is resolved: P vs NP, NP vs coNP, L vs P, P vs PSPACE and similar separations are stated as open
- No re-hosting of the lecture slides, problem sets or textbook text in public output; short quotes and paraphrase only
- No credentials, tokens, cookies, or private data in repo artifacts, fixtures, or reports
- No account mutation or auto-publishing in V1; advisory read-only study material

## Completion Gate

This plan is complete only when domain-specific importer, synthesis, report,
fixtures, and tests replace the generic scaffold.
