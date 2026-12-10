---
type: "coaching"
title: "PS3 Problem 5 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "3.2, 4.2, 5.1, 5.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L10 Undecidability and Reductions]]"
  - "[[L09 Church-Turing Thesis and Decidability]]"
  - "[[Reducibility]]"
  - "[[Mapping Reducibility]]"
  - "[[PS3 Problem 6 Coaching]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9904-1944-08111-1"
  - "https://doi.org/10.1090/S0002-9947-1953-0053041-6"
  - "https://www-math.mit.edu/~sipser/book.html"
---

# PS3 Problem 5 Coaching

For the language of Turing machines that accept **at least two different strings**, you are asked (a) whether it is Turing-recognizable and (b) whether it is decidable, proving each answer.

> Stevens Graduate Student Code of Academic Integrity: this page gives hints and a checklist only. Work the problem yourself before opening each hint.

> [!abstract] What this exercises
> - Recognizers that search for finite evidence, and dovetailing: [[L09 Church-Turing Thesis and Decidability#Constructions step by step]], [[Decidable and Recognizable Languages]].
> - Undecidability by reduction from $A_{\text{TM}}$, with the auxiliary-machine trick: [[L10 Undecidability and Reductions#Constructions step by step]], [[Reducibility]], [[Mapping Reducibility]].
> - Semantic properties of $L(M)$ and Rice's theorem: [[Rice's Theorem]] (whose proof is [[PS3 Problem 6 Coaching|PS3 Problem 6]]).

## Hint ladder

### Part (a): recognizable?

> [!hint]- Hint 1
> A recognizer only has to say "yes" in finite time when the answer is yes. What finite piece of evidence would convince you that $M$ is in the language? Could a machine search for that evidence?

> [!hint]- Hint 2
> The obvious search, "run $M$ on $s_1$, then on $s_2$, …", can get stuck. Why? Which technique from L09 lets you run $M$ on infinitely many inputs without any single looping run blocking the others?

> [!hint]- Hint 3
> Write your search in stages with a finite step budget per run, and say exactly when it accepts. Make sure the evidence it accepts on really involves two **different** strings. Then argue both directions: if $M$ is in the language, your machine eventually accepts; if your machine accepts, $M$ is in the language.

### Part (b): decidable?

> [!hint]- Hint 1
> Does membership depend only on $L(M)$? Do some machines have the property and some not? That points to a known theorem, but check what you may cite: Rice's theorem is what PS3 Problem 6 asks you to prove, so a direct reduction is the safe route here.

> [!hint]- Hint 2
> Get the direction right: reduce $A_{\text{TM}}$ **to** this language. Given $\langle M, w\rangle$, your reduction must produce the description of a new machine $M'$ **without running $M$ on $w$**.

> [!hint]- Hint 3
> Pick two target languages in advance: one with at least two strings (for when $M$ accepts $w$) and one with at most one string (for when it does not). Design $M'$ so that its language is one or the other depending on $M$'s behavior on $w$, then check both cases, including the case where $M$ loops on $w$. Afterwards, combine parts (a) and (b): what does Theorem 4.22 tell you about the **complement** of this language?

## Parallel worked example

See [[L10 Undecidability and Reductions#Practice problems]], **Problem 10.1** ($ACC_\epsilon$, the machines that accept $\epsilon$). It has the same two-part shape: a recognizer that searches for evidence, then undecidability by a mapping reduction from $A_{\text{TM}}$ through an auxiliary machine. Your part (a) needs more than Problem 10.1's single simulation, because the evidence is not tied to one fixed input. For that, compare [[L10 Undecidability and Reductions#Worked examples]], **Worked example 2**, where the complement of $E_{\text{TM}}$ is recognized by dovetailing.

## Self-check before you submit

- [ ] (a) Your recognizer is described with explicit stages and step budgets, so no single run can block it.
- [ ] (a) It accepts only on evidence involving two distinct strings, and you prove both directions of correctness.
- [ ] (a) You do not claim your recognizer halts on machines outside the language.
- [ ] (b) The reduction goes from $A_{\text{TM}}$ to this language, not the reverse.
- [ ] (b) Your reduction writes $\langle M'\rangle$ and never runs $M$ on $w$ itself; you say why it always halts.
- [ ] (b) You check both cases ($M$ accepts $w$; $M$ rejects or loops on $w$) and handle malformed inputs if you give a mapping reduction.
- [ ] (b) If you do cite Rice's theorem, you verify both of its conditions explicitly and confirm your instructor allows it.
- [ ] You state the final classification clearly for both parts.

## Related

- [[L09 Church-Turing Thesis and Decidability]]
- [[L10 Undecidability and Reductions]]
- [[Decidable and Recognizable Languages]]
- [[Reducibility]]
- [[Mapping Reducibility]]
- [[Rice's Theorem]]
- [[PS3 Problem 4 Coaching]]
- [[PS3 Problem 6 Coaching]]
- [[Reduction Atlas]]
