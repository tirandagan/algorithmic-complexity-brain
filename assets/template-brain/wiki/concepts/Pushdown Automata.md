---
type: "concept"
title: "Pushdown Automata"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "2.2, 2.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L06 CFL Pumping Lemma and Pushdown Automata]]"
  - "[[L07 PDA and CFG Equivalence]]"
  - "[[CFG-PDA Equivalence]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Turing Machines]]"
source_urls:
  - "https://doi.org/10.1090/psapm/012"
  - "https://doi.org/10.1016/S0019-9958(63)90306-1"
  - "https://doi.org/10.1016/S0019-9958(66)80019-0"
  - "https://doi.org/10.1016/S0019-9958(65)90426-2"
  - "https://doi.org/10.1016/S0304-3975(00)00285-1"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=pda-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=pda-lab"
---

# Pushdown Automata

A pushdown automaton (PDA) is an NFA that also owns an unbounded last-in, first-out stack. On each move it may read one input symbol or not, pop the top stack symbol or not, and push one symbol or not, and it accepts when some branch has read the whole input and sits in an accept state. The stack gives exactly enough memory for **nesting**, so PDAs recognize precisely the context-free languages. Unlike finite automata, nondeterminism here is real power: deterministic PDAs recognize strictly fewer languages.

> [!definition] Definition 2.13 (Sipser): Pushdown automaton
> A PDA is a 6-tuple $M = (Q, \Sigma, \Gamma, \delta, q_0, F)$ with finite sets $Q$ (states), $\Sigma$ (input alphabet), $\Gamma$ (stack alphabet), start state $q_0 \in Q$, accept states $F \subseteq Q$, and
> $$\delta : Q \times \Sigma_\epsilon \times \Gamma_\epsilon \to \mathcal{P}(Q \times \Gamma_\epsilon), \qquad \Sigma_\epsilon = \Sigma \cup \{\epsilon\},\ \Gamma_\epsilon = \Gamma \cup \{\epsilon\}.$$
> A transition labelled $a, x \to y$ reads $a$ (or nothing if $a = \epsilon$), pops $x$ (or nothing if $x = \epsilon$), and pushes $y$ (or nothing if $y = \epsilon$).
> $M$ **accepts** $w$ if $w = w_1 \cdots w_m$ with each $w_i \in \Sigma_\epsilon$, and there are states $r_0, \dots, r_m$ and stack strings $s_0, \dots, s_m \in \Gamma^*$ with $r_0 = q_0$, $s_0 = \epsilon$, $(r_{i+1}, b) \in \delta(r_i, w_{i+1}, a)$ where $s_i = at$ and $s_{i+1} = bt$ for some $a, b \in \Gamma_\epsilon$, $t \in \Gamma^*$, and $r_m \in F$. Nothing is required of the final stack.

> [!definition] Definition 2.39 (Sipser): Deterministic PDA
> A DPDA has $\delta : Q \times \Sigma_\epsilon \times \Gamma_\epsilon \to (Q \times \Gamma_\epsilon) \cup \{\emptyset\}$ such that for every $q \in Q$, $a \in \Sigma$, $x \in \Gamma$, **exactly one** of $\delta(q,a,x)$, $\delta(q,a,\epsilon)$, $\delta(q,\epsilon,x)$, $\delta(q,\epsilon,\epsilon)$ is nonempty. (The L07 slide writes $\Phi$ for $\emptyset$.) Its languages are the **DCFLs**, and $\mathrm{REG} \subsetneq \mathrm{DCFL} \subsetneq \mathrm{CFL}$.

## Intuition

- The three slots of $a, x \to y$ are three independent switches: advance the input or not, pop or not, push or not.
- A PDA **cannot test for an empty stack**. An $\epsilon$ in the pop slot means "do not look at the stack", not "the stack is empty". The standard trick (L06 slide 29): push a bottom marker `$` first; seeing `$` on top means the stack is otherwise empty.
- Nondeterminism lets the machine **guess** where something happens: the midpoint of $ww^R$, or which equality to check in $\{a^ib^jc^k : i = j \text{ or } i = k\}$. A DPDA cannot guess, which is why $\{ww^R\}$ is a CFL but not a DCFL, while the marked version $\{w\#w^R\}$ is a DCFL.
- One stack is the ceiling of context-freeness. Two independent stacks (or one FIFO queue) already simulate a Turing machine.

## Picture

![[L06-pumping-window.svg]]
*Notice the lower panel: the six transition archetypes, including the silent push of `$` and the empty-stack test $\epsilon, \$ \to \epsilon$.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q1: ε, ε → $
    q1 --> q1: a, ε → a
    q1 --> q2: b, a → ε
    q2 --> q2: b, a → ε
    q2 --> q3: ε, $ → ε
    q0 --> [*]
    q3 --> [*]
```
*Notice: the PDA of L06 slide 30 for $\{a^nb^n : n \ge 0\}$. $q_0$ accepts $\epsilon$; every $b$ pops one $a$; only when `$` resurfaces may the machine move to the accept state $q_3$.*

## Example and non-example

**Example (traces of the PDA above).** $aabb$: push `$`, push $a, a$, pop on each $b$, pop `$` into $q_3$ with all input read: accept. $aab$: input ends in $q_2$ with $a\$$ on the stack: reject. $abb$: after one $b$ the machine can pop `$` into $q_3$, but the second $b$ has no move from $q_2$ (top `$`) or $q_3$: every branch stalls, reject.

**Example (nondeterminism needed).** For $\{ww^R : w \in \{0,1\}^*\}$ push symbols in $q_1$, guess the middle with $\epsilon, \epsilon \to \epsilon$ into $q_2$, then pop and match. Merging $q_1$ and $q_2$ is wrong: the merged machine accepts $0011$ (L07 slide 11).

**Non-example.** $\{a^nb^nc^n\}$ has no PDA: after the $b$'s have popped the $a$'s, the count needed for the $c$'s is gone (formally, the pumping lemma refutes it). Also, the L07 slide 5 machine for "equal 0s and 1s" is labelled deterministic but is not: in $q_2$ with `$` on top and input $0$, both $\delta(q_2, 0, \epsilon)$ and $\delta(q_2, \epsilon, \$)$ are defined, which violates Definition 2.39.

## How it is used

1. **Design template**: push `$`; one state per phase; push to remember, pop to compare; $\epsilon, \$ \to \epsilon$ into an accept state when the count returns to zero.
2. **Branch on "or"**: after the shared prefix, take an $\epsilon$-move into one sub-machine per alternative (e.g. check $i = j$ in one branch, $i = k$ in the other).
3. **CFL $\cap$ regular is CFL**: run a PDA and a DFA in lockstep on state pairs; the DFA moves only on real input reads. Two PDAs cannot be combined this way because two stacks do not fit in one.
4. **Prove context-freeness** by giving a PDA instead of a grammar; [[CFG-PDA Equivalence]] converts either way.
5. **DCFL facts** (Ginsburg and Greibach 1966; Sipser Theorem 2.42): DCFLs are closed under complement, every DCFL has an unambiguous grammar, and $\mathrm{LR}(1)$ grammars generate exactly the DCFLs (Knuth 1965). Equivalence of two DPDAs is decidable (Sénizergues 2001), while equivalence of general CFGs is not.

## Common mistakes

> [!trap] "$a, \epsilon \to y$ fires only when the stack is empty."
> It fires whatever is on top, because it does not inspect the stack. Use `$` to detect emptiness.

> [!trap] "A PDA must empty its stack to accept."
> Sipser's PDAs accept by final state after reading all input; the stack may hold anything. Acceptance by empty stack is equally powerful for nondeterministic PDAs but captures only prefix-free languages for DPDAs.

> [!trap] "Like NFAs, every PDA can be determinized."
> False: $\{ww^R\}$ and $\{a^ib^jc^k : i = j \text{ or } j = k\}$ are CFLs with no DPDA.

> [!trap] "Determinism just means no two arrows with the same label."
> Check all four cells $\delta(q,a,x)$, $\delta(q,a,\epsilon)$, $\delta(q,\epsilon,x)$, $\delta(q,\epsilon,\epsilon)$ for every $q$, $a$, $x$. A reading move and an $\epsilon$-input move can conflict even though their labels differ.

> [!trap] "Slide 26's text: $a, x \to \epsilon$ does not read input."
> The diagram is right and the text is a copy-paste slip: $a, x \to \epsilon$ reads $a$ and pops $x$.

## Where it appears

- [[L06 CFL Pumping Lemma and Pushdown Automata]]: definition, transition types, the `$` trick, traces on $aaabbb$, $aab$, $abb$.
- [[L07 PDA and CFG Equivalence]]: DPDA versus NPDA, marked and unmarked palindromes, and the equivalence with CFGs.
- [[L08 Turing Machines]]: the next model, with a read/write tape instead of a stack.
- [[PS3 Problem 1 Coaching]]: a PDA is one acceptable witness of context-freeness.
- [[PS3 Problem 2 Coaching]]: what a second stack buys.

## Sources

- Oettinger, A. G. (1961). Automatic syntactic analysis and the pushdown store. [link](https://doi.org/10.1090/psapm/012)
- Schützenberger, M. P. (1963). On context-free languages and push-down automata. [link](https://doi.org/10.1016/S0019-9958(63)90306-1)
- Knuth, D. E. (1965). On the translation of languages from left to right. [link](https://doi.org/10.1016/S0019-9958(65)90426-2)
- Ginsburg, S., and Greibach, S. A. (1966). Deterministic context free languages. [link](https://doi.org/10.1016/S0019-9958(66)80019-0)
- Sénizergues, G. (2001). L(A) = L(B)? Decidability results from complete formal systems. [link](https://doi.org/10.1016/S0304-3975(00)00285-1)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §2.2, §2.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[CFG-PDA Equivalence]]
- [[Context-Free Grammars]]
- [[Nondeterministic Finite Automata]]
- [[Turing Machine Variants]]
- [[Pumping Lemma for Context-Free Languages]]
- [[L06 CFL Pumping Lemma and Pushdown Automata]]
- [[L07 PDA and CFG Equivalence]]
- [[Misconception Catalog]]
