---
type: "coaching"
title: "PS5 Problem 3 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 15
sipser: "7.3, 7.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L15 NP-Complete Problems]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[The Class NP]]"
  - "[[Polynomial-Time Reductions]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
  - "https://computation-theory-app.vercel.app/learn?topic=p-np"
---

# PS5 Problem 3 Coaching

You are asked (a) to reduce $\mathrm{3COLORING}$ to $\mathrm{QUADSAT}$, the satisfiable systems of polynomial equalities and inequalities of degree at most 2 with integer coefficients over the **reals**, and (b) to discuss whether $\mathrm{QUADSAT}$ is in $\mathbf{NP}$ and why that is hard to establish.

> [!abstract] What this exercises
> - Encoding a discrete choice with arithmetic constraints, and reducing **from** 3-coloring: [[L15 NP-Complete Problems]], [[Polynomial-Time Reductions]].
> - What a certificate is allowed to be (a finite string of polynomial length): [[The Class NP]], [[L14 NP and the Cook-Levin Theorem#Core ideas]] (Definition 7.18).
> - Honest statements about open questions: [[P versus NP]].

## Hint ladder

> [!hint]- Hint 1 (part a)
> With degree 3 you could force three color values with one cubic equation; here every constraint has degree **at most 2**. Two ways around it: give each vertex **several** variables, each forced into $\{0,1\}$ (which single degree-2 equation does that?), or keep one variable per vertex and use auxiliary variables to keep degrees low. The first is usually cleaner: think of one indicator variable per vertex per color.

> [!hint]- Hint 2 (part a)
> With indicators in $\{0,1\}$, which **linear** constraint says a vertex gets exactly one color? For an edge $\{u,v\}$ and a color, what constraint of degree at most 2 (an equation or an inequality; both are allowed) forbids both endpoints from taking that color? Check every constraint for degree and integer coefficients, count the constraints, and prove both directions: a coloring gives a real solution, and **any** real solution (not only 0/1-looking ones, which your constraints must force) gives a coloring.

> [!hint]- Hint 3 (part b)
> Start from the definition: an $\mathbf{NP}$ certificate is a finite binary string, of length polynomial in the size of the system, that a polynomial-time verifier can check. The natural candidate is a solution itself. So ask: must **every** satisfiable quadratic system over the reals have a solution that can be written down exactly as such a string? Try to build small systems that put pressure on that requirement. Compare with Practice Problem 14.5, where for linear systems over $\mathbb Q$ the answer is yes, and ask which part of that argument survives once products of variables and real values are allowed. Then be careful about what your examples prove. The natural certificate failing does not show that no cleverer certificate exists. Your answer should say what is known and what is open, not claim a resolution. (Status beyond the course: whether $\mathrm{QUADSAT}$ is in $\mathbf{NP}$ is open; deciding real polynomial systems is known to be in $\mathbf{PSPACE}$ (Canny 1988).)

## Parallel worked example

For part (a): [[L15 NP-Complete Problems#Practice problems]], Problem 15.4, reduces $\mathrm{3COLOR}$ to real polynomial systems of degree **3**, with one variable per vertex and the "inverse" trick for $x_i\ne x_j$. Your version has to live within degree 2, so the encoding must change; the structure of the proof (constraints force a discrete domain, edge constraints force differences, both directions, polynomial size) is the same.
For part (b): [[L14 NP and the Cook-Levin Theorem#Practice problems]], Problem 14.5, proves that linear systems with integer coefficients pass the test. If they have a rational solution, they have one with a polynomial-size encoding (Cramer's rule plus a determinant bound), so the solution itself is a valid certificate. Work out whether that kind of argument carries over to quadratic systems over the reals, and if it does not, what exactly you can and cannot conclude.

## Self-check before you submit

- [ ] (a) Every constraint has degree at most 2 and integer coefficients.
- [ ] (a) My constraints force each indicator to be exactly 0 or 1 for **every** real solution, not just intended ones.
- [ ] (a) I proved both directions and bounded the number and size of constraints polynomially in $|V| + |E|$.
- [ ] (a) The reduction maps an arbitrary graph, and goes from $\mathrm{3COLORING}$ to $\mathrm{QUADSAT}$.
- [ ] (b) I stated what a certificate would have to be, tested whether every satisfiable system must have a solution writable that way, and backed my conclusion with concrete example systems.
- [ ] (b) I did not claim that $\mathrm{QUADSAT}\notin\mathbf{NP}$ or that it is in $\mathbf{NP}$; I said what part (a) does prove (NP-hardness) and that membership is not known.

## Related

- [[L15 NP-Complete Problems]]
- [[L14 NP and the Cook-Levin Theorem]]
- [[The Class NP]]
- [[Polynomial-Time Reductions]]
- [[NP-Complete Problems]]
- [[P versus NP]]
- [[PS5 Problem 1 Coaching]]
- [[PS5 Problem 2 Coaching]]
