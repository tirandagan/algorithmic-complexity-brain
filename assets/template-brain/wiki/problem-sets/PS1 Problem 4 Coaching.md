---
type: "coaching"
title: "PS1 Problem 4 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.1, 1.2 (Theorems 1.45, 1.47)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L02 Regular Operations and NFAs]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Regular Operations and Closure Properties]]"
  - "[[L03 NFA to DFA and Regular Expressions]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-equiv"
---

# PS1 Problem 4 Coaching

You must prove that if $L$ is regular then so is $\text{SHIFT}(L)$, the set of strings obtained from members of $L$ by moving the **first** symbol to the end.

> [!abstract] What this exercises
> - Using nondeterminism to "guess" information that is only confirmed later: [[Nondeterministic Finite Automata]], [[L02 Regular Operations and NFAs]].
> - Closure of regular languages under union and concatenation (Sipser Theorems 1.45 and 1.47): [[Regular Operations and Closure Properties]].
> - NFA to DFA equivalence to finish the argument: [[Subset Construction]], [[L03 NFA to DFA and Regular Expressions]].

## Hint ladder

> [!hint]- Hint 1
> Fix a DFA $M = (Q, \Sigma, \delta, q_0, F)$ for $L$ and a member $\sigma = aw$. When $M$ reads $aw$, the very first move takes it to the single state $\delta(q_0, a)$, and then $w$ carries it into $F$. Your new machine sees the same symbols in the order $w$ then $a$. What does it need to know at the start that it will only be able to check at the end?

> [!hint]- Hint 2
> The missing information is one symbol of a **finite** alphabet. So either guess it nondeterministically at the start, or handle each possible value separately and combine the finitely many answers. For one fixed value of the moved symbol, ask: in which state of $M$ should the simulation of $w$ begin, and from which states, on which symbol, may the machine finish?

> [!hint]- Hint 3
> The decisive move: write $\text{SHIFT}(L)$ as a **finite union over $a \in \Sigma$** of a concatenation of two languages, one of which is just $\{a\}$. Show the other one is regular by changing exactly one component of $M$'s 5-tuple, then apply the closure theorems. (Equivalently, build one NFA whose states remember the guessed symbol.) Either way, prove both inclusions, and say explicitly what happens to $\epsilon$ if $\epsilon \in L$: the definition only shifts strings of the form $aw$.

## Parallel worked example

[[L02 Regular Operations and NFAs#Practice problems]] contains the problem on closure under **arbitrary cyclic shifts** $\text{CYCLE}(A) = \{yx : xy \in A\}$. It is similar because the machine must start "in the middle" of a run of $M$ and wrap around, which needs a guess. It differs in what must be guessed: for $\text{CYCLE}$ the guess is the *state* of $M$ at the cut point (up to $|Q|$ possibilities, and the wrap-around must return to that state), while for $\text{SHIFT}$ the guess is a single *symbol* and the cut is always after position 1. Do not over-engineer $\text{SHIFT}$ with the $\text{CYCLE}$ machinery.

## Self-check before you submit

- [ ] The construction is fully specified (a 5-tuple, or a precise expression in terms of languages you have shown regular).
- [ ] Every language you build from $M$ is shown regular by an explicit modification of $M$ or by a named closure theorem.
- [ ] The finiteness of $\Sigma$ is used where you take a union over symbols.
- [ ] Both inclusions are proved: $\text{SHIFT}(L) \subseteq L(N)$ and $L(N) \subseteq \text{SHIFT}(L)$.
- [ ] The machine accepts only if the **last** symbol read equals the guessed first symbol.
- [ ] The case $\epsilon \in L$ is addressed, and strings of length 1 are checked ($\text{SHIFT}(a) = a$).

## Related

- [[L02 Regular Operations and NFAs]]
- [[L03 NFA to DFA and Regular Expressions]]
- [[Nondeterministic Finite Automata]]
- [[Regular Operations and Closure Properties]]
- [[Subset Construction]]
- [[Deterministic Finite Automata]]
- [[PS1 Problem 1 Coaching]]
- [[PS1 Problem 2 Coaching]]
- [[Proof Techniques]]
