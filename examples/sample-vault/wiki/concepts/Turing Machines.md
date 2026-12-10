---
type: "concept"
title: "Turing Machines"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "3.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L08 Turing Machines]]"
  - "[[Turing Machine Variants]]"
  - "[[Church-Turing Thesis]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[Pushdown Automata]]"
  - "[[What Is a Computation]]"
source_urls:
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://doi.org/10.2307/2269031"
  - "https://plato.stanford.edu/entries/turing-machine/"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=tm-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=tm-lab"
---

# Turing Machines

A **Turing machine** is a finite control attached to an unbounded tape that it can read, write, and move over one cell at a time in either direction. It is the standard formal model of an algorithm. Unlike a DFA or PDA, it can revisit and overwrite its memory, and so it has three possible outcomes on an input: **accept**, **reject**, or **run forever**. That third outcome is the source of every distinction between recognizing and deciding a language.

> [!definition] Definition 3.3 (Sipser): Turing machine
> $M = (Q, \Sigma, \Gamma, \delta, q_0, q_{\text{accept}}, q_{\text{reject}})$ with finite $Q, \Sigma, \Gamma$; blank $\text{␣} \in \Gamma \setminus \Sigma$; $\Sigma \subseteq \Gamma$; $\delta : Q \times \Gamma \to Q \times \Gamma \times \{L, R\}$; and $q_{\text{accept}} \ne q_{\text{reject}}$. The input starts at the left end of a right-infinite tape with the head on cell 0; a left move on cell 0 stays put; entering $q_{\text{accept}}$ or $q_{\text{reject}}$ halts immediately.
> A **configuration** $uqv$ records tape $uv$ (then blanks), state $q$, head on the first symbol of $v$. $ua\,q_i\,bv \vdash u\,q_j\,acv$ if $\delta(q_i, b) = (q_j, c, L)$, and $ua\,q_i\,bv \vdash uac\,q_j\,v$ if $\delta(q_i, b) = (q_j, c, R)$. $M$ accepts $w$ if a finite sequence of yields leads from $q_0 w$ to a configuration in $q_{\text{accept}}$.

## Intuition

- **A clerk with squared paper.** Turing's 1936 analysis: finitely many states of mind, finitely many symbols, attention on one square, bounded moves. Every clause of the definition is one of those limits ([Turing 1936](https://doi.org/10.1112/plms/s2-42.1.230)).
- **Memory you can come back to.** A PDA can only see the top of its stack; a TM can walk back to any cell and change it. That is what lets it compare the two halves of $w\#w$, which no PDA can do.
- **Locality.** One step changes one cell and moves one square, so two consecutive configurations differ only inside a window of width 3. This is why simulations (multitape to one tape) and encodings (computation histories, the Cook-Levin tableau) work.
- **Three outcomes.** A machine that has not halted yet may halt later or never. No finite observation tells the two apart in general, and that is the heart of [[Diagonalization and the Halting Problem]].

## Picture

![[L08-tm-hierarchy-and-packing.svg]]
*Notice panel 1: the TM sits on a plateau that two stacks or one queue already reach, and panel 3 shows the $2\times 3$ windows that make a TM step a local rewrite.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q1: 0→x,R
    q0 --> q3: y→R
    q0 --> qaccept: ␣→R
    q1 --> q1: 0,y→R
    q1 --> q2: 1→y,L
    q2 --> q2: 0,y→L
    q2 --> q0: x→R
    q3 --> q3: y→R
    q3 --> qaccept: ␣→R
    qaccept --> [*]
```
*Notice: a single-tape decider for $\{0^n1^n : n \ge 0\}$. Each round crosses off one 0 (as $x$) and one 1 (as $y$); $q_3$ checks that only $y$s remain. Missing transitions go to $q_{\text{reject}}$. On `0011` it accepts after two rounds; on `001` it reaches a blank in $q_1$ and rejects.*

## Example and non-example

**Example (a decider).** The machine above halts on every input: each round crosses off two symbols or rejects, so after at most $n/2$ rounds of $O(n)$ moves it stops, using $O(n^2)$ steps. It decides $\{0^n1^n\}$, a language no DFA recognizes. Sipser's $M_1$ for $\{w\#w\}$ ([[L08 Turing Machines#Picture it]]) decides a language that no PDA recognizes either.

**Example (a recognizer that is not a decider).** "On $\langle G, w\rangle$ for a context-free grammar $G$, try all derivations in order of length and accept if one produces $w$" recognizes $A_{\text{CFG}}$ but may run forever on strings that $G$ does not generate. Converting to [[Chomsky Normal Form]] first turns it into a decider.

**Non-example (not a TM).** A "machine" whose step is "if $M$ halts on $w$, go to state $q_1$" is not a TM: that step is not a finite lookup in $\delta$. High-level descriptions are legitimate only when each step is a finite amount of work ([[Church-Turing Thesis]]).

## How it is used

1. **Implementation-level design.** Describe tape layout, markers (crossing off with $x$, dotted symbols), and head sweeps; argue termination with a quantity that increases every round.
2. **Configuration traces.** For formal questions, write the sequence $C_0 \vdash C_1 \vdash \cdots$ and apply the yields rules exactly, including the left-wall case.
3. **Encodings $\langle M\rangle$.** A TM is a finite object, so it can be an input to another TM. This gives the universal machine and every self-referential argument ([[L10 Undecidability and Reductions]], [[The Recursion Theorem]]).
4. **Locality arguments.** The $2\times 3$ window characterization turns "$C_1$ yields $C_2$" into finitely many local checks, used by the [[Computation History Method]] and the [[Cook-Levin Theorem]].
5. **Time and space.** Counting steps and cells defines [[Big-O and Time Complexity]] and [[Space Complexity]].

## Common mistakes

- **"If $w \notin L(M)$, $M$ rejects $w$."** A recognizer may loop instead.
- **Reading the wrong symbol in "yields".** In $ua\,q_i\,bv$ the head reads $b$ (L08 slide 45 misprints this).
- **Falling off the left end.** A left move on cell 0 leaves the head on cell 0; it does not reject.
- **Blanks inside the input.** $\text{␣} \notin \Sigma$, so a blank marks the end of the input.
- **Partial versus total $\delta$.** The slides let $\delta$ be undefined (meaning halt and reject); Sipser makes it total. Both define the same languages, but say which convention you use.

## Where it appears

- [[L08 Turing Machines]] defines TMs, configurations, deciders, and the multitape and nondeterministic variants.
- [[L09 Church-Turing Thesis and Decidability]] encodes machines as strings and switches to high-level descriptions.
- [[L10 Undecidability and Reductions]] runs machines on their own descriptions to prove $A_{\text{TM}}$ undecidable.
- [[L12 The Computation History Method]] turns accepting computations into strings that other devices check.
- [[L13 Time Complexity]] and [[L18 Space Complexity]] measure the resources a TM uses.

## Sources

- Turing, A. M. (1936). On Computable Numbers, with an Application to the Entscheidungsproblem. [link](https://doi.org/10.1112/plms/s2-42.1.230)
- Post, E. L. (1936). Finite Combinatory Processes, Formulation 1. [link](https://doi.org/10.2307/2269031)
- De Mol, L. (2018). Turing Machines. *Stanford Encyclopedia of Philosophy*. [link](https://plato.stanford.edu/entries/turing-machine/)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §3.1. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[L08 Turing Machines]]
- [[Turing Machine Variants]]
- [[Church-Turing Thesis]]
- [[Decidable and Recognizable Languages]]
- [[Pushdown Automata]]
- [[Deterministic Finite Automata]]
- [[What Is a Computation]]
- [[Lab Hub]]
- [[Misconception Catalog]]
