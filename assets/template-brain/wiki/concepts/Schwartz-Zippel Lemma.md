---
type: "concept"
title: "Schwartz-Zippel Lemma"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "10.2, 10.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L22 Interactive Proofs and Sharp SAT]]"
  - "[[Arithmetization and Sum-Check]]"
  - "[[Probabilistic Computation and BPP]]"
  - "[[Interactive Proofs]]"
  - "[[Complexity Class Zoo]]"
source_urls:
  - "https://doi.org/10.1145/322217.322225"
  - "https://doi.org/10.1007/3-540-09519-5_73"
  - "https://doi.org/10.1016/0020-0190(78)90067-4"
  - "https://doi.org/10.1112/jlms/s1-22.2.107"
  - "https://doi.org/10.6028/jres.071B.033"
  - "https://doi.org/10.1007/BF02579206"
  - "https://doi.org/10.1007/s00037-004-0182-6"
  - "https://doi.org/10.4007/annals.2004.160.781"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=beyond"
---

# Schwartz-Zippel Lemma

**A nonzero polynomial of low degree is zero at only a small fraction of points: over a field, if $p \ne 0$ has total degree $D$ and $r$ is drawn uniformly from $S^m$ for a finite set $S$, then $\Pr[p(r) = 0] \le D/|S|$.** So to test whether two polynomials are equal you can evaluate their difference at one random point; a "zero" is wrong with probability at most $D/|S|$. Found independently by [DeMillo and Lipton 1978](https://doi.org/10.1016/0020-0190(78)90067-4), [Zippel 1979](https://doi.org/10.1007/3-540-09519-5_73) and [Schwartz 1980](https://doi.org/10.1145/322217.322225), it is the probabilistic engine of sum-check and of many randomized algorithms.

> [!theorem] Lemma (Schwartz-Zippel; Sipser §10.2 states the per-variable form)
> Let $\mathbb{F}$ be a field, $S \subseteq \mathbb{F}$ finite, and $p \in \mathbb{F}[x_1, \dots, x_m]$ nonzero. Draw $r_1, \dots, r_m$ independently and uniformly from $S$.
> - **Total degree form:** if $\deg p = D$, then $\Pr[p(r_1, \dots, r_m) = 0] \le D/|S|$.
> - **Per-variable form:** if each variable has degree at most $d$ in $p$, then $\Pr[p(r_1, \dots, r_m) = 0] \le md/|S|$.
> With $S = \mathbb{F}_q$ ($q$ prime) these read $D/q$ and $md/q$. The per-variable form follows from the total-degree form, since then $D \le md$.

> [!proof]- Proof (induction on $m$)
> $m = 1$: a nonzero univariate polynomial of degree $D$ over a field has at most $D$ roots, so at most $D$ of the $|S|$ values are zeros.
> $m > 1$: write $p = \sum_{j=0}^{k} x_1^{\,j}\,p_j(x_2, \dots, x_m)$ with $p_k \ne 0$, where $k$ is the largest power of $x_1$ that occurs. Then $\deg p_k \le D - k$. Let $E$ be the event $p_k(r_2, \dots, r_m) = 0$; by induction $\Pr[E] \le (D-k)/|S|$. If $E$ fails, $x_1 \mapsto p(x_1, r_2, \dots, r_m)$ is a nonzero polynomial of degree exactly $k$, and $r_1$ is independent of $r_2, \dots, r_m$, so $\Pr[p(r) = 0 \mid \lnot E] \le k/|S|$. Hence $\Pr[p(r) = 0] \le \Pr[E] + \Pr[p(r) = 0 \mid \lnot E] \le (D - k)/|S| + k/|S| = D/|S|$. (The lecture's slide runs the same induction with the per-variable bound: $(m-1)d/|S| + d/|S|$.)

## Intuition

A line meets a curve in a few points; a nonzero polynomial "lives" on a thin surface inside $\mathbb{F}^m$. Picking a random point is like throwing a dart at the whole space: you hit the thin surface rarely. Equality of polynomials is a global property (all coefficients agree), yet one random evaluation already detects inequality with high probability, because two different low-degree polynomials cannot agree on a large fraction of the space. In sum-check this is the reason a lying prover cannot stay consistent: its patched polynomial differs from the truth, so at a random point it is almost surely wrong.

## Picture

```mermaid
flowchart LR
  A["p(x1..xm) nonzero, degree D"] --> B["write p = sum of x1^j * pj(x2..xm), top coefficient pk nonzero"]
  B --> C["Case 1: pk(r2..rm) = 0, prob <= (D-k)/|S| by induction"]
  B --> D["Case 2: pk(r2..rm) != 0, then p(x1, r2..rm) has degree k, root prob <= k/|S|"]
  C --> E["union bound: D/|S|"]
  D --> E
```
*The induction peels off one variable: either the leading coefficient dies (a smaller instance) or a univariate polynomial survives and has few roots.*

## Example and non-example

- **Example (counting):** $p(x, y) = xy$ over $\mathbb{F}_7$, $D = 2$. It vanishes on $\{x = 0\} \cup \{y = 0\}$: $13$ of $49$ points, $0.265 \le 2/7 \approx 0.286$.
- **Example (tight):** $p(x) = (x-1)(x-2)$ over $\mathbb{F}_{11}$ vanishes on exactly $2/11 = D/q$ of the points. Products of $D$ distinct linear factors in one variable meet the bound exactly.
- **Non-example (no field):** over $\mathbb{Z}_8$, $p(x) = 4x$ is nonzero of degree 1 but vanishes at $0, 2, 4, 6$: half the points. Zero divisors break the root bound; the lecture slide writes $\mathbb{Z}_n$, which is safe only for prime $n$.
- **Non-example (degree too big):** $x^q - x$ is a nonzero polynomial over $\mathbb{F}_q$ that vanishes at every point (Fermat). There is no contradiction: $D = q$, so the bound $D/q = 1$ promises nothing. The lemma needs $|S|$ much larger than $D$.

## How it is used

1. **Polynomial identity testing (PIT).** Given $p, q$ as formulas or circuits of degree $\le D$, evaluate $p - q$ at a random point of $S^m$ with $|S| \ge 2D$: one-sided error $\le 1/2$, repeat to amplify. This puts PIT in coRP. Whether PIT has a deterministic polynomial-time algorithm is **open**; [Kabanets and Impagliazzo 2004](https://doi.org/10.1007/s00037-004-0182-6) showed that derandomizing it would imply circuit lower bounds that are themselves out of reach. One special identity test was derandomized: primality ([Agrawal, Kayal and Saxena 2004](https://doi.org/10.4007/annals.2004.160.781)) checks $(x + a)^n \equiv x^n + a$ modulo $n$ and $x^r - 1$.
2. **Matrix product checking (Freivalds 1977).** To check $AB = C$ for $n \times n$ matrices, test $A(Br) = Cr$ for random $r$: $O(n^2)$ time, error $\le 1/|S|$, since a nonzero row of $AB - C$ gives a nonzero linear form in $r$.
3. **Perfect matchings.** For a graph on $n$ vertices, the Tutte matrix has $T_{ij} = x_{ij}$, $T_{ji} = -x_{ij}$ for each edge $\{i, j\}$ with $i < j$, and $0$ elsewhere; $\det T$ is a nonzero polynomial iff the graph has a perfect matching ([Tutte 1947](https://doi.org/10.1112/jlms/s1-22.2.107); the bipartite case with the Edmonds matrix is in [Edmonds 1967](https://doi.org/10.6028/jres.071B.033)). Plug in random field values and compute one determinant: a randomized algorithm due to Lovász (FCT 1979), and in parallel form the basis of [Mulmuley, Vazirani and Vazirani 1987](https://doi.org/10.1007/BF02579206).
4. **Branching programs.** Sipser §10.2 uses the per-variable form to show that equivalence of read-once branching programs is in BPP, by arithmetizing both programs and comparing them at a random point.
5. **Interactive proofs.** In each round of sum-check the univariate case ($m = 1$) bounds the chance that a lying prover survives by $d_i/q$; see [[Arithmetization and Sum-Check]] and [[L22 Interactive Proofs and Sharp SAT]].

## Common mistakes

- Stating "$\Pr = D/|S|$". It is an upper bound; many polynomials vanish far less often (for example $x^2 + 1$ over $\mathbb{F}_7$ never does).
- Using $d/|S|$ for a multivariate polynomial with per-variable degree $d$. The correct per-variable bound is $md/|S|$.
- Applying it over $\mathbb{Z}_n$ with composite $n$, or with $|S| \le D$.
- Forgetting independence: the random point must be chosen *after* the polynomial is fixed. In sum-check, the prover commits to $g_i$ before seeing $r_i$.
- Expanding the polynomial to test it. The whole point is that evaluation at a point is cheap even when the expansion is exponential.

## Where it appears

- [[L22 Interactive Proofs and Sharp SAT]]: polynomial identity testing, the statement with its inductive proof, and the soundness of the #SAT protocol.
- [[Probabilistic Computation and BPP]]: one-sided error and amplification; PIT is the standard problem in coRP not known to be in P.
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]: the BPP background this randomized test fits into.
- Lab: the Schwartz-Zippel playground in the [sum-check protocol lab](../../labs/sumcheck-protocol.html); see [[Lab Hub]].

## Sources

- Schwartz, J. T. (1980). Fast probabilistic algorithms for verification of polynomial identities. *JACM* 27(4). [link](https://doi.org/10.1145/322217.322225)
- Zippel, R. (1979). Probabilistic algorithms for sparse polynomials. EUROSAM '79, LNCS 72. [link](https://doi.org/10.1007/3-540-09519-5_73)
- DeMillo, R. A. and Lipton, R. J. (1978). A probabilistic remark on algebraic program testing. *Information Processing Letters* 7(4). [link](https://doi.org/10.1016/0020-0190(78)90067-4)
- Freivalds, R. (1977). Probabilistic machines can use less running time. *Information Processing 77* (IFIP Congress), 839-842. (No DOI.)
- Tutte, W. T. (1947). The factorization of linear graphs. *J. London Math. Soc.* 22(2). [link](https://doi.org/10.1112/jlms/s1-22.2.107)
- Edmonds, J. (1967). Systems of distinct representatives and linear algebra. *J. Res. NBS* 71B. [link](https://doi.org/10.6028/jres.071B.033)
- Lovász, L. (1979). On determinants, matchings, and random algorithms. *Fundamentals of Computation Theory (FCT '79)*. (No DOI.)
- Mulmuley, K., Vazirani, U. V. and Vazirani, V. V. (1987). Matching is as easy as matrix inversion. *Combinatorica* 7(1). [link](https://doi.org/10.1007/BF02579206)
- Kabanets, V. and Impagliazzo, R. (2004). Derandomizing polynomial identity tests means proving circuit lower bounds. *Computational Complexity* 13. [link](https://doi.org/10.1007/s00037-004-0182-6)
- Agrawal, M., Kayal, N. and Saxena, N. (2004). PRIMES is in P. *Annals of Mathematics* 160(2). [link](https://doi.org/10.4007/annals.2004.160.781)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §10.2 and §10.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L22 Interactive Proofs and Sharp SAT]]
- [[Arithmetization and Sum-Check]]
- [[Probabilistic Computation and BPP]]
- [[Interactive Proofs]]
- [[The Class P]]
- [[P versus NP]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
