---
type: "concept"
title: "Log Space and NL"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "8.4, 8.5"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L20 Sublinear Space and NL]]"
  - "[[Immerman-Szelepcsenyi Theorem]]"
  - "[[Savitch's Theorem]]"
  - "[[Space Complexity]]"
  - "[[Complexity Class Zoo]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1016/S0022-0000(75)80050-X"
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://doi.org/10.1109/SFCS.1979.34"
  - "https://doi.org/10.1145/1391289.1391291"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=l-nl"
---

# Log Space and NL

**$\mathrm{L}$ and $\mathrm{NL}$ are the problems a deterministic or nondeterministic machine can solve while remembering only $O(\log n)$ bits: a constant number of pointers into a read-only input.** Both lie inside $\mathrm{P}$, directed reachability ($\mathrm{PATH}$) is complete for $\mathrm{NL}$ under log-space reductions ([Jones 1975](https://doi.org/10.1016/S0022-0000(75)80050-X)), and whether $\mathrm{L} = \mathrm{NL}$ is open. Undirected reachability, by contrast, is in $\mathrm{L}$ ([Reingold 2008](https://doi.org/10.1145/1391289.1391291)).

> [!definition] Definition 8.17 (Sipser) and §8.5: L, NL, log-space reductions, NL-completeness
> In the 2-tape model (read-only input tape, read/write work tape; only work cells count), $\mathrm{L} = \mathrm{SPACE}(\log n)$ and $\mathrm{NL} = \mathrm{NSPACE}(\log n)$.
> A **log-space transducer** adds a write-only, left-to-right output tape; it computes $f$ if it halts with $f(w)$ on the output. $A \le_L B$ if $w \in A \iff f(w) \in B$ for such an $f$.
> $B$ is **$\mathrm{NL}$-complete** if $B \in \mathrm{NL}$ and $A \le_L B$ for all $A \in \mathrm{NL}$.
> Key facts: $\mathrm{L} \subseteq \mathrm{NL} \subseteq \mathrm{P}$ (Corollary 8.26), $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$ (Savitch), $\mathrm{PATH}$ is $\mathrm{NL}$-complete (Theorem 8.25), and if any $\mathrm{NL}$-complete language is in $\mathrm{L}$ then $\mathrm{L} = \mathrm{NL}$ (Corollary 8.24).

## Intuition

Think of the input as a huge book on a lectern: you may turn to any page as often as you like, but you may only write on an index card with room for a few page numbers and counters. A page number costs $\log_2 n$ bits, so "$O(\log n)$ space" means "$O(1)$ bookmarks". With a few bookmarks you can compare the first and last letters of a word, count brackets, or walk through a graph one node at a time. What you cannot do is remember which nodes you have already visited, which is why directed reachability is easy with a lucky guesser (walk and guess) and seems hard without one.

A log-space machine has only $|Q| \cdot n \cdot O(\log n) \cdot d^{O(\log n)} = n^{O(1)}$ configurations. So a deterministic one halts in polynomial time, and a nondeterministic one is just reachability in a polynomial-size configuration graph: that is both why $\mathrm{NL} \subseteq \mathrm{P}$ and why $\mathrm{PATH}$ is complete.

## Picture

![[L20-logspace-landscape.svg]]
*Left: the input and output tapes are free, the $O(\log n)$ work tape is charged. Right: $\mathrm{L} \subseteq \mathrm{NL} = \mathrm{coNL} \subseteq \mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE}$, with $\mathrm{PATH}$ marked as $\mathrm{NL}$-complete.*

```mermaid
flowchart LR
  A["A in NL"] -->|"configuration graph, computed in log space"| P["PATH"]
  P -->|"guess and walk"| NL["NL"]
  NL -->|"BFS on n^O(1) configurations"| PP["P"]
  NL -->|"Savitch"| S["SPACE(log^2 n)"]
  U["UPATH (undirected)"] -->|"Reingold 2008"| L["L"]
```
*Directed reachability carries the whole class; undirected reachability falls to $\mathrm{L}$.*

## Example and non-example

- **Example ($\mathrm{L}$):** $\{ww^{\mathcal R}\}$, balanced parentheses, $\{0^k1^k\}$, adding two binary numbers, and $\mathrm{UPATH}$ (Reingold). Each needs a few counters or pointers.
- **Example ($\mathrm{NL}$):** $\mathrm{PATH}$; $\mathrm{CYCLE}$ (is there a directed cycle?); $\overline{\mathrm{2SAT}}$ via the implication graph (all three are $\mathrm{NL}$-complete); and, by [[Immerman-Szelepcsenyi Theorem]], their complements too.
- **Non-example (model):** a one-tape machine "using $\log n$ space" cannot even hold its input, so sublinear bounds need the read-only input tape.
- **Non-example (reductions):** "$\mathrm{PATH}$ is $\mathrm{NL}$-complete under $\le_p$" is true but empty: under polynomial-time reductions every nontrivial language in $\mathrm{P}$ is $\mathrm{NL}$-hard, so every nontrivial language in $\mathrm{NL}$ is $\mathrm{NL}$-complete, because the reducer can solve the problem itself.
- **Non-example (known separations):** nobody knows a language in $\mathrm{NL} \setminus \mathrm{L}$ or in $\mathrm{P} \setminus \mathrm{NL}$. The only separation in sight is $\mathrm{NL} \subsetneq \mathrm{PSPACE}$, from the space hierarchy theorem ([[Hierarchy Theorems]]).

## How it is used

1. **Showing $X \in \mathrm{L}$:** describe the algorithm by its *registers*: list every number you store and check each is at most polynomial in $n$ (hence $O(\log n)$ bits). Never store a set, a string or a path.
2. **Showing $X \in \mathrm{NL}$:** guess a certificate *one piece at a time* and verify on the fly (a path, a cycle, a chain of implications), keeping only the current piece and a step counter so that every branch halts.
3. **Showing $X$ is $\mathrm{NL}$-hard:** give $\mathrm{PATH} \le_L X$ (or from another $\mathrm{NL}$-complete problem). Describe the output graph or formula by nested loops over counters; the reducer may reread the input but cannot store its output.
4. **Composing:** chain log-space reductions freely: $\le_L$ is transitive because the second machine asks for output symbols one at a time and the first recomputes them (the argument of Sipser Theorem 8.23, which shows that $\mathrm{L}$ is closed under $\le_L$).
5. **Complements:** to put $\overline{X}$ in $\mathrm{NL}$, it suffices to put $X$ in $\mathrm{NL}$ ($\mathrm{NL} = \mathrm{coNL}$). Example: $\mathrm{BIPARTITE} \in \mathrm{NL}$ because "has an odd cycle" is guessable.

## Common mistakes

- Counting the input as space, or forgetting that the input head position is part of a configuration ($\log n$ bits), which is why the theory starts at $\log n$.
- Writing the output of a reduction to the work tape, or reading it back from a write-only tape.
- Using polynomial-time reductions for $\mathrm{NL}$-hardness, or reducing in the wrong direction ($X \le_L \mathrm{PATH}$ only shows $X \in \mathrm{NL}$).
- Deriving $\mathrm{NL} \subseteq \mathrm{P}$ from Savitch: $\log^2 n$ space gives only $n^{O(\log n)}$ time.
- Claiming that a random walk puts $\mathrm{UPATH}$ in $\mathrm{L}$: it gives randomized log space ([Aleliunas et al. 1979](https://doi.org/10.1109/SFCS.1979.34)); determinism is Reingold's theorem.
- Treating $\mathrm{L} \ne \mathrm{NL}$ or $\mathrm{NL} \ne \mathrm{P}$ as known. Both are open.

## Where it appears

- [[L20 Sublinear Space and NL]]: the whole lecture (Definition 8.17, Theorems 8.23 and 8.25, Corollaries 8.24 and 8.26).
- [[L18 Space Complexity]]: Savitch on $O(\log n)$-bit configurations, Problem 18.5.
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]: $\mathrm{NL} \subsetneq \mathrm{PSPACE}$ via the space hierarchy theorem.
- Lab: [NL inductive counting lab](../../labs/nl-inductive-counting.html), Part 1 (PATH by guessing); see [[Lab Hub]].

## Sources

- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.4 and §8.5. [link](https://math.mit.edu/~sipser/book.html)
- Jones, N. D. (1975). Space-bounded reducibility among combinatorial problems. *JCSS* 11(1), 68-85. [link](https://doi.org/10.1016/S0022-0000(75)80050-X)
- Savitch, W. J. (1970). Relationships between nondeterministic and deterministic tape complexities. *JCSS* 4(2). [link](https://doi.org/10.1016/S0022-0000(70)80006-X)
- Aleliunas, R., Karp, R. M., Lipton, R. J., Lovász, L. and Rackoff, C. (1979). Random walks, universal traversal sequences, and the complexity of maze problems. *FOCS 1979*. [link](https://doi.org/10.1109/SFCS.1979.34)
- Reingold, O. (2008). Undirected connectivity in log-space. *JACM* 55(4). [link](https://doi.org/10.1145/1391289.1391291)

## Related

- [[L20 Sublinear Space and NL]]
- [[Immerman-Szelepcsenyi Theorem]]
- [[Savitch's Theorem]]
- [[Space Complexity]]
- [[Hierarchy Theorems]]
- [[Mapping Reducibility]]
- [[The Class P]]
- [[Complexity Class Zoo]]
- [[Reduction Atlas]]
