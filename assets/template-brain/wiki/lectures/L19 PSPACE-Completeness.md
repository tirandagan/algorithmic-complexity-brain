---
type: "lecture"
title: "L19 PSPACE-Completeness"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 19
sipser: "8.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[PSPACE-Completeness and TQBF]]"
  - "[[Formula Games and Generalized Geography]]"
  - "[[Savitch's Theorem]]"
  - "[[Space Complexity]]"
  - "[[L18 Space Complexity]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1145/800125.804029"
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://doi.org/10.1016/0022-0000(78)90045-4"
  - "https://doi.org/10.1145/322186.322201"
  - "https://doi.org/10.1016/0097-3165(81)90016-9"
  - "https://doi.org/10.1016/0304-3975(93)90026-P"
  - "https://doi.org/10.1145/322234.322243"
  - "https://doi.org/10.1145/146585.146609"
  - "https://math.mit.edu/~sipser/book.html"
  - "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=space-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=space-complexity"
---

# L19 PSPACE-Completeness

**Polynomial space is the complexity of games.** A quantified Boolean formula $\exists x_1 \forall x_2 \exists x_3 \cdots [\psi]$ reads aloud as "I have a move such that for every reply you make, I have a counter-move such that ... I win", and deciding whether such a formula is true (TQBF) is complete for PSPACE. The hardness proof takes Savitch's midpoint recursion from L18 and writes it as a formula, using one universal quantifier to fold two recursive copies into one. Generalized Geography, a children's word-chain game played on a directed graph, then inherits that hardness: the rule "no vertex twice" acts as a memory that catches whichever player lies about the assignment.

> [!abstract] At a glance
> - PSPACE-completeness (Definition 8.8): membership in PSPACE plus polynomial-time reductions from every PSPACE language.
> - TQBF: definition, the linear-space recursive evaluator, and the three tries at encoding an $n^k$-space computation as a polynomial-size QBF.
> - The formula game: Player $\exists$ has a forced win iff the QBF is true, so FORMULA-GAME $=$ TQBF.
> - Generalized Geography (GG): membership by minimax recursion, hardness by TQBF $\le_p$ GG with variable diamonds and a clause endgame.
> - Sipser: §8.3 (Definition 8.8, Theorems 8.9, 8.11, 8.14); slides 2, 5, 6, 8 to 11 and 14 carry the "Sipser OCW" mark (MIT OCW deck).
> - Builds on: [[L18 Space Complexity]], [[Savitch's Theorem]], [[L14 NP and the Cook-Levin Theorem]], [[Polynomial-Time Reductions]].
> - Unlocks: [[PSPACE-Completeness and TQBF]], [[Formula Games and Generalized Geography]], [[Complexity Class Zoo]], [[Final Review]].

## The story

Once Cook (1971) and [Karp 1972](https://doi.org/10.1007/978-1-4684-2001-2_9) had shown that SAT and a zoo of combinatorial problems capture NP, the obvious next question was whether the larger classes had their own "SAT". At MIT, **Albert R. Meyer** and **Larry J. Stockmeyer**, then Meyer's doctoral student, were studying problems that seemed to need far more than nondeterministic polynomial time: equivalence of regular expressions and the truth of logical sentences with quantifiers. At STOC 1973 they published ["Word problems requiring exponential time"](https://doi.org/10.1145/800125.804029) and proved that the set of true quantified Boolean formulas is complete for polynomial space. Their key trick took the midpoint recursion of [Savitch 1970](https://doi.org/10.1016/S0022-0000(70)80006-X), which had just shown that nondeterministic space costs at most a square, and wrote it as a formula. A naive formula repeats the recursive subformula twice per level and explodes; a single universal quantifier lets both halves share one copy. That is the "3rd try" on slides 8 to 10.

Quantifier alternation is also the logic of strategy. "There is a move for me such that for every reply..." is how a chess player thinks, and the lecture's slide 4 asks exactly the uncomfortable question: how would you *verify* that White has a forced win? A winning line is not a short certificate, because you must also refute every defence. In 1978 **Thomas J. Schaefer** made the connection precise in ["On the complexity of some two-person perfect-information games"](https://doi.org/10.1016/0022-0000(78)90045-4), proving that **Generalized Geography**, the car-trip game where each place must start with the last letter of the previous one, is PSPACE-complete on arbitrary directed graphs.

The textbook's author then took the idea onto the Go board. **David Lichtenstein and Michael Sipser** showed that Generalized Geography stays PSPACE-complete even on planar bipartite graphs of small degree, and built Go positions that simulate it: ["Go is polynomial-space hard"](https://doi.org/10.1145/322186.322201) (JACM 1980). A year later **Aviezri Fraenkel and David Lichtenstein** proved that perfect play in $n \times n$ chess [requires exponential time](https://doi.org/10.1016/0097-3165(81)90016-9): without a polynomial bound on game length, chess is EXPTIME-complete, a level above PSPACE. The dividing line is how long a game can last. Geography ends after at most $|V|$ moves because each move burns a vertex, which is exactly why a polynomial-space minimax search suffices.

The same "exists-forall" structure kept paying off. [Chandra, Kozen and Stockmeyer 1981](https://doi.org/10.1145/322234.322243) defined alternating Turing machines and showed that alternating polynomial time equals PSPACE, and [Shamir 1992](https://doi.org/10.1145/146585.146609) proved IP $=$ PSPACE: a skeptical polynomial-time verifier can be convinced of a true QBF by an all-powerful prover. Whether PSPACE is larger than NP, or even than P, is still open.

> [!story] "Liar will be stuck"
> The endgame of the TQBF $\le_p$ GG construction is a courtroom. Slide 14 (Sipser OCW) describes it in three lines: "∀ picks clause node claimed unsatisfied / ∃ picks literal node claimed to satisfy the clause / liar will be stuck". Nobody evaluates the formula. The graph's single rule, never revisit a vertex, does the judging: a true claim points back at a vertex already visited, a false claim points at a vertex whose only exit has already been burned.

## Picture it

![[L19-tqbf-three-tries.svg]]
*Notice the recurrences: try 2 is $S(b) = 2S(b/2) + O(n^k)$ (exponential), try 3 is $S(b) = S(b/2) + O(n^k)$ (polynomial). The only change is replacing $\phi(A) \land \phi(B)$ by $\forall z \in \{A, B\}\,[\phi(z)]$.*

![[L19-gg-reduction-anim.svg]]
*Watch the turn parity: each diamond is three moves long, so control of the next variable alternates between Player I ($\exists$) and Player II ($\forall$), and Player II is on move at the endgame hub.*

```mermaid
flowchart TB
  t1["t1: Player I sets x1 (∃)"] --> L1["L1 = TRUE"]
  t1 --> R1["R1 = FALSE"]
  L1 --> b1["b1"]
  R1 --> b1
  b1 --> t2["t2: Player II sets x2 (∀)"]
  t2 --> L2["L2 = TRUE"]
  t2 --> R2["R2 = FALSE"]
  L2 --> b2["b2"]
  R2 --> b2
  b2 --> t3["t3: Player I sets x3 (∃)"]
  t3 --> L3["L3 = TRUE"]
  t3 --> R3["R3 = FALSE"]
  L3 --> b3["b3"]
  R3 --> b3
  b3 --> c["c: Player II challenges a clause"]
  c --> C1["c1 = (x1 ∨ ¬x2)"]
  c --> C2["c2 = (¬x1 ∨ x3)"]
  C1 --> p1["lit x1"]
  C1 --> p2["lit ¬x2"]
  C2 --> p3["lit ¬x1"]
  C2 --> p4["lit x3"]
  p1 -.-> L1
  p2 -.-> R2
  p3 -.-> R1
  p4 -.-> L3
```
*The graph for $\phi = \exists x_1 \forall x_2 \exists x_3 [(x_1 \lor \bar x_2) \land (\bar x_1 \lor x_3)]$. Dotted arrows are ordinary directed edges drawn dotted only to show they close cycles; those cycles are what make GG hard (on a DAG it is easy, see Problem 19.2).*

```mermaid
flowchart LR
  A["Any A in PSPACE, decided by M in space n^k"] -->|"Stockmeyer-Meyer: phi(M,w), size O(n^2k)"| T["TQBF"]
  T -->|"same language"| F["FORMULA-GAME"]
  F -->|"pad to ∃...∃ alternation, diamonds + endgame, linear size"| G["GG"]
  G -->|"planar bipartite gadgets"| Go["Go (PSPACE-hard)"]
  G -->|"≤p (both PSPACE-complete)"| E["EDGE-GG"]
```
*Every arrow is a polynomial-time mapping reduction pointing from the known-hard problem to the new one. Read it left to right as "is no harder than".*

## Core ideas

> [!definition] Definition 8.8 (Sipser): PSPACE-complete
> A language $B$ is **PSPACE-complete** if (1) $B \in \text{PSPACE}$ and (2) every $A \in \text{PSPACE}$ satisfies $A \le_p B$. If $B$ satisfies (2) only, it is **PSPACE-hard**. The reductions are polynomial-*time*: a polynomial-space reduction would be too strong, since it could solve the problem itself and make every nontrivial language complete.

> [!theorem] Consequence (follows from Definition 8.8): one complete problem decides the open questions
> Let $B$ be PSPACE-complete. Then $B \in \text{P} \iff \text{P} = \text{PSPACE}$, and $B \in \text{NP} \iff \text{NP} = \text{PSPACE}$. Both questions are **open**.

> [!proof]- Proof sketch
> P and NP are closed under $\le_p$: compose the reduction with the decider (or verifier). If $B \in \text{P}$ then every $A \in \text{PSPACE}$ reduces to $B$ and so lies in P. Conversely if $\text{P} = \text{PSPACE}$ then $B \in \text{PSPACE} = \text{P}$. The NP case is identical.

> [!definition] Definition (Sipser §8.3): Quantified Boolean formula, TQBF
> A **quantified Boolean formula** (QBF) is a Boolean formula with leading quantifiers $\exists x$ and $\forall x$, every variable in the scope of a quantifier: $\phi = Q_1 x_1 Q_2 x_2 \cdots Q_k x_k\,[\psi]$ with $\psi$ quantifier-free. A QBF has no free variables, so it is simply TRUE or FALSE.
> $$\text{TQBF} = \{\langle \phi \rangle : \phi \text{ is a true QBF}\}.$$
> Slide 5: $\phi_1 = \forall x \exists y\,[(x \lor y) \land (\bar x \lor \bar y)]$ is TRUE (take $y = \bar x$), while $\phi_2 = \exists y \forall x\,[(x \lor y) \land (\bar x \lor \bar y)]$ is FALSE (whatever $y$ is, $x = y$ falsifies a clause). Same matrix, swapped quantifiers, opposite truth values.

> [!theorem] Theorem 8.9 (Sipser): TQBF is PSPACE-complete (Stockmeyer and Meyer 1973)
> $\text{TQBF} \in \text{SPACE}(n)$, and $A \le_p \text{TQBF}$ for every $A \in \text{PSPACE}$.

> [!proof]- Proof sketch
> *Membership (slide 6).* $T$ on $\langle\phi\rangle$: if $\phi$ has no quantifiers, evaluate it. If $\phi = \exists x\,\psi$, evaluate $\psi$ with $x = 0$ and then with $x = 1$, reusing the same space; accept if either accepts. If $\phi = \forall x\,\psi$, accept if both accept. Depth $\le$ number of quantifiers $\le n$; each level stores one bit, and the final evaluation needs $O(n)$ space. So $O(n)$ space (but $2^{\#\text{quantifiers}}$ time).
> *Hardness (slides 7 to 10).* Let $M$ decide $A$ in space $n^k$, modified to have a unique accepting configuration. A configuration is a block of $O(n^k)$ Boolean variables, as in Cook-Levin. For $b$ a power of 2, build $\phi_{c_1,c_2,b}$ meaning "$c_1$ reaches $c_2$ in at most $b$ steps". Base $b = 1$: $c_1 = c_2$ or $c_1$ yields $c_2$, written with Cook-Levin windows in size $O(n^k)$. Step:
> $$\phi_{c_1,c_2,b} = \exists c_{\text{mid}}\,\forall (c_g, c_h) \in \{(c_1, c_{\text{mid}}), (c_{\text{mid}}, c_2)\}\,\big[\phi_{c_g,c_h,b/2}\big],$$
> where $\forall (x \in S)[\psi]$ abbreviates $\forall x\,[(x \in S) \to \psi]$. Each level adds $O(n^k)$ symbols and has **one** recursive copy. With $t = 2^{d n^k}$ (at least the number of configurations, slide notation $d^{n^k}$) there are $\log_2 t = O(n^k)$ levels, so $|\phi_{c_{\text{start}},c_{\text{accept}},t}| = O(n^{2k})$, writable in polynomial time. By induction on $b$ the formula is true iff $M$ accepts $w$. Quantifiers at different levels use fresh variables, so they can be pulled to the front (prenex form).

> [!definition] Definition (Sipser §8.3): Formula game
> On $\phi = \exists x_1 \forall x_2 \exists x_3 \cdots Q_k x_k\,[\psi]$, Player $\exists$ assigns the $\exists$-variables and Player $\forall$ the $\forall$-variables, in quantifier order. Player $\exists$ wins iff the final assignment satisfies $\psi$. FORMULA-GAME $= \{\langle\phi\rangle : \text{Player } \exists \text{ has a winning strategy}\}$.

> [!theorem] Theorem 8.11 (Sipser): FORMULA-GAME is PSPACE-complete
> FORMULA-GAME $=$ TQBF, so it is PSPACE-complete by Theorem 8.9.

> [!proof]- Proof sketch
> Induct on the number of quantifiers. With none, Player $\exists$ wins iff $\psi$ is true. For $\exists x\,\phi'$: Player $\exists$ has a winning first move iff some value $v$ of $x$ leaves a position $\phi'[x := v]$ in which $\exists$ has a forced win, iff (by induction) some $\phi'[x := v]$ is true, iff $\exists x\,\phi'$ is true. For $\forall x\,\phi'$: $\exists$ has a forced win iff $\exists$ wins after **both** replies, iff $\forall x\,\phi'$ is true.

> [!definition] Definition (Sipser §8.3): Generalized Geography
> Given a directed graph $G$ and start vertex $b$, Players I and II alternately extend a simple path from $b$, Player I moving first from $b$; a player with no move to an unvisited out-neighbour loses. $\text{GG} = \{\langle G, b\rangle : \text{Player I has a winning strategy}\}$. ("Forced win" and "winning strategy" are synonyms: the player wins against every line of play by the opponent.)

> [!theorem] Theorem 8.14 (Sipser): GG is PSPACE-complete (Schaefer 1978)
> $\text{GG} \in \text{PSPACE}$ and $\text{FORMULA-GAME} \le_p \text{GG}$.

> [!proof]- Proof sketch
> *Membership (slide 12).* Player I wins from $b$ iff **some** edge $(b, b')$ has the property that for **every** reply $(b', b'')$ with $b''$ unvisited, Player I wins the game continued from $b''$ with $b, b'$ deleted. Recurse; each level stores one vertex and the game lasts at most $|V|$ moves, so the stack holds $O(|V|)$ vertex names ($O(n \log n)$ bits at worst, polynomial either way).
> *Hardness (slides 13 and 14).* Pad $\phi$ so quantifiers alternate $\exists x_1 \forall x_2 \cdots \exists x_m$ and $\psi$ is CNF. Build one diamond $t_i \to \{L_i, R_i\} \to b_i$ per variable ($L_i$ = TRUE, $R_i$ = FALSE), chain $b_i \to t_{i+1}$, start at $t_1$. Each diamond takes three moves, so the player choosing at $t_i$ is Player I for odd $i$ and Player II for even $i$. From $b_m$ go to a hub $c$, from $c$ to one node per clause, from each clause to one node per literal, and from the node for $x_i$ back to $L_i$ (for $\bar x_i$ back to $R_i$). Player II, on move at $c$, picks a clause; Player I picks a literal; Player II must follow the back-edge. A true literal points to an already-visited side node, so Player II is stuck. A false literal points to the unvisited side node, Player II moves there, and Player I is stuck because its only exit $b_i$ is visited. So Player I wins iff $\phi$ is true. The graph has $4m + 1 + k + \sum_j |C_j|$ vertices: linear size.

> [!theorem] Beyond the slides (not in Sipser's theorem list): where the boundary lies
> GG stays PSPACE-complete on planar bipartite graphs of bounded degree ([Lichtenstein and Sipser 1980](https://doi.org/10.1145/322186.322201)), hence $n \times n$ Go is PSPACE-hard. **Undirected** vertex geography is in P: the player to move from $v$ wins iff $v$ is covered by every maximum matching ([Fraenkel, Scheinerman and Ullman 1993](https://doi.org/10.1016/0304-3975(93)90026-P)). Generalized $n \times n$ chess with no move limit is EXPTIME-complete ([Fraenkel and Lichtenstein 1981](https://doi.org/10.1016/0097-3165(81)90016-9)).

## Constructions step by step

**1. The linear-space TQBF evaluator (slide 6).**
1. Keep a pointer $i$ to the current quantifier and a bit-vector of the values chosen for $x_1, \dots, x_{i-1}$.
2. At an $\exists$ level try $x_i = 0$, then overwrite with $x_i = 1$; at a $\forall$ level the same, combining with OR or AND.
3. At the bottom evaluate $\psi$ under the full assignment.
- *Why it works:* it is the definition of $\exists$ and $\forall$, unrolled.
- *Cost:* $O(n)$ space (the call stack is just the bit-vector); time $O(n \cdot 2^k)$ for $k$ quantifiers.

**2. Building $\phi_{M,w}$ (Stockmeyer-Meyer, 3rd try).**
1. Normalize $M$: space $n^k$, unique accepting configuration (erase tape, park the head, then accept).
2. Represent a configuration $c$ by $O(n^k)$ variables $x_{p,s}$ ("cell $p$ holds symbol $s \in Q \cup \Gamma$").
3. Base formula $\phi_{c_1,c_2,1}$: "$c_1 = c_2$, or every $2 \times 3$ window of rows $c_1, c_2$ is legal": size $O(n^k)$.
4. For $b = 2, 4, \dots, t$ introduce fresh blocks $c_{\text{mid}}, c_g, c_h$ and write
$\exists c_{\text{mid}}\,\forall c_g\,\forall c_h\,\big[\big((c_g = c_1 \land c_h = c_{\text{mid}}) \lor (c_g = c_{\text{mid}} \land c_h = c_2)\big) \to \phi_{c_g,c_h,b/2}\big]$, with $c = c'$ the bitwise biconditional.
5. Output $\phi_{c_{\text{start}},c_{\text{accept}},t}$ with the start and accept blocks fixed to constants, then move all quantifiers to the front.
- *Why it works:* the implication is vacuous unless $(c_g, c_h)$ is one of the two intended pairs, so the single copy is forced to hold for both halves.
- *Size:* $O(n^k)$ per level $\times$ $O(n^k)$ levels $= O(n^{2k})$; time polynomial in $n$.

**3. TQBF $\le_p$ GG (Sipser Theorem 8.14).**
1. Convert to CNF if needed (in polynomial time, Tseitin-style: add fresh variables quantified $\exists$ innermost; naive distribution can blow up exponentially) and pad the prefix: insert a dummy variable of the opposite quantifier between equal neighbours, prepend $\exists$ if it starts with $\forall$, append $\exists$ if it ends with $\forall$ (Problem 19.4). Dummies do not occur in $\psi$, so truth is unchanged.
2. Diamonds for $x_1, \dots, x_m$, chained bottom-to-top; start vertex $t_1$.
3. Hub $c$ after $b_m$; clause nodes $c_1, \dots, c_k$; literal nodes with back-edges ($x_i \to L_i$, $\bar x_i \to R_i$).
- *Why it works:* parity (3 moves per diamond, $m$ odd) hands the hub to Player II, and the visited set records the assignment.
- *Size and time:* $O(|\phi|)$ vertices and edges; linear time.

**4. Deciding GG in polynomial space (slide 12, scoped correctly).**
1. If $b$ has no out-edge to an unvisited vertex, **reject** (Player I is stuck).
2. For each edge $(b, b')$: for each edge $(b', b'')$ with $b''$ unvisited, recursively evaluate the game from $b''$ with $b, b'$ removed.
3. If for some $b'$ **all** those calls accept (including the vacuous case of no reply), **accept**.
4. Only after every $b'$ has failed, **reject**.
- *Cost:* depth $\le |V|/2$, one vertex per frame: polynomial space, exponential time.

**5. Template: proving a new game $X$ PSPACE-complete.**
1. $X \in \text{PSPACE}$: show every play has polynomial length and the position fits in polynomial space, then run minimax.
2. Choose a known PSPACE-complete source: TQBF, FORMULA-GAME, or GG.
3. Build gadgets: one that hands the choice of each variable to the correct player (watch parity), one that remembers the choice, one endgame that punishes a false claim.
4. Prove both directions: a winning strategy for $\exists$ yields one for Player I, and a winning strategy for $\forall$ yields one for Player II.

## Run it

> [!lab] TQBF and Generalized Geography arena
> [Open the TQBF and Generalized Geography arena](../../labs/tqbf-geography-game.html): evaluate a QBF and see the $\exists$ player's winning strategy on its game tree, compile any CNF QBF into Sipser's GG graph, and play it as Player I, Player II, or watch both sides play optimally. Graph presets include the exact slide-3 graph (with and without the red edge 3→6) and the slide-2 US geography map. Step makes the optimal move for whoever is to move; Play runs optimal play to the end; "Show winning moves" colours each legal move.
> Companion app: [Space, PSPACE & games](https://computation-theory-app.vercel.app/learn?topic=space-intro) · [Space complexity](https://computation-theory-app.vercel.app/learn?topic=space-complexity). All labs: [[Lab Hub]].

1. **Try** the slide-3 graph without the red edge, playing Player I, and open with 1→2. **Predict** Player II's reply and the result. **Check**: Player II has two winning replies, 2→3 and 2→4 (the computer plays the first one it finds, 2→3), and you lose either way; turn on "Show winning moves" and 1→3 is the only green opening.
2. **Try** compiling $\phi_2 = \exists y \forall x\,[(x \lor y) \land (\bar x \lor \bar y)]$ and let Play run. **Predict** how Player II sets $x$ after Player I sets $y$, and which clause Player II challenges. **Check**: Player II copies $y$ into $x$ and challenges the clause that copy falsifies ($(\bar x \lor \bar y)$ if both are TRUE, $(x \lor y)$ if both are FALSE); Player I loses whichever literal Player I picks.
3. **Try** compiling the $\forall x \forall y \exists z\,[(x \lor y \lor z) \land (\bar x \lor \bar y \lor \bar z)]$ preset. **Predict** how many dummy variables the padding inserts and how many vertices the graph has. **Check**: two dummies ($\exists d_1 \forall x \exists d_2 \forall y \exists z$), so $m = 5$ diamonds and $4 \cdot 5 + 1 + 2 + 6 = 29$ vertices; the formula is TRUE and Player I wins.

## Worked examples

**Worked example 1: solving the slide-3 graph by hand.**
The slide-3 graph has edges $1\to2$, $1\to3$, $2\to3$, $2\to4$, $2\to5$, $3\to5$, $4\to5$, $4\to7$, $5\to6$, $5\to7$, $5\to8$, $7\to8$, $7\to9$, $8\to6$, $8\to9$, and the red edge $3\to6$. It has no directed cycle, so a play can never revisit a vertex and the "simple path" rule never bites. Label each vertex W (the player to move from it wins) or L in reverse topological order: a sink is L, and a vertex is W iff it has an edge to an L vertex.

| Vertex | 6 | 9 | 8 | 7 | 5 | 4 | 3 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|---|
| Without 3→6 | L | L | W | W | W | L | L | W | **W** |
| With 3→6 | L | L | W | W | W | L | W | W | **L** |

- Without the red edge, $1$ is W only through $3$ (an L vertex): Player I plays 1→3, Player II is forced to 3→5, Player I plays 5→6 and Player II is stuck. Opening 1→2 hands Player II a W vertex, answered by 2→4 or 2→3.
- With 3→6, vertex 3 becomes W (Player II answers 1→3 with 3→6 and Player I is stuck at the sink), and 2 is still W, now only via 2→4. Every opening of Player I lands on a W vertex, so $\langle G, 1\rangle \notin \text{GG}$. One edge flips the verdict.
- Lesson: because the slide-3 graph is a DAG, this table is a linear-time algorithm. The hardness of GG lives entirely in graphs with cycles, which is why the reduction's literal back-edges matter.

**Worked example 2: the formula game on slide 5.**
$\phi_1 = \forall x \exists y\,[(x \lor y) \land (\bar x \lor \bar y)]$: Player $\forall$ moves first. If $x = 1$, Player $\exists$ answers $y = 0$; if $x = 0$, the answer is $y = 1$. Either way both clauses hold, so the strategy "$y := \bar x$" wins and $\phi_1 \in \text{TQBF}$. For $\phi_2 = \exists y \forall x\,[\dots]$, Player $\exists$ must commit to $y$ first; Player $\forall$ answers $x := y$, which makes $(x \lor y)$ false when $y = 0$ and $(\bar x \lor \bar y)$ false when $y = 1$. So $\phi_2 \notin \text{TQBF}$. A strategy for the player who moves second is a *function* of the earlier moves, which is why it can be exponentially large and is not an obvious NP certificate.

**Worked example 3: compiling and playing $\phi = \exists x_1 \forall x_2 \exists x_3 [(x_1 \lor \bar x_2) \land (\bar x_1 \lor x_3)]$.**
- *Truth value:* if $x_1 = 0$, Player $\forall$ sets $x_2 = 1$ and the first clause fails. If $x_1 = 1$, the first clause holds and $\exists$ sets $x_3 = 1$ for the second. So $\phi$ is TRUE and the only winning first move is $x_1 = 1$.
- *Graph:* 3 diamonds (12 vertices), hub, 2 clause nodes, 4 literal nodes: 19 vertices. Edges: 12 in diamonds, 2 chain edges, $b_3 \to c$, 2 hub edges, 4 clause-to-literal edges, 4 back-edges: 25 edges.
- *Truthful play (the animation):* I: $t_1 \to L_1$; II: $L_1 \to b_1$; I: $b_1 \to t_2$; II: $t_2 \to L_2$; I: $L_2 \to b_2$; II: $b_2 \to t_3$; I: $t_3 \to L_3$; II: $L_3 \to b_3$; I: $b_3 \to c$. Move 10, II: $c \to c_2$. Move 11, I: $c_2 \to x_3$. The back-edge points to $L_3$, already visited: Player II is stuck and loses.
- *A lie:* had Player I answered $c_2 \to \bar x_1$, the back-edge points to $R_1$, unvisited. Player II moves there; Player I's only exit is $b_1$, visited, so Player I is stuck. The liar loses.

## Practice problems

**Problem 19.1 (easy).** Decide which QBFs are true; give the winning strategy for the winning player.
(a) $\forall x_1 \exists x_2 \forall x_3\,[(x_1 \lor x_2 \lor x_3) \land (\bar x_1 \lor \bar x_2 \lor \bar x_3)]$
(b) $\exists x_1 \forall x_2 \exists x_3\,[(x_1 \leftrightarrow x_2) \lor (x_2 \leftrightarrow x_3)]$
(c) $\forall x_1 \exists x_2 \forall x_3\,[(x_1 \to x_2) \land (x_2 \to x_3)]$

> [!example]- Solution
> (a) TRUE. Player $\exists$ sets $x_2 = \bar x_1$; then $x_1 \lor x_2$ and $\bar x_1 \lor \bar x_2$ both hold, whatever $x_3$ is.
> (b) TRUE. Any $x_1$; after $\forall$ picks $x_2$, set $x_3 = x_2$, so $x_2 \leftrightarrow x_3$ holds.
> (c) FALSE. Player $\forall$ sets $x_1 = 1$. If $\exists$ sets $x_2 = 0$, then $x_1 \to x_2$ fails; if $x_2 = 1$, $\forall$ sets $x_3 = 0$ and $x_2 \to x_3$ fails.

**Problem 19.2 (medium).** (a) Show GG is decidable in time $O(|V| + |E|)$ when $G$ is a directed acyclic graph. (b) Explain why this does not contradict Theorem 8.14, and what the slide-3 example therefore illustrates.

> [!example]- Solution
> (a) In a DAG every directed walk is a simple path, so the set of legal moves from $v$ never depends on the history. Process vertices in reverse topological order: sinks are losing; $v$ is winning iff some out-neighbour is losing. Each edge is examined once. Answer $\text{win}[b]$.
> (b) Theorem 8.14 is about arbitrary directed graphs, and its reduction produces cycles: each literal node's back-edge returns to a diamond above it. Without cycles the "never revisit" memory has nothing to remember. The slide-3 graph is a DAG, so it shows the rules of the game (and how one edge can flip the verdict), not the source of hardness.

**Problem 19.3 (medium).** Let $\text{TAUT}$ be the set of Boolean formulas true under every assignment. (a) Give a linear-time reduction $\text{TAUT} \le_p \text{TQBF}$ and conclude $\text{coNP} \subseteq \text{PSPACE}$. (b) Show that if $\text{TQBF} \in \text{NP}$ then $\text{NP} = \text{coNP} = \text{PSPACE}$.

> [!example]- Solution
> (a) Map $\psi(x_1, \dots, x_m)$ to $\forall x_1 \cdots \forall x_m\,[\psi]$; it is true iff $\psi$ is a tautology. TAUT is coNP-complete and PSPACE is closed under $\le_p$, so every coNP language reduces to TAUT and then to TQBF $\in$ PSPACE. (Equally, $\exists x_1 \cdots \exists x_m\,[\psi]$ shows SAT $\le_p$ TQBF.)
> (b) Every $A \in \text{PSPACE}$ has $A \le_p \text{TQBF}$, and NP is closed under $\le_p$, so $\text{PSPACE} \subseteq \text{NP} \subseteq \text{PSPACE}$. PSPACE is closed under complement (flip a deterministic decider), so $\text{coNP} = \text{co-PSPACE} = \text{PSPACE} = \text{NP}$.

**Problem 19.4 (medium-hard).** The GG reduction needs a prefix that strictly alternates and begins and ends with $\exists$. Given $\phi = Q_1 x_1 \cdots Q_k x_k\,[\psi]$ with an arbitrary prefix, build an equivalent $\phi'$ with the same matrix $\psi$ in linear time, and bound the number of variables.

> [!example]- Solution
> Prepend $\exists d_0$ if $Q_1 = \forall$; between any two equal adjacent quantifiers insert a fresh variable with the opposite quantifier; append $\exists d_{\text{end}}$ if $Q_k = \forall$. For any $\alpha$ in which $d$ does not occur, $\exists d\,\alpha \equiv \alpha \equiv \forall d\,\alpha$, so by induction on the number of insertions $\phi' \equiv \phi$. At most $1 + (k - 1) + 1 = k + 1$ dummies are added, so $\phi'$ has at most $2k + 1$ variables (an odd count, as the construction needs), produced in one left-to-right pass. In the GG graph a dummy diamond is a move whose choice is never checked by any clause.

**Problem 19.5 (exam-hard).** In **edge geography** (EDGE-GG) players alternately move a token along directed edges from $b$; no **edge** may be used twice, though vertices may be revisited; the player who cannot move loses. Prove EDGE-GG is PSPACE-complete. (The result is due to Schaefer 1978; the proof below adapts Sipser's construction directly.)

> [!example]- Solution
> *Membership.* Every play uses at most $|E|$ edges. Run the GG minimax recursion, deleting each traversed edge instead of each vertex: depth $\le |E|$, one edge per frame, polynomial space.
> *Hardness: TQBF $\le_p$ EDGE-GG, reusing Sipser's graph with one change.* Point the literal node for $x_i$ to $R_i$ (the FALSE side) and the node for $\bar x_i$ to $L_i$ (the TRUE side). The diamond chain has no cycles, so the diamond phase is unchanged: Player I sets odd variables, Player II even ones, and Player II is on move at the hub $c$. The edges used are exactly $t_i \to S_i$, $S_i \to b_i$, $b_i \to t_{i+1}$ (and $b_m \to c$), where $S_i$ is the chosen side.
> Endgame: II plays $c \to c_j$, I plays $c_j \to v$ for a literal node $v$, and II must take $v$'s only edge (unused, since each literal node is visited once). Take $v$ for $x_i$, so II moves to $R_i$:
> - $x_i$ TRUE (side $L_i$ was used, so $R_i \to b_i$ is fresh): I moves $R_i \to b_i$; II is at $b_i$, whose only out-edge $b_i \to t_{i+1}$ (or $b_m \to c$) is used. **II is stuck; I wins.**
> - $x_i$ FALSE ($R_i \to b_i$ already used): I is at $R_i$ with no fresh edge. **I is stuck; II wins.**
> The node for $\bar x_i$ is symmetric with $L_i$. So Player I wins the endgame iff Player I names a true literal of the challenged clause, exactly as in Theorem 8.14, and Player I wins the whole game iff $\phi$ is true. The graph is linear in $|\phi|$. (With Sipser's original targets the outcome would invert: under edge rules, landing on a used side node is no longer illegal, so the trap must be set one edge later.)

## Self-check

1. True or false: $\forall x \exists y\,(x \leftrightarrow y)$ and $\exists y \forall x\,(x \leftrightarrow y)$ have the same truth value.

> [!question]- Answer
> False. The first is TRUE ($y := x$); the second is FALSE (for a fixed $y$, take $x = \bar y$). Quantifier order is part of the formula.

2. Why does the 2nd try, $\exists c_{\text{mid}}[\phi_{c_1,c_{\text{mid}},b/2} \land \phi_{c_{\text{mid}},c_2,b/2}]$, fail to prove TQBF PSPACE-hard?

> [!question]- Answer
> It writes two copies of the half-size formula at each of $\log_2 t = O(n^k)$ levels, so the size doubles per level and reaches $2^{O(n^k)}$. A reduction must output a polynomial-size formula in polynomial time.

3. What exactly does the universal quantifier in the 3rd try buy?

> [!question]- Answer
> It lets one copy of $\phi_{\cdot,\cdot,b/2}$ serve both pairs $(c_1, c_{\text{mid}})$ and $(c_{\text{mid}}, c_2)$, so the size recurrence becomes additive: $O(n^k)$ per level, $O(n^{2k})$ total.

4. Why is each variable diamond in the GG construction three moves long?

> [!question]- Answer
> Three is odd. The player at $t_i$ chooses a side, the opponent is forced to $b_i$, and the chooser is forced to $t_{i+1}$, so the opponent is on move at $t_{i+1}$. Control alternates exactly as the quantifiers do.

5. In the endgame, Player I picks a literal that is TRUE under the chosen assignment. Who is stuck, and where?

> [!question]- Answer
> Player II, at the literal node: its only out-edge leads to the side node of that variable's diamond that was already visited.

6. GG restricted to directed acyclic graphs: PSPACE-complete, NP-complete, or in P?

> [!question]- Answer
> In P, in linear time by reverse-topological labeling, because no play in a DAG can revisit a vertex (Problem 19.2). The slide-3 graph is such a DAG.

## Exam traps

> [!trap] "To prove game $X$ PSPACE-hard, reduce $X$ to TQBF."
> That only shows $X \in \text{PSPACE}$. Hardness needs $\text{TQBF} \le_p X$ (or $\text{GG} \le_p X$): known-hard problem on the left.

> [!trap] "PSPACE-complete just means PSPACE-hard."
> A completeness proof has two parts. Forgetting $X \in \text{PSPACE}$ (for a game: polynomial game length plus minimax) proves only hardness.

> [!trap] "TQBF runs in linear space, so it is fast."
> The evaluator makes $2^k$ calls for $k$ quantifiers. Linear space, exponential time. Space is reused; time is not.

> [!trap] "On slide 12, reject as soon as one of Player I's moves fails."
> Player I needs just **one** good move. Reject only after every edge $(b, b')$ has been tried. And if $b'$ has no unvisited out-neighbour, "all replies lose for Player II" is vacuously true: Player I wins at once.

> [!trap] "The 2nd try has polynomial depth, so it has polynomial size."
> Depth $O(n^k)$ with two copies per level means $2^{O(n^k)}$ leaves. Polynomial depth is a space argument (Savitch); size needs a single copy per level.

> [!trap] "Undirected Generalized Geography is PSPACE-complete too."
> Undirected vertex geography is in P via maximum matchings (Fraenkel, Scheinerman and Ullman 1993). Directedness, and the cycles it creates, matter.

> [!trap] "$n \times n$ chess is PSPACE-complete, like Geography."
> Without a polynomial move limit it is EXPTIME-complete (Fraenkel and Lichtenstein 1981). GG is in PSPACE because each move burns a vertex, capping the game at $|V|$ moves.

> [!trap] "TQBF is PSPACE-complete, so it is not in NP."
> That is the open question $\text{NP} \stackrel{?}{=} \text{PSPACE}$. Nobody has proved TQBF $\notin$ NP, or even TQBF $\notin$ P.

## Connections

- **Back:** [[L18 Space Complexity]] supplies Definition 8.8, PSPACE $=$ NPSPACE, and [[Savitch's Theorem]], whose midpoint recursion becomes the 3rd-try formula.
- **Back:** [[L14 NP and the Cook-Levin Theorem]] and [[Cook-Levin Theorem]] supply the configuration variables and $2 \times 3$ windows used in the base case $\phi_{c_1,c_2,1}$; the 1st try is literally the Cook-Levin tableau, too tall for polynomial space.
- **Back:** [[L12 The Computation History Method]] already encoded computations as strings checked locally; TQBF hardness checks a history without ever writing it down.
- **Back:** [[L15 NP-Complete Problems]] and [[Polynomial-Time Reductions]] taught gadget reductions; the diamond and endgame are the same craft with an adversary.
- **Forward:** [[Complexity Class Zoo]] places PSPACE between NP and EXPTIME; [[P versus NP]] has a sibling here, $\text{NP} \stackrel{?}{=} \text{PSPACE}$, still open.
- **Forward (beyond CS 601):** bounded quantifier alternation defines the polynomial hierarchy; alternating machines give $\text{APTIME} = \text{PSPACE}$ ([Chandra, Kozen and Stockmeyer 1981](https://doi.org/10.1145/322234.322243)); interactive proofs give $\text{IP} = \text{PSPACE}$ ([Shamir 1992](https://doi.org/10.1145/146585.146609)).
- **Real world:** board games. Go is PSPACE-hard through planar geography ([Lichtenstein and Sipser 1980](https://doi.org/10.1145/322186.322201)) and $n \times n$ chess is EXPTIME-complete ([Fraenkel and Lichtenstein 1981](https://doi.org/10.1016/0097-3165(81)90016-9)). QBF solvers, which decide TQBF instances in practice, are used for hardware verification and controller synthesis, where "a controller exists for every environment input" is an $\exists\forall$ sentence.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [38:10](https://www.youtube.com/watch?v=aVv9WXwW95w&t=2290s) MIT Lecture 18, PSPACE-completeness (Definition 8.8): defines it on the NP-completeness pattern, shows a complete problem in P would pull all of PSPACE into P, and explains why polynomial-space reductions would make the notion useless. ([[Sipser 18404 Lecture 18 - PSPACE-Completeness|transcript]])
- [48:57](https://www.youtube.com/watch?v=cT_qwkTigv4&t=2937s) MIT Lecture 17, TQBF is in PSPACE: strips the leading quantifier, evaluates the rest with the variable set to true and then to false in the same space, and combines the answers. ([[Sipser 18404 Lecture 17 - Space Complexity PSPACE Savitchs Theorem|transcript]])
- [50:08](https://www.youtube.com/watch?v=aVv9WXwW95w&t=3008s) MIT Lecture 18, the reduction to TQBF and the first try (Theorem 8.9): sets up the map from $w$ to a formula and shows why copying the Cook-Levin tableau fails, since that tableau is exponentially tall. ([[Sipser 18404 Lecture 18 - PSPACE-Completeness|transcript]])
- [58:05](https://www.youtube.com/watch?v=aVv9WXwW95w&t=3485s) MIT Lecture 18, the second try: builds the reachability formula recursively through a middle configuration, then shows that two copies per level make it exponentially long. ([[Sipser 18404 Lecture 18 - PSPACE-Completeness|transcript]])
- [1:11:20](https://www.youtube.com/watch?v=aVv9WXwW95w&t=4280s) MIT Lecture 18, the third try, the abbreviation trick: folds the two recursive copies into one under a universal quantifier, so each level adds only polynomial size. ([[Sipser 18404 Lecture 18 - PSPACE-Completeness|transcript]])
- [16:31](https://www.youtube.com/watch?v=4dFPVJrNLDs&t=991s) MIT Lecture 19, the formula game (Theorem 8.11): lets the $\exists$ and $\forall$ players set variables in quantifier order, shows the $\exists$ player has a forced win exactly when the formula is true, and pads with dummy variables to force alternation. ([[Sipser 18404 Lecture 19 - Games Generalized Geography|transcript]])
- [06:26](https://www.youtube.com/watch?v=4dFPVJrNLDs&t=386s) MIT Lecture 19, Generalized Geography: turns the place-name game into a game on any directed graph with a start node and polls a small example where Player II has the forced win. ([[Sipser 18404 Lecture 19 - Games Generalized Geography|transcript]])
- [41:26](https://www.youtube.com/watch?v=4dFPVJrNLDs&t=2486s) MIT Lecture 19, $\mathrm{TQBF} \le_p \mathrm{GG}$ (Theorem 8.14): builds one diamond per variable plus the clause endgame and plays out how a false claim by either player leaves that player stuck. ([[Sipser 18404 Lecture 19 - Games Generalized Geography|transcript]])

## Sources

- Stockmeyer, L. J. and Meyer, A. R. (1973). Word problems requiring exponential time: preliminary report. STOC '73. [link](https://doi.org/10.1145/800125.804029)
- Savitch, W. J. (1970). Relationships between nondeterministic and deterministic tape complexities. *JCSS* 4(2). [link](https://doi.org/10.1016/S0022-0000(70)80006-X)
- Karp, R. M. (1972). Reducibility Among Combinatorial Problems. In *Complexity of Computer Computations*. [link](https://doi.org/10.1007/978-1-4684-2001-2_9)
- Schaefer, T. J. (1978). On the complexity of some two-person perfect-information games. *JCSS* 16(2). [link](https://doi.org/10.1016/0022-0000(78)90045-4)
- Lichtenstein, D. and Sipser, M. (1980). Go is polynomial-space hard. *JACM* 27(2). [link](https://doi.org/10.1145/322186.322201)
- Fraenkel, A. S. and Lichtenstein, D. (1981). Computing a perfect strategy for n × n chess requires time exponential in n. *JCTA* 31(2). [link](https://doi.org/10.1016/0097-3165(81)90016-9)
- Fraenkel, A. S., Scheinerman, E. R. and Ullman, D. (1993). Undirected edge geography. *Theoretical Computer Science* 112(2), 371-381. [link](https://doi.org/10.1016/0304-3975(93)90026-P)
- Chandra, A. K., Kozen, D. C. and Stockmeyer, L. J. (1981). Alternation. *JACM* 28(1). [link](https://doi.org/10.1145/322234.322243)
- Shamir, A. (1992). IP = PSPACE. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146609)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.3. [link](https://math.mit.edu/~sipser/book.html)
- Sipser, M. (2020). 18.404J Theory of Computation, MIT OCW (source of the slides marked "Sipser OCW": 2, 5, 6, 8 to 11, 14). [link](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)

## Related

- [[PSPACE-Completeness and TQBF]]
- [[Formula Games and Generalized Geography]]
- [[Savitch's Theorem]]
- [[Space Complexity]]
- [[L18 Space Complexity]]
- [[L14 NP and the Cook-Levin Theorem]]
- [[Cook-Levin Theorem]]
- [[Polynomial-Time Reductions]]
- [[NP-Complete Problems]]
- [[P versus NP]]
- [[Complexity Class Zoo]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[Final Review]]
- [[Lab Hub]]
