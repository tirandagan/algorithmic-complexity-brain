---
type: "lecture"
title: "L17 Approximation Algorithms II"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 17
sipser: "10.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[TSP Approximation]]"
  - "[[Set Cover Greedy Approximation]]"
  - "[[Hardness of Approximation]]"
  - "[[Approximation Algorithms]]"
  - "[[L16 NP-Completeness and Approximation I]]"
  - "[[L18 Space Complexity]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.6028/JRES.069B.013"
  - "https://doi.org/10.1007/s43069-021-00101-z"
  - "https://doi.org/10.1145/3406325.3451009"
  - "https://doi.org/10.1145/321958.321975"
  - "https://doi.org/10.1016/S0022-0000(74)80044-9"
  - "https://doi.org/10.1016/0012-365X(75)90058-8"
  - "https://doi.org/10.1287/moor.4.3.233"
  - "https://doi.org/10.1145/2157.2158"
  - "https://doi.org/10.1007/BF02579324"
  - "https://doi.org/10.1145/278298.278306"
  - "https://doi.org/10.1145/285055.285059"
  - "https://doi.org/10.1145/502090.502098"
  - "https://doi.org/10.1145/2591796.2591884"
  - "https://doi.org/10.1017/CBO9780511921735"
  - "https://doi.org/10.1007/978-3-662-04565-7"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
  - "https://computation-theory-app.vercel.app/learn?topic=np-lab"
---

# L17 Approximation Algorithms II

Structure, randomness and relaxation each buy a guarantee that NP-hardness alone forbids. With the **triangle inequality**, TSP stops being hopeless: a minimum spanning tree costs less than an optimal tour, so walking around a doubled tree gives a 2-approximation (Double Tree), and patching only the odd-degree vertices with a minimum matching gives $3/2$ (Christofides). With **randomness**, a coin flip per variable satisfies $7/8$ of the clauses of a 3-CNF formula in expectation, the method of conditional expectations turns that into a deterministic algorithm, and Håstad's theorem says no polynomial-time algorithm does better unless $\mathrm{P} = \mathrm{NP}$. With an **LP relaxation** read as probabilities, randomized rounding covers every element of a weighted Set Cover instance at cost $O(\log N)$ times optimal, which is also essentially the best possible.

> [!abstract] At a glance
> - Metric TSP: MST lower bound $\mathrm{cost}(T) \le \mathrm{OPT}$, Double Tree ($\le 2\,\mathrm{OPT}$), Christofides ($\le \tfrac32\,\mathrm{OPT}$, via $\mathrm{cost}(M) \le \mathrm{OPT}/2$), and the recap that general TSP has no constant ratio.
> - MAX-3CNF: a random assignment satisfies $\tfrac78 m$ clauses in expectation; conditional expectations derandomize it; $\tfrac78 + \varepsilon$ is NP-hard (Håstad 2001).
> - Weighted Set Cover: IP, LP relaxation, randomized rounding repeated $\ln N + 1$ times, union bound and Markov: an $O(\log N)$-approximation with constant probability per attempt.
> - Sipser: §10.1 introduces approximation algorithms; everything here goes beyond Sipser (Williamson-Shmoys, Vazirani).
> - Builds on: [[L16 NP-Completeness and Approximation I]], [[Approximation Algorithms]], [[NP-Complete Problems]], [[Cook-Levin Theorem]].
> - Unlocks: [[TSP Approximation]], [[Set Cover Greedy Approximation]], [[Hardness of Approximation]], [[PS6 Problem 1 Coaching]], [[PS6 Problem 2 Coaching]], [[PS6 Problem 3 Coaching]].

## The story

Approximation algorithms became a field with one paper. In 1974 David S. Johnson analyzed simple heuristics for Set Cover, MAX-SAT and other problems and proved worst-case ratios for them ([Johnson 1974](https://doi.org/10.1016/S0022-0000(74)80044-9)): greedy Set Cover is within a factor $H_n \approx \ln n$, and simple MAX-SAT heuristics satisfy at least half the clauses, or $1 - 2^{-k}$ of them when every clause has at least $k$ literals. László Lovász reached the same $H_n$ bound through fractional covers ([Lovász 1975](https://doi.org/10.1016/0012-365X(75)90058-8)) and Vašek Chvátal extended it to weighted Set Cover with the pricing argument you reconstruct in PS6 ([Chvátal 1979](https://doi.org/10.1287/moor.4.3.233)).

The TSP chapter of the story is a 45-year standoff. In 1976 Nicos Christofides, visiting Carnegie Mellon, wrote a technical report showing that Jack Edmonds's polynomial-time minimum-weight perfect matching ([Edmonds 1965](https://doi.org/10.6028/JRES.069B.013)) could replace the wasteful edge-doubling of the tree heuristic and bring the metric TSP ratio from 2 down to $3/2$. The report was never formally published during his lifetime; it appeared in *Operations Research Forum* in 2022 ([Christofides 1976/2022](https://doi.org/10.1007/s43069-021-00101-z)). Anatoliy Serdyukov found the same algorithm independently in the Soviet Union in 1978, which is why it is now often called the Christofides-Serdyukov algorithm. For more than four decades nobody beat $3/2$ for general metric TSP, until Anna Karlin, Nathan Klein and Shayan Oveis Gharan sampled a random spanning tree from a maximum-entropy distribution and improved the ratio by about $10^{-36}$ ([Karlin, Klein and Oveis Gharan 2021](https://doi.org/10.1145/3406325.3451009)). Whether the ratio can be pushed down to $4/3$, the conjectured integrality gap of the standard TSP linear program, is open.

Randomness entered through LPs. Prabhakar Raghavan and Clark Thompson introduced **randomized rounding**, reading an optimal fractional solution as a list of coin biases ([Raghavan and Thompson 1987](https://doi.org/10.1007/BF02579324)); slides 37 to 41 apply it to weighted Set Cover. Then the PCP Theorem ([Arora et al. 1998](https://doi.org/10.1145/278298.278306)) showed that MAX-3SAT has no approximation scheme unless $\mathrm{P} = \mathrm{NP}$, and Johan Håstad made the bound exact: for every $\varepsilon > 0$, approximating MAX-E3SAT within $\tfrac78 + \varepsilon$ is NP-hard ([Håstad 2001](https://doi.org/10.1145/502090.502098)). Flipping a fair coin for every variable is optimal. The same happened for Set Cover: Uriel Feige showed that $(1 - \varepsilon)\ln n$ cannot be beaten unless NP has quasi-polynomial algorithms ([Feige 1998](https://doi.org/10.1145/285055.285059)), and Irit Dinur and David Steurer brought the assumption down to $\mathrm{P} \ne \mathrm{NP}$ ([Dinur and Steurer 2014](https://doi.org/10.1145/2591796.2591884)). Meanwhile, for coloring 3-colorable graphs, Avi Wigderson's 1983 algorithm used neighborhood structure to get below the trivial $O(n)$ colors ([Wigderson 1983](https://doi.org/10.1145/2157.2158)); you rebuild it in PS6.

> [!story] "A (slightly) improved approximation algorithm for metric TSP"
> That is the actual title of the STOC 2021 paper by Karlin, Klein and Oveis Gharan ([doi](https://doi.org/10.1145/3406325.3451009)). The parenthetical is honest: the new ratio is $\tfrac32 - \varepsilon$ for an $\varepsilon$ of roughly $10^{-36}$. It made headlines anyway, because the $\tfrac32$ of 1976 had resisted every attempt for 45 years.

## Picture it

![[L17-tsp-christofides.svg]]
*Notice: both pipelines share the MST. Double Tree pays for a second copy of every tree edge; Christofides pays only for a matching on the six odd-degree vertices, and the bottom panel shows why that matching costs at most $\mathrm{OPT}/2$.*

![[L17-max3cnf-condexp-anim.svg]]
*Notice: at every node the two children average to the parent's value ($3.5$), so the larger child is never below it; following the larger child ends at an assignment satisfying all 4 clauses.*

```mermaid
flowchart LR
  T["MST T: cost(T) ≤ OPT"] --> D2["Double every edge: all degrees even"]
  D2 --> E1["Euler tour: cost = 2 cost(T)"]
  T --> O["Odd-degree set O (even size)"]
  O --> M["Min perfect matching M on O: cost(M) ≤ OPT/2"]
  M --> E2["Euler tour of T + M: cost(T) + cost(M)"]
  E1 --> S["Shortcut repeats (triangle inequality)"]
  E2 --> S
  S --> R1["Double Tree: ≤ 2 OPT"]
  S --> R2["Christofides: ≤ 1.5 OPT"]
```
*Notice: the only difference between the two algorithms is how they make every degree even. Fixing only the odd vertices halves the overhead.*

```mermaid
flowchart LR
  LP["Solve LP: fractions p_i, cost OPT_LP"] --> R["One round: keep S_i with prob. p_i"]
  R --> P1["Each element missed with prob. ≤ 1/e"]
  P1 --> REP["Repeat ln N + 1 rounds, take the union"]
  REP --> UB["Union bound: some element missed with prob. ≤ 1/e"]
  REP --> MK["Expected cost ≤ (ln N + 1) OPT_LP; Markov: ≤ 2x that w.p. ≥ 1/2"]
  UB --> OUT["Valid and cheap w.p. ≥ 1/2 − 1/e > 0.13; check and retry"]
  MK --> OUT
```
*Notice: the $\ln N$ factor is exactly the price of the union bound over $N$ elements.*

## Core ideas

> [!definition] Metric TSP (lecture slide 2)
> Input: a complete graph on $V$ with costs $c(u, v) \ge 0$ satisfying the **triangle inequality** $c(u, w) \le c(u, v) + c(v, w)$ for all $u, v, w$ (for example Euclidean distances). Output: a Hamiltonian cycle (tour) of minimum total cost $\mathrm{OPT}$.

> [!theorem] Lemma: an MST is cheaper than an optimal tour (lecture slide 19)
> If $T$ is a minimum spanning tree then $\mathrm{cost}(T) \le \mathrm{OPT}$, with strict inequality when all costs are positive.
>
> > [!proof]- Proof sketch
> > Delete one edge from an optimal tour: what remains is a Hamiltonian path, which is a spanning tree. Since $T$ is a **minimum** spanning tree, $\mathrm{cost}(T) \le \mathrm{cost}(\text{path}) = \mathrm{OPT} - c(e) \le \mathrm{OPT}$. (Slide 19 writes "the cost of this tree is no more than cost(T)"; the inequality must point the other way.)

> [!theorem] Double Tree is a 2-approximation for metric TSP (lecture slides 3 to 19)
> Find an MST $T$, double each edge, take an Euler tour of the doubled tree, and shortcut repeated vertices. The resulting tour costs at most $2\,\mathrm{cost}(T) \le 2\,\mathrm{OPT}$.
>
> > [!proof]- Proof sketch
> > Doubling makes every degree even and keeps the multigraph connected, so an Euler tour exists; it traverses each tree edge twice, costing $2\,\mathrm{cost}(T)$. Shortcutting replaces a stretch $u, v_1, \dots, v_r, w$ of already visited vertices by the direct edge $(u, w)$, and repeated use of the triangle inequality gives $c(u, w) \le c(u, v_1) + \dots + c(v_r, w)$. So the tour costs $\le 2\,\mathrm{cost}(T) \le 2\,\mathrm{OPT}$. Polynomial time: Prim in $O(|V|^2)$, Euler tour and shortcutting in linear time.

> [!theorem] Handshake lemma
> In any graph, $\sum_v \deg(v) = 2|E|$, so the number of odd-degree vertices is even.

> [!theorem] Christofides (Christofides 1976, Serdyukov 1978) is a 3/2-approximation (lecture slides 20 to 29)
> Find an MST $T$; let $O$ be its odd-degree vertices; find a minimum-weight perfect matching $M$ on $O$; take an Euler tour of the multigraph $T \cup M$; shortcut. The tour costs at most $\mathrm{cost}(T) + \mathrm{cost}(M) \le \mathrm{OPT} + \tfrac12\mathrm{OPT}$.
>
> > [!proof]- Proof sketch
> > *Euler tour exists:* vertices even in $T$ stay even; each odd vertex gains exactly one matching edge; $T$ connects everything. *Claim $\mathrm{cost}(M) \le \mathrm{OPT}/2$:* shortcut an optimal tour so that it visits only the vertices of $O$, in tour order; by the triangle inequality the resulting cycle $C_O$ costs $\le \mathrm{OPT}$. Since $|O|$ is even, the edges of $C_O$ alternate into two perfect matchings $M_1, M_2$ of $O$. $M$ is a minimum perfect matching, so $2\,\mathrm{cost}(M) \le \mathrm{cost}(M_1) + \mathrm{cost}(M_2) = \mathrm{cost}(C_O) \le \mathrm{OPT}$. *Total:* shortcutting never increases cost, so the tour costs $\le \mathrm{cost}(T) + \mathrm{cost}(M) \le \tfrac32\mathrm{OPT}$. Polynomial time: the matching is on a general (non-bipartite) graph and needs Edmonds's blossom algorithm. See [[TSP Approximation]].

> [!theorem] Recap: general TSP (lecture slide 30 = L16 slide 24)
> Without the triangle inequality, no constant $\rho$ works unless $\mathrm{P} = \mathrm{NP}$. Proof in [[L16 NP-Completeness and Approximation I#Core ideas]].

> [!definition] MAX-3CNF (lecture slide 31)
> Given a 3-CNF formula $\phi = C_1 \wedge \dots \wedge C_m$ whose clauses each have three **distinct** variables (no $(x \vee x \vee y)$, no $(x \vee \neg x \vee y)$), find an assignment satisfying as many clauses as possible. An algorithm is an $\alpha$-approximation ($\alpha \le 1$) if it always satisfies $\ge \alpha \cdot \mathrm{OPT}$ clauses.

> [!theorem] A random assignment satisfies $\tfrac78 m$ clauses in expectation (lecture slides 31 to 33)
> Set each variable true with probability $\tfrac12$, independently. Each clause is false only if its three distinct literals are all false, which has probability $\tfrac18$. With $Z_i$ the indicator that $C_i$ is satisfied, linearity of expectation gives $\mathbb{E}[\sum_i Z_i] = \sum_i \tfrac78 = \tfrac78 m \ge \tfrac78\mathrm{OPT}$. More generally, with $m_k$ clauses on $k$ distinct variables, $\mathbb{E}[\#\text{satisfied}] = \sum_k m_k(1 - 2^{-k}) \ge m/2$.

> [!theorem] Method of conditional expectations (lecture slides 34 and 35)
> Fix $x_1, x_2, \dots, x_n$ one at a time, each time choosing the value whose conditional expectation (remaining variables random) is larger. The final assignment satisfies at least $\tfrac78 m$ clauses, deterministically, in polynomial time.
>
> > [!proof]- Proof sketch
> > Write $E(a_1, \dots, a_i)$ for the expected number of satisfied clauses when $x_1, \dots, x_i$ are fixed and the rest are random. It is computable exactly: a clause already true contributes 1, a clause already false contributes 0, and a clause with $j \ge 1$ unset literals and none true contributes $1 - 2^{-j}$. By total expectation $E(a_1, \dots, a_{i-1}) = \tfrac12 E(\dots, T) + \tfrac12 E(\dots, F) \le \max$ of the two, so choosing the larger never decreases the value. It starts at $\tfrac78 m$ and ends at the actual count of satisfied clauses. Time $O(n \cdot |\phi|)$.

> [!theorem] Håstad's theorem (lecture slide 36; Håstad 2001)
> For every $\varepsilon > 0$, achieving a $(\tfrac78 + \varepsilon)$-approximation for MAX-3CNF is NP-hard. (It is even NP-hard on satisfiable instances.) So the coin-flip algorithm is optimal unless $\mathrm{P} = \mathrm{NP}$. See [[Hardness of Approximation]].

> [!definition] Weighted Set Cover as an integer program (lecture slide 37)
> Universe $[N] = \{1, \dots, N\}$, sets $S_1, \dots, S_m \subseteq [N]$ with weights $w(S_i) > 0$. IP: minimize $\sum_i w(S_i)\, x_i$ subject to $\sum_{i : j \in S_i} x_i \ge 1$ for every $j \in [N]$ and $x_i \in \{0, 1\}$. The LP relaxation replaces $x_i \in \{0, 1\}$ by $0 \le x_i \le 1$. (Slide 37 writes the sum as $\sum_{j \in S_i} x_i$; the index runs over the sets $i$ that contain the fixed element $j$.)

> [!theorem] Randomized rounding gives $O(\log N)$ for weighted Set Cover (lecture slides 38 to 41; Raghavan-Thompson 1987)
> Let $p_i = x_i^*$ be an optimal LP solution. In each of $t = \lceil \ln N \rceil + 1$ independent rounds, include each $S_i$ with probability $p_i$; output the union $C$. Then $\Pr[C \text{ covers } [N]] \ge 1 - 1/e$, $\mathbb{E}[w(C)] \le t \cdot \mathrm{OPT}_{LP} \le t \cdot \mathrm{OPT}$, and with probability at least $\tfrac12 - \tfrac1e > 0.13$ the output is a valid cover of weight $\le 2t \cdot \mathrm{OPT}$.
>
> > [!proof]- Proof sketch
> > Fix $j$, contained in $S_{i_1}, \dots, S_{i_k}$ with $p_{i_1} + \dots + p_{i_k} \ge 1$. One round misses $j$ with probability $\prod_r (1 - p_{i_r}) \le e^{-\sum_r p_{i_r}} \le e^{-1}$ (using $1 - x \le e^{-x}$; the slide uses AM-GM to get $(1 - 1/k)^k \le 1/e$). Over $t \ge \ln N + 1$ independent rounds, $j$ is missed with probability $\le e^{-t} \le 1/(eN)$; a union bound over the $N$ elements gives failure probability $\le 1/e$. Each round has expected weight $\sum_i p_i w(S_i) = \mathrm{OPT}_{LP}$, so the union has expected weight $\le t\,\mathrm{OPT}_{LP}$, and Markov gives $\Pr[w(C) > 2t\,\mathrm{OPT}_{LP}] \le \tfrac12$. Both bad events together have probability $\le \tfrac1e + \tfrac12 < 1$. Because $\mathrm{OPT}_{LP}$ is known, each attempt can be checked, and repeating until success takes $O(1)$ attempts in expectation.

> [!theorem] Greedy Set Cover and the $\ln n$ threshold (beyond the slides; Johnson 1974, Lovász 1975, Chvátal 1979; Feige 1998, Dinur-Steurer 2014)
> The greedy algorithm that repeatedly picks the set of least cost per newly covered element is an $H_n$-approximation, where $H_n = 1 + \tfrac12 + \dots + \tfrac1n \le \ln n + 1$. For every $\varepsilon > 0$, a $(1 - \varepsilon)\ln n$-approximation is NP-hard. The proof of the upper bound is [[PS6 Problem 1 Coaching|PS6 Problem 1]], so it is not written out here; [[Set Cover Greedy Approximation]] gives the setting and a lower-bound example.

## Constructions step by step

**1. Prim's MST (slides 4 to 14).**
1. Start from any point; mark it chosen.
2. Repeatedly add the unchosen point nearest to the chosen set, with the edge that achieves that distance.
3. Stop after $|V| - 1$ edges.
- *Why correct:* the cut property (the cheapest edge leaving any chosen set belongs to some MST). *Time:* $O(|V|^2)$ on a complete graph with an array of best distances.

**2. Double Tree (slides 3, 15 to 19).**
1. MST $T$. 2. Double every edge (all degrees even). 3. Euler tour (equivalently, a depth-first walk around the tree). 4. Shortcut: list vertices in order of first visit and return to the start.
- *Bound:* $\le 2\,\mathrm{cost}(T) \le 2\,\mathrm{OPT}$. *Needs:* triangle inequality in step 4 only.

**3. Christofides (slides 20 to 29).**
1. MST $T$.
2. $O \leftarrow$ odd-degree vertices of $T$ ($|O|$ is even by the handshake lemma).
3. Minimum-weight perfect matching $M$ on the complete graph induced by $O$ (Edmonds; polynomial, $O(|V|^3)$ with standard implementations).
4. Euler tour of the multigraph $T \cup M$ (keep parallel edges).
5. Shortcut.
- *Bound:* $\le \mathrm{cost}(T) + \mathrm{cost}(M) \le \tfrac32\mathrm{OPT}$. *Needs:* triangle inequality twice: to shortcut $\mathrm{OPT}$ onto $O$ in the analysis, and to shortcut the Euler tour in the algorithm.

**4. Conditional expectations for MAX-3CNF (slides 34 and 35).**
1. For $i = 1, \dots, n$: compute $E_T$ and $E_F$ with the clause-by-clause formula; set $x_i$ to the better value (ties either way).
2. Output the assignment.
- *Invariant:* $E(a_1, \dots, a_i) \ge \tfrac78 m$. *Time:* $O(n \cdot |\phi|)$, or $O(|\phi|)$ by updating only clauses that contain $x_i$.

**5. Randomized rounding for weighted Set Cover (slides 37 to 41).**
1. Solve the LP; let $p_i = x_i^*$.
2. Repeat $t = \lceil \ln N\rceil + 1$ rounds: add each $S_i$ to $C$ independently with probability $p_i$.
3. If $C$ is not a cover or $w(C) > 2t\,\mathrm{OPT}_{LP}$, start over.
- *Guarantee:* every attempt succeeds with probability $> 0.13$; the output is always a cover of weight $\le 2t\,\mathrm{OPT} = O(\log N)\,\mathrm{OPT}$.

## Run it

> [!lab] Approximation Ratio Laboratory
> [Open the approximation lab](../../labs/approximation-lab.html): the **Metric TSP** tab runs Prim's MST, the doubled-tree Euler walk and shortcutting against the exact optimum (Held-Karp for small $n$); the **Greedy Set Cover** tab prices each newly covered element. All labs: [[Lab Hub]].
> Companion app (prerequisites; no approximation module yet): [NP-completeness](https://computation-theory-app.vercel.app/learn?topic=np-complete) · [Lab: SAT and the P vs NP gap](https://computation-theory-app.vercel.app/learn?topic=np-lab)

1. **Try** the Metric TSP tab with the "7-Point Euclidean Cloud" preset. **Predict** the order of the four numbers MST, OPT, shortcut tour and Euler walk before stepping (it must be $\mathrm{MST} \le \mathrm{OPT} \le \text{tour} \le \text{Euler} = 2\,\mathrm{MST}$; the lab shows about 679, 923, 1126 and 1359, a ratio of 1.22). **Check.**
2. **Try** dragging one point far away from the others. **Predict** whether the ratio tour/OPT can ever exceed 2 (no: the proof holds for every Euclidean instance, because Euclidean distance obeys the triangle inequality). **Check** by trying to break it.
3. **Try** the "Harmonic Worst-Case" Set Cover preset (one set of cost $1.01$ covering everything, and singletons of cost $\tfrac16, \tfrac15, \dots, 1$). **Predict** what greedy picks and its total (all six singletons, total $H_6 \approx 2.45$, ratio $\approx 2.43$ against $\mathrm{OPT} = 1.01$). **Check**, and compare each element's price with $\mathrm{OPT}/(n - i + 1)$.

## Worked examples

**Worked example 1: the slide instance, both algorithms.** The MST on the nine points has edges $12, 23, 34, 45, 36, 67, 68, 89$.
- *Degrees:* $1{:}1$, $2{:}2$, $3{:}3$, $4{:}2$, $5{:}1$, $6{:}3$, $7{:}1$, $8{:}2$, $9{:}1$. Odd set $O = \{1, 3, 5, 6, 7, 9\}$, six vertices (even, as promised).
- *Double Tree:* Euler tour $1,2,3,4,5,4,3,6,7,6,8,9,8,6,3,2,1$ (16 edges, cost $2\,\mathrm{cost}(T)$). Keeping first visits gives the tour $1,2,3,4,5,6,7,8,9,1$ with shortcut edges $(5,6)$, $(7,8)$, $(9,1)$.
- *Christofides:* matching $M = \{(1,9), (3,5), (6,7)\}$; $(6,7)$ becomes a double edge. Euler tour $1,2,3,4,5,3,6,7,6,8,9,1$ uses $8 + 3 = 11$ edges; deleting the repeated $3$ and $6$ gives the same tour $1,2,3,4,5,6,7,8,9,1$. Here both algorithms land on the same tour; the guarantees differ in the worst case.

**Worked example 2: the unit square.** Points $(0,0), (1,0), (1,1), (0,1)$.
- $\mathrm{OPT} = 4$ (the perimeter). An MST is the path $(0,0)-(1,0)-(1,1)-(0,1)$ of cost 3.
- Double Tree: Euler walk of cost 6; shortcutting gives the perimeter, cost 4.
- Christofides: odd vertices are the path ends $(0,0)$ and $(0,1)$; the matching edge costs 1; the Euler tour of $T \cup M$ is the perimeter itself, cost $3 + 1 = 4$.

**Worked example 3: conditional expectations on four clauses.** $\phi = (x_1 \vee x_2 \vee x_3)(\neg x_1 \vee x_2 \vee x_3)(x_1 \vee \neg x_2 \vee x_3)(\neg x_1 \vee \neg x_2 \vee \neg x_3)$, $m = 4$, start value $4 \cdot \tfrac78 = 3.5$.
- $x_1 = T$: clauses 1 and 3 are true (2); clauses 2 and 4 each have two unset literals ($\tfrac34$ each): $E_T = 3.5$. $x_1 = F$ is symmetric: $E_F = 3.5$. Choose $T$.
- $x_2 = T$: clause 2 becomes true (3 true); clause 4 has one unset literal: $3 + \tfrac12 = 3.5$. $x_2 = F$: clause 4 true, clause 2 has one unset literal: $3.5$. Choose $T$.
- $x_3 = T$ falsifies clause 4: 3. $x_3 = F$ satisfies it: 4. Choose $F$: all four clauses hold, and $4 \ge 3.5$.

**Worked example 4: the numbers behind $\ln N + 1$.** $N = 8$ elements, so $t = \lceil \ln 8\rceil + 1 = 4$ rounds.
- An element in two sets with $p = \tfrac12$ each is missed in one round with probability $\tfrac14$; an element in $k$ sets with $p = 1/k$ each is missed with probability $(1 - 1/k)^k$, which climbs toward $1/e \approx 0.368$. So $1/e$ is the worst case.
- After 4 rounds: $\le e^{-4} \approx 0.018$ per element; the union bound over 8 elements gives $\le 0.147 < 1/e$.
- Weight: each round expects $\mathrm{OPT}_{LP}$; the union expects at most $4\,\mathrm{OPT}_{LP}$, and Markov says it exceeds $8\,\mathrm{OPT}_{LP}$ with probability at most $\tfrac12$.

## Practice problems

**Problem 17.1 (easy).** Prove that every 3-CNF formula with at most 7 clauses (each on 3 distinct variables) is satisfiable. Show that 8 clauses can be unsatisfiable.

> [!example]- Solution
> A random assignment satisfies $\tfrac78 m$ clauses in expectation. Some assignment does at least as well as the average, so some assignment satisfies $\ge \tfrac78 m > m - 1$ clauses when $m \le 7$; since the count is an integer, it is $m$: all clauses. For 8 clauses, take all eight sign patterns on $x_1, x_2, x_3$: each assignment falsifies exactly the one clause whose literals are all false under it, so every assignment satisfies exactly 7 of 8.

**Problem 17.2 (medium).** Show that the factor 2 of Double Tree is tight: build metric instances on which some valid run of Double Tree (some MST and some Euler tour) returns a tour of cost approaching $2\,\mathrm{OPT}$. What does Christofides guarantee on your instance?

> [!example]- Solution
> Vertices $v_0$ (hub) and $v_1, \dots, v_m$ (leaves), $m \ge 5$. Costs: $c(v_0, v_i) = 1$; $c(v_i, v_{i+1}) = 1$ for consecutive leaves around a cycle (including $v_m v_1$); every other leaf pair costs 2. All costs lie in $\{1, 2\}$, so the triangle inequality holds ($2 \le 1 + 1$). *OPT:* the tour $v_0, v_1, \dots, v_m, v_0$ costs $m + 1 = n$, and every tour has $n$ edges of cost $\ge 1$, so $\mathrm{OPT} = n$. *Bad run:* the star at $v_0$ is an MST (cost $n - 1$, the minimum possible). The doubled star admits an Euler tour visiting the leaves in the order $1, 3, 5, \dots, 2, 4, \dots$, in which consecutive leaves are never cyclically adjacent when $m \ge 5$. Shortcutting gives two hub edges of cost 1 and $m - 1$ leaf edges of cost 2: total $2m = 2n - 2$, so the ratio is $2 - 2/n \to 2$. *Christofides on the star with $n$ even:* all $n$ vertices are odd; the matching $(v_0, v_1), (v_2, v_3), \dots, (v_{m-1}, v_m)$ uses cost-1 edges, so $\mathrm{cost}(M) = n/2$ and the tour costs $\le (n - 1) + n/2 < \tfrac32\mathrm{OPT}$, as the theorem promises.

**Problem 17.3 (medium).** For **unweighted** Set Cover, let greedy repeatedly pick the set covering the most still-uncovered elements. If an optimal cover uses $k$ sets, show that after $t$ steps at most $n(1 - 1/k)^t$ elements are uncovered, and conclude that greedy uses at most $k(\ln n + 1)$ sets. (Similar in spirit to, but different from, PS6 Problem 1, which is weighted and uses prices.)

> [!example]- Solution
> Let $U_t$ be the uncovered elements after $t$ steps. The $k$ optimal sets cover $U_t$, so by averaging one of them covers $\ge |U_t|/k$ elements of $U_t$. Greedy covers at least as many, so $|U_{t+1}| \le |U_t|(1 - 1/k)$ and by induction $|U_t| \le n(1 - 1/k)^t < n e^{-t/k}$ (using $1 - x < e^{-x}$ for $x > 0$; the case $k = 1$ is trivial). For $n \ge 2$, at $t = \lceil k \ln n\rceil \ge 1$ this is $< n e^{-\ln n} = 1$, so $U_t = \emptyset$ ($n = 1$ is trivial). Greedy stops within $\lceil k\ln n\rceil \le k\ln n + 1 \le k(\ln n + 1)$ steps.

**Problem 17.4 (medium-hard).** A graph is **triangle-free** if no three vertices are pairwise adjacent. Give a polynomial-time algorithm that finds an independent set of size at least $\lfloor\sqrt{n}\rfloor$ in any triangle-free graph on $n \ge 1$ vertices, and prove it. (Similar in spirit to PS6 Problem 2: a degree threshold splits the argument into two cases.)

> [!example]- Solution
> Let $d = \lfloor\sqrt n\rfloor \ge 1$. *Case 1: some vertex $v$ has degree $\ge d$.* Two neighbors of $v$ cannot be adjacent (they would form a triangle with $v$), so $N(v)$ is an independent set of size $\ge d$. *Case 2: every degree is $\le d - 1$.* Repeatedly pick any remaining vertex, add it to $I$, and delete it with its neighbors. Each pick deletes at most $d$ vertices, so $|I| \ge n/d \ge n/\sqrt n = \sqrt n \ge d$, and $I$ is independent because the neighbors of each chosen vertex were deleted before the next pick. Both cases take $O(n + |E|)$ time.

**Problem 17.5 (exam-hard).** MAX-CUT: partition $V$ into $(A, B)$ to maximize the number of edges crossing it. (a) Show a uniformly random partition cuts $|E|/2$ edges in expectation. (b) Derandomize it with conditional expectations and state the resulting greedy rule. (c) Sipser §10.1 instead uses local search: move any vertex whose move increases the cut. Show a local optimum cuts $\ge |E|/2$ edges and that local search stops after at most $|E|$ moves. (Similar in spirit to PS6 Problem 3: count what each step gains against what it gives up.)

> [!example]- Solution
> (a) Each edge is cut when its endpoints land on different sides, probability $\tfrac12$; linearity gives $|E|/2 \ge \mathrm{OPT}/2$.
> (b) Place $v_1, \dots, v_n$ in order. When placing $v_i$, edges with an unplaced endpoint are cut with probability $\tfrac12$ either way, and edges among placed vertices are already decided, so the two conditional expectations differ only in the edges from $v_i$ to placed vertices: putting $v_i$ in $A$ cuts its placed neighbors in $B$, and vice versa. Rule: put $v_i$ on the side opposite the majority of its already placed neighbors. Each step cuts at least half of the edges it settles, so the final cut is $\ge |E|/2$.
> (c) At a local optimum every vertex $v$ has at least as many neighbors across the cut as on its own side (otherwise moving $v$ helps), so $\deg_{\text{cut}}(v) \ge \deg(v)/2$; summing over $v$ counts each cut edge twice: $2|\text{cut}| \ge 2|E|/2$. Each move increases the cut by $\ge 1$ and the cut is $\le |E|$, so there are at most $|E|$ moves, each found in polynomial time.

## Self-check

**Q1.** True or false: Christofides computes a minimum perfect matching on all vertices of $G$.
> [!question]- Answer
> False. Only on the odd-degree vertices $O$ of the MST; $|O|$ is even by the handshake lemma.

**Q2.** Where exactly do Double Tree and Christofides use the triangle inequality?
> [!question]- Answer
> Both use it to shortcut the Euler tour. Christofides also uses it in the analysis, to shortcut an optimal tour onto $O$ and show $\mathrm{cost}(M) \le \mathrm{OPT}/2$.

**Q3.** Why does slide 31 forbid clauses like $(x \vee x \vee y)$?
> [!question]- Answer
> A clause on only two distinct variables is false with probability $\tfrac14$, not $\tfrac18$, so its satisfaction probability drops to $\tfrac34$ and the per-clause $\tfrac78$ fails. (A clause with $x$ and $\neg x$ is always true, which is harmless but excluded for cleanliness.)

**Q4.** True or false: linearity of expectation in the MAX-3CNF proof needs the clauses to be independent.
> [!question]- Answer
> False. Linearity holds for any random variables, however dependent; clauses share variables and the proof is still exact.

**Q5.** What does Håstad's theorem say about the coin-flip algorithm?
> [!question]- Answer
> For every $\varepsilon > 0$, a $(\tfrac78 + \varepsilon)$-approximation for MAX-3CNF is NP-hard, so the trivial algorithm is optimal unless $\mathrm{P} = \mathrm{NP}$.

**Q6.** Why does randomized rounding repeat $\ln N + 1$ rounds instead of one?
> [!question]- Answer
> One round can miss an element with probability up to $1/e$. Independent repetition drives this to $\le 1/(eN)$ per element, small enough for a union bound over all $N$ elements; the price is a factor $\ln N + 1$ in expected cost.

## Exam traps

> [!trap] "The cost of the tree is no more than cost(T)" (slide 19 as printed).
> The MST is the cheapest spanning tree, so $\mathrm{cost}(T) \le \mathrm{cost}(\text{tour minus an edge}) \le \mathrm{OPT}$. Write the inequality in that direction.

> [!trap] "$\mathrm{cost}(T) < \mathrm{OPT}$ always."
> Only with strictly positive costs. With zero-cost edges allowed, equality is possible; $\le$ is all the proof needs.

> [!trap] "Christofides can use a bipartite matching algorithm."
> The graph on $O$ is complete and not bipartite; polynomial time needs Edmonds's blossom algorithm.

> [!trap] "The algorithm satisfies $\tfrac78\mathrm{OPT}$ clauses, which might be less than $\tfrac78 m$."
> It satisfies $\ge \tfrac78 m \ge \tfrac78\mathrm{OPT}$: the bound against $m$ is the stronger one, since $\mathrm{OPT} \le m$.

> [!trap] "Randomized rounding always outputs a cover."
> It outputs a cover only with probability $\ge 1 - 1/e$. Feasibility must be checked and the procedure repeated (or uncovered elements patched).

> [!trap] "$\tfrac32$ is optimal for metric TSP."
> Not known. Karlin-Klein-Oveis Gharan beat it by about $10^{-36}$, and the best NP-hardness bound is only a small constant above 1. Euclidean TSP even has a PTAS.

> [!trap] "Derandomizing just means trying every assignment."
> That is exponential. Conditional expectations fix one variable at a time, computing two exact expectations per step: $O(n)$ steps.

## Connections

- **Back:** [[L16 NP-Completeness and Approximation I]] introduced LP relaxation, the ratio definitions, and the general-TSP gap that slide 30 recaps.
- **Back:** [[L15 NP-Complete Problems]] and [[Cook-Levin Theorem]] make HAM-CYCLE and 3SAT NP-complete, which is what the hardness results lean on.
- **Forward:** [[PS6 Problem 1 Coaching]] (weighted greedy Set Cover), [[PS6 Problem 2 Coaching]] (coloring) and [[PS6 Problem 3 Coaching]] (greedy MAX-SAT) apply this lecture's analysis patterns.
- **Forward:** [[Hardness of Approximation]] explains why $\tfrac78$ and $\ln n$ are thresholds and what the PCP Theorem says.
- **Forward:** [[L18 Space Complexity]] returns to exact classes above NP; approximation is the practical answer for NP, PSPACE-hardness the next level of impossibility.
- **Real world:** Christofides-style tours seed exact and heuristic TSP solvers (Concorde, LKH) used in vehicle routing, circuit-board drilling and genome assembly; randomized rounding and greedy Set Cover drive sensor placement, test-suite minimization and ad allocation.

## Watch Sipser explain this

None of Michael Sipser's recorded MIT 18.404 Fall 2020 lectures teaches approximation algorithms, so this lecture has no video moments to link; the lectures that do exist are listed in [[Sipser 18404 Lecture Transcripts]].

## Sources

- Edmonds, J. (1965). Maximum matching and a polyhedron with 0,1-vertices. [link](https://doi.org/10.6028/JRES.069B.013)
- Christofides, N. (1976; published 2022). Worst-case analysis of a new heuristic for the travelling salesman problem. [link](https://doi.org/10.1007/s43069-021-00101-z)
- Karlin, A. R., Klein, N., and Oveis Gharan, S. (2021). A (slightly) improved approximation algorithm for metric TSP. [link](https://doi.org/10.1145/3406325.3451009)
- Sahni, S., and Gonzalez, T. (1976). P-complete approximation problems. [link](https://doi.org/10.1145/321958.321975)
- Johnson, D. S. (1974). Approximation algorithms for combinatorial problems. [link](https://doi.org/10.1016/S0022-0000(74)80044-9)
- Lovász, L. (1975). On the ratio of optimal integral and fractional covers. [link](https://doi.org/10.1016/0012-365X(75)90058-8)
- Chvátal, V. (1979). A greedy heuristic for the set-covering problem. [link](https://doi.org/10.1287/moor.4.3.233)
- Wigderson, A. (1983). Improving the performance guarantee for approximate graph coloring. [link](https://doi.org/10.1145/2157.2158)
- Raghavan, P., and Thompson, C. D. (1987). Randomized rounding. [link](https://doi.org/10.1007/BF02579324)
- Arora, S., Lund, C., Motwani, R., Sudan, M., and Szegedy, M. (1998). Proof verification and the hardness of approximation problems. [link](https://doi.org/10.1145/278298.278306)
- Feige, U. (1998). A threshold of ln n for approximating set cover. [link](https://doi.org/10.1145/285055.285059)
- Håstad, J. (2001). Some optimal inapproximability results. [link](https://doi.org/10.1145/502090.502098)
- Dinur, I., and Steurer, D. (2014). Analytical approach to parallel repetition. [link](https://doi.org/10.1145/2591796.2591884)
- Williamson, D. P., and Shmoys, D. B. (2011). The Design of Approximation Algorithms. [link](https://doi.org/10.1017/CBO9780511921735)
- Vazirani, V. V. (2001). Approximation Algorithms. [link](https://doi.org/10.1007/978-3-662-04565-7)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §10.1. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[TSP Approximation]]
- [[Set Cover Greedy Approximation]]
- [[Hardness of Approximation]]
- [[Approximation Algorithms]]
- [[Vertex Cover Approximation]]
- [[NP-Complete Problems]]
- [[L16 NP-Completeness and Approximation I]]
- [[L18 Space Complexity]]
- [[PS6 Problem 1 Coaching]]
- [[PS6 Problem 2 Coaching]]
- [[PS6 Problem 3 Coaching]]
- [[Complexity Class Zoo]]
- [[Final Review]]
- [[Lab Hub]]
