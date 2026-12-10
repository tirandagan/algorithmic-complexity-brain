---
type: "concept"
title: "Diagonalization and the Halting Problem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "4.2, 5.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L09 Church-Turing Thesis and Decidability]]"
  - "[[L10 Undecidability and Reductions]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[Reducibility]]"
  - "[[The Recursion Theorem]]"
  - "[[Space Complexity]]"
source_urls:
  - "http://eudml.org/doc/144383"
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://doi.org/10.1007/bf01700692"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=dec-halting"
  - "https://computation-theory-app.vercel.app/learn?topic=dec-reduction"
---

# Diagonalization and the Halting Problem

**Diagonalization** builds an object that differs from every member of a list in at least one designated place, namely its own row's diagonal entry. Cantor used it to show that no list contains every set of natural numbers; Turing used the same move to show that no Turing machine decides whether an arbitrary machine accepts (or halts on) an input. The halting-style problems $A_{\text{TM}}$ and $HALT_{\text{TM}}$ are the first undecidable languages, and every later undecidability proof in the course reduces from one of them.

> [!definition] The diagonal languages (Sipser §4.2, §5.1)
> $A_{\text{TM}} = \{\langle M, w\rangle : M \text{ accepts } w\}$ and $HALT_{\text{TM}} = \{\langle M, w\rangle : M \text{ halts on } w\}$.
> **Cantor's theorem** (1891): for every set $S$ and every $f : S \to \mathcal{P}(S)$, the set $X = \{x : x \notin f(x)\}$ is not in the range of $f$.
> **Theorem 4.11:** $A_{\text{TM}}$ is undecidable. **Corollary 4.23:** $\overline{A_{\text{TM}}}$ is not Turing-recognizable. **Theorem 5.1:** $HALT_{\text{TM}}$ is undecidable. Both $A_{\text{TM}}$ and $HALT_{\text{TM}}$ are recognizable, by simulation.

## Intuition

- **Disagree on the diagonal.** List the candidates as rows and the inputs as columns. A new row that flips every diagonal entry differs from row $i$ in column $i$, so it is not in the list.
- **Self-application.** For machines, rows and columns are both indexed by machines: entry $(i, j)$ says whether $M_i$ accepts $\langle M_j\rangle$. The flipped diagonal is the behavior of $D$: "on $\langle M\rangle$, do the opposite of what $M$ does on $\langle M\rangle$". $D$ would be a TM if a decider $H$ existed, and its own row would then contradict itself at $(D, \langle D\rangle)$.
- **The Wizard of Sch(t)ick (L10 slides 7 to 10).** A wizard claims to predict, for any men $M$ and $W$, whether $M$ shaves $W$. David asks the wizard about himself and does the opposite. The wizard is a fraud: no total predictor survives a contrarian who can consult it.
- **Why recognizers survive.** If $H$ may loop, so may $D$; "$D$ never answers on $\langle D\rangle$" contradicts nothing. Diagonalization kills *deciders*, not recognizers, which is consistent with $A_{\text{TM}}$ being recognizable (by the universal machine).

## Picture

![[L10-diagonal-paradox-and-reduction-compass.svg]]
*Notice: $D$'s row is the flipped diagonal (reject, reject, accept, …), so the cell $(D, \langle D\rangle)$ can hold neither answer.*

```mermaid
flowchart LR
    H["Assume H decides A_TM"] --> D["Build D on ⟨M⟩:<br/>run H on ⟨M, ⟨M⟩⟩,<br/>output the opposite"]
    D --> Q["Run D on ⟨D⟩"]
    Q -->|"D accepts ⇒ H rejected ⇒ D does not accept"| X["Contradiction"]
    Q -->|"D rejects ⇒ H accepted ⇒ D accepts"| X
    X --> C["No decider H exists"]
```
*Notice: the argument needs $H$ to halt on $\langle D, \langle D\rangle\rangle$; with a recognizer in place of $H$ the third box could just loop.*

## Example and non-example

**Example (Cantor, L09 slide 28).** Given a list $L_0, L_1, \dots$ of languages as bit sequences with diagonal $0, 1, 1, 0, 0, 0, 0, \dots$, the flipped sequence $C = 1001111\ldots$ differs from every $L_i$ at position $i$. Hence $\mathcal{P}(\Sigma^*)$ is uncountable, while there are only countably many TMs: some language has no recognizer (Corollary 4.18).

**Example (an uncomputable total function).** List all TMs $M_0, M_1, \dots$ and let $g(n) = M_n(n) + 1$ when $M_n$ halts on $n$ with a number as output, else $0$. No TM computes $g$: it would differ from itself at its own index ([[L09 Church-Turing Thesis and Decidability#Practice problems]], Problem 9.5).

**Non-example (diagonalizing against recognizers).** "Let $D$ run $U$ on $\langle M, \langle M\rangle\rangle$ and flip" does not give a contradiction: on $\langle D\rangle$, $D$ simply loops. The same pattern appears in the [[L11 The Recursion Theorem]] exam trap about recognizers.

## How it is used

1. **The base of all reductions.** Prove one language undecidable by diagonalization, then reduce it to others ([[Reducibility]]). $A_{\text{TM}} \le HALT_{\text{TM}}$ is the first step (Theorem 5.1).
2. **Non-recognizability via Theorem 4.22.** Recognizable plus undecidable implies the complement is not recognizable, which gives $\overline{A_{\text{TM}}}$ and $\overline{HALT_{\text{TM}}}$.
3. **Template for direct diagonal proofs.** Enumerate the candidates; define an object that consults candidate $i$ on input $i$ and does something different; check that the object is itself a legal candidate (or is not, which is the point).
4. **Self-reference without a table.** [[The Recursion Theorem]] lets a machine obtain its own description directly, giving three-line versions of the same proofs.
5. **Hierarchy theorems.** Diagonalizing against all machines that run within a resource bound shows that more time or space decides more languages ([[L18 Space Complexity]]).

## Common mistakes

- **Forgetting that $H$ must halt.** The contradiction depends on $H$ answering on $\langle D, \langle D\rangle\rangle$.
- **Writing $H(M, \langle M\rangle)$.** The input is the encoded pair $\langle M, \langle M\rangle\rangle$ (L10 slide 5 drops the brackets).
- **"The halting problem is not recognizable."** $HALT_{\text{TM}}$ is recognizable; its complement is not.
- **Thinking diagonalization proves non-recognizability directly.** For $\overline{A_{\text{TM}}}$ it is diagonalization plus Theorem 4.22 (or the two-enumerator argument of L10 slide 6).
- **Attributing "halting problem" to Turing's 1936 paper.** Turing proved undecidability of circle-freeness and of "ever prints 0"; the name and the modern form come from Martin Davis (1958).

## Where it appears

- [[L09 Church-Turing Thesis and Decidability]]: Cantor's theorem and the countability of TMs.
- [[L10 Undecidability and Reductions]]: Theorem 4.11, Corollary 4.23, the Wizard analogy, $HALT_{\text{TM}}$.
- [[L11 The Recursion Theorem]]: the self-referential re-proof of Theorem 4.11.
- [[L18 Space Complexity]]: diagonalization inside the hierarchy theorems.

## Sources

- Cantor, G. (1891). Ueber eine elementare Frage der Mannigfaltigkeitslehre. [link](http://eudml.org/doc/144383)
- Gödel, K. (1931). Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I. [link](https://doi.org/10.1007/bf01700692)
- Turing, A. M. (1936). On Computable Numbers, with an Application to the Entscheidungsproblem. [link](https://doi.org/10.1112/plms/s2-42.1.230)
- O'Connor, J. J., and Robertson, E. F. Georg Cantor. MacTutor. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §4.2, §5.1. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[Decidable and Recognizable Languages]]
- [[Reducibility]]
- [[Mapping Reducibility]]
- [[The Recursion Theorem]]
- [[Rice's Theorem]]
- [[L10 Undecidability and Reductions]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
