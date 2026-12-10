---
type: "coaching"
title: "PS6 Problem 2 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 17
sipser: "7.4, 10.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Approximation Algorithms]]"
  - "[[L16 NP-Completeness and Approximation I]]"
  - "[[L17 Approximation Algorithms II]]"
  - "[[NP-Complete Problems]]"
source_urls:
  - "https://doi.org/10.1145/2157.2158"
  - "https://doi.org/10.1017/CBO9780511921735"
---

# PS6 Problem 2 Coaching

You design two polynomial-time coloring algorithms: (a) color any graph of maximum degree $\Delta$ with at most $\Delta + 1$ colors, and (b) color any **3-colorable** graph on $n$ vertices with $O(\sqrt n)$ colors, proving the coloring is legal and the color count is right.

> [!abstract] What this exercises
> - Approximate coloring as a case of [[Approximation Algorithms]]: 3-coloring is NP-complete ([[NP-Complete Problems]], [[L15 NP-Complete Problems]]), and [[L16 NP-Completeness and Approximation I]] contrasts additive results (planar and edge coloring) with how badly general coloring behaves ([[Hardness of Approximation]]).
> - Pigeonhole counting of "blocked" choices.
> - A degree-threshold case split, as in [[L17 Approximation Algorithms II]] Problem 17.4.
> - Algorithms that use a promise (the graph *is* 3-colorable) without knowing a 3-coloring.

> [!warning] Stevens Graduate Student Code of Academic Integrity
> Open one hint at a time. The hints point at the ideas; the algorithm description and the proofs are yours to write.

## Hint ladder

> [!hint]- Hint 1
> **(a)** Try coloring the vertices one at a time, in any order, from a fixed palette. What is the only thing that could prevent you from coloring the next vertex?
> **(b)** Follow the problem's own hint. Suppose $x$ has more than $\sqrt n$ neighbors. In *some* 3-coloring of $G$ (which you do not know), what colors can the vertices of $N(x)$ have? What does that say about the subgraph induced by $N(x)$, and how hard is it to color that kind of graph in polynomial time?

> [!hint]- Hint 2
> **(a)** When it is $v$'s turn, at most how many of its neighbors can already be colored, and at most how many colors can they block?
> **(b)** Handle one high-degree vertex at a time: color its neighborhood with colors that have **never been used before** and remove those vertices from further consideration. Ask yourself: why can fresh colors never clash with vertices colored earlier or later? Why is the graph that remains still 3-colorable, so the argument can be repeated? (Also decide what happens to $x$ itself.)

> [!hint]- Hint 3
> **(a)** Compare the number of blocked colors with the palette size, then make the argument algorithmic: how do you find a free color, and what is the total running time?
> **(b)** Keep two separate budgets. First: each high-degree round removes more than $\sqrt n$ vertices, so how many rounds can there be, and how many colors does each round spend? Second: once no remaining vertex has degree above $\sqrt n$ *in the remaining graph*, part (a) applies to what is left, again with a fresh palette; how many colors does that cost? Add the budgets and check legality at the boundary between the two phases.

## Parallel worked example

See [[L17 Approximation Algorithms II#Practice problems]], **Problem 17.4** (an independent set of size $\lfloor\sqrt n\rfloor$ in a triangle-free graph). It has the same skeleton as your part (b): a degree threshold near $\sqrt n$ splits the proof into a *high-degree* case, where a neighborhood has special structure that you can exploit (there it is independent; here it is something slightly weaker), and a *low-degree* case, where a simple greedy procedure is good enough because few vertices are blocked at each step (the counting idea of your part (a)). It produces an independent set, not a coloring, and it does not have to combine several rounds, which is the part you must work out.

## Self-check before you submit

- [ ] (a) Your algorithm is stated precisely (order, palette, choice rule), and you proved a free color always exists.
- [ ] (a) You gave a polynomial running time with a one-line justification.
- [ ] (b) You proved the structural claim about $N(x)$ from 3-colorability alone (you never assume a 3-coloring is available to the algorithm).
- [ ] (b) You said how to color that structure in polynomial time (and that it succeeds because of the claim).
- [ ] (b) You explained why using fresh colors per round keeps the whole coloring legal, including edges between vertices colored in different rounds or phases.
- [ ] (b) You accounted for $x$ itself and for vertices removed in earlier rounds.
- [ ] (b) You bounded the number of rounds, the colors per round, and the colors in the final phase, and the total is $O(\sqrt n)$ with an explicit constant.
- [ ] (b) Degrees in the threshold test refer to the **current** remaining graph, and your part (a) bound is applied to that graph.
- [ ] The whole algorithm runs in polynomial time.

## Related

- [[Approximation Algorithms]]
- [[Hardness of Approximation]]
- [[NP-Complete Problems]]
- [[L15 NP-Complete Problems]]
- [[L16 NP-Completeness and Approximation I]]
- [[L17 Approximation Algorithms II]]
- [[PS6 Problem 1 Coaching]]
- [[PS6 Problem 3 Coaching]]
- [[Proof Techniques]]
- [[Final Review]]
