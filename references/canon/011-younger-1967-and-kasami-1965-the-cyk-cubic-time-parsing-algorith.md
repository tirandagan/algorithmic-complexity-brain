---
generated_by: "brainstein"
type: "canon"
title: "011. Younger (1967) and Kasami (1965) - The CYK Cubic-Time Parsing Algorithm"
created: "2026-12-09"
updated: "2026-12-10"
status: "distilled"
confidence: "evidence-based"
tags:
  - "confidence/evidence-based"
---

# 011. Younger (1967) and Kasami (1965) - The CYK Cubic-Time Parsing Algorithm

Ledger: 011 | confidence: evidence-based | fold: [[Chomsky Normal Form]], [[Context-Free Grammars]] | lectures: L05, L13 | status: distilled.

## What It Established

Paraphrase: Kasami (1965) and Younger (1967), with Cocke, independently gave the dynamic-programming membership algorithm for grammars in Chomsky normal form that runs in O(n^3) time: the CYK algorithm.

## What It Does Not Establish

CYK decides membership; it does not decide ambiguity or equivalence of grammars, both of which are undecidable.

## Why It Matters For CS 601

CYK shows every context-free language is in P (Sipser Theorem 7.16) and motivates converting grammars to CNF.

## Ledger Sources

- `younger-1967-cyk`: Daniel H. Younger (1967). Recognition and parsing of context-free languages in time n^3. Information and Control, 10(2), 189-208. [https://doi.org/10.1016/S0019-9958(67)80007-X](https://doi.org/10.1016/S0019-9958(67)80007-X)
- `kasami-1965-cyk`: Tadao Kasami (1965/1966). An efficient recognition and syntax-analysis algorithm for context-free languages. Air Force Cambridge Research Laboratories Report AFCRL-65-758 / UIUC Coordinated Science Laboratory Report R-257. [https://hdl.handle.net/2142/74304](https://hdl.handle.net/2142/74304)
- `acm-turing-cocke`: ACM A.M. Turing Award (1987). John Cocke Citation and Profile. [https://amturing.acm.org/award_winners/cocke_2083115.cfm](https://amturing.acm.org/award_winners/cocke_2083115.cfm)

## Brain Hooks

- Folded concept: [[Chomsky Normal Form]]
- Folded concept: [[Context-Free Grammars]]
- Verification path: [[Claim Verification Flow]]
- Source intake path: [[Source Intake Workflow]]
