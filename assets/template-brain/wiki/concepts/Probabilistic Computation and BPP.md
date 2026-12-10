---
type: "concept"
title: "Probabilistic Computation and BPP"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "10.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L21 Hierarchy Theorems, BPP and Interactive Proofs]]"
  - "[[Interactive Proofs]]"
  - "[[The Class P]]"
  - "[[The Class NP]]"
  - "[[Complexity Class Zoo]]"
source_urls:
  - "https://doi.org/10.1137/0206049"
  - "https://doi.org/10.1137/0206006"
  - "https://doi.org/10.1016/0022-314X(80)90084-0"
  - "https://doi.org/10.4007/annals.2004.160.781"
  - "https://doi.org/10.1016/0020-0190(83)90044-3"
  - "https://doi.org/10.1145/258533.258590"
  - "https://doi.org/10.1214/aoms/1177729330"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=beyond"
---

# Probabilistic Computation and BPP

**BPP is the class of languages decided in polynomial time by a machine that flips fair coins and may err, on every input, with probability at most $1/3$.** The constant $1/3$ is arbitrary: running the machine $k$ times and taking the majority drives the error down exponentially in $k$ (Sipser Lemma 10.5), so any constant below $1/2$ defines the same class, and the error can be made smaller than $2^{-p(n)}$ for any fixed polynomial $p$. Probabilistic Turing machines and BPP were defined by [Gill 1977](https://doi.org/10.1137/0206049).

> [!definition] Probabilistic TM, error, BPP (Sipser §10.2, Definition 10.4, Lemma 10.5)
> A **probabilistic TM** $M$ is an NTM whose steps have one or two legal moves; each two-way step is a fair coin flip. A branch with $k$ flips has probability $2^{-k}$, and $\Pr[M \text{ accepts } w]$ sums the probabilities of accepting branches. $M$ decides $A$ **with error** $\epsilon$ if for all $w$: $w \in A \Rightarrow \Pr[M \text{ rejects } w] \le \epsilon$ and $w \notin A \Rightarrow \Pr[M \text{ accepts } w] \le \epsilon$.
> $$\mathrm{BPP} = \{A : \text{some polynomial-time PTM decides } A \text{ with error } 1/3\}.$$
> **Amplification (Lemma 10.5).** For a constant $0 < \epsilon < 1/2$ and any polynomial $p(n)$, a polynomial-time PTM with error $\epsilon$ has an equivalent polynomial-time PTM with error $2^{-p(n)}$.
> **One-sided error (Sipser §10.2).** $A \in \mathrm{RP}$ if a polynomial-time PTM accepts each $w \in A$ with probability $\ge 1/2$ and never accepts $w \notin A$; $\mathrm{coRP} = \{\overline{A} : A \in \mathrm{RP}\}$.

## Intuition

Think of $M$ on $w$ as an opinion poll of its $2^{p(n)}$ coin strings. For a BPP language, at least two thirds of the voters always give the right answer. Polling one voter is right with probability $\ge 2/3$; polling $k$ independent voters and going with the majority is wrong only if at least half of them lie, while you expect only a third to. That is a large deviation, and large deviations are exponentially unlikely ([Chernoff 1952](https://doi.org/10.1214/aoms/1177729330)).

**The calculation (Sipser's proof).** Run $M_1$ $k = 2j$ times. A result sequence with $x$ wrong and $c$ correct runs has probability $\epsilon^x(1-\epsilon)^c \le (\epsilon(1-\epsilon))^{j}$ when $x \ge j$, and there are at most $2^k$ sequences, so
$$\Pr[\text{majority wrong}] \le \big(4\epsilon(1-\epsilon)\big)^{k/2}.$$
Since $4\epsilon(1-\epsilon) < 1$ for $\epsilon \ne 1/2$, $k = O(p(n))$ runs reach $2^{-p(n)}$. The Chernoff-Hoeffding bound $e^{-2k(1/2-\epsilon)^2}$ gives the same shape and is never tighter, because $4\epsilon(1-\epsilon) = 1 - (1-2\epsilon)^2 \le e^{-(1-2\epsilon)^2}$.

**Hand-computed values for $\epsilon = 1/3$ (odd $k$, no ties):** $k = 1$: $1/3$; $k = 3$: $7/27 \approx 0.259$; $k = 5$: $17/81 \approx 0.210$; $k = 47$ is the first odd $k$ with exact error $\le 0.01$ (the counting bound asks for 79).

## Picture

```mermaid
flowchart LR
  W["input w"] --> R1["run 1: right"]
  W --> R2["run 2: wrong"]
  W --> R3["run 3: right"]
  W --> RK["... run k"]
  R1 --> V{"majority of k answers"}
  R2 --> V
  R3 --> V
  RK --> V
  V -->|"wrong only if at least k/2 runs wrong"| OUT["error at most (4ε(1-ε))^(k/2)"]
```
*Amplification is just independent repetition plus a vote. The lab plots the binomial distribution of wrong runs and shades the region $\ge k/2$.*

| | NP computation tree | BPP computation tree |
|---|---|---|
| $w \in A$ | at least one accepting branch | at least $2/3$ of the probability accepts |
| $w \notin A$ | no accepting branch | at most $1/3$ of the probability accepts |
| error | none, but needs a certificate | two-sided, amplifiable |

## Example and non-example

- **Example:** primality. The randomized tests of [Solovay and Strassen 1977](https://doi.org/10.1137/0206006) and [Rabin 1980](https://doi.org/10.1016/0022-314X(80)90084-0) never declare a prime composite and catch a composite with probability $\ge 1/2$ per trial, so COMPOSITES $\in$ RP and PRIMES $\in$ coRP $\subseteq$ BPP. [Agrawal, Kayal and Saxena 2004](https://doi.org/10.4007/annals.2004.160.781) later showed PRIMES $\in$ P.
- **Example:** BPP is closed under complement (swap accept and reject) and under union (amplify both to error $1/6$, accept if either accepts).
- **Non-example:** error exactly $1/2$. A fair coin decides every language with error $1/2$; nothing can be amplified.
- **Non-example:** an NP machine is not a BPP machine. One accepting branch among $2^{p(n)}$ has probability $2^{-p(n)}$, which no polynomial number of samples will find.

## How it is used

1. **Normalize the error.** In proofs, first amplify to whatever error is convenient ($1/6$ for a union bound, $2^{-2n}$ for a union bound over all inputs of length $n$).
2. **Inclusions.** $\mathrm{P} \subseteq \mathrm{RP} \subseteq \mathrm{BPP} \subseteq \mathrm{PSPACE}$ and $\mathrm{RP} \subseteq \mathrm{NP}$. For $\mathrm{BPP} \subseteq \mathrm{PSPACE}$, enumerate all coin strings in reused space and count acceptances.
3. **Verifiers with coins.** BPP is the verifier's power in [[Interactive Proofs]]; IP with no prover is BPP.
4. **Polynomial identity testing.** Evaluating at random points (the [[Schwartz-Zippel Lemma]]) is the standard randomized algorithm whose derandomization is open.

What is known and what is open: $\mathrm{BPP} \subseteq \Sigma_2 \cap \Pi_2$ of the polynomial hierarchy ([Lautemann 1983](https://doi.org/10.1016/0020-0190(83)90044-3), following Sipser). Whether $\mathrm{NP} \subseteq \mathrm{BPP}$, $\mathrm{BPP} \subseteq \mathrm{NP}$, or $\mathrm{BPP} = \mathrm{P}$ is open; [Impagliazzo and Wigderson 1997](https://doi.org/10.1145/258533.258590) showed that $\mathrm{P} = \mathrm{BPP}$ follows if some problem in $\mathrm{E} = \mathrm{TIME}(2^{O(n)})$ needs circuits of size $2^{\Omega(n)}$, and most researchers expect $\mathrm{P} = \mathrm{BPP}$.

## Common mistakes

- Thinking $1/3$ is special. Any constant in $(0, 1/2)$ gives the same class; the number of repetitions depends on how close to $1/2$ it is.
- Amplifying by "accept if any run accepts" for two-sided error. That works only for one-sided error (RP), and it increases the false-accept rate for BPP.
- Reading "$2^{-\mathrm{poly}(n)}$" as one machine for all polynomials at once. The polynomial is fixed before the machine is built.
- Assuming the error bound is over inputs. It is over the coins, for **every** fixed input; there are no "bad inputs".
- Concluding $\mathrm{NP} \subseteq \mathrm{BPP}$ from the fact that both use nondeterministic-looking trees.

## Where it appears

- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]: PTMs, Definition 10.4, Lemma 10.5, NP versus BPP trees, Practice problems 21.2 and 21.3.
- [[L22 Interactive Proofs and Sharp SAT]]: the verifier's random field elements and the error analysis via [[Schwartz-Zippel Lemma]].
- [[L17 Approximation Algorithms II]]: randomized rounding and the $7/8$ algorithm for MAX-3SAT use the same probabilistic reasoning.
- Lab: [BPP and IP arena](../../labs/bpp-ip-arena.html), Amplification tab; see [[Lab Hub]].

## Sources

- Gill, J. (1977). Computational complexity of probabilistic Turing machines. *SIAM J. Comput.* 6(4). [link](https://doi.org/10.1137/0206049)
- Solovay, R. and Strassen, V. (1977). A fast Monte-Carlo test for primality. *SIAM J. Comput.* 6(1). [link](https://doi.org/10.1137/0206006)
- Rabin, M. O. (1980). Probabilistic algorithm for testing primality. *J. Number Theory* 12(1). [link](https://doi.org/10.1016/0022-314X(80)90084-0)
- Agrawal, M., Kayal, N. and Saxena, N. (2004). PRIMES is in P. *Annals of Mathematics* 160(2). [link](https://doi.org/10.4007/annals.2004.160.781)
- Lautemann, C. (1983). BPP and the polynomial hierarchy. *Information Processing Letters* 17(4). [link](https://doi.org/10.1016/0020-0190(83)90044-3)
- Impagliazzo, R. and Wigderson, A. (1997). P = BPP if E requires exponential circuits. *STOC '97*. [link](https://doi.org/10.1145/258533.258590)
- Chernoff, H. (1952). A measure of asymptotic efficiency for tests of a hypothesis based on the sum of observations. *Annals of Mathematical Statistics* 23(4). [link](https://doi.org/10.1214/aoms/1177729330)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §10.2. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]
- [[Interactive Proofs]]
- [[Schwartz-Zippel Lemma]]
- [[The Class P]]
- [[The Class NP]]
- [[P versus NP]]
- [[Space Complexity]]
- [[Complexity Class Zoo]]
- [[Misconception Catalog]]
