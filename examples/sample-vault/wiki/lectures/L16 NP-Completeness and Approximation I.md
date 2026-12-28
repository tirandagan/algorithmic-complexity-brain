---
type: "lecture"
title: "L16 NP-Completeness and Approximation I"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 16
sipser: "7.4, 7.5, 10.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Approximation Algorithms]]"
  - "[[Vertex Cover Approximation]]"
  - "[[Set Cover Greedy Approximation]]"
  - "[[Hardness of Approximation]]"
  - "[[NP-Complete Problems]]"
  - "[[L15 NP-Complete Problems]]"
  - "[[L17 Approximation Algorithms II]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://doi.org/10.1016/0041-5553(80)90061-0"
  - "https://doi.org/10.1215/ijm/1256049011"
  - "https://doi.org/10.1016/0020-0190(92)90041-S"
  - "https://doi.org/10.1137/0211045"
  - "https://doi.org/10.1016/0304-3975(85)90224-5"
  - "https://doi.org/10.1145/321958.321975"
  - "https://doi.org/10.1016/j.jcss.2007.06.019"
  - "https://doi.org/10.1145/278298.278306"
  - "https://doi.org/10.1007/978-3-662-04565-7"
  - "https://doi.org/10.1017/CBO9780511921735"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
  - "https://computation-theory-app.vercel.app/learn?topic=redmap-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=np-lab"
---

# L16 NP-Completeness and Approximation I

Proving a problem NP-complete does not make the problem go away; it changes the question. Lecture 16 finishes the reduction tree (Vertex Cover reduces to Set Cover and to Integer Linear Programming), shows that for Vertex Cover the decision, search and optimization versions are polynomially equivalent, and then asks what we can still guarantee in polynomial time. The answer is **approximation with a proof**: since nobody can compute $\mathrm{OPT}$, every guarantee rests on a cheap, computable **lower bound** on $\mathrm{OPT}$ (a maximal matching, an LP relaxation, $k+1$ far-apart points). Some problems admit such a bound; general TSP provably does not, unless $\mathrm{P} = \mathrm{NP}$.

> [!abstract] At a glance
> - Reductions on slides 1 to 8: $\text{VERTEX-COVER} \le_p \text{SET-COVER}$ (special case to general case) and $\text{VERTEX-COVER} \le_p$ 0-1 ILP; LP is in P (Khachiyan 1979) while ILP is NP-hard.
> - Decision vs. search vs. optimization: an oracle for $\text{VERTEX-COVER}$ finds an optimal cover with polynomially many calls (a Turing reduction, not a mapping reduction).
> - Approximation regimes: additive (planar coloring, edge coloring via Vizing), constant factor (Vertex Cover 2, metric $k$-clustering 2), and **no constant factor** (general TSP).
> - Sipser: §7.4 to §7.5 (NP-completeness, Theorem 7.44 for Vertex Cover) and §10.1 (approximation algorithms; the lecture goes well beyond it).
> - Builds on: [[L15 NP-Complete Problems]], [[Polynomial-Time Reductions]], [[NP-Complete Problems]], [[The Class NP]].
> - Unlocks: [[L17 Approximation Algorithms II]], [[Approximation Algorithms]], [[Vertex Cover Approximation]], [[Hardness of Approximation]], [[PS6 Problem 1 Coaching]].

## The story

In 1972 Richard Karp showed that 21 everyday combinatorial problems, among them Vertex Cover ("node cover"), Set Covering, 0-1 Integer Programming, Chromatic Number and Hamiltonian Circuit, are all polynomially equivalent to satisfiability ([Karp 1972](https://doi.org/10.1007/978-1-4684-2001-2_9)). Karp's paper is the root of the slide-1 reduction tree. It also left practitioners with an awkward message: the scheduling, covering and routing problems they were paid to solve were, in all likelihood, not solvable exactly in polynomial time. Michael Garey and David Johnson's 1979 book *Computers and Intractability* famously includes a cartoon in which an employee tells the boss that they cannot find an efficient algorithm, but neither can a line of famous researchers. The next question was obvious: if not exact, then how close?

The first answers came quickly and came in very different flavors. For edge coloring, Vadim Vizing had already shown in 1964 that every simple graph needs either $\Delta$ or $\Delta+1$ colors, and his argument is constructive ([Misra and Gries 1992](https://doi.org/10.1016/0020-0190(92)90041-S) give a short algorithmic proof). For planar maps, Kenneth Appel and Wolfgang Haken settled the Four Color Conjecture in 1977 with a computer-assisted proof ([Appel and Haken 1977](https://doi.org/10.1215/ijm/1256049011)), so a planar graph is always within one color of a polynomial-time coloring even though deciding planar 3-colorability is NP-complete. For Vertex Cover, a two-line algorithm (take both endpoints of any uncovered edge) gives a factor of 2; textbooks usually credit it to Fanica Gavril and Mihalis Yannakakis.

Linear programming then changed the toolbox. In 1979 Leonid Khachiyan showed that the ellipsoid method solves linear programs in polynomial time ([Khachiyan 1979/1980](https://doi.org/10.1016/0041-5553(80)90061-0)). That made the **LP relaxation** a polynomial-time lower bound on any integer optimum, and Dorit Hochbaum used it to round fractional covers into a 2-approximation for *weighted* Vertex Cover and an $f$-approximation for Set Cover ([Hochbaum 1982](https://doi.org/10.1137/0211045)). Teofilo Gonzalez showed that farthest-first traversal gives a 2-approximation for minimum-diameter clustering and that 2 is the best possible unless $\mathrm{P} = \mathrm{NP}$ ([Gonzalez 1985](https://doi.org/10.1016/0304-3975(85)90224-5)).

Not every problem cooperates. In 1976 Sartaj Sahni and Gonzalez proved that general TSP, without the triangle inequality, has no polynomial-time constant-factor approximation unless $\mathrm{P} = \mathrm{NP}$ ([Sahni and Gonzalez 1976](https://doi.org/10.1145/321958.321975)); their gap argument is exactly slide 24. Two decades later the PCP Theorem ([Arora et al. 1998](https://doi.org/10.1145/278298.278306)) turned such gap arguments into a whole theory, the subject of [[Hardness of Approximation]]. For Vertex Cover the gap between the factor-2 algorithm and the best NP-hardness bound is still open: Dinur and Safra (2005) proved hardness at about $1.36$, Khot, Minzer and Safra (2018) raised it to $\sqrt{2} - \varepsilon$, and under Khot's Unique Games Conjecture nothing better than $2 - \varepsilon$ is possible ([Khot and Regev 2008](https://doi.org/10.1016/j.jcss.2007.06.019)). Whether that conjecture is true is an open problem.

> [!story] "Help, my problem is NP-complete!"
> The L16 slide with this title lists the options verbatim: "1. Polynomial time algorithms for special cases 2. Polynomial time approximation algorithms 3. Heuristics may work well in practice". It ends: "Unfortunately, several cannot be approximated to within constant factors unless P = NP!" (L16 slide 12, Stevens CS 601.) The rest of the lecture is a tour of option 2, closing with the "unfortunately".

## Picture it

![[L16-approx-spectrum.svg]]
*Notice: the left tree says these problems are equally hard to solve exactly; the right panel shows they are wildly different to approximate. Reductions preserve exact hardness, not approximation ratios.*

![[L16-vertex-cover-anim.svg]]
*Notice: the three bold edges share no endpoint, so any cover (including the optimal $\{b, d, e\}$) needs three vertices for them alone; the algorithm takes six.*

```mermaid
flowchart LR
  SAT["3CNFSAT"] -->|"gadget"| IS["INDEPENDENT SET"]
  IS -->|"complement"| VC["VERTEX COVER"]
  VC -->|"special case to general"| SC["SET COVER"]
  VC -->|"0-1 program"| ILP["0-1 ILP"]
  SAT --> DHC["DIRECTED HAM-CYCLE"]
  DHC --> HC["HAM-CYCLE"]
  HC -->|"weights 1 and ρn+1"| TSP["TSP"]
  SAT --> COL["GRAPH 3-COLORING"]
  COL --> PCOL["PLANAR 3-COLORING"]
  SAT --> SS["SUBSET-SUM"]
  SS --> SCH["SCHEDULING"]
```
*Notice: an arrow $A \to B$ means $A \le_p B$, so hardness flows along the arrows. Reducing Vertex Cover to Set Cover proves Set Cover hard; it says nothing new about Vertex Cover.*

```mermaid
flowchart LR
  A["Instance I"] --> B["Algorithm: solution of cost ALG"]
  A --> C["Computable lower bound LB"]
  C --> D["Prove LB ≤ OPT"]
  B --> E["Prove ALG ≤ ρ · LB"]
  D --> F["ALG ≤ ρ · LB ≤ ρ · OPT"]
  E --> F
```
*Notice: $\mathrm{OPT}$ never appears in the algorithm, only in the proof. Every approximation argument in L16 and L17 has this shape.*

## Core ideas

> [!definition] Vertex cover and VERTEX-COVER (Sipser §7.5)
> A **vertex cover** of an undirected graph $G = (V, E)$ is a set $C \subseteq V$ that contains at least one endpoint of every edge. $\text{VERTEX-COVER} = \{\langle G, k\rangle : G \text{ has a vertex cover of size at most } k\}$.

> [!theorem] Theorem 7.44 (Sipser): VERTEX-COVER is NP-complete
> Sipser reduces 3SAT directly; the lecture route is $\text{3SAT} \le_p \text{INDEPENDENT-SET}$ and then complementation ($S$ is independent iff $V \setminus S$ is a cover). See [[L15 NP-Complete Problems]].

> [!definition] SET-COVER (lecture slide 2; Karp 1972)
> Given a finite universe $U$, subsets $S_1, \dots, S_m \subseteq U$ and an integer $k$: are there at most $k$ of the subsets whose union is $U$? The optimization version (with costs $c(S_i) > 0$) asks for a cover of minimum total cost.

> [!theorem] VERTEX-COVER $\le_p$ SET-COVER, so SET-COVER is NP-complete (lecture slides 3 to 5)
> Map $\langle G, k\rangle$ to $(U = E,\ \{S_v : v \in V\},\ k)$ where $S_v$ is the set of edges incident to $v$. Then $G$ has a vertex cover of size $\le k$ iff the instance has a set cover of size $\le k$.
>
> > [!proof]- Proof sketch
> > ($\Rightarrow$) If $X$ covers every edge, each $e \in E$ has an endpoint $v \in X$, so $e \in S_v$ and $\{S_v : v \in X\}$ covers $U$ with $|X|$ sets. ($\Leftarrow$) If $\{S_v : v \in X\}$ covers $U = E$, every edge lies in some $S_v$ with $v \in X$, so $v$ is an endpoint and $X$ is a vertex cover. The map takes $O(|V| + |E|)$ time. SET-COVER is in NP (the certificate is the list of chosen sets), so it is NP-complete.

> [!definition] ILP and LP (lecture slide 6)
> **Integer linear programming:** given integer $A, b, c$, minimize $c^{\top}x$ subject to $Ax \ge b$, $x \ge 0$, $x$ integral. **Linear programming** drops integrality. LP is in P ([Khachiyan 1979](https://doi.org/10.1016/0041-5553(80)90061-0)); 0-1 ILP is NP-complete (Karp 1972).

> [!theorem] VERTEX-COVER $\le_p$ 0-1 ILP (lecture slide 7)
> $G$ has a vertex cover of size $\le k$ iff the 0-1 program "minimize $\sum_i x_i$ subject to $x_i + x_j \ge 1$ for every edge $(v_i, v_j)$, $x_i \in \{0, 1\}$" has optimum $\le k$.
>
> > [!proof]- Proof sketch
> > Covers and feasible 0-1 vectors correspond one to one via $C = \{v_i : x_i = 1\}$: the constraint for edge $(v_i, v_j)$ says exactly that one endpoint is chosen, and the objective is $|C|$. The program has $|V|$ variables and $|E|$ constraints.

> [!definition] Decision, search and optimization (lecture slide 10)
> **Decision:** is $\langle G, k\rangle \in \text{VERTEX-COVER}$? **Search** (FIND-VERTEX-COVER): given $G, k$, output a cover of size $\le k$ or say none exists. **Optimization** (OPTIMAL-VERTEX-COVER): given $G$, output a minimum cover.

> [!theorem] Self-reducibility: the three versions are polynomially equivalent (lecture slide 11)
> With an oracle for VERTEX-COVER, FIND-VERTEX-COVER and OPTIMAL-VERTEX-COVER run in polynomial time. The slide writes $\equiv_p$; these are polynomial-time **Turing** reductions (many adaptive oracle calls), not single-call mapping reductions $\le_p$.
>
> > [!proof]- Proof sketch
> > If $\langle G, k\rangle$ is a yes-instance and $E \ne \emptyset$, any vertex $v$ of a cover $C^*$ with $|C^*| \le k$ makes $\langle G - v, k - 1\rangle$ a yes-instance (use $C^* \setminus \{v\}$). Conversely a cover $C'$ of $G - v$ with $|C'| \le k - 1$ gives the cover $C' \cup \{v\}$ of $G$, because the deleted edges all touch $v$. So try vertices until the oracle says yes, commit to $v$, and recurse: at most $|V|$ calls per level and at most $k$ levels. For the optimum, find the least $k$ with a yes answer (at most $|V| + 1$ calls, or $O(\log |V|)$ by binary search).

> [!definition] $\rho$-approximation algorithm (lecture slides 12 to 14; Sipser §10.1 says "$k$-optimal")
> For a **minimization** problem, a polynomial-time algorithm $\mathcal{A}$ is a $\rho$-approximation ($\rho \ge 1$) if on every instance $I$ it returns a feasible solution with $\mathcal{A}(I) \le \rho \cdot \mathrm{OPT}(I)$. For a **maximization** problem L17 writes $\mathcal{A}(I) \ge \alpha \cdot \mathrm{OPT}(I)$ with $\alpha \le 1$. An **additive** approximation has $\mathcal{A}(I) \le \mathrm{OPT}(I) + c$. A **PTAS** gives a $(1+\varepsilon)$-approximation for every fixed $\varepsilon > 0$, with running time polynomial in $n$ for each fixed $\varepsilon$. More in [[Approximation Algorithms]].

> [!theorem] Additive approximations (lecture slide 13)
> (a) **Planar vertex coloring:** every planar graph is 4-colorable (Appel-Haken 1977), and a 4-coloring can be found in polynomial time, so outputting 1 color (no edges), 2 colors (bipartite, checked by BFS) or else a 4-coloring is within $+1$ of optimal; the elementary 5-coloring algorithm is within $+2$. (b) **Edge coloring:** $\Delta \le \chi'(G) \le \Delta + 1$ (Vizing 1964), and a $(\Delta+1)$-edge-coloring is computable in polynomial time (Misra-Gries 1992), so the algorithm is within $+1$. Deciding whether $\chi'(G) = \Delta$ is NP-complete (Holyer 1981), so additive $+1$ is the best possible here unless $\mathrm{P} = \mathrm{NP}$.

> [!theorem] Maximal matching is a 2-approximation for Vertex Cover (lecture slides 15 to 17; Sipser §10.1)
> Repeatedly pick an uncovered edge, put **both** endpoints in $C$, and delete all edges they touch. The output $C$ is a vertex cover with $|C| \le 2\,|C^*|$, in $O(|V| + |E|)$ time.
>
> > [!proof]- Proof sketch
> > *Feasible:* an edge is deleted only when one of its endpoints joins $C$. *Ratio:* let $A$ be the picked edges. When an edge is picked, every edge touching its endpoints is deleted, so the edges of $A$ are pairwise vertex-disjoint (a maximal matching). Any cover must contain an endpoint of each edge of $A$, and one vertex cannot serve two disjoint edges, so $|C^*| \ge |A|$. And $|C| = 2|A|$. Hence $|C| \le 2|C^*|$. (Slide 17 writes "no two edges from $C$"; it means $A$.) Full treatment: [[Vertex Cover Approximation]].

> [!theorem] LP rounding is a 2-approximation for (weighted) Vertex Cover (lecture slides 18 to 20; Hochbaum 1982)
> Solve the LP relaxation: minimize $\sum_i w_i x_i$ subject to $x_i + x_j \ge 1$ for each edge and $0 \le x_i \le 1$. Output $S = \{v_i : x_i^* \ge \tfrac12\}$. Then $S$ is a cover and $w(S) \le 2\,\mathrm{OPT}_{LP} \le 2\,\mathrm{OPT}_{IP}$.
>
> > [!proof]- Proof sketch
> > *Feasible:* $x_i^* + x_j^* \ge 1$ forces $\max(x_i^*, x_j^*) \ge \tfrac12$. *Ratio:* for $v_i \in S$, $1 \le 2x_i^*$, so $w(S) = \sum_{i \in S} w_i \le \sum_i 2 w_i x_i^* = 2\,\mathrm{OPT}_{LP}$. Every integral cover is LP-feasible, so $\mathrm{OPT}_{LP} \le \mathrm{OPT}_{IP}$. The lecture states the unweighted case ($w_i = 1$).

> [!definition] Metric $k$-clustering, minimum maximum diameter (lecture slide 21)
> Given points $X$ with a metric $d$ ($d \ge 0$, $d(x, y) = 0$ iff $x = y$, symmetry, triangle inequality) and an integer $k$, partition $X$ into $C_1, \dots, C_k$ minimizing $\max_j \operatorname{diam}(C_j)$, where $\operatorname{diam}(C) = \max_{x, y \in C} d(x, y)$. (Slide 21 prints $\min_{1 \le j \le k}$ in the objective; the outer operation over clusters must be a $\max$, and the $\min$ is over partitions.)

> [!theorem] Farthest-first traversal is a 2-approximation (lecture slides 22 and 23; Gonzalez 1985)
> Pick any $p_1$; for $i = 2, \dots, k$ pick $p_i$ farthest from $\{p_1, \dots, p_{i-1}\}$; assign each point to its nearest center. The maximum cluster diameter is at most $2\,\mathrm{OPT}$.
>
> > [!proof]- Proof sketch
> > Let $x$ be the point farthest from its nearest center and $r$ that distance. *Upper bound:* every point is within $r$ of its center, so by the triangle inequality any two points in one cluster are within $2r$. *Lower bound:* the $k+1$ points $p_1, \dots, p_k, x$ are pairwise at distance $\ge r$: $x$ is at distance $\ge r$ from every center by definition of $r$, and when $p_b$ was chosen ($a < b$) it was at least as far from $\{p_1, \dots, p_{b-1}\}$ as $x$ was, which is $\ge r$. Any $k$-clustering puts two of these $k+1$ points together (pigeonhole), so $\mathrm{OPT} \ge r$. Hence the output diameter is $\le 2r \le 2\,\mathrm{OPT}$.

> [!theorem] General TSP has no constant-factor approximation unless P = NP (lecture slide 24; Sahni-Gonzalez 1976)
> If $\mathrm{P} \ne \mathrm{NP}$, then for every constant $\rho \ge 1$ no polynomial-time algorithm is a $\rho$-approximation for TSP with arbitrary edge costs.
>
> > [!proof]- Proof sketch
> > Given $G = (V, E)$ for HAM-CYCLE, build the complete graph with $c(u, v) = 1$ if $(u, v) \in E$ and $\rho|V| + 1$ otherwise. If $G$ is Hamiltonian, $\mathrm{OPT} = |V|$, so a $\rho$-approximation returns a tour of cost $\le \rho|V|$. If not, every tour uses a non-edge, so every tour costs $\ge (\rho|V| + 1) + (|V| - 1) > \rho|V|$. Comparing the returned cost with $\rho|V|$ decides HAM-CYCLE in polynomial time, so $\mathrm{P} = \mathrm{NP}$. The costs violate the triangle inequality, which is why metric TSP escapes ([[L17 Approximation Algorithms II]]). Details: [[TSP Approximation]], [[Hardness of Approximation]].

## Constructions step by step

**1. VERTEX-COVER $\le_p$ SET-COVER** (special case to general case).
1. Number the edges $e_1, \dots, e_m$; set $U = \{1, \dots, m\}$.
2. For each vertex $v$ output $S_v = \{i : v \text{ is an endpoint of } e_i\}$.
3. Keep the same budget $k$.
- *Why correct:* a vertex covers exactly the edges in its set, so choosing vertices is choosing sets. *Size:* $|V|$ sets of total size $2|E|$.

**2. Search from decision** (FIND-VERTEX-COVER with an oracle).
1. Ask the oracle about $\langle G, k\rangle$; if no, stop.
2. If $G$ has no edges, return $\emptyset$.
3. For each $v$, ask about $\langle G - v, k - 1\rangle$; at the first yes, output $v$ and recurse on $(G - v, k - 1)$.
- *Why correct:* step 3 always succeeds because any vertex of a small cover works. *Cost:* at most $1 + k|V|$ oracle calls, each on a smaller graph.

**3. Maximal-matching 2-approximation.**
1. $C \leftarrow \emptyset$, $A \leftarrow \emptyset$.
2. While an edge $(u, v)$ remains: add it to $A$, add $u$ and $v$ to $C$, delete every edge touching $u$ or $v$.
3. Return $C$.
- *Why correct:* maximality gives feasibility; disjointness gives $|C^*| \ge |A|$. *Time:* $O(|V| + |E|)$.

**4. LP rounding.**
1. Write the LP relaxation ($|V|$ variables, $|E|$ edge constraints plus bounds).
2. Solve it in polynomial time (ellipsoid or interior point).
3. Round: keep $v_i$ iff $x_i^* \ge \tfrac12$.
- *Why correct:* threshold $\tfrac12$ is the largest one that still covers every edge; the factor 2 comes from $1 \le 2x_i^*$ on kept vertices.

**5. Farthest-first traversal ($k$-clustering).**
1. $p_1 \leftarrow$ any point; maintain $\delta(y) = \min_j d(y, p_j)$ for every point.
2. Repeat $k - 1$ times: $p_i \leftarrow \arg\max_y \delta(y)$, then update $\delta$.
3. Assign each point to its nearest center.
- *Why correct:* the witness $x = \arg\max \delta$ after the last step gives both bounds. *Time:* $O(kn)$ distance evaluations.

**6. Gap reduction for general TSP.**
1. Input $G = (V, E)$ with $|V| \ge 3$; fix the constant $\rho$.
2. Weights: 1 on edges of $G$, $\rho|V| + 1$ on non-edges.
3. Run the hypothetical $\rho$-approximation; accept iff the tour costs $\le \rho|V|$.
- *Why correct:* yes-instances have $\mathrm{OPT} = |V|$; no-instances have $\mathrm{OPT} > \rho|V|$; the factor $\rho$ cannot bridge the gap. *Time:* $O(|V|^2)$ to write the weights, each of $O(\log(\rho|V|))$ bits.

## Run it

> [!lab] Approximation Ratio Laboratory
> [Open the approximation lab](../../labs/approximation-lab.html): step the maximal-matching algorithm on the slide-16 graph and on a star, run greedy Set Cover with prices per element, and compare Double Tree against the exact TSP optimum. It is the vault's hands-on lab for L16 and L17; all labs are listed in [[Lab Hub]].
> Companion app (prerequisites; it has no approximation module yet): [NP-completeness](https://computation-theory-app.vercel.app/learn?topic=np-complete) · [Lab: Reduction map (3SAT → CLIQUE)](https://computation-theory-app.vercel.app/learn?topic=redmap-lab) · [Lab: SAT and the P vs NP gap](https://computation-theory-app.vercel.app/learn?topic=np-lab)

1. **Try** the Vertex Cover tab with the "L16 Slide Graph" preset. **Predict** the picked edges, $|C|$ and the exact optimum before stepping (picks $(b, c)$, $(e, f)$, $(d, g)$; $|C| = 6$; $\mathrm{OPT} = 3$ with $\{b, d, e\}$; ratio exactly 2). **Check.**
2. **Try** the star preset $K_{1,5}$. **Predict** whether any edge order can give a ratio below 2 (no: every edge contains the center, so the first pick already puts the center and one leaf in $C$, and that ends the run with $|C| = 2$ against $\mathrm{OPT} = 1$). **Check**, then explain why this makes the factor 2 tight.
3. **Try** the Set Cover tab with the "L16 Slide Vertex-Cover → Set Cover" preset (the sets $S_a, \dots, S_f$ of slide 3). **Predict** the greedy picks and total cost ($S_c$ first, 4 new elements; then $S_f$, 3 new; cost $2 = \mathrm{OPT}$, matching the vertex cover $\{c, f\}$). **Check.**

## Worked examples

**Worked example 1: the slide-16 trace (CLRS-style graph).** Vertices $a, \dots, g$; edges $ab, bc, cd, ce, de, df, dg, ef$.
- Pick $(b, c)$: $C = \{b, c\}$; delete $ab, bc, cd, ce$. Remaining: $de, df, dg, ef$.
- Pick $(e, f)$: $C = \{b, c, e, f\}$; delete $de, ef, df$. Remaining: $dg$.
- Pick $(d, g)$: $C = \{b, c, d, e, f, g\}$, $|C| = 6$, $A = \{bc, ef, dg\}$.
- Lower bound: the three edges of $A$ are disjoint, so $\mathrm{OPT} \ge 3$. Indeed $\{b, d, e\}$ covers all eight edges, so $\mathrm{OPT} = 3$ and the ratio is exactly 2.
- Had the algorithm started with $(d, e)$ it would delete $cd, ce, de, df, dg, ef$, then pick $(a, b)$ (deleting $bc$ too), and stop with $C = \{a, b, d, e\}$: ratio $4/3$. The guarantee is worst case over all choices.

**Worked example 2: the slide-3 reduction.** $V = \{a, \dots, f\}$ with $S_a = \{3, 7\}$, $S_b = \{2, 4\}$, $S_c = \{3, 4, 5, 6\}$, $S_d = \{5\}$, $S_e = \{1\}$, $S_f = \{1, 2, 6, 7\}$, $k = 2$.
- Vertex cover $\{c, f\}$: $S_c \cup S_f = \{1, \dots, 7\} = U$, so the Set Cover instance is a yes-instance with the same budget.
- Reverse: any 2 sets covering $U$ must include $S_c$ (only $S_c$ and $S_d$ contain 5, and $S_d$ leaves 1 to 4 and 6, 7 for one more set, impossible) and then $S_f$ (the only set covering 1, 2 and 7 together), giving back $\{c, f\}$.

**Worked example 3: LP rounding on a triangle.** $V = \{1, 2, 3\}$, all three edges.
- LP optimum: $x = (\tfrac12, \tfrac12, \tfrac12)$, value $\tfrac32$. It is optimal: adding the three constraints gives $2(x_1 + x_2 + x_3) \ge 3$.
- Rounding at $\tfrac12$ keeps all three vertices: $|S| = 3 \le 2 \cdot \tfrac32$. The integral optimum is 2, so the ratio here is $1.5$.
- Rounding with the strict rule $x_i > \tfrac12$ keeps nothing and covers no edge: the threshold must be $\ge$, not $>$.

**Worked example 4: the TSP gap with $\rho = 2$ on 4 vertices.** Non-edge weight $\rho|V| + 1 = 9$.
- $G = C_4$ (a 4-cycle): the cycle itself is a tour of cost 4, so a 2-approximation must return cost $\le 8$: accept.
- $G = K_{1,3}$ (center $z$, leaves $a, b, c$): each leaf has degree 1, so every tour uses at least two leaf-to-leaf non-edges; the cheapest tour $z, a, b, c, z$ costs $1 + 9 + 9 + 1 = 20 > 8$: reject.

## Practice problems

**Problem 16.1 (easy).** A student "improves" the matching algorithm by adding only **one** endpoint (either one) of each picked edge to $C$. Show that the result is still a vertex cover but that no constant ratio holds.

> [!example]- Solution
> *Still a cover:* the modified algorithm must also delete only edges touching the chosen vertex, so it runs until every edge touches $C$. *Unbounded ratio:* on the star $K_{1,n}$, an adversarial choice adds a leaf each time; each step deletes only that leaf's edge, so after $n$ steps $C$ is all $n$ leaves while $\mathrm{OPT} = 1$ (the center). The factor-2 proof breaks because the picked edges are no longer disjoint (they all share the center), so $|A|$ is no longer a lower bound on $\mathrm{OPT}$.

**Problem 16.2 (medium).** Show that the Vertex Cover LP has **integrality gap** approaching 2: find graphs with $\mathrm{OPT}_{IP} / \mathrm{OPT}_{LP} \to 2$. What does this say about analyses that compare only to $\mathrm{OPT}_{LP}$?

> [!example]- Solution
> Take $K_n$. Any cover misses at most one vertex (two missed vertices leave their edge uncovered), and any $n - 1$ vertices cover, so $\mathrm{OPT}_{IP} = n - 1$. All $x_i = \tfrac12$ is feasible with value $n/2$; summing all $\binom{n}{2}$ edge constraints gives $(n - 1)\sum_i x_i \ge \binom{n}{2}$, so $\sum_i x_i \ge n/2$ and $\mathrm{OPT}_{LP} = n/2$. The ratio is $(n-1)/(n/2) = 2 - 2/n \to 2$. Any algorithm whose proof only shows $\mathrm{ALG} \le \rho \cdot \mathrm{OPT}_{LP}$ must have $\rho \ge 2 - 2/n$ on $K_n$, so this LP cannot certify a factor below 2.

**Problem 16.3 (medium).** Assume a polynomial-time decider for $\text{INDEPENDENT-SET} = \{\langle G, k\rangle : G \text{ has an independent set of size } \ge k\}$. Give a polynomial-time algorithm that outputs a **maximum** independent set, and count the oracle calls.

> [!example]- Solution
> First find $k^* = \max\{k : \langle G, k\rangle \in \text{IS}\}$ by trying $k = |V|, |V| - 1, \dots$ (at most $|V| + 1$ calls, or binary search). Then process $v_1, \dots, v_n$ in order with a current graph $H$, initially $G$: if $\langle H - v_i, k^*\rangle$ is a yes-instance, delete $v_i$; otherwise keep it. *Invariant:* $H$ always has an independent set of size $k^*$. A kept vertex $v$ lies in **every** size-$k^*$ independent set of the graph $H_v$ present when $v$ was processed. Later graphs are subgraphs of $H_v$, so their size-$k^*$ independent sets are size-$k^*$ independent sets of $H_v$ and still contain $v$. So at the end every size-$k^*$ independent set of the final $H$ contains all of its vertices, which means $V(H)$ itself is an independent set of size $k^*$: output it. Total: at most $2|V| + 1$ oracle calls. Like slide 11, this is a Turing reduction.

**Problem 16.4 (medium-hard).** The "max-degree greedy" for Vertex Cover repeatedly adds a vertex of largest remaining degree and deletes its edges. Show its ratio can be $\Omega(\log n)$, so it is **not** a 2-approximation.

> [!example]- Solution
> Build a bipartite graph with left side $L = \{u_1, \dots, u_k\}$. For each $i = 2, \dots, k$, add a group $R_i$ of $\lfloor k/i\rfloor$ right vertices, each joined to $i$ vertices of $L$, with the neighborhoods inside one group pairwise disjoint. Every $u \in L$ has at most one neighbor per group, so degree $\le k - 1$, while $R_k$'s vertex has degree $k$. *Invariant:* when greedy starts on group $R_i$ (groups $R_k, \dots, R_{i+1}$ already deleted), every $u \in L$ has remaining degree $\le i - 1$ (at most one edge into each of $R_2, \dots, R_i$), while each untouched vertex of $R_i$ still has degree $i$. So greedy (with any tie-breaking) takes all of $R_i$ before any vertex of $L$, and so on down to $R_2$. It outputs all of $R$: $\sum_{i=2}^{k}\lfloor k/i\rfloor \ge k(H_k - 1) - (k - 1) = \Omega(k \log k)$ vertices, while $L$ is a cover of size $k$. With $n = \Theta(k \log k)$ the ratio is $\Omega(\log n)$; already $k = 16$ gives 34 versus 16. (This greedy is exactly greedy Set Cover run on the instance of Construction 1, so it also shows that greedy Set Cover can lose a logarithmic factor; see [[Set Cover Greedy Approximation]].)

**Problem 16.5 (exam-hard).** In **$f$-frequency Set Cover** every element lies in at most $f$ of the sets, and set $S_i$ has cost $c_i > 0$. Give an LP-rounding $f$-approximation and prove it. Check that $f = 2$ recovers slide 20.

> [!example]- Solution
> LP: minimize $\sum_i c_i x_i$ subject to $\sum_{i : e \in S_i} x_i \ge 1$ for every $e \in U$ and $0 \le x_i \le 1$. Solve it and output $\mathcal{C} = \{S_i : x_i^* \ge 1/f\}$. *Feasible:* the constraint for $e$ has at most $f$ terms summing to $\ge 1$, so one term is $\ge 1/f$ (averaging). *Ratio:* for kept sets $1 \le f x_i^*$, so $c(\mathcal{C}) \le \sum_i c_i f x_i^* = f\,\mathrm{OPT}_{LP} \le f\,\mathrm{OPT}$. Vertex Cover is the case $U = E$, sets $S_v$: each edge lies in exactly 2 sets, so $f = 2$ and the threshold is $\tfrac12$ (Hochbaum 1982).

## Self-check

**Q1.** True or false: in $\text{VERTEX-COVER} \le_p \text{SET-COVER}$, each vertex of $G$ becomes an element of the universe.
> [!question]- Answer
> False. Each **edge** becomes an element; each vertex becomes the set of its incident edges.

**Q2.** Why is LP in P while 0-1 ILP is NP-complete?
> [!question]- Answer
> Without integrality the feasible region is a convex polyhedron and the ellipsoid method optimizes over it in polynomial time (Khachiyan 1979). Requiring $x_i \in \{0, 1\}$ lets the program encode Vertex Cover exactly (slide 7).

**Q3.** Which property of the picked edge set $A$ gives $|C^*| \ge |A|$: (a) $A$ is a spanning tree, (b) $A$ is a maximum matching, (c) no two edges of $A$ share a vertex, (d) every vertex of $A$ has degree $\ge 2$?
> [!question]- Answer
> (c). Disjointness gives the lower bound; maximality gives feasibility. A maximum matching is not needed.

**Q4.** True or false: rounding the Vertex Cover LP with the strict rule $x_i^* > \tfrac12$ still yields a cover.
> [!question]- Answer
> False. On a triangle the optimal LP solution is all $\tfrac12$, and strict rounding keeps nothing.

**Q5.** Where does the farthest-first proof use the triangle inequality?
> [!question]- Answer
> Only in the upper bound: two points of one cluster are within $d(y, p_i) + d(p_i, z) \le 2r$. The lower bound $\mathrm{OPT} \ge r$ is pure pigeonhole.

**Q6.** True or false: slide 24 shows that Euclidean TSP has no constant-factor approximation unless P = NP.
> [!question]- Answer
> False. The slide-24 weights violate the triangle inequality. Metric TSP has a 2-approximation and a $1.5$-approximation ([[L17 Approximation Algorithms II]]), and Euclidean TSP even has a PTAS.

## Exam traps

> [!trap] "The 2-approximation needs a maximum matching."
> Any **maximal** matching, found greedily in linear time, suffices. The proof uses only disjointness and maximality.

> [!trap] "FIND-VERTEX-COVER $\le_p$ VERTEX-COVER is a mapping reduction."
> It asks the oracle many adaptive questions, so it is a polynomial-time Turing reduction. A mapping reduction makes one query and copies the answer.

> [!trap] "VERTEX-COVER $\le_p$ SET-COVER shows Vertex Cover is hard."
> Backwards. A reduction $A \le_p B$ transfers hardness from $A$ to $B$. This one shows Set Cover is at least as hard as Vertex Cover.

> [!trap] "Equivalent problems approximate equally well."
> $S$ is independent iff $V \setminus S$ is a cover, so the two decision problems are equivalent, yet Vertex Cover has a 2-approximation while maximum independent set cannot be approximated within $n^{1-\varepsilon}$ unless P = NP (Håstad; Zuckerman). Complementing turns a small additive error in the cover into a huge relative error in the independent set.

> [!trap] "The matching algorithm also works for weighted Vertex Cover."
> Taking both endpoints can buy a vertex of weight $10^9$ next to a neighbor of weight 1. Use LP rounding (slides 18 to 20), whose proof is weight-aware.

> [!trap] "$\min_{1 \le j \le k}$ of the cluster diameters" (slide 21 as printed).
> Minimizing over clusters would let one singleton cluster make the objective 0. The objective is the **maximum** diameter, minimized over partitions.

> [!trap] "Slide 24 rules out approximating TSP, period."
> Only for arbitrary costs. The weight $\rho|V| + 1$ on a non-edge $(u, w)$ exceeds $c(u, v) + c(v, w) = 2$ whenever $u$ and $w$ have a common neighbor, so the instance is not metric.

## Connections

- **Back:** [[L15 NP-Complete Problems]] built the slide-1 tree up to Independent Set and Vertex Cover; this lecture adds Set Cover and ILP.
- **Back:** [[Polynomial-Time Reductions]] and [[Cook-Levin Theorem]] supply the definition of $\le_p$ and the root 3CNFSAT.
- **Forward:** [[L17 Approximation Algorithms II]] does metric TSP (Double Tree, Christofides), MAX-3CNF and randomized rounding for Set Cover.
- **Forward:** [[Set Cover Greedy Approximation]] and [[PS6 Problem 1 Coaching]] analyze the greedy algorithm for the Set Cover problem introduced here.
- **Forward:** [[Hardness of Approximation]] generalizes the slide-24 gap idea into PCP-based lower bounds.
- **Real world:** LP relaxations and branch-and-bound over them are the engine of industrial integer-programming solvers (airline crew scheduling, cloud placement), and farthest-first traversal is the standard seeding for $k$-center clustering of large data sets.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [49:32](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=2972s) MIT Lecture 15, what NP-complete means: defines NP-completeness as membership in NP plus every NP problem reducing to it, and shows that one such problem in P would put all of NP in P. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])
- [53:44](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=3224s) MIT Lecture 15, which way the reduction goes: states that a hardness proof reduces 3SAT, or another problem already known to be NP-complete, to the new problem. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])
- [54:29](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=3269s) MIT Lecture 15, what an NP-completeness proof buys you: tells of a robotics student whose problem turned out NP-complete and treats that as strong evidence to stop hunting for an exact polynomial algorithm. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])

## Sources

- Karp, R. M. (1972). Reducibility Among Combinatorial Problems. [link](https://doi.org/10.1007/978-1-4684-2001-2_9)
- Khachiyan, L. G. (1979; English 1980). Polynomial algorithms in linear programming. [link](https://doi.org/10.1016/0041-5553(80)90061-0)
- Appel, K., and Haken, W. (1977). Every planar map is four colorable. Part I: Discharging. [link](https://doi.org/10.1215/ijm/1256049011)
- Misra, J., and Gries, D. (1992). A constructive proof of Vizing's theorem. [link](https://doi.org/10.1016/0020-0190(92)90041-S)
- Hochbaum, D. S. (1982). Approximation algorithms for the set covering and vertex cover problems. [link](https://doi.org/10.1137/0211045)
- Gonzalez, T. F. (1985). Clustering to minimize the maximum intercluster distance. [link](https://doi.org/10.1016/0304-3975(85)90224-5)
- Sahni, S., and Gonzalez, T. (1976). P-complete approximation problems. [link](https://doi.org/10.1145/321958.321975)
- Arora, S., Lund, C., Motwani, R., Sudan, M., and Szegedy, M. (1998). Proof verification and the hardness of approximation problems. [link](https://doi.org/10.1145/278298.278306)
- Khot, S., and Regev, O. (2008). Vertex cover might be hard to approximate to within 2 − ε. [link](https://doi.org/10.1016/j.jcss.2007.06.019)
- Vazirani, V. V. (2001). Approximation Algorithms. [link](https://doi.org/10.1007/978-3-662-04565-7)
- Williamson, D. P., and Shmoys, D. B. (2011). The Design of Approximation Algorithms. [link](https://doi.org/10.1017/CBO9780511921735)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.4, §7.5, §10.1. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Approximation Algorithms]]
- [[Vertex Cover Approximation]]
- [[Set Cover Greedy Approximation]]
- [[TSP Approximation]]
- [[Hardness of Approximation]]
- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[P versus NP]]
- [[L15 NP-Complete Problems]]
- [[L17 Approximation Algorithms II]]
- [[PS5 Problem 1 Coaching]]
- [[PS6 Problem 1 Coaching]]
- [[Reduction Atlas]]
- [[Complexity Class Zoo]]
- [[Lab Hub]]
