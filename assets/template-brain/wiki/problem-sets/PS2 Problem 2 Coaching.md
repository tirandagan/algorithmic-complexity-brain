---
type: "coaching"
title: "PS2 Problem 2 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.1; Problems 1.51-1.52"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[L01 Introduction and Deterministic Finite Automata]]"
  - "[[Deterministic Finite Automata]]"
  - "[[PS2 Problem 3 Coaching]]"
source_urls:
  - "https://doi.org/10.1515/9781400882618-006"
  - "https://doi.org/10.1090/S0002-9939-1958-0135681-9"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1016/B978-0-12-417750-5.50022-1"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=min-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=min-lab"
---

# PS2 Problem 2 Coaching

Across Parts 1 to 11 you derive the DFA minimization algorithm yourself: define state equivalence $\sim$, prove the quotient machine $M'$ is a DFA for the same language that cannot be shrunk further, prove the table-filling algorithm terminates and is correct, and run it on the handout's DFA. (The handout has no Part 9.)

> [!abstract] What this exercises
> - Equivalent states, the extended transition function $\Delta$, and quotient machines: [[Myhill-Nerode and DFA Minimization]], [[L01 Introduction and Deterministic Finite Automata]].
> - Induction on $|x|$ with the state universally quantified: [[Deterministic Finite Automata]], [[Proof Techniques]].
> - Partition refinement and why it stops: [[L01 Introduction and Deterministic Finite Automata#Constructions step by step]].

## Hint ladder

> [!hint]- Hint 1
> - **Part 1:** Compare states 3 and 4 on the two things that matter: are both accepting or both not, and where does each symbol send them? After any merge, redraw the machine and look again; a merge can make two *other* states look alike.
> - **Part 2:** Follow the handout: induct on $|x|$. The base case $x = \epsilon$ is about acceptance status alone.
> - **Part 3:** Each property of $\sim$ is inherited from the matching property of $\leftrightarrow$, applied for one fixed $x$.
> - **Part 4:** Aim at the target statement: for every $y$, $\Delta(\delta(p, a), y) \in F \iff \Delta(\delta(q, a), y) \in F$.
> - **Part 5:** The forward direction is the definition of $F'$. For the converse, unpack what $[p] \in F'$ actually says.
> - **Part 6:** Induct on $|x|$, keeping $p$ universally quantified.
> - **Part 7:** Combine Parts 5 and 6; no new idea is needed.
> - **Part 8:** Suppose two states of $M'$ were equivalent *in $M'$*, and translate back to $M$.
> - **Part 10:** Three separate claims: termination within $N$ scans, soundness (marked $\Rightarrow$ not equivalent), completeness (not equivalent $\Rightarrow$ marked).
> - **Part 11:** Transcribe the transition table from the diagram first and check every state has exactly one arrow per symbol.

> [!hint]- Hint 2
> - **Part 1:** Use Part 2's criterion: two states can be merged only if no string separates them. To argue you cannot reduce further, exhibit a separating string for each remaining pair.
> - **Part 2:** In the step, write $x = ay$ and use the recursive definition of $\Delta$ to move the problem to the pair $(\delta(p, a), \delta(q, a))$ and the shorter string $y$. Say what "merge" means and which states you assume reachable; merging unreachable states never changes the language.
> - **Parts 3 and 5:** Start each sub-proof with "Let $x \in \Sigma^*$ be arbitrary." In Part 5, ask which single string $x$ makes $\Delta(p, x) = p$.
> - **Part 4:** Rewrite $\Delta(\delta(p, a), y)$ using the definition of $\Delta$ read backward. Which string should you then feed to the hypothesis $p \sim q$?
> - **Part 6:** Base case is immediate. In the step, expand the left side with the definition of $\Delta'$, then $\delta'$, then apply the hypothesis at the state $\delta(p, a)$.
> - **Part 8:** Parts 5 and 6 turn "$[p]$ and $[q]$ agree on all $x$ in $M'$" into a statement about $p$ and $q$ in $M$.
> - **Part 10 (soundness):** induct on the scan in which a pair gets marked. **(completeness):** induct on the length of a *shortest* separating string.
> - **Part 11:** Round 0 marks every accepting/non-accepting pair. In each later scan, a pair is marked when some symbol sends it to a pair already marked.

> [!hint]- Hint 3
> - **Part 1:** Write down which merges you did and *why each is justified*, not only the final picture; the grader wants the reasoning.
> - **Part 2:** Phrase the induction claim carefully: "for all $p, q$ and all $x$ of length $k$, if $x$ separates $p$ and $q$ then $p, q$ cannot be merged." Then the hypothesis applies to the successor pair.
> - **Part 4:** Every step in your chain of equivalences should cite either the definition of $\Delta$ or the hypothesis $p \sim q$; there are only about three steps.
> - **Part 6:** If your induction fixes $p$ before the induction starts, the hypothesis will not apply to $\delta(p, a)$. Fix that first.
> - **Part 7:** One chain: $x \in L(M') \iff \Delta'([q_0], x) \in F' \iff \dots \iff x \in L(M)$, each step labelled.
> - **Part 8:** Conclude that equivalent states of $M'$ are equal, so the merging step has nothing left to merge.
> - **Part 10 (termination, the subtle part):** counting pairs only gives $\binom{N}{2}$ scans. For $N$, compare with the "round" version in which scan $k$ uses only marks from earlier scans: show that "unmarked after round $k$" means "not separated by any string of length $\le k$", that this is an equivalence relation, and that a round that adds a mark strictly increases the number of classes, which can never exceed $N$. Then argue the real algorithm marks at least as fast, and that once a round adds nothing, no later round can.
> - **Part 11:** State your scan convention (whether a scan may use marks made earlier in the same scan); the iteration numbers in your matrix depend on it. Before drawing $M'$, check that the unmarked pairs are transitive (they must group into disjoint classes) and that every transition of $M'$ is well defined.

## Parallel worked example

[[L01 Introduction and Deterministic Finite Automata#Practice problems]], Problem 2 runs the table-filling algorithm on a 7-state DFA with round-by-round marks, and Problem 4 proves the minimal DFA is unique up to isomorphism. Problem 2 is similar to Parts 1 and 11 in mechanics; it differs in the machine and in the convention (it uses strictly earlier rounds), so your matrix may number iterations differently. Problem 4 uses the same tools as Parts 2 to 8 ($\Delta$, reachability, "no two distinct equivalent states"), but it compares two different minimal machines instead of building the quotient of one.

## Self-check before you submit

- [ ] Part 1: each merge is justified, and each remaining pair has a separating string.
- [ ] Parts 2 and 6: the induction is on $|x|$ with the state(s) universally quantified in the hypothesis.
- [ ] Part 3: reflexive, symmetric, transitive each proved, not asserted.
- [ ] Parts 4, 5, 7: every step cites a definition or an earlier part.
- [ ] Part 8: argued via Parts 5 and 6, not by intuition.
- [ ] Part 10: termination bound is $N$ (not $\binom{N}{2}$), and both soundness and completeness are proved.
- [ ] Part 11: full marking matrix with iteration numbers, the classes, the minimized DFA (start state, accept states, total transition function), and your scan convention stated.
- [ ] Unreachable states are removed before merging, as the handout's Stage 1 requires.

## Related

- [[Myhill-Nerode and DFA Minimization]]
- [[L01 Introduction and Deterministic Finite Automata]]
- [[Deterministic Finite Automata]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[PS2 Problem 3 Coaching]]
- [[PS2 Problem 1 Coaching]]
- [[Proof Techniques]]
- [[Midterm Review]]
- [[Misconception Catalog]]
