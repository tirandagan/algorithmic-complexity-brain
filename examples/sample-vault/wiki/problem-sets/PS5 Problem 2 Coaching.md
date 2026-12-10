---
type: "coaching"
title: "PS5 Problem 2 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 15
sipser: "7.3, 7.5"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L15 NP-Complete Problems]]"
  - "[[NP-Complete Problems]]"
  - "[[Polynomial-Time Reductions]]"
  - "[[Big-O and Time Complexity]]"
source_urls:
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://dl.acm.org/doi/book/10.5555/578533"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
---

# PS5 Problem 2 Coaching

You are asked to turn the airline bag-packing optimization problem (choose items within a weight limit to maximize total value) into a decision language and prove that language NP-complete.

> [!abstract] What this exercises
> - Turning an optimization problem into a language: [[L15 NP-Complete Problems]] (TSP's budget $D$, independent set's size $k$), [[NP-Complete Problems]].
> - Membership in $\mathbf{NP}$ with numbers in binary: [[The Class NP]].
> - Choosing a source problem and reducing in the right direction: [[Polynomial-Time Reductions]].
> - Pseudo-polynomial versus polynomial: [[Big-O and Time Complexity]], [[L13 Time Complexity#Exam traps]].

## Hint ladder

> [!hint]- Hint 1
> "Maximize the value" is not a yes/no question. Every NP-complete optimization problem in L15 becomes a language by adding a **threshold** to the input (TSP adds a budget $D$, independent set adds a size $k$). Add one here, and write the language as a set of encoded tuples: what is in the tuple, and what must exist for it to be a yes-instance?

> [!hint]- Hint 2
> For membership in $\mathbf{NP}$: what is the certificate, and how long are the sums the verifier computes, given that weights and values are written in binary? For hardness, look at the problems proved NP-complete in L15. One of them already asks whether some subset of given positive integers hits an **exact** target. That is your source problem.

> [!hint]- Hint 3
> An exact equality $\sum_{i\in S}a_i = t$ is the same as two inequalities, $\le t$ and $\ge t$. Your language has one constraint of each kind. How should each item's weight and value, the weight limit, and the value threshold be set from a subset-sum instance $\langle a_1,\dots,a_m, t\rangle$ so that a subset meets both constraints exactly when it hits $t$? The problem says the total weight of all items **exceeds** the limit: decide whether your reduction must respect that, and if so, how to handle subset-sum instances where $\sum a_i\le t$.

## Parallel worked example

[[L15 NP-Complete Problems#Practice problems]], Problem 15.3 ($\mathrm{SUBSET\text{-}SUM}\le_{\mathrm{P}}\mathrm{PARTITION}$). It reduces from the same source and shows the moves you will need: computing new numbers from the instance in polynomial time (in binary), mapping trivially decidable corner cases to fixed yes- or no-instances, and proving both directions with explicit sums. Your reduction is shorter; the corner case about the total weight is where most of the care goes.

## Self-check before you submit

- [ ] My language is a precise set of encoded tuples, with the threshold included and numbers in binary.
- [ ] Membership in $\mathbf{NP}$: certificate, polynomial length, verifier time in terms of bit lengths.
- [ ] The reduction goes **from** a known NP-complete problem **to** my language and handles every instance of the source, including corner cases.
- [ ] Both directions are proved with explicit sums.
- [ ] I checked any side condition stated in the problem (total weight exceeds the limit).
- [ ] I did not claim the $O(nW)$ dynamic program puts the problem in $\mathbf{P}$, and I can say in one sentence why it does not.

## Related

- [[L15 NP-Complete Problems]]
- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[The Class NP]]
- [[Big-O and Time Complexity]]
- [[PS5 Problem 1 Coaching]]
- [[PS5 Problem 3 Coaching]]
- [[Approximation Algorithms]]
