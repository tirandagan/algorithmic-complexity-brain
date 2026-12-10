---
type: "coaching"
title: "PS3 Problem 4 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "3.2, 4.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L09 Church-Turing Thesis and Decidability]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[Turing Machine Variants]]"
  - "[[PS3 Problem 5 Coaching]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9904-1944-08111-1"
  - "https://www-math.mit.edu/~sipser/book.html"
---

# PS3 Problem 4 Coaching

You are asked to prove that every **infinite** Turing-recognizable language contains an infinite subset that is **decidable**.

> Stevens Graduate Student Code of Academic Integrity: this page gives hints and a checklist only. Work the problem yourself before opening each hint.

> [!abstract] What this exercises
> - Enumerators and Theorem 3.21 (recognizable $\iff$ enumerable): [[L09 Church-Turing Thesis and Decidability#Core ideas]], [[Turing Machine Variants]].
> - The difference between recognizing and deciding, and what makes a decider halt: [[Decidable and Recognizable Languages]], [[Turing Machines]].
> - Shortlex (standard string) order on $\Sigma^*$: [[L09 Church-Turing Thesis and Decidability#Constructions step by step]].

## Hint ladder

> [!hint]- Hint 1
> Start from Theorem 3.21: an infinite recognizable language $A$ has an enumerator. Why can't you decide membership in $A$ just by watching the enumerator? (When could you safely stop waiting and say "no"?) Is there a printing order that would let you stop waiting?

> [!hint]- Hint 2
> Suppose some enumerator printed its strings in **strictly increasing** shortlex order. How would a decider for the printed set answer "is $w$ in it?", and why would that decider always halt? Be careful about what happens if the printed list is finite. Prove this claim yourself unless your course proved it.

> [!hint]- Hint 3
> You cannot reorder $A$'s enumerator, but you are allowed to ignore some of its output. Which printed strings could a new enumerator pass along so that what it prints comes out in increasing order? Then check three things: what it prints is a subset of $A$; it prints infinitely many strings (this is where "$A$ is infinite" is used); and Hint 2 applies.

## Parallel worked example

See [[L09 Church-Turing Thesis and Decidability#Practice problems]], **Problem 9.3** (prefixes of a recognizable language) and **Problem 9.4** (a computable union of decidable languages). Both move between recognizers, enumerators and deciders. Both turn on the same question you face here: can the machine you build ever wait forever? Problem 9.4 also shows that a recognizable language need not be decidable even when it is assembled from decidable pieces, which is why this problem asks only for a decidable **subset**.

## Self-check before you submit

- [ ] You define the subset explicitly, by describing the machine that produces or decides it.
- [ ] You prove the subset is contained in $A$.
- [ ] You prove the subset is infinite, and say where "$A$ is infinite" is used.
- [ ] Your decider halts on **every** input, including strings that come after everything printed so far, and you explain why.
- [ ] You account for the original enumerator printing strings repeatedly and in arbitrary order.
- [ ] You cite which direction of Theorem 3.21 you use, and prove any lemma about ordered enumerators that your course did not prove.

## Related

- [[L09 Church-Turing Thesis and Decidability]]
- [[Decidable and Recognizable Languages]]
- [[Turing Machine Variants]]
- [[Church-Turing Thesis]]
- [[PS3 Problem 5 Coaching]]
- [[Proof Techniques]]
- [[Midterm Review]]
