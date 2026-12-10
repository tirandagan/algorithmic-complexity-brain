---
type: "concept"
title: "Pumping Lemma for Context-Free Languages"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "2.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L06 CFL Pumping Lemma and Pushdown Automata]]"
  - "[[Pumping Lemma for Regular Languages]]"
  - "[[Context-Free Grammars]]"
  - "[[Chomsky Normal Form]]"
  - "[[PS3 Problem 1 Coaching]]"
source_urls:
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
  - "https://doi.org/10.1007/BF01694004"
  - "https://doi.org/10.1145/321356.321364"
  - "https://archive.org/details/mathematicaltheo00gins"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=cfl-pumping"
---

# Pumping Lemma for Context-Free Languages

Every long enough string in a context-free language has a parse tree tall enough that some variable repeats on one root-to-leaf path, and the slice of tree between the two copies can be deleted or repeated. So every long string $s$ splits as $uvxyz$ where $v$ and $y$ can be pumped **together**, in lockstep, inside a window of bounded length. Its job in this course is negative: to prove a language is **not** context-free, show that some string in it cannot be pumped this way, whatever split the adversary picks.

> [!theorem] Theorem 2.34 (Sipser; Bar-Hillel, Perles and Shamir 1961): CFL pumping lemma
> If $A$ is context-free, there is a number $p \ge 1$ (the pumping length) such that every $s \in A$ with $|s| \ge p$ can be written $s = uvxyz$ with
> 1. $uv^ixy^iz \in A$ for every $i \ge 0$,
> 2. $|vy| > 0$, and
> 3. $|vxy| \le p$.
>
> Quantifier shape: $\exists p\ \forall s\ (|s| \ge p)\ \exists uvxyz\ \forall i$. The lemma is a necessary condition only.
>
> > [!proof]- Proof sketch
> > Let $G = (V, \Sigma, R, S)$ generate $A$ and let $b \ge 2$ bound the length of right-hand sides. A parse tree of height $h$ (edges on a longest path) yields at most $b^h$ symbols. Set $p = b^{|V|+1}$. For $|s| \ge p$ take a parse tree $\tau$ of $s$ with the **fewest nodes**; its height is at least $|V| + 1$, so a longest path has at least $|V| + 1$ variable nodes, and among the **lowest** $|V| + 1$ of them some variable $R$ repeats. Let $x$ be the yield of the lower $R$ and $vxy$ the yield of the upper $R$. Replacing the upper subtree by the lower one, or the lower by a copy of the upper, gives trees for $uv^ixy^iz$ (condition 1). If $v = y = \epsilon$, the first replacement would be a smaller tree for $s$, contradicting minimality (condition 2). The upper $R$ lies within $|V| + 1$ variables of the bottom of a longest path, so its subtree has height at most $|V| + 1$ and $|vxy| \le b^{|V|+1} = p$ (condition 3).

> [!theorem] Ogden's lemma (Ogden 1968; beyond Sipser)
> If $A$ is context-free there is $p$ such that for every $s \in A$ with at least $p$ positions marked **distinguished**, $s = uvxyz$ where $vy$ contains at least one distinguished position, $vxy$ contains at most $p$ distinguished positions, and $uv^ixy^iz \in A$ for all $i \ge 0$. Marking every position recovers Theorem 2.34.

## Intuition

- Regular pumping uses pigeonhole on **states** along a run; CFL pumping uses pigeonhole on **variables** along a parse-tree path. The repeated variable gives $R \Rightarrow^* vRy$, a self-similar "donut" you can stack or remove.
- $v$ and $y$ sit on **both sides** of $x$ and pump with the **same** exponent. That is why CFLs can keep two counts equal ($a^nb^n$) but not three ($a^nb^nc^n$).
- The window $vxy$ can be **anywhere** in $s$, unlike the regular lemma's $|xy| \le p$ at the front. Your case analysis must slide the window across the whole string.

## Picture

![[L06-pumping-surgery-anim.svg]]
*Notice: deleting the annulus between the two copies of $R$ gives $uxz$; inserting a second copy gives $uv^2xy^2z$. $v$ and $y$ always change together.*

![[L06-pumping-window.svg]]
*Notice the upper panel: for $\#1 = \#2$ and $\#3 = \#4$, the witness $1^p2^p3^p4^p$ loses (the window $v = 1$, $y = 2$ survives), while $1^p3^p2^p4^p$ wins because no window of length $p$ touches both members of a pair.*

```mermaid
flowchart LR
  A["Assume A is a CFL with pumping length p"] --> B["You choose s in A with |s| ≥ p, built from p"]
  B --> C["Adversary chooses ANY split uvxyz with |vy| > 0, |vxy| ≤ p"]
  C --> D["Case analysis: where can the window vxy sit?"]
  D --> E["For each case pick i (often 0 or 2) with uv^i x y^i z not in A"]
  E --> F["Contradiction, so A is not context-free"]
```
*Notice: you control only $s$ and $i$; $p$ and the split belong to the adversary.*

## Example and non-example

**Example ($\{a^nb^nc^n : n \ge 0\}$ is not a CFL; L06 slide 10).** Take $s = a^pb^pc^p$. Since $|vxy| \le p$, the window cannot contain both an $a$ and a $c$. If $v$ or $y$ mixes two letters, $uv^2xy^2z$ is out of order. Otherwise $vy$ adds copies of at most two of the three letters, and at least one letter since $|vy| > 0$, so $uv^2xy^2z$ has unequal counts. Every split fails.

**Example (interleaving, L06 slide 12).** $L_3 = \{w \in \{1,2,3,4\}^* : \#1 = \#2,\ \#3 = \#4\}$ with $s = 1^p3^p2^p4^p$: every window of length $\le p$ misses a 1 or a 2 and misses a 3 or a 4, so pumping up unbalances a pair.

**Non-example ($a^nb^n$ cannot be refuted).** It is context-free, and indeed the split $v = a$, $x = \epsilon$, $y = b$ at the boundary pumps safely forever.

**Non-example (pumpable but not context-free).** $B = \{a^ib^jc^kd^l : i = 0 \text{ or } j = k = l\}$ satisfies the conclusion of Theorem 2.34 (pump the first symbol of $s$), yet $B \cap ab^*c^*d^* = \{ab^nc^nd^n\}$ is not context-free, so $B$ is not either (CFL $\cap$ regular is CFL). Ogden's lemma, with only the $b$'s marked, also refutes $B$ directly.

## How it is used

1. **Template.** Assume $A$ is a CFL with pumping length $p$; pick $s(p) \in A$; consider an arbitrary split with $|vy| > 0$ and $|vxy| \le p$; show some $i$ pushes $uv^ixy^iz$ out of $A$; conclude.
2. **Choose blocks of length at least $p$** so that the window touches at most two adjacent blocks; place the two halves of every constraint farther than $p$ apart.
3. **Handle mixed pieces first**: if $v$ or $y$ contains two different letters, pumping up breaks the block order.
4. **Use both directions of pumping**: for $\{a^ib^jc^k : i \le j \le k\}$ with $s = a^pb^pc^p$, a window without $c$'s needs $i = 2$, a window without $a$'s needs $i = 0$.
5. **Exploit the bound $|vxy| \le p$ quantitatively** for quadratic or exponential languages ($\{a^{n^2}\}$, $\{a^{2^n}\}$): show the required growth would force the window longer than $p$.
6. **Prefer closure when it is shorter**: intersect with a regular language or apply a homomorphism to land on a known non-CFL.
7. **Practice**: [Open the CFL pumping game](../../labs/pumping-game-cfl.html) and try to beat every split, including the trap witness for $L_3$.

## Common mistakes

> [!trap] "$|v| > 0$ and $|y| > 0$."
> Only $|vy| > 0$ is guaranteed. Your argument must survive $v = \epsilon$ or $y = \epsilon$.

> [!trap] "$vxy$ lies in the first $p$ symbols."
> That is the regular lemma's $|xy| \le p$. Here $vxy$ can be anywhere, so check every window position.

> [!trap] "Let $p = 5$" or "one bad split proves it."
> $p$ is the adversary's; your $s$ must be defined for arbitrary $p$, and you must defeat every legal split.

> [!trap] "The language satisfies the pumping conditions, so it is context-free."
> The lemma is not a characterization: $B$ above pumps but is not context-free.

> [!trap] "Any long string works as a witness."
> $1^p2^p3^p4^p$ fails for $L_3$. Choose $s$ so that the constraints you want to break are separated by more than $p$.

## Where it appears

- [[L05 Context-Free Grammars]]: preview with the repeated variable $R$ on a parse-tree path.
- [[L06 CFL Pumping Lemma and Pushdown Automata]]: full proof, the adversary template, three non-CFL examples, non-closure under $\cap$.
- [[L04 GNFAs and the Pumping Lemma]]: the regular version this one generalizes.
- [[PS3 Problem 1 Coaching]]: additive versus multiplicative exponents.

## Sources

- Bar-Hillel, Y., Perles, M., and Shamir, E. (1961). On formal properties of simple phrase structure grammars. [link](https://doi.org/10.1524/stuf.1961.14.14.143)
- Ogden, W. (1968). A helpful result for proving inherent ambiguity. [link](https://doi.org/10.1007/BF01694004)
- Parikh, R. J. (1966). On context-free languages. [link](https://doi.org/10.1145/321356.321364)
- Ginsburg, S. (1966). The Mathematical Theory of Context-Free Languages. [link](https://archive.org/details/mathematicaltheo00gins)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §2.3 (Theorem 2.34). [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Pumping Lemma for Regular Languages]]
- [[Context-Free Grammars]]
- [[Chomsky Normal Form]]
- [[Pushdown Automata]]
- [[L06 CFL Pumping Lemma and Pushdown Automata]]
- [[PS3 Problem 1 Coaching]]
- [[Proof Techniques]]
- [[Midterm Review]]
- [[Lab Hub]]
