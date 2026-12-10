---
type: "coaching"
title: "PS4 Problem 3 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 13
sipser: "1.1, 1.2, 7.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L13 Time Complexity]]"
  - "[[The Class P]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Regular Operations and Closure Properties]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=complexity"
  - "https://computation-theory-app.vercel.app/learn?topic=fa-lab"
---

# PS4 Problem 3 Coaching

You are asked to show that the set of DFA descriptions $\langle M\rangle$ whose language equals its own star, $L(M) = L(M)^*$, is in $\mathbf{P}$.

> [!abstract] What this exercises
> - Algorithms on automata that stay polynomial: reachability ($\mathrm{PATH}\in\mathbf{P}$) and product constructions, in [[L13 Time Complexity]] and [[The Class P]].
> - DFA structure and closure under star: [[Deterministic Finite Automata]], [[Regular Operations and Closure Properties]], [[L02 Regular Operations and NFAs]].
> - Why the [[Subset Construction]] is off limits inside a polynomial-time algorithm.

## Hint ladder

> [!hint]- Hint 1
> The tempting plan is: build an NFA for $L(M)^*$, determinize it, and compare with $M$. Ask how many states determinization can produce from an $s$-state NFA. If the answer is exponential, the plan cannot be polynomial, however clever the comparison is. Stay with deterministic machines whose size is polynomial in $|\langle M\rangle|$.

> [!hint]- Hint 2
> Work with languages before automata. For any $A$, which inclusion between $A$ and $A^*$ always holds? For the other inclusion, find **two simple conditions** on $A$ that are together necessary and sufficient: one concerns the empty string, the other concerns concatenating two members of $A$. Prove sufficiency by induction on the number of pieces.

> [!hint]- Hint 3
> Each condition must now be tested on the DFA. The empty-string condition is a one-line check. For the concatenation condition, take a member $u$ of $L(M)$ and let $f$ be the accept state it reaches. Whether $uv\in L(M)$ for **every** $v\in L(M)$ depends only on $f$. Express "every $v\in L(M)$ leads from $f$ into $F$" as an inclusion between two DFA languages, and recall which inclusion test runs in polynomial time. Which accept states $f$ actually need to be tested?

## Parallel worked example

[[L13 Time Complexity#Practice problems]], Problem 13.2 ($\mathrm{SUBSET}_{\mathrm{DFA}}\in\mathbf{P}$ and prefix closure). Part (a) is the polynomial-time inclusion test for DFAs by a product construction and reachability; part (b) shows the other key move, turning a "for all strings" property of $L(M)$ into a property of the states that are reachable (and co-reachable). Your problem needs a characterization like part (b)'s and a test like part (a)'s, combined differently.

## Self-check before you submit

- [ ] I proved the language-level characterization in **both** directions, including the induction for products of many pieces.
- [ ] My algorithm never determinizes an NFA or otherwise builds an exponential-size machine.
- [ ] I restricted attention to states reachable from $q_0$ and explained why unreachable states must be ignored.
- [ ] I handled $L(M) = \emptyset$ and the empty string explicitly.
- [ ] I gave the running time in terms of $|Q|$ and $|\Sigma|$ (and hence the input length), counting how many inclusion tests I run and the cost of each.
- [ ] I used the fact that $M$ is deterministic and total where my argument needs it.

## Related

- [[L13 Time Complexity]]
- [[The Class P]]
- [[Deterministic Finite Automata]]
- [[Regular Operations and Closure Properties]]
- [[Subset Construction]]
- [[PS4 Problem 2 Coaching]]
- [[PS4 Problem 5 Coaching]]
- [[Proof Techniques]]
