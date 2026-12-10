---
type: "concept"
title: "Arithmetization and Sum-Check"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "10.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L22 Interactive Proofs and Sharp SAT]]"
  - "[[Schwartz-Zippel Lemma]]"
  - "[[Interactive Proofs]]"
  - "[[PSPACE-Completeness and TQBF]]"
  - "[[Complexity Class Zoo]]"
source_urls:
  - "https://doi.org/10.1145/146585.146605"
  - "https://doi.org/10.1145/146585.146609"
  - "https://doi.org/10.1145/146585.146613"
  - "https://doi.org/10.1137/0208032"
  - "https://doi.org/10.1145/278298.278306"
  - "https://doi.org/10.1145/2699436"
  - "https://doi.org/10.1561/3300000030"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=beyond"
---

# Arithmetization and Sum-Check

**Arithmetization turns a Boolean formula into a low-degree polynomial over a finite field, and sum-check lets a polynomial-time verifier confirm an exponential sum of that polynomial by checking one variable per round at a random point.** Together they show $\#SAT \in \text{IP}$, hence $\text{coNP} \subseteq \text{IP}$ ([Lund, Fortnow, Karloff and Nisan 1992](https://doi.org/10.1145/146585.146605)); applied to quantified formulas they give $\text{IP} = \text{PSPACE}$ ([Shamir 1992](https://doi.org/10.1145/146585.146609)).

> [!definition] Definition (Sipser §10.4): arithmetization and the sum-check claim
> Map $\phi$ to $p_\phi$ by $x \to x$, $\lnot a \to 1 - a$, $a \land b \to ab$, $a \lor b \to a + b - ab$. Then $p_\phi(a) = \phi(a)$ for all $a \in \{0,1\}^m$, $\deg p_\phi \le |\phi|$, and $\deg_{x_i} p_\phi \le d_i :=$ (occurrences of $x_i$). Over a prime field $\mathbb{F}_q$ with $q > 2^m$,
> $$\#\phi = \sum_{a \in \{0,1\}^m} p_\phi(a), \qquad \#\phi(a_1 \dots a_i) = \sum_{a_{i+1}, \dots, a_m \in \{0,1\}} p_\phi(a_1, \dots, a_m) \text{ for any } a_1, \dots, a_i \in \mathbb{F}_q .$$
> **Sum-check protocol** for the claim $\#\phi = k$: for $i = 1, \dots, m$, P sends $g_i(z)$ of degree $\le d_i$; V checks $g_i(0) + g_i(1) = c_{i-1}$ (with $c_0 = k$), picks uniform $r_i \in \mathbb{F}_q$ and sets $c_i = g_i(r_i)$; finally V accepts iff $c_m = p_\phi(r_1, \dots, r_m)$.
> **Guarantees:** a true claim is accepted with probability 1; a false one with probability at most $\sum_i d_i / q \le m\,d/q$.

## Intuition

Counting satisfying assignments is a sum over $2^m$ points, too many for the verifier. Splitting the sum on $x_1$ gives two half-sums, and the naive protocol recurses on both: a binary tree with exponentially many nodes. Arithmetization makes each half-sum a *polynomial in $x_1$*, so the prover can commit to the whole function $z \mapsto \#\phi(z)$ at once as a handful of coefficients. The verifier checks that the two Boolean values add up, and then, instead of recursing on both children, picks **one random non-Boolean child** $r_1$ and recurses there. A prover who lies at the top has to send a wrong polynomial to pass the check; a wrong low-degree polynomial is wrong at almost every point, so the lie is carried down to $\#\phi(r_1)$, then to $\#\phi(r_1 r_2)$, and finally to a single value $p_\phi(r_1, \dots, r_m)$ that the verifier computes itself.

## Picture

![[L22-sumcheck-tree.svg]]
*Left: the exponential tree of Boolean prefix counts. Right: sum-check checks one polynomial per level along a single random path.*

```mermaid
flowchart LR
  A["claim: sum over 2^m points = k"] --> B["P commits to g1(z), degree <= d1"]
  B --> C["V: g1(0) + g1(1) = k ?"]
  C --> D["V: random r1, new claim g1(r1) about 2^(m-1) points"]
  D --> E["... m rounds ..."]
  E --> F["claim about 1 point: V evaluates p_phi(r1..rm)"]
```
*Each round halves the number of Boolean points the claim is about and costs one small polynomial.*

## Example and non-example

- **Example:** $\phi = (x_1 \lor x_2) \land (\lnot x_1 \lor x_2)$ gives $p_\phi = (x_1 + x_2 - x_1x_2)(1 - x_1 + x_1x_2)$, $\#\phi = 2$, and $s_1(z) = \#\phi(z) = -z^2 + z + 1$. Over $\mathbb{F}_{13}$ a prover claiming $k = 3$ must send some $g_1 \ne s_1$, such as $-z^2 + 2z + 1$; with $r_1 = 5$, $r_2 = 3$ it is exposed at the final check, since $p_\phi(5,3) \equiv 1$ while its claim is $3$ ([[L22 Interactive Proofs and Sharp SAT#Worked examples]]).
- **Example:** an unsatisfiable $\phi$ and $k = 0$: this is how sum-check certifies a coNP statement, "no assignment works", which has no known short certificate.
- **Non-example:** $x_1 + x_2 - 2x_1x_2$ agrees with $(x_1 \lor x_2) \land (\lnot x_1 \lor \lnot x_2)$ on $\{0,1\}^2$ but is not $p_\phi$ as defined by the rules. Sum-check works with any agreed low-degree extension, but prover and verifier must use the same one, and the verifier must be able to evaluate it.
- **Non-example:** working modulo a composite number, or modulo a prime $q \le 2^m$. The first breaks the root bound (zero divisors); the second lets $k = \#\phi + q$ pass every check whenever $\#\phi + q \le 2^m$.

## How it is used

1. **#SAT $\in$ IP and coNP $\subseteq$ IP.** Reduce $\overline{SAT} \le_P \#SAT$ by $\phi \mapsto \langle\phi, 0\rangle$, then run sum-check.
2. **Soundness template.** Find the first round where a false claim becomes true; that event needs $r_i$ to be a root of the nonzero polynomial $g_i - s_i$ of degree $\le d_i$, fixed before $r_i$ was drawn; probability $\le d_i/q$; union bound. The same argument proves the [[Schwartz-Zippel Lemma]] one variable at a time.
3. **IP = PSPACE (Shamir).** Arithmetize TQBF: $\forall x$ becomes $p|_{x=0} \cdot p|_{x=1}$, $\exists x$ becomes $1 - (1 - p|_{x=0})(1 - p|_{x=1})$. Degrees would double per quantifier, so insert *linearization* operators $L_y(p) = y\,p|_{y=1} + (1-y)\,p|_{y=0}$, which keep Boolean values and make $p$ linear in $y$ ([Shen 1992](https://doi.org/10.1145/146585.146613)). Each operator is peeled off by one sum-check-style round. The converse $\text{IP} \subseteq \text{PSPACE}$ evaluates the optimal-prover game tree in polynomial space.
4. **Counting more generally.** The same protocol proves claims $\sum_{b \in \{0,1\}^m} g(b) = K$ for any low-degree $g$ the verifier can evaluate once. It certifies values of #P functions ([Valiant 1979](https://doi.org/10.1137/0208032)), for example the permanent.
5. **Beyond CS 601.** Sum-check and low-degree tests are building blocks of the PCP theorem ([Arora et al. 1998](https://doi.org/10.1145/278298.278306)), of delegation protocols where a weak client checks a powerful server ([Goldwasser, Kalai and Rothblum 2015](https://doi.org/10.1145/2699436)), and of many modern succinct proof systems ([Thaler 2022](https://doi.org/10.1561/3300000030)).

## Common mistakes

- Expanding $p_\phi$ into monomials. It can have exponentially many terms; keep it as a formula and evaluate it at one point.
- Forgetting the degree check on $g_i$: without it a cheater interpolates a high-degree polynomial that agrees with the truth almost everywhere.
- Choosing $q$ composite, or $q \le 2^m$, or not rejecting $k > 2^m$.
- Thinking the lie is caught at the first sum check. A careful cheater passes every sum check; only the final evaluation (or luck) decides.
- Reading $\#\phi(r_1)$ at a non-Boolean $r_1$ as a count. It is a field element, the value of a polynomial, and can be "negative".
- Calling the transcript a certificate. Its force comes from the order: the prover commits to $g_i$ before seeing $r_i$.

## Where it appears

- [[L22 Interactive Proofs and Sharp SAT]]: the whole lecture: #SAT, arithmetization, versions 1 and 2 of the protocol, correctness.
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]: the IP model and the statement IP $=$ PSPACE that this method proves.
- [[L19 PSPACE-Completeness]]: TQBF, the problem Shamir's extension arithmetizes.
- [[L17 Approximation Algorithms II]]: the PCP theorem, used there as a black box, is built from these algebraic tools.
- Lab: [Sum-check protocol lab](../../labs/sumcheck-protocol.html); see [[Lab Hub]].

## Sources

- Lund, C., Fortnow, L., Karloff, H. and Nisan, N. (1992). Algebraic methods for interactive proof systems. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146605)
- Shamir, A. (1992). IP = PSPACE. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146609)
- Shen, A. (1992). IP = PSPACE: simplified proof. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146613)
- Valiant, L. G. (1979). The complexity of enumeration and reliability problems. *SIAM J. Computing* 8(3). [link](https://doi.org/10.1137/0208032)
- Arora, S., Lund, C., Motwani, R., Sudan, M. and Szegedy, M. (1998). Proof verification and the hardness of approximation problems. *JACM* 45(3). [link](https://doi.org/10.1145/278298.278306)
- Goldwasser, S., Kalai, Y. T. and Rothblum, G. N. (2015). Delegating computation: interactive proofs for muggles. *JACM* 62(4). [link](https://doi.org/10.1145/2699436)
- Thaler, J. (2022). Proofs, Arguments, and Zero-Knowledge. *Foundations and Trends in Privacy and Security*. [link](https://doi.org/10.1561/3300000030)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §10.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L22 Interactive Proofs and Sharp SAT]]
- [[Schwartz-Zippel Lemma]]
- [[Interactive Proofs]]
- [[Probabilistic Computation and BPP]]
- [[PSPACE-Completeness and TQBF]]
- [[Cook-Levin Theorem]]
- [[Hardness of Approximation]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
