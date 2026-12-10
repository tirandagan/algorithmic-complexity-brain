---
type: "concept"
title: "Church-Turing Thesis"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "3.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L08 Turing Machines]]"
  - "[[L09 Church-Turing Thesis and Decidability]]"
  - "[[Turing Machines]]"
  - "[[Turing Machine Variants]]"
  - "[[What Is a Computation]]"
  - "[[Decidable and Recognizable Languages]]"
source_urls:
  - "https://doi.org/10.2307/2371045"
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://doi.org/10.2307/2268280"
  - "https://doi.org/10.2307/2269031"
  - "https://doi.org/10.1137/S0097539796300921"
  - "https://plato.stanford.edu/entries/church-turing/"
  - "https://www-math.mit.edu/~sipser/book.html"
---

# Church-Turing Thesis

The **Church-Turing thesis** says that the informal notion of an *algorithm* (a procedure that does a finite amount of work per step) coincides with the formal notion of computation by a Turing machine. It is a claim linking an intuitive idea to a mathematical definition, so it cannot be proved; it is supported by the fact that every model proposed since 1936 turned out to compute exactly the same functions. In this course it has one practical consequence: from L09 onward, algorithms may be described in English, as long as each step is finite work.

> [!definition] The thesis (Sipser §3.3; L08 slides 61 and 62, L09 slide 1)
> **Intuitive notion of algorithm = Turing machine algorithm.** Equivalently: every computational process that can be described in a reasonable model with a finite amount of work per step can be implemented on a Turing machine. The lecture's slogan: *Algorithm ≡ Program ≡ Turing Machine*, with Java, C++, Python, Lisp and quantum computers all equivalent in what they can compute.
> Proved facts behind it: $\lambda$-definable = Turing-computable ([Turing 1937](https://doi.org/10.2307/2268280)) = general recursive, and multitape, nondeterministic, register and counter models all compute the same functions.

## Intuition

- **Turing's argument is about people, not machines.** He analysed what a human computer with pencil and paper can do in one step and showed a TM can do the same ([Turing 1936](https://doi.org/10.1112/plms/s2-42.1.230)). That conceptual analysis, more than Church's definition, is what persuaded Gödel ([SEP](https://plato.stanford.edu/entries/church-turing/)).
- **Convergence is the evidence.** Church's $\lambda$-calculus ([Church 1936](https://doi.org/10.2307/2371045)), Turing's machines, Post's worker ([Post 1936](https://doi.org/10.2307/2269031)), Gödel-Herbrand recursive functions and every later model give the same class. Independent definitions that agree suggest they have captured something real.
- **It is about what, not how fast.** The thesis says nothing about efficiency. The *extended* (complexity-theoretic) thesis, "every reasonable model can be simulated with polynomial overhead", is a different and much shakier claim.

## Picture

```mermaid
flowchart LR
    I["Informal: an algorithm<br/>(finite work per step)"] -.->|"thesis: not provable"| TM["Turing machines"]
    L["λ-calculus (Church 1936)"] <-->|"theorem (Turing 1937)"| TM
    R["General recursive functions"] <-->|theorem| TM
    P["Post's worker (1936)"] <-->|theorem| TM
    V["Multitape, NTM, RAM,<br/>2-stack, quantum TM"] <-->|theorems| TM
```
*Notice the one dashed arrow: everything else is a theorem. The thesis is the single bridge from intuition to mathematics, and it is what licenses high-level descriptions.*

![[L08-tm-hierarchy-and-packing.svg]]
*Notice the plateau on the right of panel 1: once a model can revisit unbounded memory, adding features changes speed only.*

## Example and non-example

**Example (a legitimate high-level description).** "On $\langle A\rangle$, mark the start state of the DFA $A$; repeatedly mark states reachable from marked states; accept if no accept state is marked." Every step is a finite operation on a finite object, so by the thesis a TM implements it ([[L09 Church-Turing Thesis and Decidability]]).

**Non-example (not an algorithm).** "On $\langle M, w\rangle$, determine whether $M$ halts on $w$; if so, accept." "Determine whether $M$ halts" is not a finite amount of work; it is exactly the problem shown undecidable in [[L10 Undecidability and Reductions]]. The thesis does not let you assume such a step.

**Non-example (beyond the thesis's scope).** Hypothetical "hypercomputers" that complete infinitely many steps in finite time are not step-by-step processes that reach their answer after finitely many steps of finite work, so they are not counterexamples to the thesis as stated in this course.

## How it is used

1. **High-level proofs.** Describe a decider or recognizer in English; check that each step is finite and that loops terminate (or say explicitly that they may not, for recognizers).
2. **Model independence.** Decidability results proved for TMs hold for any programming language, so "no algorithm exists" is a statement about all software.
3. **Proving impossibility.** Because "algorithm" now has a definition, one can prove that no algorithm exists: the *Entscheidungsproblem*, $A_{\text{TM}}$, Hilbert's tenth problem.
4. **Careful with complexity.** For running times, use the specific model (single-tape, multitape) and the simulation overheads from [[Turing Machine Variants]]; the thesis alone does not give them.

## Common mistakes

- **"We proved the Church-Turing thesis."** We proved equivalences between formal models. The thesis relates them to an informal notion and remains a thesis.
- **"Quantum computers refute the thesis."** Quantum TMs decide exactly the same languages ([Bernstein and Vazirani 1997](https://doi.org/10.1137/S0097539796300921)). What they may challenge is the *extended* thesis about polynomial-time simulation: factoring has a polynomial-time quantum algorithm (Shor 1994) and is not known to be in P.
- **"Equivalent means equally efficient."** The known NTM-to-DTM simulation takes exponential time; whether polynomial-time nondeterministic machines can be simulated deterministically in polynomial time is [[P versus NP]], an open problem.
- **"Any English description is fine."** Each step must be finite work; "check all infinitely many inputs" is not a step.

## Where it appears

- [[L08 Turing Machines]] closes with the thesis after proving multitape and nondeterministic equivalence.
- [[L09 Church-Turing Thesis and Decidability]] uses it to justify the three levels of description and all later high-level proofs.
- [[L10 Undecidability and Reductions]] relies on it to read "undecidable" as "no algorithm, in any language".
- [[L13 Time Complexity]] contrasts it with the model dependence of running time.

## Sources

- Church, A. (1936). An Unsolvable Problem of Elementary Number Theory. [link](https://doi.org/10.2307/2371045)
- Turing, A. M. (1936). On Computable Numbers, with an Application to the Entscheidungsproblem. [link](https://doi.org/10.1112/plms/s2-42.1.230)
- Turing, A. M. (1937). Computability and λ-Definability. [link](https://doi.org/10.2307/2268280)
- Post, E. L. (1936). Finite Combinatory Processes, Formulation 1. [link](https://doi.org/10.2307/2269031)
- Bernstein, E., and Vazirani, U. (1997). Quantum Complexity Theory. [link](https://doi.org/10.1137/S0097539796300921)
- Copeland, B. J. (2020). The Church-Turing Thesis. *Stanford Encyclopedia of Philosophy*. [link](https://plato.stanford.edu/entries/church-turing/)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §3.3. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[What Is a Computation]]
- [[Turing Machines]]
- [[Turing Machine Variants]]
- [[L08 Turing Machines]]
- [[L09 Church-Turing Thesis and Decidability]]
- [[Decidable and Recognizable Languages]]
- [[P versus NP]]
- [[Course Map]]
