---
type: "concept"
title: "Space Complexity"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "8.1, 8.2, 8.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L18 Space Complexity]]"
  - "[[Savitch's Theorem]]"
  - "[[PSPACE-Completeness and TQBF]]"
  - "[[Big-O and Time Complexity]]"
  - "[[Complexity Class Zoo]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1109/FOCS.1965.11"
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1007/BF00299636"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=space-complexity"
  - "https://computation-theory-app.vercel.app/learn?topic=space-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=l-nl"
---

# Space Complexity

**Space complexity measures how many tape cells a decider touches, not how many steps it takes.** Because cells can be erased and reused while steps cannot, space is the more forgiving resource: a space bound $t$ always implies a time bound $2^{O(t)}$, nondeterminism costs at most a square (Savitch), and nondeterministic space is closed under complement (Immerman-Szelepcsényi). The polynomial-space class $\mathrm{PSPACE}$ contains all of $\mathrm{NP}$ and sits inside $\mathrm{EXPTIME}$.

> [!definition] Definitions 8.1, 8.2, 8.6 (Sipser): Space complexity and its classes
> A deterministic TM $M$ that halts on all inputs **runs in space** $f(n)$ if on every input of length $n$ it scans at most $f(n)$ cells; a nondeterministic decider runs in space $f(n)$ if **every branch** scans at most $f(n)$ cells. Then
> $$\mathrm{SPACE}(f(n)) = \{L : L \text{ is decided by an } O(f(n))\text{-space TM}\},\quad \mathrm{NSPACE}(f(n)) = \{L : \text{same, nondeterministic}\},$$
> $$\mathrm{PSPACE} = \bigcup_k \mathrm{SPACE}(n^k),\qquad \mathrm{NPSPACE} = \bigcup_k \mathrm{NSPACE}(n^k).$$
> For sublinear bounds the machine gets a read-only input tape and only work-tape cells count: $\mathrm{L} = \mathrm{SPACE}(\log n)$, $\mathrm{NL} = \mathrm{NSPACE}(\log n)$ (Sipser §8.4).

## Intuition

Think of time as a river and space as a whiteboard. Every step of a computation flows past once and is gone, but the whiteboard can be wiped and rewritten as often as you like. A linear-space machine for `SAT` writes one truth assignment, checks it, wipes it, and writes the next: $2^m$ checks on one small board. What limits a space-bounded machine is how many *different pictures* the board can show, its configurations, and that number, $|Q| \cdot f(n) \cdot |\Gamma|^{f(n)} = 2^{O(f(n))}$, controls everything: it bounds the running time of a decider, the size of the configuration graph that Savitch searches, and the length of every useful computation path.

## Picture

![[L18-space-hierarchy.svg]]
*Two equalities ($\mathrm{PSPACE} = \mathrm{NPSPACE}$, $\mathrm{NL} = \mathrm{coNL}$) and two strict separations ($\mathrm{L} \neq \mathrm{PSPACE}$, $\mathrm{P} \neq \mathrm{EXPTIME}$) are theorems; the rest of the chain is open.*

```mermaid
flowchart LR
  T["TIME(t)"] -->|"t steps touch at most t+1 cells"| S["SPACE(t)"]
  S -->|"a TM is a special NTM"| NS["NSPACE(t)"]
  NS -->|"Savitch: midpoint recursion"| S2["SPACE(t^2)"]
  NS -->|"search 2^O(t) configurations"| E["TIME(2^O(t))"]
```
*Read left to right: each arrow is an inclusion and its one-line reason.*

## Example and non-example

- **Example ($\mathrm{SPACE}(n)$, exponential time):** `SAT` by cycling through assignments in the same cells (Sipser Example 8.3). So $\mathrm{NP} \subseteq \mathrm{PSPACE}$.
- **Example ($\mathrm{NSPACE}(n)$):** $\overline{ALL_{\mathrm{NFA}}}$: guess a rejected string one symbol at a time, storing only the current set of NFA states and a counter up to $2^q$ (Sipser Example 8.4). Storing the string itself would cost $2^{O(n)}$ cells.
- **Example ($\mathrm{L}$):** checking whether a string of parentheses is balanced needs only a counter of $O(\log n)$ bits on the work tape.
- **Non-example (confusing space with time):** "this machine uses $O(n)$ space, so it runs in $O(n)$ time." False: `SAT`'s linear-space decider takes $2^m$ rounds. The correct statement is $\mathrm{TIME}(t) \subseteq \mathrm{SPACE}(t) \subseteq \mathrm{TIME}(2^{O(t)})$.
- **Non-example (not a decider):** a nondeterministic machine some of whose branches run forever has no space complexity in Sipser's sense, even if every branch stays in $n$ cells. Add a step counter up to the configuration count to make it a decider.

## How it is used

1. **Membership in a space class:** describe the algorithm, then list *what is on the tape at one moment* (pointers, counters, one candidate object) and add the sizes. Reused cells count once.
2. **Configuration counting:** to bound time from space, or to cap a guessed witness, count $|Q| \cdot (\text{head positions}) \cdot |\Gamma|^{\text{cells}}$ and argue a decider never repeats a configuration.
3. **Nondeterministic guess, then Savitch:** put the complement or the problem itself in $\mathrm{NSPACE}(f)$ with a small guess-and-check, then conclude $\mathrm{SPACE}(f^2)$ by [[Savitch's Theorem]]; deterministic space is closed under complement, so the answer for the complement follows for free.
4. **Hardness:** show $\mathrm{PSPACE}$-completeness by putting the problem in $\mathrm{PSPACE}$ and reducing a known complete problem such as $\mathrm{TQBF}$ to it in polynomial *time* ([[PSPACE-Completeness and TQBF]]).
5. **Games:** a game whose length is polynomially bounded is in $\mathrm{PSPACE}$ by depth-first minimax, which keeps only the current line of play on the tape ([[Formula Games and Generalized Geography]]).

## Common mistakes

- Counting the length of a counter instead of its bits: a counter up to $2^q$ is $q + 1$ bits, not $2^q$ cells.
- Forgetting that a nondeterministic decider must halt on **every** branch, so a guessing loop needs an explicit length cap.
- Using polynomial-*space* reductions for $\mathrm{PSPACE}$-hardness; completeness is defined with polynomial-*time* reductions (Sipser Definition 8.8).
- Believing $\mathrm{PSPACE} = \mathrm{NPSPACE}$ implies $\mathrm{P} = \mathrm{NP}$. Space reuse has no time analogue; $\mathrm{P}$ versus $\mathrm{NP}$ is open, as are $\mathrm{L}$ versus $\mathrm{NL}$, $\mathrm{NP}$ versus $\mathrm{PSPACE}$, $\mathrm{PSPACE}$ versus $\mathrm{EXPTIME}$, and $\mathrm{SPACE}(n)$ versus $\mathrm{NSPACE}(n)$.
- Copying the input into each configuration when the input tape is read-only; for logspace classes the configuration records only the input-head position.

## Where it appears

- [[L18 Space Complexity]]: definitions, time-space inclusions, `SAT`, $ALL_{\mathrm{NFA}}$, Savitch, $\mathrm{PSPACE} = \mathrm{NPSPACE}$.
- [[L19 PSPACE-Completeness]]: $\mathrm{TQBF} \in \mathrm{SPACE}(n)$ and $\mathrm{GG} \in \mathrm{PSPACE}$ by recursive evaluation.
- [[L12 The Computation History Method]]: a [[Linear Bounded Automata|linear bounded automaton]] is a linear-space machine, and Lemma 5.8's configuration count is the first space argument of the course.
- [[L13 Time Complexity]]: the time classes that space is compared against.

## Sources

- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.1 to §8.6. [link](https://math.mit.edu/~sipser/book.html)
- Stearns, R. E., Hartmanis, J. and Lewis, P. M. (1965). Hierarchies of memory limited computations. [link](https://doi.org/10.1109/FOCS.1965.11)
- Savitch, W. J. (1970). Relationships between nondeterministic and deterministic tape complexities. [link](https://doi.org/10.1016/S0022-0000(70)80006-X)
- Immerman, N. (1988). Nondeterministic space is closed under complementation. [link](https://doi.org/10.1137/0217058)
- Szelepcsényi, R. (1988). The method of forced enumeration for nondeterministic automata. [link](https://doi.org/10.1007/BF00299636)

## Related

- [[L18 Space Complexity]]
- [[Savitch's Theorem]]
- [[PSPACE-Completeness and TQBF]]
- [[Formula Games and Generalized Geography]]
- [[Big-O and Time Complexity]]
- [[The Class NP]]
- [[Linear Bounded Automata]]
- [[Complexity Class Zoo]]
