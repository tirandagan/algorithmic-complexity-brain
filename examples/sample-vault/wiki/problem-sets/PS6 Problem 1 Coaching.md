---
type: "coaching"
title: "PS6 Problem 1 Coaching"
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
  - "[[Set Cover Greedy Approximation]]"
  - "[[L17 Approximation Algorithms II]]"
  - "[[L16 NP-Completeness and Approximation I]]"
  - "[[Approximation Algorithms]]"
source_urls:
  - "https://doi.org/10.1287/moor.4.3.233"
  - "https://doi.org/10.1016/S0022-0000(74)80044-9"
  - "https://doi.org/10.1017/CBO9780511921735"
---

# PS6 Problem 1 Coaching

You analyze the greedy algorithm for weighted Set Cover that always buys the set with the lowest cost per newly covered element: (a) bound the "price" charged to the $i$-th covered element by $\mathrm{OPT}/(n - i + 1)$, and (b) turn that into an approximation factor for the whole algorithm.

> [!abstract] What this exercises
> - The core pattern of [[Approximation Algorithms]]: compare the algorithm to $\mathrm{OPT}$ without knowing $\mathrm{OPT}$.
> - Weighted Set Cover from [[L16 NP-Completeness and Approximation I]] (definition, NP-completeness) and [[L17 Approximation Algorithms II]] (IP/LP view, the $O(\log N)$ benchmark set by randomized rounding).
> - Charging (pricing) arguments, as described in [[Set Cover Greedy Approximation]].
> - Averaging: "a sum is small, so some term is small".

> [!warning] Stevens Graduate Student Code of Academic Integrity
> Open one hint at a time and try again before opening the next. These hints never add up to a written solution; the write-up is yours.

## Hint ladder

> [!hint]- Hint 1
> **(a)** Freeze the algorithm at the *start* of the iteration in which $x_i$ becomes covered. Call the set of still-uncovered elements $U'$. How large can $U'$ be at least? Who is guaranteed to be able to cover all of $U'$, and at what total cost?
> **(b)** Every element of $U$ receives a price exactly once. Fix one set $S$ that greedy bought. What do the prices of the elements that $S$ newly covered add up to?

> [!hint]- Hint 2
> **(a)** The sets of an optimal cover together cover $U'$, and their costs add up to $\mathrm{OPT}$. So *on average* they cover $U'$ at a cost of at most $\mathrm{OPT}/|U'|$ per element. To get from "on average" to "some single optimal set", use the fact that for positive numbers, $\min_j \frac{a_j}{b_j} \le \frac{\sum_j a_j}{\sum_j b_j}$. What are your $a_j$ and $b_j$, and why may you drop optimal sets that contain no element of $U'$?
> **(b)** From Hint 1(b), express greedy's total cost as a sum over the elements $x_1, \dots, x_n$.

> [!hint]- Hint 3
> **(a)** Step 2a compares *all* sets, so the set greedy buys has a cost per new element no larger than that of the good optimal set from Hint 2. Now connect $|U'|$ with $n - i + 1$. The problem's own hint says $X$ has $i - 1$ elements; if several elements are covered in the same iteration (numbered in the order they are covered), then at the start of that iteration $X$ has *at most* $i - 1$ elements. Check which way this pushes your inequality and whether that is the way you need.
> **(b)** Substitute (a) into the sum from Hint 2(b), pull out $\mathrm{OPT}$, and reindex with $j = n - i + 1$. Name the sum you get and give a simple upper bound for it in terms of $\ln n$.

## Parallel worked example

See [[L17 Approximation Algorithms II#Practice problems]], **Problem 17.3** (unweighted greedy Set Cover). It uses the same opening move as your part (a): *the optimal sets still cover whatever is left, so by averaging one of them is a good deal, and greedy does at least as well.* It differs in two ways: it has no costs (so it counts elements instead of pricing them), and it finishes with a geometric-decay argument instead of summing prices. The worst-case instance in [[Set Cover Greedy Approximation#Example and non-example]] shows that the bound you prove in part (b) cannot be improved for this algorithm; you can watch it in the [approximation lab](../../labs/approximation-lab.html) ("Harmonic Worst-Case" preset).

## Self-check before you submit

- [ ] You defined $U'$ precisely (uncovered at the **start** of the iteration that covers $x_i$) and proved a lower bound on $|U'|$ in the correct direction.
- [ ] You explained why the optimal sets cover $U'$ and why the relevant ones cost at most $\mathrm{OPT}$ in total.
- [ ] Your averaging step uses only sets with at least one element of $U'$ (no division by zero) and states the inequality it relies on.
- [ ] You used that greedy minimizes cost per new element over **all** remaining sets, including the optimal ones.
- [ ] You handled several elements being covered in the same iteration.
- [ ] Part (b) proves that greedy's total cost **equals** the sum of all prices (each set's cost is split exactly among its new elements; each element is priced once).
- [ ] Your final answer names the approximation factor, bounds it by a simple function of $n$, and says what $n$ is (the size of the universe, not the number of sets).
- [ ] You used that all costs are positive where you divide or compare ratios.

## Related

- [[Set Cover Greedy Approximation]]
- [[Approximation Algorithms]]
- [[Hardness of Approximation]]
- [[Vertex Cover Approximation]]
- [[L16 NP-Completeness and Approximation I]]
- [[L17 Approximation Algorithms II]]
- [[PS6 Problem 2 Coaching]]
- [[PS6 Problem 3 Coaching]]
- [[Proof Techniques]]
- [[Final Review]]
