---
type: "concept"
title: "Decidable and Recognizable Languages"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "3.1, 3.2, 4.1, 4.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L09 Church-Turing Thesis and Decidability]]"
  - "[[L10 Undecidability and Reductions]]"
  - "[[Turing Machines]]"
  - "[[Diagonalization and the Halting Problem]]"
  - "[[Mapping Reducibility]]"
  - "[[Church-Turing Thesis]]"
source_urls:
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://doi.org/10.1090/S0002-9904-1944-08111-1"
  - "https://doi.org/10.1147/rd.32.0114"
  - "http://eudml.org/doc/144383"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=dec-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=decidability"
---

# Decidable and Recognizable Languages

A language is **decidable** if some Turing machine always halts and answers correctly, and **Turing-recognizable** if some machine accepts exactly its members but may run forever on non-members. Recognizable means "yes-answers can be confirmed in finite time"; co-recognizable means "no-answers can"; **decidable means both** (Theorem 4.22). These three notions, together with the fact that most languages are none of them, organize all of computability theory.

> [!definition] Definitions 3.5 and 3.6 (Sipser), co-recognizability (Sipser §4.2)
> $A$ is **Turing-recognizable** (recursively enumerable, r.e.) if $A = L(M)$ for some TM $M$. $A$ is **decidable** (recursive) if $A = L(M)$ for some **decider** $M$, a TM that halts on every input. $A$ is **co-Turing-recognizable** if $\overline{A}$ is Turing-recognizable.
> **Theorem 3.21:** $A$ is recognizable iff some enumerator prints exactly the strings of $A$.
> **Theorem 4.22:** $A$ is decidable iff $A$ is recognizable and co-recognizable.

## Intuition

- **A one-sided versus a two-sided oracle.** A recognizer is a search that announces success when it finds a witness; if there is none, it may search forever. A decider must also announce failure.
- **Two searches make a decision.** If one search finds witnesses for "$w \in A$" and another for "$w \notin A$", run them alternately: exactly one succeeds, so the combination always halts (Theorem 4.22).
- **Dovetailing.** To list or search over infinitely many candidates, each of which may run forever, give every candidate a growing but finite budget: stage $i$ runs candidates $1, \dots, i$ for $i$ steps.
- **Countably many machines, uncountably many languages.** So most languages are not recognizable at all ([[Diagonalization and the Halting Problem]]).

## Picture

![[L09-decidability-landscape.svg]]
*Notice: decidable sits strictly inside recognizable ($A_{\text{TM}}$ is in the gap), $\overline{A_{\text{TM}}}$ and $E_{\text{TM}}$ sit outside recognizable, and the whole recognizable class is a measure-zero speck of $\mathcal{P}(\Sigma^*)$.*

```mermaid
flowchart LR
    RE["Recognizable, not decidable<br/>A_TM, HALT_TM, Hilbert's D"] <-->|complement| CORE["Co-recognizable, not decidable<br/>co-A_TM, E_TM"]
    DEC["Decidable = recognizable ∩ co-recognizable<br/>A_DFA, E_DFA, EQ_DFA, A_CFG, E_CFG"] -->|complement| DEC
    NEI["Neither<br/>REGULAR_TM, EQ_TM, FINITE_TM"] -->|complement| NEI
```
*Notice: complementing swaps "recognizable only" and "co-recognizable only", fixes the decidable class, and fixes "neither".*

## Example and non-example

**Example (decidable).** $E_{\text{CFG}} = \{\langle G\rangle : L(G) = \emptyset\}$: mark terminals, propagate marks bottom-up to variables, accept iff the start variable stays unmarked. Always halts after at most $|V|$ rounds (Theorem 4.8).

**Example (recognizable, not decidable).** $A_{\text{TM}}$: the universal machine recognizes it by simulation; the diagonal argument shows no decider exists (Theorem 4.11). So its complement is not recognizable (Corollary 4.23).

**Non-example (not recognizable).** $E_{\text{TM}} = \{\langle M\rangle : L(M) = \emptyset\}$. Its complement, "$M$ accepts something", is recognizable by dovetailing, but $\overline{A_{\text{TM}}} \le_m E_{\text{TM}}$ shows $E_{\text{TM}}$ itself is not ([[Mapping Reducibility]]).

**Closure properties** (Sipser Exercises 3.15 and 3.16 and Corollary 4.23):

| Operation | Decidable | Recognizable |
|---|---|---|
| Union, intersection | closed | closed (run both, in parallel for union) |
| Concatenation, star | closed (try all splits) | closed (guess splits nondeterministically, or dovetail) |
| Complement | closed (swap answers) | **not closed** ($A_{\text{TM}}$ versus $\overline{A_{\text{TM}}}$) |

## How it is used

1. **Proving decidability.** Give a high-level algorithm, argue every step is finite, and give a measure that guarantees termination (number of marked states, derivation length bound $2n - 1$ in CNF, and so on).
2. **Proving recognizability.** Describe a search for a finite witness; use dovetailing when the search ranges over infinitely many runs that may not halt.
3. **Proving undecidability or non-recognizability.** Reduce from $A_{\text{TM}}$ or $\overline{A_{\text{TM}}}$ ([[Reducibility]], [[Mapping Reducibility]]), or diagonalize directly.
4. **Classifying a language completely.** Settle four questions: recognizable? co-recognizable? Then decidable iff both (Theorem 4.22). Recognizable but undecidable implies the complement is not recognizable.
5. **Non-constructive existence.** Decidability asks whether a decider exists, not whether we can name it: $\{0\}$-or-$\{1\}$ depending on an unknown fact is decidable (L09 slide 16).

## Common mistakes

- **"Undecidable means not recognizable."** $A_{\text{TM}}$ is both undecidable and recognizable.
- **"A recognizer rejects non-members."** It may loop on them.
- **Confusing the lecture's definition with Theorem 4.22.** L08 slide 6 phrases decidability as "recognizers for $A$ and $\overline{A}$"; Sipser defines it with one decider and proves the equivalence.
- **Running searches sequentially.** "Run $M$ on $s_1$, then on $s_2$, …" fails if $M$ loops on $s_1$; dovetail instead.
- **"Each language is countable, so the set of languages is countable."** Each language is a countable set of strings, but there are uncountably many languages.

## Where it appears

- [[L08 Turing Machines]] defines recognizers and deciders (slide 6).
- [[L09 Church-Turing Thesis and Decidability]] gives the decidable problems for DFAs and CFGs, enumerators, and the counting argument.
- [[L10 Undecidability and Reductions]] proves Theorem 4.22, $A_{\text{TM}}$ undecidable, and classifies $HALT_{\text{TM}}$, $E_{\text{TM}}$, $REGULAR_{\text{TM}}$, $EQ_{\text{TM}}$.
- [[L12 The Computation History Method]] adds $E_{\text{LBA}}$, $ALL_{\text{CFG}}$ and PCP to the undecidable list, while $A_{\text{LBA}}$ stays decidable.
- [[L13 Time Complexity]] refines "decidable" into time classes.

## Sources

- Turing, A. M. (1936). On Computable Numbers, with an Application to the Entscheidungsproblem. [link](https://doi.org/10.1112/plms/s2-42.1.230)
- Post, E. L. (1944). Recursively Enumerable Sets of Positive Integers and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9904-1944-08111-1)
- Rabin, M. O., and Scott, D. (1959). Finite Automata and Their Decision Problems. [link](https://doi.org/10.1147/rd.32.0114)
- Cantor, G. (1891). Ueber eine elementare Frage der Mannigfaltigkeitslehre. [link](http://eudml.org/doc/144383)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §3.1, §3.2, §4.1, §4.2. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[Turing Machines]]
- [[Church-Turing Thesis]]
- [[Diagonalization and the Halting Problem]]
- [[Reducibility]]
- [[Mapping Reducibility]]
- [[Rice's Theorem]]
- [[PS3 Problem 4 Coaching]]
- [[PS3 Problem 5 Coaching]]
- [[Complexity Class Zoo]]
