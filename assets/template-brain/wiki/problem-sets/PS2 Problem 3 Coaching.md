---
type: "coaching"
title: "PS2 Problem 3 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.1, 1.4; Problems 1.51-1.52"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[PS2 Problem 2 Coaching]]"
  - "[[L01 Introduction and Deterministic Finite Automata]]"
  - "[[L04 GNFAs and the Pumping Lemma]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9939-1958-0135681-9"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=min-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=pl-intro"
---

# PS2 Problem 3 Coaching

You work through the Myhill-Nerode theorem in five parts: show that compatibility of strings ($u \equiv_L v$ iff $ux \in L \Leftrightarrow vx \in L$ for every $x$) is an equivalence relation, bound the number of classes by the size of any DFA, compute that number exactly from a DFA, prove "regular iff finitely many classes", and use it to show $\{0^n 1^n : n \ge 0\}$ is not regular without pumping.

> [!abstract] What this exercises
> - The Myhill-Nerode relation and the canonical DFA: [[Myhill-Nerode and DFA Minimization]], [[L01 Introduction and Deterministic Finite Automata]].
> - Pigeonhole arguments on DFA states: [[Deterministic Finite Automata]], [[Pumping Lemma for Regular Languages]].
> - Non-regularity proofs by infinitely many distinguishable prefixes: [[L04 GNFAs and the Pumping Lemma]].

## Hint ladder

> [!hint]- Hint 1
> - **(a)** This is PS2 Problem 2 Part 3 again, with strings in place of states. Each property comes from $\leftrightarrow$ for a fixed suffix $x$.
> - **(b)** Think about two strings that drive the DFA to the **same** state. What can a future suffix do to tell them apart?
> - **(c)** The classes should correspond to the states of some canonical DFA for $L$. Which algorithm that you have already built produces a canonical machine?
> - **(d)** One direction is (b). For the other, the handout tells you the states: one per class.
> - **(e)** To use (d), you only need infinitely many strings that are pairwise incompatible.

> [!hint]- Hint 2
> - **(a)** Write the three sub-proofs with all quantifiers visible: $\forall u, v, w$ and $\forall x$.
> - **(b)** Prove the claim "$\Delta(q_0, u) = \Delta(q_0, v)$ implies $u \equiv_L v$" with one line about $\Delta(q_0, ux)$. Then apply the pigeonhole principle to one representative per class.
> - **(c)** Run both stages of PS2 Problem 2 and count states. The work is in justifying that the count is exact.
> - **(d)** The key lemma is **right-invariance**: $u \equiv_L v$ implies $ua \equiv_L va$ for every symbol $a$. Without it, your transition function is not well defined.
> - **(e)** Try the family $u_k = 0^k$ for $k = 0, 1, 2, \dots$.

> [!hint]- Hint 3
> - **(a)** No hidden difficulty; be complete and short.
> - **(b)** The contrapositive form is cleanest: more than $n$ classes would give two incompatible strings in the same state, which the claim forbids.
> - **(c)** "Exact" needs two inequalities. At most: by (b) applied to the minimized machine. At least: pick one string reaching each state of the minimized machine and show these strings are pairwise incompatible, using the fact that its states are reachable and pairwise inequivalent.
> - **(d)** Define $\delta(q_i, a) = q_j$ where $s_i a \in C_j$, and show the choice of representative does not matter. Choose the start state and accept states, and check that membership in $L$ is constant on each class (try $x = \epsilon$). Finish with an induction on $|w|$: the machine is in $q_i$ after $w$ exactly when $w \in C_i$.
> - **(e)** For every pair $j \ne k$ you must name one explicit suffix (it may depend on $j$ or $k$) that one string completes into $L$ and the other does not, and check both memberships. Then quote (d).

## Parallel worked example

[[L01 Introduction and Deterministic Finite Automata#Practice problems]], Problem 5 computes the **exact** number of Myhill-Nerode classes of a regular language by exhibiting separating suffixes and showing which strings are equivalent. It is similar to (b), (c) and (e): every distinctness claim is a separating suffix. It differs because there the count is finite and must be matched from above, while in (e) you only need an infinite family, with no matching upper bound. [[L04 GNFAs and the Pumping Lemma#Practice problems]] has the problem giving **two proofs** that balanced strings are not regular (pumping, then Myhill-Nerode): compare the two styles and notice why (e) asks for the second.

## Self-check before you submit

- [ ] (a) All three properties proved, quantifiers explicit.
- [ ] (b) The "same state implies compatible" claim is proved, then pigeonhole applied correctly.
- [ ] (c) The algorithm is stated at a high level **and** both inequalities (at most, at least) are justified; unreachable states are handled.
- [ ] (d) Right-invariance proved; $\delta$ shown well defined (independent of representative); start state, accept set, and the induction on $|w|$ all present; both directions of the theorem covered.
- [ ] (e) An infinite family, an explicit separating suffix for every pair $j \ne k$, and a final appeal to (d); no use of the pumping lemma.

## Related

- [[Myhill-Nerode and DFA Minimization]]
- [[L01 Introduction and Deterministic Finite Automata]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[Deterministic Finite Automata]]
- [[Pumping Lemma for Regular Languages]]
- [[PS2 Problem 2 Coaching]]
- [[Proof Techniques]]
- [[Midterm Review]]
- [[Misconception Catalog]]
