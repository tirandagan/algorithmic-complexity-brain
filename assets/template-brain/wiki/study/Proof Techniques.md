---
type: "hub"
title: "Proof Techniques"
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
  - "[[Course Map]]"
  - "[[Reduction Atlas]]"
  - "[[Misconception Catalog]]"
  - "[[Midterm Review]]"
  - "[[Final Review]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://doi.org/10.2307/2267778"
  - "https://doi.org/10.1145/800157.805047"
---

# Proof Techniques

CS 601 uses about fifteen proof patterns over and over. Exams reward recognizing which one a problem wants and then executing its template without skipping a step. Each card below gives the **trigger** (what in the problem tells you to use it), the **template**, the **classic example**, and the **step students forget**.

```mermaid
flowchart TD
  Q{"What are you asked to prove?"}
  Q -->|"L is regular / CF / decidable"| C["Construction<br/>(build the machine or grammar)"]
  Q -->|"class closed under an operation"| CL["Closure by simulation<br/>(product, NFA glue, parallel run)"]
  Q -->|"L is NOT regular"| PL["Pumping lemma<br/>or Myhill-Nerode<br/>or closure + known non-regular"]
  Q -->|"L is NOT context-free"| PC["CFL pumping lemma<br/>or closure with a regular language"]
  Q -->|"two models are equivalent"| SIM["Simulation both ways"]
  Q -->|"L is undecidable"| RED["Reduce A_TM to L<br/>(or Rice's theorem)"]
  Q -->|"L is not recognizable"| CO["L-complement recognizable + L undecidable<br/>or reduce co-A_TM to L"]
  Q -->|"L is in P / NP / PSPACE"| ALG["Algorithm + resource count<br/>(certificate + verifier for NP)"]
  Q -->|"L is NP-complete"| NPC["in NP + known NPC ≤p L"]
  Q -->|"algorithm is a ρ-approximation"| APX["Lower-bound OPT, upper-bound ALG"]
  Q -->|"class C is complemented"| IC["Inductive counting<br/>(count, then re-find all)"]
  Q -->|"more resources give more power"| HD["Hierarchy by diagonalization"]
  Q -->|"randomized algorithm or protocol is correct"| PR["Error bound + amplification<br/>(Schwartz-Zippel, majority vote)"]
```

## 1. Construction

> [!definition] Template
> Give the formal tuple ($Q, \Sigma, \delta, q_0, F$ for a DFA; $V, \Sigma, R, S$ for a CFG; a high-level TM description in numbered stages), then prove $L(M) = L$ by **two inclusions**: every string in $L$ is accepted, and every accepted string is in $L$.

- **Trigger:** "Show $L$ is regular", "give a PDA for", "design a decider".
- **Classic:** a DFA for binary numbers divisible by 3 (states = remainders).
- **Forgotten step:** the second inclusion. Showing the machine accepts the right strings is half a proof.
- See [[Deterministic Finite Automata]], [[Context-Free Grammars]], [[Turing Machines]].

## 2. Closure by simulation

> [!definition] Template
> Assume machines $M_1, M_2$ for $A_1, A_2$. Build $M$ that runs them together: a **product construction** (states $Q_1 \times Q_2$) for union and intersection of regular languages; **ε-glue** of NFAs for concatenation and star; **alternating steps** of TMs for union of recognizable languages.

- **Trigger:** "Show the class is closed under …", PS1 Problems 1, 2 and 4.
- **Classic:** Sipser Theorem 1.25 (union of regular languages via the product DFA).
- **Forgotten step:** different alphabets (PS1 Problem 1), the accept set for union versus intersection, and that NFA star needs a **new** accepting start state.
- See [[Regular Operations and Closure Properties]], [[Subset Construction]].

## 3. Pumping (regular and context-free)

> [!definition] Template (proof by contradiction, a game against an adversary)
> 1. Assume $L$ is regular (or CF); let $p$ be the pumping length. **You do not choose $p$.**
> 2. **You choose** one string $s \in L$ with $|s| \ge p$, written in terms of $p$.
> 3. The adversary chooses **any** split satisfying the conditions ($s = xyz$, $|xy| \le p$, $|y| > 0$; or $s = uvxyz$, $|vxy| \le p$, $|vy| > 0$).
> 4. **For every such split**, exhibit an $i$ (often $0$ or $2$) with the pumped string not in $L$. Contradiction.

- **Trigger:** "Show $L$ is not regular / not context-free".
- **Classic:** $\{0^n1^n\}$ not regular; $\{a^nb^nc^n\}$ not context-free.
- **Forgotten step:** covering **all** splits (case analysis for CFLs: $vxy$ inside one block, or straddling two), and choosing $s$ that depends on $p$.
- **Alternatives:** [[Myhill-Nerode and DFA Minimization]] (infinitely many distinguishable strings), or closure: if $L \cap 0^*1^*$ would be regular and equals $\{0^n1^n\}$, $L$ is not regular.
- See [[Pumping Lemma for Regular Languages]], [[Pumping Lemma for Context-Free Languages]]. Practise in the pumping-game labs: `labs/pumping-game-regular.html`, `labs/pumping-game-cfl.html`.

## 4. Equivalence by simulation

> [!definition] Template
> To show model X and model Y recognize the same class, convert any X-machine into a Y-machine with the same language, and vice versa. State what each simulated step costs.

- **Classic:** NFA ↔ DFA ([[Subset Construction]], $2^n$ states), RE ↔ NFA ([[Regular Expressions and Kleene's Theorem]], [[GNFA State Elimination]]), CFG ↔ PDA ([[CFG-PDA Equivalence]]), multitape TM ↔ single-tape TM ($O(t^2)$), NTM ↔ DTM ($2^{O(t)}$) ([[Turing Machine Variants]]).
- **Forgotten step:** the cost of the simulation, which matters again in L13 when time becomes the resource.

## 5. Diagonalization

> [!definition] Template
> Assume a machine $H$ decides the language. Build $D$ that runs $H$ on $\langle D \rangle$-related input and does the **opposite**. Running $D$ on its own description gives a contradiction.

- **Trigger:** proving the *first* undecidable language, uncountability, hierarchy theorems.
- **Classic:** $A_{TM}$ is undecidable (Sipser §4.2); $\mathbb{R}$ is uncountable (Cantor).
- **Forgotten step:** $D$ must be a legitimate TM, which requires $H$ to **halt** on every input.
- See [[Diagonalization and the Halting Problem]].

## 6. Reduction for undecidability

> [!definition] Template
> To show $B$ undecidable: assume decider $R$ for $B$; build a decider for $A_{TM}$ that, on $\langle M, w\rangle$, **constructs** (without running) a machine $M'$ whose relevant property holds iff $M$ accepts $w$, then asks $R$ about $M'$.

- **Classic:** $HALT_{TM}$, $E_{TM}$, $REGULAR_{TM}$, $EQ_{TM}$.
- **Forgotten step:** the outer machine never *runs* $M$ on $w$ when that could loop; it only builds $\langle M' \rangle$. Direction: $A_{TM} \le B$.
- **Shortcut:** [[Rice's Theorem]] for any nontrivial property of $L(M)$ (not of $M$ itself).
- See [[Reducibility]], [[Mapping Reducibility]], [[Reduction Atlas]].

## 7. Computation histories

> [!definition] Template
> Encode an accepting computation of $M$ on $w$ as a string $C_1\#C_2\#\cdots\#C_\ell$. Build an object (LBA, CFG, PCP instance) that **checks** histories locally. Then "does the object accept/generate/match anything" answers "does $M$ accept $w$".

- **Classic:** $E_{LBA}$, $ALL_{CFG}$, PCP (Sipser §5.1-5.2).
- **Forgotten step:** for $ALL_{CFG}$, alternate configurations are written **reversed** so a PDA can compare neighbours with its stack.
- See [[Computation History Method]], [[Linear Bounded Automata]], [[Post Correspondence Problem]].

## 8. Self-reference (recursion theorem)

> [!definition] Template
> "Obtain own description $\langle R \rangle$" is a legal TM instruction. To show $B$ undecidable, assume decider $H$; build $R$ that gets $\langle R \rangle$, asks $H$ about itself, and does the opposite.

- **Classic:** $A_{TM}$ again in three lines; $MIN_{TM}$ is not recognizable; Rice's theorem (PS3 Problem 6).
- See [[The Recursion Theorem]].

## 9. Resource analysis (membership in P, NP, PSPACE)

> [!definition] Template
> Give the algorithm in stages; bound the number of stages and the cost of each **as a function of the input length in bits**. For NP, give the **certificate**, show it has polynomial length, and give a polynomial-time **verifier**.

- **Forgotten step:** numbers are in binary, so a loop over $1..t$ is exponential in $\log t$ (PS4 Problem 2, modular exponentiation by repeated squaring).
- See [[Big-O and Time Complexity]], [[The Class P]], [[The Class NP]], [[Space Complexity]].

## 10. NP-completeness

> [!definition] Template
> (1) $L \in NP$. (2) Pick known NP-complete $K$. (3) Give a polynomial-time $f$. (4) Prove $x \in K \Rightarrow f(x) \in L$. (5) Prove $f(x) \in L \Rightarrow x \in K$ (the harder direction: decode a solution of $f(x)$ back into one for $x$). (6) Note $f$ runs in polynomial time.

- **Classic:** 3SAT ≤p INDEPENDENT-SET (one triangle per clause).
- See [[NP-Complete Problems]], [[Polynomial-Time Reductions]], [[Cook-Levin Theorem]].

## 11. Approximation ratio

> [!definition] Template
> Find a quantity $X$ computed by the algorithm with $OPT \ge X$ (a **lower bound on OPT**, for minimization), and show $ALG \le \rho X$. Then $ALG \le \rho \cdot OPT$. Give a tight example to show $\rho$ cannot be improved for this algorithm.

- **Classic:** vertex cover via maximal matching (matching size lower-bounds OPT; ALG takes 2 per edge); double-tree TSP (MST weight lower-bounds OPT); greedy set cover pricing gives $H_n$.
- See [[Approximation Algorithms]], [[Vertex Cover Approximation]], [[Set Cover Greedy Approximation]], [[TSP Approximation]].

## 12. Space reuse (Savitch, TQBF)

> [!definition] Template
> Recurse on a midpoint: "can $c_1$ reach $c_2$ in $t$ steps?" iff some $m$ with both halves in $t/2$ steps. Reuse the same space for the two recursive calls; depth $\log t$, each level stores one configuration.

- **Classic:** [[Savitch's Theorem]]; TQBF is PSPACE-complete, where a $\forall$ quantifier lets one subformula stand for both halves ([[PSPACE-Completeness and TQBF]]).

## 13. Inductive counting (NL = coNL)

> [!definition] Template
> To certify that something is **absent** with a nondeterministic machine, first certify **how many** things are present, then re-find exactly that many, each with its own guessed witness, and check the target is not among them. Compute the count layer by layer: $c_0 = 1$, and $c_{d+1}$ from $c_d$ by re-enumerating $R_d$ for every candidate node.

- **Trigger:** "show coNL $\subseteq$ NL", "show $\overline{PATH} \in$ NL", "NSPACE$(s)$ is closed under complement".
- **Classic:** [[Immerman-Szelepcsenyi Theorem]] ([[L20 Sublinear Space and NL]], [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]).
- **Forgotten step:** the check $k = c_d$. Without it a branch that skips a reachable node could wrongly conclude "not reachable"; with it, every surviving branch has seen all of $R_d$.

## 14. Hierarchy by diagonalization

> [!definition] Template
> Build a machine $D$ that runs within the larger budget $f(n)$ and, on input $\langle M \rangle 10^k$, simulates $M$ on its own description and does the opposite. Fix the three leaks: pad with $10^k$ so each $M$ gets infinitely many long inputs (beats large constants); cut the simulation off after $2^{f(n)}$ steps (so $D$ always halts); require $f$ space constructible (so $D$ can mark off its budget).

- **Trigger:** "show SPACE$(n) \subsetneq$ SPACE$(n^2)$", "show L $\neq$ PSPACE", "show P $\neq$ EXPTIME".
- **Classic:** [[Hierarchy Theorems]]; the same idea as the halting-problem diagonal in [[Diagonalization and the Halting Problem]].
- **Forgotten step:** the time version loses a $\log f(n)$ factor for the simulation overhead, so it separates TIME$(o(f/\log f))$ from TIME$(f)$, not $o(f)$ from $f$.

## 15. Probabilistic bounds and interactive protocols

> [!definition] Template
> For a randomized algorithm or protocol, bound the error on **every** input separately for yes-instances (completeness: the honest prover or correct run is accepted with probability $\ge 2/3$) and no-instances (soundness: **every** prover, or every run, is accepted with probability $\le 1/3$). Then amplify: independent repetition with a majority vote (BPP) or repeated rounds (IP) drives the error down exponentially. For polynomial checks, the error comes from [[Schwartz-Zippel Lemma]]: a nonzero polynomial of degree $d$ vanishes at a random field point with probability at most $d/q$.

- **Trigger:** "show $A \in$ BPP", "show $A \in$ IP", "the verifier accepts a wrong claim with probability at most ...".
- **Classic:** $\overline{ISO} \in$ IP ([[Interactive Proofs]]); #SAT $\in$ IP by sum-check ([[Arithmetization and Sum-Check]]); amplification ([[Probabilistic Computation and BPP]]).
- **Forgotten step:** soundness must hold against a **cheating** prover with unlimited power, not just against the honest one; and a union bound over the $m$ rounds is needed for sum-check ($\le m \cdot d / q$).

## Related

- [[Course Map]]
- [[Reduction Atlas]]
- [[Complexity Class Zoo]]
- [[Misconception Catalog]]
- [[Midterm Review]]
- [[Final Review]]
- [[Lab Hub]]
