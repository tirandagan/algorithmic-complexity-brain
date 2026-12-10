---
generated_by: "brainstein"
type: "canon"
title: "018. Stephen Cook - The Complexity of Theorem-Proving Procedures (1971)"
created: "2026-12-09"
updated: "2026-12-10"
status: "distilled"
confidence: "evidence-based"
tags:
  - "confidence/evidence-based"
---

# 018. Stephen Cook - The Complexity of Theorem-Proving Procedures (1971)

Ledger: 018 | confidence: evidence-based | fold: [[Cook-Levin Theorem]], [[The Class NP]] | lectures: L14 | status: distilled.

## What It Established

Paraphrase: Cook showed that every language accepted by a polynomial-time nondeterministic machine reduces in polynomial time to the tautology problem, making SAT (in its dual form) complete for what is now called NP; the work was cited in his 1982 ACM Turing Award.

## What It Does Not Establish

Cook used polynomial-time Turing reductions, not the many-one (Karp) reductions that Sipser uses; the name NP and the many-one framework were standardized after Karp (1972).

## Why It Matters For CS 601

L14's tableau proof that SAT is NP-complete is the modern form of Cook's argument.

## Ledger Sources

- `cook-1971`: Cook, S. A. (1971). The complexity of theorem-proving procedures. Proceedings of the 3rd Annual ACM Symposium on Theory of Computing (STOC '71), 151-158. [https://doi.org/10.1145/800157.805047](https://doi.org/10.1145/800157.805047)
- `acm-turing-cook-1982`: Association for Computing Machinery (1982). Stephen A. Cook — A.M. Turing Award Laureate. [https://amturing.acm.org/award_winners/cook_n991950.cfm](https://amturing.acm.org/award_winners/cook_n991950.cfm)

## Brain Hooks

- Folded concept: [[Cook-Levin Theorem]]
- Folded concept: [[The Class NP]]
- Verification path: [[Claim Verification Flow]]
- Source intake path: [[Source Intake Workflow]]
