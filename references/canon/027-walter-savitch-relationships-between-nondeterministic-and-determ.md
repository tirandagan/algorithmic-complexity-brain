---
generated_by: "brainstein"
type: "canon"
title: "027. Walter Savitch - Relationships Between Nondeterministic and Deterministic Tape C"
created: "2026-12-09"
updated: "2026-12-10"
status: "distilled"
confidence: "evidence-based"
tags:
  - "confidence/evidence-based"
---

# 027. Walter Savitch - Relationships Between Nondeterministic and Deterministic Tape C

Ledger: 027 | confidence: evidence-based | fold: [[Savitch's Theorem]], [[Space Complexity]] | lectures: L18 | status: distilled.

## What It Established

Paraphrase: Savitch proved that nondeterministic space f(n) can be simulated deterministically in space O(f(n)^2) for f(n) >= log n, via the recursive reachability test on configurations; hence PSPACE = NPSPACE.

## What It Does Not Establish

It does not show NL = L; whether L = NL and whether the quadratic blowup is necessary remain open.

## Why It Matters For CS 601

L18's CANYIELD recursion and the collapse PSPACE = NPSPACE.

## Ledger Sources

- `savitch-1970`: Walter J. Savitch (1970). Relationships between nondeterministic and deterministic tape complexities. Journal of Computer and System Sciences, 4(2), 177-192. [https://doi.org/10.1016/S0022-0000(70)80006-X](https://doi.org/10.1016/S0022-0000(70)80006-X)

## Brain Hooks

- Folded concept: [[Savitch's Theorem]]
- Folded concept: [[Space Complexity]]
- Verification path: [[Claim Verification Flow]]
- Source intake path: [[Source Intake Workflow]]
