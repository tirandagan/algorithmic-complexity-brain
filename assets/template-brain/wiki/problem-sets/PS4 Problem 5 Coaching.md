---
type: "coaching"
title: "PS4 Problem 5 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 14
sipser: "1.2, 7.3, 7.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[P versus NP]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1145/800157.805047"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=p-np"
---

# PS4 Problem 5 Coaching

You are asked to build, in polynomial time, an NFA with $O(cn)$ states that accepts exactly the **non-satisfying** assignments (as length-$n$ bit strings) of a 3CNF formula with $n$ variables and $c$ clauses, and then to conclude that if $\mathbf{P}\ne\mathbf{NP}$, NFAs cannot be minimized in polynomial time.

> [!abstract] What this exercises
> - Nondeterminism as "guess which one": [[Nondeterministic Finite Automata]], [[L02 Regular Operations and NFAs]].
> - Minimality of automata and lower bounds on state counts: [[Myhill-Nerode and DFA Minimization]] (for DFAs; for NFAs you need a different argument).
> - Conditional hardness ("unless $\mathbf{P}=\mathbf{NP}$"), complements and closure of $\mathbf{P}$: [[L14 NP and the Cook-Levin Theorem]], [[P versus NP]], [[The Class NP]].

## Hint ladder

> [!hint]- Hint 1
> An assignment fails to satisfy $\phi$ exactly when it falsifies **at least one** clause. "At least one of $c$ things" is what nondeterminism is good at: the machine can guess which clause it will refute. So first ask a smaller question: what does it take for a bit string to falsify **one** 3-literal clause? How many positions does the clause constrain, and what is left free?

> [!hint]- Hint 2
> For one fixed clause, design a small automaton that reads $x_1x_2\cdots x_n$ left to right and accepts exactly the length-$n$ strings that falsify that clause. Its states only need to remember how many symbols have been read. Count its states. Then combine the $c$ machines with nondeterminism, count again, and check that the construction is clearly polynomial-time. Decide what happens for a clause that contains both $x_i$ and $\overline{x_i}$, and make sure strings of the wrong length are rejected.

> [!hint]- Hint 3
> For the conclusion, connect the NFA to satisfiability: $\phi$ is unsatisfiable iff your NFA accepts **every** string of length $n$. What does a smallest NFA for $\{0,1\}^n$ look like, and can you prove no NFA with fewer states accepts it? Now suppose an algorithm returned a minimum-state equivalent NFA in polynomial time. Explain how you would read off from its output, in polynomial time, whether its language is exactly $\{0,1\}^n$. Careful: other languages of length-$n$ strings also have small NFAs, so "it has few states" is not enough; think about what shape an NFA must have if it has that few states and accepts only strings of length $n$. Finish the chain from "unsatisfiability is decidable in polynomial time" to $\mathbf{P}=\mathbf{NP}$.

## Parallel worked example

Two practice problems cover the two halves. [[L14 NP and the Cook-Levin Theorem#Practice problems]], Problem 14.2, is a model of the second half: a short argument that "if this one problem were easy (or in a class), then classes collapse", including the step of passing to complements. [[L13 Time Complexity#Practice problems]], Problem 13.2, is a model of reasoning about what an automaton accepts through its reachable structure, which is what you need to read the minimized NFA. Neither builds your NFA; the first half is yours.

## Self-check before you submit

- [ ] My NFA accepts **exactly** the non-satisfying assignments: I proved both inclusions.
- [ ] It accepts only strings of length exactly $n$.
- [ ] I counted states and got $O(cn)$, and the construction runs in time polynomial in $|\langle\phi\rangle|$.
- [ ] I handled degenerate clauses (repeated literals, both $x_i$ and $\overline{x_i}$).
- [ ] I proved the lower bound on the number of states of any NFA for $\{0,1\}^n$, not just the upper bound.
- [ ] I explained how to test, in polynomial time, that the minimized NFA recognizes exactly $\{0,1\}^n$.
- [ ] My final chain states the hypothesis ("NFA minimization in polynomial time"), uses that $\mathbf{P}$ is closed under complement, and concludes $\mathbf{P}=\mathbf{NP}$; contrapositive gives the claim.

## Related

- [[L14 NP and the Cook-Levin Theorem]]
- [[Nondeterministic Finite Automata]]
- [[Myhill-Nerode and DFA Minimization]]
- [[P versus NP]]
- [[The Class NP]]
- [[PS4 Problem 3 Coaching]]
- [[PS4 Problem 4 Coaching]]
- [[Proof Techniques]]
