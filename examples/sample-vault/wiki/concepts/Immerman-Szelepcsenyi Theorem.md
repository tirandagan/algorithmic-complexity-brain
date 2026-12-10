---
type: "concept"
title: "Immerman-Szelepcsenyi Theorem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "8.6"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L20 Sublinear Space and NL]]"
  - "[[Log Space and NL]]"
  - "[[Linear Bounded Automata]]"
  - "[[Savitch's Theorem]]"
  - "[[L21 Hierarchy Theorems, BPP and Interactive Proofs]]"
source_urls:
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1007/BF00299636"
  - "https://eatcs.org/index.php/godel-prize?id=383"
  - "https://doi.org/10.1016/S0019-9958(64)90120-2"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=l-nl"
---

# Immerman-Szelepcsenyi Theorem

**Nondeterministic space is closed under complement: $\mathrm{NL} = \mathrm{coNL}$, and more generally $\mathrm{NSPACE}(s(n)) = \mathrm{coNSPACE}(s(n))$ for $s(n) \ge \log n$.** The proof, by Neil Immerman and Róbert Szelepcsényi independently ([Immerman 1988](https://doi.org/10.1137/0217058); [Szelepcsényi 1988](https://doi.org/10.1007/BF00299636)), shows that a guesser can prove "$t$ is **not** reachable from $s$" by first certifying *how many* nodes are reachable and then exhibiting that many, none equal to $t$. It answered Kuroda's second LBA problem after 23 years and earned the 1995 Gödel Prize ([EATCS](https://eatcs.org/index.php/godel-prize?id=383)).

> [!theorem] Theorem 8.27 (Sipser): $\mathrm{NL} = \mathrm{coNL}$
> $\overline{\mathrm{PATH}} = \{\langle G, s, t\rangle : G \text{ has no path from } s \text{ to } t\} \in \mathrm{NL}$. Since $\mathrm{PATH}$ is $\mathrm{NL}$-complete under $\le_L$, this gives $\mathrm{coNL} \subseteq \mathrm{NL}$ and hence equality. Applied to configuration graphs: $\mathrm{NSPACE}(s(n)) = \mathrm{coNSPACE}(s(n))$ for every space-constructible $s(n) \ge \log n$.

> [!proof]- Proof sketch (inductive counting)
> Let $m$ be the number of nodes, $R_d$ the nodes reachable from $s$ by paths of length $\le d$, and $c_d = |R_d|$; $c_0 = 1$.
> *Using a count.* Knowing $c_d$, a branch can certify $t \notin R_d$: for every node $u$, guess whether $u \in R_d$, and if so guess a path of length $\le d$ to prove it (reject the branch if the guess fails); count the proven nodes in $k$; reject the branch if some proven $u$ equals $t$ or if finally $k \ne c_d$. A surviving branch has shown $c_d$ distinct members of $R_d$, none equal to $t$, so $t \notin R_d$.
> *Computing the next count.* $c_{d+1} = 1$ (for $s$) plus the number of $v \ne s$ with an in-edge from $R_d$. For each $v$: re-enumerate $R_d$ as above; if a proven $u$ has $u \to v$, count $v$; if the enumeration ends without such an edge, demand $k = c_d$ and conclude $v \notin R_{d+1}$.
> *Whole machine.* $c_0 = 1$; compute $c_1, \dots, c_m$; certify $t \notin R_m$. Registers: $d, c_d, c_{d+1}, v, u, k$ and the current node and counter of a path guess, each $O(\log m)$ bits. Every surviving branch carries the true counts, and the honest branch survives.

## Intuition

A nondeterministic machine is a perfect *finder*: if a path exists, some branch guesses it. It is a terrible *denier*: no single object proves that nothing exists. Inductive counting converts denial into finding. Suppose a trusted number says "exactly 5 nodes are reachable". Then "t is unreachable" has a short proof: show 5 reachable nodes, with paths, none of them $t$. A liar who hides a node falls short of 5; a liar who invents a node cannot produce its path. The only remaining problem is that the trusted number must itself be computed, and it is, one layer at a time: knowing $c_d$ lets you decide membership in $R_d$ both ways, which is exactly what you need to count $R_{d+1}$.

The machine never stores a layer, only its size. It pays for that with time (it re-guesses each path cubically many times), which space-bounded computation can afford.

## Picture

![[L20-inductive-counting-anim.svg]]
*The layers $R_0 \subseteq R_1 \subseteq R_2$ grow from $s$ while the counts $1, 3, 5, 5, \dots, 5$ appear; then all $c_7 = 5$ reachable nodes are re-found with $k$ counting up to 5, and $t$ never appears.*

```mermaid
flowchart LR
  C0["c(0) = 1"] -->|"re-find R(0), test edges into each v"| C1["c(1)"]
  C1 -->|"re-find R(1)"| C2["c(2)"]
  C2 -->|"..."| CM["c(m) = size of R"]
  CM -->|"re-find c(m) nodes, none is t"| ACC["accept: t unreachable"]
```
*Each arrow is a nondeterministic subroutine that either produces the exact next count or rejects; no branch can produce a wrong count.*

## Example and non-example

- **Example:** on the graph with edges $s \to a$, $s \to b$, $a \to c$, $b \to d$, $c \to d$, $d \to a$, $t \to c$, $e \to t$, $t \to e$ (7 nodes), the counts are $1, 3, 5, 5, 5, 5, 5, 5$, and the final stage re-finds $s, a, b, c, d$: $t$ is certified unreachable. Hiding $c$ in the final stage gives $k = 4 \ne 5$ and the branch rejects.
- **Example (consequence):** $\mathrm{2SAT} \in \mathrm{NL}$ and $\mathrm{BIPARTITE} \in \mathrm{NL}$, because their complements (a contradictory implication cycle, an odd cycle) are guessable.
- **Example (consequence):** the context-sensitive languages, $\mathrm{NSPACE}(n)$, are closed under complement: Kuroda's second LBA problem ([Kuroda 1964](https://doi.org/10.1016/S0019-9958(64)90120-2)), answered "yes".
- **Non-example:** the theorem says nothing about $\mathrm{NP}$ versus $\mathrm{coNP}$, about $\mathrm{L}$ versus $\mathrm{NL}$, or about Kuroda's first LBA problem $\mathrm{SPACE}(n) \stackrel{?}{=} \mathrm{NSPACE}(n)$. All remain open.
- **Non-example (bound):** the proof needs $s(n) \ge \log n$, because a configuration must record the input-head position.

## How it is used

1. **Complement for free:** to show $X \in \mathrm{NL}$ (or $\mathrm{NSPACE}(s)$), it is enough to show $\overline{X} \in \mathrm{NL}$, typically by guessing a bad structure (an odd cycle, a contradictory implication cycle, a rejected string).
2. **Universal statements in NL:** "for every $u$, $u$ cannot reach $v$" becomes nondeterministic. Combined with deterministic loops, $\mathrm{NL}$ can handle alternations like "for all pairs, there is no path" (for example, deciding that a graph is a DAG is in $\mathrm{NL}$: $\mathrm{CYCLE} \in \mathrm{NL}$, so its complement is too).
3. **Template of the proof:** *certify a count, then use the count to certify absence.* Immerman used the same idea to show that the log-space alternation hierarchy collapses to $\mathrm{NL}$: once complements are free, alternating "there exists" and "for all" a bounded number of times adds no power.
4. **Exam pattern:** state the four layers explicitly: what $R_d$ and $c_d$ are; how $c_d$ certifies non-membership; how $c_{d+1}$ is computed; why the space is $O(\log n)$ (list the registers).

## Common mistakes

- Thinking the machine stores $R_d$; it stores only $c_d$.
- Forgetting the check "reject if $k \ne c_d$"; without it a branch could skip nodes and wrongly conclude non-membership.
- Writing the edge test as "$u \to t$" only: then $t = s$ is mishandled (the L20 slide has this slip; Sipser avoids it by starting $c_{d+1}$ at 1 for $s$ and testing $v \ne s$).
- Running the outer loop "for $d = 1$ to $m$" from $c_0$; it should produce $c_1, \dots, c_m$, i.e. $d = 0$ to $m - 1$.
- Concluding $\mathrm{L} = \mathrm{NL}$ or $\mathrm{NP} = \mathrm{coNP}$.
- Stating the general version for $s(n) < \log n$.

## Where it appears

- [[L20 Sublinear Space and NL]]: statement, motivation ($\overline{\mathrm{PATH}}$), and the inductive-counting proof (Theorem 8.27).
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]: full proof recap with NTMs computing functions.
- [[L18 Space Complexity]]: previewed in the story and the "beyond the slides" callout.
- [[Linear Bounded Automata]]: closure of context-sensitive languages under complement.
- Lab: [NL inductive counting lab](../../labs/nl-inductive-counting.html), Part 2, with a lying guesser; see [[Lab Hub]].

## Sources

- Immerman, N. (1988). Nondeterministic space is closed under complementation. *SIAM J. Computing* 17(5), 935-938. [link](https://doi.org/10.1137/0217058)
- Szelepcsényi, R. (1988). The method of forced enumeration for nondeterministic automata. *Acta Informatica* 26(3), 279-284. [link](https://doi.org/10.1007/BF00299636)
- EATCS (1995). Gödel Prize citation: Neil Immerman and Róbert Szelepcsényi. [link](https://eatcs.org/index.php/godel-prize?id=383)
- Kuroda, S.-Y. (1964). Classes of languages and linear-bounded automata. *Information and Control* 7(2). [link](https://doi.org/10.1016/S0019-9958(64)90120-2)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.6, Theorem 8.27. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L20 Sublinear Space and NL]]
- [[Log Space and NL]]
- [[Savitch's Theorem]]
- [[Space Complexity]]
- [[Linear Bounded Automata]]
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
