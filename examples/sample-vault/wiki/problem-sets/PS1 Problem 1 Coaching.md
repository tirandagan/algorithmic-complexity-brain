---
type: "coaching"
title: "PS1 Problem 1 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.1 (Theorem 1.25)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L02 Regular Operations and NFAs]]"
  - "[[Regular Operations and Closure Properties]]"
  - "[[Deterministic Finite Automata]]"
  - "[[L01 Introduction and Deterministic Finite Automata]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=fa-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=fa-builder"
---

# PS1 Problem 1 Coaching

You are asked to redo the product construction behind closure under union (Sipser Theorem 1.25) when the two DFAs read **different** alphabets $\Sigma_1 \ne \Sigma_2$, defining every component of the new 5-tuple from the old ones.

> [!abstract] What this exercises
> - The DFA 5-tuple and, above all, **totality** of $\delta$: [[Deterministic Finite Automata]], [[L01 Introduction and Deterministic Finite Automata]].
> - The product (Cartesian) construction for $\cup$ and $\cap$: [[L02 Regular Operations and NFAs]], [[Regular Operations and Closure Properties]].
> - Writing a correctness claim per coordinate and proving it by induction on $|w|$: [[Proof Techniques]].

## Hint ladder

> [!hint]- Hint 1
> First decide what alphabet $\Sigma$ the new machine $M$ must read so that every string of $L(M_1) \cup L(M_2)$ is a legal input. Then plug a symbol $a \in \Sigma_2 \setminus \Sigma_1$ into the textbook rule $\delta((r_1, r_2), a) = (\delta_1(r_1, a), \delta_2(r_2, a))$. Which part of the right-hand side is undefined, and which clause of the definition of a DFA does that break?

> [!hint]- Hint 2
> If a string contains even one symbol outside $\Sigma_1$, can $M_1$ ever accept it, no matter what follows? So the first coordinate must *remember permanently* that it has seen a foreign symbol, while the second coordinate keeps running normally. Tempting shortcut to reject: "let $M_1$ just stay where it is on a foreign symbol." Find a string over $\Sigma_1 \cup \Sigma_2$ on which that shortcut makes $M$ accept something outside $L(M_1) \cup L(M_2)$.

> [!hint]- Hint 3
> The decisive idea is to enlarge each $Q_i$ by **one fresh state** that is never accepting and that the coordinate falls into (and never leaves) on a foreign symbol. Now write each coordinate of $\delta$ as a two-case definition, check that $\delta$ is total on *every* pair (including the new states, on *every* symbol of $\Sigma$), and decide which pairs belong to $F$. For the proof, state precisely what the first coordinate of $\Delta(q_{\text{start}}, w)$ equals when $w \in \Sigma_1^*$ and when $w \notin \Sigma_1^*$, and prove it by induction on $|w|$.

## Parallel worked example

[[L01 Introduction and Deterministic Finite Automata#Practice problems]], Problem 3 builds a single DFA for the **symmetric difference** of two DFAs whose alphabets differ. It is similar in the machinery: a product over a common alphabet with an extra state per machine. It differs in the accept set and in what the correctness claim must deliver ("exactly one" versus "at least one"), so derive your own $F$ and your own induction statement instead of transcribing that one. Also compare how Sipser's original proof of Theorem 1.25 silently uses $\Sigma_1 = \Sigma_2$.

## Self-check before you submit

- [ ] $\Sigma$ is defined explicitly in terms of $\Sigma_1, \Sigma_2$.
- [ ] $Q$ is defined, including any states you added, and the added states are fresh (not already in $Q_1$ or $Q_2$).
- [ ] $\delta$ is defined on **every** pair (state, symbol), including added states and every symbol of $\Sigma$; it is a function, not a relation.
- [ ] The start state and the accept set $F$ are defined from the original 5-tuples, and no added state accidentally counts as accepting for its machine.
- [ ] A correctness argument: a per-coordinate claim proved by induction on $|w|$, then the union condition derived from it.
- [ ] Edge cases checked: $\Sigma_1 \subseteq \Sigma_2$, $\Sigma_1 \cap \Sigma_2 = \emptyset$, $\epsilon \in L(M_1)$.
- [ ] You say in one line why the same idea also handles intersection (and what changes).

## Related

- [[L01 Introduction and Deterministic Finite Automata]]
- [[L02 Regular Operations and NFAs]]
- [[Deterministic Finite Automata]]
- [[Regular Operations and Closure Properties]]
- [[Nondeterministic Finite Automata]]
- [[PS1 Problem 2 Coaching]]
- [[PS1 Problem 4 Coaching]]
- [[Proof Techniques]]
- [[Midterm Review]]
