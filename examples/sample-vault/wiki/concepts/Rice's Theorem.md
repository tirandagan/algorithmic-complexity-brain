---
type: "concept"
title: "Rice's Theorem"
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
  - "[[L10 Undecidability and Reductions]]"
  - "[[The Recursion Theorem]]"
  - "[[Mapping Reducibility]]"
  - "[[PS3 Problem 6 Coaching]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9947-1953-0053041-6"
  - "http://math.mit.edu/~sipser/book.html"
  - "https://plato.stanford.edu/entries/recursive-functions/"
  - "https://doi.org/10.1016/0167-4048(87)90122-2"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=rice"
  - "https://computation-theory-app.vercel.app/learn?topic=red-mapping"
---

# Rice's Theorem

**Every nontrivial property of the language a Turing machine recognizes is undecidable.** If a question about $\langle M\rangle$ depends only on $L(M)$ (not on how $M$ is written), and some machines have the property while others do not, then no algorithm answers it for all machines. Rice proved it in 1953; it is why no compiler, linter or antivirus can decide any interesting behavioral question exactly.

> [!definition] Rice's Theorem (Sipser Problem 5.28; Rice 1953)
> Let $\mathcal{P}$ be a set of TM descriptions such that
> 1. **(semantic)** whenever $L(M_1) = L(M_2)$: $\langle M_1\rangle \in \mathcal{P} \iff \langle M_2\rangle \in \mathcal{P}$, and
> 2. **(nontrivial)** some TM description is in $\mathcal{P}$ and some is not.
>
> Then $\mathcal{P}$ is undecidable. Equivalently: for any nontrivial class $\mathcal{C}$ of Turing-recognizable languages, $\{\langle M\rangle : L(M)\in\mathcal{C}\}$ is undecidable.

## Intuition

A decider for a semantic property would have to know what $M$ does on *every* input, including inputs on which $M$ runs forever. You can always hide the question "does $M$ accept $w$?" inside the language of a new machine: let the new machine first run $M$ on $w$, and only if that succeeds behave like a machine that has the property. The new machine's language is then "the interesting language" or $\emptyset$, depending on an undecidable event.

There are two classic proofs. The reduction from $A_{\text{TM}}$ below is Sipser's published solution to Problem 5.28. The other proof uses [[The Recursion Theorem]]: a machine asks the alleged decider about itself and then acts out the opposite property. That second proof is exactly [[PS3 Problem 6 Coaching|PS3 Problem 6]], so it is deliberately not written here.

## Picture

```mermaid
flowchart LR
  IN["⟨M, w⟩"] --> F["Build M′:<br/>on input x,<br/>1. run M on w<br/>2. if it accepts, run T on x"]
  F --> CASE1["M accepts w<br/>⇒ L(M′) = L(T) ∈ 𝒞"]
  F --> CASE2["M does not accept w<br/>⇒ L(M′) = ∅ ∉ 𝒞"]
  CASE1 --> OUT["⟨M′⟩ ∈ 𝒫 iff ⟨M, w⟩ ∈ A_TM"]
  CASE2 --> OUT
```
*The gadget never runs at reduction time; the computable map only writes down $\langle M'\rangle$. The two possible languages of $M'$ straddle the property, which is all the proof needs.*

## Example and non-example

**Properties Rice's theorem covers (all undecidable):** $E_{\text{TM}}$ ($L(M)=\emptyset$), $\text{REGULAR}_{\text{TM}}$, $\text{INFINITE}_{\text{TM}}$, "$L(M)$ is context-free", "$L(M)$ contains the string $0110$", "$L(M) = \Sigma^*$", "$L(M)$ is decidable".

**Questions Rice's theorem does not cover:**
- "$M$ has an even number of states." Syntactic: two machines with the same language can differ, so condition 1 fails. It is decidable by reading $\langle M\rangle$.
- "$M$ halts on $\epsilon$ within 100 steps." Not a language property, and decidable by simulating 100 steps.
- "$L(M)$ is Turing-recognizable." Semantic but trivial (every $L(M)$ is), so it is decidable: accept every valid encoding.
- "$\langle M\rangle \in L(M)$." Undecidable, but not semantic (two equivalent machines have different descriptions), so you must prove it by diagonalization or a reduction, not by Rice.
- "$L(D)=\emptyset$ for a DFA $D$." Rice is about Turing machines; $E_{\text{DFA}}$ is decidable (see [[L09 Church-Turing Thesis and Decidability]]).

## How it is used

**Template for applying Rice.**
1. Write the language as $\{\langle M\rangle : L(M) \text{ has property } P\}$.
2. Check semantic: equal languages give equal answers. If the property mentions states, steps or tape cells, stop and think.
3. Check nontrivial: name one concrete TM with the property and one without (for example $M_\emptyset$ that rejects everything and $M_{\Sigma^*}$ that accepts everything).
4. Conclude undecidable. Rice gives nothing about recognizability, so settle that separately.

> [!proof]- Proof sketch (reduction from $A_{\text{TM}}$; Sipser's solution to Problem 5.28)
> Let $\mathcal{C}$ be the class. Assume first $\emptyset\notin\mathcal{C}$ (otherwise run the argument on the complement property, which is also semantic and nontrivial, and use that decidable sets are closed under complement). Nontriviality gives a TM $T$ with $L(T)\in\mathcal{C}$. Map $\langle M,w\rangle$ to $\langle M'\rangle$ where $M'$ on $x$ runs $M$ on $w$ and, if $M$ accepts, runs $T$ on $x$. Then $L(M') = L(T)\in\mathcal{C}$ if $M$ accepts $w$, and $L(M')=\emptyset\notin\mathcal{C}$ otherwise. So $A_{\text{TM}}\le_m\mathcal{P}$ and $\mathcal{P}$ is undecidable.

**Recognizability is a separate question.** $\overline{E_{\text{TM}}}$ ("$L(M)\ne\emptyset$") is recognizable by dovetailing, while $E_{\text{TM}}$ is not. $\text{ALL}_{\text{TM}}$ ($L(M)=\Sigma^*$) is neither recognizable nor co-recognizable. Use [[Mapping Reducibility]] from $A_{\text{TM}}$ or $\overline{A_{\text{TM}}}$ for these finer classifications.

**Real-world reading.** Any exact static analyzer for a behavioral property (dead code, "never writes to disk", "is a virus") would decide a nontrivial semantic property. [Cohen 1987](https://doi.org/10.1016/0167-4048(87)90122-2) made this argument for virus detection, which is why practical tools are sound-but-incomplete or complete-but-unsound.

## Common mistakes

> [!trap] "Rice applies to any question about a TM."
> Only to questions about $L(M)$. Questions about the machine's code, running time or behavior on one input are outside its scope, and some of them are decidable.

> [!trap] "I can skip the nontriviality check."
> A trivial property is decidable (always accept or always reject). You must exhibit a machine in and a machine out.

> [!trap] "Rice shows the language is not recognizable."
> Rice gives undecidability only. $\overline{E_{\text{TM}}}$ satisfies Rice's hypotheses and is recognizable.

> [!trap] "Rice proves $E_{\text{LBA}}$ or $\text{ALL}_{\text{CFG}}$ undecidable."
> Those are about LBAs and grammars, not TMs, and the analogous acceptance problems ($A_{\text{LBA}}$, $A_{\text{CFG}}$) are decidable. They need the [[Computation History Method]].

> [!trap] "The reduction machine $M'$ is run by the reduction."
> The reduction only *writes down* $\langle M'\rangle$, which is computable even though $M'$ itself may loop.

## Where it appears

- [[L10 Undecidability and Reductions]]: reductions from $A_{\text{TM}}$ to $E_{\text{TM}}$ and $\text{REGULAR}_{\text{TM}}$ are special cases.
- [[L11 The Recursion Theorem]]: the self-reference proof of $\text{REGULAR}_{\text{TM}}$ is the pattern behind Rice via the Recursion Theorem.
- [[PS3 Problem 6 Coaching]]: prove Rice's theorem with the Recursion Theorem (hints only).
- [[L12 The Computation History Method]]: undecidability for objects that are *not* TMs, where Rice is silent.

## Sources

- Rice, H. G. (1953). Classes of Recursively Enumerable Sets and Their Decision Problems. *Trans. AMS* 74(2). [link](https://doi.org/10.1090/S0002-9947-1953-0053041-6)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §5.1, Problem 5.28 and its solution. [link](http://math.mit.edu/~sipser/book.html)
- Dean, W. (2020). Recursive Functions. *Stanford Encyclopedia of Philosophy*. [link](https://plato.stanford.edu/entries/recursive-functions/)
- Cohen, F. (1987). Computer Viruses: Theory and Experiments. *Computers & Security* 6(1). [link](https://doi.org/10.1016/0167-4048(87)90122-2)

## Related

- [[The Recursion Theorem]]
- [[Diagonalization and the Halting Problem]]
- [[Reducibility]]
- [[Mapping Reducibility]]
- [[Decidable and Recognizable Languages]]
- [[Computation History Method]]
- [[L11 The Recursion Theorem]]
- [[PS3 Problem 6 Coaching]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
