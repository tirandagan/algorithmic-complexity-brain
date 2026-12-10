---
type: "concept"
title: "Subset Construction"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L03 NFA to DFA and Regular Expressions]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[Regular Operations and Closure Properties]]"
  - "[[PSPACE-Completeness and TQBF]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1109/SWAT.1971.11"
  - "https://doi.org/10.1109/T-C.1971.223108"
  - "https://doi.org/10.1016/j.tcs.2014.04.016"
  - "https://swtch.com/~rsc/regexp/regexp1.html"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-equiv"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-subset"
---

# Subset Construction

The **subset (powerset) construction** turns any NFA into an equivalent DFA whose states are *sets* of NFA states: the DFA state after reading $u$ is exactly the set of places the NFA's clones could be. It proves that nondeterminism adds no recognizing power to finite automata (Theorem 1.39), at a worst-case cost of $2^n$ states, and that cost is unavoidable: some $(k+1)$-state NFAs need at least $2^k$ DFA states.

> [!definition] Theorem 1.39 (Sipser; Rabin and Scott 1959): Every NFA has an equivalent DFA
> Given $N = (Q, \Sigma, \delta, q_0, F)$, define $M = (\mathcal{P}(Q), \Sigma, \delta', q_0', F')$ by
> $$q_0' = E(\{q_0\}), \qquad \delta'(R, a) = E\Big(\bigcup_{r \in R} \delta(r, a)\Big) = \bigcup_{r \in R} E(\delta(r, a)), \qquad F' = \{R : R \cap F \ne \emptyset\}.$$
> Then $L(M) = L(N)$. **Corollary 1.40:** a language is regular iff some NFA recognizes it.

> [!definition] Exponential lower bound (L03 slides 14 to 19; beyond Sipser's main text)
> $L_k = \{w \in \{0,1\}^* : |w| \ge k \text{ and the } k\text{-th symbol from the end is } 1\}$ has a $(k+1)$-state NFA, but every DFA for $L_k$ has at least $2^k$ states.

## Intuition

- **"Where are all the clones?"** (L03 slide 7). A DFA cannot branch, but it can carry the whole set of live clones in one state. There are only $2^{|Q|}$ possible sets, so the DFA is finite.
- **The invariant.** $\Delta'(q_0', u)$ = the set of NFA states reachable from $q_0$ on input $u$ (counting $\epsilon$-moves). Induction on $|u|$: the base case is the initial closure, and each step is "move on $a$, then close under $\epsilon$".
- **Build only what you reach.** Exploring from $q_0'$ by BFS creates only reachable subsets, often a tiny fraction of $2^n$.

## Picture

![[L03-subset-bfs-anim.svg]]
*Notice: the BFS worklist discovers only 5 of the 16 subsets of $\{A, B, C, D\}$, and the $\epsilon$-edge $B \to C$ turns $\{A, B\}$ into $\{A, B, C\}$ the moment it is created.*

```mermaid
stateDiagram-v2
    direction LR
    state "{A}" as S1
    state "{A,B,C}" as S2
    state "{A,C,D}" as S3
    state "{A,B,C,D}" as S4
    state "{A,D}" as S5
    [*] --> S1
    S1 --> S1: 0
    S1 --> S2: 1
    S2 --> S3: 0
    S2 --> S4: 1
    S3 --> S5: 0
    S3 --> S4: 1
    S4 --> S3: 0
    S4 --> S4: 1
    S5 --> S1: 0
    S5 --> S2: 1
    S3 --> [*]
    S4 --> [*]
    S5 --> [*]
```
*Notice: the three accepting subsets are exactly those containing $D$; this 5-state DFA happens to be minimal.*

## Example and non-example

**Example (L03 slides 6 to 9).** NFA $N$: $A \xrightarrow{0,1} A$, $A \xrightarrow{1} B$, $B \xrightarrow{0,1,\epsilon} C$, $C \xrightarrow{0,1} D$, start $A$, $F = \{D\}$. It recognizes strings of length at least 2 whose second-to-last or third-to-last symbol is 1. Then $q_0' = E(\{A\}) = \{A\}$; $\delta'(\{A\}, 1) = E(\{A, B\}) = \{A, B, C\}$; $\delta'(\{A,B,C\}, 0) = \{A, C, D\}$; $\delta'(\{A,B,C\}, 1) = E(\{A,B,C,D\}) = \{A,B,C,D\}$; $\delta'(\{A,C,D\}, 0) = \{A, D\}$; $\delta'(\{A, D\}, 0) = \{A\}$, and so on. Exactly 5 subsets are reachable: $\{A\}, \{A,B,C\}, \{A,C,D\}, \{A,B,C,D\}, \{A,D\}$, the last three accepting. The other 11 subsets (the slide shades them red) are never created.

**Non-example (forgetting $\epsilon$-closure).** Writing $\delta'(\{A\}, 1) = \{A, B\}$ instead of $\{A, B, C\}$ gives $\delta'(\{A,B\}, 0) = \{A, C\}$, which is non-accepting, so the "DFA" rejects `10` even though its second-to-last symbol is 1.

**The lower bound, proved.** Suppose a DFA with fewer than $2^k$ states recognizes $L_k$. Two distinct strings $w \ne v$ of length $k$ reach the same state (pigeonhole). Let $i$ be a position with $w_i \ne v_i$. Append $0^{i-1}$: both $w0^{i-1}$ and $v0^{i-1}$ end in the same state, yet their $k$-th symbols from the end are $w_i \ne v_i$, so exactly one is in $L_k$. Contradiction. (Meyer and Fischer, and independently F. R. Moore, both in 1971, gave $n$-state NFAs needing exactly $2^n$ DFA states.)

## How it is used

1. **Completing closure proofs.** NFAs are closed under $\cup, \circ, {}^*$; Theorem 1.39 transfers this to regular languages ("Moral: Think NFA!", L03 slide 12). Several PS1 arguments end by building an NFA and citing Theorem 1.39, e.g. [[PS1 Problem 2 Coaching|PS1 Problem 2]].
2. **Complementing an NFA language.** Determinize, then flip $F'$.
3. **Regex engines and lexers.** `lex`/`flex` compile regex to NFA (Thompson) to DFA (subset construction) to minimal DFA (Hopcroft). Engines like RE2 build subset-states lazily at run time to avoid materializing $2^n$ states.
4. **Minimization by double reversal.** Brzozowski's algorithm applies the subset construction twice (reverse, determinize, reverse, determinize) and yields the minimal DFA.
5. **Complexity warning.** Because of the $2^n$ blowup, NFA universality ($ALL_{\mathrm{NFA}}$) cannot be decided by determinizing in polynomial time; it is PSPACE-complete (see [[PSPACE-Completeness and TQBF]]).

## Common mistakes

- Using $q_0' = \{q_0\}$ instead of $E(\{q_0\})$, or forgetting to close after each symbol.
- Leaving a transition blank when no NFA state has an $a$-edge: $\delta'(R, a) = \emptyset$ is a legitimate dead state of the DFA.
- Drawing all $2^n$ subsets on an exam; build only reachable ones.
- Believing the DFA always has $2^n$ states, or that it is automatically minimal. It is an upper bound; minimize afterwards.
- Accepting subsets that are *contained in* $F$ rather than those that *meet* $F$.

## Where it appears

- [[L03 NFA to DFA and Regular Expressions]] proves Theorem 1.39, works the $\{A, B, C, D\}$ example and the $L_k$ lower bound.
- [[L02 Regular Operations and NFAs]] leaves the gap ("are we there yet?") that this construction closes.
- [[L04 GNFAs and the Pumping Lemma]] completes the DFA = NFA = regex triangle.
- [[L19 PSPACE-Completeness]] explains why NFA universality and regex equivalence remain hard despite this construction.

## Sources

- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- Meyer, A. R., and Fischer, M. J. (1971). Economy of description by automata, grammars, and formal systems. [link](https://doi.org/10.1109/SWAT.1971.11)
- Moore, F. R. (1971). On the bounds for state-set size in the proofs of equivalence between deterministic, nondeterministic, and two-way finite automata. [link](https://doi.org/10.1109/T-C.1971.223108)
- Brzozowski, J., and Tamm, H. (2014). Theory of atomata. [link](https://doi.org/10.1016/j.tcs.2014.04.016)
- Cox, R. (2007). Regular Expression Matching Can Be Simple And Fast. [link](https://swtch.com/~rsc/regexp/regexp1.html)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §1.2. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[Nondeterministic Finite Automata]]
- [[Deterministic Finite Automata]]
- [[Regular Operations and Closure Properties]]
- [[Myhill-Nerode and DFA Minimization]]
- [[Regular Expressions and Kleene's Theorem]]
- [[PSPACE-Completeness and TQBF]]
- [[PS1 Problem 2 Coaching]]
- [[Lab Hub]]
- [[Midterm Review]]
