---
type: "concept"
title: "The Class P"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L13 Time Complexity]]"
  - "[[Big-O and Time Complexity]]"
  - "[[The Class NP]]"
  - "[[P versus NP]]"
source_urls:
  - "https://doi.org/10.4153/CJM-1965-045-4"
  - "https://plato.stanford.edu/entries/computational-complexity/"
  - "https://doi.org/10.1016/S0019-9958(67)80007-X"
  - "https://doi.org/10.4007/annals.2004.160.781"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=complexity"
  - "https://computation-theory-app.vercel.app/learn?topic=p-np"
---

# The Class P

$\mathbf{P}$ is the class of languages decidable in polynomial time by a deterministic single-tape Turing machine. It matters not because $n^{100}$ is fast (it is not) but because it is **robust**: every reasonable deterministic model gives the same class, and polynomial-time subroutines compose into polynomial-time algorithms. It is the formal stand-in for "efficiently solvable" (the Cobham-Edmonds thesis).

> [!definition] Definition 7.12 (Sipser): P
> $$\mathbf{P} = \bigcup_{k\ge 1}\mathrm{TIME}(n^k).$$
> A language is in $\mathbf{P}$ iff some deterministic TM decides it within $O(n^k)$ steps on every input of length $n$, for some fixed $k$.

## Intuition

Two facts make $\mathbf{P}$ the right class to build on. First, **model invariance**: a multitape machine, a RAM, or a program in Java can be simulated on one tape with only polynomial slowdown (Theorem 7.8 and the Extended Church-Turing Thesis), so membership in $\mathbf{P}$ does not depend on which you pick. Second, **closure under composition**: a polynomial of a polynomial is a polynomial, so calling a polynomial-time subroutine polynomially many times, on inputs of polynomial size, stays in $\mathbf{P}$. Typical members avoid brute force by exploiting structure: graph search instead of enumerating paths, Euclid instead of trial division, dynamic programming instead of enumerating derivations.

## Picture

![[L13-input-size-and-simulation.svg]]
*Left: the same 100-bit input is exponential for trial division and polynomial for Euclid. Right: deterministic model changes stay inside $\mathbf{P}$; removing nondeterminism, as far as anyone knows, does not.*

```mermaid
flowchart LR
    A["A ∈ P, B ∈ P"] --> U["A ∪ B, A ∩ B, complement of A"]
    A --> C["AB and A* (dynamic programming)"]
    R["A ≤p B and B ∈ P"] --> D["A ∈ P (Theorem 7.31)"]
    U --> P["all in P"]
    C --> P
    D --> P
```
*$\mathbf{P}$ is closed under the Boolean operations, concatenation, star, and polynomial-time reductions toward it.*

## Example and non-example

- **Examples** (each with the reason): $\mathrm{PATH}$ (mark reachable vertices, at most $|V|$ rounds; Theorem 7.14); $\mathrm{RELPRIME}$ (Euclid, $O(n)$ divisions on $n$-bit numbers; Theorem 7.15); every CFL (CYK in $O(n^3)$; Theorem 7.16); $\mathrm{2CNFSAT}$ (strongly connected components); $\mathrm{HORNSAT}$ (unit propagation); $\mathrm{PRIMES}$ (Agrawal, Kayal and Saxena 2004); $A_{\mathrm{DFA}}$ and $E_{\mathrm{DFA}}$ (simulation and reachability).
- **Non-example (proved):** the time hierarchy theorem gives languages in $\mathbf{EXPTIME}$ that are not in $\mathbf{P}$; a natural one is deciding who wins generalized chess on an $n\times n$ board, which is EXPTIME-complete (Fraenkel and Lichtenstein 1981).
- **Not known either way:** $\mathrm{SAT}$, $\mathrm{CLIQUE}$, $\mathrm{HAMPATH}$. Not having found a polynomial algorithm is not a proof that none exists; see [[P versus NP]].
- **Trap:** "factor both numbers and compare" is a correct algorithm for $\mathrm{RELPRIME}$ but not a polynomial one. Membership in $\mathbf{P}$ needs *some* polynomial algorithm, not every algorithm.

## How it is used

**Template for "show $L\in\mathbf{P}$"** (the shape of [[PS4 Problem 2 Coaching|PS4 Problems 2]], [[PS4 Problem 3 Coaching|3]] and [[PS4 Problem 4 Coaching|4]]):
1. Fix the encoding and say what $n$ is (for numbers: total number of bits).
2. Give the algorithm in stages.
3. Prove it correct (often an invariant or an algebraic characterization).
4. Bound the number of stage executions by a polynomial in $n$ and the cost of each by a polynomial in $n$, including the **size of intermediate values** (numbers must not grow to exponentially many bits).
5. Conclude by Theorem 7.8 / Extended Church-Turing that a single-tape TM also runs in polynomial time.

**Downward transfer:** if $A\le_{\mathrm{P}} B$ and $B\in\mathbf{P}$ then $A\in\mathbf{P}$ (Theorem 7.31). Reductions to a problem already in $\mathbf{P}$ (graph reachability, linear algebra over $\mathbb F_2$, DFA emptiness) are often the fastest route.

## Common mistakes

- Counting steps in the **value** of a number instead of its bit length.
- Forgetting intermediate blowup: computing $a^b$ exactly before reducing mod $p$ creates a number with about $b\log_2 a$ bits.
- Converting an NFA to a DFA inside a "polynomial" algorithm: the subset construction can be exponential.
- Believing $\mathbf{P}$ means practical, or that a problem outside $\mathbf{P}$ is hopeless on real instances.
- Confusing "in $\mathbf{P}$" with "in $\mathrm{TIME}(n)$" or any other fixed exponent.

## Where it appears

- [[L13 Time Complexity]]: definition, PATH, RELPRIME, CFLs.
- [[L14 NP and the Cook-Levin Theorem]]: $\mathbf{P}\subseteq\mathbf{NP}\cap\mathbf{coNP}$ and Theorem 7.31.
- [[L15 NP-Complete Problems]]: 2SAT and 2COLOR in $\mathbf{P}$ against their NP-complete 3-versions.
- [[L16 NP-Completeness and Approximation I]]: approximation algorithms are polynomial-time algorithms with a quality guarantee.
- [[L18 Space Complexity]]: $\mathbf{P}\subseteq\mathbf{PSPACE}$.

## Sources

- Edmonds, J. (1965). Paths, trees, and flowers. [link](https://doi.org/10.4153/CJM-1965-045-4)
- Dean, W. (2021). Computational Complexity Theory (Cobham-Edmonds thesis). Stanford Encyclopedia of Philosophy. [link](https://plato.stanford.edu/entries/computational-complexity/)
- Younger, D. H. (1967). Recognition and parsing of context-free languages in time $n^3$. [link](https://doi.org/10.1016/S0019-9958(67)80007-X)
- Agrawal, M., Kayal, N., and Saxena, N. (2004). PRIMES is in P. [link](https://doi.org/10.4007/annals.2004.160.781)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.2. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L13 Time Complexity]]
- [[Big-O and Time Complexity]]
- [[The Class NP]]
- [[P versus NP]]
- [[Polynomial-Time Reductions]]
- [[Church-Turing Thesis]]
- [[Complexity Class Zoo]]
- [[PS4 Problem 2 Coaching]]
