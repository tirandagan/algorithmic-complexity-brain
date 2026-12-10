---
type: "concept"
title: "Polynomial-Time Reductions"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Mapping Reducibility]]"
  - "[[NP-Complete Problems]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[L15 NP-Complete Problems]]"
source_urls:
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://doi.org/10.1145/800157.805047"
  - "https://dl.acm.org/doi/book/10.5555/578533"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=redmap-lab"
---

# Polynomial-Time Reductions

A polynomial-time reduction $A\le_{\mathrm{P}} B$ is a fast **compiler** that turns every instance of $A$ into an instance of $B$ with the same answer. It means "$A$ is no harder than $B$, up to polynomial time": a fast algorithm for $B$ gives one for $A$, and hardness of $A$ transfers to $B$. Every NP-completeness proof is one of these, pointed **from** a known hard problem **to** the new one.

> [!definition] Definitions 7.28, 7.29 and 7.34 (Sipser)
> $f:\Sigma^*\to\Sigma^*$ is **polynomial-time computable** if some polynomial-time TM, started on any $w$, halts with exactly $f(w)$ on its tape. $A\le_{\mathrm{P}} B$ if there is such an $f$ with
> $$w\in A\iff f(w)\in B\quad\text{for every } w\in\Sigma^*.$$
> $B$ is **NP-hard** if $A\le_{\mathrm{P}} B$ for every $A\in\mathbf{NP}$, and **NP-complete** if also $B\in\mathbf{NP}$.

## Intuition

It is [[Mapping Reducibility]] from [[L10 Undecidability and Reductions]] with a stopwatch. Picture a black box that solves $B$. To solve $A$, preprocess the input with $f$ and ask the box once, copying its answer. Because $f$ runs in polynomial time, $|f(w)|$ is polynomial in $|w|$, and composing polynomials keeps everything polynomial. The arrow points toward the problem that is "at least as hard": $A\le_{\mathrm{P}} B$ puts $B$ above $A$.

## Picture

![[reduction-atlas.svg]]
*Middle band: the NP-complete reductions of the course, each arrow pointing from the known problem to the problem being proved hard.*

```mermaid
flowchart LR
    W["instance w of A"] --> F["f, poly-time"]
    F --> FW["instance f(w) of B"]
    FW --> MB["decider for B"]
    MB --> ANS["answer for w"]
    H["A is hard"] -.->|"transfers along the arrow"| HB["B is hard"]
    E["B is easy"] -.->|"transfers against the arrow"| EA["A is easy"]
```
*Easiness flows backward along the arrow (Theorem 7.31); hardness flows forward (Theorem 7.36).*

## Example and non-example

- **Example.** $\mathrm{IS}\le_{\mathrm{P}}\mathrm{VC}$ by $\langle G,k\rangle\mapsto\langle G,|V|-k\rangle$, since $S$ is independent iff $V\setminus S$ is a cover. Linear time, and the same map works in the other direction.
- **Example.** $\mathrm{3SAT}\le_{\mathrm{P}}\mathrm{CLIQUE}$ (Sipser Theorem 7.32): one vertex per literal occurrence, edges between non-contradictory literals in different clauses, $k$ = number of clauses.
- **Example.** $\mathrm{HAM\text{-}CYCLE}\le_{\mathrm{P}}\mathrm{TSP}$: distances 1 on edges, 2 on non-edges, budget $n$.
- **Non-example (too slow).** Map a formula to "yes" or "no" by evaluating all $2^n$ assignments: the output is correct, but $f$ is not polynomial-time.
- **Non-example (one direction only).** Map $\langle G,k\rangle$ to a graph that has a $k$-clique whenever $G$ does, but sometimes also when $G$ does not. Without $\Leftarrow$ it is not a reduction.
- **Non-example (wrong direction).** "$\mathrm{CLUSTERING}\le_{\mathrm{P}}\mathrm{SAT}$" is true (Cook-Levin) but proves nothing about the hardness of clustering.

## How it is used

**Template for an NP-hardness reduction $A\le_{\mathrm{P}} X$:**
1. Start from an **arbitrary** instance of the known NP-complete $A$ (usually 3SAT, 3COLOR, VC, HAM, SUBSET-SUM).
2. Build $f(w)$ from gadgets: a **choice** gadget per variable or decision, a **constraint** gadget per clause or requirement, and wiring for consistency.
3. Prove $w\in A\Rightarrow f(w)\in X$: translate a solution forward (the certificate translator).
4. Prove $f(w)\in X\Rightarrow w\in A$: show every solution of $f(w)$ must have the intended shape, then translate it back.
5. Bound the size of $f(w)$ and the time to build it (numbers in binary!).

Choosing the source problem: selection with conflicts, use IS, VC or 3SAT; partition into few classes, use 3COLOR; orderings and tours, use HAM-CYCLE; exact sums and weights, use SUBSET-SUM or PARTITION.

## Common mistakes

- Reversing the direction (the most common lost point; see [[Misconception Catalog]]).
- Proving only one direction of the "iff". The $\Leftarrow$ direction is where gadgets leak.
- Letting $f$ depend on knowing the answer ("if $\phi$ is satisfiable output ..."): $f$ must be computable in polynomial time without solving $A$.
- Forgetting that numbers in $f(w)$ are written in binary, so building a value like $10^{n+k}$ is cheap but building $10^{n+k}$ **items** is not.
- Thinking $f$ must hit every instance of $B$. It may produce only special instances.

## Where it appears

- [[L14 NP and the Cook-Levin Theorem]]: definitions, Theorems 7.31, 7.35, 7.36.
- [[L15 NP-Complete Problems]]: the whole reduction tree.
- [[L16 NP-Completeness and Approximation I]] and [[Hardness of Approximation]]: reductions that preserve gaps.
- [[L19 PSPACE-Completeness]]: the same $\le_{\mathrm{P}}$ defines PSPACE-completeness.
- Coaching: [[PS5 Problem 1 Coaching]], [[PS5 Problem 2 Coaching]], [[PS5 Problem 3 Coaching]].

## Sources

- Karp, R. M. (1972). Reducibility among combinatorial problems. [link](https://doi.org/10.1007/978-1-4684-2001-2_9)
- Cook, S. A. (1971). The complexity of theorem-proving procedures (polynomial-time Turing reductions). [link](https://doi.org/10.1145/800157.805047)
- Garey, M. R., and Johnson, D. S. (1979). Computers and Intractability. [link](https://dl.acm.org/doi/book/10.5555/578533)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Mapping Reducibility]]
- [[Reducibility]]
- [[NP-Complete Problems]]
- [[Cook-Levin Theorem]]
- [[L15 NP-Complete Problems]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
