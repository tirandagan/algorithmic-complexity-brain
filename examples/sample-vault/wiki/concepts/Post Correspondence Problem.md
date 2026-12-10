---
type: "concept"
title: "Post Correspondence Problem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "5.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L12 The Computation History Method]]"
  - "[[Computation History Method]]"
  - "[[Mapping Reducibility]]"
  - "[[Context-Free Grammars]]"
  - "[[Decidable and Recognizable Languages]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9904-1946-08555-9"
  - "http://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1016/0304-3975(89)90080-7"
  - "https://doi.org/10.4230/LIPIcs.STACS.2015.649"
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=pcp-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=pcp-lab"
---

# Post Correspondence Problem

**The Post Correspondence Problem (PCP) asks whether some sequence of dominoes, repeats allowed, spells the same string on top and bottom; it is undecidable.** It is the standard "napkin-sized" undecidable problem: no machines, just strings. Its proof builds dominoes whose bottom row runs one configuration ahead of the top, so a match exists iff a Turing machine accepts. Because PCP is so plain, it is the usual source for undecidability results about grammars.

> [!definition] Definition (Sipser §5.2; Post 1946): PCP and MPCP
> An instance is a finite collection $P = \left\{\left[\frac{t_1}{b_1}\right], \dots, \left[\frac{t_k}{b_k}\right]\right\}$ of string pairs over an alphabet $\Sigma$. A **match** is a **nonempty** index sequence $i_1, \dots, i_\ell$ (repeats allowed) with
> $$t_{i_1}t_{i_2}\cdots t_{i_\ell} = b_{i_1}b_{i_2}\cdots b_{i_\ell}.$$
> $\text{PCP} = \{\langle P\rangle : P \text{ has a match}\}$. **MPCP** additionally requires $i_1 = 1$.
>
> **Theorem 5.15 (Sipser):** $\text{PCP}$ is undecidable, via $A_{\text{TM}} \le_m \text{MPCP} \le_m \text{PCP}$. It is Turing-recognizable, so its complement is not.

## Intuition

Think of the top row as **chasing** the bottom row. If you lay dominoes left to right, at every moment one row is a prefix of the other (otherwise you have already failed), and the difference is a "lag". In the reduction from $A_{\text{TM}}$, the start domino gives the bottom a lead of one whole configuration $C_1\#$. Every transition and copy domino makes the top re-spell $C_i$ while the bottom writes $C_{i+1}$, so the lead is carried forward but never paid off. Only dominoes that mention $q_{\text{accept}}$ have a longer top than bottom, so the top can catch up only if the machine accepts. Undecidability comes from the unbounded length of the chase.

## Picture

![[L12-computation-history-anim.svg]]

```mermaid
flowchart LR
  T["⟨M, w⟩"] --> P1["MPCP instance P'(M,w): Parts 1 to 6"]
  P1 --> P2["Star trick: pad every symbol with a star"]
  P2 --> P3["PCP instance P(M,w)"]
  P3 --> Q{"match?"}
  Q -->|"yes"| A["M accepts w"]
  Q -->|"no"| R["M does not accept w"]
```
*Both arrows are positive mapping reductions; the oracle's answer is used as is.*

## Example and non-example

**Example (Sipser §5.2).** $\left\{\left[\frac{b}{ca}\right], \left[\frac{a}{ab}\right], \left[\frac{ca}{a}\right], \left[\frac{abc}{c}\right]\right\}$ has the match $\left[\frac{a}{ab}\right]\left[\frac{b}{ca}\right]\left[\frac{ca}{a}\right]\left[\frac{a}{ab}\right]\left[\frac{abc}{c}\right]$, spelling `abcaaabc` on both rows. The lecture's minion puzzle has an 8-domino match spelling `minionsbananas`, and the slide 8 to 23 instance $\left\{\left[\frac{ab}{aba}\right], \left[\frac{aa}{aba}\right], \left[\frac{ba}{aa}\right], \left[\frac{abab}{b}\right]\right\}$ matches with sequence 1, 2, 3, 2, 4, spelling `abaabaaaabab`.

**Non-example (Sipser §5.2).** $\left\{\left[\frac{abc}{ab}\right], \left[\frac{ca}{a}\right], \left[\frac{acc}{ba}\right]\right\}$ has no match: every top is longer than its bottom, so no nonempty sequence can produce equal lengths. A one-line length argument settles this instance, but no algorithm settles every instance.

**Decidable special cases.** Over a unary alphabet PCP is decidable (compare the signs of $|t_i| - |b_i|$; see [[L12 The Computation History Method#Practice problems]]). With $k = 2$ dominoes it is decidable (Ehrenfeucht, Karhumäki and Rozenberg 1982); with $k = 5$ it is undecidable (Neary 2015). **$k = 3$ and $k = 4$ are open.**

## How it is used

1. **The reduction $A_{\text{TM}} \le_m \text{MPCP}$** (Sipser Parts 1 to 6): start domino $\left[\frac{\#}{\#q_0w\#}\right]$; right moves $\left[\frac{qa}{br}\right]$; left moves $\left[\frac{cqa}{rcb}\right]$; copies $\left[\frac{a}{a}\right]$, $\left[\frac{\#}{\#}\right]$, $\left[\frac{\#}{\sqcup\#}\right]$; Pac-Man $\left[\frac{aq_{\text{accept}}}{q_{\text{accept}}}\right]$, $\left[\frac{q_{\text{accept}}a}{q_{\text{accept}}}\right]$; closer $\left[\frac{q_{\text{accept}}\#\#}{\#}\right]$.
2. **The star trick $\text{MPCP} \le_m \text{PCP}$** (Part 7): replace domino 1 by $\left[\frac{\star t_1}{\star b_1\star}\right]$, every domino by $\left[\frac{\star t_i}{b_i\star}\right]$, and add $\left[\frac{\star\diamond}{\diamond}\right]$. Only the first has matching first symbols, so every match starts there.
3. **As a source problem.** Index-tagged grammars $T \to t_iTa_i \mid t_ia_i$ and $B \to b_iBa_i \mid b_ia_i$ give $\text{PCP} \le_m \overline{\text{DISJOINT}_{\text{CFG}}}$ and $\text{PCP} \le_m \text{AMBIG}_{\text{CFG}}$ (the CFG undecidability results go back to Bar-Hillel, Perles and Shamir 1961; ambiguity followed shortly afterwards by the same kind of reduction).
4. **Recognizability.** Enumerate sequences by length and accept on a match: $\text{PCP}$ is recognizable, so $\overline{\text{PCP}}$ is not (else PCP would be decidable).

## Common mistakes

- Allowing the empty sequence: then every instance would match. Matches are nonempty.
- Skipping the star trick: in plain PCP a copy domino $\left[\frac{a}{a}\right]$ is a length-one match even when $M$ rejects.
- Thinking the instance size depends on how long $M$ runs. $P_{M,w}$ has $O(|Q|\cdot|\Gamma|^2)$ dominoes; the *match* is long, the *instance* is small.
- Writing the reduction as $\text{PCP} \le_m A_{\text{TM}}$. That only shows PCP is recognizable.
- Claiming PCP is undecidable "for any fixed number of dominoes". It is decidable for 2 and open for 3 and 4.

## Where it appears

- [[L12 The Computation History Method]]: slides 4 to 27, Theorem 5.15.
- [[Computation History Method]]: the domino version of "the witness is the history".
- Downstream: undecidability of grammar questions in [[Context-Free Grammars]] and [[Reducibility]].
- Background: [[Mapping Reducibility]], [[Decidable and Recognizable Languages]].

## Sources

- Post, E. L. (1946). A Variant of a Recursively Unsolvable Problem. *Bull. AMS* 52(4). [link](https://doi.org/10.1090/S0002-9904-1946-08555-9)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §5.2. [link](http://math.mit.edu/~sipser/book.html)
- Ehrenfeucht, A., Karhumäki, J. and Rozenberg, G. (1982). The (generalized) Post correspondence problem with lists consisting of two words is decidable. [link](https://doi.org/10.1016/0304-3975(89)90080-7)
- Neary, T. (2015). Undecidability in Binary Tag Systems and the Post Correspondence Problem for Five Pairs of Words. [link](https://doi.org/10.4230/LIPIcs.STACS.2015.649)
- Bar-Hillel, Y., Perles, M. and Shamir, E. (1961). On Formal Properties of Simple Phrase Structure Grammars. [link](https://doi.org/10.1524/stuf.1961.14.14.143)

## Related

- [[L12 The Computation History Method]]
- [[Computation History Method]]
- [[Mapping Reducibility]]
- [[Reducibility]]
- [[Context-Free Grammars]]
- [[Decidable and Recognizable Languages]]
- [[Reduction Atlas]]
- [[Lab Hub]]
