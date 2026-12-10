---
type: "concept"
title: "Set Cover Greedy Approximation"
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
  - "[[PS6 Problem 1 Coaching]]"
  - "[[Approximation Algorithms]]"
  - "[[Hardness of Approximation]]"
source_urls:
  - "https://doi.org/10.1016/S0022-0000(74)80044-9"
  - "https://doi.org/10.1016/0012-365X(75)90058-8"
  - "https://doi.org/10.1287/moor.4.3.233"
  - "https://doi.org/10.1007/BF02579324"
  - "https://doi.org/10.1145/285055.285059"
  - "https://doi.org/10.1145/2591796.2591884"
  - "https://doi.org/10.1017/CBO9780511921735"
---

# Set Cover Greedy Approximation

The greedy algorithm for (weighted) Set Cover repeatedly buys the set with the **lowest cost per newly covered element**. It is never worse than a factor $H_n = 1 + \tfrac12 + \dots + \tfrac1n \le \ln n + 1$ from optimal, where $n$ is the size of the universe (Johnson 1974, Lovász 1975, Chvátal 1979), and that logarithm is no accident: approximating Set Cover within $(1 - \varepsilon)\ln n$ is NP-hard. Greedy and LP rounding are the two standard routes to the $O(\log n)$ bound, and both appear in this course.

> [!definition] Weighted Set Cover and the greedy rule (L16 slide 2, L17 slide 37; PS6 Problem 1)
> Input: a universe $U$ with $|U| = n$, sets $S_1, \dots, S_m \subseteq U$ whose union is $U$, costs $c(S_i) > 0$. Output: a subcollection covering $U$ of minimum total cost.
> **Greedy:** $X \leftarrow \emptyset$; while $X \ne U$, choose $S$ minimizing $\dfrac{c(S)}{|S \setminus X|}$ among sets with $S \setminus X \ne \emptyset$, buy it, and set $X \leftarrow X \cup S$.
> **Theorem (Chvátal 1979):** the greedy cover costs at most $H_n \cdot \mathrm{OPT}$; more precisely at most $H_d \cdot \mathrm{OPT}$ where $d = \max_i |S_i|$.

## Intuition

- **Cost per new element is the right currency.** A set that is expensive but covers many new elements can be a better deal than a cheap set that covers one. Greedy compares deals, not prices.
- **Charge the cost to the elements.** When greedy buys $S$, spread $c(S)$ evenly over the elements it newly covers. The total of these charges is exactly greedy's cost, so it suffices to bound each element's charge by a fraction of $\mathrm{OPT}$; the harmonic sum appears when you add those fractions. Doing this carefully is [[PS6 Problem 1 Coaching|PS6 Problem 1]], so the argument is not written out here.
- **Why a logarithm and not a constant.** The optimal sets are always available, so greedy always finds a decent deal; but as the uncovered part shrinks, the best available deal can get proportionally worse, and those losses add up like $1/n + 1/(n-1) + \dots$.

## Picture

```mermaid
flowchart LR
  S0["X = ∅ (nothing covered)"] --> Q{"X = U ?"}
  Q -->|"no"| P["Pick S minimizing cost of S per new element"]
  P --> CH["Charge each new element that same per-element cost"]
  CH --> U["X := X ∪ S"]
  U --> Q
  Q -->|"yes"| OUT["Output the bought sets: cost = sum of charges"]
```
*Notice: the loop never looks at $\mathrm{OPT}$; the charges are the bookkeeping device that the proof compares against $\mathrm{OPT}$.*

## Example and non-example

**Example (greedy can lose a factor $H_n$).** Let $U = \{1, \dots, n\}$, one big set $U$ of cost $1 + \varepsilon$, and singletons $\{i\}$ of cost $\tfrac{1}{n - i + 1}$. At step $i$ the remaining big set costs $\tfrac{1+\varepsilon}{n - i + 1}$ per new element, slightly worse than the singleton $\{i\}$, so greedy buys all singletons: total $\tfrac1n + \tfrac1{n-1} + \dots + 1 = H_n$, while $\mathrm{OPT} = 1 + \varepsilon$. The ratio tends to $H_n$, so the theorem is tight for greedy. (This is the "Harmonic Worst-Case" preset of the [approximation lab](../../labs/approximation-lab.html), with $n = 6$: greedy pays $2.45$ against $1.01$.)

**Example (unweighted, the decay argument).** With all costs 1 and an optimal cover of $k$ sets, one of the $k$ optimal sets always covers at least a $1/k$ fraction of what is still uncovered, so greedy shrinks the uncovered part by a factor $(1 - 1/k)$ per step and finishes within $k(\ln n + 1)$ steps. The full proof is [[L17 Approximation Algorithms II#Practice problems]], Problem 17.3.

**Non-example (ignore cost).** "Buy the set covering the most new elements" fails with weights: $U = \{1, 2\}$, $\{1, 2\}$ of cost 100, $\{1\}$ and $\{2\}$ of cost 1. It pays 100; $\mathrm{OPT} = 2$. Scaling the cost makes the ratio unbounded.

**Non-example (ignore coverage).** "Buy the cheapest useful set" also fails: $U$ of cost 1 together with $n$ singletons of cost $\tfrac12$ makes it pay $n/2$ against $\mathrm{OPT} = 1$.

## How it is used

1. **Vertex Cover as Set Cover.** Under the L16 reduction (elements = edges, sets = vertices), unweighted greedy is "pick a vertex of maximum remaining degree", which inherits the $H_n$ guarantee but can be $\Omega(\log n)$ off ([[L16 NP-Completeness and Approximation I#Practice problems]], Problem 16.4); the matching algorithm's factor 2 is better there.
2. **Choosing a method by the instance.** If every element lies in at most $f$ sets, LP threshold rounding gives $f$ (good for small $f$, as in Vertex Cover with $f = 2$). If every set is small ($|S_i| \le d$), greedy gives $H_d$. In general both greedy and randomized rounding ([[L17 Approximation Algorithms II]]) give $O(\log n)$.
3. **Charging (pricing) proofs.** The "distribute the cost over what it buys" pattern reappears in primal-dual algorithms and in online algorithms.
4. **Applications.** Test-suite minimization, sensor and facility placement, choosing software packages that together provide required capabilities (the L16 slide-2 example).

## Common mistakes

- Taking $n$ to be the number of **sets**. The bound is in terms of the universe size $n = |U|$ (or the largest set size $d$).
- Writing $\ln n$ where $H_n$ is meant. $H_n \le \ln n + 1$ and $H_n \ge \ln(n + 1)$; they differ by less than 1, but the theorem is about $H_n$.
- Assuming greedy is optimal for unweighted Set Cover. The decay argument loses a $\ln n$ factor, and there are unweighted instances where greedy is a logarithmic factor off.
- Confusing a set's cost with an element's price. Prices are per newly covered element and are fixed at the moment the element is first covered.
- Believing a constant factor is around the corner. Unless $\mathrm{P} = \mathrm{NP}$, no polynomial-time algorithm achieves $(1 - \varepsilon)\ln n$ (Dinur and Steurer 2014, after Feige 1998); see [[Hardness of Approximation]].

## Where it appears

- [[L16 NP-Completeness and Approximation I]]: Set Cover defined, shown NP-complete from Vertex Cover; the LP $f$-approximation.
- [[L17 Approximation Algorithms II]]: the IP and LP, randomized rounding with $\ln N + 1$ rounds, and the greedy $H_n$ theorem.
- [[PS6 Problem 1 Coaching]]: you prove the greedy bound with prices.
- [[Vertex Cover Approximation]]: the frequency-2 special case.

## Sources

- Johnson, D. S. (1974). Approximation algorithms for combinatorial problems. [link](https://doi.org/10.1016/S0022-0000(74)80044-9)
- Lovász, L. (1975). On the ratio of optimal integral and fractional covers. [link](https://doi.org/10.1016/0012-365X(75)90058-8)
- Chvátal, V. (1979). A greedy heuristic for the set-covering problem. [link](https://doi.org/10.1287/moor.4.3.233)
- Raghavan, P., and Thompson, C. D. (1987). Randomized rounding. [link](https://doi.org/10.1007/BF02579324)
- Feige, U. (1998). A threshold of ln n for approximating set cover. [link](https://doi.org/10.1145/285055.285059)
- Dinur, I., and Steurer, D. (2014). Analytical approach to parallel repetition. [link](https://doi.org/10.1145/2591796.2591884)
- Williamson, D. P., and Shmoys, D. B. (2011). The Design of Approximation Algorithms, Ch. 1. [link](https://doi.org/10.1017/CBO9780511921735)

## Related

- [[Approximation Algorithms]]
- [[Vertex Cover Approximation]]
- [[Hardness of Approximation]]
- [[NP-Complete Problems]]
- [[L16 NP-Completeness and Approximation I]]
- [[L17 Approximation Algorithms II]]
- [[PS6 Problem 1 Coaching]]
- [[Proof Techniques]]
- [[Lab Hub]]
