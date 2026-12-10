---
type: "concept"
title: "PSPACE-Completeness and TQBF"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "8.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L19 PSPACE-Completeness]]"
  - "[[Formula Games and Generalized Geography]]"
  - "[[Savitch's Theorem]]"
  - "[[Space Complexity]]"
  - "[[Cook-Levin Theorem]]"
source_urls:
  - "https://doi.org/10.1145/800125.804029"
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=space-intro"
---

# PSPACE-Completeness and TQBF

A language is PSPACE-complete when it is in PSPACE and every PSPACE language reduces to it in polynomial time; it is then the hardest problem a polynomial-space machine can solve. The first and canonical example is TQBF, the set of true fully quantified Boolean formulas ([Stockmeyer and Meyer 1973](https://doi.org/10.1145/800125.804029)). Its hardness proof writes Savitch's reachability recursion as a formula and uses one universal quantifier to keep the formula polynomial.

> [!definition] Definition 8.8 and Theorem 8.9 (Sipser)
> $B$ is **PSPACE-complete** if $B \in \text{PSPACE}$ and $A \le_p B$ for every $A \in \text{PSPACE}$ (only the second condition: **PSPACE-hard**).
> $\text{TQBF} = \{\langle\phi\rangle : \phi = Q_1 x_1 \cdots Q_k x_k\,[\psi] \text{ is a true quantified Boolean formula}\}$, with each $Q_i \in \{\exists, \forall\}$ and every variable bound.
> **Theorem 8.9:** TQBF is PSPACE-complete; in fact $\text{TQBF} \in \text{SPACE}(n)$.

## Intuition

- **Membership is a recursion that reuses space.** Evaluate $\exists x\,\psi$ by trying $x = 0$, erasing, trying $x = 1$. The stack holds one bit per quantifier: linear space, exponential time.
- **Hardness is Savitch written in logic.** "$c_1$ reaches $c_2$ in $\le b$ steps" holds iff there is a midpoint $c_{\text{mid}}$ that splits the path into two halves of length $b/2$. As a formula, two halves would mean two copies per level and $2^{O(n^k)}$ size. The fix:
$$\phi_{c_1,c_2,b} = \exists c_{\text{mid}}\,\forall (c_g, c_h) \in \{(c_1, c_{\text{mid}}), (c_{\text{mid}}, c_2)\}\,\big[\phi_{c_g,c_h,b/2}\big].$$
The $\forall$ asks one subformula to work for both pairs, so the size grows by $O(n^k)$ per level, $O(n^{2k})$ over $O(n^k)$ levels.
- **Why quantifiers fit space:** a $\forall$ is "check both branches, one after the other, in the same memory", which is exactly what space allows and time does not.

## Picture

![[L19-tqbf-three-tries.svg]]
*Three tries at $\phi_{M,w}$: tableau (too tall), pure $\exists$ halving (doubles per level), $\exists\forall$ folding (one spine).*

```mermaid
flowchart LR
  A["A in PSPACE (M, space n^k)"] -->|"phi(M,w): configs as variable blocks"| B["base: Cook-Levin windows, b = 1"]
  B --> C["level b: E c_mid, A (c_g,c_h) in two pairs, one copy of level b/2"]
  C -->|"log t = O(n^k) levels, O(n^k) each"| D["TQBF instance of size O(n^2k)"]
  D -->|"true iff M accepts w"| E["A reduces to TQBF"]
```
*The reduction direction: every PSPACE language maps into TQBF, never the other way round.*

## Example and non-example

- **Example (true):** $\forall x \exists y\,[(x \lor y) \land (\bar x \lor \bar y)]$ is in TQBF: choose $y = \bar x$.
- **Non-example (false):** $\exists y \forall x\,[(x \lor y) \land (\bar x \lor \bar y)]$ is not: for any fixed $y$, $x = y$ breaks a clause. Same matrix, different quantifier order.
- **Special cases:** $\exists x_1 \cdots \exists x_m\,[\psi]$ is SAT and $\forall x_1 \cdots \forall x_m\,[\psi]$ is TAUT, so both $\text{NP}$ and $\text{coNP}$ sit inside PSPACE.
- **Not PSPACE-complete as far as anyone knows:** SAT. It is in PSPACE, but showing SAT is PSPACE-hard would prove $\text{NP} = \text{PSPACE}$, an open problem.

## How it is used

1. **To show $B$ PSPACE-complete:** prove $B \in \text{PSPACE}$, then reduce a known PSPACE-complete problem **to** $B$: $\text{TQBF} \le_p B$ (or $\text{GG} \le_p B$).
2. **Game problems:** read the quantifier prefix as alternating moves; see [[Formula Games and Generalized Geography]].
3. **Collapse arguments:** if a PSPACE-complete problem is in P (or NP), then $\text{P} = \text{PSPACE}$ (or $\text{NP} = \text{PSPACE}$), because P and NP are closed under $\le_p$.
4. **Padding the prefix:** dummy variables that do not occur in $\psi$ make quantifiers strictly alternate without changing truth: $\exists d\,\alpha \equiv \alpha \equiv \forall d\,\alpha$.

## Common mistakes

- Reducing $B$ to TQBF to show hardness. That only proves $B \in \text{PSPACE}$.
- Forgetting membership: hardness alone is not completeness.
- Using polynomial-*space* reductions. They are too strong (the reducer could solve the problem itself); completeness uses polynomial-*time* reductions.
- Believing "linear space" means "fast": the TQBF evaluator is exponential time.
- Stopping at the 2nd try: polynomial *depth* is not polynomial *size* when each level holds two copies.
- Claiming TQBF $\notin$ NP or $\notin$ P. Both are open; each would separate classes.

## Where it appears

- [[L19 PSPACE-Completeness]]: Definition 8.8, Theorem 8.9, the three tries, and the formula game.
- [[L18 Space Complexity]]: Definition 8.8 is introduced on the last slide, and [[Savitch's Theorem]] provides the recursion.
- [[L14 NP and the Cook-Levin Theorem]]: the base case reuses the [[Cook-Levin Theorem]] windows.
- [[Complexity Class Zoo]]: TQBF is the representative complete problem for PSPACE.

## Sources

- Stockmeyer, L. J. and Meyer, A. R. (1973). Word problems requiring exponential time: preliminary report. STOC '73. [link](https://doi.org/10.1145/800125.804029)
- Savitch, W. J. (1970). Relationships between nondeterministic and deterministic tape complexities. *JCSS* 4(2). [link](https://doi.org/10.1016/S0022-0000(70)80006-X)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.3. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L19 PSPACE-Completeness]]
- [[Formula Games and Generalized Geography]]
- [[Savitch's Theorem]]
- [[Space Complexity]]
- [[Cook-Levin Theorem]]
- [[Polynomial-Time Reductions]]
- [[P versus NP]]
- [[Complexity Class Zoo]]
- [[Reduction Atlas]]
