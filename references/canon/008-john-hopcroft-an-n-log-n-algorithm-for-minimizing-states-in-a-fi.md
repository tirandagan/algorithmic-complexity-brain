---
generated_by: "brainstein"
type: "canon"
title: "008. John Hopcroft - An n log n Algorithm for Minimizing States in a Finite Automaton"
created: "2026-12-09"
updated: "2026-12-10"
status: "distilled"
confidence: "evidence-based"
tags:
  - "confidence/evidence-based"
---

# 008. John Hopcroft - An n log n Algorithm for Minimizing States in a Finite Automaton

Ledger: 008 | confidence: evidence-based | fold: [[Myhill-Nerode and DFA Minimization]] | lectures: PS2 | status: distilled.

## What It Established

Paraphrase: Hopcroft gave an O(n log n) partition-refinement algorithm for minimizing the states of a DFA over a fixed alphabet.

## What It Does Not Establish

The simple table-filling and Moore-style refinement taught in courses run in O(n^2) or similar; Hopcroft's bound needs the 'process the smaller half' trick.

## Why It Matters For CS 601

Context for PS2's minimization algorithm and for why DFA minimization is in P while NFA minimization is hard (PS4 Problem 5).

## Ledger Sources

- `hopcroft-1971`: Hopcroft, J. E. (1971). An n log n algorithm for minimizing states in a finite automaton. In Z. Kohavi & A. Paz (Eds.), Theory of Machines and Computations (pp. 189-196). Academic Press. [https://doi.org/10.1016/B978-0-12-417750-5.50022-1](https://doi.org/10.1016/B978-0-12-417750-5.50022-1)
- `acm-turing-hopcroft-1986`: Association for Computing Machinery (1986). John E. Hopcroft — A.M. Turing Award Laureate Citation (shared with Robert E. Tarjan). [https://amturing.acm.org/award_winners/hopcroft_1053917.cfm](https://amturing.acm.org/award_winners/hopcroft_1053917.cfm)

## Brain Hooks

- Folded concept: [[Myhill-Nerode and DFA Minimization]]
- Verification path: [[Claim Verification Flow]]
- Source intake path: [[Source Intake Workflow]]
