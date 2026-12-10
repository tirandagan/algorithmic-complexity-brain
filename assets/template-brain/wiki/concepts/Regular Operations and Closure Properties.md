---
type: "concept"
title: "Regular Operations and Closure Properties"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.1, 1.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L02 Regular Operations and NFAs]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Subset Construction]]"
  - "[[Regular Expressions and Kleene's Theorem]]"
  - "[[PS1 Problem 1 Coaching]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1145/363347.363387"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=re-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-lab"
---

# Regular Operations and Closure Properties

The **regular operations** are union, concatenation and star; the regular languages are **closed** under all three, and also under intersection, complement, difference, reversal and many more. Closure is proved by construction: given machines for the inputs, build a machine for the output. DFAs handle the Boolean operations by running in parallel (the **product construction**, $n_1 n_2$ states), while NFAs handle concatenation and star by guessing where to cut the input ($\epsilon$-wiring, $n_1 + n_2$ states).

> [!definition] Definition 1.23 (Sipser): Regular operations
> For languages $A, B$: **union** $A \cup B = \{w : w \in A \text{ or } w \in B\}$; **concatenation** $A \circ B = \{xy : x \in A,\ y \in B\}$; **star** $A^* = \{x_1 x_2 \cdots x_k : k \ge 0,\ x_i \in A\}$. Since $k = 0$ is allowed, $\epsilon \in A^*$ always, and $\emptyset^* = \{\epsilon\}$.

> [!definition] Theorems 1.25, 1.26 (Sipser) and the product DFA
> The regular languages are closed under union (1.25) and concatenation (1.26); NFA proofs of union, concatenation and star are Theorems 1.45, 1.47, 1.49. For DFAs $M_i = (Q_i, \Sigma, \delta_i, q_i, F_i)$ over a **shared** alphabet, the product is $Q = Q_1 \times Q_2$, start $(q_1, q_2)$, $\delta((r_1, r_2), a) = (\delta_1(r_1, a), \delta_2(r_2, a))$, with
> $$F_\cup = (F_1 \times Q_2) \cup (Q_1 \times F_2), \qquad F_\cap = F_1 \times F_2, \qquad F_{\setminus} = F_1 \times (Q_2 \setminus F_2).$$

## Intuition

- **Union and intersection: run both machines at once.** You only get to read each symbol once (L02 slide 5), so track a pair of states. Correctness is the invariant $\Delta((q_1, q_2), w) = (\Delta_1(q_1, w), \Delta_2(q_2, w))$.
- **Concatenation: you cannot know where $x$ ends.** A DFA for $A \circ B$ would have to see the future to know when to switch machines. An NFA simply guesses, with an $\epsilon$-bridge from every accept state of $N_1$ to the start of $N_2$; this is the reason NFAs are introduced in L02.
- **Star: loop back, and accept zero pieces.** Add $\epsilon$-loops from $F_1$ to the old start, plus a *fresh* accepting start state for $k = 0$.

## Picture

![[L02-nfa-closure-kit.svg]]
*Notice: the NFA constructions are additive ($n_1 + n_2 + 1$, $n_1 + n_2$, $n_1 + 1$ states), while the DFA product is multiplicative ($n_1 n_2$).*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> s
    s --> q1: ε
    q1 --> q1: a
    q1 --> q2: b
    q2 --> q1: ε
    s --> [*]
    q2 --> [*]
```
*Notice: the star of $a^*b$ needs the fresh accepting start $s$. Marking $q_1$ accepting instead would accept `a`, which is not in $(a^*b)^*$.*

```mermaid
flowchart LR
    A["Assume L regular"] --> B["Combine with a regular R by a closed operation"]
    B --> C["Result is a known non-regular language"]
    C --> D["Contradiction: L is not regular"]
```
*Notice: closure arguments only run in the direction "regular in, regular out"; the contradiction comes from the output.*

## Example and non-example

**Example (L02 slide 7).** $M_1$ (2 states) recognizes "ends in 1"; $M_2$ (4 states $r_0, \dots, r_3$) recognizes "number of 1s $\equiv 3 \pmod 4$". The product has 8 states. For the union, $F_\cup = \{(q_1, r_0), (q_1, r_1), (q_1, r_2), (q_1, r_3), (q_0, r_3)\}$, five accept states; for the intersection, only $(q_1, r_3)$.

**Closure table.**

| Operation | Closed? | Construction (size) |
|---|---|---|
| Union, intersection, difference | yes | DFA product ($n_1 n_2$) |
| Complement | yes | flip $F$ of a DFA ($n$) |
| Concatenation | yes | NFA $\epsilon$-bridges ($n_1 + n_2$) |
| Star | yes | NFA fresh start + loop-backs ($n + 1$) |
| Reversal | yes | this is [[PS1 Problem 2 Coaching]] |
| $\mathrm{PREFIX}(A)$ | yes | DFA, accept states that can reach $F$ ($n$) |
| Homomorphism $h$ | yes | substitute $h(a)$ for $a$ in a regular expression |
| Infinite union | **no** | $\bigcup_n \{0^n 1^n\}$ is not regular |
| Subset | **no** | $\{0^n 1^n\} \subseteq \Sigma^*$ |

**Non-example.** "$A \cup B$ regular implies $A$ and $B$ regular" is false: $A = \{0^n1^n\}$ and $B = \overline{A}$ give $A \cup B = \Sigma^*$.

## How it is used

1. **Prove regularity modularly.** Split $L$ into pieces joined by closed operations, build each piece, cite the closure theorem.
2. **Prove non-regularity by closure.** If $E = \{w : \#_a(w) = \#_b(w)\}$ were regular, then $E \cap L(a^*b^*) = \{a^nb^n\}$ would be regular. It is not, so $E$ is not regular.
3. **Choose the cheap representation.** Boolean operations: use DFAs. Concatenation and star: use NFAs, then determinize with the [[Subset Construction]] only if you need a DFA (for example, to complement).
4. **Bootstrap Kleene's theorem.** The three NFA constructions are exactly the inductive steps of the regular expression to NFA direction in [[Regular Expressions and Kleene's Theorem]].

## Common mistakes

- **Differing alphabets.** The slide's product assumes one shared $\Sigma$. If $\Sigma_1 \ne \Sigma_2$, $\delta_1(r_1, a)$ is undefined for $a \notin \Sigma_1$, so the product as written is not a DFA over $\Sigma_1 \cup \Sigma_2$. Repairing it is [[PS1 Problem 1 Coaching|PS1 Problem 1]]; use the hint ladder there.
- **Star without a fresh start state** (the $a^*b$ trap above).
- **Leaving $F_1$ accepting in concatenation**, which adds strings of $A_1$ alone.
- **Confusing $\emptyset$ and $\epsilon$:** $A \circ \emptyset = \emptyset$, $A \circ \{\epsilon\} = A$, $\emptyset^* = \{\epsilon\}$.
- **Complementing an NFA by flipping $F$.** Determinize first.
- **Using closure backwards:** "$L \cap R$ is regular, so $L$ is regular" is a non sequitur ($L = \{0^n1^n\}$, $R = L(0^*)$ gives $L \cap R = \{\epsilon\}$). The valid direction: if $R$ is regular and $L \cap R$ is not, then $L$ is not regular.

## Where it appears

- [[L02 Regular Operations and NFAs]] proves union by product, hits the concatenation wall, and introduces NFAs to fix it.
- [[L03 NFA to DFA and Regular Expressions]] closes the gap: NFA-recognizable equals regular, so the NFA constructions prove closure for regular languages.
- [[L04 GNFAs and the Pumping Lemma]] combines closure with pumping to prove non-regularity.
- [[L05 Context-Free Grammars]] contrasts: context-free languages are closed under union, concatenation and star but not intersection or complement.

## Sources

- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. Automata Studies. [link](https://doi.org/10.1515/9781400882618-002)
- Thompson, K. (1968). Programming techniques: Regular expression search algorithm. [link](https://doi.org/10.1145/363347.363387)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §1.1 and §1.2. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[Deterministic Finite Automata]]
- [[Nondeterministic Finite Automata]]
- [[Subset Construction]]
- [[Regular Expressions and Kleene's Theorem]]
- [[Pumping Lemma for Regular Languages]]
- [[PS1 Problem 1 Coaching]]
- [[PS1 Problem 2 Coaching]]
- [[PS1 Problem 4 Coaching]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
