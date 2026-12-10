---
type: "concept"
title: "Savitch's Theorem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "8.1, 8.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L18 Space Complexity]]"
  - "[[Space Complexity]]"
  - "[[PSPACE-Completeness and TQBF]]"
  - "[[L19 PSPACE-Completeness]]"
  - "[[Complexity Class Zoo]]"
source_urls:
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1145/800125.804029"
  - "https://doi.org/10.1016/S0019-9958(64)90120-2"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=savitch"
---

# Savitch's Theorem

**A deterministic machine can simulate a nondeterministic one with only the square of its space: $\mathrm{NSPACE}(f(n)) \subseteq \mathrm{SPACE}(f^2(n))$.** The proof asks "can configuration $c_1$ reach $c_2$ in $b$ steps?" by trying every midpoint and solving the two halves *one after the other in the same cells*, so the recursion stack has depth $\log_2 b$ instead of length $b$. The headline corollary is $\mathrm{PSPACE} = \mathrm{NPSPACE}$ ([Savitch 1970](https://doi.org/10.1016/S0022-0000(70)80006-X)).

> [!theorem] Theorem 8.5 (Sipser): Savitch's Theorem
> For any function $f:\mathbb{N}\to\mathbb{R}^+$ with $f(n) \ge n$,
> $$\mathrm{NSPACE}(f(n)) \subseteq \mathrm{SPACE}(f^2(n)).$$
> The same proof works for space-constructible $f(n) \ge \log n$ on machines with a read-only input tape (Sipser §8.4), giving $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$. Consequence (Sipser §8.2): $\mathrm{PSPACE} = \mathrm{NPSPACE}$.

> [!proof]- Proof sketch
> Let NTM $N$ decide $A$ in space $f(n)$, modified to have one accepting configuration $c_{\text{accept}}$ (erase the tape, park the head, then accept). It has at most $t = |Q| \cdot f(n) \cdot |\Gamma|^{f(n)} = 2^{O(f(n))}$ configurations; round $t$ up to a power of 2. Define `CANYIELD(c1, c2, b)`: if $b = 1$, accept iff $c_1 = c_2$ or $c_1$ yields $c_2$ in one step; otherwise for each configuration $c_{\text{mid}}$ of size $f(n)$, run `CANYIELD(c1, cmid, b/2)` and, if it accepts, `CANYIELD(cmid, c2, b/2)` in the same space; accept if both accept; reject if no midpoint works. Accept $w$ iff `CANYIELD(cstart, caccept, t)`. A shortest accepting computation repeats no configuration, so it fits in $t$ steps and has a midpoint. Each frame stores $O(f(n))$ cells; depth $\log_2 t = O(f(n))$; total $O(f^2(n))$.

## Intuition

Nondeterministic space is reachability in a huge implicit maze: rooms are configurations ($2^{O(f)}$ of them), doors are legal steps, and the question is whether the entrance reaches the exit. Walking a path and remembering it costs as much as the path is long, possibly $2^{O(f)}$. Savitch never remembers a path. He remembers only *a claim* "$c_1$ reaches $c_2$ within $b$ steps", splits it at a guessed midpoint into two claims with budget $b/2$, checks the left claim, **forgets everything about it except "yes"**, and checks the right claim in the same cells. Halving $b$ from $2^{O(f)}$ down to 1 takes $O(f)$ levels, and each level stores a constant number of configurations. That is the whole theorem: $O(f)$ levels times $O(f)$ cells.

## Picture

![[L18-savitch-stack-anim.svg]]
*On $c_0 \to \cdots \to c_7$ with $b = 8$: the right half $c_4 \to c_7$ runs in the slots the left half $c_0 \to c_4$ vacated; at most $\log_2 8 + 1 = 4$ frames ($b = 8, 4, 2, 1$) ever coexist.*

```mermaid
flowchart TD
  R["CANYIELD(c0, c7, 8): try cmid = c4"] --> L1["left: CANYIELD(c0, c4, 4)"]
  L1 --> L2["CANYIELD(c0, c2, 2) then CANYIELD(c2, c4, 2), same frame"]
  R --> R1["right, after left returns: CANYIELD(c4, c7, 4) in the left's cells"]
  R1 --> R2["CANYIELD(c4, c6, 2) then CANYIELD(c6, c7, 2), same frame"]
```
*The call tree is wide (time), but any root-to-leaf line is short (space). Any midpoint that works is fine: with midpoints tried in the order $c_0, c_1, \dots$ the first success at the root is actually $c_3$, but the halfway point $c_4$ (used in the animation) shows the symmetry best.*

## Example and non-example

- **Example:** $\overline{ALL_{\mathrm{NFA}}} \in \mathrm{NSPACE}(n)$ by guessing a rejected string (Sipser Example 8.4); Savitch gives $\mathrm{SPACE}(n^2)$, and swapping accept and reject gives $ALL_{\mathrm{NFA}} \in \mathrm{SPACE}(n^2)$.
- **Example:** on a 5-configuration chain, `CANYIELD(c0, c4, 4)` accepts through $c_{\text{mid}} = c_2$ with peak stack $\log_2 4 + 1 = 3$ frames, while `CANYIELD(c0, c4, 3)` rejects because halves of 2 and 1 steps cannot cover distance 4.
- **Non-example (time):** the same midpoint recursion does not put $\mathrm{NP}$ in $\mathrm{P}$. Every level loops over all $2^{O(f)}$ midpoints, so the running time is $2^{O(f^2(n))}$. Space can be reused between the halves; time cannot.
- **Non-example (tightness):** Savitch does not show that the square is needed. Whether $\mathrm{SPACE}(n) = \mathrm{NSPACE}(n)$ (Kuroda's first LBA problem, [Kuroda 1964](https://doi.org/10.1016/S0019-9958(64)90120-2)) or $\mathrm{L} = \mathrm{NL}$ is open.

## How it is used

1. **Class collapse:** $\mathrm{NPSPACE} = \bigcup_k \mathrm{NSPACE}(n^k) \subseteq \bigcup_k \mathrm{SPACE}(n^{2k}) = \mathrm{PSPACE}$. So to show a problem is in $\mathrm{PSPACE}$ you may design a *nondeterministic* polynomial-space algorithm; this is often much simpler (guess a path, a witness string, a split point).
2. **Complements for free:** once the problem is in deterministic space, its complement is too. Pattern: put $\overline{B}$ in $\mathrm{NSPACE}(f)$ by guessing a counterexample, then $B \in \mathrm{SPACE}(f^2)$.
3. **Template for $\mathrm{TQBF}$:** the $\mathrm{PSPACE}$-hardness of $\mathrm{TQBF}$ ([[PSPACE-Completeness and TQBF]]) writes `CANYIELD` as a formula; a universal quantifier over the pair (left half, right half) replaces the reuse of space, keeping the formula polynomial.
4. **Logspace:** with configurations of $O(\log n)$ bits, the same recursion shows $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$, which by the space hierarchy theorem is strictly inside $\mathrm{PSPACE}$.

## Common mistakes

- Running `CANYIELD` from $c_{\text{start}}$ to "an" accepting configuration without first making it unique (or looping over all accepting configurations).
- Storing the two recursive calls side by side; the space bound needs the second call to start only after the first has returned and freed its frames.
- Claiming polynomial time; the time is $2^{O(f^2(n))}$.
- Forgetting that the step bound $b$ itself is stored in binary in each frame: $\log_2 t = O(f(n))$ bits, which is fine, but it must be counted.
- Forgetting where $t$ comes from: it is the number of configurations of size $f(n)$, so $M$ must be able to compute $f(n)$ (space constructibility), or try $f = 1, 2, 3, \dots$ in turn.

## Where it appears

- [[L18 Space Complexity]]: Theorem 8.5, slides 6 to 9, the $\overline{ALL_{\mathrm{NFA}}}$ corollary and $\mathrm{PSPACE} = \mathrm{NPSPACE}$.
- [[L19 PSPACE-Completeness]]: the second and third tries at $\phi_{M,w}$ are Savitch's recursion written in logic.
- [[Space Complexity]]: the inclusion $\mathrm{NSPACE}(t) \subseteq \mathrm{SPACE}(t^2)$ in the time-space chain.
- Lab: [Savitch visualizer](../../labs/savitch-visualizer.html); see [[Lab Hub]].

## Sources

- Savitch, W. J. (1970). Relationships between nondeterministic and deterministic tape complexities. *JCSS* 4(2). [link](https://doi.org/10.1016/S0022-0000(70)80006-X)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., Theorem 8.5, §8.2, §8.4. [link](https://math.mit.edu/~sipser/book.html)
- Stockmeyer, L. J. and Meyer, A. R. (1973). Word problems requiring exponential time. *STOC 1973*. [link](https://doi.org/10.1145/800125.804029)
- Kuroda, S.-Y. (1964). Classes of languages and linear-bounded automata. [link](https://doi.org/10.1016/S0019-9958(64)90120-2)

## Related

- [[L18 Space Complexity]]
- [[Space Complexity]]
- [[PSPACE-Completeness and TQBF]]
- [[L19 PSPACE-Completeness]]
- [[Linear Bounded Automata]]
- [[P versus NP]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
