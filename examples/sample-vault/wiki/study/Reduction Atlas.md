---
type: "hub"
title: "Reduction Atlas"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/hub"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Reducibility]]"
  - "[[Mapping Reducibility]]"
  - "[[Polynomial-Time Reductions]]"
  - "[[NP-Complete Problems]]"
  - "[[Complexity Class Zoo]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://doi.org/10.1145/800157.805047"
  - "https://doi.org/10.1145/800125.804029"
  - "https://doi.org/10.1016/0022-0000(78)90045-4"
  - "https://www.cs.princeton.edu/~wayne/kleinberg-tardos/"
---

# Reduction Atlas

Every reduction in CS 601 on one map. A reduction $A \le B$ is a **translator**: it turns any question about $A$ into a question about $B$ with the same answer. So a solver for $B$ gives a solver for $A$, and, read backwards, **if $A$ is hard then $B$ is hard**. The single most common exam error is reducing in the wrong direction.

> [!definition] The direction rule
> To prove **$B$ is hard** (undecidable, NP-hard, PSPACE-hard), reduce a problem **already known to be hard** to $B$: show $\text{KNOWN} \le B$.
> Mnemonic: *the known-hard problem goes on the left, the new problem on the right; arrows point toward the problem you are proving hard.*

![[reduction-atlas.svg]]
*What to notice: every arrow points from a problem already known to be hard toward the new problem; the roots are $A_{TM}$ (computability), SAT via Cook-Levin (NP), and TQBF (PSPACE).*

## Part 1: undecidability (L10, L12)

Reductions here are computable functions (mapping reductions, [[Mapping Reducibility]]) or "assume a decider for $B$ and build a decider for $A_{TM}$" arguments (Turing reductions, [[Reducibility]]).

```mermaid
flowchart LR
  ATM["A_TM<br/>(diagonalization)"] --> HALT["HALT_TM"]
  ATM --> ETMc["complement of E_TM"]
  ATM --> REGTM["REGULAR_TM"]
  ETM["E_TM"] --> EQTM["EQ_TM"]
  ATM -->|"computation histories"| ELBAc["complement of E_LBA"]
  ATM -->|"computation histories"| ALLCFGc["complement of ALL_CFG"]
  ATM --> MPCP["MPCP"] --> PCP["PCP"]
```

| Reduction | Gadget idea: what the reduction builds | Lecture | Sipser |
|---|---|---|---|
| $A_{TM} \le HALT_{TM}$ | decider for $A_{TM}$: ask HALT first; if $M$ halts on $w$, simulate safely | [[L10 Undecidability and Reductions]] | §5.1 |
| $A_{TM} \le \overline{E_{TM}}$ | $M_1$ = "on $x$: if $x \neq w$ reject; else run $M$ on $w$". $L(M_1)$ is empty iff $M$ rejects or loops on $w$ | [[L10 Undecidability and Reductions]] | §5.1 |
| $A_{TM} \le REGULAR_{TM}$ | $M_2$ = "on $x$: if $x = 0^n1^n$ accept; else run $M$ on $w$". $L(M_2)$ is $\Sigma^*$ (regular) if $M$ accepts $w$, else $\{0^n1^n\}$ (not regular) | [[L10 Undecidability and Reductions]] | §5.1 |
| $E_{TM} \le EQ_{TM}$ | pair $M$ with a machine that rejects everything | [[L10 Undecidability and Reductions]] | §5.1 |
| $A_{TM} \le \overline{E_{LBA}}$ | LBA $B$ accepts exactly the accepting computation histories of $M$ on $w$ | [[L12 The Computation History Method]] | §5.1 |
| $A_{TM} \le \overline{ALL_{CFG}}$ | CFG generates every string that is **not** an accepting history (alternate configurations reversed) | [[L12 The Computation History Method]] | §5.1 |
| $A_{TM} \le MPCP \le PCP$ | dominoes whose match spells an accepting history; then force the first domino | [[L12 The Computation History Method]] | §5.2 |
| Rice's theorem | any nontrivial property $P$ of $L(M)$: build $M_w$ whose language has $P$ iff $M$ accepts $w$; or use the recursion theorem (PS3 Problem 6) | [[L11 The Recursion Theorem]] | §5.1, Problem 5.28 |

> [!trap] "I reduced E_TM to A_TM, so E_TM is undecidable"
> That shows E_TM is *no harder* than A_TM, which proves nothing about E_TM. You need $A_{TM} \le E_{TM}$ (or to its complement).

> [!trap] Mapping reductions and complements
> $A \le_m B$ iff $\overline{A} \le_m \overline{B}$, and if $A \le_m B$ with $B$ recognizable then $A$ is recognizable. So $A_{TM} \le_m \overline{E_{TM}}$ shows $E_{TM}$ is undecidable, and the equivalent $\overline{A_{TM}} \le_m E_{TM}$ shows $E_{TM}$ is **not recognizable**. It is co-recognizable: $\overline{E_{TM}}$ is recognized by dovetailing over all inputs. Check which side you mapped to before claiming (non)recognizability.

## Part 2: NP-completeness (L14 to L16)

All reductions are polynomial-time mapping reductions ([[Polynomial-Time Reductions]]). The root is Cook-Levin: **every** NP language reduces to SAT ([[Cook-Levin Theorem]]).

```mermaid
flowchart LR
  NP["every L in NP"] -->|"Cook-Levin tableau"| SAT
  SAT --> 3SAT["3SAT / 3CNF-SAT"]
  3SAT -->|"triangle per clause"| IS["INDEPENDENT-SET"]
  IS <-->|"complement of S"| VC["VERTEX-COVER"]
  IS <-->|"complement graph"| CLIQUE
  VC --> SC["SET-COVER"]
  VC --> ILP["INTEGER-PROGRAMMING"]
  3SAT -->|"variable rows, clause nodes"| DHC["DIR-HAM-CYCLE"]
  DHC --> HC["HAM-CYCLE"]
  HC --> TSP["TSP (decision)"]
  3SAT -->|"truth, clause gadgets"| 3COL["3-COLOR"]
  3SAT -->|"digit columns"| SS["SUBSET-SUM"]
  SS --> KNAP["KNAPSACK (PS5)"]
  3COL --> CLSTR["CLUSTERING (PS5)"]
```

| Reduction | Gadget | Both directions to prove | Lecture |
|---|---|---|---|
| every NP language $\le_p$ SAT | $n^k \times n^k$ tableau of configurations; $\phi_{cell} \wedge \phi_{start} \wedge \phi_{move} \wedge \phi_{accept}$ with legal $2\times 3$ windows | accepting branch ⇔ satisfying assignment | [[L14 NP and the Cook-Levin Theorem]] |
| SAT $\le_p$ 3SAT | split long clauses with fresh variables; pad short ones | clause satisfiable ⇔ chain satisfiable | [[L14 NP and the Cook-Levin Theorem]] |
| 3SAT $\le_p$ INDEPENDENT-SET | a triangle per clause; edges between complementary literals; $k$ = number of clauses | satisfying assignment ⇒ one true literal per triangle; independent set of size $k$ ⇒ consistent assignment | [[L15 NP-Complete Problems]] |
| INDEPENDENT-SET $\equiv_p$ VERTEX-COVER | $S$ is independent iff $V \setminus S$ is a cover; $k \mapsto n-k$ | | [[L15 NP-Complete Problems]] |
| 3SAT $\le_p$ CLIQUE | Sipser's version: nodes = literals in clause triples, edges between compatible literals in different triples | | [[L15 NP-Complete Problems]] |
| VERTEX-COVER $\le_p$ SET-COVER | universe = edges; set $S_v$ = edges touching $v$ | | [[L16 NP-Completeness and Approximation I]] |
| VERTEX-COVER $\le_p$ ILP | $x_u + x_v \ge 1$ per edge, $\sum x_v \le k$, $x_v \in \{0,1\}$ | | [[L16 NP-Completeness and Approximation I]] |
| 3SAT $\le_p$ DIR-HAM-CYCLE | one bidirectional row per variable (left-to-right = true), one node per clause spliced into rows | | [[L15 NP-Complete Problems]] |
| HAM-CYCLE $\le_p$ TSP | cost 1 on edges of $G$, cost 2 (or huge, for inapproximability) on non-edges; budget $n$ | | [[L16 NP-Completeness and Approximation I]] |
| 3SAT $\le_p$ SUBSET-SUM | decimal digits: one column per variable and per clause; slack numbers per clause | | [[L15 NP-Complete Problems]] |

> [!trap] Showing the problem is in NP
> NP-completeness needs **two** parts: the problem is in NP (certificate plus polynomial verifier) **and** a known NP-complete problem reduces to it. A reduction alone gives only NP-hardness.

> [!trap] Pseudo-polynomial is not polynomial
> SUBSET-SUM has an $O(nt)$ dynamic program. That is exponential in the input length, because $t$ is written in $\log t$ bits. It does not show P = NP.

## Part 3: PSPACE-completeness (L19)

```mermaid
flowchart LR
  PS["every L in PSPACE"] -->|"recursive reachability, reuse space via ∀"| TQBF
  TQBF --> FG["FORMULA-GAME"]
  FG -->|"diamond per variable, clause choice"| GG["GENERALIZED-GEOGRAPHY"]
```

| Reduction | Idea | Lecture |
|---|---|---|
| every PSPACE language $\le_p$ TQBF | $\phi_{c_1,c_2,t} = \exists m\, \forall (c_3,c_4) \in \{(c_1,m),(m,c_2)\}\, \phi_{c_3,c_4,t/2}$; the universal quantifier keeps the formula polynomial | [[L19 PSPACE-Completeness]] |
| TQBF $=$ FORMULA-GAME | $\exists$ player picks values for $\exists$ variables, $\forall$ player for $\forall$ variables | [[L19 PSPACE-Completeness]] |
| FORMULA-GAME $\le_p$ GG | a diamond per variable (left = true), clause nodes chosen by the $\forall$ player, literal nodes picked by the $\exists$ player | [[L19 PSPACE-Completeness]] |

## Part 4: log space and interaction (L20 to L22)

Inside P, polynomial-time reductions are useless: any nontrivial $A \in P$ reduces to any other nontrivial $B$ (the reduction just solves $A$ and writes a fixed yes or no instance of $B$). So NL-completeness uses **log-space reductions** $\le_L$: the function is computed by a transducer with a read-only input, an $O(\log n)$ work tape and a write-only output ([[Log Space and NL]]).

```mermaid
flowchart LR
  NLA["every A in NL"] -->|"configuration graph, written out in log space"| PATH
  PATH -->|"Immerman-Szelepcsenyi: inductive counting"| coPATH["complement of PATH in NL"]
  coSAT["complement of SAT"] -->|"phi maps to (phi, 0)"| SHARP["#SAT"]
  SHARP -->|"arithmetize, sum-check"| IP["IP"]
```

| Reduction | Idea | Lecture |
|---|---|---|
| every NL language $\le_L$ PATH | nodes = configurations of the log-space NTM on $w$ ($O(\log n)$ bits each), edges = legal single steps; list every node, then every legal pair, then $c_{start}$ and $c_{accept}$, all with $O(\log n)$ work space | [[L20 Sublinear Space and NL]] |
| $\le_L$ is transitive | compose transducers without storing the middle string: recompute the $i$-th symbol of $f(w)$ from scratch whenever the second machine reads it | [[L20 Sublinear Space and NL]] |
| if an NL-complete $B \in$ L then L = NL | compose the log-space reduction with the log-space decider for $B$, recomputing on demand | [[L20 Sublinear Space and NL]] |
| $\overline{SAT} \le_p$ #SAT | $\phi \mapsto \langle \phi, 0 \rangle$: $\phi$ is unsatisfiable iff it has exactly 0 satisfying assignments; so #SAT is coNP-hard | [[L22 Interactive Proofs and Sharp SAT]] |
| IP is closed under $\le_p$ | if $A \le_p B$ and $B \in$ IP, the verifier for $A$ computes $f(w)$ and runs $B$'s protocol; so #SAT $\in$ IP gives coNP $\subseteq$ IP | [[L22 Interactive Proofs and Sharp SAT]] |

> [!trap] "PATH is NL-complete under polynomial-time reductions, and that is what makes it interesting"
> Under $\le_p$ every nontrivial language in P is complete for NL (and for P), so the statement says nothing. The content is that the reduction runs in **log space**, so PATH $\in$ L would give L = NL.

## Self-check

> [!question]- You want to show LONGEST-PATH is NP-hard. Which direction?
> HAMPATH $\le_p$ LONGEST-PATH (known-hard on the left). Map $(G, s, t)$ to $(G, s, t, n-1)$.

> [!question]- Does $A \le_m B$ and $B$ decidable imply $A$ decidable?
> Yes: compute $f(w)$, then run the decider for $B$.

> [!question]- Does $A \le_p B$ and $A \in P$ imply $B \in P$?
> No. The implication only flows from $B$ to $A$.

> [!question]- To show a language $B$ is NL-complete, which reduction and which direction?
> Show $B \in$ NL, then PATH $\le_L B$ with a **log-space** computable function (PATH on the left, because it is the known-hard problem).

## Related

- [[Reducibility]]
- [[Mapping Reducibility]]
- [[Polynomial-Time Reductions]]
- [[NP-Complete Problems]]
- [[Cook-Levin Theorem]]
- [[PSPACE-Completeness and TQBF]]
- [[Log Space and NL]]
- [[Arithmetization and Sum-Check]]
- [[Computation History Method]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
