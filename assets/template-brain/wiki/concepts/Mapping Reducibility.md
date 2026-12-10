---
type: "concept"
title: "Mapping Reducibility"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "5.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L10 Undecidability and Reductions]]"
  - "[[Reducibility]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[Polynomial-Time Reductions]]"
  - "[[Rice's Theorem]]"
  - "[[PS4 Problem 1 Coaching]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9904-1944-08111-1"
  - "https://doi.org/10.1090/S0002-9947-1953-0053041-6"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=red-mapping"
  - "https://computation-theory-app.vercel.app/learn?topic=reducibility"
---

# Mapping Reducibility

$A \le_m B$ means there is a **computable translation** $f$ that turns every question "is $w \in A$?" into one question "is $f(w) \in B$?" with the **same answer**. Unlike the informal reductions of L10, one query is asked, and its answer is used as is: no negation and no second query. That restriction is what makes $\le_m$ transfer **recognizability** as well as decidability, so mapping reductions from $\overline{A_{\text{TM}}}$ are the standard way to prove a language is not Turing-recognizable. Post introduced the notion in 1944 as *many-one* reducibility ([Post 1944](https://doi.org/10.1090/S0002-9904-1944-08111-1)).

> [!definition] Definitions 5.17 and 5.20 (Sipser)
> $f : \Sigma^* \to \Sigma^*$ is **computable** if some TM, on every input $w$, halts with exactly $f(w)$ on its tape. $A \le_m B$ if there is a computable $f$ such that for **every** $w \in \Sigma^*$:
> $$w \in A \iff f(w) \in B.$$
> **Theorems 5.22 and 5.28:** if $A \le_m B$ and $B$ is decidable (respectively Turing-recognizable), then so is $A$. **Corollaries 5.23 and 5.29:** if $A \le_m B$ and $A$ is undecidable (respectively not recognizable), then so is $B$.

## Intuition

- **A translator, not a consultant.** $f$ is computed in advance, without the $B$-solver. Then the $B$-solver is asked once, and its answer is the answer.
- **Both directions of the biconditional matter.** Yes-instances must land in $B$ and no-instances must land outside $B$, including strings that are not well-formed encodings.
- **Polarity is fixed.** Because nothing gets negated, $A \le_m B$ automatically gives $\overline{A} \le_m \overline{B}$ with the same $f$. This is how you choose what to prove: from $A_{\text{TM}}$ to show "not co-recognizable", from $\overline{A_{\text{TM}}}$ to show "not recognizable".
- **Transitive.** $\le_m$ is transitive, so reductions chain (proving this is [[PS4 Problem 1 Coaching|PS4 Problem 1(a)]]; the proof is left to you).

## Picture

```mermaid
flowchart LR
    W["w"] -->|"computable f (always halts)"| FW["f(w)"]
    FW --> MB{"decider or recognizer<br/>for B"}
    MB -->|"accept"| A1["w ∈ A"]
    MB -->|"reject / loop"| A0["w ∉ A"]
```
*Notice: the composed machine halts whenever $B$'s machine halts, and accepts exactly when $B$'s machine accepts, so decidability and recognizability both travel from $B$ back to $A$.*

```mermaid
flowchart TB
    S1["Goal: B undecidable"] --> R1["show A_TM ≤m B (or A_TM ≤ B)"]
    S2["Goal: B not recognizable"] --> R2["show co-A_TM ≤m B"]
    S3["Goal: B not co-recognizable"] --> R3["show A_TM ≤m B"]
    S4["Goal: B neither"] --> R4["both co-A_TM ≤m B and A_TM ≤m B"]
```
*Notice: a single reduction from $A_{\text{TM}}$ proves two things at once, undecidable and not co-recognizable.*

## Example and non-example

**Example ($A_{\text{TM}} \le_m HALT_{\text{TM}}$, Sipser Example 5.24).** $f(\langle M, w\rangle) = \langle M', w\rangle$ where $M'$ behaves like $M$ but loops instead of rejecting. $M$ accepts $w$ iff $M'$ halts on $w$. Malformed inputs go to a fixed pair outside $HALT_{\text{TM}}$.

**Example ($\overline{A_{\text{TM}}} \le_m E_{\text{TM}}$).** $f(\langle M, w\rangle) = \langle M_1\rangle$ with $M_1$: on $x$, reject if $x \ne w$, else run $M$ on $w$ and accept if it accepts. $L(M_1) = \emptyset$ iff $M$ does not accept $w$. So $E_{\text{TM}}$ is **not recognizable**.

**Non-example ($A_{\text{TM}} \le_m E_{\text{TM}}$ is false).** The slide's reduction $A_{\text{TM}} \le E_{\text{TM}}$ flips the decider's answer, which $\le_m$ forbids. And no other $f$ can work: $A_{\text{TM}} \le_m E_{\text{TM}}$ would give $\overline{A_{\text{TM}}} \le_m \overline{E_{\text{TM}}}$, but $\overline{E_{\text{TM}}}$ is recognizable and $\overline{A_{\text{TM}}}$ is not.

**Non-example (reducing in the wrong direction).** Every decidable $A$ satisfies $A \le_m A_{\text{TM}}$ (map yes-instances to a fixed accepted pair and no-instances to a rejected one), so "$B \le_m A_{\text{TM}}$" shows only that $B$ is recognizable.

## How it is used

1. **Write $f$ as a program generator.** "On input $z$: if $z$ is not of the form $\langle M, w\rangle$, output [fixed string]; otherwise output $\langle M_1\rangle$ where $M_1 = $ …". State why $f$ halts (it only writes text).
2. **Verify both cases.** "$M$ accepts $w$ $\Rightarrow$ $f(z) \in B$" and "$M$ does not accept $w$ (rejects or loops) $\Rightarrow$ $f(z) \notin B$" (or the reverse, for a reduction from $\overline{A_{\text{TM}}}$).
3. **Handle malformed inputs** on the correct side: outside $B$ when reducing from $A_{\text{TM}}$, inside $B$ when reducing from $\overline{A_{\text{TM}}}$.
4. **Use step-bounded simulation for the hard polarity.** To make $L(M_1)$ finite exactly when $M$ accepts $w$, let $M_1$ on $x$ simulate $M$ on $w$ for $|x|$ steps ([[L10 Undecidability and Reductions#Practice problems]], Problem 10.3).
5. **Bound the resources and get complexity theory.** Require $f$ to run in polynomial time and $\le_m$ becomes $\le_P$, the reduction behind NP-completeness ([[Polynomial-Time Reductions]], [[Cook-Levin Theorem]]).

## Common mistakes

- **Flipping the answer** and still calling it $\le_m$.
- **Defining $f$ only on valid encodings.** $f$ must be total on $\Sigma^*$.
- **Letting $f$ run $M$.** Then $f$ is not computable when $M$ loops.
- **Transferring recognizability the wrong way.** From $A \le_m B$ and $B$ recognizable you get $A$ recognizable, not $\overline{A}$ (counterexample: $A_{\text{TM}} \le_m A_{\text{TM}}$).
- **Arguing a one-sided implication.** "$w \in A \Rightarrow f(w) \in B$" alone is not a reduction.

## Where it appears

- [[L10 Undecidability and Reductions]]: Definitions 5.17 and 5.20, Theorems 5.22, 5.28 and 5.30, and the classification of $E_{\text{TM}}$, $REGULAR_{\text{TM}}$, $EQ_{\text{TM}}$.
- [[L11 The Recursion Theorem]]: the slides write $A_{\text{TM}} <_m \overline{E_{\text{TM}}}$ for the same notion.
- [[L12 The Computation History Method]]: mapping reductions from $\overline{A_{\text{TM}}}$ to $E_{\text{LBA}}$ and $ALL_{\text{CFG}}$ (both are co-recognizable, so $A_{\text{TM}} \le_m$ either is impossible), and from $A_{\text{TM}}$ to PCP.
- [[L14 NP and the Cook-Levin Theorem]] and [[L15 NP-Complete Problems]]: the polynomial-time version.

## Sources

- Post, E. L. (1944). Recursively Enumerable Sets of Positive Integers and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9904-1944-08111-1)
- Rice, H. G. (1953). Classes of Recursively Enumerable Sets and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9947-1953-0053041-6)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §5.3. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[Reducibility]]
- [[Decidable and Recognizable Languages]]
- [[Diagonalization and the Halting Problem]]
- [[Polynomial-Time Reductions]]
- [[Rice's Theorem]]
- [[L10 Undecidability and Reductions]]
- [[PS4 Problem 1 Coaching]]
- [[Reduction Atlas]]
- [[Lab Hub]]
