---
type: "coaching"
title: "PS3 Problem 6 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 11
sipser: "6.1; Problem 5.28"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L11 The Recursion Theorem]]"
  - "[[The Recursion Theorem]]"
  - "[[Rice's Theorem]]"
  - "[[PS3 Problem 5 Coaching]]"
source_urls:
  - "http://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.2307/2267778"
  - "https://doi.org/10.1090/S0002-9947-1953-0053041-6"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=recursion-thm"
  - "https://computation-theory-app.vercel.app/learn?topic=rice"
---

# PS3 Problem 6 Coaching

You are asked to use the Recursion Theorem to prove Rice's theorem: if a property of TMs depends only on the machine's language (condition a) and is nontrivial (condition b), then the set of TMs with that property is undecidable.

> [!abstract] What this exercises
> - The self-reference template of [[L11 The Recursion Theorem]]: obtain your own description, consult the alleged decider about yourself, then act out the opposite.
> - [[The Recursion Theorem]] (Sipser Theorem 6.3) as a *proof tool*, not just a curiosity.
> - [[Rice's Theorem]]: what "semantic" and "nontrivial" mean, and why each hypothesis is needed.
> - Decider versus recognizer, from [[Decidable and Recognizable Languages]] and [[Diagonalization and the Halting Problem]].

> [!warning] Stevens Graduate Student Code of Academic Integrity
> Open one hint at a time and try again before opening the next. None of them is the solution.

## Hint ladder

> [!hint]- Hint 1: Which template?
> Every Recursion Theorem undecidability proof in L11 has the same four boxes: assume a decider exists; build a machine whose first step is "obtain my own description"; ask the decider about that machine; behave so the decider's answer is wrong. The problem's own hint already hands you a decider $\mathcal{D}$ and two witnesses, $\langle M\rangle\in\mathcal{L}$ and $\langle N\rangle\notin\mathcal{L}$. Think of $M$ and $N$ as two costumes your self-referential machine can put on.

> [!hint]- Hint 2: What should your machine ask, and what should it become?
> Your machine $X$ can ask $\mathcal{D}$ about $\langle X\rangle$, and the answer does not depend on the input $w$. Does that call always halt, and why does that matter? You also hold two machines, $M$ and $N$, whose membership in $\mathcal{L}$ you know. How could $X$ use $\mathcal{D}$'s answer to decide which language it will recognize, so that $\mathcal{D}$ ends up wrong about $X$? And which condition lets you conclude whether $\langle X\rangle\in\mathcal{L}$ from $L(X)$ alone?

> [!hint]- Hint 3: Make the argument airtight
> Write out both cases ($\mathcal{D}$ accepts $\langle X\rangle$, $\mathcal{D}$ rejects $\langle X\rangle$). In each case, (i) say exactly which language $X$ recognizes, (ii) invoke condition (a) to transfer membership in $\mathcal{L}$ from the costume machine to $X$, and (iii) show this contradicts what $\mathcal{D}$ said. Then justify the side conditions: $X$ is a legitimate TM by Theorem 6.3; simulating $M$ or $N$ on $w$ may loop, which is harmless because you are matching languages, not deciding anything; and the argument would fail if $\mathcal{D}$ were only a recognizer. Compare your write-up line by line with the $\text{REGULAR}_{\text{TM}}$ proof on L11 slide 5.

## Parallel worked example

Study the $\text{REGULAR}_{\text{TM}}$ proof in [[L11 The Recursion Theorem#Core ideas]] and Problem 11.2 ($\text{EQ}_{\text{TM}}$ and $\text{INFINITE}_{\text{TM}}$ via the Recursion Theorem) in [[L11 The Recursion Theorem#Practice problems]]. Each one is a special case of this problem with *specific* witness languages: $\{0^n1^n\}$ versus $\Sigma^*$, or $\emptyset$ versus $\Sigma^*$. In PS3 Problem 6 you do not get to choose convenient languages; you only know that some machine has the property and some machine lacks it. The skill being tested is replacing the concrete witnesses with the arbitrary $M$ and $N$ from condition (b), and replacing "this language is (not) regular" with an appeal to condition (a).

The [quine-builder lab](../../labs/quine-builder.html) preset *6. REGULAR_TM Sabotage via Mock Oracle H* lets you run the special case: flip the oracle's verdict and watch $D$'s language switch between $\{0^n1^n\}$ and $\Sigma^*$.

## Self-check before you submit

- [ ] You state the assumption ($\mathcal{D}$ decides $\mathcal{L}$) and fix $\langle M\rangle\in\mathcal{L}$, $\langle N\rangle\notin\mathcal{L}$, citing condition (b).
- [ ] Your machine is described completely as a TM algorithm, and the step "obtain own description" is justified by the Recursion Theorem (Sipser Theorem 6.3), not just asserted.
- [ ] The call to $\mathcal{D}$ halts and does not depend on the input $w$; you say why both facts matter.
- [ ] Both cases ($\mathcal{D}$ accepts, $\mathcal{D}$ rejects) are analyzed, and each ends in a contradiction.
- [ ] Condition (a) is invoked explicitly at the point where you move from "$L(X)=L(\cdot)$" to "$\langle X\rangle\in\mathcal{L}$" or "$\notin\mathcal{L}$".
- [ ] You address the edge case that $M$ or $N$ may loop on some inputs.
- [ ] Your conclusion is "undecidable", not "not recognizable"; Rice's theorem says nothing about recognizability.
- [ ] You did not use Rice's theorem itself, or a reduction from $A_{\text{TM}}$, since the problem asks for the Recursion Theorem.

## Related

- [[L11 The Recursion Theorem]]
- [[The Recursion Theorem]]
- [[Rice's Theorem]]
- [[Diagonalization and the Halting Problem]]
- [[Decidable and Recognizable Languages]]
- [[PS3 Problem 5 Coaching]]
- [[L12 The Computation History Method]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
