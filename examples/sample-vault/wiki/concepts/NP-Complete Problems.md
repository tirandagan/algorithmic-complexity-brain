---
type: "concept"
title: "NP-Complete Problems"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.4, 7.5"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L15 NP-Complete Problems]]"
  - "[[Polynomial-Time Reductions]]"
  - "[[Cook-Levin Theorem]]"
  - "[[Approximation Algorithms]]"
source_urls:
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://dl.acm.org/doi/book/10.5555/578533"
  - "https://doi.org/10.1145/1008293.1008294"
  - "https://doi.org/10.1145/800133.804350"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
  - "https://computation-theory-app.vercel.app/learn?topic=redmap-lab"
---

# NP-Complete Problems

An NP-complete problem is a problem in $\mathbf{NP}$ to which every problem in $\mathbf{NP}$ reduces in polynomial time. They are all equally hard up to polynomial factors: a polynomial-time algorithm for any one of them would give one for all of $\mathbf{NP}$, and nobody has found one. Thousands of natural problems from logic, graphs, scheduling and arithmetic are NP-complete, and a small core (3SAT, independent set, vertex cover, clique, 3-coloring, Hamiltonian cycle, TSP, subset sum) supplies the source problems for almost every new proof.

> [!definition] Definition 7.34 (Sipser): NP-complete
> $B$ is **NP-complete** if (1) $B\in\mathbf{NP}$ and (2) $A\le_{\mathrm{P}} B$ for every $A\in\mathbf{NP}$. By Theorem 7.36, (2) can be replaced by: $A\le_{\mathrm{P}} B$ for **one** NP-complete $A$.

## Intuition

Once Cook-Levin made $\mathrm{SAT}$ complete, each further reduction adds a problem to a single equivalence class. The reductions work by **gadgets**: a *choice* gadget forces a consistent truth assignment (a literal pair joined by an edge, a pair of numbers of which exactly one is chosen, a row traversed left or right), and a *constraint* gadget can be completed exactly when its clause has a true literal (one vertex per clause triangle, the 6-node coloring gadget, a clause vertex that can be spliced into a row, a digit column that must reach 4). The edge between easy and hard is often razor thin: 2SAT and 2-coloring are in $\mathbf{P}$, 3SAT and 3-coloring are NP-complete.

## Picture

![[L15-reduction-atlas.svg]]
*Every arrow is "known $\le_{\mathrm{P}}$ new", annotated with its gadget archetype.*

```mermaid
flowchart LR
    S3["3SAT"] -->|"clause triangles + conflict edges"| IS["INDEPENDENT SET"]
    IS -->|"V minus S"| VC["VERTEX COVER"]
    IS -->|"complement graph"| CL["CLIQUE"]
    S3 -->|"palette + 6-node gadget"| C3["3COLOR"]
    S3 -->|"rails + clause detours"| HC["HAM-CYCLE"]
    HC -->|"weights 1 and 2"| TSP["TSP"]
    S3 -->|"carry-free digits"| SS["SUBSET-SUM"]
    SS -->|"two balancing numbers"| PA["PARTITION"]
```
*The gadget that each edge uses, in a few words.*

## Example and non-example

| NP-complete | Certificate | A standard source reduction |
|---|---|---|
| $\mathrm{3SAT}$ | assignment | $\mathrm{CNFSAT}$ by clause splitting |
| $\mathrm{IS}$, $\mathrm{VC}$, $\mathrm{CLIQUE}$ | the vertex set | $\mathrm{3SAT}$; complements |
| $\mathrm{3COLOR}$ | the coloring | $\mathrm{3SAT}$ with palette and OR gadgets |
| $\mathrm{HAMPATH}$, $\mathrm{HAM\text{-}CYCLE}$, $\mathrm{TSP}$ | the path or tour | $\mathrm{3SAT}$ with rails; weights 1 and 2 |
| $\mathrm{SUBSET\text{-}SUM}$, $\mathrm{PARTITION}$, knapsack | the chosen indices | $\mathrm{3SAT}$ with decimal digits |

**Non-examples** (each sits just next to an NP-complete problem):
- $\mathrm{2SAT}$ and $\mathrm{2COLOR}$ are in $\mathbf{P}$ (implication-graph SCCs; bipartiteness).
- $\mathrm{HORNSAT}$ and linear equations mod 2 (the [[PS4 Problem 4 Coaching|ODD3SAT]] family) are in $\mathbf{P}$, as Schaefer's dichotomy predicts.
- Subset sum with numbers written in **unary** is in $\mathbf{P}$: the $O(mW)$ dynamic program is polynomial when $W$ is part of the input length.
- $\mathrm{PRIMES}$ and $\mathrm{COMPOSITES}$ are in $\mathbf{P}$, so they are not NP-complete unless $\mathbf{P}=\mathbf{NP}$.
- $A_{\mathrm{TM}}$ is NP-hard but not NP-complete: it is not in $\mathbf{NP}$.

## How it is used

**The recipe for "prove $X$ NP-complete"** (slide 3):
1. $X\in\mathbf{NP}$: certificate, length bound, verifier, running time.
2. Pick a known NP-complete $A$ whose structure matches $X$ (selection: IS or VC; partition into classes: 3COLOR; ordering: HAM; numbers: SUBSET-SUM).
3. Build $f$ from gadgets; give its running time and output size in the binary encoding.
4. Prove $w\in A\Rightarrow f(w)\in X$ and $f(w)\in X\Rightarrow w\in A$.

**What to do with an NP-complete optimization problem:** approximate it with a guarantee ([[Approximation Algorithms]], [[Vertex Cover Approximation]], [[TSP Approximation]]), exploit special structure, or use exponential but clever search on real instances. Some problems resist approximation too ([[Hardness of Approximation]]).

## Common mistakes

- Proving only the reduction and skipping $X\in\mathbf{NP}$ (that shows NP-hard, not NP-complete).
- Reducing in the wrong direction.
- Using an $O(nW)$ dynamic program as evidence that knapsack or subset sum is in $\mathbf{P}$.
- Assuming that an NP-complete problem is hard on **every** instance. Completeness is about the worst case; random or structured instances may be easy.
- Assuming every problem in $\mathbf{NP}\setminus\mathbf{P}$ must be NP-complete. If $\mathbf{P}\ne\mathbf{NP}$, Ladner's theorem gives problems in between.

## Where it appears

- [[L14 NP and the Cook-Levin Theorem]]: the definition and the first NP-complete problem.
- [[L15 NP-Complete Problems]]: the reduction tree.
- [[L16 NP-Completeness and Approximation I]] and [[L17 Approximation Algorithms II]]: what to do about it.
- Coaching: [[PS5 Problem 1 Coaching]], [[PS5 Problem 2 Coaching]], [[PS5 Problem 3 Coaching]].

## Sources

- Karp, R. M. (1972). Reducibility among combinatorial problems. [link](https://doi.org/10.1007/978-1-4684-2001-2_9)
- Garey, M. R., and Johnson, D. S. (1979). Computers and Intractability. [link](https://dl.acm.org/doi/book/10.5555/578533)
- Stockmeyer, L. J. (1973). Planar 3-colorability is polynomial complete. [link](https://doi.org/10.1145/1008293.1008294)
- Schaefer, T. J. (1978). The complexity of satisfiability problems. [link](https://doi.org/10.1145/800133.804350)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.4 and §7.5. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L15 NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[Cook-Levin Theorem]]
- [[The Class NP]]
- [[P versus NP]]
- [[Approximation Algorithms]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
