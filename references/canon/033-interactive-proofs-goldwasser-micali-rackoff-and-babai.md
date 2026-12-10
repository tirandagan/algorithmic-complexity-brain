---
generated_by: "brainstein"
type: "canon"
title: "033. Goldwasser, Micali and Rackoff (1989) and Babai (1985) - Interactive Proof Syste"
created: "2026-12-10"
updated: "2026-12-10"
status: "distilled"
confidence: "evidence-based"
tags:
  - "confidence/evidence-based"
---

# 033. Goldwasser, Micali and Rackoff (1989) and Babai (1985) - Interactive Proof Systems

Ledger: 033 | confidence: evidence-based | fold: [[Interactive Proofs]] | lectures: L21-L22 | status: distilled.

## What It Established

Paraphrase: Goldwasser, Micali and Rackoff defined interactive proof systems with a probabilistic polynomial-time verifier and an all-powerful prover, and introduced zero knowledge; Babai independently defined the public-coin Arthur-Merlin version. Goldwasser and Sipser showed private coins add no power, and Goldreich, Micali and Wigderson gave the interactive proof for graph non-isomorphism.

## What It Does Not Establish

It does not say how large IP is: that IP = PSPACE came only in 1990 (Lund, Fortnow, Karloff, Nisan; Shamir). It also does not put graph isomorphism in P or show it NP-complete.

## Why It Matters For CS 601

L21's IP model (honest prover, crooked prover, 2/3 and 1/3) and the protocol showing the complement of ISO is in IP.

## Ledger Sources

- `goldwasser-micali-rackoff-1989-knowledge`: Goldwasser, S., Micali, S. and Rackoff, C. (1989). The knowledge complexity of interactive proof systems. SIAM Journal on Computing 18(1). [https://doi.org/10.1137/0218012](https://doi.org/10.1137/0218012)
- `babai-1985-arthur-merlin`: Babai, L. (1985). Trading group theory for randomness. STOC 1985. [https://doi.org/10.1145/22145.22192](https://doi.org/10.1145/22145.22192)
- `goldwasser-sipser-1986-coins`: Goldwasser, S. and Sipser, M. (1986). Private coins versus public coins in interactive proof systems. STOC 1986. [https://doi.org/10.1145/12130.12137](https://doi.org/10.1145/12130.12137)
- `goldreich-micali-wigderson-1991-zk`: Goldreich, O., Micali, S. and Wigderson, A. (1991). Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems. Journal of the ACM 38(3). [https://doi.org/10.1145/116825.116852](https://doi.org/10.1145/116825.116852)

## Brain Hooks

- Folded concept: [[Interactive Proofs]]
- Verification path: [[Claim Verification Flow]]
- Source intake path: [[Source Intake Workflow]]
