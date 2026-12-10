---
type: "coaching"
title: "PS4 Problem 1 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "4.2, 5.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L10 Undecidability and Reductions]]"
  - "[[Mapping Reducibility]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[Reducibility]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9904-1944-08111-1"
  - "https://www-math.mit.edu/~sipser/book.html"
---

# PS4 Problem 1 Coaching

You are asked to prove two properties of mapping reducibility $\le_m$: (a) it is transitive, and (b) if $A$ is Turing-recognizable and $A \le_m \overline{A}$, then $A$ is decidable.

> Stevens Graduate Student Code of Academic Integrity: this page gives hints and a checklist only. Work the problem yourself before opening each hint.

> [!abstract] What this exercises
> - Definitions 5.17 and 5.20 (computable function, $\le_m$) and Theorems 5.22 and 5.28: [[Mapping Reducibility]], [[L10 Undecidability and Reductions#Core ideas]].
> - Theorem 4.22 (decidable $\iff$ recognizable and co-recognizable): [[Decidable and Recognizable Languages]].
> - The difference between $\le$ and $\le_m$: [[Reducibility]].

## Hint ladder

### Part (a): transitivity

> [!hint]- Hint 1
> Write down exactly what you are given. $A \le_m B$ and $B \le_m C$ each provide a computable function, and each comes with a TM that halts on every input with the function's value on its tape.

> [!hint]- Hint 2
> What single function naturally carries an instance of $A$ all the way to an instance of $C$?

> [!hint]- Hint 3
> Definition 5.20 has two requirements, and your proof must check both: that your function is **computable** (describe the TM and explain why it halts on every input with the right output) and that the biconditional holds for **every** string in $\Sigma^*$.

### Part (b): $A$ recognizable and $A \le_m \overline{A}$

> [!hint]- Hint 1
> Which theorem characterizes decidability in terms of recognizability? You are already given half of what it needs. What is the missing half?

> [!hint]- Hint 2
> Take the function $f$ that witnesses $A \le_m \overline{A}$ and rewrite its biconditional with both sides negated. What new reduction does the **same** $f$ give you?

> [!hint]- Hint 3
> Which theorem lets recognizability travel along a mapping reduction, and in which direction does it travel? Make sure the direction you get is the one you need. Then finish with the theorem from Hint 1, or build the decider directly by running two recognizers in parallel.

## Parallel worked example

See [[L10 Undecidability and Reductions#Practice problems]], **Problem 10.2**, which builds a computable function from a decider and checks the biconditional on every string, including the edge cases $B = \emptyset$ and $B = \Sigma^*$. Also see the proof sketch of Theorems 5.22 and 5.28 and the "two structural facts about $\le_m$" in [[L10 Undecidability and Reductions#Core ideas]]: they show the level of rigor expected ("compute $f(w)$, then run the machine for $B$").

## Self-check before you submit

- [ ] (a) You name the composed function and describe a TM computing it that halts on every input.
- [ ] (a) You verify $w \in A \iff h(w) \in C$ for every $w$, as a chain of two biconditionals.
- [ ] (b) You state Theorem 4.22 correctly and identify which half is given.
- [ ] (b) You derive the needed reduction from the given one and justify it for every string.
- [ ] (b) You apply the recognizability-transfer theorem in the correct direction.
- [ ] (b) You never assume $A$ is decidable along the way, and your final decider, whether built or cited, halts on every input.

## Related

- [[Mapping Reducibility]]
- [[Reducibility]]
- [[Decidable and Recognizable Languages]]
- [[L10 Undecidability and Reductions]]
- [[Polynomial-Time Reductions]]
- [[PS4 Problem 2 Coaching]]
- [[Reduction Atlas]]
- [[Final Review]]
