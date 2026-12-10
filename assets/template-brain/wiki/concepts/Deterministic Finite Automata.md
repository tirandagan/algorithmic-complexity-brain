---
type: "concept"
title: "Deterministic Finite Automata"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L01 Introduction and Deterministic Finite Automata]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Regular Operations and Closure Properties]]"
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[Pumping Lemma for Regular Languages]]"
  - "[[What Is a Computation]]"
source_urls:
  - "https://doi.org/10.1007/BF02478259"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1515/9781400882618-006"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1016/B978-0-12-417750-5.50022-1"
  - "https://doi.org/10.1145/360825.360855"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=fa-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=fa-formal"
  - "https://computation-theory-app.vercel.app/learn?topic=fa-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=fa-builder"
---

# Deterministic Finite Automata

A **deterministic finite automaton (DFA)** reads its input once, left to right, and remembers only which of finitely many states it is in; it accepts if the last state is an accept state. Determinism means every (state, symbol) pair has exactly one next state, so every input has exactly one run. The languages DFAs recognize are, by definition, the **regular languages**, and designing a DFA is the art of deciding what each state must *mean* about the prefix read so far.

> [!definition] Definition 1.5 (Sipser): Finite automaton
> A DFA is a 5-tuple $M = (Q, \Sigma, \delta, q_0, F)$: a finite set of states $Q$, a finite alphabet $\Sigma$, a **total** transition function $\delta : Q \times \Sigma \to Q$, a start state $q_0 \in Q$, and accept states $F \subseteq Q$.
> $M$ **accepts** $w = w_1 \cdots w_n$ if there are $r_0, \dots, r_n \in Q$ with $r_0 = q_0$, $r_{i+1} = \delta(r_i, w_{i+1})$ for $0 \le i < n$, and $r_n \in F$.

> [!definition] Definition 1.16 (Sipser) and the extended transition function
> $L(M) = \{w : M \text{ accepts } w\}$; a language is **regular** if some DFA recognizes it. The extended transition function (Hopcroft-Ullman notation, used in the CS 601 slides and PS2) is $\Delta(q, \epsilon) = q$, $\Delta(q, aw) = \Delta(\delta(q, a), w)$, so $w \in L(M) \iff \Delta(q_0, w) \in F$ and $\Delta(q, uv) = \Delta(\Delta(q, u), v)$.

## Intuition

- **A state is a summary.** State $q$ stands for the set of prefixes $u$ with $\Delta(q_0, u) = q$. Two prefixes may share a state only if no future suffix can tell them apart; that is the seed of [[Myhill-Nerode and DFA Minimization]].
- **"Pretend you are the FSA."** The L01 design method: ask what finite fact about the prefix decides every future, make one state per value of that fact, and wire each symbol to update it.
- **Finite memory, unbounded input.** A $p$-state DFA reading $p$ symbols must revisit a state. That pigeonhole fact powers both the [[Pumping Lemma for Regular Languages]] and the decision procedures of [[L09 Church-Turing Thesis and Decidability]].

## Picture

![[L01-dfa-trace-anim.svg]]
*Notice: "ends in 000" and "contains 000" differ in one transition, $\delta(q_3, 1)$; the trace on `10001` diverges only at the last symbol.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q0: 1
    q0 --> q1: 0
    q1 --> q2: 0
    q1 --> q0: 1
    q2 --> q3: 0
    q2 --> q0: 1
    q3 --> q3: 0
    q3 --> q0: 1
    q3 --> [*]
```
*Notice: $q_k$ means "the prefix ends in exactly $k$ zeros" ($k \ge 3$ for $q_3$); every row of the transition table has exactly one entry per symbol.*

![[L01-tennis-minimization.svg]]
*Notice: a DFA stores the class of the future, not the history: 40-30 and Advantage-Server merge because they win on the same point sequences.*

## Example and non-example

**Example.** $L = \{w \in \{0,1\}^* : \mathrm{val}(w) \equiv 0 \pmod 3\}$ (most significant bit first, $\epsilon$ read as 0). Since $\mathrm{val}(wb) = 2\,\mathrm{val}(w) + b$, three states $q_0, q_1, q_2$ with $\delta(q_r, b) = q_{(2r+b) \bmod 3}$, start and accept $q_0$, suffice. Correctness is the invariant $\Delta(q_0, w) = q_{\mathrm{val}(w) \bmod 3}$, proved by induction on $|w|$.

**Non-example (not a DFA).** A diagram for "strings starting with 01" that draws only the arrows $q_0 \xrightarrow{0} q_1 \xrightarrow{1} q_2$ and the loop $q_2 \xrightarrow{0,1} q_2$ (with $q_2$ accepting) is an NFA, not a DFA: $\delta(q_0, 1)$ and $\delta(q_1, 0)$ are missing. Add an explicit dead state $d$ with $\delta(q, a) = d$ for each missing pair and $d \xrightarrow{0,1} d$.

**Non-example (not DFA-recognizable).** $\{0^n 1^n : n \ge 0\}$: any DFA would have to remember $n$ exactly, and a finite machine cannot. [[L04 GNFAs and the Pumping Lemma]] proves this with the pumping lemma (slide 21); PS2 asks for a second proof through Myhill-Nerode, so work that one out with the hint ladder in [[PS2 Problem 3 Coaching]].

## How it is used

1. **Design by invariant, prove by induction.** State the meaning of each state as a property of the prefix, check each transition preserves it, then induct on $|w|$. This is the template for every DFA correctness proof.
2. **Complement by flipping.** $\overline{M} = (Q, \Sigma, \delta, q_0, Q \setminus F)$ recognizes $\overline{L(M)}$ with zero blowup. It needs a total deterministic $\delta$.
3. **Product construction.** Run two DFAs in lockstep on pairs of states to get union, intersection, difference; see [[Regular Operations and Closure Properties]].
4. **Lower bounds by distinguishable strings.** Exhibit $k$ pairwise distinguishable prefixes to prove every DFA needs at least $k$ states (used for $L_k$ in [[Subset Construction]]).
5. **Decision procedures.** $A_{\mathrm{DFA}}$, $E_{\mathrm{DFA}}$ (graph reachability from $q_0$ to $F$) and $EQ_{\mathrm{DFA}}$ (emptiness of the symmetric difference) are decidable; see [[Decidable and Recognizable Languages]].

## Common mistakes

- **Forgetting $\epsilon$.** If $q_0 \in F$, the DFA accepts the empty string.
- **Leaving transitions out.** In a proof, an implicit dead state must be stated explicitly.
- **"Contains" versus "ends in".** Test boundary strings such as `0001`.
- **Flipping $F$ on an NFA.** Complement by flipping works only for DFAs; see [[Nondeterministic Finite Automata]].
- **Minimizing before pruning.** Delete unreachable states before merging equivalent ones.

## Where it appears

- [[L01 Introduction and Deterministic Finite Automata]] defines DFAs, designs them by invariant, and previews minimization with the tennis DFA.
- [[L02 Regular Operations and NFAs]] builds product DFAs for union and intersection.
- [[L03 NFA to DFA and Regular Expressions]] shows every NFA has an equivalent DFA.
- [[L04 GNFAs and the Pumping Lemma]] converts DFAs to regular expressions and pumps their cycles.
- [[L09 Church-Turing Thesis and Decidability]] decides acceptance, emptiness and equivalence for DFAs.

## Sources

- McCulloch, W. S., and Pitts, W. (1943). A logical calculus of the ideas immanent in nervous activity. [link](https://doi.org/10.1007/BF02478259)
- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. Automata Studies. [link](https://doi.org/10.1515/9781400882618-002)
- Moore, E. F. (1956). Gedanken-experiments on sequential machines. Automata Studies. [link](https://doi.org/10.1515/9781400882618-006)
- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- Hopcroft, J. E. (1971). An n log n algorithm for minimizing states in a finite automaton. [link](https://doi.org/10.1016/B978-0-12-417750-5.50022-1)
- Aho, A. V., and Corasick, M. J. (1975). Efficient string matching: an aid to bibliographic search. [link](https://doi.org/10.1145/360825.360855)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §1.1. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[What Is a Computation]]
- [[Nondeterministic Finite Automata]]
- [[Regular Operations and Closure Properties]]
- [[Subset Construction]]
- [[Myhill-Nerode and DFA Minimization]]
- [[Pumping Lemma for Regular Languages]]
- [[Regular Expressions and Kleene's Theorem]]
- [[PS1 Problem 1 Coaching]]
- [[PS2 Problem 2 Coaching]]
- [[Lab Hub]]
- [[Misconception Catalog]]
