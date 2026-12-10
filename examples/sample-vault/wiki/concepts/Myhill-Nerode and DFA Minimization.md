---
type: "concept"
title: "Myhill-Nerode and DFA Minimization"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.1, Problems 1.51-1.52"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L01 Introduction and Deterministic Finite Automata]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Pumping Lemma for Regular Languages]]"
  - "[[PS2 Problem 2 Coaching]]"
  - "[[PS2 Problem 3 Coaching]]"
source_urls:
  - "https://doi.org/10.1515/9781400882618-006"
  - "https://doi.org/10.1016/0016-0032(54)90574-8"
  - "https://doi.org/10.1090/S0002-9939-1958-0135681-9"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1016/B978-0-12-417750-5.50022-1"
  - "https://doi.org/10.1016/j.tcs.2014.04.016"
  - "https://doi.org/10.1016/j.tcs.2013.03.005"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=minimization"
  - "https://computation-theory-app.vercel.app/learn?topic=min-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=min-lab"
---

# Myhill-Nerode and DFA Minimization

Two prefixes are equivalent for a language $L$ when no future suffix can tell them apart. The **Myhill-Nerode theorem** says $L$ is regular exactly when there are finitely many such classes, and that the number of classes is the number of states of the smallest DFA for $L$, which is unique up to renaming. Minimization algorithms compute this smallest DFA by merging states with identical futures, and the same idea gives exact lower bounds on DFA size and a complete test for non-regularity.

> [!definition] Equivalent states and Myhill-Nerode equivalence (lecture, PS2; Sipser Problems 1.51-1.52)
> For a DFA $M = (Q,\Sigma,\delta,q_0,F)$ with extended transition function $\Delta$, states $p,q$ are **equivalent**, $p\sim q$, if $\forall x\in\Sigma^*:\ \Delta(p,x)\in F \iff \Delta(q,x)\in F$.
> For a language $L$, strings $u,v$ are **Myhill-Nerode equivalent** (PS2 calls them *compatible*), $u\equiv_L v$, if $\forall x\in\Sigma^*:\ ux\in L\iff vx\in L$. A string $x$ with exactly one of $ux, vx$ in $L$ **distinguishes** $u$ and $v$.

> [!theorem] Myhill-Nerode theorem (Myhill 1957; Nerode 1958; Rabin and Scott 1959)
> $L$ is regular if and only if $\equiv_L$ has finitely many equivalence classes. In that case the number of classes equals the number of states of a minimum DFA for $L$, and any two minimum DFAs for $L$ are isomorphic. (Proving this is PS2 Problem 3; see [[PS2 Problem 3 Coaching]] for hints, not a write-up.)

## Intuition

A DFA state should mean "everything about the past that matters for the future". If two states promise exactly the same futures, keeping both is waste; if two prefixes have different futures, they must sit in different states. The tennis machine of L01 is the canonical picture: 40-30 and Advantage-Server are different scores but the same **future**, so a minimal machine merges them. Myhill-Nerode is the statement that "same future" is the only thing a finite automaton can ever remember, which is why it is both necessary and sufficient for regularity, unlike the [[Pumping Lemma for Regular Languages]].

## Picture

![[L01-tennis-minimization.svg]]
*Notice: each merged pair reaches "Server wins" on exactly the same set of future point sequences, so 20 states collapse to 17.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> A
    A --> A: 0
    A --> B: 1
    B --> C: 0
    B --> B: 1
    C --> A: 0
    C --> B: 1
    B --> [*]
```
*Notice: $A$ and $C$ are both non-accepting and have identical rows (0 to $A$, 1 to $B$), so $A\sim C$; merging them leaves the 2-state DFA for "ends in 1".*

```mermaid
flowchart LR
    P["Prune states unreachable from q0"] --> M0["Round 0: mark pairs with exactly one state in F"]
    M0 --> MK["Round k: mark pair if some symbol leads to a marked pair"]
    MK -->|"new marks"| MK
    MK -->|"no new marks"| Q["Merge unmarked pairs: quotient DFA"]
```
*Notice: a pair ends up marked exactly when some string separates it; pruning must come first or the quotient can keep useless classes.*

## Example and non-example

**Example (finite index, exact count).** $L_k = \{w\in\{0,1\}^* : |w|\ge k$ and the $k$-th symbol from the end is 1$\}$. Any two distinct strings $u\ne v$ of length $k$ that differ at position $i$ are distinguished by $x = 0^{i-1}$, which slides position $i$ into the $k$-th-from-last slot. So there are at least $2^k$ classes, and every DFA for $L_k$ needs $2^k$ states, while an NFA needs only $k+1$ ([[L03 NFA to DFA and Regular Expressions]]).

**Non-example (infinite index).** $\mathrm{PAL} = \{w\in\{a,b\}^* : w = w^{\mathcal{R}}\}$. For $j\ne k$ the suffix $a^j$ distinguishes $a^jb$ (giving $a^jba^j\in \mathrm{PAL}$) from $a^kb$ (giving $a^kba^j\notin \mathrm{PAL}$, since its reverse $a^jba^k$ puts the $b$ elsewhere). The infinitely many prefixes $b, ab, a^2b,\dots$ are pairwise inequivalent, so $\mathrm{PAL}$ is not regular. No choice of a pumping string is needed. (The analogous argument for $\{0^n1^n\}$ is graded PS2 Problem 3(e), so it is left to [[PS2 Problem 3 Coaching]].)

## How it is used

1. **Lower bounds on DFA size ("fooling set").** Exhibit $m$ pairwise distinguishable strings; then every DFA for $L$ has at least $m$ states, because two of them landing in one state would have identical futures. Pair it with an $m$-state DFA to get an exact answer.
2. **Non-regularity.** Exhibit an infinite pairwise-distinguishable family; this works even for languages that satisfy the pumping lemma (such as $\{c^ma^nb^n : m\ge 1\}\cup a^*b^*$, separated by prefixes $ca^n$).
3. **Regularity.** If you can describe finitely many classes and show appending a symbol maps classes to classes, the classes themselves are the states of a DFA.
4. **Minimization algorithms.** Table filling (Moore 1956 style): mark separable pairs round by round, then merge. With reverse-transition worklists it runs in $O(|\Sigma|N^2)$; Hopcroft's 1971 "process the smaller half" refinement runs in $O(|\Sigma|N\log N)$. Brzozowski's method (reverse, determinize, reverse, determinize) also yields the minimal DFA but can take exponential time. Deriving and proving the table-filling algorithm is PS2 Problem 2 ([[PS2 Problem 2 Coaching]]).
5. **Equivalence testing.** Two DFAs recognize the same language iff their minimal DFAs are isomorphic, one route to deciding $EQ_{\text{DFA}}$.

> [!lab] Try it
> Companion app: [Distinguishable states](https://computation-theory-app.vercel.app/learn?topic=min-intro) and [Lab: Minimize a DFA](https://computation-theory-app.vercel.app/learn?topic=min-lab). All vault labs are listed in [[Lab Hub]].

## Common mistakes

- Merging an accept state with a non-accept state: $\epsilon$ already distinguishes them.
- Declaring two states equivalent because they agree on all strings of length 1; equivalence quantifies over **all** strings, so keep iterating until a round adds no mark.
- Minimizing before pruning unreachable states.
- Confusing $\sim$ (on states of one DFA) with $\equiv_L$ (on strings, independent of any machine).
- Using a finite family of distinguishable strings to claim non-regularity; you need an **infinite** family.
- Assuming NFAs minimize the same way. They do not: NFA minimization is PSPACE-complete (Jiang and Ravikumar 1993), and a minimal NFA need not be unique.

## Where it appears

- [[L01 Introduction and Deterministic Finite Automata]]: tennis 20 to 17 states, state equivalence, first look at table filling.
- [[L03 NFA to DFA and Regular Expressions]]: the $2^k$ lower bound for $L_k$ is a Myhill-Nerode count.
- [[L04 GNFAs and the Pumping Lemma]]: the exact alternative when the pumping lemma is inconclusive.
- [[L09 Church-Turing Thesis and Decidability]]: deciding $EQ_{\text{DFA}}$ and related DFA questions.

## Sources

- Huffman, D. A. (1954). The synthesis of sequential switching circuits. [link](https://doi.org/10.1016/0016-0032(54)90574-8)
- Moore, E. F. (1956). Gedanken-experiments on sequential machines. Automata Studies. [link](https://doi.org/10.1515/9781400882618-006)
- Nerode, A. (1958). Linear automaton transformations. [link](https://doi.org/10.1090/S0002-9939-1958-0135681-9)
- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- Hopcroft, J. E. (1971). An n log n algorithm for minimizing states in a finite automaton. [link](https://doi.org/10.1016/B978-0-12-417750-5.50022-1)
- Vazquez-de-Parga, M., Garcia, P., and Lopez, D. (2013). A polynomial double reversal minimization algorithm for deterministic finite automata. [link](https://doi.org/10.1016/j.tcs.2013.03.005)
- Brzozowski, J., and Tamm, H. (2014). Theory of atomata. [link](https://doi.org/10.1016/j.tcs.2014.04.016)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., Problems 1.51-1.52. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[Deterministic Finite Automata]]
- [[Pumping Lemma for Regular Languages]]
- [[Subset Construction]]
- [[L01 Introduction and Deterministic Finite Automata]]
- [[L03 NFA to DFA and Regular Expressions]]
- [[PS2 Problem 2 Coaching]]
- [[PS2 Problem 3 Coaching]]
- [[Proof Techniques]]
- [[Midterm Review]]
- [[Lab Hub]]
