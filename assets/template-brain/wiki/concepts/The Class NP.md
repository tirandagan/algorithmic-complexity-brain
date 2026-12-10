---
type: "concept"
title: "The Class NP"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[The Class P]]"
  - "[[P versus NP]]"
  - "[[NP-Complete Problems]]"
source_urls:
  - "https://doi.org/10.1145/800157.805047"
  - "https://doi.org/10.1137/0204018"
  - "https://doi.org/10.1145/321864.321877"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=p-np"
---

# The Class NP

$\mathbf{NP}$ is the class of languages whose **yes**-instances have short certificates that can be checked in deterministic polynomial time. Equivalently, it is the class of languages decided by nondeterministic polynomial-time Turing machines: the machine "guesses" the certificate and then checks it. $\mathbf{P}\subseteq\mathbf{NP}$, and whether the inclusion is strict is the open [[P versus NP]] question.

> [!definition] Definitions 7.18, 7.19 and Corollary 7.22 (Sipser)
> A **verifier** for $A$ is a deterministic algorithm $V$ with $A = \{w : \exists c,\ V \text{ accepts } \langle w,c\rangle\}$; it is polynomial-time if it runs in time polynomial in $|w|$ (so only certificates of length $\mathrm{poly}(|w|)$ matter). $\mathbf{NP}$ is the class of languages with polynomial-time verifiers, and
> $$\mathbf{NP} = \bigcup_{k\ge 1}\mathrm{NTIME}(n^k).$$
> $\mathbf{coNP} = \{\overline L : L\in\mathbf{NP}\}$: languages whose **no**-instances have short certificates.

## Intuition

Think of a haystack (slide 9). If there is a needle, I can **prove** it to you quickly: hand you the needle. That is $\mathbf{NP}$: an existential claim ("some assignment satisfies $\phi$", "some cycle visits every vertex once") with a short, checkable witness. Proving there is **no** needle seems to need you to look at everything; that universal flavour is $\mathbf{coNP}$. The NTM view is the same thing drawn as a tree: the NTM accepts iff **some** branch accepts, an OR over exponentially many leaves; the certificate is the path to an accepting leaf.

## Picture

![[class-zoo.svg]]
*Right panel: $\mathbf{P}\subseteq\mathbf{NP}\cap\mathbf{coNP}$, with $\mathbf{NP}$ and $\mathbf{coNP}$ inside $\mathbf{PSPACE}$. Which of these inclusions are strict is open, except that $\mathbf{P}\ne\mathbf{EXPTIME}$.*

```mermaid
flowchart LR
    W["input w"] --> G["guess c, length ≤ p(|w|)"]
    G --> V["deterministic check V(w, c), time poly(|w|)"]
    V -->|"some c accepted"| Y["w ∈ A"]
    V -->|"every c rejected"| N["w ∉ A"]
```
*Guess, then check. The asymmetry between the two exits is the whole difference between $\mathbf{NP}$ and $\mathbf{coNP}$.*

## Example and non-example

- **Examples** (certificate in brackets): $\mathrm{SAT}$ [an assignment]; $\mathrm{HAMPATH}$ [the path]; $\mathrm{CLIQUE}$ [$k$ vertices]; $\mathrm{SUBSET\text{-}SUM}$ [the chosen indices; checking is addition of binary numbers]; $\mathrm{COMPOSITES}$ [a factor pair $a, b > 1$]; every language in $\mathbf{P}$ [the empty certificate].
- **In $\mathbf{coNP}$, not known to be in $\mathbf{NP}$:** $\overline{\mathrm{SAT}}$ (unsatisfiable formulas), $\mathrm{NOHAM}$. A short proof of unsatisfiability for every unsatisfiable formula would give $\mathbf{NP} = \mathbf{coNP}$.
- **In $\mathbf{NP}\cap\mathbf{coNP}$:** $\mathrm{PRIMES}$ (Pratt 1975, before AKS put it in $\mathbf{P}$); the decision version of factoring (not known to be in $\mathbf{P}$).
- **Non-example (proved):** $A_{\mathrm{TM}}\notin\mathbf{NP}$, since every NP language is decidable. Yet $A_{\mathrm{TM}}$ has a "verifier" if certificates may be arbitrarily long (a step count $1^t$): the length bound is essential.

## How it is used

**Template for "show $X\in\mathbf{NP}$"** (part (a) of [[PS5 Problem 1 Coaching|PS5 Problem 1]]; part (i) of every NP-completeness proof):
1. Say exactly what the certificate is and encode it.
2. Bound its length by a polynomial in the input length.
3. Give the verifier and list every check it makes (structure, distinctness, the constraint itself).
4. Bound the verifier's time by a polynomial in $|w|$, using bit lengths for numbers.
5. Argue both directions: $w\in X\Rightarrow$ some certificate passes, and a passing certificate $\Rightarrow w\in X$.

Alternatively describe an NTM that guesses and checks. Closure properties: $\mathbf{NP}$ is closed under union, intersection, concatenation, star and $\le_{\mathrm{P}}$-reductions toward it; closure under complement is the open $\mathbf{NP}\overset{?}{=}\mathbf{coNP}$.

## Common mistakes

- Reading NP as "not polynomial". It is "nondeterministic polynomial", and it contains $\mathbf{P}$.
- Treating $\mathbf{coNP}$ as "languages not in $\mathbf{NP}$". It is the class of **complements** of NP languages, and it overlaps $\mathbf{NP}$.
- Flipping accept and reject on an NTM and claiming the complement: that turns "some branch accepts" into "some branch rejects", not "all branches reject".
- Assuming the natural certificate is short without proving it. A membership proof must show that every yes-instance has *some* polynomial-length certificate. For example, a solvable linear system has a rational solution of polynomial size, which takes a determinant bound to prove (see [[L14 NP and the Cook-Levin Theorem#Practice problems|Practice Problem 14.5]]).
- Measuring the verifier's running time in $|w| + |c|$ with no bound on $|c|$.

## Where it appears

- [[L13 Time Complexity]]: Theorem 7.11, the exponential cost of simulating nondeterminism.
- [[L14 NP and the Cook-Levin Theorem]]: definitions, Theorem 7.20, $\mathbf{coNP}$, the open-problem map.
- [[L15 NP-Complete Problems]]: membership proofs for IS, VC, 3COLOR, HAM-CYCLE, TSP, SUBSET-SUM.
- [[L18 Space Complexity]] and [[L19 PSPACE-Completeness]]: $\mathbf{NP}\subseteq\mathbf{PSPACE}$, and $\mathrm{TQBF}$ as the "alternating" generalization of SAT.

## Sources

- Cook, S. A. (1971). The complexity of theorem-proving procedures. [link](https://doi.org/10.1145/800157.805047)
- Pratt, V. R. (1975). Every prime has a succinct certificate. [link](https://doi.org/10.1137/0204018)
- Ladner, R. E. (1975). On the structure of polynomial time reducibility. [link](https://doi.org/10.1145/321864.321877)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.3. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L14 NP and the Cook-Levin Theorem]]
- [[The Class P]]
- [[P versus NP]]
- [[Cook-Levin Theorem]]
- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[Turing Machine Variants]]
- [[Complexity Class Zoo]]
