---
type: "coaching"
title: "PS1 Problem 2 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.2 (Theorem 1.39, Problem 1.31)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L02 Regular Operations and NFAs]]"
  - "[[L03 NFA to DFA and Regular Expressions]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Subset Construction]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-subset"
---

# PS1 Problem 2 Coaching

You must show that the class of regular languages is closed under **reversal**: if $A$ is regular, then $A^R = \{w^R : w \in A\}$ is regular (this is Sipser Problem 1.31).

> [!abstract] What this exercises
> - Turning a DFA into an NFA by editing its structure: [[Nondeterministic Finite Automata]], [[L02 Regular Operations and NFAs]].
> - NFA to DFA equivalence (Sipser Theorem 1.39): [[Subset Construction]], [[L03 NFA to DFA and Regular Expressions]].
> - Proving a construction correct by matching runs (accepting state sequences) in both directions: [[Proof Techniques]].

## Hint ladder

> [!hint]- Hint 1
> Take a DFA $M = (Q, \Sigma, \delta, q_0, F)$ for $A$ and picture an accepting run $r_0, r_1, \dots, r_n$ on $w = w_1 \cdots w_n$. Now imagine filming it and playing the film **backward**: you read $w_n, \dots, w_1$ and visit $r_n, \dots, r_0$. What kind of machine can follow that film? Look at a state with two incoming arrows labelled $a$ (or none): why is the backward machine naturally *nondeterministic*?

> [!hint]- Hint 2
> In the backward film, where does the run start, and where must it end? $M$ may have several accept states, but an NFA in Sipser's definition has one start state. Which NFA feature lets a single fresh start state "be in" every state of $F$ at once without reading anything? Which state of $M$ should become the only accepting state of the new machine?

> [!hint]- Hint 3
> The decisive step is the correspondence of runs: show that $r_0, \dots, r_n$ is an accepting run of $M$ on $w$ **if and only if** (fresh start state followed by) $r_n, \dots, r_0$ is an accepting run of your NFA on $w^R$. Write the NFA's transition function formally (including its value on $\epsilon$ and on the fresh state), prove both directions, then cite Theorem 1.39 to get back to a DFA. A second, independent route is induction on the structure of a regular expression for $A$: work out what reversal does to each of the six cases yourself.

## Parallel worked example

[[L02 Regular Operations and NFAs#Practice problems]] contains the problem on closure under **prefixes and suffixes**, which also starts from a DFA and edits its start and accept structure (often with $\epsilon$-moves from a fresh state) to get an NFA. It is similar in that the only tools are re-wiring a DFA and invoking NFA-to-DFA equivalence. It differs because prefixes and suffixes keep every arrow pointing the same way, while reversal turns every arrow around, which is exactly what destroys determinism. See [[Subset Construction]] for the step that restores it.

## Self-check before you submit

- [ ] The NFA is a full 5-tuple: states (including any fresh state), alphabet, $\delta'$ with values in $\mathcal{P}(Q')$, start state, accept set.
- [ ] $\delta'$ is defined for $\epsilon$ as well as for each $a \in \Sigma$, on every state.
- [ ] Both directions are proved: $w \in A \Rightarrow w^R$ accepted, and $w^R$ accepted $\Rightarrow w \in A$.
- [ ] You cite the NFA-to-DFA theorem (or the subset construction) to conclude $A^R$ is regular.
- [ ] Edge cases: $\epsilon \in A$, $F = \emptyset$, and states unreachable in $M$ (do they cause trouble?).
- [ ] If you used the regular-expression route instead, all six cases of the structural induction are covered.

## Related

- [[L02 Regular Operations and NFAs]]
- [[L03 NFA to DFA and Regular Expressions]]
- [[Nondeterministic Finite Automata]]
- [[Subset Construction]]
- [[Regular Operations and Closure Properties]]
- [[Regular Expressions and Kleene's Theorem]]
- [[PS1 Problem 1 Coaching]]
- [[PS1 Problem 4 Coaching]]
- [[Proof Techniques]]
