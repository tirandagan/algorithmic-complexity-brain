---
type: "hub"
title: "Act IV Quiz"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/hub"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L20 Sublinear Space and NL]]"
  - "[[L21 Hierarchy Theorems, BPP and Interactive Proofs]]"
  - "[[L22 Interactive Proofs and Sharp SAT]]"
  - "[[Final Review]]"
  - "[[Misconception Catalog]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1007/BF00299636"
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.1145/146585.146609"
---

# Act IV Quiz

Twenty-four quick questions on the last three lectures: log space and NL ([[L20 Sublinear Space and NL]]), NL = coNL and the hierarchy theorems, BPP and interactive proofs ([[L21 Hierarchy Theorems, BPP and Interactive Proofs]]), and #SAT $\in$ IP ([[L22 Interactive Proofs and Sharp SAT]]). Answer each out loud or on paper **before** you unfold it. Most take under a minute; the true/false ones always need a one-line reason.

> [!tip] How to score it
> 20 or more right: you are ready for Act IV on the final. 15 to 19: reread the lecture section linked in each missed answer and rerun its lab. Under 15: work the lecture's practice problems first, then retake the quiz in two days.

## A. Log space (L20)

> [!question]- 1. Why does the sublinear-space model give the machine a separate **read-only** input tape?
> If the input counted, every machine would use at least $n$ cells just to hold it, so no class below linear space could exist. Making the input tape read-only stops the machine from using it as free scratch space; only the cells of the work tape are charged. See [[Log Space and NL]].

> [!question]- 2. True or false: a log-space machine can save a copy of the first $\sqrt{n}$ input symbols.
> False. $\sqrt{n}$ symbols need $\Omega(\sqrt{n})$ cells, far more than $O(\log n)$. What fits is a constant number of **pointers** into the input or counters up to $n$, each $O(\log n)$ bits.

> [!question]- 3. How many configurations does a log-space machine have on an input of length $n$, and what follows?
> A configuration is (state, input-head position, work-head position, work-tape contents): $|Q| \cdot n \cdot O(\log n) \cdot d^{O(\log n)} = n^{O(1)}$. A decider never repeats a configuration, so it halts within polynomially many steps: L $\subseteq$ P.

> [!question]- 4. Why is NL $\subseteq$ P?
> Build the configuration graph of the log-space NTM on $w$ (polynomially many nodes) and run a breadth-first search from $c_{start}$ to $c_{accept}$ in polynomial time.

> [!question]- 5. Why can NL-completeness not be defined with polynomial-time reductions?
> Every $A \in$ P reduces in polynomial time to every $B \ne \emptyset, \Sigma^*$: solve $A$, then output a fixed member or non-member of $B$. Since NL $\subseteq$ P, every nontrivial NL language would be "NL-complete", so the notion would say nothing. Log-space reductions are too weak to solve the problem themselves.

> [!question]- 6. When you compose two log-space transducers, the intermediate string $f(w)$ may have polynomial length. Where is it stored?
> Nowhere. When the second machine needs symbol $i$ of $f(w)$, rerun the first machine from the beginning, discarding output until the $i$-th symbol appears. Only the counter $i$ and one symbol are stored: $O(\log n)$ space, at the cost of extra time.

> [!question]- 7. True or false: if PATH $\in$ L, then L = NL.
> True. PATH is NL-complete under $\le_L$, and L is closed under log-space reductions (compose by recomputation), so every NL language would be in L.

> [!question]- 8. Directed reachability is NL-complete. What is known for **undirected** reachability?
> It is in L: Reingold's deterministic log-space algorithm (2008). Before that, it was known to be solvable in randomized log space by a random walk.

## B. NL = coNL (L20 and L21)

> [!question]- 9. In the inductive counting proof, what is $c_d$, and what is $c_0$?
> $c_d$ is the number of nodes reachable from $s$ by a path of length at most $d$. $c_0 = 1$ (just $s$).

> [!question]- 10. A branch computing $c_{d+1}$ loops over every node $u$ and guesses whether $u \in R_d$. Why must it check that it found exactly $c_d$ such nodes?
> Because a branch could otherwise **skip** a reachable node and undercount, or conclude "not reachable" falsely. The check $k = c_d$ kills every branch that skipped one, so every surviving branch has seen all of $R_d$, and its answer is right. This is how a nondeterministic machine certifies an absence. See [[Immerman-Szelepcsenyi Theorem]].

> [!question]- 11. How much work space does the inductive counting algorithm use?
> $O(\log n)$: a constant number of counters and node names ($d$, $c_d$, $c_{d+1}$, $k$, the current $u$ and $v$, the current vertex and length of a guessed path), each $O(\log n)$ bits. Old counts are overwritten.

> [!question]- 12. True or false: the same idea shows NP = coNP.
> False, as far as anyone knows. Inductive counting works for nondeterministic **space** $s(n) \ge \log n$: NSPACE$(s)$ = coNSPACE$(s)$. Whether nondeterministic **time** is closed under complement (NP = coNP) is open.

## C. Hierarchy theorems (L21)

> [!question]- 13. What does "$f$ is space constructible" mean, and where does the diagonalizer $D$ use it?
> The map $1^n \mapsto$ (the binary representation of $f(n)$) is computable in $O(f(n))$ space. $D$ uses it in its first step to mark off $f(n)$ cells, so it knows its budget and can reject rather than overrun it. Functions such as $\log n$, $n$, $n^2$ and $2^n$ are space constructible. See [[Hierarchy Theorems]].

> [!question]- 14. Why does $D$ run $M$ on inputs $\langle M \rangle 10^k$ for every $k$, instead of just on $\langle M \rangle$?
> $M$ runs in $o(f(n))$ space but may have a large constant, so for short inputs $D$ cannot fit the simulation. Padding gives $M$ infinitely many inputs; for long enough ones the simulation fits, and on that input $D$ does the opposite of $M$.

> [!question]- 15. True or false: the time hierarchy theorem as taught shows TIME$(n^2) \subsetneq$ TIME$(n^2 \log n)$.
> False: it does not show this. It separates TIME$(o(f/\log f))$ from TIME$(f)$. With $f = n^2 \log n$, $f/\log f = \Theta(n^2)$, and $n^2$ is not $o(n^2)$. It does give TIME$(n^2) \subsetneq$ TIME$(n^2 \log^2 n)$.

## D. Randomness and BPP (L21)

> [!question]- 16. BPP is defined with error at most $1/3$. Why does the exact constant not matter?
> Amplification: run the machine $k$ times and take the majority. For any constant error $\epsilon < 1/2$, the error falls exponentially in $k$, so any constant in $(0, 1/2)$ defines the same class, and polynomially many runs push the error below $2^{-\mathrm{poly}(n)}$. See [[Probabilistic Computation and BPP]].

> [!question]- 17. True or false: a polynomial-time PTM that is correct with probability at least $1/2 + 2^{-n}$ on every input shows the language is in BPP.
> False. Amplification needs the advantage over $1/2$ to be at least $1/\mathrm{poly}(n)$; with a $2^{-n}$ advantage, the majority vote needs exponentially many runs. (Machines with only an advantage above $1/2$ define a larger class, PP.)

> [!question]- 18. Compare the computation trees of an NP machine and a BPP machine on a member $w$ and a non-member.
> NP: $w \in A$ iff **at least one** branch accepts; a non-member has all branches rejecting. BPP: on a member at least $2/3$ of the probability mass accepts; on a non-member at most $1/3$ does. A single accepting branch means nothing in BPP.

## E. Interactive proofs (L21 and L22)

> [!question]- 19. Against which provers must an IP protocol be sound?
> Against **every** prover $\tilde{P}$, including ones with unlimited computational power and any strategy. Completeness needs only one honest prover. See [[Interactive Proofs]].

> [!question]- 20. Why is NP $\subseteq$ IP?
> The prover sends a certificate in one message; the verifier checks it deterministically in polynomial time. Members are accepted with probability 1, non-members with probability 0 whatever is sent.

> [!question]- 21. In the $\overline{ISO}$ protocol, what does a cheating prover achieve if $G \cong H$ and there are two rounds?
> At best probability $1/4$: since $G \cong H$, the permuted graph $K$ reveals nothing about the verifier's secret coin, so each answer is a fair guess.

> [!question]- 22. In the #SAT protocol, what does the prover send in round $i$, and what does the verifier check?
> The polynomial $\#\phi(r_1 \dots r_{i-1}, z)$ in the variable $z$ (its coefficients; degree at most $|\phi|$). The verifier checks that its values at $z = 0$ and $z = 1$ add up to the value claimed in the previous round, then picks a fresh random $r_i \in \mathbb{F}_q$. At the end it evaluates the arithmetized formula $p_\phi(r_1, \dots, r_m)$ itself. See [[Arithmetization and Sum-Check]].

> [!question]- 23. State the Schwartz-Zippel lemma as the course uses it, and say where it enters the #SAT protocol.
> If $p(x_1, \dots, x_m)$ is a nonzero polynomial over $\mathbb{F}_q$ in which each variable has degree at most $d$, and $r_1, \dots, r_m$ are chosen uniformly at random from $\mathbb{F}_q$, then $\Pr[p(r_1, \dots, r_m) = 0] \le md/q$. In the protocol, each round uses its one-variable case: a lying polynomial and the true one agree at a random point with probability at most $d/q$, and a union bound over $m$ rounds gives soundness error at most $md/q$. See [[Schwartz-Zippel Lemma]].

> [!question]- 24. True or false: L22 proves IP = PSPACE.
> False. It proves #SAT $\in$ IP, which gives coNP $\subseteq$ IP because $\overline{SAT} \le_p$ #SAT. IP = PSPACE (Shamir 1992) extends arithmetization to quantified formulas; it is stated in the course, not proved.

## Related

- [[L20 Sublinear Space and NL]]
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]
- [[L22 Interactive Proofs and Sharp SAT]]
- [[Final Review]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Lab Hub]]
