---
type: "hub"
title: "Final Review"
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
  - "[[Midterm Review]]"
  - "[[Course Map]]"
  - "[[Complexity Class Zoo]]"
  - "[[Reduction Atlas]]"
  - "[[Misconception Catalog]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1145/800157.805047"
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://doi.org/10.1145/800125.804029"
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1145/146585.146609"
---

# Final Review

The final is 40% of the grade and, unless Canvas says otherwise, cumulative. This pack assumes everything in [[Midterm Review]] plus **Act III**: time complexity, NP-completeness, approximation and space (L13 to L19), and **Act IV**: log space, NL = coNL, the hierarchy theorems, BPP and interactive proofs (L20 to L22). It has must-know lists, a classification drill across the whole course, a one-week plan, and a sixteen-problem mock final with folded solutions.

> [!warning] Scope is not confirmed
> The L22 slides open with the final's slot: Wednesday, December 9, 10:30 am to 1:30 pm (three hours). The format and the exact scope are not given; this pack assumes the final is cumulative through L22. The mock problems are original practice problems, not past exam questions.

## Must-know list for Act III

- [ ] TIME$(t(n))$, Big-O on input **length**; multitape → single tape in $O(t^2)$; NTM → DTM in $2^{O(t)}$ ([[Big-O and Time Complexity]], [[L13 Time Complexity]])
- [ ] P, its robustness, and members: PATH, RELPRIME, every CFL (CYK) ([[The Class P]])
- [ ] NP by verifiers and by NTMs, with the equivalence proof; coNP ([[The Class NP]], [[L14 NP and the Cook-Levin Theorem]])
- [ ] Polynomial-time mapping reductions; NP-hard versus NP-complete ([[Polynomial-Time Reductions]])
- [ ] Cook-Levin: the tableau, $\phi_{cell}, \phi_{start}, \phi_{move}, \phi_{accept}$, legal $2\times3$ windows, total size $O(n^{2k})$ ([[Cook-Levin Theorem]])
- [ ] SAT → 3SAT → INDEPENDENT-SET ≡ VERTEX-COVER ≡ CLIQUE; → DIR-HAM-CYCLE → HAM-CYCLE → TSP; → 3COLOR; → SUBSET-SUM ([[NP-Complete Problems]], [[L15 NP-Complete Problems]], [[Reduction Atlas]])
- [ ] VC ≤p SET-COVER and ≤p ILP; search-to-decision self-reduction ([[L16 NP-Completeness and Approximation I]])
- [ ] Approximation ratio; VC 2-approximation by maximal matching; metric TSP double tree (2) and Christofides (3/2); greedy set cover $H_n$; no constant approximation for general TSP unless P = NP ([[Approximation Algorithms]], [[Vertex Cover Approximation]], [[Set Cover Greedy Approximation]], [[TSP Approximation]], [[Hardness of Approximation]], [[L17 Approximation Algorithms II]])
- [ ] SPACE and NSPACE; SAT in linear space; Savitch $\mathrm{NSPACE}(f) \subseteq \mathrm{SPACE}(f^2)$; PSPACE = NPSPACE ([[Space Complexity]], [[Savitch's Theorem]], [[L18 Space Complexity]])
- [ ] TQBF is PSPACE-complete; formula games; generalized geography ([[PSPACE-Completeness and TQBF]], [[Formula Games and Generalized Geography]], [[L19 PSPACE-Completeness]])
- [ ] What is open: P vs NP, NP vs coNP, P vs PSPACE, L vs NL, BPP vs P ([[P versus NP]], [[Complexity Class Zoo]])

## Must-know list for Act IV

- [ ] The two-tape model for sublinear space (read-only input, $O(\log n)$ work tape); L and NL; log space = a constant number of pointers into the input ([[Log Space and NL]], [[L20 Sublinear Space and NL]])
- [ ] L $\subseteq$ P by counting configurations ($|Q| \cdot n \cdot O(\log n) \cdot d^{O(\log n)} = n^{O(1)}$); NL $\subseteq$ P by searching the configuration graph; NL $\subseteq$ SPACE$(\log^2 n)$ by Savitch
- [ ] Why NL-completeness needs log-space reductions; log-space transducers; composing them by recomputing symbols on demand; PATH is NL-complete; if PATH $\in$ L then L = NL
- [ ] Immerman-Szelepcsényi: NL = coNL by inductive counting; the role of the check $k = c_d$; NSPACE$(s)$ = coNSPACE$(s)$ for $s \ge \log n$ ([[Immerman-Szelepcsenyi Theorem]])
- [ ] Space hierarchy (space-constructible $f$: SPACE$(o(f)) \subsetneq$ SPACE$(f)$) and time hierarchy (time-constructible $f$: TIME$(o(f/\log f)) \subsetneq$ TIME$(f)$); the diagonalizer $D$ and its three fixes; consequences L $\neq$ PSPACE, NL $\subsetneq$ PSPACE, P $\neq$ EXPTIME ([[Hierarchy Theorems]], [[L21 Hierarchy Theorems, BPP and Interactive Proofs]])
- [ ] Probabilistic TMs, error probability, BPP; amplification by majority vote and the $(4\epsilon(1-\epsilon))^k$ bound; P $\subseteq$ BPP $\subseteq$ PSPACE ([[Probabilistic Computation and BPP]])
- [ ] The IP model: honest prover, crooked prover, completeness $\ge 2/3$, soundness $\le 1/3$; the $\overline{ISO}$ protocol and why the verifier's coin must be private ([[Interactive Proofs]])
- [ ] #SAT, $\overline{SAT} \le_p$ #SAT; arithmetization; the sum-check protocol for #SAT and its soundness $\le m \cdot d/q$; Schwartz-Zippel; so coNP $\subseteq$ IP; IP = PSPACE stated ([[Arithmetization and Sum-Check]], [[Schwartz-Zippel Lemma]], [[L22 Interactive Proofs and Sharp SAT]])

## Classification drill (whole course)

Cover the right column, classify, then check.

| Language | Tightest classification from the course |
|---|---|
| $\{a^nb^n : n \ge 0\}$ | context-free, not regular |
| $\{a^nb^nc^n : n \ge 0\}$ | decidable (in P), not context-free |
| $A_{CFG}$ | decidable, in P (CYK) |
| $EQ_{CFG}$, $ALL_{CFG}$ | undecidable; $ALL_{CFG}$ is co-recognizable, not recognizable |
| $A_{TM}$, $HALT_{TM}$ | recognizable, not decidable |
| $E_{TM}$ | co-recognizable, not recognizable |
| $EQ_{TM}$ | neither recognizable nor co-recognizable |
| PATH | NL-complete under log-space reductions (so in P and in SPACE$(\log^2 n)$) |
| $\overline{PATH}$ | in NL (NL = coNL), so also NL-complete |
| undirected reachability | in L (Reingold 2008) |
| $\{0^k1^k : k \ge 0\}$ | in L (two binary counters), not regular |
| $\overline{ISO}$ (non-isomorphic graph pairs) | in IP (two-message protocol) and in coNP; not known to be in NP |
| #SAT $= \{\langle\phi, k\rangle : \phi$ has exactly $k$ satisfying assignments$\}$ | coNP-hard; in IP and in PSPACE |
| polynomial identity testing | in BPP (in fact coRP) by Schwartz-Zippel; not known to be in P |
| 3SAT, CLIQUE, HAM-CYCLE, SUBSET-SUM | NP-complete |
| UNSAT | coNP-complete |
| TQBF, generalized geography | PSPACE-complete |
| PRIMES | in P (Agrawal, Kayal and Saxena 2004) |

## One-week plan

| Day | Focus | Do |
|---|---|---|
| 1 | L13 | Count steps for three algorithms with numbers in binary; redo PS4-style "is it in P?" reasoning |
| 2 | L14 | Cook-Levin tableau lab; write the four sub-formulas and their sizes from memory |
| 3 | L15 to L16 | NP reduction gadgets lab; write 3SAT ≤p IS and HAM-CYCLE ≤p TSP with both directions |
| 4 | L16 to L17 | Approximation lab; prove the VC, double-tree and set-cover bounds from memory |
| 5 | L18 to L22 | Savitch visualizer and the TQBF / geography game; then the NL inductive-counting lab, the BPP and IP arena, and the sum-check lab |
| 6 | Mock final, timed (3 hours) | Then compare with the folded solutions |
| 7 | [[Midterm Review]] mock again, plus the [[Misconception Catalog]] | Close every gap you found |

## Mock final

> [!example]- Problem 1. Show $TRIANGLE = \{\langle G \rangle : G \text{ contains a triangle}\} \in P$.
> Try all triples of vertices: $\binom{n}{3} = O(n^3)$ triples, each checked with three adjacency-matrix lookups. With $n$ vertices the input has length at least $n$, so the running time is polynomial in the input length.

> [!example]- Problem 2. Show $DOUBLE\text{-}SAT = \{\langle \phi \rangle : \phi \text{ has at least two satisfying assignments}\}$ is NP-complete.
> **In NP:** certificate = two distinct assignments; check both satisfy $\phi$ in polynomial time.
> **NP-hard:** SAT $\le_p$ DOUBLE-SAT by $\phi \mapsto \phi' = \phi \wedge (y \vee \neg y)$ with $y$ a fresh variable.
> ($\Rightarrow$) If $a$ satisfies $\phi$, then $(a, y{=}0)$ and $(a, y{=}1)$ are two distinct satisfying assignments of $\phi'$.
> ($\Leftarrow$) If $\phi'$ has two satisfying assignments it has one, and its restriction to $\phi$'s variables satisfies $\phi$.
> The map adds one clause: polynomial time.

> [!example]- Problem 3. Show 3COLOR $\le_p$ 4COLOR.
> Map $G$ to $G'$ = $G$ plus one new vertex $u$ adjacent to every vertex of $G$.
> ($\Rightarrow$) Color $G$ with 3 colors and give $u$ the fourth.
> ($\Leftarrow$) In a 4-coloring of $G'$, $u$'s color appears on no vertex of $G$ (all are adjacent to $u$), so $G$ is colored with the remaining 3 colors.
> Polynomial: adds $n$ edges.

> [!example]- Problem 4. Show $HALF\text{-}CLIQUE = \{\langle G \rangle : G \text{ on } n \text{ vertices has a clique of size} \ge n/2\}$ is NP-complete.
> **In NP:** the clique is the certificate.
> **CLIQUE $\le_p$ HALF-CLIQUE.** Given $(G, k)$ with $n$ vertices:
> - If $k \le n/2$: add $m = n - 2k$ new vertices adjacent to every vertex (old and new). Now $n' = 2n - 2k$ and $n'/2 = n - k = k + m$. A $k$-clique of $G$ plus all new vertices is a $(k+m)$-clique. Conversely a $(k+m)$-clique contains at most $m$ new vertices, so at least $k$ old ones, which form a clique in $G$.
> - If $k > n/2$: add $m = 2k - n$ isolated vertices. Now $n' = 2k$, and isolated vertices lie in no clique of size 2 or more, so $G'$ has a $k$-clique iff $G$ does.
> Both constructions add $O(n^2)$ edges.

> [!example]- Problem 5. Prove the maximal-matching algorithm is a 2-approximation for VERTEX-COVER, and show the bound is tight.
> Let $A$ be the maximal matching found and $C$ its endpoints, $|C| = 2|A|$. **Feasible:** an edge with neither endpoint in $C$ could be added to $A$, contradicting maximality. **Ratio:** the edges of $A$ share no endpoints, so any cover, including an optimal $C^*$, contains a distinct vertex for each, hence $|C^*| \ge |A|$ and $|C| = 2|A| \le 2|C^*|$. **Tight:** on $K_{n,n}$ a perfect matching has $n$ edges, so $|C| = 2n$, while one side alone ($n$ vertices) is a cover.

> [!example]- Problem 6. Show that for any constant $\rho \ge 1$, a polynomial-time $\rho$-approximation for general TSP would imply P = NP.
> Reduce HAM-CYCLE. Given $G$ on $n$ vertices, build a complete graph with cost 1 on edges of $G$ and cost $\rho n + 1$ on non-edges. If $G$ is Hamiltonian the optimal tour costs $n$, so the approximation returns a tour of cost at most $\rho n$. If not, every tour uses a non-edge and costs at least $(n-1) + \rho n + 1 > \rho n$. So "approximation's tour costs $\le \rho n$" decides HAM-CYCLE in polynomial time. The triangle inequality fails for these costs, which is why metric TSP escapes this argument.

> [!example]- Problem 7. Show that if P = NP, then every $A \in P$ with $A \ne \emptyset$ and $A \ne \Sigma^*$ is NP-complete.
> $A \in P \subseteq NP$. Fix $y \in A$ and $z \notin A$. For any $B \in NP = P$, let $f(w) = y$ if $w \in B$ and $f(w) = z$ otherwise; $f$ is polynomial-time computable because $B \in P$, and $w \in B \iff f(w) \in A$. So every NP language reduces to $A$. (The exceptions are needed: nothing reduces onto $\emptyset$ or $\Sigma^*$ except themselves.)

> [!example]- Problem 8. Use Savitch's method to show $\mathrm{NSPACE}(n) \subseteq \mathrm{SPACE}(n^2)$.
> An $O(n)$-space NTM on input $w$ has at most $2^{O(n)}$ configurations, each writable in $O(n)$ bits. Make the accepting configuration unique (clear the tape before accepting). Decide "start config reaches accept config within $t = 2^{O(n)}$ steps" by CANYIELD$(c_1, c_2, t)$: for each middle configuration $m$, recursively check CANYIELD$(c_1, m, t/2)$ and CANYIELD$(m, c_2, t/2)$, reusing the same space for both calls. Recursion depth is $\log t = O(n)$ and each frame stores $c_1, c_2, t$ in $O(n)$ bits, for $O(n^2)$ total.

> [!example]- Problem 9. Who wins the formula game $\exists x\, \forall y\, \exists z\, [(x \vee y) \wedge (\neg y \vee z) \wedge (y \vee \neg z)]$? Give the strategy, and say why TQBF $\in$ PSPACE.
> Clauses 2 and 3 together say $z \leftrightarrow y$. **E wins**: E sets $x = 1$ (clause 1 is then true whatever $y$ is); A picks $y$; E answers $z = y$. If E opened with $x = 0$, A would set $y = 0$ and falsify clause 1, so $x = 1$ is forced.
> TQBF $\in$ PSPACE: evaluate recursively; for $\exists x\,\psi$ try $x = 0$ then $x = 1$ (reusing space) and accept if either is true; for $\forall$ require both. Depth equals the number of variables and each level stores one bit, so space is linear in the formula.

> [!example]- Problem 10. SUBSET-SUM has an $O(n t)$ dynamic program. Why does this not show P = NP?
> The target $t$ is written in binary with about $\log t$ bits, so $O(nt) = O(n \cdot 2^{\log t})$ is exponential in the input length. The algorithm is **pseudo-polynomial**: polynomial in the numeric value, not the encoding. The 3SAT → SUBSET-SUM reduction produces numbers with polynomially many digits, so their values are exponential.

> [!example]- Problem 11. Show $\{0^k1^k : k \ge 0\} \in$ L.
> Scan the read-only input once to check it has the form $0^*1^*$ (finite control only). Scan again keeping two binary counters on the work tape: $a$ = number of 0s, $b$ = number of 1s. Each counter is at most $n$, so it needs $O(\log n)$ bits. Accept iff $a = b$. The input itself is never copied, so the work space is $O(\log n)$.

> [!example]- Problem 12. Let $CYCLE = \{\langle G \rangle : G$ is a directed graph with a directed cycle$\}$. Show CYCLE is NL-complete.
> **In NL:** guess a start vertex $v$, then guess a walk of at most $n$ steps one vertex at a time, keeping only the current vertex and a step counter ($O(\log n)$ bits); accept if the walk returns to $v$ after at least one step.
> **NL-hard:** PATH $\le_L$ CYCLE. Given $\langle G, s, t \rangle$ with $n$ vertices, build a layered graph $G'$ with vertices $(v, i)$ for $0 \le i \le n$, an edge $(u, i) \to (v, i+1)$ for each edge $u \to v$ of $G$, a "wait" edge $(v, i) \to (v, i+1)$ for every $v$, and one back edge $(t, n) \to (s, 0)$. Without the back edge $G'$ is acyclic (the layer index increases), so any cycle uses the back edge, and a cycle exists iff $(s, 0)$ reaches $(t, n)$, iff $G$ has a path from $s$ to $t$ of length at most $n$ (waiting fills the rest), iff $\langle G, s, t\rangle \in$ PATH.
> **Log space:** loop over $i, u, v$ with $O(\log n)$-bit counters and print each edge after checking the input's adjacency; nothing else is stored.

> [!example]- Problem 13. A BPP machine has error $\epsilon = 1/3$. (a) What is the exact error if you run it 3 times and take the majority? (b) Using the bound "error $\le (4\epsilon(1-\epsilon))^k$ for $2k$ runs", how many runs guarantee error below $2^{-40}$?
> (a) The majority is wrong iff at least 2 of the 3 runs are wrong: $\binom{3}{2}(1/3)^2(2/3) + (1/3)^3 = 6/27 + 1/27 = 7/27 \approx 0.26$. Better than $1/3$, but only slightly.
> (b) $4 \cdot \tfrac13 \cdot \tfrac23 = 8/9$. Need $(8/9)^k < 2^{-40}$, i.e. $k \log_2(9/8) > 40$; $\log_2(9/8) \approx 0.170$, so $k \ge 236$, which is $2k = 472$ runs. The count is a constant independent of $n$; for error $2^{-p(n)}$ you need $O(p(n))$ runs, still polynomial.

> [!example]- Problem 14. Arithmetize $\phi = (x_1 \vee x_2) \wedge (\neg x_1 \vee x_2)$, compute $\#\phi(z)$, and explain how the verifier catches a prover who claims $k = 3$ over $\mathbb{F}_{13}$.
> $x_1 \vee x_2 \to x_1 + x_2 - x_1x_2$; $\neg x_1 \vee x_2 \to (1-x_1) + x_2 - (1-x_1)x_2 = 1 - x_1 + x_1x_2$. So $p_\phi = (x_1 + x_2 - x_1x_2)(1 - x_1 + x_1x_2)$; on the four Boolean points it is $1$ exactly at $(0,1)$ and $(1,1)$, so $\#\phi = 2$.
> $\#\phi(z) = p_\phi(z, 0) + p_\phi(z, 1) = z(1-z) + 1 = 1 + z - z^2$. Check: $\#\phi(0) + \#\phi(1) = 1 + 1 = 2$.
> A prover claiming $k = 3$ cannot send the true $\#\phi(z)$ (the check $g(0) + g(1) = k$ would fail), so it sends some $g \neq \#\phi(z)$ of degree $\le 2$ with $g(0) + g(1) = 3$. The verifier picks a random $r_1 \in \mathbb{F}_{13}$; $g - \#\phi(z)$ is a nonzero polynomial of degree $\le 2$, so $g(r_1) = \#\phi(r_1)$ for at most 2 of the 13 values. Unless that happens, the prover must now defend a false value $g(r_1)$, and the lie is carried into the next round. Over the $m = 2$ rounds the prover escapes with probability at most $m \cdot d / q = 2 \cdot 2 / 13 = 4/13$; a prime $q > 2^n$ makes this tiny.

> [!example]- Problem 15. Use the hierarchy theorem and Savitch's theorem to show NL $\subsetneq$ PSPACE. What does this imply about the chain NL $\subseteq$ P $\subseteq$ NP $\subseteq$ PSPACE?
> NL $\subseteq$ SPACE$(\log^2 n)$ by Savitch's theorem with $O(\log n)$-bit configurations. $\log^2 n = o(n)$ and $n$ is space constructible, so the space hierarchy theorem gives SPACE$(\log^2 n) \subsetneq$ SPACE$(n) \subseteq$ PSPACE. Hence NL $\subsetneq$ PSPACE. At least one of the three inclusions NL $\subseteq$ P, P $\subseteq$ NP, NP $\subseteq$ PSPACE must therefore be strict, but nobody knows which.

> [!example]- Problem 16. In the $\overline{ISO}$ protocol, the verifier secretly picks $G$ or $H$, permutes it to $K$ and asks which one it came from. (a) With $r$ rounds, what is the chance a prover fools the verifier when $G \cong H$? (b) Why must the verifier's coin be private?
> (a) If $G \cong H$, a random permutation of $G$ and a random permutation of $H$ have the same distribution, so $K$ carries no information about the coin; any prover is right with probability exactly $1/2$ per round, independently, so it survives all $r$ rounds with probability $2^{-r}$ (two rounds give $1/4 \le 1/3$, as required). If $G \not\cong H$, an unbounded honest prover tests whether $K \cong G$ and is always right.
> (b) If the prover could see the coin, it would answer correctly every time whether or not the graphs are isomorphic, so the protocol would accept isomorphic pairs too. (Goldwasser and Sipser showed that public-coin protocols can still capture IP, but with a different protocol.)

## Related

- [[Midterm Review]]
- [[Course Map]]
- [[Complexity Class Zoo]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Lab Hub]]
- [[L20 Sublinear Space and NL]]
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]
- [[L22 Interactive Proofs and Sharp SAT]]
