---
type: "concept"
title: "Approximation Algorithms"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "10.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L16 NP-Completeness and Approximation I]]"
  - "[[L17 Approximation Algorithms II]]"
  - "[[Vertex Cover Approximation]]"
  - "[[Set Cover Greedy Approximation]]"
  - "[[TSP Approximation]]"
  - "[[Hardness of Approximation]]"
source_urls:
  - "https://doi.org/10.1016/S0022-0000(74)80044-9"
  - "https://doi.org/10.1137/0211045"
  - "https://doi.org/10.1145/321958.321975"
  - "https://doi.org/10.1007/978-3-662-04565-7"
  - "https://doi.org/10.1017/CBO9780511921735"
  - "https://math.mit.edu/~sipser/book.html"
---

# Approximation Algorithms

An **approximation algorithm** runs in polynomial time and returns a feasible solution whose cost is provably within a fixed factor of optimal on **every** input. It is the main answer to "my problem is NP-complete": give up exactness, keep efficiency and a worst-case guarantee. Because $\mathrm{OPT}$ is exactly what we cannot compute, every guarantee is proved by comparing the algorithm to a **computable bound** on $\mathrm{OPT}$: a lower bound for minimization, an upper bound for maximization.

> [!definition] Approximation ratio (lecture L16 slides 12 to 14; Sipser §10.1 calls it "$k$-optimal")
> Let $\mathrm{OPT}(I) > 0$ be the optimum of instance $I$. A polynomial-time algorithm $\mathcal{A}$ that always returns a feasible solution is
> - a **$\rho$-approximation** for a minimization problem ($\rho \ge 1$) if $\mathcal{A}(I) \le \rho \cdot \mathrm{OPT}(I)$ for all $I$;
> - an **$\alpha$-approximation** for a maximization problem ($\alpha \le 1$, the L17 convention) if $\mathcal{A}(I) \ge \alpha \cdot \mathrm{OPT}(I)$ for all $I$;
> - an **additive** $c$-approximation if $|\mathcal{A}(I) - \mathrm{OPT}(I)| \le c$ for all $I$.
>
> A **PTAS** is a family of $(1 + \varepsilon)$-approximations, one for each fixed $\varepsilon > 0$, each polynomial in $n$ (the exponent may grow with $1/\varepsilon$); an **FPTAS** is polynomial in both $n$ and $1/\varepsilon$. **APX** is the class of optimization problems (with NP-style verifiable solutions) that have some constant-factor approximation.

## Intuition

- **The sandwich.** Find something cheap to compute, $\mathrm{LB}$, with $\mathrm{LB} \le \mathrm{OPT}$; then show $\mathrm{ALG} \le \rho \cdot \mathrm{LB}$. Chaining gives $\mathrm{ALG} \le \rho \cdot \mathrm{OPT}$ without ever knowing $\mathrm{OPT}$.
- **Three families of bounds.** *Combinatorial witnesses:* a maximal matching for Vertex Cover, an MST for metric TSP, $k+1$ far-apart points for $k$-clustering. *Relaxations:* the LP optimum $\mathrm{OPT}_{LP} \le \mathrm{OPT}_{IP}$. *Counting:* "every assignment satisfies at most $m$ clauses", used when an algorithm satisfies $\tfrac78 m$.
- **Worst case, not average case.** A ratio is a promise about every instance, including the adversarial ones. A heuristic that is excellent in practice but has no such promise is not an approximation algorithm in this sense.
- **Reductions do not carry ratios.** Problems that are equivalent for exact solution can be very different to approximate; see [[Hardness of Approximation]].

## Picture

```mermaid
flowchart LR
  I["Instance I"] --> A["Algorithm (polynomial time)"]
  A --> F["Feasible solution, cost ALG"]
  I --> L["Computable bound LB"]
  L --> P1["Lemma: LB ≤ OPT"]
  F --> P2["Lemma: ALG ≤ ρ · LB"]
  P1 --> G["Theorem: ALG ≤ ρ · OPT"]
  P2 --> G
  G --> T["Tightness: an instance with ALG/OPT → ρ"]
```
*Notice: the algorithm box never touches $\mathrm{OPT}$; $\mathrm{OPT}$ appears only in the two lemmas.*

![[L16-approx-spectrum.svg]]
*Notice: the same reduction tree splits into additive, constant-factor, logarithmic and non-approximable problems.*

## Example and non-example

**Example (constant factor).** Maximal matching for Vertex Cover: take both endpoints of any uncovered edge until none is left. The picked edges are disjoint, so $\mathrm{OPT} \ge |A|$, and $|C| = 2|A|$: a 2-approximation. Details: [[Vertex Cover Approximation]].

**Example (maximization).** A uniformly random assignment satisfies $\tfrac78 m \ge \tfrac78\mathrm{OPT}$ clauses of a 3-CNF formula in expectation, and conditional expectations make it deterministic ([[L17 Approximation Algorithms II]]). Here the bound used is the upper bound $\mathrm{OPT} \le m$.

**Non-example (no guarantee).** "Repeatedly add a vertex of maximum degree" sounds smarter than the matching algorithm but can be a logarithmic factor off ([[L16 NP-Completeness and Approximation I#Practice problems]], Problem 16.4). Without a proof against a bound on $\mathrm{OPT}$, a plausible greedy rule is only a heuristic.

**Non-example (impossible).** For TSP with arbitrary costs, no constant $\rho$ works unless $\mathrm{P} = \mathrm{NP}$ (Sahni and Gonzalez 1976): the gap reduction from HAM-CYCLE separates $\mathrm{OPT} = |V|$ from $\mathrm{OPT} > \rho|V|$. See [[TSP Approximation]].

## How it is used

1. **Proof template.** (i) The output is feasible. (ii) A lower bound $\mathrm{LB} \le \mathrm{OPT}$ (or upper bound for maximization). (iii) $\mathrm{ALG} \le \rho \cdot \mathrm{LB}$. (iv) Polynomial running time. (v) Optional: a tight example.
2. **LP relaxation and rounding.** Write the problem as a 0-1 program, relax to $0 \le x \le 1$, solve in polynomial time, round. Threshold rounding (Vertex Cover, $f$-frequency Set Cover) and randomized rounding (weighted Set Cover) are the two patterns in the course.
3. **Greedy with charging.** Distribute the algorithm's cost over the items it serves and bound each item's charge by a share of $\mathrm{OPT}$ (greedy Set Cover; see [[Set Cover Greedy Approximation]] and [[PS6 Problem 1 Coaching]]).
4. **Randomize, then derandomize.** Show a random choice is good in expectation, then fix choices one at a time so the conditional expectation never drops ([[PS6 Problem 3 Coaching]] uses a deterministic cousin of this idea).
5. **Structure first.** Many approximations exploit a property the hard instances lack: the triangle inequality (metric TSP), planarity (coloring), bounded frequency $f$ (Set Cover).

## Common mistakes

- **Comparing to the wrong thing.** A proof that says "ALG $\le 2 \cdot$ something" proves nothing unless that something is $\le \mathrm{OPT}$.
- **Ratio direction for maximization.** For a maximization problem, a "2-approximation" in the $\rho \ge 1$ convention means $\mathrm{ALG} \ge \mathrm{OPT}/2$; L17 writes this as $\alpha = \tfrac12$. State your convention.
- **Forgetting feasibility.** A cheap infeasible output is worthless; randomized algorithms must also bound the probability of infeasibility.
- **Average-case evidence.** Running on random inputs and observing ratio 1.1 does not establish a worst-case ratio.
- **Assuming hardness transfers.** $\le_p$ preserves exact hardness, not approximation ratios.
- **Calling 2 "optimal" for Vertex Cover.** Whether one can do better than 2 is open; only conditional (Unique Games) lower bounds match it.

## Where it appears

- [[L16 NP-Completeness and Approximation I]]: definitions, additive approximations, Vertex Cover (matching and LP), $k$-clustering, general-TSP inapproximability.
- [[L17 Approximation Algorithms II]]: metric TSP (Double Tree, Christofides), MAX-3CNF, randomized rounding for Set Cover.
- [[PS6 Problem 1 Coaching]], [[PS6 Problem 2 Coaching]], [[PS6 Problem 3 Coaching]]: greedy Set Cover, approximate coloring, greedy MAX-SAT.
- [[NP-Complete Problems]] and [[P versus NP]]: why approximation is needed at all.

## Sources

- Johnson, D. S. (1974). Approximation algorithms for combinatorial problems. [link](https://doi.org/10.1016/S0022-0000(74)80044-9)
- Sahni, S., and Gonzalez, T. (1976). P-complete approximation problems. [link](https://doi.org/10.1145/321958.321975)
- Hochbaum, D. S. (1982). Approximation algorithms for the set covering and vertex cover problems. [link](https://doi.org/10.1137/0211045)
- Vazirani, V. V. (2001). Approximation Algorithms. [link](https://doi.org/10.1007/978-3-662-04565-7)
- Williamson, D. P., and Shmoys, D. B. (2011). The Design of Approximation Algorithms. [link](https://doi.org/10.1017/CBO9780511921735)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §10.1. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Vertex Cover Approximation]]
- [[Set Cover Greedy Approximation]]
- [[TSP Approximation]]
- [[Hardness of Approximation]]
- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[P versus NP]]
- [[L16 NP-Completeness and Approximation I]]
- [[L17 Approximation Algorithms II]]
- [[Proof Techniques]]
- [[Lab Hub]]
