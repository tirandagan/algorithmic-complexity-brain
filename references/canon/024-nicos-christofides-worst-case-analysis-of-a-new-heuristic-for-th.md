---
generated_by: "brainstein"
type: "canon"
title: "024. Nicos Christofides - Worst-Case Analysis of a New Heuristic for the Travelling S"
created: "2026-12-09"
updated: "2026-12-10"
status: "distilled"
confidence: "evidence-based"
tags:
  - "confidence/evidence-based"
---

# 024. Nicos Christofides - Worst-Case Analysis of a New Heuristic for the Travelling S

Ledger: 024 | confidence: evidence-based | fold: [[TSP Approximation]] | lectures: L17 | status: distilled.

## What It Established

Paraphrase: Christofides gave a 3/2-approximation for metric TSP: minimum spanning tree plus a minimum-weight perfect matching on odd-degree vertices, then shortcut an Euler tour. (Serdyukov found the same algorithm independently.)

## What It Does Not Establish

The 3/2 bound stood until Karlin, Klein and Oveis Gharan (2021) improved it by a tiny constant; without the triangle inequality no constant-factor approximation exists unless P = NP.

## Why It Matters For CS 601

L17 compares the double-tree 2-approximation with Christofides' refinement.

## Ledger Sources

- `christofides-1976`: Nicos Christofides (2022; orig. CMU GSIA Tech. Rep. 388, 1976). Worst-case analysis of a new heuristic for the travelling salesman problem. Operations Research Forum, 3, Article 20. [https://doi.org/10.1007/s43069-021-00101-z](https://doi.org/10.1007/s43069-021-00101-z)
- `karlin-klein-oveis-gharan-2021`: Anna R. Karlin, Nathan Klein, and Shayan Oveis Gharan (2021). A (slightly) improved approximation algorithm for metric TSP. Proceedings of the 53rd Annual ACM SIGACT Symposium on Theory of Computing (STOC 2021), pp. 32-45. [https://doi.org/10.1145/3406325.3451009](https://doi.org/10.1145/3406325.3451009)
- `waterloo-tsp`: Applegate, D., Bixby, R., Chvatal, V., & Cook, W. (1998-present). Traveling Salesman Problem (USA13509 and Concorde). University of Waterloo. [https://www.math.uwaterloo.ca/tsp/](https://www.math.uwaterloo.ca/tsp/)

## Brain Hooks

- Folded concept: [[TSP Approximation]]
- Verification path: [[Claim Verification Flow]]
- Source intake path: [[Source Intake Workflow]]
