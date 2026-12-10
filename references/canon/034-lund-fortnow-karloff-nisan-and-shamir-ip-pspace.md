---
generated_by: "brainstein"
type: "canon"
title: "034. Lund, Fortnow, Karloff and Nisan (1992) and Shamir (1992) - IP = PSPACE"
created: "2026-12-10"
updated: "2026-12-10"
status: "distilled"
confidence: "evidence-based"
tags:
  - "confidence/evidence-based"
---

# 034. Lund, Fortnow, Karloff and Nisan (1992) and Shamir (1992) - IP = PSPACE

Ledger: 034 | confidence: evidence-based | fold: [[Arithmetization and Sum-Check]], [[Interactive Proofs]] | lectures: L22 | status: distilled.

## What It Established

Paraphrase: Lund, Fortnow, Karloff and Nisan arithmetized Boolean formulas and gave the sum-check protocol, putting #SAT, and so coNP, in IP. Shamir extended arithmetization to quantified formulas to prove IP = PSPACE; Shen simplified the degree control.

## What It Does Not Establish

The result does not relativize (Fortnow and Sipser give an oracle where coNP is not in IP). It also does not make PSPACE problems efficiently solvable, only efficiently verifiable with the help of an all-powerful prover.

## Why It Matters For CS 601

L22's #SAT protocol, the soundness bound m·d/q, and the statement IP = PSPACE.

## Ledger Sources

- `lund-fortnow-karloff-nisan-1992-algebraic`: Lund, C., Fortnow, L., Karloff, H. and Nisan, N. (1992). Algebraic methods for interactive proof systems. Journal of the ACM 39(4). [https://doi.org/10.1145/146585.146605](https://doi.org/10.1145/146585.146605)
- `shamir-1992-ip-pspace`: Shamir, A. (1992). IP = PSPACE. Journal of the ACM 39(4), 869-877. [https://doi.org/10.1145/146585.146609](https://doi.org/10.1145/146585.146609)
- `shen-1992-ip-pspace-simplified`: Shen, A. (1992). IP = PSPACE: simplified proof. Journal of the ACM 39(4). [https://doi.org/10.1145/146585.146613](https://doi.org/10.1145/146585.146613)
- `fortnow-sipser-1988-conp-interactive`: Fortnow, L. and Sipser, M. (1988). Are there interactive protocols for co-NP languages? Information Processing Letters 28(5). [https://doi.org/10.1016/0020-0190(88)90199-8](https://doi.org/10.1016/0020-0190(88)90199-8)

## Brain Hooks

- Folded concept: [[Arithmetization and Sum-Check]]
- Folded concept: [[Interactive Proofs]]
- Verification path: [[Claim Verification Flow]]
- Source intake path: [[Source Intake Workflow]]
