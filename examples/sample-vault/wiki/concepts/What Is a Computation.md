---
type: "concept"
title: "What Is a Computation"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "0.1, 0.2, 1.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L01 Introduction and Deterministic Finite Automata]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Turing Machines]]"
  - "[[Church-Turing Thesis]]"
  - "[[P versus NP]]"
  - "[[Course Map]]"
source_urls:
  - "https://doi.org/10.1007/BF02478259"
  - "https://www.rand.org/pubs/research_memoranda/RM704.html"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=fa-intro"
---

# What Is a Computation

A **computation** is what a machine with a finite description does to an input: it reads the input step by step, changes its internal configuration by fixed local rules, and ends by accepting or rejecting. Because every yes/no question can be phrased as "is this string in the language $A$?", the whole course studies one object, **languages**, under three increasingly powerful lenses: which machines can recognize them (automata), whether any machine can decide them (computability), and how much time or space a machine needs (complexity). CS 601 opens with three puzzles that preview those three lenses.

> [!definition] Languages as decision problems (Sipser §0.2)
> Fix a finite alphabet $\Sigma$. A **language** is a set $A \subseteq \Sigma^*$. A decision problem ("does this graph have a Hamiltonian cycle?") becomes the language of its yes-instances under an encoding $\langle \cdot \rangle$, e.g. $\mathrm{HAMCYCLE} = \{\langle G \rangle : G \text{ has a Hamiltonian cycle}\}$. A machine $M$ **recognizes** $A$ when $L(M) = \{w : M \text{ accepts } w\} = A$.

> [!definition] Computation of a finite automaton (Sipser §1.1)
> For a DFA $M = (Q, \Sigma, \delta, q_0, F)$ and input $w = w_1 \cdots w_n$, the computation is the unique sequence of states $r_0 = q_0$, $r_{i+1} = \delta(r_i, w_{i+1})$. It is accepting iff $r_n \in F$. Later models (PDA, TM) keep this shape, a sequence of configurations linked by a local rule, but enlarge what a configuration may hold.

## Intuition

- **A machine is a finite text.** However large the input, the program that processes it is fixed in advance. Everything interesting in the course comes from the tension between a finite description and unboundedly many inputs.
- **Memory is the dial.** A DFA remembers one of finitely many states; a pushdown automaton adds a stack; a Turing machine has an unbounded read/write tape. Each step up the dial recognizes strictly more languages until the Turing machine, which the [[Church-Turing Thesis]] identifies with "algorithm".
- **Three questions, three parts of the course.** *What is a machine?* (automata, L01 to L07). *What can be computed at all?* (computability, L08 to L12). *What can be computed efficiently?* (complexity, L13 to L19).
- **Verification versus search.** The L01 Hamiltonian-cycle puzzle shows that checking a proposed cycle is easy while finding one seems hard. That asymmetry becomes [[The Class NP]].

## Picture

![[L01-dfa-trace-anim.svg]]
*Notice: the head only moves right and the machine's entire memory is the highlighted state; that is a complete computation of a finite automaton.*

```mermaid
flowchart LR
    Q1["What is a machine?"] --> A["Automata: DFA, NFA, PDA (L01-L07)"]
    Q2["What can be computed?"] --> C["Computability: TMs, undecidability (L08-L12)"]
    Q3["What can be computed efficiently?"] --> X["Complexity: P, NP, PSPACE (L13-L19)"]
    A --> C --> X
    P1["Puzzle: Hamiltonian cycle"] -.-> X
    P2["Puzzle: chess win"] -.-> X
    P3["Puzzle: matching dominoes"] -.-> C
```
*Notice: each L01 puzzle points to the part of the course where it becomes a theorem: NP-completeness, PSPACE-completeness, undecidability of PCP.*

## Example and non-example

**Example (a computation with a short certificate).** On the L01 slide, an 11-vertex graph with 5 blue and 6 red vertices has the Hamiltonian cycle $1\text{-}2\text{-}3\text{-}\cdots\text{-}10\text{-}11\text{-}1$; anyone can check it in linear time. Delete the single red-red edge $(10, 11)$ and the graph becomes bipartite with parts of size 5 and 6. A Hamiltonian cycle in a bipartite graph alternates colors, so it needs equal part sizes; hence there is no cycle. Here the "no" answer also has a short proof, but that is luck: for general graphs no short certificate of non-Hamiltonicity is known, and whether $\mathrm{NP} = \mathrm{coNP}$ is **open**.

**Example (games).** "Does White have a forced win?" alternates $\exists$ (my move) and $\forall$ (every reply). Alternation is the signature of [[PSPACE-Completeness and TQBF]] and [[Formula Games and Generalized Geography]]. (Generalized $n \times n$ chess without a move limit is known to be even harder, EXPTIME-complete; the slide uses chess for the alternation intuition.)

**Non-example (no computation at all can decide it).** The domino puzzle $\{[\tfrac{b}{ca}], [\tfrac{a}{ab}], [\tfrac{ca}{a}], [\tfrac{abc}{c}]\}$ has the match $[\tfrac{a}{ab}][\tfrac{b}{ca}][\tfrac{ca}{a}][\tfrac{a}{ab}][\tfrac{abc}{c}]$ spelling `abcaaabc` on both rows. But the general question "does a match exist?" is the [[Post Correspondence Problem]], which no algorithm decides. Finding one match by hand is a computation; deciding all instances is not.

## How it is used

1. **Encode, then ask about a language.** To study a problem, write the language of its yes-instances. Every later theorem ("$A_{\mathrm{DFA}}$ is decidable", "$\mathrm{SAT}$ is NP-complete") is a statement about a language.
2. **Fix the model before claiming impossibility.** "Not regular", "not context-free", "undecidable" and "not in P" are four different claims, each relative to a model of computation.
3. **Separate the three resources.** Expressive power (can any machine of this type do it?), time, and space are measured separately. A question can be decidable yet believed infeasible, as for $\mathrm{SAT}$, where $\mathrm{P} \overset{?}{=} \mathrm{NP}$ remains **open** ([[P versus NP]]).

## Common mistakes

- Treating a language as a single string, or confusing $\emptyset$ (no strings) with $\{\epsilon\}$ (one string, the empty one).
- Thinking "hard to solve" means "undecidable". Hamiltonian cycle is decidable by brute force; it is only believed to need super-polynomial time. PCP is undecidable outright.
- Thinking a machine can "look ahead" or rewind its input in the finite-automaton model. A DFA reads each symbol exactly once, left to right.
- Stating that $\mathrm{P} \ne \mathrm{NP}$ has been proved. It is an open problem.

## Where it appears

- [[L01 Introduction and Deterministic Finite Automata]] frames the course with the three puzzles and gives the first formal model.
- [[L08 Turing Machines]] gives the most general model, and [[L09 Church-Turing Thesis and Decidability]] argues it captures every algorithm.
- [[L10 Undecidability and Reductions]] and [[L12 The Computation History Method]] prove that some languages (like PCP) have no decider.
- [[L13 Time Complexity]], [[L14 NP and the Cook-Levin Theorem]] and [[L15 NP-Complete Problems]] turn the Hamiltonian-cycle puzzle into theory.
- [[L18 Space Complexity]] and [[L19 PSPACE-Completeness]] turn the chess puzzle into theory.

## Sources

- McCulloch, W. S., and Pitts, W. (1943). A logical calculus of the ideas immanent in nervous activity. [link](https://doi.org/10.1007/BF02478259)
- Kleene, S. C. (1951). Representation of Events in Nerve Nets and Finite Automata, RAND RM-704. [link](https://www.rand.org/pubs/research_memoranda/RM704.html)
- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. Automata Studies. [link](https://doi.org/10.1515/9781400882618-002)
- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- O'Connor, J. J., and Robertson, E. F. MacTutor biography of Stephen Cole Kleene. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., Ch. 0 and §1.1. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[Deterministic Finite Automata]]
- [[Turing Machines]]
- [[Church-Turing Thesis]]
- [[Decidable and Recognizable Languages]]
- [[The Class P]]
- [[The Class NP]]
- [[P versus NP]]
- [[Post Correspondence Problem]]
- [[PSPACE-Completeness and TQBF]]
- [[Course Map]]
- [[Complexity Class Zoo]]
