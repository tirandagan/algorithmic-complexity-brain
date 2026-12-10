---
type: "concept"
title: "Vertex Cover Approximation"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.5, 10.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L16 NP-Completeness and Approximation I]]"
  - "[[Approximation Algorithms]]"
  - "[[NP-Complete Problems]]"
  - "[[Set Cover Greedy Approximation]]"
  - "[[Hardness of Approximation]]"
source_urls:
  - "https://doi.org/10.1137/0211045"
  - "https://doi.org/10.1016/j.jcss.2007.06.019"
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://doi.org/10.1017/CBO9780511921735"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
---

# Vertex Cover Approximation

Finding a minimum vertex cover is NP-hard (Sipser Theorem 7.44), but getting within a factor 2 is easy, in two different ways. The **maximal-matching algorithm** takes both endpoints of any uncovered edge until every edge is covered; the edges it picks are disjoint, and each needs its own vertex in any cover. **LP rounding** solves the fractional relaxation and keeps every vertex with value at least $\tfrac12$; it also handles vertex weights. Whether any polynomial-time algorithm beats 2 is a famous open question.

> [!definition] Minimum vertex cover and the two 2-approximations (L16 slides 15 to 20)
> A **vertex cover** of $G = (V, E)$ is $C \subseteq V$ meeting every edge; with weights $w : V \to \mathbb{R}_{>0}$ the goal is minimum $w(C)$.
> **Matching algorithm:** while an edge $(u, v)$ is uncovered, add $u$ and $v$ to $C$ and delete all edges at $u$ or $v$. Output $C$, with $|C| \le 2\,\mathrm{OPT}$, in $O(|V| + |E|)$ time.
> **LP rounding:** solve "minimize $\sum_v w_v x_v$ s.t. $x_u + x_v \ge 1$ for all $(u, v) \in E$, $0 \le x_v \le 1$"; output $S = \{v : x_v^* \ge \tfrac12\}$, with $w(S) \le 2\,\mathrm{OPT}_{LP} \le 2\,\mathrm{OPT}$.

## Intuition

- **Disjoint edges are witnesses.** If $k$ edges share no endpoint, every cover spends $k$ separate vertices on them. A *maximal* set of disjoint edges is found greedily, and taking both endpoints of each covers everything (otherwise some edge would be disjoint from all of them and maximality would fail).
- **Fractional covers are cheaper, but not by more than half.** The LP may "half-cover" vertices; doubling every value $\ge \tfrac12$ to 1 at most doubles the cost and never uncovers an edge, because each edge has an endpoint with $x \ge \tfrac12$.
- **The same factor, different strengths.** The matching bound only counts vertices, so it fails with weights; the LP proof is term by term, so weights go through unchanged.

## Picture

![[L16-vertex-cover-anim.svg]]
*Notice: the three bold matching edges force $\mathrm{OPT} \ge 3$; the algorithm pays 6, the optimum $\{b, d, e\}$ pays 3.*

```mermaid
flowchart LR
  G["Graph G with weights"] --> LP["LP relaxation: x_u + x_v ≥ 1, 0 ≤ x ≤ 1"]
  LP --> X["Optimal fractional x*"]
  X --> R["Keep v iff x*_v ≥ 1/2"]
  R --> F["Every edge covered: max(x*_u, x*_v) ≥ 1/2"]
  R --> W["w(S) ≤ 2 Σ w_v x*_v = 2 OPT_LP ≤ 2 OPT"]
```
*Notice: the threshold $\tfrac12$ is forced: it is the largest threshold that still covers every edge (a triangle with all values $\tfrac12$ shows any larger one fails).*

## Example and non-example

**Example (tight for the matching algorithm).** On the star $K_{1,n}$ every edge contains the center, so the first pick puts the center and one leaf in $C$ and covers everything: $|C| = 2$ while $\mathrm{OPT} = 1$. On a perfect matching of $n/2$ disjoint edges the algorithm also takes all $n$ vertices against $\mathrm{OPT} = n/2$. The factor 2 cannot be improved for this algorithm.

**Example (LP on $K_n$).** All $x_v = \tfrac12$ is optimal with value $n/2$, while $\mathrm{OPT} = n - 1$. The ratio $2 - 2/n$ (the **integrality gap**) shows no rounding of this LP can be certified below 2 by comparing to $\mathrm{OPT}_{LP}$ alone.

**Non-example (one endpoint only).** Adding just one endpoint per picked edge is still a cover but has no constant ratio: on $K_{1,n}$ it may add all $n$ leaves. The picked edges share the center, so they are not a lower-bound witness.

**Non-example (weights with the matching algorithm).** On one edge $(u, v)$ with $w_u = 1$, $w_v = 10^9$, the matching algorithm pays $10^9 + 1$ against $\mathrm{OPT} = 1$. Use LP rounding for weights.

## How it is used

1. **Lower bound by a packing.** Any family of pairwise disjoint "demands" (here edges) lower-bounds any cover. The same idea bounds $k$-clustering ($k+1$ far-apart points) and appears in charging proofs for Set Cover.
2. **Threshold rounding generalizes.** If every element lies in at most $f$ sets, keeping sets with $x_i^* \ge 1/f$ is an $f$-approximation for weighted Set Cover; Vertex Cover is $f = 2$ ([[L16 NP-Completeness and Approximation I#Practice problems]], Problem 16.5).
3. **Reductions to Vertex Cover inherit the factor only if they preserve costs.** The complement map to Independent Set preserves exact optimality but **not** ratios ([[Hardness of Approximation]]).
4. **Self-reducibility.** With a decision oracle, an optimal cover is found by trying to commit vertices one at a time (L16 slide 11), so decision and optimization are polynomially equivalent.

## Common mistakes

- Thinking the algorithm needs a **maximum** matching. A maximal one suffices; the proof uses disjointness plus maximality.
- Writing "no two edges of $C$ share a vertex" (slide 17 typo). $C$ is a set of vertices; it is the matching $A$ whose edges are disjoint.
- Rounding with $x_v^* > \tfrac12$. On a triangle the optimal LP solution is all $\tfrac12$ and strict rounding keeps nothing.
- Claiming Vertex Cover is NP-hard to approximate within $2 - \varepsilon$. That is known only under the Unique Games Conjecture (Khot and Regev 2008). Unconditionally, NP-hardness is known for factors up to about $1.36$ (Dinur and Safra 2005) and $\sqrt2 - \varepsilon$ (Khot, Minzer and Safra 2018).
- Treating the reduction $\text{VERTEX-COVER} \le_p \text{SET-COVER}$ as evidence about Vertex Cover; it is evidence about Set Cover.

## Where it appears

- [[L15 NP-Complete Problems]]: Vertex Cover is NP-complete via Independent Set.
- [[L16 NP-Completeness and Approximation I]]: matching algorithm, ILP formulation, LP rounding, decision vs. search.
- [[Set Cover Greedy Approximation]]: Vertex Cover is Set Cover with every element in exactly two sets.
- [[Approximation Algorithms]]: the canonical first example of a ratio proof.

## Sources

- Karp, R. M. (1972). Reducibility Among Combinatorial Problems. [link](https://doi.org/10.1007/978-1-4684-2001-2_9)
- Hochbaum, D. S. (1982). Approximation algorithms for the set covering and vertex cover problems. [link](https://doi.org/10.1137/0211045)
- Khot, S., and Regev, O. (2008). Vertex cover might be hard to approximate to within 2 − ε. [link](https://doi.org/10.1016/j.jcss.2007.06.019)
- Williamson, D. P., and Shmoys, D. B. (2011). The Design of Approximation Algorithms, Ch. 1. [link](https://doi.org/10.1017/CBO9780511921735)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.5, §10.1. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Approximation Algorithms]]
- [[Set Cover Greedy Approximation]]
- [[Hardness of Approximation]]
- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[L15 NP-Complete Problems]]
- [[L16 NP-Completeness and Approximation I]]
- [[Reduction Atlas]]
- [[Lab Hub]]
