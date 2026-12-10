---
type: "coaching"
title: "PS3 Problem 2 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "3.1, 3.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L08 Turing Machines]]"
  - "[[Turing Machine Variants]]"
  - "[[Pushdown Automata]]"
  - "[[PS3 Problem 3 Coaching]]"
source_urls:
  - "https://doi.org/10.2307/1970290"
  - "https://www-math.mit.edu/~sipser/book.html"
---

# PS3 Problem 2 Coaching

You are asked to (a) describe informally a nondeterministic **two-stack automaton** for $\{ww : w \in \{0,1\}^*\}$, and (b) explain at a high level how a two-stack machine can simulate any single step of a deterministic one-tape Turing machine.

> Stevens Graduate Student Code of Academic Integrity: this page gives hints and a checklist only. Work the problem yourself before opening each hint.

> [!abstract] What this exercises
> - The limits of one stack and why a second removes them: [[Pushdown Automata]], [[L06 CFL Pumping Lemma and Pushdown Automata]], [[Pumping Lemma for Context-Free Languages]] ($\{ww\}$ is not context-free).
> - TM configurations $uqv$ and the "yields" relation: [[L08 Turing Machines#Core ideas]], [[Turing Machines]].
> - Equivalence of machine models by step-by-step simulation: [[Turing Machine Variants]] (Minsky 1961).

## Hint ladder

### Part (a): two stacks for $\{ww\}$

> [!hint]- Hint 1
> A one-stack PDA handles $\{ww^R\}$ because popping returns symbols in reverse order, which is exactly the order a mirror image needs. $\{ww\}$ needs the *original* order. What happens to the order of a sequence if you pop it off one stack and push it onto another?

> [!hint]- Hint 2
> The machine has to know where the first copy of $w$ ends. The problem's hint says "magic": what may a nondeterministic machine simply guess? And remember a step may read no input, so between the two halves the machine can rearrange its stacks without consuming anything.

> [!hint]- Hint 3
> Describe the contents of each stack at three moments: after reading the first half, after any rearranging, and while reading the second half. Which symbol must be on top when you start matching? Then say exactly when the machine accepts, how it knows that the stack and the input ran out at the same time (a bottom-of-stack marker helps), and why a wrong guess of the midpoint can never lead to acceptance.

### Part (b): simulating one TM step

> [!hint]- Hint 1
> A TM configuration $u\,q\,v$ splits the tape at the head into a part to the left of the head and a part from the head rightward (L08 slide 40). You have two stacks.

> [!hint]- Hint 2
> Decide which part of the tape lives in which stack, and which end of each part should be on **top**, so that the cells the head can touch in one move are immediately accessible. Picture the head sitting between the two stack tops.

> [!hint]- Hint 3
> With your layout fixed, write out a right move $\delta(q, a) = (q', b, R)$ and a left move $\delta(q, a) = (q', b, L)$ as pops and pushes. Then handle the edge cases: the head moving onto never-visited blank cells, a left move at the left end of the tape, and how the input gets onto the stacks in the right order before the first step (you may need to reverse it once). Finally, explain in one sentence why a third stack cannot add power.

## Parallel worked example

See [[L08 Turing Machines#Practice problems]], **Problem 8.2** (doubly infinite tape). There, a tape is split at a fixed point into two one-way pieces stored separately, and moves on one piece are simulated with directions swapped. Part (b) uses a similar "split the tape into two one-way pieces" idea, but the split point moves with the head and the pieces are stacks, not tapes. [[L08 Turing Machines#Worked examples]] (Worked example 1) shows how to read configurations $uqv$ precisely.

## Self-check before you submit

- [ ] (a) You state the nondeterministic guess and what the machine does before and after it.
- [ ] (a) You describe the contents of both stacks at each phase, including which symbol is on top.
- [ ] (a) You give the exact acceptance condition (input exhausted and stack empty at the bottom marker) and handle $w = \epsilon$.
- [ ] (a) You explain why every accepting branch reads a string of the form $ww$, and why every $ww$ has an accepting branch.
- [ ] (b) You state an invariant relating the two stacks to the TM configuration $u\,q\,v$, including where the head symbol is.
- [ ] (b) You show both a left move and a right move preserve the invariant.
- [ ] (b) You handle the blank cells to the right, the left end of the tape, and initialization from the input.
- [ ] (b) You say how acceptance and rejection of the TM carry over, and note that the simulating machine can be deterministic.

## Related

- [[L08 Turing Machines]]
- [[Turing Machine Variants]]
- [[Turing Machines]]
- [[Pushdown Automata]]
- [[CFG-PDA Equivalence]]
- [[PS3 Problem 3 Coaching]]
- [[PS3 Problem 1 Coaching]]
- [[Midterm Review]]
