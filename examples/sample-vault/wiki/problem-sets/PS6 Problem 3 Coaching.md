---
type: "coaching"
title: "PS6 Problem 3 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 17
sipser: "10.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L17 Approximation Algorithms II]]"
  - "[[Approximation Algorithms]]"
  - "[[Cook-Levin Theorem]]"
  - "[[Hardness of Approximation]]"
source_urls:
  - "https://doi.org/10.1016/S0022-0000(74)80044-9"
  - "https://doi.org/10.1145/502090.502098"
  - "https://doi.org/10.1017/CBO9780511921735"
---

# PS6 Problem 3 Coaching

You prove, by induction on the number of variables, that a greedy rule for MAX-SAT (repeatedly make true a literal that occurs in the most clauses, simplify, recurse) produces an assignment satisfying at least half of the clauses of any CNF formula.

> [!abstract] What this exercises
> - MAX-SAT approximation from [[L17 Approximation Algorithms II]] (where a *random* assignment satisfies $\sum_k m_k(1 - 2^{-k}) \ge m/2$ clauses in expectation; here you prove a deterministic bound for a different, greedy algorithm).
> - Induction on the size of a recursive algorithm's input.
> - "Each step gains at least as much as it loses" accounting, a standard pattern in [[Approximation Algorithms]].
> - CNF formulas as in [[Cook-Levin Theorem]] and [[NP-Complete Problems]].

> [!warning] Stevens Graduate Student Code of Academic Integrity
> Open one hint at a time. The hints never assemble into a proof; writing the induction is the assignment.

## Hint ladder

> [!hint]- Hint 1
> Write down exactly what you will prove for every $n$: a statement about **every** CNF formula with at most $n$ variables and $m$ clauses. Then look at one step of the algorithm. After it assigns one variable and deletes the clauses that became TRUE or FALSE, what do the remaining clauses look like, and how many variables can they mention? What is the right base case?

> [!hint]- Hint 2
> Suppose the step makes literal $\ell$ true. Split the $m$ clauses into three groups: removed because they became TRUE, removed because they became FALSE, and remaining. Which clauses can possibly become FALSE when only **one** variable has been assigned? Describe that group exactly, in terms of $\bar\ell$.

> [!hint]- Hint 3
> Compare the size of the TRUE group with the size of the FALSE group, using the rule by which $\ell$ was chosen (it occurs in at least as many clauses as any other literal, in particular $\bar\ell$). Then apply the induction hypothesis to the remaining clauses and add the three groups up. Edge cases to check: a clause containing both $\ell$ and $\bar\ell$, a clause containing the same literal twice, and ties in the choice of $\ell$.

## Parallel worked example

See [[L17 Approximation Algorithms II#Practice problems]], **Problem 17.5** (MAX-CUT), parts (b) and (c). There, each time a vertex is placed, the edges it *settles* are split into cut and uncut ones, and the greedy rule guarantees the cut ones are at least half; summing over the steps gives $|E|/2$. Your proof has the same shape: each greedy step permanently settles some clauses, and you must show it satisfies at least as many as it falsifies, then let induction handle the rest. Unlike Problem 17.5, your argument must be an explicit induction on the number of variables and the "settled" items are clauses, not edges. Problem 17.1 and the conditional-expectations construction in [[L17 Approximation Algorithms II#Constructions step by step]] show a *different* (probabilistic) route to a constant-fraction guarantee; do not substitute it for the requested proof.

## Self-check before you submit

- [ ] Your induction statement quantifies over all CNF formulas with at most $n$ variables (or uses strong induction) and states the conclusion "at least $\lceil m/2 \rceil$" or "at least $m/2$" precisely.
- [ ] Your base case is correct and covers the formulas the recursion can actually produce.
- [ ] The three groups (TRUE, FALSE, remaining) partition the clauses, and you justified exactly which clauses land in the FALSE group.
- [ ] You derived the inequality between the TRUE and FALSE groups from the greedy rule, not from luck.
- [ ] You checked that the remaining formula has strictly fewer variables, so the induction hypothesis applies to it.
- [ ] The final arithmetic combines the groups correctly.
- [ ] You handled clauses containing both $\ell$ and $\bar\ell$, repeated literals, and arbitrary tie-breaking.
- [ ] You did not use randomness or expectations in this proof.

## Related

- [[Approximation Algorithms]]
- [[Hardness of Approximation]]
- [[Cook-Levin Theorem]]
- [[NP-Complete Problems]]
- [[L17 Approximation Algorithms II]]
- [[PS6 Problem 1 Coaching]]
- [[PS6 Problem 2 Coaching]]
- [[Proof Techniques]]
- [[Final Review]]
