---
type: "coaching"
title: "PS4 Problem 4 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 13
sipser: "7.2, 7.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L13 Time Complexity]]"
  - "[[L15 NP-Complete Problems]]"
  - "[[The Class P]]"
  - "[[NP-Complete Problems]]"
source_urls:
  - "https://doi.org/10.1145/800133.804350"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=complexity"
  - "https://computation-theory-app.vercel.app/learn?topic=np-lab"
---

# PS4 Problem 4 Coaching

You are asked to prove that $\mathrm{ODD3SAT}$, the set of 3CNF formulas having an assignment under which every clause has an **odd** number of true literals, is in $\mathbf{P}$, following the guided parts A to D (arithmetic mod 2, one linear equation per clause, a system of equations, and a polynomial-time solver).

> [!abstract] What this exercises
> - The template for "show $L\in\mathbf{P}$": [[The Class P]], [[L13 Time Complexity]].
> - Why a small change in the constraint turns an NP-complete problem into an easy one: the 2SAT versus 3SAT cliff and Schaefer's dichotomy in [[L15 NP-Complete Problems#Core ideas]], [[NP-Complete Problems]].
> - Contrast with $\mathrm{3CNFSAT}$, which is NP-complete: [[Cook-Levin Theorem]].

## Hint ladder

> [!hint]- Hint 1 (Part A)
> Work in $\{0,1\}$ with addition and multiplication mod 2. For negation you want an expression in $x$ that swaps 0 and 1; there is an affine one. For $x\vee y$, tabulate all four inputs: a plain sum mod 2 gets the row $x = y = 1$ wrong. Which single extra monomial fixes exactly that row? Notice that the fix is **not linear**, which is why ordinary 3SAT does not become a linear system.

> [!hint]- Hint 2 (Parts B and C)
> "An odd number of the three literal values equal 1" is a statement about the **sum** of the three values mod 2. Write it as an equation, replace each negated literal using Part A, and move constants to the right-hand side. Check the special cases: a variable repeated in a clause ($x + x \equiv 0$), and a clause containing both $x$ and $\overline x$. Then one equation per clause, stacked, gives a matrix equation over $\mathbb F_2$. Argue both directions: an assignment meets the odd-count condition for every clause iff its 0/1 vector solves the system.

> [!hint]- Hint 3 (Part D)
> Use Gaussian elimination, done over $\mathbb F_2$. What are the row operations there, and why can entries never grow beyond one bit? How does the reduced matrix reveal that there is **no** solution? Count row operations and the cost of each in terms of $n$ variables and $m$ clauses, then relate $n$ and $m$ to the length of the encoded formula.

## Parallel worked example

[[L13 Time Complexity#Practice problems]], Problem 13.4 ($\mathrm{HORNSAT}\in\mathbf{P}$). Like $\mathrm{ODD3SAT}$, Horn satisfiability is a restricted form of SAT that lands on the easy side of Schaefer's dichotomy. The parallel is in the presentation: rewrite each clause in a form a polynomial algorithm can exploit (implications there, linear equations here), prove the algorithm finds a solution iff one exists, and bound the number of rounds and the cost per round. The algorithm itself is different: unit propagation there, elimination here.

## Self-check before you submit

- [ ] Part A: I verified both expressions on every row of the truth table.
- [ ] Part B: I proved "clause has an odd number of true literals $\iff$ its equation holds", including repeated variables and $x$ with $\overline x$ in one clause.
- [ ] I noted why an odd-count assignment satisfies $\phi$ in the ordinary sense as well.
- [ ] Part C: I proved the system is solvable iff $\phi\in\mathrm{ODD3SAT}$, in both directions.
- [ ] Part D: my elimination works over $\mathbb F_2$ (no division by 2, no fractions) and I explained how inconsistency is detected.
- [ ] I bounded the time polynomially in the **input length**, not just in $n$.

## Related

- [[L13 Time Complexity]]
- [[L15 NP-Complete Problems]]
- [[The Class P]]
- [[NP-Complete Problems]]
- [[Cook-Levin Theorem]]
- [[PS4 Problem 2 Coaching]]
- [[PS4 Problem 5 Coaching]]
