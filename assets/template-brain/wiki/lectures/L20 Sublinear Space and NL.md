---
type: "lecture"
title: "L20 Sublinear Space and NL"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 20
sipser: "8.4, 8.5, 8.6"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Log Space and NL]]"
  - "[[Immerman-Szelepcsenyi Theorem]]"
  - "[[Savitch's Theorem]]"
  - "[[Space Complexity]]"
  - "[[L18 Space Complexity]]"
  - "[[L21 Hierarchy Theorems, BPP and Interactive Proofs]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1109/FOCS.1965.11"
  - "https://doi.org/10.1016/S0019-9958(64)90120-2"
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://doi.org/10.1016/S0022-0000(75)80050-X"
  - "https://doi.org/10.1007/BF01683259"
  - "https://doi.org/10.1109/SFCS.1979.34"
  - "https://doi.org/10.1016/0304-3975(82)90058-5"
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1007/BF00299636"
  - "https://eatcs.org/index.php/godel-prize?id=383"
  - "https://doi.org/10.1145/1391289.1391291"
  - "https://math.mit.edu/~sipser/book.html"
  - "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=l-nl"
  - "https://computation-theory-app.vercel.app/learn?topic=space-complexity"
---

# L20 Sublinear Space and NL

**Below linear space, only the scratch memory counts, and the central question becomes: how hard is it to find your way through a maze while remembering $O(\log n)$ bits?** With a read-only input tape, $\mathrm{L} = \mathrm{SPACE}(\log n)$ and $\mathrm{NL} = \mathrm{NSPACE}(\log n)$ are meaningful classes, and both sit inside $\mathrm{P}$ because a log-space machine has only polynomially many configurations. Directed reachability ($\mathrm{PATH}$) is the hardest problem in $\mathrm{NL}$ under log-space reductions, so $\mathrm{L} = \mathrm{NL}$ iff $\mathrm{PATH} \in \mathrm{L}$, which is open. The surprise of the lecture is that a guesser can also prove that $t$ is **un**reachable, by counting: $\mathrm{NL} = \mathrm{coNL}$.

> [!abstract] At a glance
> - The 2-tape model (read-only input, $O(\log n)$ work tape), $\mathrm{L}$ and $\mathrm{NL}$; $\{ww^{\mathcal R}\} \in \mathrm{L}$ and $\mathrm{PATH} \in \mathrm{NL}$.
> - Configurations of a log-space machine: $n^{O(1)}$ of them, so $\mathrm{L} \subseteq \mathrm{P}$ and (via the configuration graph) $\mathrm{NL} \subseteq \mathrm{P}$; Savitch gives $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$.
> - Why polynomial-time reductions are useless inside $\mathrm{P}$; log-space transducers, $\le_L$, composition by recomputing output symbols on demand; $\mathrm{PATH}$ is $\mathrm{NL}$-complete, so $\mathrm{PATH} \in \mathrm{L} \Rightarrow \mathrm{L} = \mathrm{NL}$.
> - Undirected reachability: randomized log space (1979), then deterministic log space (Reingold 2008).
> - $\mathrm{NL}$ versus $\mathrm{coNL}$, the Immerman-Szelepcsényi theorem and the inductive-counting proof ($c_0 = 1$, $c_{d+1}$ from $c_d$).
> - Sipser: §8.4 (Definition 8.17), §8.5 (Theorems 8.23, 8.25, Corollaries 8.24, 8.26), §8.6 (Theorem 8.27).
> - Builds on: [[L18 Space Complexity]], [[Savitch's Theorem]], [[Space Complexity]], [[Mapping Reducibility]], [[Polynomial-Time Reductions]].
> - Unlocks: [[Log Space and NL]], [[Immerman-Szelepcsenyi Theorem]], [[L21 Hierarchy Theorems, BPP and Interactive Proofs]], [[Complexity Class Zoo]].

## The story

To talk about memory smaller than the input, you first have to stop charging the machine for holding its input. In 1965 Richard Stearns, Juris Hartmanis and Philip Lewis, in the paper that founded space complexity ([Stearns, Hartmanis and Lewis 1965](https://doi.org/10.1109/FOCS.1965.11)), measured "memory" on machines whose input sits on a separate tape that can be read but is not counted. That convention is exactly the read-only input tape of this lecture, and it is what makes a bound like $\log n$ meaningful: $\log n$ bits is enough to remember a constant number of positions in the input, and not much more.

The question that organizes the lecture was posed as a puzzle about mazes. **Walter Savitch** ([Savitch 1970](https://doi.org/10.1016/S0022-0000(70)80006-X)) called it *threading a maze*: given a directed graph and two rooms, is there a corridor from one to the other? A nondeterministic machine solves it in $O(\log n)$ space by walking and guessing, keeping only "where am I" and "how many steps so far". Savitch showed that a deterministic machine needs at most $O(\log^2 n)$, and nobody has improved that square in more than fifty years.

In 1975 **Neil D. Jones** gave the right tool for comparing problems this small: reductions computed in logarithmic space ([Jones 1975](https://doi.org/10.1016/S0022-0000(75)80050-X)). Under these reductions directed reachability is complete for nondeterministic log space, so the maze question *is* the $\mathrm{L}$ versus $\mathrm{NL}$ question. A year later Jones, Y. Edmund Lien and William Laaser found many more $\mathrm{NL}$-complete problems, including unsatisfiability of 2-CNF formulas ([Jones, Lien and Laaser 1976](https://doi.org/10.1007/BF01683259)).

Undirected mazes turned out to be easier. A random walk eventually visits everything in its connected component, and [Aleliunas, Karp, Lipton, Lovász and Rackoff 1979](https://doi.org/10.1109/SFCS.1979.34) showed that a polynomially long random walk, which needs only a pointer and a counter, decides undirected reachability in randomized log space. [Lewis and Papadimitriou 1982](https://doi.org/10.1016/0304-3975(82)90058-5) gave the undirected problem its own class, symmetric log space. The randomness was finally removed by **Omer Reingold**, who proved that undirected reachability is in deterministic log space ([Reingold 2008](https://doi.org/10.1145/1391289.1391291)), using expander graphs to make every component small in diameter.

The other half of the story is a question from linguistics. In 1964 **S.-Y. Kuroda** asked whether the context-sensitive languages, which are exactly the languages of nondeterministic linear-space machines, are closed under complement ([Kuroda 1964](https://doi.org/10.1016/S0019-9958(64)90120-2)). Most researchers expected "no", by analogy with $\mathrm{NP}$ versus $\mathrm{coNP}$. In 1987 **Neil Immerman** at Yale and **Róbert Szelepcsényi**, a student in Bratislava, independently proved "yes" for every space bound $s(n) \ge \log n$ ([Immerman 1988](https://doi.org/10.1137/0217058); [Szelepcsényi 1988](https://doi.org/10.1007/BF00299636)). Szelepcsényi called the technique "forced enumeration"; today it is called *inductive counting*. They shared the 1995 Gödel Prize ([EATCS](https://eatcs.org/index.php/godel-prize?id=383)).

> [!story] "Among the most surprising results in complexity theory"
> The L20 slides introduce the Immerman-Szelepcsényi theorem with two lines: "Among the most surprising results in complexity theory. Solved a problem that had remained open for over 20 years." (L20 slides, Stevens CS 601). Kuroda asked the question in 1964; the answer arrived in 1987, 23 years later, and it was the opposite of what most people expected.

## Picture it

![[L20-logspace-landscape.svg]]
*Notice which tape is counted: the input and output tapes are free, only the $O(\log n)$ work tape counts. On the right, every inclusion of the chain is drawn, but only $\mathrm{L}, \mathrm{NL} \ne \mathrm{PSPACE}$ is proved; each neighbouring pair is an open question.*

![[L20-inductive-counting-anim.svg]]
*Watch the right panel: the machine never stores the green layers, only the numbers $c_0 = 1, c_1 = 3, c_2 = 5, \dots, c_7 = 5$. In the final stage it re-finds exactly $c_7 = 5$ nodes, each with a guessed path, and $t$ is not among them. The edge $t \to c$ points into the reachable set and is irrelevant.*

```mermaid
flowchart LR
  A["A in NL, decided by NTM M in O(log n) space"] -->|"log-space transducer: list configurations and legal moves"| P["PATH"]
  P -->|"guess the path, keep 2 counters"| NL["NL"]
  P -->|"if PATH is in L"| C["L = NL"]
  Q["PATH-complement"] -->|"inductive counting"| NL
  NL -->|"BFS on configuration graph"| PP["P"]
```
*Every solid arrow into PATH is a log-space reduction pointing from the problem you know nothing about to the one you study. Because PATH is complete, one fact about PATH moves the whole class.*

```mermaid
flowchart TD
  A["c(0) = 1"] --> B["for d = 0 to m-1: compute c(d+1) from c(d)"]
  B --> C["for each v other than s: k = 0, enumerate u"]
  C --> D{"guess: is u in R(d)?"}
  D -->|"yes: guess a path of length at most d"| E["path fails: reject branch"]
  D -->|"yes and path found"| F["k = k + 1, edge u to v? then v counts"]
  D -->|"no: skip u"| C
  F --> C
  C -->|"no edge found and k is not c(d)"| G["reject branch"]
  C -->|"no edge found and k = c(d)"| H["v is not in R(d+1)"]
  B --> I["final: re-find c(m) nodes, none equal t, then accept"]
```
*The only things written down are numbers: $d$, $c_d$, $c_{d+1}$, $v$, $u$, $k$ and the pointer of the current path guess. Each fits in $O(\log n)$ bits.*

## Core ideas

> [!definition] Definition (Sipser §8.4): the 2-tape model for sublinear space
> A machine for sublinear space has a **read-only input tape** holding $w$ (the head may move both ways but never writes) and a **read/write work tape**. Its space usage is the number of **work-tape** cells it scans. Sipser's Definition 8.1 counts every cell, which forces $f(n) \ge n$; this model is how $f(n) < n$ becomes meaningful.

> [!definition] Definition 8.17 (Sipser): L and NL
> $$\mathrm{L} = \mathrm{SPACE}(\log n), \qquad \mathrm{NL} = \mathrm{NSPACE}(\log n),$$
> measured in the 2-tape model. A useful mental model: $O(\log n)$ bits are a constant number of **pointers** into the input (each pointer is a number in $1..n$, i.e. $\lceil \log_2 (n+1)\rceil$ bits) plus counters up to a polynomial.

> [!theorem] Example (lecture; Sipser §8.4 does the same for $\{0^k1^k\}$): $\{ww^{\mathcal R} : w \in \Sigma^*\} \in \mathrm{L}$
> Keep two pointers, $i$ (from the left) and $j = n + 1 - i$ (from the right). Reject if $n$ is odd. For $i = 1, \dots, n/2$: move the input head to position $i$, read the symbol, remember it in the finite control, move to position $j$, compare. Accept if all comparisons match. The work tape holds $i$, $j$ and a scratch counter for moving the head: $O(\log n)$ bits.

> [!theorem] Example 8.19 (Sipser): $\mathrm{PATH} \in \mathrm{NL}$
> $\mathrm{PATH} = \{\langle G, s, t\rangle : G \text{ is a directed graph with a path from } s \text{ to } t\}$. With $m$ nodes: set $\mathit{cur} = s$; repeat at most $m$ times: if $\mathit{cur} = t$ accept; guess a node $v$, scan the input to check that $(\mathit{cur}, v)$ is an edge (reject this branch if not), set $\mathit{cur} = v$. Reject when the counter runs out. Work tape: $\mathit{cur}$ and the counter, $O(\log m)$ bits. Some branch accepts iff a path exists; the counter makes every branch halt.

> [!definition] Definition (Sipser §8.4): configuration of a log-space machine
> A configuration of $M$ on $w$ is $(q, p_1, p_2, t)$: the state, the input-head position, the work-head position and the work-tape contents. The input $w$ is **not** part of it, because it never changes.

> [!theorem] Theorem (L20 slide "Log space properties"; Sipser §8.4): $\mathrm{L} \subseteq \mathrm{P}$
> A machine deciding $A$ in space $O(\log n)$ runs in polynomial time.

> [!proof]- Proof sketch
> Count configurations: $|Q| \cdot n \cdot O(\log n) \cdot d^{O(\log n)}$ where $d$ is the work alphabet size. Since $d^{c\log n} = n^{c \log d}$, this is $n^{O(1)}$, say at most $n^k$. A deterministic decider never repeats a configuration (it would loop forever), so it halts within $n^k$ steps.

> [!theorem] Theorem (L20 slide "Log space properties"; Sipser §8.4): $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$
> Savitch's theorem holds for $f(n) \ge \log n$ in the 2-tape model. See [[Savitch's Theorem]].

> [!proof]- Proof sketch
> Run `CANYIELD` on configurations of the $O(\log n)$-space NTM. A configuration has $O(\log n)$ bits, there are $t = n^{O(1)}$ of them, so the recursion depth is $\log_2 t = O(\log n)$ and each frame stores $O(\log n)$ bits: $O(\log^2 n)$ in total. Calls read the shared input tape directly; nothing about $w$ is copied.

> [!theorem] Corollary 8.26 (Sipser): $\mathrm{NL} \subseteq \mathrm{P}$
> Every language in $\mathrm{NL}$ is decidable in polynomial time.

> [!proof]- Proof sketch
> (Slide "NL properties".) Let NTM $M$ decide $A$ in space $O(\log n)$. The **configuration graph** $G_{M,w}$ has one node per configuration ($n^{O(1)}$ nodes) and an edge $c_i \to c_j$ when $c_i$ can yield $c_j$ in one step. $M$ accepts $w$ iff $G_{M,w}$ has a path from $c_{\text{start}}$ to an accepting configuration (add one sink node $c_{\text{accept}}$ fed by all accepting configurations). Build the graph and run BFS: polynomial time. (Sipser derives the same corollary from Theorem 8.25: $\mathrm{PATH} \in \mathrm{P}$ and $\mathrm{P}$ is closed under $\le_L$.) Note that $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$ does **not** give this: $\log^2 n$ space only bounds time by $2^{O(\log^2 n)} = n^{O(\log n)}$.

> [!theorem] Theorem (L20 slide "L vs NL"): the chain
> $$\mathrm{L} \subseteq \mathrm{NL} \subseteq \mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE}, \qquad \mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n) \subsetneq \mathrm{PSPACE}.$$
> The strict inclusion is the space hierarchy theorem (Sipser §9.1, taught in [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]): $\mathrm{SPACE}(\log^2 n) \subsetneq \mathrm{SPACE}(n)$. So $\mathrm{L} \ne \mathrm{PSPACE}$ and $\mathrm{NL} \ne \mathrm{PSPACE}$, and at least one of the four inclusions in the chain is strict. **Which one is open**; $\mathrm{L} \stackrel{?}{=} \mathrm{NL}$ and $\mathrm{L} \stackrel{?}{=} \mathrm{P}$ are both unsolved.

> [!theorem] Theorem (L20 slide "Reducibility"): polynomial-time reductions are useless inside P
> If $A \in \mathrm{P}$ and $B \ne \emptyset, \Sigma^*$, then $A \le_p B$. So under $\le_p$ every nontrivial language in $\mathrm{P}$ is "complete" for $\mathrm{P}$, every nontrivial language in $\mathrm{NL}$ is "complete" for $\mathrm{NL}$, and the notion says nothing.

> [!proof]- Proof sketch
> Fix $y \in B$ and $z \notin B$. The reduction $f$ decides $w \in A$ in polynomial time itself and outputs $y$ if yes, $z$ if no. Then $w \in A \iff f(w) \in B$. (The slide writes the hypothesis as "$A, B \ne \emptyset, \Sigma^*$"; only $B$ needs it.) The fix is a reduction that (unless $\mathrm{L} = \mathrm{NL}$) is too weak to solve an $\mathrm{NL}$-complete problem on its own: one that runs in log space.

> [!definition] Definition (Sipser §8.5): log-space transducer, $\le_L$
> A **log-space transducer** has three tapes: a read-only input tape, a read/write work tape of $O(\log n)$ cells, and a **write-only output tape** whose head only moves right. It computes $f$ if on every $w$ it halts with $f(w)$ on the output tape; $f$ is then **log-space computable**. $A$ is **log-space reducible** to $B$, written $A \le_L B$, if $A \le_m B$ via a log-space computable $f$.
> Every log-space transducer runs in polynomial time (its configurations, which exclude the output tape, number $n^{O(1)}$), so $|f(w)| = n^{O(1)}$ and $A \le_L B \Rightarrow A \le_p B$.

> [!definition] Definition (Sipser §8.5): NL-complete
> $B$ is **$\mathrm{NL}$-complete** if (1) $B \in \mathrm{NL}$ and (2) $A \le_L B$ for every $A \in \mathrm{NL}$.

> [!theorem] Theorem 8.23 (Sipser): $\mathrm{L}$ is closed under $\le_L$
> If $A \le_L B$ and $B \in \mathrm{L}$, then $A \in \mathrm{L}$. The same argument shows $\le_L$ is transitive and $\mathrm{NL}$ is closed under $\le_L$.

> [!proof]- Proof sketch
> Let $M_1$ compute $f$ in log space and $M_2$ decide $B$ in log space. The obvious plan, write $f(w)$ down and run $M_2$ on it, fails: $f(w)$ can have polynomial length. Instead simulate $M_2$ and keep only the **position** $i$ of its input head on $f(w)$ (a number up to $n^{O(1)}$, so $O(\log n)$ bits). Whenever $M_2$ needs symbol $i$, restart $M_1$ on $w$ from the beginning, count the symbols it outputs without storing them, and keep only the $i$-th. Space: $M_2$'s work tape, $M_1$'s work tape, and two $O(\log n)$-bit counters. Time is wasted, space is not.

> [!theorem] Corollary 8.24 (Sipser): one complete problem decides L versus NL
> If any $\mathrm{NL}$-complete language is in $\mathrm{L}$, then $\mathrm{L} = \mathrm{NL}$.

> [!theorem] Theorem 8.25 (Sipser): PATH is NL-complete (Jones 1975)
> $\mathrm{PATH} \in \mathrm{NL}$, and $A \le_L \mathrm{PATH}$ for every $A \in \mathrm{NL}$.

> [!proof]- Proof sketch
> Membership is Example 8.19. For hardness let NTM $M$ decide $A$ in space $c\log n$, with one accepting configuration $c_{\text{accept}}$ (erase the work tape, park both heads, then accept). Map $w$ to $\langle G_{M,w}, c_{\text{start}}, c_{\text{accept}}\rangle$. The transducer (the two "PATH is NL-complete" slides):
> 1. *Nodes:* for every string of length $c\log n$ (plus head positions), test whether it is a legal configuration and output it if so.
> 2. *Edges:* for every pair $(c_i, c_j)$, read the input symbol under $c_i$'s input head (the position is written in $c_i$), check whether $\delta$ allows $c_i \to c_j$, and output the edge if so.
> 3. Output $c_{\text{start}}$ and $c_{\text{accept}}$.
> It stores two configurations and loop counters: $O(\log n)$ space. Correctness: $w \in A$ iff some branch of $M$ accepts iff $c_{\text{start}}$ reaches $c_{\text{accept}}$.

> [!theorem] Beyond the slides' proofs: undirected reachability
> $\mathrm{UPATH} = \{\langle G, s, t\rangle : G \text{ undirected}, s \text{ connected to } t\}$. A random walk of polynomial length from $s$ finds $t$ with high probability when they are connected, using only a pointer and a counter: one-sided-error randomized log space ([Aleliunas et al. 1979](https://doi.org/10.1109/SFCS.1979.34)). [Reingold 2008](https://doi.org/10.1145/1391289.1391291) proved $\mathrm{UPATH} \in \mathrm{L}$ deterministically. The **directed** problem remains the open one: $\mathrm{PATH} \in \mathrm{L}$ iff $\mathrm{L} = \mathrm{NL}$.

> [!definition] Definition (Sipser §8.6): coNL and the complement of PATH
> $\mathrm{coNL} = \{A : \overline{A} \in \mathrm{NL}\}$. $\overline{\mathrm{PATH}} = \{\langle G, s, t\rangle : \text{no path from } s \text{ to } t\} \in \mathrm{coNL}$. Guessing a path proves reachability; there is no obvious short object whose existence proves *non*-reachability.

> [!theorem] Observation (slide "NL vs. co-NL"): $\overline{\mathrm{PATH}} \in \mathrm{NL} \Rightarrow \mathrm{NL} = \mathrm{coNL}$
> If $A \in \mathrm{coNL}$, then $\overline{A} \in \mathrm{NL}$, so $\overline{A} \le_L \mathrm{PATH}$ by some $f$, and the same $f$ gives $A \le_L \overline{\mathrm{PATH}}$. If $\overline{\mathrm{PATH}} \in \mathrm{NL}$, closure under $\le_L$ gives $A \in \mathrm{NL}$. So $\mathrm{coNL} \subseteq \mathrm{NL}$, and complementing both sides gives equality.

> [!theorem] Theorem 8.27 (Sipser): $\mathrm{NL} = \mathrm{coNL}$ (Immerman 1988; Szelepcsényi 1988)
> $\overline{\mathrm{PATH}} \in \mathrm{NL}$. More generally $\mathrm{NSPACE}(s(n)) = \mathrm{coNSPACE}(s(n))$ for every space-constructible $s(n) \ge \log n$. See [[Immerman-Szelepcsenyi Theorem]].

> [!proof]- Proof sketch (inductive counting, the four "NL = coNL" slides)
> *Functions.* An NTM **computes** $f$ if on every $w$ all branches either reject or halt with $f(w)$ on the tape, and at least one branch does not reject.
> *Notation.* $m$ = number of nodes; $R_d$ = nodes reachable from $s$ by a path of length $\le d$; $c_d = |R_d|$. So $R_0 = \{s\}$, $c_0 = 1$, and $R_m = R$, the set of all nodes reachable from $s$.
> *Step 1 (the count certifies NO).* If an NL machine knows $c_d$, it can decide "$t \in R_d$?" both ways: $k \leftarrow 0$; for each node $u$, guess whether $u \in R_d$; if yes, guess a path of length $\le d$ from $s$ to $u$ (reject the branch if the guess fails), and if $u = t$ output YES, else $k \leftarrow k + 1$. At the end, if $k \ne c_d$ reject, else output NO. A surviving NO-branch has exhibited $c_d$ distinct members of $R_d$, all different from $t$; since $|R_d| = c_d$, $t \notin R_d$.
> *Step 2 (the count is computable).* From $c_d$ compute $c_{d+1}$: start with $c_{d+1} = 1$ (for $s$); for each $v \ne s$, re-enumerate $R_d$ as in step 1 with a fresh counter $k$; if some verified $u$ has an edge $u \to v$, then $v \in R_{d+1}$, increment $c_{d+1}$ and move to the next $v$; if the enumeration ends with no such edge, require $k = c_d$ (else reject), and conclude $v \notin R_{d+1}$. (A node $v \ne s$ in $R_d$ is caught too, because its predecessor on its path is in $R_d$.)
> *Step 3.* $c_0 = 1$; compute $c_1, c_2, \dots, c_m$; run step 1 with $c_m$ and accept iff the answer is NO.
> *Space.* $d$, $c_d$, $c_{d+1}$, $v$, $u$, $k$ and the current node and step counter of the path guess: a constant number of $O(\log m)$-bit registers. *Correctness.* Every branch that survives has the exact counts (skipping a needed $u$ fails the $k = c_d$ test; inventing a $u$ fails the path guess), and the branch that guesses honestly survives. So $\overline{\mathrm{PATH}} \in \mathrm{NL}$.

## Constructions step by step

**1. Pointers instead of copies: $\{ww^{\mathcal R}\}$ in log space.**
1. Count $n$ with a binary counter (one pass); reject if $n$ is odd.
2. For $i = 1$ to $n/2$: walk the input head to cell $i$ (using a scratch counter), remember $w_i$ in the state, walk to cell $n + 1 - i$, compare.
3. Accept if every comparison succeeds.
- *Why it works:* the input can be reread as often as you like; only positions are stored.
- *Space:* three counters of $\lceil\log_2(n+1)\rceil$ bits. *Time:* $O(n^2)$ head moves.

**2. Guessing a path for PATH.**
1. $\mathit{cur} \leftarrow s$, $\mathit{steps} \leftarrow 0$.
2. If $\mathit{cur} = t$, accept. If $\mathit{steps} = m$, reject this branch.
3. Guess $v$; scan the edge list on the input for $(\mathit{cur}, v)$; reject this branch if absent.
4. Overwrite $\mathit{cur} \leftarrow v$, increment $\mathit{steps}$, go to 2.
- *Why it works:* a path exists iff a shortest one (at most $m - 1$ edges) exists, and some branch guesses it.
- *Space:* $2\lceil\log_2(m+1)\rceil$ bits. A branch never remembers where it has been.

**3. Composing log-space reductions (Theorem 8.23).**
1. Simulate $M_2$ (the decider for $B$) with a counter $i$ for its input-head position on $f(w)$.
2. When $M_2$ moves left or right, update $i$.
3. When $M_2$ reads, rerun $M_1$ on $w$ from scratch with an output counter; discard every output symbol except the $i$-th; hand that one to $M_2$.
- *Why it works:* $M_1$ is deterministic, so each rerun produces the same $f(w)$.
- *Space:* work tapes of $M_1$ and $M_2$ plus two $O(\log n)$ counters. *Time:* polynomial (polynomially many reruns of a polynomial-time transducer).

**4. The PATH hardness reduction (Theorem 8.25).**
1. Normalize the NTM $M$: work space at most $c\log n$, a single accepting configuration.
2. Enumerate candidate configurations in lexicographic order (state, input-head position, work-head position, work contents); output the legal ones as nodes.
3. Enumerate pairs $(c_i, c_j)$; consult $w$ at $c_i$'s input-head position; output $(c_i, c_j)$ if it is a legal move.
4. Output $c_{\text{start}}$ (start state, heads at the left, blank work tape) and $c_{\text{accept}}$.
- *Size:* $n^{O(1)}$ nodes and edges. *Space:* $O(\log n)$, two configurations at a time.

**5. Inductive counting (Theorem 8.27).**
1. $c_0 \leftarrow 1$.
2. For $d = 0$ to $m - 1$: compute $c_{d+1}$ from $c_d$ by the double loop over $v$ and $u$ (step 2 of the proof), rejecting whenever a path guess fails or $k \ne c_d$.
3. Final stage: $k \leftarrow 0$; for each $u$, guess membership; verify by a path of length $\le m$; if $u = t$ reject; else $k \leftarrow k + 1$.
4. If $k = c_m$ accept, else reject.
- *Why it works:* induction on $d$: on every surviving branch, the stored $c_d$ equals $|R_d|$.
- *Space:* about eight $O(\log m)$-bit registers. *Time:* polynomial on each branch, about $m^3$ path guesses of length up to $m$.

> [!note] Two slips on the "NL = coNL - Inductive Counting" slide, and how to read them
> (1) The slide that computes $\mathit{path}_{d+1}$ checks only "if $u$ has an edge to $t$". That misses $t = s$ (no self-loop): $s \in R_{d+1}$ always. Read it as "if $u = t$ or $u$ has an edge to $t$" (or treat $s$ separately, as Sipser does by starting $c_{d+1}$ at 1 and testing only $v \ne s$). For $t \ne s$ the edge test suffices, because a node of $R_d$ other than $s$ has its predecessor in $R_d$. (2) The final algorithm says "$c_0 = 1$; compute each $c_{d+1}$ from $c_d$ for $d = 1$ to $m$"; the loop should run $d = 0$ to $m - 1$ so that it produces $c_1, \dots, c_m$.

## Run it

> [!lab] NL and inductive counting lab
> [Open the NL inductive counting lab](../../labs/nl-inductive-counting.html): Part 1 lets you be the PATH guesser on a directed graph while the lab shows the whole work tape (current node and step counter). Part 2 runs the Immerman-Szelepcsényi machine event by event: $c_0, c_1, \dots, c_m$ fill in, the registers $d, c_d, c_{d+1}, v, u, k$ are visible, and the "reject if $k \ne c_d$" check fires when you play a lying guesser. Presets: the animation graph, a reachable $t$ at distance 3, a slow-growing chain, and a long detour; or generate a random graph and edit its edges. More labs: [[Lab Hub]].
> Companion app: [L, NL, and NL = coNL](https://computation-theory-app.vercel.app/learn?topic=l-nl) · [Space complexity](https://computation-theory-app.vercel.app/learn?topic=space-complexity)

1. **Try** the animation graph and turn on "Shade $R_d$". **Predict** $c_1$, $c_2$ and the first $d$ with $c_d = c_{d+1}$. **Check**: $c_1 = 3$, $c_2 = 5$, and $c_2 = c_3$; the machine still runs to $c_7$, because it does not know that the layers have stopped growing (it never sees them).
2. **Try** the "Reachable $t$" preset with the liar "skip a node that IS reachable", stage "final", node $t$. **Predict** what happens when the liar hides $t$ to fake a NO. **Check**: the final count gives $k = 5$ while $c_m = 6$, so the branch rejects; the honest branch also rejects (it finds $t$). Every branch rejects: no NO can be faked.
3. **Try** the animation graph with the liar skipping $b$ while computing $c_2$ (layer $d = 1$). **Predict** which candidate $v$ exposes the lie. **Check**: $v = a, b, c$ still find in-edges (from $s$, $s$ and $a$), but $v = d$ needs $b$: the enumeration ends with $k = 2 \ne c_1 = 3$, and the branch rejects there.

## Worked examples

**Worked example 1: counting configurations of a concrete log-space machine.**
Let $M$ have $|Q| = 10$ states, work alphabet $\{0, 1, \sqcup\}$ ($d = 3$) and work space $2\lceil\log_2 n\rceil$ cells. Take $n = 1024$, so the work tape has 20 cells.
- Input-head positions: $n = 1024$ (ignore the end markers). Work-head positions: 20. Work contents: $3^{20} = 3{,}486{,}784{,}401$.
- Configurations: $10 \cdot 1024 \cdot 20 \cdot 3^{20} \approx 7.1 \times 10^{14}$. In general $3^{2\log_2 n} = n^{2\log_2 3} \approx n^{3.17}$, so the count is $O(n^{4.17}\log n)$: polynomial, as $\mathrm{L} \subseteq \mathrm{P}$ requires.
- One configuration is written in about $4 + 11 + 5 + 40 = 60$ bits (state, input head, work head, 20 cells at 2 bits each): $O(\log n)$, which is what the PATH reduction and Savitch's recursion need.
- Contrast: with $\sqrt n$ work cells the same count is $2^{\Theta(\sqrt n)}$; the configuration graph is no longer polynomial, and nothing like $\mathrm{NL} \subseteq \mathrm{P}$ follows.

**Worked example 2: inductive counting by hand on the animation graph.**
Nodes $s, a, b, c, d, t, e$ ($m = 7$); edges $s \to a$, $s \to b$, $a \to c$, $b \to d$, $c \to d$, $d \to a$, $t \to c$, $e \to t$, $t \to e$.

| $d$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $R_d$ | $\{s\}$ | $+a, b$ | $+c, d$ | same | same | same | same | same |
| $c_d$ | 1 | 3 | 5 | 5 | 5 | 5 | 5 | 5 |

Computing $c_2$ from $c_1 = 3$ (nodes enumerated in the order $s, a, b, c, d, t, e$):
- $v = a$: verify $u = s$ ($k = 1$), edge $s \to a$: $a \in R_2$, $c_2 = 2$. $v = b$: same via $s \to b$, $c_2 = 3$.
- $v = c$: $u = s$ ($k = 1$, no edge), $u = a$ by the path $s \to a$ ($k = 2$), edge $a \to c$: $c_2 = 4$.
- $v = d$: $u = s, a$ (no edges), $u = b$ by $s \to b$ ($k = 3$), edge $b \to d$: $c_2 = 5$.
- $v = t$: $u = s, a, b$ verified ($k = 3$), no edge into $t$; $c, d, t, e$ skipped. $k = 3 = c_1$, so $t \notin R_2$. Same for $v = e$.
- Result $c_2 = 5$. Final stage with $c_7 = 5$: re-find $s, a, b, c, d$ by the paths $s$, $s\to a$, $s \to b$, $s \to a \to c$, $s \to b \to d$; $k = 5 = c_7$ and $t$ never appeared, so the branch accepts: $\langle G, s, t\rangle \in \overline{\mathrm{PATH}}$.
- The edge $t \to c$ is never used: edges *into* $R$ do not matter, only edges *out of* $R$ would.

**Worked example 3: the lying guesser.**
Same graph, but the guesser hides $b$ whenever it enumerates $R_1$. For $v = a, b$ it finds $s$ first; for $v = c$ it finds $a$ before reaching $b$, so the lie is invisible so far. For $v = d$ the only in-edges come from $c$ (not in $R_1$) and $b$ (hidden). The enumeration ends with $k = 2$ (only $s$ and $a$) while $c_1 = 3$: **reject**. A lie that never changes a decision is harmless (the counts stay right); a lie that would change a decision always triggers the count check. In the final stage the check is unavoidable, because the stage always enumerates everything: hiding any reachable node, in particular $t$, gives $k < c_m$.

## Practice problems

**Problem 20.1 (easy).** Let $\mathrm{BAL}$ be the set of balanced strings of parentheses over $\{(, )\}$. (a) Show $\mathrm{BAL} \in \mathrm{L}$. (b) A student says "a stack is needed, and a stack can grow to $n/2$ symbols, so $\mathrm{BAL} \notin \mathrm{L}$". What is wrong?

> [!example]- Solution
> (a) Scan left to right with a binary counter $h$ (the current depth): $($ increments, $)$ decrements; reject if $h$ would become negative; accept iff $h = 0$ at the end. $h \le n$, so $\lceil \log_2(n+1)\rceil$ bits suffice.
> (b) With a single bracket type the stack content is determined by its height ($(((\cdots$), so storing the height in binary is enough. Space lower bounds must hold for **every** algorithm, not for one. (With two bracket types, $\mathrm{BAL}_2$ is still in $\mathrm{L}$: for each closing bracket, find its partner by a depth-counting scan to the left and compare types, using a few pointers.)

**Problem 20.2 (medium).** $\mathrm{CYCLE} = \{\langle G\rangle : G \text{ is a directed graph with a directed cycle}\}$. Prove that $\mathrm{CYCLE}$ is $\mathrm{NL}$-complete.

> [!example]- Solution
> *Membership.* Guess a start node $v$; guess a walk of between 1 and $m$ steps (checking each edge on the input), accept if it returns to $v$. Space: $v$, the current node and a counter.
> *Hardness: $\mathrm{PATH} \le_L \mathrm{CYCLE}$.* Given $\langle G, s, t\rangle$ with $m$ nodes, build the layered graph $G'$ with nodes $(v, i)$ for $v \in V$, $0 \le i \le m - 1$; edges $(u, i) \to (v, i+1)$ for every edge $(u, v)$ of $G$ and $(v, i) \to (v, i+1)$ for every $v$ ("wait"), for $i \le m - 2$; and one back edge $(t, m-1) \to (s, 0)$. Every edge except the back edge increases $i$, so every cycle uses the back edge, and a cycle exists iff $(s, 0)$ reaches $(t, m-1)$, iff $G$ has a walk from $s$ to $t$ of length at most $m - 1$ (padded with waits), iff $\langle G, s, t\rangle \in \mathrm{PATH}$.
> *Log space:* loop over $i$, $u$, $v$ with counters, and print an edge after checking $(u, v)$ on the input. Note why the layering is needed: adding $t \to s$ to $G$ itself fails, because $G$ may already contain a cycle elsewhere.

**Problem 20.3 (medium).** Let $\mathrm{2SAT}$ be the satisfiable 2-CNF formulas. Show $\overline{\mathrm{2SAT}} \in \mathrm{NL}$ and conclude $\mathrm{2SAT} \in \mathrm{NL}$. (You may use the implication-graph lemma, but sketch why it holds.)

> [!example]- Solution
> *Implication graph.* For $\phi$ with variables $x_1..x_n$, the graph $G_\phi$ has the $2n$ literals as nodes and, for each clause $(a \lor b)$, the edges $\bar a \to b$ and $\bar b \to a$.
> *Lemma.* $\phi$ is unsatisfiable iff for some $x$ there are paths $x \leadsto \bar x$ and $\bar x \leadsto x$. ($\Leftarrow$) Each edge is a valid implication, so any satisfying assignment would make $x \to \bar x$ and $\bar x \to x$ both true, impossible. ($\Rightarrow$, sketch) If no such $x$ exists, repeatedly pick an unassigned literal $\ell$ with no path $\ell \leadsto \bar\ell$, set every literal reachable from $\ell$ true; no conflict can arise, and this satisfies all clauses.
> *NL machine for $\overline{\mathrm{2SAT}}$:* guess $x$; guess a path from $x$ to $\bar x$ and then from $\bar x$ to $x$, computing edges of $G_\phi$ on demand by scanning $\phi$. Space $O(\log n)$.
> *Conclusion:* $\mathrm{2SAT} \in \mathrm{coNL} = \mathrm{NL}$ by Theorem 8.27. (In fact $\overline{\mathrm{2SAT}}$ is $\mathrm{NL}$-complete; [Jones, Lien and Laaser 1976](https://doi.org/10.1007/BF01683259).)

**Problem 20.4 (medium-hard).** $\mathrm{BIPARTITE} = \{\langle G\rangle : G \text{ undirected and 2-colourable}\}$. (a) Show $\overline{\mathrm{BIPARTITE}} \in \mathrm{NL}$ and conclude $\mathrm{BIPARTITE} \in \mathrm{NL}$. (b) Explain why Reingold's theorem even gives $\mathrm{BIPARTITE} \in \mathrm{L}$.

> [!example]- Solution
> (a) $G$ is not bipartite iff it has an odd cycle iff it has a closed walk of odd length (a closed odd walk always contains an odd cycle). An odd cycle has length at most $m$, so: guess a start $v$, walk at most $m$ steps keeping the current node, a step counter and the parity bit, accept if you return to $v$ with odd parity. Space $O(\log m)$. Then $\mathrm{BIPARTITE} \in \mathrm{coNL} = \mathrm{NL}$.
> (b) Build the double cover $G^{(2)}$: nodes $(v, b)$ with $b \in \{0, 1\}$, and edges $(u, b)$ to $(v, 1 - b)$ for each edge $\{u, v\}$. $G$ has an odd closed walk through $v$ iff $(v, 0)$ and $(v, 1)$ are connected in $G^{(2)}$. Loop over $v$ and run Reingold's log-space $\mathrm{UPATH}$ algorithm on $G^{(2)}$, computing its edges on demand. Undirectedness is what makes this possible: for directed graphs the analogous question stays $\mathrm{NL}$-complete.

**Problem 20.5 (exam-hard).** (a) Prove $\mathrm{NSPACE}(s(n)) = \mathrm{coNSPACE}(s(n))$ for space-constructible $s(n) \ge \log n$ by running inductive counting on configuration graphs. (b) Where does $s(n) \ge \log n$ enter? (c) Conclude that the context-sensitive languages are closed under complement, and say which LBA question is still open.

> [!example]- Solution
> (a) Let NTM $M$ decide $A$ in space $s(n)$. Make it halt on every branch (a step counter up to $2^{O(s(n))}$ fits in $O(s(n))$ bits) with a unique accepting configuration. Its configuration graph on $w$ has $N = 2^{O(s(n))}$ nodes, each an $O(s(n))$-bit string. Run the inductive-counting machine for $\overline{\mathrm{PATH}}$ on $\langle G_{M,w}, c_{\text{start}}, c_{\text{accept}}\rangle$ **without writing the graph**: "is $(c, c')$ an edge?" is answered by reading $w$ at $c$'s input-head position and consulting $\delta$. Registers now hold configurations and counts up to $N$: $O(\log N) = O(s(n))$ bits. The machine accepts iff $c_{\text{accept}}$ is unreachable iff $w \notin A$. So $\overline{A} \in \mathrm{NSPACE}(s(n))$. Space constructibility lets the machine lay out $s(n)$ cells to enumerate configurations.
> (b) A configuration includes the input-head position, which needs $\log n$ bits; with $s(n) = o(\log n)$ the registers could not even name a configuration. (Below $\log n$ the theorem is not available by this method.)
> (c) The context-sensitive languages are exactly $\mathrm{NSPACE}(n)$ (Kuroda), so they are closed under complement: Kuroda's **second** LBA problem, answered "yes". The **first**, $\mathrm{SPACE}(n) \stackrel{?}{=} \mathrm{NSPACE}(n)$, is still open.

## Self-check

1. Why does sublinear space need a separate read-only input tape?

> [!question]- Answer
> On a single tape the input occupies $n$ cells, so every machine "uses" at least $n$ space and classes below $n$ would be empty or meaningless. Not counting the input tape (while forbidding writes on it, so it cannot be used as free storage) makes $\log n$ bounds sensible.

2. True or false: $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$, hence $\mathrm{NL} \subseteq \mathrm{P}$.

> [!question]- Answer
> The conclusion is true but the reasoning is false. $\mathrm{SPACE}(\log^2 n) \subseteq \mathrm{TIME}(2^{O(\log^2 n)}) = \mathrm{TIME}(n^{O(\log n)})$, which is not polynomial. $\mathrm{NL} \subseteq \mathrm{P}$ comes from BFS on the polynomial-size configuration graph.

3. Why can $\mathrm{NL}$-completeness not be defined with polynomial-time reductions?

> [!question]- Answer
> Every $A \in \mathrm{P}$ reduces in polynomial time to every $B \ne \emptyset, \Sigma^*$ (solve $A$, print a fixed yes- or no-instance of $B$). Since $\mathrm{NL} \subseteq \mathrm{P}$, every nontrivial $\mathrm{NL}$ language would be complete.

4. A log-space transducer may print a polynomially long $f(w)$. How can $M_2 \circ M_1$ still run in log space?

> [!question]- Answer
> Never store $f(w)$. Keep only the index $i$ of the symbol $M_2$ is reading; whenever $M_2$ needs it, rerun $M_1$ from the start and keep only output symbol number $i$.

5. In the inductive-counting proof, what does the machine store about $R_d$?

> [!question]- Answer
> Only its size $c_d$ (plus the loop variables). Membership in $R_d$ is re-proved from scratch, by guessing a path, every time it is needed.

6. Does $\mathrm{NL} = \mathrm{coNL}$ imply $\mathrm{NP} = \mathrm{coNP}$ or $\mathrm{L} = \mathrm{NL}$?

> [!question]- Answer
> Neither. Inductive counting re-verifies membership over and over in the same cells, which costs time but not space; no analogous argument is known for polynomial time, and it says nothing about determinism. $\mathrm{NP} \stackrel{?}{=} \mathrm{coNP}$ and $\mathrm{L} \stackrel{?}{=} \mathrm{NL}$ are open.

## Exam traps

> [!trap] "A log-space machine cannot read its whole input."
> It can read every symbol, many times. What it cannot do is *remember* much: at any moment it holds $O(1)$ positions and counters.

> [!trap] "$\mathrm{NL} \subseteq \mathrm{P}$ follows from Savitch."
> Savitch gives $\log^2 n$ space, hence only $n^{O(\log n)}$ time. The polynomial bound comes from the polynomial-size configuration graph and BFS (or from $\mathrm{PATH}$ being $\mathrm{NL}$-complete and in $\mathrm{P}$).

> [!trap] "For $\mathrm{NL}$-hardness, a polynomial-time reduction from PATH is enough."
> Inside $\mathrm{P}$, polynomial-time reductions make every nontrivial language complete. $\mathrm{NL}$-hardness needs $\le_L$. And the direction is $\mathrm{PATH} \le_L X$ (the known-hard problem on the left), not $X \le_L \mathrm{PATH}$, which only shows $X \in \mathrm{NL}$.

> [!trap] "To compose two log-space reductions, write the intermediate string to the work tape."
> It can be polynomially long. Recompute each symbol on demand.

> [!trap] "$\overline{\mathrm{PATH}} \in \mathrm{NL}$ because the machine guesses a 'non-path'."
> There is no such certificate. The machine certifies the **number** of reachable nodes, layer by layer, then exhibits that many reachable nodes none of which is $t$.

> [!trap] "The inductive-counting machine stores the layers $R_d$."
> That would take up to $m$ bits. It stores only $c_d$, which is why it must re-guess every path, cubically many times.

> [!trap] "When computing $c_{d+1}$, a candidate $v$ that is already in $R_d$ needs a separate test $u = v$."
> Not for $v \ne s$: such a $v$ has a path of length $\le d$ from $s$, and its predecessor on that path lies in $R_{d-1} \subseteq R_d$ with an edge to $v$, so the edge test finds it. Only $s$ itself (path of length 0) needs special handling, which is why $c_{d+1}$ starts at 1 and the loop skips $v = s$. Forgetting this on the slide's $\mathit{path}_{d+1}$ procedure gives the wrong answer exactly when $t = s$.

> [!trap] "A random walk shows undirected reachability is in L."
> A random walk gives randomized log space with one-sided error (1979). Deterministic log space is Reingold's theorem (2008). For **directed** graphs, membership in $\mathrm{L}$ is equivalent to $\mathrm{L} = \mathrm{NL}$ and is open.

> [!trap] "Immerman-Szelepcsényi shows $\mathrm{L} = \mathrm{NL}$" (or "$\mathrm{NP} = \mathrm{coNP}$").
> It shows only that nondeterministic space classes are closed under complement. Determinism versus nondeterminism for log space, and $\mathrm{NP}$ versus $\mathrm{coNP}$, remain open.

## Connections

- **Back:** [[L18 Space Complexity]] and [[Savitch's Theorem]]: the 2-tape model is the "background on L and NL" promised there; Savitch's recursion on $O(\log n)$-bit configurations gives $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$.
- **Back:** [[L13 Time Complexity]] and [[The Class P]]: $\mathrm{PATH} \in \mathrm{P}$ by BFS (Sipser Theorem 7.14); now it is the complete problem one level down.
- **Back:** [[Mapping Reducibility]] and [[Polynomial-Time Reductions]]: $\le_L$ is the same idea with a weaker reducer, chosen so the reducer cannot (unless $\mathrm{L} = \mathrm{NL}$) solve an $\mathrm{NL}$-complete problem by itself.
- **Back:** [[Linear Bounded Automata]]: $\mathrm{NSPACE}(n)$ is the class of context-sensitive languages; Immerman-Szelepcsényi answers Kuroda's second LBA question.
- **Forward:** [[L21 Hierarchy Theorems, BPP and Interactive Proofs]] proves the space hierarchy behind $\mathrm{NL} \subsetneq \mathrm{PSPACE}$, recaps inductive counting, and introduces randomized computation ([[Probabilistic Computation and BPP]]), the setting of the random-walk algorithm for undirected reachability.
- **Sideways:** [[Log Space and NL]] and [[Immerman-Szelepcsenyi Theorem]] collect the definitions and proof templates; [[Complexity Class Zoo]] places $\mathrm{L}$ and $\mathrm{NL}$ at the bottom of the zoo.
- **Real world:** log space models computing with tiny working memory over a huge read-only input, such as a query over data that cannot be copied into memory. Reingold's algorithm is built on expander graphs and the zig-zag product, ideas also used in derandomization and coding theory, and 2-SAT, whose complement is the textbook $\mathrm{NL}$-complete satisfiability problem, is solved in linear time by implication-graph algorithms in practice.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [57:42](https://www.youtube.com/watch?v=4dFPVJrNLDs&t=3462s) MIT Lecture 19, the two-tape model, L and NL, and first examples: moves the input to a read-only tape so only work cells count, then decides $ww^{\mathcal R}$ with pointers and `PATH` by guessing one node at a time under a step counter. ([[Sipser 18404 Lecture 19 - Games Generalized Geography|transcript]])
- [13:47](https://www.youtube.com/watch?v=q3xvno_KgRY&t=827s) MIT Lecture 20, $\mathrm{NL} \subseteq \mathrm{P}$ (Corollary 8.26): builds the configuration graph of a log-space machine on $w$, notes it has polynomially many nodes, and decides acceptance by reachability in polynomial time. ([[Sipser 18404 Lecture 20 - L and NL NL equals coNL|transcript]])
- [21:47](https://www.youtube.com/watch?v=q3xvno_KgRY&t=1307s) MIT Lecture 20, NL-completeness and log-space reductions: explains why polynomial-time reductions would make every language in NL complete, then defines the log-space transducer with its write-only output tape. ([[Sipser 18404 Lecture 20 - L and NL NL equals coNL|transcript]])
- [28:05](https://www.youtube.com/watch?v=q3xvno_KgRY&t=1685s) MIT Lecture 20, L is closed under $\le_L$ (Theorem 8.23): shows why writing $f(w)$ down breaks the space bound and recomputes each needed output symbol by rerunning the transducer. ([[Sipser 18404 Lecture 20 - L and NL NL equals coNL|transcript]])
- [41:45](https://www.youtube.com/watch?v=q3xvno_KgRY&t=2505s) MIT Lecture 20, `PATH` is NL-complete (Theorem 8.25): maps $w$ to the configuration graph of the NL machine and answers students on why the transducer only ever holds two configurations. ([[Sipser 18404 Lecture 20 - L and NL NL equals coNL|transcript]])
- [57:37](https://www.youtube.com/watch?v=q3xvno_KgRY&t=3457s) MIT Lecture 20, NL = coNL, the plan (Theorem 8.27): reduces the theorem to putting $\overline{\mathrm{PATH}}$ in NL and warns that a nondeterministic machine cannot simply flip its answer. ([[Sipser 18404 Lecture 20 - L and NL NL equals coNL|transcript]])
- [1:10:13](https://www.youtube.com/watch?v=q3xvno_KgRY&t=4213s) MIT Lecture 20, the count certifies NO: given the number of nodes reachable from $s$, a branch re-finds that many reachable nodes by guessed paths and answers no when $t$ is not among them. ([[Sipser 18404 Lecture 20 - L and NL NL equals coNL|transcript]])
- [33:13](https://www.youtube.com/watch?v=vqFRAWeEcUs&t=1993s) MIT Lecture 21, computing the counts layer by layer: obtains $c_{d+1}$ from $c_d$ by reusing the certify-by-count test one distance level at a time. ([[Sipser 18404 Lecture 21 - Hierarchy Theorems|transcript]])

## Sources

- Stearns, R. E., Hartmanis, J. and Lewis, P. M. (1965). Hierarchies of memory limited computations. *SWCT 1965*. [link](https://doi.org/10.1109/FOCS.1965.11)
- Kuroda, S.-Y. (1964). Classes of languages and linear-bounded automata. *Information and Control* 7(2). [link](https://doi.org/10.1016/S0019-9958(64)90120-2)
- Savitch, W. J. (1970). Relationships between nondeterministic and deterministic tape complexities. *JCSS* 4(2). [link](https://doi.org/10.1016/S0022-0000(70)80006-X)
- Jones, N. D. (1975). Space-bounded reducibility among combinatorial problems. *JCSS* 11(1), 68-85. [link](https://doi.org/10.1016/S0022-0000(75)80050-X)
- Jones, N. D., Lien, Y. E. and Laaser, W. T. (1976). New problems complete for nondeterministic log space. *Mathematical Systems Theory* 10(1), 1-17. [link](https://doi.org/10.1007/BF01683259)
- Aleliunas, R., Karp, R. M., Lipton, R. J., Lovász, L. and Rackoff, C. (1979). Random walks, universal traversal sequences, and the complexity of maze problems. *FOCS 1979*, 218-223. [link](https://doi.org/10.1109/SFCS.1979.34)
- Lewis, H. R. and Papadimitriou, C. H. (1982). Symmetric space-bounded computation. *Theoretical Computer Science* 19(2), 161-187. [link](https://doi.org/10.1016/0304-3975(82)90058-5)
- Immerman, N. (1988). Nondeterministic space is closed under complementation. *SIAM J. Computing* 17(5), 935-938. [link](https://doi.org/10.1137/0217058)
- Szelepcsényi, R. (1988). The method of forced enumeration for nondeterministic automata. *Acta Informatica* 26(3), 279-284. [link](https://doi.org/10.1007/BF00299636)
- EATCS (1995). Gödel Prize citation: Neil Immerman and Róbert Szelepcsényi. [link](https://eatcs.org/index.php/godel-prize?id=383)
- Reingold, O. (2008). Undirected connectivity in log-space. *JACM* 55(4), article 17. [link](https://doi.org/10.1145/1391289.1391291)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.4 to §8.6. [link](https://math.mit.edu/~sipser/book.html)
- Sipser, M. (2020). 18.404J Theory of Computation, MIT OCW (lectures on L, NL and NL = coNL). [link](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)

## Related

- [[Log Space and NL]]
- [[Immerman-Szelepcsenyi Theorem]]
- [[Savitch's Theorem]]
- [[Space Complexity]]
- [[L18 Space Complexity]]
- [[L19 PSPACE-Completeness]]
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]
- [[Hierarchy Theorems]]
- [[Linear Bounded Automata]]
- [[Mapping Reducibility]]
- [[The Class P]]
- [[Complexity Class Zoo]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Final Review]]
- [[Lab Hub]]
