---
type: "concept"
title: "TSP Approximation"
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
  - "[[L17 Approximation Algorithms II]]"
  - "[[L16 NP-Completeness and Approximation I]]"
  - "[[Approximation Algorithms]]"
  - "[[Hardness of Approximation]]"
  - "[[NP-Complete Problems]]"
source_urls:
  - "https://doi.org/10.1145/321958.321975"
  - "https://doi.org/10.6028/JRES.069B.013"
  - "https://doi.org/10.1007/s43069-021-00101-z"
  - "https://doi.org/10.1145/3406325.3451009"
  - "https://doi.org/10.1017/CBO9780511921735"
---

# TSP Approximation

The Traveling Salesman Problem shows both faces of approximation in one problem. With **arbitrary** edge costs, no polynomial-time algorithm can guarantee any constant factor unless $\mathrm{P} = \mathrm{NP}$, because a gap reduction from Hamiltonian Cycle would let it decide an NP-complete problem. With **metric** costs (the triangle inequality holds), the problem becomes friendly: a minimum spanning tree is a lower bound, an Euler tour of a doubled tree gives a 2-approximation, and Christofides's matching trick gives $3/2$.

> [!definition] TSP, metric TSP, and the two algorithms (L16 slide 24; L17 slides 2 to 30)
> **TSP:** given a complete graph on $V$ with costs $c(u, v) \ge 0$, find a Hamiltonian cycle (tour) of minimum cost $\mathrm{OPT}$. **Metric TSP:** additionally $c(u, w) \le c(u, v) + c(v, w)$ for all $u, v, w$.
> **Double Tree:** MST $T$; double its edges; Euler tour; shortcut repeated vertices. Cost $\le 2\,\mathrm{cost}(T) \le 2\,\mathrm{OPT}$.
> **Christofides (1976; Serdyukov 1978):** MST $T$; minimum-weight perfect matching $M$ on the odd-degree vertices $O$ of $T$; Euler tour of $T \cup M$; shortcut. Cost $\le \mathrm{cost}(T) + \mathrm{cost}(M) \le \tfrac32\mathrm{OPT}$.
> **Inapproximability (Sahni and Gonzalez 1976):** for general costs and every constant $\rho \ge 1$, a polynomial-time $\rho$-approximation implies $\mathrm{P} = \mathrm{NP}$.

## Intuition

- **A tour minus an edge is a spanning tree**, so the cheapest spanning tree costs at most $\mathrm{OPT}$. The MST is the computable lower bound.
- **Trees are not tours, but walks around trees are.** Walking around a tree uses every edge twice. Any closed walk that visits every vertex can be shortened into a tour **if** skipping vertices never costs more: that is exactly the triangle inequality.
- **Only parity matters.** An Euler tour needs every degree even. Doubling all edges fixes parity by brute force; Christofides fixes only the odd vertices, and an optimal tour restricted to those vertices splits into two perfect matchings, so the cheapest one costs at most $\mathrm{OPT}/2$.
- **Without the triangle inequality, shortcuts can be ruinous**, and the gap reduction exploits that: non-edges of the Hamiltonian-cycle instance get a huge cost $\rho|V| + 1$.

## Picture

![[L17-tsp-christofides.svg]]
*Notice: same MST in both panels; Double Tree adds a second copy of every edge, Christofides adds three matching edges on the six odd vertices.*

```mermaid
flowchart LR
  H["HAM-CYCLE instance G = (V, E)"] --> W["Complete graph, n = number of vertices: cost 1 on E, ρn+1 elsewhere"]
  W --> A["Run a hypothetical ρ-approximation"]
  A --> Y["Tour cost ≤ ρn: G is Hamiltonian"]
  A --> N["Tour cost > ρn: G is not"]
```
*Notice: yes-instances have $\mathrm{OPT} = |V|$, no-instances have $\mathrm{OPT} \ge (\rho + 1)|V|$; a factor $\rho$ cannot bridge that gap, so the algorithm would decide HAM-CYCLE.*

## Example and non-example

**Example (metric, both algorithms exact).** The unit square $(0,0), (1,0), (1,1), (0,1)$: $\mathrm{OPT} = 4$, an MST is a 3-edge path of cost 3, Double Tree's Euler walk costs 6 and shortcuts to the perimeter (4), and Christofides matches the two path ends with a cost-1 edge, giving the perimeter directly.

**Example (Double Tree is tight).** A hub joined to $n - 1$ leaves at cost 1, consecutive leaves (around a cycle) at cost 1, all other leaf pairs at cost 2. $\mathrm{OPT} = n$, the star is an MST, and an unlucky Euler tour shortcuts to cost $2n - 2$: the ratio tends to 2 ([[L17 Approximation Algorithms II#Practice problems]], Problem 17.2).

**Non-example (not metric).** The slide-24 instance has $c(u, w) = \rho|V| + 1$ for a non-edge while $c(u, v) + c(v, w) = 2$ through a common neighbor. Shortcutting is not allowed to be free, and no algorithm can guarantee a constant factor.

**Non-example (not a guarantee).** Nearest-neighbor ("always go to the closest unvisited city") is a natural heuristic, but even on metric instances it can be a logarithmic factor off (Rosenkrantz, Stearns and Lewis 1977).

## How it is used

1. **Template:** lower bound from a relaxation of the tour (spanning tree), fix parity cheaply, take an Euler tour, shortcut using the triangle inequality.
2. **Two uses of the triangle inequality in Christofides:** in the algorithm (shortcutting the Euler tour) and in the analysis (shortcutting an optimal tour onto $O$ to bound $\mathrm{cost}(M)$).
3. **Gap reductions:** the slide-24 argument is the prototype of every inapproximability proof; see [[Hardness of Approximation]].
4. **State of the art:** Karlin, Klein and Oveis Gharan (2021) improved $\tfrac32$ by about $10^{-36}$; metric TSP is NP-hard to approximate within a small constant above 1 (about $\tfrac{123}{122}$); Euclidean TSP in the plane has a PTAS (Arora 1998, Mitchell 1999). The gap between these bounds is open.

## Common mistakes

- Using the inapproximability theorem for Euclidean or metric TSP: it applies only to arbitrary costs.
- Computing the matching on all vertices; it is only on the odd-degree vertices of $T$ (an even number by the handshake lemma).
- Using a bipartite matching algorithm; the graph on $O$ is complete, so Edmonds's general weighted matching is needed.
- Copying slide 19's reversed sentence: the MST costs **no more than** any spanning tree, in particular no more than the tour minus an edge.
- Claiming $\mathrm{cost}(T) < \mathrm{OPT}$ unconditionally; strictness needs positive costs, and $\le$ suffices.
- Thinking the 2 or $\tfrac32$ describe typical performance; they are worst-case guarantees and real instances usually do much better.

## Where it appears

- [[L15 NP-Complete Problems]]: HAM-CYCLE and TSP enter the reduction tree.
- [[L16 NP-Completeness and Approximation I]]: slide 24, no constant factor for general TSP.
- [[L17 Approximation Algorithms II]]: Prim, Double Tree, Christofides and the matching lemma.
- [[Approximation Algorithms]] and [[Hardness of Approximation]]: TSP is the standard example on both sides.

## Sources

- Edmonds, J. (1965). Maximum matching and a polyhedron with 0,1-vertices. [link](https://doi.org/10.6028/JRES.069B.013)
- Sahni, S., and Gonzalez, T. (1976). P-complete approximation problems. [link](https://doi.org/10.1145/321958.321975)
- Christofides, N. (1976; published 2022). Worst-case analysis of a new heuristic for the travelling salesman problem. [link](https://doi.org/10.1007/s43069-021-00101-z)
- Karlin, A. R., Klein, N., and Oveis Gharan, S. (2021). A (slightly) improved approximation algorithm for metric TSP. [link](https://doi.org/10.1145/3406325.3451009)
- Williamson, D. P., and Shmoys, D. B. (2011). The Design of Approximation Algorithms, §2.4. [link](https://doi.org/10.1017/CBO9780511921735)

## Related

- [[Approximation Algorithms]]
- [[Hardness of Approximation]]
- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[L15 NP-Complete Problems]]
- [[L16 NP-Completeness and Approximation I]]
- [[L17 Approximation Algorithms II]]
- [[Reduction Atlas]]
- [[Lab Hub]]
