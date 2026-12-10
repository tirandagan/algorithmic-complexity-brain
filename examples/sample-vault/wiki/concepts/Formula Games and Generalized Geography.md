---
type: "concept"
title: "Formula Games and Generalized Geography"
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
  - "[[PSPACE-Completeness and TQBF]]"
  - "[[Space Complexity]]"
  - "[[Polynomial-Time Reductions]]"
source_urls:
  - "https://doi.org/10.1016/0022-0000(78)90045-4"
  - "https://doi.org/10.1145/322186.322201"
  - "https://doi.org/10.1016/0304-3975(93)90026-P"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=space-intro"
---

# Formula Games and Generalized Geography

A quantified Boolean formula is a two-player game: Player $\exists$ picks the existential variables, Player $\forall$ the universal ones, in prefix order, and $\exists$ wins iff the matrix comes out true. So "Player $\exists$ has a winning strategy" is the same statement as "the QBF is true", and FORMULA-GAME is PSPACE-complete. Generalized Geography (GG), a path-building game on a directed graph, is PSPACE-complete too ([Schaefer 1978](https://doi.org/10.1016/0022-0000(78)90045-4)), by a reduction in which the graph remembers every move.

> [!definition] Definitions and Theorems 8.11, 8.14 (Sipser §8.3)
> **Formula game** on $\phi = \exists x_1 \forall x_2 \cdots Q_k x_k\,[\psi]$: players assign variables in order; $\exists$ wins iff $\psi$ is satisfied. FORMULA-GAME $= \{\langle\phi\rangle : \exists \text{ has a winning strategy}\}$. **Theorem 8.11:** FORMULA-GAME $=$ TQBF, hence PSPACE-complete.
> **Generalized Geography:** on directed $G$ from vertex $b$, Players I and II alternately extend a simple path, Player I moving first; a player with no move to an unvisited vertex loses. $\text{GG} = \{\langle G, b\rangle : \text{Player I has a winning strategy}\}$. **Theorem 8.14:** GG is PSPACE-complete.

## Intuition

- **Quantifiers are turns.** $\exists x_1 \forall x_2 \exists x_3$ says "I have a move, such that for every reply, I have a move...". A strategy is a function of the opponent's earlier moves, so it can be exponentially large: that is why games do not obviously have NP certificates.
- **Short games fit in polynomial space.** In GG each move burns a vertex, so a play lasts at most $|V|$ moves; minimax depth-first search stores one vertex per level.
- **The visited set is memory.** In the reduction, the side of each variable diamond that was walked through records the assignment, and the endgame reads it back: a literal that points to an already-visited node is true.

## Picture

![[L19-gg-reduction-anim.svg]]
*Diamonds hand the choice of $x_1, x_2, x_3$ to I, II, I; at the hub, II challenges a clause, I names a literal, and the back-edge decides who is stuck.*

```mermaid
flowchart LR
  T["t_i: chooser sets x_i"] --> L["L_i = TRUE"]
  T --> R["R_i = FALSE"]
  L --> B["b_i (opponent forced)"]
  R --> B
  B --> N["t_(i+1): chooser forced, opponent on move"]
  H["hub c: Player II picks clause"] --> C["clause node: Player I picks literal"]
  C --> V["literal x_i: Player II must follow back-edge"]
  V -.->|"to L_i: visited if x_i TRUE, II stuck"| L
```
*Three moves per diamond (odd), so control alternates like the quantifiers; the dotted back-edge closes a cycle.*

## Example and non-example

- **Example (Player I wins):** the L19 slide-3 graph without the red edge, from vertex 1. Player I plays 1→3; Player II is forced to 5; Player I plays 5→6 and Player II is stuck.
- **Same graph, one edge added (Player I loses):** with 3→6, Player II answers 1→3 with 3→6 and 1→2 with 2→4. One edge flips membership in GG.
- **Non-example of hardness:** that slide-3 graph is a DAG. On a DAG no vertex can be revisited, so labelling vertices winning or losing in reverse topological order solves GG in linear time. Hardness needs cycles, which the reduction's back-edges supply.
- **Also easy:** undirected vertex geography, solvable via maximum matchings ([Fraenkel, Scheinerman and Ullman 1993](https://doi.org/10.1016/0304-3975(93)90026-P)).

## How it is used

1. **TQBF $\le_p$ GG (the template for game hardness):** pad the prefix to $\exists \forall \cdots \exists$ with dummy variables, build one 4-vertex diamond per variable, chain them, add a hub, clause nodes, literal nodes, and back-edges ($x_i \to L_i$, $\bar x_i \to R_i$). Size $4m + 1 + k + \sum_j |C_j|$ vertices: linear.
2. **GG $\in$ PSPACE:** Player I wins from $b$ iff some move $b \to b'$ beats every reply $b' \to b''$; recurse with $b, b'$ removed.
3. **Onward reductions:** planar bipartite GG ([Lichtenstein and Sipser 1980](https://doi.org/10.1145/322186.322201)) is the stepping stone to Go; edge geography (no edge twice) is PSPACE-complete with the back-edge targets swapped (see [[L19 PSPACE-Completeness#Practice problems]]).
4. **Reading a game as a QBF:** "Player $\exists$ has a forced win within $k$ moves" is a QBF with $k$ alternating quantifier blocks.

## Common mistakes

- Rejecting as soon as one of Player I's moves fails. Player I needs one winning move; reject only after all have failed.
- Forgetting the vacuous win: if Player II has no reply, Player I has already won.
- Ignoring turn parity: a two-move diamond would hand every variable to the same player.
- Letting the prefix end with $\forall$: then Player I, not Player II, would choose the clause.
- Assuming every game is in PSPACE: $n \times n$ chess with no move limit is EXPTIME-complete (Fraenkel and Lichtenstein 1981).
- Assuming directed hardness carries over to undirected graphs or DAGs.

## Where it appears

- [[L19 PSPACE-Completeness]]: slides 2, 3, 11 to 14 and the lab arena.
- [[L18 Space Complexity]]: the cliffhanger "are there natural PSPACE-complete problems?"
- [[L15 NP-Complete Problems]]: the same gadget style (variable gadgets, clause gadgets) without an adversary.
- [[PSPACE-Completeness and TQBF]]: the source problem for every reduction here.

## Sources

- Schaefer, T. J. (1978). On the complexity of some two-person perfect-information games. *JCSS* 16(2). [link](https://doi.org/10.1016/0022-0000(78)90045-4)
- Lichtenstein, D. and Sipser, M. (1980). Go is polynomial-space hard. *JACM* 27(2). [link](https://doi.org/10.1145/322186.322201)
- Fraenkel, A. S., Scheinerman, E. R. and Ullman, D. (1993). Undirected edge geography. *TCS* 112(2). [link](https://doi.org/10.1016/0304-3975(93)90026-P)
- Fraenkel, A. S. and Lichtenstein, D. (1981). Computing a perfect strategy for n × n chess requires time exponential in n. [link](https://doi.org/10.1016/0097-3165(81)90016-9)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.3. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L19 PSPACE-Completeness]]
- [[PSPACE-Completeness and TQBF]]
- [[Space Complexity]]
- [[Savitch's Theorem]]
- [[Polynomial-Time Reductions]]
- [[NP-Complete Problems]]
- [[Complexity Class Zoo]]
- [[Reduction Atlas]]
- [[Lab Hub]]
