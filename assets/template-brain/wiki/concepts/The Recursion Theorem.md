---
type: "concept"
title: "The Recursion Theorem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L11 The Recursion Theorem]]"
  - "[[Rice's Theorem]]"
  - "[[Diagonalization and the Halting Problem]]"
  - "[[Turing Machines]]"
  - "[[PS3 Problem 6 Coaching]]"
source_urls:
  - "https://doi.org/10.2307/2267778"
  - "http://math.mit.edu/~sipser/book.html"
  - "https://archive.org/details/theoryofselfrepr00vonn_0"
  - "https://doi.org/10.1145/358198.358210"
  - "https://plato.stanford.edu/entries/recursive-functions/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=recursion-thm"
  - "https://computation-theory-app.vercel.app/learn?topic=advanced-computability"
---

# The Recursion Theorem

**A Turing machine may begin with the step "obtain your own description $\langle R\rangle$" and then compute with it.** Formally, for any computable $t(s,w)$ there is a machine $R$ with $r(w)=t(\langle R\rangle,w)$. The proof splits $R$ into passive *data* (a copy of the rest of the program) and active *code* that rebuilds the missing piece from that data, so nothing is defined in a circle. Kleene proved it in 1938; in this course it turns undecidability proofs into three-line self-sabotage arguments.

> [!definition] Theorem 6.3 (Sipser): The Recursion Theorem (Kleene 1938)
> Let $T$ be a TM computing $t:\Sigma^*\times\Sigma^*\to\Sigma^*$. There is a TM $R$ computing $r:\Sigma^*\to\Sigma^*$ such that for every $w$,
> $$r(w) = t(\langle R\rangle, w).$$
> The statement also holds for partial $t$: $R$ loops on $w$ exactly when $T$ loops on $(\langle R\rangle, w)$. Companion results: Lemma 6.1 (the printer map $q(w)=\langle P_w\rangle$ is computable), Theorem 6.2 (`SELF` exists), Theorem 6.8 (Fixed-Point Theorem: every computable $f$ has $R$ with $L(R)=L(f(\langle R\rangle))$).

## Intuition

Ask how an English sentence can print itself without the word "this": *Print two copies of the following, the second one in quotes: "Print two copies of the following, the second one in quotes:"*. The quoted half is data; the unquoted half is code that uses the data twice, once as a program to imitate and once as text to quote. A Turing machine does the same thing:

- $A = P'_{\langle BT\rangle}$ just writes the string $\langle BT\rangle$ after the input. It is a printer, built *after* $B$ and $T$ are fixed.
- $B$ reads that string, computes $q'(\langle BT\rangle)=\langle A\rangle$ (the printer for it), glues the pieces into $\langle ABT\rangle=\langle R\rangle$, and hands $(\langle R\rangle, w)$ to $T$.
- $B$ never mentions $A$. The only "loop" happens at run time, when data is turned back into code.

The same architecture is von Neumann's self-reproducing automaton ([von Neumann and Burks 1966](https://archive.org/details/theoryofselfrepr00vonn_0)) and Thompson's self-reinserting compiler Trojan ([Thompson 1984](https://doi.org/10.1145/358198.358210)).

## Picture

![[L11-recursion-theorem.svg]]
*Notice the definition order T, B, A, R has no cycle; self-reference appears only when B turns the data ⟨BT⟩ back into the code ⟨A⟩.*

```mermaid
flowchart LR
  W["tape: w"] -->|"A prints ⟨BT⟩"| W2["w, ⟨BT⟩"]
  W2 -->|"B computes q′(⟨BT⟩) = ⟨A⟩"| W3["⟨ABT⟩ = ⟨R⟩, w"]
  W3 -->|"T runs"| OUT["t(⟨R⟩, w)"]
```
*Read left to right as run time. R is only ever given w; the pair (⟨R⟩, w) is manufactured on the tape.*

## Example and non-example

**Example (Sipser Theorem 6.5): $A_{\text{TM}}$ is undecidable, in three lines.** Suppose $H$ decides $A_{\text{TM}}$. Let $D$ on input $w$: (1) obtain $\langle D\rangle$; (2) run $H$ on $\langle D,w\rangle$; (3) do the opposite of what $H$ says. Since $H$ always halts, $D$ accepts $w$ iff $H$ says it does not, a contradiction.

**Example (Theorem 6.8): a fixed point.** For the computable $f$ that swaps accept and reject states, any machine that loops on every input is a fixed point: both $R$ and $f(\langle R\rangle)$ recognize $\emptyset$.

**Non-example: "a program that edits its own code while running".** The theorem gives a *fixed* $R$ that can print or inspect its description; its transition table never changes.

**Non-example: a syntactic fixed point.** Theorem 6.8 promises equal *languages*, not $\langle R\rangle = f(\langle R\rangle)$. If $f$ adds one unreachable state, no string fixed point exists, yet every $R$ is a behavioral fixed point.

## How it is used

**The self-sabotage template** (every application in [[L11 The Recursion Theorem]]):
1. Assume the object you want to refute exists: a decider $H$, an enumerator, a proof system.
2. Define a machine whose first step is "obtain own description", which the theorem makes legal.
3. Consult the assumed object about *this very machine*. Make sure the call **halts** and, when you need one clean language, that it **does not depend on the input $w$**.
4. Behave so that the object's answer is wrong.

**Applications in the course:** $A_{\text{TM}}$ undecidable (6.5), $\text{REGULAR}_{\text{TM}}$ undecidable (lecture slide 5), $\text{MIN}_{\text{TM}}$ not Turing-recognizable (6.7), the Fixed-Point Theorem (6.8), an explicit true but unprovable sentence (Gödel, §6.2), and Rice's theorem, which is [[PS3 Problem 6 Coaching|PS3 Problem 6]] and is therefore left for you.

**Size and effectiveness.** $\langle R\rangle$ is computable from $\langle T\rangle$, and $|\langle R\rangle| = O(|\langle T\rangle|\log|\langle T\rangle|)$, dominated by the printer $A$ for $\langle BT\rangle$. This matters for [[L11 The Recursion Theorem#Practice problems|Kolmogorov-complexity]] arguments, where the self-referential machine must be short.

**Try it.** [The quine-builder lab](../../labs/quine-builder.html) lets you build `SELF = AB`, step through `R = ABT`, see the naive circular definition fail, and sabotage a mock $\text{REGULAR}_{\text{TM}}$ oracle.

## Common mistakes

> [!trap] "SELF = AB is circular: A needs ⟨B⟩ and B needs ⟨A⟩."
> $B$ is defined first and never refers to $A$. At run time it computes $\langle A\rangle = q(\langle B\rangle)$ from the string $A$ printed.

> [!trap] "The diagonal trick works against a recognizer."
> If $H$ may loop, $D$ may loop, and "D does not accept" is then consistent with $H$'s silence. The template needs $H$ to be a decider.

> [!trap] "The oracle call can depend on the input."
> If $D$ asks about $\langle D, w\rangle$ you get a contradiction on one input $w$, which is fine for $A_{\text{TM}}$. For language properties you usually need $L(D)$ to be one of two clean languages, so ask about $\langle D\rangle$ alone, a question whose answer is the same for every $w$.

> [!trap] "$q(w)$ prints $w$."
> $q(w)$ is the description $\langle P_w\rangle$ of a printer. Only running $P_w$ prints $w$.

## Where it appears

- [[L11 The Recursion Theorem]]: the full development, applications and the Gödel sentence.
- [[L12 The Computation History Method]]: slides 1 to 3 recap `SELF = AB` and `R = ABT` before switching to undecidability for non-TM objects.
- [[PS3 Problem 6 Coaching]]: Rice's theorem via the Recursion Theorem (hint ladder only).
- [[Rice's Theorem]] and [[Diagonalization and the Halting Problem]]: the two proof styles for undecidability side by side.

## Sources

- Kleene, S. C. (1938). On Notation for Ordinal Numbers. *Journal of Symbolic Logic* 3(4). [link](https://doi.org/10.2307/2267778)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §6.1, §6.2. [link](http://math.mit.edu/~sipser/book.html)
- von Neumann, J. and Burks, A. W. (ed.) (1966). *Theory of Self-Reproducing Automata*. [link](https://archive.org/details/theoryofselfrepr00vonn_0)
- Thompson, K. (1984). Reflections on Trusting Trust. *CACM* 27(8). [link](https://doi.org/10.1145/358198.358210)
- Dean, W. (2020). Recursive Functions. *Stanford Encyclopedia of Philosophy*. [link](https://plato.stanford.edu/entries/recursive-functions/)

## Related

- [[L11 The Recursion Theorem]]
- [[Rice's Theorem]]
- [[Diagonalization and the Halting Problem]]
- [[Decidable and Recognizable Languages]]
- [[Turing Machines]]
- [[Mapping Reducibility]]
- [[PS3 Problem 6 Coaching]]
- [[Proof Techniques]]
- [[Lab Hub]]
