---
type: "lecture"
title: "L15 NP-Complete Problems"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 15
sipser: "7.4, 7.5"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[NP-Complete Problems]]"
  - "[[Polynomial-Time Reductions]]"
  - "[[Cook-Levin Theorem]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[L16 NP-Completeness and Approximation I]]"
  - "[[Reduction Atlas]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://doi.org/10.1145/1008293.1008294"
  - "https://doi.org/10.1145/800133.804350"
  - "https://doi.org/10.1016/0020-0190(79)90002-4"
  - "https://dl.acm.org/doi/book/10.5555/578533"
  - "https://doi.org/10.1007/BF03025367"
  - "https://www.math.uwaterloo.ca/tsp/"
  - "https://www.cs.princeton.edu/~wayne/kleinberg-tardos/"
  - "https://amturing.acm.org/award_winners/karp_3256708.cfm"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
  - "https://computation-theory-app.vercel.app/learn?topic=redmap-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=np-lab"
---

# L15 NP-Complete Problems

Once $\mathrm{CNFSAT}$ is NP-complete, every further NP-completeness proof is a **polynomial-time reduction from a problem already known to be NP-complete**, and nearly every such reduction is built from two kinds of gadget: a *choice* gadget that encodes a consistent truth assignment, and a *constraint* gadget that breaks exactly when a clause is all false. Lecture 15 grows the tree $\mathrm{CNFSAT}\to\mathrm{3CNFSAT}\to\{\mathrm{INDEPENDENT\text{-}SET}\equiv\mathrm{VERTEX\text{-}COVER},\ \mathrm{3COLOR},\ \mathrm{DIR\text{-}HAM\text{-}CYCLE}\to\mathrm{HAM\text{-}CYCLE}\to\mathrm{TSP},\ \mathrm{SUBSET\text{-}SUM}\}$. The three things graders check are the direction (known $\le_{\mathrm{P}}$ new), both directions of the "iff", and polynomial size in the **binary** encoding.

> [!abstract] At a glance
> - $\mathrm{CNFSAT}\le_{\mathrm{P}}\mathrm{3CNFSAT}$ by splitting long clauses with fresh variables; the same trick fails for 2CNF, and $\mathrm{2CNFSAT}\in\mathbf{P}$.
> - The recipe: (i) $X\in\mathbf{NP}$, (ii) a known NP-complete $A\le_{\mathrm{P}} X$. Slide 4's tree and slide 5's tour of NP-hard problems across science (Minesweeper included).
> - Graph reductions: clause triangles plus conflict edges ($\mathrm{IS}$), complements ($\mathrm{VC}$, $\mathrm{CLIQUE}$), the palette triangle plus a 6-node, 13-edge OR gadget ($\mathrm{3COLOR}$), variable rails plus clause detours ($\mathrm{DIR\text{-}HAM\text{-}CYCLE}$), weights 1 and 2 ($\mathrm{TSP}$).
> - Number reduction: a carry-free decimal table with target $11\cdots1\,44\cdots4$ ($\mathrm{SUBSET\text{-}SUM}$), and why the $O(nW)$ dynamic program does not put it in $\mathbf{P}$.
> - Sipser: §7.4 (3SAT, Theorem 7.32), §7.5 (Theorems 7.44, 7.46, 7.55, 7.56). The slides follow Kleinberg and Tardos for IS, 3COLOR and directed Hamiltonian cycle.
> - Builds on: [[L14 NP and the Cook-Levin Theorem]], [[Cook-Levin Theorem]], [[Polynomial-Time Reductions]]. Unlocks: [[L16 NP-Completeness and Approximation I]], [[Approximation Algorithms]], [[Vertex Cover Approximation]], [[TSP Approximation]], [[L19 PSPACE-Completeness]].

## The story

Cook's 1971 theorem made satisfiability universal for $\mathbf{NP}$, but at the time SAT still looked like a logician's curiosity. That changed in March 1972 at a symposium at IBM's Thomas J. Watson Research Center in Yorktown Heights, New York, where Richard Karp presented "Reducibility Among Combinatorial Problems" ([Karp 1972](https://doi.org/10.1007/978-1-4684-2001-2_9)). Karp used polynomial-time **mapping** reductions, the $\le_{\mathrm{P}}$ of this course, and in a single paper showed that 21 well-known problems are all "polynomial complete": satisfiability, 0-1 integer programming, clique, set packing, node cover, set covering, feedback node set, feedback arc set, directed and undirected Hamiltonian circuit, satisfiability with at most three literals per clause, chromatic number, clique cover, exact cover, hitting set, Steiner tree, 3-dimensional matching, knapsack, job sequencing, partition and max cut. Problems that had resisted operations researchers and graph theorists for decades turned out to be one problem in many disguises. Karp received the 1985 ACM Turing Award ([ACM](https://amturing.acm.org/award_winners/karp_3256708.cfm)).

The list grew at once. Larry Stockmeyer proved in 1973 that 3-coloring stays NP-complete even for **planar** graphs ([Stockmeyer 1973](https://doi.org/10.1145/1008293.1008294)); compare 2-coloring, which is bipartiteness testing, and planar 4-coloring, which is always possible. Thomas Schaefer's dichotomy theorem (1978) explained exactly which Boolean constraint problems are easy (2SAT, Horn and dual-Horn clauses, linear equations mod 2, and the two trivial families satisfied by the all-false or the all-true assignment) and showed that all the others are NP-complete ([Schaefer 1978](https://doi.org/10.1145/800133.804350)). Bengt Aspvall, Michael Plass and Robert Tarjan then gave the linear-time 2SAT algorithm based on strongly connected components ([Aspvall, Plass and Tarjan 1979](https://doi.org/10.1016/0020-0190(79)90002-4)), which makes the cliff on slide 2 between 2CNF and 3CNF precise.

In 1979 Michael Garey and David Johnson of Bell Labs published *Computers and Intractability* ([Garey and Johnson 1979](https://dl.acm.org/doi/book/10.5555/578533)). Its appendix catalogued more than 300 NP-complete problems, and the book fixed the vocabulary every student now uses: NP-hard, strongly NP-complete, pseudo-polynomial time. Slide 4 notes that more than 10,000 problems have since been proven NP-complete. One that made headlines: in 2000 Richard Kaye showed that deciding whether a Minesweeper position is consistent is NP-complete, by building wires and logic gates out of Minesweeper squares ([Kaye 2000](https://doi.org/10.1007/BF03025367)), the gadget idea of this lecture in its most playful form.

NP-completeness is a **worst-case** statement, not a verdict of practical defeat. Slides 26 and 27 show the 13,509 US cities with population at least 500. In 1998 David Applegate, Robert Bixby, Vašek Chvátal and William Cook found a tour through all of them and **proved it optimal**, among more than $10^{49{,}900}$ possible tours, using linear-programming cutting planes inside branch and cut ([Waterloo TSP pages](https://www.math.uwaterloo.ca/tsp/)). Knowing a problem is NP-complete tells you to stop looking for a fast exact algorithm for every instance, and to start looking at approximation ([[L16 NP-Completeness and Approximation I]]), special structure, or clever search.

> [!story] "...but neither can all these famous people"
> The opening chapter of Garey and Johnson's book has a cartoon of an employee explaining to the boss why the company's design problem has no fast algorithm. The defensible answer is not "I can't find one" and not "none exists" (nobody can prove that), but the third caption: "I can't find an efficient algorithm, but neither can all these famous people." That sentence is what an NP-completeness proof buys you ([Garey and Johnson 1979](https://dl.acm.org/doi/book/10.5555/578533)).

## Picture it

![[L15-reduction-atlas.svg]]
*Notice that every arrow points from the known hard problem to the new one ($A\to B$ means $A\le_{\mathrm{P}} B$), and that each branch has a recognizable gadget archetype.*

![[L15-3color-gadget-anim.svg]]
*Watch the bottom chain $T - v_1 - v_2 - v_3 - F$: when all three literals are white (false), every $u_r$ is forced blue and $v_3$ runs out of colors; making one literal black (true) frees exactly enough room to finish.*

```mermaid
flowchart LR
    CNF["CNFSAT (Cook-Levin)"] --> S3["3CNFSAT"]
    S3 --> IS["INDEPENDENT SET"]
    IS --> VC["VERTEX COVER"]
    VC --> SC["SET COVER"]
    IS --> CL["CLIQUE (complement graph)"]
    S3 --> DH["DIR-HAM-CYCLE"]
    DH --> HC["HAM-CYCLE"]
    HC --> TSP["TSP"]
    S3 --> C3["3COLOR"]
    C3 --> P3["PLANAR 3COLOR"]
    S3 --> SS["SUBSET-SUM"]
    SS --> KN["KNAPSACK, PARTITION, SCHEDULING"]
```
*Notice that the tree is drawn from the source outward: each edge is a reduction whose input is an arbitrary instance of the problem on the left.*

```mermaid
flowchart LR
    T((T)) --- F((F))
    T --- B((B))
    F --- B
    L1["l1"] --- B
    L2["l2"] --- B
    L3["l3"] --- B
    L1 --- U1["u1"]
    L2 --- U2["u2"]
    L3 --- U3["u3"]
    T --- U1
    T --- U2
    T --- U3
    U1 --- V1["v1"]
    U2 --- V2["v2"]
    U3 --- V3["v3"]
    T --- V1
    V1 --- V2
    V2 --- V3
    V3 --- F
```
*The clause gadget for $C = l_1\vee l_2\vee l_3$: the 13 gadget edges are $l_r - u_r$, $T - u_r$, $u_r - v_r$ (3 each) and the chain $T - v_1 - v_2 - v_3 - F$ (4). The palette triangle and the literal-to-$B$ edges are shared by all clauses.*

## Core ideas

> [!definition] 3CNFSAT and 2CNFSAT (Sipser §7.4; the slides write 3CNFSAT, Sipser writes 3SAT)
> A **3CNF** formula is a CNF formula whose clauses each have exactly 3 literals. $\mathrm{3CNFSAT} = \{\langle\phi\rangle : \phi \text{ is a satisfiable 3CNF formula}\}$; $\mathrm{2CNFSAT}$ is the same with 2 literals per clause.

> [!theorem] 3CNFSAT is NP-complete (L15 slide 2)
> $\mathrm{3CNFSAT}\in\mathbf{NP}$ and $\mathrm{CNFSAT}\le_{\mathrm{P}}\mathrm{3CNFSAT}$. (Sipser instead modifies the Cook-Levin formula directly; both routes are valid.)

> [!proof]- Proof sketch
> Replace each clause $(l_1\vee\cdots\vee l_r)$ with $r\ge 4$ by $(l_1\vee l_2\vee z_1)\wedge(\overline{z_1}\vee l_3\vee z_2)\wedge\cdots\wedge(\overline{z_{r-3}}\vee l_{r-1}\vee l_r)$ with fresh $z$'s. If some $l_p$ is true, make the $z$'s true in the clauses before the one containing $l_p$ and false after it: every clause is satisfied. If all $l$'s are false, the first clause forces $z_1$, which forces $z_2$, and so on until the last clause is false. Short clauses: $(l_1\vee l_2)\mapsto(l_1\vee l_2\vee z)\wedge(l_1\vee l_2\vee\overline z)$ and $(l_1)\mapsto$ the four clauses $(l_1\vee \pm z_1\vee \pm z_2)$. Output size is linear.

> [!theorem] 2CNFSAT is in P (slide 2; Aspvall, Plass and Tarjan 1979)
> $\mathrm{2CNFSAT}$ is decidable in linear time.

> [!proof]- Proof sketch
> Each clause $(a\vee b)$ says $\overline a\Rightarrow b$ and $\overline b\Rightarrow a$; draw these $2m$ arcs on the $2n$ literals. $\phi$ is unsatisfiable iff some $x_i$ and $\overline{x_i}$ lie in the same strongly connected component (each would force the other's negation). SCCs take $O(n+m)$ time. The 3CNF splitting trick cannot be imitated with 2-literal clauses: each new clause has room for only one original literal next to the fresh variable, so a 3-way "or" cannot be expressed.

> [!definition] The NP-completeness recipe (slide 3; Sipser Theorem 7.36)
> To prove $X$ NP-complete: (i) give a polynomial-length certificate and polynomial-time verifier, so $X\in\mathbf{NP}$; (ii) give a polynomial-time $f$ from a **known** NP-complete $A$ with $w\in A\iff f(w)\in X$, proving both directions. Transitivity of $\le_{\mathrm{P}}$ does the rest.

> [!definition] Independent set, vertex cover, clique
> $\mathrm{IS} = \{\langle G,k\rangle : G \text{ has } S\subseteq V,\ |S|\ge k, \text{ no edge inside } S\}$. $\mathrm{VC} = \{\langle G,k\rangle : G \text{ has } S\subseteq V,\ |S|\le k, \text{ every edge touches } S\}$. $\mathrm{CLIQUE} = \{\langle G,k\rangle : G \text{ has } k \text{ pairwise adjacent vertices}\}$.

> [!theorem] $\mathrm{3CNFSAT}\le_{\mathrm{P}}\mathrm{IS}$ (slides 9 and 10; Karp 1972)
> For a 3CNF $\Phi$ with $k$ clauses: one vertex per literal occurrence, a triangle on each clause's three vertices, and an edge between every pair of complementary literals ($x_i$ and $\overline{x_i}$). Then $\Phi$ is satisfiable iff $G$ has an independent set of size $k$.

> [!proof]- Proof sketch
> ($\Rightarrow$) Pick one true literal per clause: one vertex per triangle, and never both $x_i$ and $\overline{x_i}$, so no edge inside. ($\Leftarrow$) The $k$ triangles allow at most one vertex each, so an independent set of size $k$ has **exactly** one per clause. Conflict edges make the chosen literals consistent; set them true (other variables arbitrarily) and every clause has a true literal.

> [!theorem] $\mathrm{IS}\equiv_{\mathrm{P}}\mathrm{VC}$ (slides 13 and 14) and Sipser Theorem 7.44
> $S$ is an independent set iff $V\setminus S$ is a vertex cover, so $\langle G,k\rangle\mapsto\langle G,|V|-k\rangle$ reduces each problem to the other. Hence $\mathrm{VC}$ is NP-complete. (Sipser 7.44 reduces 3SAT to VC directly, with an edge $x_i - \overline{x_i}$ per variable, a triangle per clause wired to its literals, and budget $n+2k$.)

> [!proof]- Proof sketch
> Edge $\{u,v\}$ has at most one endpoint in $S$ $\iff$ at least one endpoint in $V\setminus S$. Apply this to every edge.

> [!theorem] Theorem 7.32 (Sipser): $\mathrm{3SAT}\le_{\mathrm{P}}\mathrm{CLIQUE}$
> Same $3k$ vertices in $k$ triples; join two vertices iff they are in **different** triples and are **not** complementary. $\Phi$ is satisfiable iff the graph has a $k$-clique. This graph is exactly the complement of the $\mathrm{IS}$ graph, so $\mathrm{IS}$ and $\mathrm{CLIQUE}$ are the same problem on complementary graphs.

> [!definition] Graph 3-coloring (slide 15)
> $\mathrm{3COLOR} = \{\langle G\rangle :$ the vertices of $G$ can be colored black, white and blue with adjacent vertices colored differently$\}$.

> [!theorem] $\mathrm{3CNFSAT}\le_{\mathrm{P}}\mathrm{3COLOR}$ (slides 16 to 20; Kleinberg-Tardos; NP-completeness of 3-coloring is due to Stockmeyer 1973)
> Build: a triangle $T, F, B$; vertices $x_i,\overline{x_i}$ joined to each other and to $B$; and for each clause the 6-node, 13-edge gadget of the second Mermaid picture. $\Phi$ is satisfiable iff $G$ is 3-colorable.

> [!proof]- Proof sketch
> ($\Rightarrow$, $G$ colored) Rename colors so $T$ = black, $F$ = white, $B$ = blue. Each $\{x_i,\overline{x_i},B\}$ is a triangle, so literals are black/white in complementary pairs: a truth assignment (black = true). If some clause had all literals white, each $u_r$ sees white and black, so is blue; then $v_1$ (sees $T$ black, $u_1$ blue) is white, $v_2$ (sees white, blue) is black, and $v_3$ sees black ($v_2$), blue ($u_3$) and white ($F$): no color left. So every clause has a black literal.
> ($\Leftarrow$, $\Phi$ satisfied) Color true literals black, false white. In each gadget pick one true literal $l_{r^*}$; color $u_{r^*}$ white and the other $u$'s blue. The $v$'s are then forced and always succeed: for $r^* = 1$, $(v_1,v_2,v_3)$ = (blue, white, black); for $r^* = 2$, (white, blue, black); for $r^* = 3$, (white, black, blue). Check each of the 13 edges.

> [!definition] Hamiltonian cycle, path and TSP
> $\mathrm{DIR\text{-}HAM\text{-}CYCLE}$: does a directed graph have a cycle through every vertex exactly once? $\mathrm{HAMPATH} = \{\langle G,s,t\rangle :$ a directed Hamiltonian path from $s$ to $t\}$ (Sipser). Decision $\mathrm{TSP} = \{\langle n, d, D\rangle :$ some tour of the $n$ cities has total length $\le D\}$.

> [!theorem] $\mathrm{3CNFSAT}\le_{\mathrm{P}}\mathrm{DIR\text{-}HAM\text{-}CYCLE}$ (slides 21 to 25); Sipser Theorems 7.46 ($\mathrm{HAMPATH}$) and 7.55 ($\mathrm{UHAMPATH}$)
> Variables become rows that can be traversed left-to-right (true) or right-to-left (false); each clause becomes one extra vertex that can be spliced into a row only in that literal's "true" direction. $\Phi$ is satisfiable iff the graph has a Hamiltonian cycle.

> [!proof]- Proof sketch
> **Graph.** Row $i$ is a two-way path $v_{i,0},\dots,v_{i,3k+2}$ ($3k+3$ vertices). Add $s$, $t$, the arc $t\to s$, arcs from $s$ to both ends of row 1, from both ends of row $i$ to both ends of row $i+1$, and from both ends of row $n$ to $t$. Clause $C_j$ owns the adjacent pair $(v_{i,3j-1}, v_{i,3j})$ in every row, with single **buffer** vertices between pairs and at the ends. Add a vertex $c_j$ with arcs $v_{i,3j-1}\to c_j\to v_{i,3j}$ if $x_i\in C_j$ and $v_{i,3j}\to c_j\to v_{i,3j-1}$ if $\overline{x_i}\in C_j$ (assume no clause contains both $x_i$ and $\overline{x_i}$; such clauses are always true and can be deleted).
> ($\Rightarrow$) Sweep row $i$ in the direction of $x_i$'s value; for each clause, detour through $c_j$ along one row whose literal is true.
> ($\Leftarrow$) **No jumping:** suppose a Hamiltonian cycle enters $c_j$ from $v_{i,3j-1}$ (positive case) but leaves to another row. If it reached $v_{i,3j-1}$ from the left, then $v_{i,3j}$ can be entered and left only through the buffer $v_{i,3j+1}$: impossible. If it reached $v_{i,3j-1}$ from the right (from $v_{i,3j}$), then the buffer $v_{i,3j-2}$ has only one free neighbour: impossible. The negative case is symmetric. So every detour returns to its own row; removing the detours leaves a backbone Hamiltonian cycle, which sweeps each row in one direction; read off $x_i$ from the direction, and each $c_j$ was entered in its literal's true direction, so $\Phi$ is satisfied. Size: $n(3k+3)+k+2$ vertices.

> [!theorem] $\mathrm{HAM\text{-}CYCLE}\le_{\mathrm{P}}\mathrm{TSP}$ (slides 26 and 27)
> For an undirected $G$ on $n$ vertices, let $d(u,v) = 1$ if $\{u,v\}\in E$ and $2$ otherwise, and $D = n$. A tour has length $\le n$ iff it uses only graph edges, iff $G$ is Hamiltonian. These distances obey the triangle inequality, so even **metric** TSP is NP-complete. ($\mathrm{DIR\text{-}HAM\text{-}CYCLE}\le_{\mathrm{P}}\mathrm{HAM\text{-}CYCLE}$ splits each vertex into in, middle and out copies, as in Sipser 7.55.)

> [!definition] Subset sum (slide 28; Sipser §7.5)
> $\mathrm{SUBSET\text{-}SUM} = \{\langle x_1,\dots,x_m, W\rangle :$ some subset of the $x_i$ sums to exactly $W\}$, numbers in binary. Slide example: $\{1,4,16,64,256,1040,1041,1093,1284,1344\}$, $W = 3754 = 16+64+256+1041+1093+1284$.

> [!theorem] Theorem 7.56 (Sipser): $\mathrm{3CNFSAT}\le_{\mathrm{P}}\mathrm{SUBSET\text{-}SUM}$ (slides 29 and 30 variant)
> Use $(n+k)$-digit decimal numbers, one column per variable and one per clause. For each $x_i$: $t_i$ and $f_i$ both have 1 in column $x_i$; $t_i$ has 1 in column $C_j$ iff $x_i\in C_j$, and $f_i$ iff $\overline{x_i}\in C_j$. For each clause: dummies with digit 1 and digit 2 in column $C_j$. Target $W$: 1 in every variable column, 4 in every clause column. $\Phi$ is satisfiable iff some subset sums to $W$.

> [!proof]- Proof sketch
> **No carries:** a variable column sums to at most 2, a clause column to at most $3+1+2 = 6 < 10$, so a subset hits $W$ iff it hits every digit separately. ($\Rightarrow$) Take $t_i$ or $f_i$ by the assignment; clause $C_j$ gets $s_j\in\{1,2,3\}$ from true literals and is topped up to 4 by $\{1,2\}$, $\{2\}$ or $\{1\}$. ($\Leftarrow$) Each variable column equals 1, so exactly one of $t_i, f_i$ is chosen: a consistent assignment. The dummies give at most 3 to a clause column, so at least one chosen literal number contributes: the clause is satisfied. Sipser uses two dummies equal to 1 and target digit 3; the slide's 1 and 2 with target 4 keep all numbers distinct. Size: $2n+2k$ numbers of $n+k$ digits, $O((n+k)^2)$.

> [!theorem] Pseudo-polynomial is not polynomial (L13 lesson applied)
> $\mathrm{SUBSET\text{-}SUM}$ is solvable in $O(mW)$ time by tabulating reachable sums. This does **not** put it in $\mathbf{P}$: $W$ has $\log_2 W$ bits, so $O(mW)$ is exponential in the input length. In the reduction above, $W\approx 10^{n+k}$ while its encoding has only $n+k$ digits.

> [!theorem] Schaefer's dichotomy theorem (Schaefer 1978; beyond Sipser)
> Every Boolean constraint satisfaction problem $\mathrm{SAT}(\mathcal S)$ is either in $\mathbf{P}$ (when all constraints are 0-valid, 1-valid, Horn, dual-Horn, 2CNF, or affine, i.e. linear equations mod 2) or NP-complete. This is why [[PS4 Problem 4 Coaching|ODD3SAT]] is easy while $\mathrm{3CNFSAT}$ and $\mathrm{NAE\text{-}3SAT}$ are hard.

## Constructions step by step

**1. $\mathrm{CNFSAT}\to\mathrm{3CNFSAT}$.** For each clause of length $r$: keep it if $r = 3$; pad if $r\in\{1,2\}$; split with $r-3$ fresh variables if $r\ge 4$. Size $O(|\phi|)$.

**2. $\mathrm{3CNFSAT}\to\mathrm{IS}$.** $3k$ vertices, $3k$ triangle edges, at most $\binom{3k}{2}$ conflict edges; output $\langle G,k\rangle$. Time $O(k^2)$. **Then $\mathrm{IS}\to\mathrm{VC}$:** output $\langle G, 3k - k\rangle = \langle G, 2k\rangle$.

**3. $\mathrm{3CNFSAT}\to\mathrm{3COLOR}$.**
1. Palette triangle $T, F, B$ (3 vertices, 3 edges).
2. Per variable: $x_i,\overline{x_i}$, edge between them, edges to $B$ (2 vertices, 3 edges).
3. Per clause: $u_1,u_2,u_3,v_1,v_2,v_3$ and the 13 edges.
- *Size:* $3 + 2n + 6m$ vertices and $3 + 3n + 13m$ edges, linear.

**4. $\mathrm{3CNFSAT}\to\mathrm{DIR\text{-}HAM\text{-}CYCLE}$.**
1. Rows of $3k+3$ vertices with arcs both ways; $s$, $t$, the arc $t\to s$, and end-to-end arcs between consecutive rows.
2. Clause vertex $c_j$ and two arcs per literal of $C_j$, oriented by the literal's sign.
- *Why the buffers:* they are what makes the "no jumping" argument work. Without a buffer between consecutive clause pairs, a cycle could leave a row through one clause vertex and come back through another.
- *Size:* $O(nk)$ vertices and arcs. **Then $\to\mathrm{HAM\text{-}CYCLE}\to\mathrm{TSP}$** as in the theorems above.

**5. $\mathrm{3CNFSAT}\to\mathrm{SUBSET\text{-}SUM}$.** Build the $(2n+2k)\times(n+k)$ digit table, read each row as a decimal number, set $W = 1^n4^k$. Time $O((n+k)^2)$. Converting to binary keeps it polynomial.

## Run it

> [!lab] Labs for this lecture
> - Vault lab: [Open the NP reduction gadgets lab](../../labs/np-reduction-gadgets.html). Type or load a 3CNF formula and switch between three reductions: $\mathrm{3SAT}\le_{\mathrm{P}}\mathrm{CLIQUE}$ (Sipser 7.32), $\mathrm{3SAT}\le_{\mathrm{P}}\mathrm{VERTEX\text{-}COVER}$ (Sipser 7.44) and $\mathrm{3SAT}\le_{\mathrm{P}}\mathrm{SUBSET\text{-}SUM}$ (slide 29 table). Run the **forward** direction (assignment to certificate) and the **reverse** direction (click a certificate, extract an assignment).
> - The root of the tree: [Open the Cook-Levin tableau lab](../../labs/cook-levin-tableau.html). All labs: [[Lab Hub]].
> - Companion app: [NP-completeness](https://computation-theory-app.vercel.app/learn?topic=np-complete), [Lab: Reduction map (3SAT to CLIQUE)](https://computation-theory-app.vercel.app/learn?topic=redmap-lab), [Lab: SAT and the P vs NP gap](https://computation-theory-app.vercel.app/learn?topic=np-lab).

1. **Try** the "L15 Slide 29" preset on the SUBSET-SUM tab with $x_1 = T, x_2 = F, x_3 = T$. **Predict** which dummies each clause column needs (C1 has one true literal, so both dummies; C2 has three, so only the 1; C3 has one, so both). **Check** that the total is exactly $111{,}444$ with no carries.
2. **Try** the "L15 Slide 9" preset on the CLIQUE tab, then the VERTEX-COVER tab. **Predict** the target sizes: a clique of size $k = 3$ (one per clause), and for Sipser's direct construction a cover of size $n + 2k = 4 + 6 = 10$. **Check** both with the forward button.
3. **Try** the "Unsatisfiable" preset $(x_1\vee x_1\vee x_1)\wedge(\overline{x_1}\vee\overline{x_1}\vee\overline{x_1})$ on the CLIQUE tab. **Predict** how many edges the graph has (none: every cross-triple pair is $x_1$ against $\overline{x_1}$). **Check**, and note that the reverse extractor can never succeed, which is the $\Leftarrow$ direction in action.

## Worked examples

**Worked example 1: splitting clauses.** $\phi = (x_1)\wedge(\overline{x_2}\vee x_3)\wedge(x_1\vee x_2\vee\overline{x_3}\vee x_4\vee\overline{x_5})$.
- $(x_1)\mapsto(x_1\vee a\vee b)\wedge(x_1\vee a\vee\overline b)\wedge(x_1\vee\overline a\vee b)\wedge(x_1\vee\overline a\vee\overline b)$: if $x_1$ is false, the four clauses demand four different values of $(a,b)$, impossible.
- $(\overline{x_2}\vee x_3)\mapsto(\overline{x_2}\vee x_3\vee c)\wedge(\overline{x_2}\vee x_3\vee\overline c)$.
- The 5-clause becomes $(x_1\vee x_2\vee z_1)\wedge(\overline{z_1}\vee\overline{x_3}\vee z_2)\wedge(\overline{z_2}\vee x_4\vee\overline{x_5})$, exactly slide 2's pattern. If only $\overline{x_3}$ is true, set $z_1 = T$, $z_2 = F$.
- Total: $4 + 2 + 3 = 9$ clauses, 5 fresh variables.

**Worked example 2: the slide 9 independent-set instance.** $\Phi = (\overline{x_1}\vee x_2\vee x_3)\wedge(x_1\vee\overline{x_2}\vee x_3)\wedge(\overline{x_1}\vee x_2\vee x_4)$, $k = 3$.
- 9 vertices, 9 triangle edges, and 4 conflict edges: $\overline{x_1}^{(1)} - x_1^{(2)}$, $x_1^{(2)} - \overline{x_1}^{(3)}$, $x_2^{(1)} - \overline{x_2}^{(2)}$, $\overline{x_2}^{(2)} - x_2^{(3)}$. Total 13 edges.
- Assignment $x_1 = F, x_2 = F, x_3 = T, x_4 = F$: choose $\overline{x_1}^{(1)}$, $x_3^{(2)}$, $\overline{x_1}^{(3)}$. The two copies of $\overline{x_1}$ are not complementary, so there is no edge: an independent set of size 3.
- Its complement, the other 6 vertices, is a vertex cover of size $9 - 3 = 6$.

**Worked example 3: the slide 29 subset-sum table.** $C_1 = \overline{x_1}\vee x_2\vee x_3$, $C_2 = x_1\vee\overline{x_2}\vee x_3$, $C_3 = \overline{x_1}\vee\overline{x_2}\vee\overline{x_3}$; columns $x_1x_2x_3C_1C_2C_3$.
- $t_1 = 100010$, $f_1 = 100101$, $t_2 = 010100$, $f_2 = 010011$, $t_3 = 001110$, $f_3 = 001001$; dummies $100, 200, 10, 20, 1, 2$; $W = 111444$.
- For $(T, F, T)$: $t_1 + f_2 + t_3 = 111131$. Clause digits are $1, 3, 1$; add $100 + 200$, $10$, and $1 + 2$: $111131 + 313 = 111444$.
- No column ever exceeds 6, so there are no carries.

**Worked example 4: the 3-coloring gadget, both ways.** Clause $x_1\vee\overline{x_2}\vee x_3$.
- Assignment $x_1 = F, x_2 = T, x_3 = F$: all three literals white. Forced: $u$ = (blue, blue, blue), $v_1$ = white, $v_2$ = black, and $v_3$ is adjacent to black, blue and white. Uncolorable, as it must be: the clause is false.
- Assignment $x_1 = F, x_2 = T, x_3 = T$: only $x_3$ is black. Take $r^* = 3$: $u$ = (blue, blue, white), $v$ = (white, black, blue). Every one of the 13 edges joins different colors.

## Practice problems

**Problem 15.1 (easy).** $\mathrm{DOUBLE\text{-}SAT} = \{\langle\phi\rangle : \phi \text{ has at least two satisfying assignments}\}$. Prove it is NP-complete.

> [!example]- Solution
> **In NP:** the certificate is two different assignments; check both satisfy $\phi$.
> **$\mathrm{SAT}\le_{\mathrm{P}}\mathrm{DOUBLE\text{-}SAT}$:** $f(\phi) = \phi\wedge(z\vee\overline z)$ with $z$ fresh. If $\alpha$ satisfies $\phi$, then $\alpha$ with $z = T$ and with $z = F$ are two satisfying assignments. If $f(\phi)$ has any satisfying assignment, its restriction satisfies $\phi$. Linear time. By Theorem 7.36, NP-complete.

**Problem 15.2 (medium; parallel to [[PS5 Problem 1 Coaching|PS5 Problem 1]]).** $\mathrm{SET\text{-}PACKING} = \{\langle S_1,\dots,S_m,k\rangle :$ some $k$ of the sets $S_1,\dots,S_m$ (distinct indices) are pairwise disjoint$\}$. Prove it NP-complete via $\mathrm{IS}$.

> [!example]- Solution
> **In NP:** certificate = $k$ distinct indices $i_1<\cdots<i_k$ (if $k>m$, reject at once). The verifier checks the $\binom{k}{2}$ pairs $S_{i_a}\cap S_{i_b}=\emptyset$; each check is polynomial in the total length of the sets, so the verifier runs in polynomial time.
> **$\mathrm{IS}\le_{\mathrm{P}}\mathrm{SET\text{-}PACKING}$:** given $\langle G,k\rangle$ with $V=\{v_1,\dots,v_n\}$, use the edges as the ground set and, for each vertex, the set of edges incident to it: $S_i=\{e\in E : v_i\in e\}$. Output $\langle S_1,\dots,S_n,k\rangle$ (same $k$). Every edge is written into exactly two sets, so the output has size $O(|V|+|E|)$ and is built in linear time.
> *($\Rightarrow$)* Let $I$ be an independent set with $|I|\ge k$ and keep any $k$ of its vertices. If two of them, $v_a$ and $v_b$, had $e\in S_a\cap S_b$, then $e$ would be incident to both, so $e=\{v_a,v_b\}$ would be an edge inside $I$. There is none, so the $k$ chosen sets are pairwise disjoint.
> *($\Leftarrow$)* Let $S_{i_1},\dots,S_{i_k}$ be pairwise disjoint with distinct indices. Then $v_{i_1},\dots,v_{i_k}$ are $k$ distinct vertices. If two of them were adjacent, their common edge would lie in both of their sets, contradicting disjointness. So they form an independent set of size $k$.
> *Edge cases:* an isolated vertex gives $S_v=\emptyset$, which is disjoint from every set, including other empty sets. That matches the fact that isolated vertices can join any independent set. If $k>n$, both instances are no-instances; if $k=0$, both are yes-instances.
> *Shape of the proof:* NP membership by a short certificate; one object of the new problem per vertex; the graph's edges encoded in the new instance; the same numeric parameter; then both directions of the iff, plus the degenerate cases. ([Karp 1972](https://doi.org/10.1007/978-1-4684-2001-2_9) lists SET PACKING among his 21 problems, reducing from CLIQUE.)

**Problem 15.3 (medium; parallel to [[PS5 Problem 2 Coaching|PS5 Problem 2]]).** $\mathrm{PARTITION} = \{\langle a_1,\dots,a_n\rangle :$ the positive integers $a_i$ split into two parts with equal sums$\}$. Prove it NP-complete via $\mathrm{SUBSET\text{-}SUM}$.

> [!example]- Solution
> **In NP:** certificate = the index set of one part; add in binary and compare.
> **Reduction** from $\langle a_1,\dots,a_n, W\rangle$ with $T = \sum a_i$: if $W > T$ output a fixed no-instance such as $\langle 1, 2\rangle$; if $T = 0$ output a fixed yes-instance when $W = 0$ and a no-instance otherwise; else output $a_1,\dots,a_n, 2T - W, T + W$ (both new numbers are positive). The total is $4T$, so each side must sum to $2T$.
> ($\Rightarrow$) If $A$ sums to $W$: $A\cup\{2T-W\}$ and the rest $\cup\{T+W\}$ each sum to $2T$. ($\Leftarrow$) The two new numbers sum to $3T > 2T$, so they are on different sides; the original numbers on the side of $2T - W$ sum to $2T - (2T - W) = W$. Polynomial time: a few additions of binary numbers.

**Problem 15.4 (hard; parallel to part (a) of [[PS5 Problem 3 Coaching|PS5 Problem 3]]).** $\mathrm{POLY3}_{\mathbb R}$: systems of polynomial **equations of degree at most 3** with integer coefficients that have a real solution. Prove $\mathrm{3COLOR}\le_{\mathrm{P}}\mathrm{POLY3}_{\mathbb R}$. (Only hardness is asked; membership in $\mathbf{NP}$ is not known.)

> [!example]- Solution
> Colors are the reals $-1, 0, 1$. For each vertex $i$: $x_i^3 - x_i = 0$, which forces $x_i\in\{-1,0,1\}$. For each edge $\{i,j\}$, a fresh $y_{ij}$ and the equation $(x_i - x_j)\,y_{ij} - 1 = 0$, which has a real solution iff $x_i\ne x_j$ (the Rabinowitsch trick: an inequality becomes an equation by asking for an inverse).
> ($\Rightarrow$) Given a proper coloring $c$, set $x_i = c(i)$ and $y_{ij} = 1/(c(i)-c(j))$. ($\Leftarrow$) Any real solution has $x_i\in\{-1,0,1\}$ and $x_i\ne x_j$ on every edge: a proper 3-coloring. Size $O(|V|+|E|)$ equations of constant size.

**Problem 15.5 (exam-hard).** $\mathrm{NAE\text{-}3SAT}$: 3CNF formulas with an assignment under which every clause has at least one true **and** at least one false literal. Prove it NP-complete via $\mathrm{3SAT}$.

> [!example]- Solution
> **In NP:** check the assignment clause by clause.
> **Reduction:** add one global fresh variable $s$ and, for each clause $(l_1\vee l_2\vee l_3)$, a fresh $z$; output $(l_1\vee l_2\vee z)\wedge(\overline z\vee l_3\vee s)$.
> ($\Rightarrow$) Satisfy $\phi$, set $s = F$. If $l_1\ne l_2$, set $z = l_3$ (the second clause contains $l_3$ and $\overline{l_3}$). If $l_1 = l_2 = T$, set $z = F$. If $l_1 = l_2 = F$, then $l_3 = T$; set $z = T$. Each case makes both new clauses not-all-equal.
> ($\Leftarrow$) Complementing every variable preserves NAE-satisfaction, so assume $s = F$. If some clause had $l_1 = l_2 = l_3 = F$, the first new clause forces $z = T$, and the second becomes $(F, F, F)$: not NAE. So every original clause has a true literal.

## Self-check

**Q1.** True or false: $\mathrm{SUBSET\text{-}SUM}$ has an $O(mW)$ algorithm, so it is in $\mathbf{P}$.
> [!question]- Answer
> False. $O(mW)$ is pseudo-polynomial: exponential in the $\log_2 W$ bits used to write $W$.

**Q2.** In the slide 29 reduction, why are the dummies 1 and 2 and the clause target 4?
> [!question]- Answer
> The largest clause column sum is $3+1+2 = 6<10$, so there are no carries; and the dummies alone reach at most 3, so hitting 4 forces at least one true literal, while 1, 2 or 3 true literals can each be topped up exactly.

**Q3.** A graph on 20 vertices has maximum independent set size 7. What is its minimum vertex cover size?
> [!question]- Answer
> $13 = 20 - 7$, because $S$ is independent iff $V\setminus S$ is a cover.

**Q4.** True or false: $\mathrm{2CNFSAT}$ and $\mathrm{2COLOR}$ are in $\mathbf{P}$, while $\mathrm{3CNFSAT}$ and $\mathrm{3COLOR}$ are NP-complete.
> [!question]- Answer
> True. 2SAT by strongly connected components of the implication graph; 2-coloring is bipartiteness, by BFS.

**Q5.** In the 3COLOR reduction, why is every literal joined to $B$?
> [!question]- Answer
> It forbids blue on literals, leaving only the two truth colors; the edge $x_i - \overline{x_i}$ then forces complementary values.

**Q6.** In the Hamiltonian-cycle reduction, why do rows have $3k+3$ vertices instead of $2k$?
> [!question]- Answer
> The extra vertices are buffers between clause pairs and at the row ends. They are what traps a vertex if a cycle enters a clause vertex from one row and tries to leave to another.

## Exam traps

> [!trap] "I showed $A\le_{\mathrm{P}} X$, so $X$ is NP-complete."
> That shows only NP-hardness (even $A_{\mathrm{TM}}$ is NP-hard). You must also show $X\in\mathbf{NP}$ with an explicit certificate and verifier.

> [!trap] "To prove $X$ hard, reduce $X$ to 3SAT."
> Backwards. The reduction must take an **arbitrary** instance of the known NP-complete problem and build an instance of $X$.

> [!trap] "The forward direction is enough; the reverse is obvious."
> The $\Leftarrow$ direction is where gadgets fail: jumping rows in the Hamiltonian reduction, carries in subset sum, a gadget that colors itself without any true literal. Prove both.

> [!trap] "The DP for knapsack or subset sum is polynomial."
> It is polynomial in the **value** $W$, not in the length of the input. In the reduction, $W\approx 10^{n+k}$ is written with only $n+k$ digits.

> [!trap] "The reduction must produce every possible instance of the target."
> No. It may produce only very special instances (weights 1 and 2 in TSP, gadget graphs in 3COLOR). A fast algorithm for all instances would in particular solve those.

> [!trap] "Clauses of length 1 and 2 can be ignored in CNFSAT to 3CNFSAT."
> Slide 2 only splits a 5-clause. On an exam, pad short clauses with fresh variables (or repeat literals if the definition allows it), and say so.

## Connections

- Backward: [[L14 NP and the Cook-Levin Theorem]] provides the root $\mathrm{CNFSAT}$ and Theorem 7.36, which makes every edge of the tree count.
- Backward: [[L13 Time Complexity]] taught that input length is measured in bits, which is the whole point of the pseudo-polynomial trap.
- Backward: [[L10 Undecidability and Reductions]] had the same "known reduces to new" discipline, without the clock; compare the two halves of the [[Reduction Atlas]].
- Forward: [[L16 NP-Completeness and Approximation I]] and [[L17 Approximation Algorithms II]] attack the optimization versions of vertex cover, set cover and TSP; the weights-1-and-2 TSP reduction, stretched to weights 1 and $M$, shows general TSP cannot be approximated at all unless $\mathbf{P} = \mathbf{NP}$ ([[Hardness of Approximation]]).
- Forward: [[L19 PSPACE-Completeness]] repeats the gadget method one level up, from $\mathrm{TQBF}$ to formula games and generalized geography.
- Real world: compilers allocate registers by heuristic graph coloring because exact coloring is NP-hard; logistics companies solve large routing instances with LP-based branch and cut; integer programming solvers attack scheduling and portfolio problems of exactly the knapsack type every day.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [06:56](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=416s) MIT Lecture 15, CNF and 3CNF formulas: names literals and clauses, defines 3CNF as exactly three literals per clause, and previews that this special case is no easier than general SAT. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])
- [1:03:56](https://www.youtube.com/watch?v=6Az1gtDRaAU&t=3836s) MIT Lecture 16, converting SAT to 3SAT: turns a formula into an equisatisfiable 3CNF by giving each gate its own new variable, and explains why the result need not be logically equivalent. ([[Sipser 18404 Lecture 16 - Cook-Levin Theorem|transcript]])
- [53:44](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=3224s) MIT Lecture 15, the NP-completeness recipe: sums up that proving a new problem NP-complete means reducing 3SAT, or another known NP-complete problem, to it. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])
- [19:06](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=1146s) MIT Lecture 15, $\mathrm{3SAT}\le_{\mathrm{P}}\mathrm{CLIQUE}$: makes one node per literal, leaves out edges inside a clause and between contradictory literals, then proves the forward direction. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])
- [34:02](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=2042s) MIT Lecture 15, the reverse direction of the clique proof: shows a k-clique must take one node per clause with no clashing labels, so it yields a satisfying assignment. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])
- [38:25](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=2305s) MIT Lecture 15, where the 3 in 3CNF was used: polls whether the clique reduction needs exactly three literals per clause and explains that any clause size works. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])
- [1:01:17](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=3677s) MIT Lecture 15, $\mathrm{3SAT}\le_{\mathrm{P}}\mathrm{HAMPATH}$: builds a zig-zag or zag-zig row per variable for its truth value and adds detours that let the path visit each clause node. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])
- [1:16:33](https://www.youtube.com/watch?v=iZPzBHGDsWI&t=4593s) MIT Lecture 15, why the HAMPATH gadget needs directed edges: polls whether the same graph works with the arrows removed and answers no, since the detours rely on direction. ([[Sipser 18404 Lecture 15 - NP-Completeness|transcript]])

## Sources

- Karp, R. M. (1972). Reducibility among combinatorial problems. [link](https://doi.org/10.1007/978-1-4684-2001-2_9)
- Stockmeyer, L. J. (1973). Planar 3-colorability is polynomial complete. [link](https://doi.org/10.1145/1008293.1008294)
- Schaefer, T. J. (1978). The complexity of satisfiability problems. [link](https://doi.org/10.1145/800133.804350)
- Aspvall, B., Plass, M. F., and Tarjan, R. E. (1979). A linear-time algorithm for testing the truth of certain quantified Boolean formulas. [link](https://doi.org/10.1016/0020-0190(79)90002-4)
- Garey, M. R., and Johnson, D. S. (1979). Computers and Intractability: A Guide to the Theory of NP-Completeness. [link](https://dl.acm.org/doi/book/10.5555/578533)
- Kaye, R. (2000). Minesweeper is NP-complete. [link](https://doi.org/10.1007/BF03025367)
- Applegate, D., Bixby, R., Chvátal, V., and Cook, W. (1998 to present). Traveling Salesman Problem pages (USA13509, Concorde). [link](https://www.math.uwaterloo.ca/tsp/)
- Wayne, K., Kleinberg, J., and Tardos, E. (2005). Lecture slides for Algorithm Design (source of the IS, 3COLOR and Hamiltonian-cycle figures). [link](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/)
- ACM (1985). A.M. Turing Award: Richard M. Karp. [link](https://amturing.acm.org/award_winners/karp_3256708.cfm)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.4 and §7.5. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[Cook-Levin Theorem]]
- [[The Class NP]]
- [[P versus NP]]
- [[L14 NP and the Cook-Levin Theorem]]
- [[L16 NP-Completeness and Approximation I]]
- [[Approximation Algorithms]]
- [[PS5 Problem 1 Coaching]]
- [[PS5 Problem 2 Coaching]]
- [[PS5 Problem 3 Coaching]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[Lab Hub]]
