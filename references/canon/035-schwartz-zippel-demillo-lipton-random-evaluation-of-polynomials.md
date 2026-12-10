---
generated_by: "brainstein"
type: "canon"
title: "035. Schwartz (1980), Zippel (1979) and DeMillo-Lipton (1978) - Random Evaluation of "
created: "2026-12-10"
updated: "2026-12-10"
status: "distilled"
confidence: "evidence-based"
tags:
  - "confidence/evidence-based"
---

# 035. Schwartz (1980), Zippel (1979) and DeMillo-Lipton (1978) - Random Evaluation of Polynomials

Ledger: 035 | confidence: evidence-based | fold: [[Schwartz-Zippel Lemma]] | lectures: L22 | status: distilled.

## What It Established

Paraphrase: A nonzero polynomial of total degree D vanishes at a uniformly random point of S^m with probability at most D/|S|. The three papers found this independently; it gives randomized polynomial identity testing.

## What It Does Not Establish

It gives a randomized test only. A deterministic polynomial-time identity test is open, and Kabanets and Impagliazzo showed it would imply circuit lower bounds.

## Why It Matters For CS 601

L22's polynomial identity testing and the soundness of every sum-check round.

## Ledger Sources

- `schwartz-1980-polynomial-identities`: Schwartz, J. T. (1980). Fast probabilistic algorithms for verification of polynomial identities. Journal of the ACM 27(4). [https://doi.org/10.1145/322217.322225](https://doi.org/10.1145/322217.322225)
- `zippel-1979-sparse-polynomials`: Zippel, R. (1979). Probabilistic algorithms for sparse polynomials. EUROSAM 1979, LNCS 72. [https://doi.org/10.1007/3-540-09519-5_73](https://doi.org/10.1007/3-540-09519-5_73)
- `demillo-lipton-1978-algebraic-program-testing`: DeMillo, R. A. and Lipton, R. J. (1978). A probabilistic remark on algebraic program testing. Information Processing Letters 7(4). [https://doi.org/10.1016/0020-0190(78)90067-4](https://doi.org/10.1016/0020-0190(78)90067-4)
- `kabanets-impagliazzo-2004-derandomizing-pit`: Kabanets, V. and Impagliazzo, R. (2004). Derandomizing polynomial identity tests means proving circuit lower bounds. Computational Complexity 13. [https://doi.org/10.1007/s00037-004-0182-6](https://doi.org/10.1007/s00037-004-0182-6)

## Brain Hooks

- Folded concept: [[Schwartz-Zippel Lemma]]
- Verification path: [[Claim Verification Flow]]
- Source intake path: [[Source Intake Workflow]]
