---
type: "concept"
title: "Linear Bounded Automata"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "5.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L12 The Computation History Method]]"
  - "[[Computation History Method]]"
  - "[[Turing Machines]]"
  - "[[Space Complexity]]"
  - "[[Savitch's Theorem]]"
source_urls:
  - "http://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1016/s0019-9958(63)90169-4"
  - "https://doi.org/10.1016/S0019-9958(64)90120-2"
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1007/BF00299636"
---

# Linear Bounded Automata

**A linear bounded automaton (LBA) is a Turing machine that must do all its work inside the cells that hold its input.** This one restriction makes the acceptance problem decidable (finitely many configurations, so loops can be detected), yet leaves the emptiness problem undecidable (the input can be an arbitrarily long computation history of an unrestricted TM). Nondeterministic LBAs recognize exactly the context-sensitive languages, which is the class $\text{NSPACE}(n)$.

> [!definition] Definition 5.6 (Sipser): Linear bounded automaton
> An LBA is a one-tape TM whose head is not allowed to move off the portion of the tape containing the input; an attempt to move past either end leaves the head where it is. (Slide 28 spells it "linearly bounded"; it notes "Tape size adjusts to length of input".) Using $c\,|w|$ cells gives no extra power, since $c$ symbols fit in one cell of alphabet $\Gamma^c$.
>
> - **Lemma 5.8:** with $q$ states and $g$ tape symbols there are exactly $q\cdot n\cdot g^n$ configurations on a length-$n$ tape.
> - **Theorem 5.9:** $A_{\text{LBA}} = \{\langle B, w\rangle : B \text{ accepts } w\}$ is decidable.
> - **Theorem 5.10:** $E_{\text{LBA}} = \{\langle B\rangle : L(B) = \emptyset\}$ is undecidable.

## Intuition

An LBA is a computer with a fixed-size disk: as big as the problem you hand it, no bigger. For a **fixed** input, it is a finite-state system, just a very large one ($qng^n$ states), so watching it long enough reveals whether it loops. But the family of all inputs is unbounded, and a long enough input can carry an entire accepting history of any Turing machine, which an LBA can audit in place by marking symbols with dotted copies. Fixed input: decidable. All inputs: undecidable.

## Picture

```mermaid
flowchart LR
  subgraph A["A_LBA: input w is fixed"]
    A1["n = length of w"] --> A2["at most q·n·g^n configurations"]
    A2 --> A3["simulate that many steps; still running means looping"]
    A3 --> A4["decidable"]
  end
  subgraph E["E_LBA: every input length allowed"]
    E1["input x may be a whole history C1, C2, ... of any TM"] --> E2["B(M,w) checks x in place"]
    E2 --> E3["L(B) nonempty iff M accepts w"]
    E3 --> E4["undecidable"]
  end
```
*Same machine model, different quantifier: one input versus some input.*

## Example and non-example

**Example: $\{a^nb^nc^n : n \ge 0\}$.** An LBA first checks in one sweep that the input lies in $a^*b^*c^*$, then sweeps repeatedly, crossing off one `a`, one `b` and one `c` per sweep (replacing each with `X`). It rejects if one letter runs out before the others and accepts when all three run out together. It never leaves the input and uses only the tape alphabet $\{a, b, c, X\}$. This language is not context-free, so LBAs are strictly stronger than PDAs.

**Non-example: "copy the input to the right, then compare".** A machine that turns $w$ into $w\#w$ needs $|w| + 1$ cells beyond its input. As literally written it is not an LBA, though the same check can be redone in place with a two-track alphabet. LBAs are about *where* the head may go, not which algorithm you like.

**Subtle case: an LBA auditing an unbounded machine.** The history verifier $B_{M,w}$ is an LBA even though $M$ is not: $B_{M,w}$'s input already contains every configuration of $M$.

## How it is used

- **Decidability by configuration counting.** Any question about one fixed input of a space-bounded machine is decided by simulating for (number of configurations) steps. This becomes $\text{SPACE}(f(n)) \subseteq \text{TIME}(2^{O(f(n))})$ in [[Space Complexity]].
- **Undecidability by history verification.** $A_{\text{TM}} \le_m \overline{E_{\text{LBA}}}$; variants give $\text{INFINITE}_{\text{LBA}}$ and $\text{ALL}_{\text{LBA}}$ undecidable (see [[L12 The Computation History Method#Practice problems]]).
- **Complementing safely.** Swap accept and reject only for an LBA known to halt on every input (such as $B_{M,w}$), or after adding a $qng^n$ step counter.
- **Chomsky hierarchy.** Kuroda (1964): nondeterministic LBAs = context-sensitive languages = $\text{NSPACE}(n)$. Landweber (1963): deterministic LBAs accept only context-sensitive languages.
- **The LBA problems.** (1) Is $\text{DSPACE}(n) = \text{NSPACE}(n)$? **Open.** (2) Are context-sensitive languages closed under complement? **Yes**, by Immerman and Szelepcsényi (1988). [[Savitch's Theorem]] gives $\text{NSPACE}(n) \subseteq \text{SPACE}(n^2)$, which does not settle (1).

## Common mistakes

- "LBAs are as weak as DFAs." Two-way read-only automata are regular (Rabin and Scott 1959), but an LBA can **write**, and that makes it far stronger.
- "$A_{\text{LBA}}$ is decidable, so $E_{\text{LBA}}$ is too." The configuration bound depends on the input length, which $E_{\text{LBA}}$ does not fix.
- "An LBA always halts." It can loop on a fixed input; the decider for $A_{\text{LBA}}$ detects that, the LBA itself does not.
- "Savitch shows deterministic and nondeterministic LBAs are equal." It shows only a quadratic simulation; the first LBA problem is open.
- Forgetting the empty input: use a one-cell tape holding a blank, so $n = 1$ in the configuration count.

## Where it appears

- [[L12 The Computation History Method]]: slides 28 and 29, Theorems 5.9 and 5.10.
- [[L18 Space Complexity]]: LBAs are linear-space machines; configuration counting reappears for every $f(n)$.
- [[Computation History Method]]: the LBA is the cleanest history verifier.
- Background: [[Turing Machines]], [[Turing Machine Variants]], [[Decidable and Recognizable Languages]].

## Sources

- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §5.1 (Definition 5.6, Lemma 5.8, Theorems 5.9, 5.10). [link](http://math.mit.edu/~sipser/book.html)
- Rabin, M. O. and Scott, D. (1959). Finite Automata and Their Decision Problems. [link](https://doi.org/10.1147/rd.32.0114)
- Landweber, P. S. (1963). Three Theorems on Phrase Structure Grammars of Type 1. [link](https://doi.org/10.1016/s0019-9958(63)90169-4)
- Kuroda, S.-Y. (1964). Classes of Languages and Linear-Bounded Automata. [link](https://doi.org/10.1016/S0019-9958(64)90120-2)
- Immerman, N. (1988). Nondeterministic Space is Closed under Complementation. [link](https://doi.org/10.1137/0217058)
- Szelepcsényi, R. (1988). The Method of Forced Enumeration for Nondeterministic Automata. [link](https://doi.org/10.1007/BF00299636)

## Related

- [[L12 The Computation History Method]]
- [[Computation History Method]]
- [[Turing Machines]]
- [[Turing Machine Variants]]
- [[Decidable and Recognizable Languages]]
- [[Space Complexity]]
- [[Savitch's Theorem]]
- [[Complexity Class Zoo]]
