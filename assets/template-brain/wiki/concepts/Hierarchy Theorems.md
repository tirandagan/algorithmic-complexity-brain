---
type: "concept"
title: "Hierarchy Theorems"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "9.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L21 Hierarchy Theorems, BPP and Interactive Proofs]]"
  - "[[Diagonalization and the Halting Problem]]"
  - "[[Space Complexity]]"
  - "[[Savitch's Theorem]]"
  - "[[Complexity Class Zoo]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.1109/FOCS.1965.11"
  - "https://doi.org/10.1145/321356.321362"
  - "https://doi.org/10.1109/SWAT.1972.29"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=hierarchy-thm"
---

# Hierarchy Theorems

**Give a deterministic machine asymptotically more space, or more time by more than a logarithmic factor, and it decides strictly more languages.** The proof is a resource-bounded diagonal argument: a machine $D$ runs every faster or smaller machine $M$ on padded copies of $M$'s own description and does the opposite. The theorems give the only unconditional separations in the standard chain: $\mathrm{NL} \subsetneq \mathrm{PSPACE} \subsetneq \mathrm{EXPSPACE}$ and $\mathrm{P} \subsetneq \mathrm{EXPTIME}$ ([Hartmanis and Stearns 1965](https://doi.org/10.1090/S0002-9947-1965-0170805-7); [Stearns, Hartmanis and Lewis 1965](https://doi.org/10.1109/FOCS.1965.11)).

> [!definition] Definitions 9.1, 9.8 and Theorems 9.3, 9.10 (Sipser)
> $f$ with $f(n) = \Omega(\log n)$ is **space constructible** if $1^n \mapsto \langle f(n)\rangle_2$ is computable in space $O(f(n))$; $t$ with $t(n) = \Omega(n\log n)$ is **time constructible** if $1^n \mapsto \langle t(n)\rangle_2$ is computable in time $O(t(n))$.
> **Space hierarchy (Theorem 9.3).** For space constructible $f$ there is a language decidable in $O(f(n))$ space but not in $o(f(n))$ space.
> **Time hierarchy (Theorem 9.10).** For time constructible $t$ there is a language decidable in $O(t(n))$ time but not in $o(t(n)/\log t(n))$ time.
> Corollaries (Sipser §9.1): $\mathrm{SPACE}(f) \subsetneq \mathrm{SPACE}(g)$ when $f = o(g)$ and $g$ is space constructible; $\mathrm{TIME}(f) \subsetneq \mathrm{TIME}(g)$ when $f = o(g/\log g)$ and $g$ is time constructible.

## Intuition

A decider with a budget is a finite object that can be written down, so a machine with a slightly larger budget can read its description, simulate it, and disagree with it. The diagonal argument of [[Diagonalization and the Halting Problem]] said "no machine decides everything"; here the same trick says "no machine with budget $o(f)$ decides everything that budget $f$ can". Three repairs make it work:

1. **Constants.** $M$ might use $c \cdot g(n)$ cells with a huge $c$. $D$ therefore runs $M$ on all inputs $\langle M\rangle 10^k$; for large $k$ the simulation fits.
2. **Looping.** $D$ must halt, so it cuts the simulation off after $2^{f(n)}$ steps (a decider in $o(f)$ space halts sooner on long inputs).
3. **Knowing the budget.** $D$ must lay out $f(n)$ cells (or a $t(n)$ clock) within that same budget: constructibility.

Time is weaker than space by a log factor because the simulation is not free: a single-tape $D$ drags $M$'s description and a step counter of $\log t(n)$ bits along with the head, paying $O(\log t(n))$ per simulated step. For multitape machines, the quadratic gap of the 1965 paper shrank to a logarithm after [Hennie and Stearns 1966](https://doi.org/10.1145/321356.321362) simulated many tapes on two with logarithmic slowdown.

## Picture

![[L21-hierarchy-diagonal.svg]]
*Left: $D$'s tapes on input $\langle M\rangle 10^k$ and the three fixes. Right: the strict ladders the theorems produce.*

```mermaid
flowchart LR
  NL["NL"] -->|"Savitch"| S2["SPACE(log^2 n)"]
  S2 -->|"strict: space hierarchy"| S1["SPACE(n)"]
  S1 --> PS["PSPACE"]
  PS -->|"strict: space hierarchy"| ES["EXPSPACE"]
  P["P"] -->|"strict: time hierarchy"| ET["EXPTIME"]
```
*The proof of $\mathrm{NL} \subsetneq \mathrm{PSPACE}$ is a sandwich: Savitch puts NL inside polylog space, which the hierarchy separates from linear space.*

## Example and non-example

- **Example:** $\mathrm{SPACE}(\log n) \subsetneq \mathrm{SPACE}(\log^2 n) \subsetneq \mathrm{SPACE}(n) \subsetneq \mathrm{SPACE}(n^2)$; $\mathrm{TIME}(n) \subsetneq \mathrm{TIME}(n^2) \subsetneq \mathrm{TIME}(n^3)$; $\mathrm{TIME}(2^n) \subsetneq \mathrm{TIME}(n^2 2^n)$.
- **Example (consequence):** an EXPSPACE-complete problem such as $EQ_{REX\uparrow}$ is not in PSPACE, hence not in P ([Meyer and Stockmeyer 1972](https://doi.org/10.1109/SWAT.1972.29)). This is an unconditional intractability result, unlike NP-hardness.
- **Non-example (constant factors):** $\mathrm{SPACE}(n) = \mathrm{SPACE}(2n)$; the theorem needs $f = o(g)$.
- **Non-example (log gap):** Theorem 9.10 does not separate $\mathrm{TIME}(n^2)$ from $\mathrm{TIME}(n^2\log n)$, since $n^2 \ne o(n^2\log n/\log(n^2 \log n))$. The theorem is silent; it does not say the classes are equal.
- **Non-example (different resources):** no hierarchy theorem separates P from NP, L from P, or NP from PSPACE. Those questions are open.

## How it is used

1. **Sandwich separations.** To prove $\mathcal{C}_1 \subsetneq \mathcal{C}_2$, find a constructible $g$ with $\mathcal{C}_1 \subseteq \mathrm{SPACE}(o(g))$ and $\mathrm{SPACE}(g) \subseteq \mathcal{C}_2$ (for time: $\mathcal{C}_1 \subseteq \mathrm{TIME}(o(g/\log g))$ and $\mathrm{TIME}(g) \subseteq \mathcal{C}_2$). Example: $\mathrm{P} \subseteq \mathrm{TIME}(o(2^n/n))$ and $\mathrm{TIME}(2^n) \subseteq \mathrm{EXPTIME}$.
2. **"At least one inclusion is strict."** Since $\mathrm{NL} \ne \mathrm{PSPACE}$, at least one of $\mathrm{NL} \subseteq \mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE}$ is proper; since $\mathrm{P} \ne \mathrm{EXPTIME}$, at least one of $\mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXPTIME}$ is proper. Nobody knows which.
3. **Lower bounds via completeness.** Combine a hierarchy theorem with a completeness result: a problem complete for the larger class cannot lie in the smaller one. Example: TQBF is not in $\mathrm{SPACE}(\log^k n)$ for any $k$, because it is PSPACE-complete under log-space reductions.
4. **Proof template for $D$:** compute the budget, check the input format $\langle M\rangle 10^k$, simulate with overhead accounted, stop at the budget, flip the answer.

## Common mistakes

- Forgetting constructibility. Without it $D$ cannot lay out its budget inside that budget, and the proof breaks; the theorems are stated only for constructible bounds.
- Simulating $M$ only on $\langle M\rangle$: a huge constant factor can make that single input too short.
- Forgetting the step cutoff, so $D$ might loop on an input whose $M$ is not a decider, and $L(D)$ would not be decided in $O(f(n))$ space.
- Claiming $\mathrm{TIME}(f) \subsetneq \mathrm{TIME}(g)$ from $f = o(g)$ alone.
- Treating "the theorem does not separate $X$ and $Y$" as "$X = Y$".

## Where it appears

- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]: Theorems 9.3 and 9.10, the three fixes, the corollaries, Practice problems 21.1 and 21.4.
- [[L18 Space Complexity]] and [[Space Complexity]]: the time-space chain whose strict links come from here.
- [[L20 Sublinear Space and NL]] and [[Log Space and NL]]: $\mathrm{L} \ne \mathrm{PSPACE}$ is what makes the log-space chain non-trivial.
- [[Savitch's Theorem]]: supplies the sandwich step for $\mathrm{NL} \subsetneq \mathrm{PSPACE}$.
- Lab: the static diagram above; the [BPP and IP arena](../../labs/bpp-ip-arena.html) covers the other half of L21. See [[Lab Hub]].

## Sources

- Hartmanis, J. and Stearns, R. E. (1965). On the computational complexity of algorithms. *Transactions of the AMS* 117. [link](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- Stearns, R. E., Hartmanis, J. and Lewis, P. M. (1965). Hierarchies of memory limited computations. *6th SWCT (FOCS)*. [link](https://doi.org/10.1109/FOCS.1965.11)
- Hennie, F. C. and Stearns, R. E. (1966). Two-tape simulation of multitape Turing machines. *JACM* 13(4). [link](https://doi.org/10.1145/321356.321362)
- Meyer, A. R. and Stockmeyer, L. J. (1972). The equivalence problem for regular expressions with squaring requires exponential space. *13th SWAT*. [link](https://doi.org/10.1109/SWAT.1972.29)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §9.1. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]
- [[Diagonalization and the Halting Problem]]
- [[Space Complexity]]
- [[Savitch's Theorem]]
- [[Log Space and NL]]
- [[Big-O and Time Complexity]]
- [[P versus NP]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
