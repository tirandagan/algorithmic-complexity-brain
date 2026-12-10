---
type: "concept"
title: "Nondeterministic Finite Automata"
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
  - "[[L02 Regular Operations and NFAs]]"
  - "[[L03 NFA to DFA and Regular Expressions]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Subset Construction]]"
  - "[[Regular Operations and Closure Properties]]"
  - "[[The Class NP]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://amturing.acm.org/award_winners/scott_1193622.cfm"
  - "https://doi.org/10.1145/363347.363387"
  - "https://swtch.com/~rsc/regexp/regexp1.html"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=nondeterminism"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-lab"
---

# Nondeterministic Finite Automata

A **nondeterministic finite automaton (NFA)** may have zero, one or several next states on a symbol, and may move on $\epsilon$ without reading anything; it accepts if **at least one** way of running ends in an accept state. Nondeterminism adds no power (every NFA has an equivalent DFA, by the [[Subset Construction]]), but it adds enormous convenience: NFAs can guess where a substring starts or where to split an input, which makes concatenation and star easy and can save exponentially many states.

> [!definition] Definition 1.37 (Sipser): Nondeterministic finite automaton
> An NFA is a 5-tuple $N = (Q, \Sigma, \delta, q_0, F)$ with $Q, \Sigma, q_0, F$ as for a DFA and
> $$\delta : Q \times \Sigma_\epsilon \to \mathcal{P}(Q), \qquad \Sigma_\epsilon = \Sigma \cup \{\epsilon\}.$$
> (The CS 601 slides write $\wp(Q)$ for the power set and $\Phi$ for $\emptyset$.)

> [!definition] Acceptance (Sipser §1.2) and $\epsilon$-closure
> $N$ **accepts** $w$ if $w = y_1 y_2 \cdots y_m$ with each $y_i \in \Sigma_\epsilon$ and there are states $r_0, \dots, r_m$ with $r_0 = q_0$, $r_{i+1} \in \delta(r_i, y_{i+1})$, and $r_m \in F$.
> For $R \subseteq Q$, $E(R)$ is the set of states reachable from $R$ along zero or more $\epsilon$-transitions. $E$ is monotone, $R \subseteq E(R)$, $E(E(R)) = E(R)$, and $E$ distributes over union.

## Intuition

- **Clones (L02 slides 14 and 15).** Start with clones in $E(\{q_0\})$. On each symbol $a$, every clone with no $a$-edge dies, every clone with $k$ $a$-edges splits into $k$ clones, and then every clone spawns clones along $\epsilon$-edges. "First process the input symbol, then take all free moves thereafter." Accept iff some clone sits in $F$ at the end.
- **Guessing.** Equivalently, the NFA magically guesses the right path; the guess is verified by the transitions. This guess-and-check reading is the direct ancestor of [[The Class NP]].
- **Existential acceptance.** Acceptance is "there exists an accepting path", so rejection means *every* path fails or dies. That asymmetry is why complementing an NFA is not free.

## Picture

![[L02-nfa-clones-anim.svg]]
*Notice: on `10110` the active set grows and shrinks, $\{q_1\} \to \{q_1,q_2,q_3\} \to \{q_1,q_3\} \to \{q_1,q_2,q_3,q_4\} \to \{q_1,q_2,q_3,q_4\} \to \{q_1,q_3,q_4\}$; dead clones vanish without causing rejection.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q1
    q1 --> q1: 0, 1
    q1 --> q2: 1
    q2 --> q3: 0, ε
    q3 --> q4: 1
    q4 --> q4: 0, 1
    q4 --> [*]
```
*Notice: Sipser's $N_1$ (strings containing `101` or `11`): $q_1$ has two 1-edges, $q_2$ has an $\epsilon$-edge and no 1-edge, and $q_3$ has no 0-edge. None of this is allowed in a DFA.*

## Example and non-example

**Example (guessing a suffix).** "Ends in `01` or contains `110`" needs only 6 NFA states and no $\epsilon$-moves: from $q_0$ (looping on 0, 1), guess the start of the final `01` ($q_0 \xrightarrow{0} a_1 \xrightarrow{1} a_2$, accept) or the start of a `110` ($q_0 \xrightarrow{1} b_1 \xrightarrow{1} b_2 \xrightarrow{0} b_3$, accept, $b_3$ loops on 0, 1). Branch $a$ dies unless `01` really is the end.

**Non-example (complement by flipping).** The 2-state NFA $q_0 \xrightarrow{0,1} q_0$, $q_0 \xrightarrow{1} q_1$, $F = \{q_1\}$ recognizes "ends in 1". Flipping to $F = \{q_0\}$ accepts *every* string, because a clone always survives in $q_0$; for example `01` is accepted although it ends in 1. The flipped NFA recognizes $\Sigma^*$, not the complement.

## How it is used

1. **Closure constructions.** Union (fresh start, $\epsilon$ to both), concatenation ($\epsilon$-bridges from $F_1$), star (fresh accepting start, loop-backs): see [[Regular Operations and Closure Properties]].
2. **Guess a split point.** Many closure problems (suffixes, edit-distance neighbourhoods) become easy when the NFA guesses a hidden boundary or state and verifies it later.
3. **Then determinize.** To complement, test equivalence, or minimize, convert to a DFA first with the [[Subset Construction]].
4. **Simulate by sets.** Tracking the set of active states decides membership in $O((|Q| + |\delta|) \cdot |w|)$ time, where $|\delta|$ counts transitions (one pass over the edges plus one $\epsilon$-closure search per symbol), with no backtracking. Ken Thompson's 1968 regex search and modern engines such as RE2 do exactly this ([Cox 2007](https://swtch.com/~rsc/regexp/regexp1.html)).

## Common mistakes

- **Flipping $F$ to complement** (see the non-example).
- **Skipping the initial $\epsilon$-closure.** If $q_0 \xrightarrow{\epsilon} f \in F$, the NFA accepts $\epsilon$ even though $q_0 \notin F$.
- **Taking $\epsilon$-moves before reading the symbol only.** Close under $\epsilon$ after *every* symbol, not only at the start.
- **Believing guessing adds power.** NFAs recognize exactly the regular languages (Corollary 1.40); they still cannot count, so $\{0^n1^n\}$ remains out of reach.
- **Treating a dead clone as rejection.** Rejection needs all clones to fail.

## Where it appears

- [[L02 Regular Operations and NFAs]] introduces NFAs to rescue closure under concatenation and gives the clone model.
- [[L03 NFA to DFA and Regular Expressions]] formalizes NFAs, proves Theorem 1.39, and shows the exponential state gap.
- [[L04 GNFAs and the Pumping Lemma]] generalizes edge labels from symbols to regular expressions.
- [[L07 PDA and CFG Equivalence]] contrasts: for pushdown automata, nondeterminism does add power.
- [[L14 NP and the Cook-Levin Theorem]] lifts guess-and-verify to polynomial-time Turing machines.

## Sources

- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- ACM (1976). A.M. Turing Award citation for Dana S. Scott (shared with Michael O. Rabin). [link](https://amturing.acm.org/award_winners/scott_1193622.cfm)
- Thompson, K. (1968). Programming techniques: Regular expression search algorithm. [link](https://doi.org/10.1145/363347.363387)
- Cox, R. (2007). Regular Expression Matching Can Be Simple And Fast. [link](https://swtch.com/~rsc/regexp/regexp1.html)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §1.2. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[Deterministic Finite Automata]]
- [[Subset Construction]]
- [[Regular Operations and Closure Properties]]
- [[Regular Expressions and Kleene's Theorem]]
- [[GNFA State Elimination]]
- [[Pushdown Automata]]
- [[The Class NP]]
- [[PS1 Problem 2 Coaching]]
- [[PS1 Problem 4 Coaching]]
- [[Lab Hub]]
- [[Misconception Catalog]]
