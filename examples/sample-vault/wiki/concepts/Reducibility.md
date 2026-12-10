---
type: "concept"
title: "Reducibility"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "5.1, 6.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L10 Undecidability and Reductions]]"
  - "[[Mapping Reducibility]]"
  - "[[Diagonalization and the Halting Problem]]"
  - "[[Rice's Theorem]]"
  - "[[Polynomial-Time Reductions]]"
  - "[[Computation History Method]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9904-1944-08111-1"
  - "https://doi.org/10.1090/S0002-9947-1953-0053041-6"
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=reducibility"
  - "https://computation-theory-app.vercel.app/learn?topic=dec-reduction"
---

# Reducibility

$A$ **reduces to** $B$ ($A \le B$) when a solver for $B$ can be used to build a solver for $A$. Then $B$ is at least as hard as $A$: if $B$ is decidable so is $A$, and **if $A$ is undecidable so is $B$**. Reductions let us prove new problems undecidable without a fresh diagonal argument each time; we diagonalize once, for $A_{\text{TM}}$, and reduce **from** it. The single most important habit is to point the reduction the right way.

> [!definition] Reducibility (L10 slide 14; Sipser §5.1, made precise as Turing reducibility in §6.3)
> $A \le B$ if a TM that decides $B$ can be used as a subroutine to construct a TM that decides $A$. The constructed machine may call the $B$-decider any number of times and may post-process the answers, including negating them.
> **Use:** if $A \le B$ and $B$ is decidable, $A$ is decidable. Contrapositively, if $A \le B$ and $A$ is undecidable, $B$ is undecidable.

## Intuition

- **Everyday reductions (slides 12 and 13).** Median finding $\le$ sorting, graph connectivity $\le$ breadth-first search, relative primality $\le$ GCD, GCD $\le$ division. "If I can sort, I can find the median."
- **Hardness flows left to right.** $A \le B$ says "$B$ is at least as hard as $A$". To show $B$ is hard, put a known hard problem on the left.
- **The reduction is a compiler.** Given $\langle M, w\rangle$, it **writes** the source code of an auxiliary machine $M_1$. It never runs $M$ on $w$; only the hypothetical decider for $B$ looks at $\langle M_1\rangle$.
- **The auxiliary machine is a switch.** $M_1$ converts the single hidden bit "does $M$ accept $w$?" into a global property of $L(M_1)$ (empty or not, regular or not).

## Picture

![[L10-reduction-switch-anim.svg]]
*Notice: $\langle M_1\rangle$ is the same text in both cases; only the hidden truth about $M$ on $w$ decides whether $L(M_1)$ is $\{0^n1^n\}$ or $\Sigma^*$.*

```mermaid
flowchart LR
    K["Known undecidable A<br/>(usually A_TM)"] -->|"reduce: A ≤ B"| B["New language B"]
    B --> Q{"Is B decidable?"}
    Q -->|"if yes"| CON["then A is decidable:<br/>contradiction"]
    CON --> U["So B is undecidable"]
    W["B ≤ A_TM"] -.->|"proves nothing about hardness"| X["✗"]
```
*Notice the dashed arrow: reducing the new language to $A_{\text{TM}}$ is the classic backwards mistake; every decidable language reduces to $A_{\text{TM}}$.*

## Example and non-example

**Example ($A_{\text{TM}} \le E_{\text{TM}}$, slides 16 and 17).** Assume $R$ decides $E_{\text{TM}}$. On $\langle M, w\rangle$: write $\langle M_1\rangle$ where $M_1$ on $x$ rejects if $x \ne w$ and otherwise runs $M$ on $w$, accepting if it accepts. Run $R(\langle M_1\rangle)$ and output the **opposite**. Since $L(M_1) = \{w\}$ or $\emptyset$ according to whether $M$ accepts $w$, this decides $A_{\text{TM}}$: contradiction.

**Example ($A_{\text{TM}} \le HALT_{\text{TM}}$, slide 15).** Ask the halting decider first; simulate $M$ on $w$ only if it says $M$ halts. Two calls to "subroutines", one decision.

**Non-example (backwards).** "Assume $A_{\text{TM}}$ is decidable; then $X$ is decidable" shows $X \le A_{\text{TM}}$ and says nothing about $X$.

**Non-example (running $M$ inside the reduction).** "On $\langle M, w\rangle$, run $M$ on $w$; if it accepts, output a machine for $\Sigma^*$" is not a reduction: it fails to halt when $M$ loops.

## How it is used

1. **Template for "$B$ is undecidable".** (i) Assume $R$ decides $B$. (ii) Build $S$ that, on $\langle M, w\rangle$, writes $\langle M_1\rangle$ and calls $R$. (iii) Check both cases: $M$ accepts $w$, and $M$ does not. (iv) Conclude $S$ decides $A_{\text{TM}}$.
2. **Choosing $M_1$.** Pick two languages, one with the property and one without (for example $\emptyset$ versus $\Sigma^*$, or $\{0^n1^n\}$ versus $\Sigma^*$), and make $M_1$ switch between them on the hidden bit. This is the slides' TRICK and the core of [[Rice's Theorem]].
3. **Choosing the reduction type.** If you only need undecidability, $\le$ is enough and answer flipping is allowed. If you need **non-recognizability**, use a mapping reduction from $\overline{A_{\text{TM}}}$ ([[Mapping Reducibility]]).
4. **Beyond Turing machines.** In [[L12 The Computation History Method]] the target is a problem about LBAs, CFGs or dominoes, and $M_1$ is replaced by an object that checks computation histories.
5. **Resource-bounded reductions.** Restrict the reduction to polynomial time and the same direction logic defines NP-hardness ([[Polynomial-Time Reductions]]).

## Common mistakes

- **Reversing the direction.** Known-hard goes on the left: $A_{\text{TM}} \le B$.
- **Executing $M(w)$ in the reduction** instead of embedding it in $M_1$.
- **Checking only one case.** The argument needs both "$M$ accepts $w$" and "$M$ does not accept $w$" (the latter includes looping).
- **Using a flipping reduction to claim non-recognizability.** $A_{\text{TM}} \le E_{\text{TM}}$ holds, but it does not show anything about recognizability; only $\le_m$ transfers that.
- **Applying Rice's theorem to non-semantic properties.** Properties of states, steps, or head moves need their own proof.

## Where it appears

- [[L10 Undecidability and Reductions]]: $HALT_{\text{TM}}$, $E_{\text{TM}}$, $REGULAR_{\text{TM}}$, and the TRICK.
- [[L11 The Recursion Theorem]]: an alternative to reductions via self-reference.
- [[L12 The Computation History Method]]: reductions to $E_{\text{LBA}}$, $ALL_{\text{CFG}}$, PCP.
- [[L14 NP and the Cook-Levin Theorem]] and [[L15 NP-Complete Problems]]: polynomial-time reductions.

## Sources

- Turing, A. M. (1936). On Computable Numbers, with an Application to the Entscheidungsproblem. [link](https://doi.org/10.1112/plms/s2-42.1.230)
- Post, E. L. (1944). Recursively Enumerable Sets of Positive Integers and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9904-1944-08111-1)
- Rice, H. G. (1953). Classes of Recursively Enumerable Sets and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9947-1953-0053041-6)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §5.1, §6.3. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[Mapping Reducibility]]
- [[Diagonalization and the Halting Problem]]
- [[Rice's Theorem]]
- [[Computation History Method]]
- [[Polynomial-Time Reductions]]
- [[L10 Undecidability and Reductions]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[PS3 Problem 5 Coaching]]
