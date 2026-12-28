---
type: "lecture"
title: "L22 Interactive Proofs and Sharp SAT"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 22
sipser: "10.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Arithmetization and Sum-Check]]"
  - "[[Schwartz-Zippel Lemma]]"
  - "[[Interactive Proofs]]"
  - "[[L21 Hierarchy Theorems, BPP and Interactive Proofs]]"
  - "[[Probabilistic Computation and BPP]]"
  - "[[PSPACE-Completeness and TQBF]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1145/146585.146605"
  - "https://doi.org/10.1145/146585.146609"
  - "https://doi.org/10.1145/146585.146613"
  - "https://doi.org/10.1137/0218012"
  - "https://doi.org/10.1145/22145.22192"
  - "https://doi.org/10.1145/116825.116852"
  - "https://doi.org/10.1016/0020-0190(88)90199-8"
  - "https://doi.org/10.1109/SCT.1990.113952"
  - "https://doi.org/10.1145/322217.322225"
  - "https://doi.org/10.1007/3-540-09519-5_73"
  - "https://doi.org/10.1016/0020-0190(78)90067-4"
  - "https://doi.org/10.1137/0208032"
  - "https://doi.org/10.1145/278298.278306"
  - "https://doi.org/10.1007/BF01200056"
  - "https://doi.org/10.1145/273865.273901"
  - "https://math.mit.edu/~sipser/book.html"
  - "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=beyond"
---

# L22 Interactive Proofs and Sharp SAT

**A polynomial-time verifier who may flip coins and ask questions can be convinced that a formula has exactly $k$ satisfying assignments, even though nobody can write that fact down as a short certificate.** The trick is *arithmetization*: turn the Boolean formula $\phi$ into a polynomial $p_\phi$ over a finite field $\mathbb{F}_q$, so that the exponential sum $\#\phi = \sum_{a \in \{0,1\}^m} p_\phi(a)$ can be checked one variable at a time at *random non-Boolean points*. A lying prover must keep lying about ever smaller claims, and a polynomial lie survives a random evaluation with probability at most (degree)/$q$, which is the [[Schwartz-Zippel Lemma]] in one variable. Since $\overline{SAT} \le_P \#SAT$, this gives $\text{coNP} \subseteq \text{IP}$, the first step toward Shamir's theorem $\text{IP} = \text{PSPACE}$.

> [!abstract] At a glance
> - Recap of the IP model (honest prover P, crooked prover $\tilde P$, error $\le 1/3$) and of the two-round protocol for $\overline{ISO}$ from L21.
> - #SAT: $\#\phi$, the language $\{\langle\phi,k\rangle : \#\phi = k\}$, coNP-hardness via $\phi \mapsto \langle\phi, 0\rangle$, the prefix counts $\#\phi(a_1 \dots a_i)$ and their two identities.
> - Why the obvious protocol is exponential, and how one random branch per level fixes it: polynomial identity testing, the Schwartz-Zippel lemma with its inductive proof, arithmetization ($\land \to \times$, $\lnot a \to 1-a$, $\lor \to a+b-ab$).
> - The #SAT $\in$ IP sum-check protocol (versions 1 and 2), perfect completeness, soundness error $\le m d / q$, and the corollary $\text{coNP} \subseteq \text{IP}$; outlook to zero knowledge and the PCP theorem.
> - Sipser: §10.4 (interactive proofs, #SAT, IP = PSPACE); the multivariate root lemma is stated in §10.2. Most slides carry the "Sipser OCW" mark (MIT OCW deck).
> - Builds on: [[L21 Hierarchy Theorems, BPP and Interactive Proofs]], [[Interactive Proofs]], [[Probabilistic Computation and BPP]], [[Cook-Levin Theorem]], [[PSPACE-Completeness and TQBF]].
> - Unlocks: [[Arithmetization and Sum-Check]], [[Schwartz-Zippel Lemma]], [[Complexity Class Zoo]], [[Final Review]].

## The story

Interactive proofs were born twice in 1985. **Shafi Goldwasser, Silvio Micali and Charles Rackoff** wanted to measure how much *knowledge* a proof leaks, and defined a randomized verifier that questions an all-powerful prover ([Goldwasser, Micali and Rackoff 1989](https://doi.org/10.1137/0218012), first presented at STOC 1985). The same year **László Babai** defined Arthur-Merlin games to classify group-theoretic problems ([Babai 1985](https://doi.org/10.1145/22145.22192)). The first Gödel Prize (1993) was shared by Babai and Shlomo Moran, for their journal paper on Arthur-Merlin games, and by Goldwasser, Micali and Rackoff, for the journal version of theirs. Soon [Goldreich, Micali and Wigderson](https://doi.org/10.1145/116825.116852) gave the graph non-isomorphism protocol you saw in L21: a problem in coNP, not known to be in NP, that interaction plus randomness can certify.

How far did this power reach? Every NP language has a trivial interactive proof (send the certificate). But for coNP the evidence pointed the other way. In 1988 **Lance Fortnow and Michael Sipser** built an oracle relative to which coNP is *not* contained in IP ([Fortnow and Sipser 1988](https://doi.org/10.1016/0020-0190(88)90199-8)). That looked like evidence against coNP $\subseteq$ IP, or at least evidence that the known techniques could not prove it.

It fell within a few weeks at the end of 1989. **Carsten Lund, Lance Fortnow, Howard Karloff and Noam Nisan** found an interactive proof for counting satisfying assignments, the very problem this lecture studies, and with it for every language in the polynomial hierarchy ([Lund, Fortnow, Karloff and Nisan 1992](https://doi.org/10.1145/146585.146605)). Their tool was algebraic: replace AND and OR by multiplication and addition, then let the verifier test the resulting polynomial identity at random points. **Adi Shamir** then extended the method from counting to quantified formulas and proved [IP = PSPACE](https://doi.org/10.1145/146585.146609); [Shen](https://doi.org/10.1145/146585.146613) soon simplified the degree bookkeeping, and that simplified proof is the one textbooks teach. Because the argument works with the formula's *text*, not with a black box, it escapes the Fortnow-Sipser oracle: IP = PSPACE is the standard example of a theorem that does not relativize.

The randomness lemma behind it was older. Testing whether a polynomial is identically zero by plugging in random values had been analysed by [DeMillo and Lipton 1978](https://doi.org/10.1016/0020-0190(78)90067-4), [Zippel 1979](https://doi.org/10.1007/3-540-09519-5_73) and [Schwartz 1980](https://doi.org/10.1145/322217.322225), for program testing and sparse polynomial algorithms. Counting, too, had its own theory: [Valiant 1979](https://doi.org/10.1137/0208032) defined #P and showed that the counting versions of many NP-complete problems are #P-complete. Arithmetization married the two.

The algebraic method kept growing. Two-prover systems capture NEXP ([Babai, Fortnow and Lund 1991](https://doi.org/10.1007/BF01200056)), and the **PCP theorem** ([Arora, Lund, Motwani, Sudan and Szegedy 1998](https://doi.org/10.1145/278298.278306); [Arora and Safra 1998](https://doi.org/10.1145/273865.273901)) says that every NP statement has a proof that can be spot-checked by reading a constant number of bits. Its consequences for approximation were the subject of [[Hardness of Approximation]] in L17.

> [!story] Proof by e-mail
> László Babai's essay "E-mail and the unexpected power of interaction" ([Babai 1990](https://doi.org/10.1109/SCT.1990.113952)) tells how the late-1989 results spread by e-mail. In paraphrase: each new result circulated among researchers and was soon strengthened by someone else, moving from multi-prover protocols for the permanent to single-prover protocols for counting and then to all of PSPACE, within a few weeks. Read the essay itself for the details and the dates.

## Picture it

![[L22-sumcheck-tree.svg]]
*Notice the shape: the first attempt checks every node of a binary tree with $2^{m+1}-1$ counts, while sum-check checks one polynomial per level and walks down a single random branch $r_1, r_2, r_3$ that leaves the Boolean cube.*

![[L22-sumcheck-anim.svg]]
*Watch the crooked prover pass both sum checks (it has to send a patched polynomial each time) and lose only at the bottom, where the verifier evaluates $p(5,3)$ itself. Every number is reduced mod 13.*

```mermaid
flowchart LR
  A["coSAT (coNP-complete)"] -->|"phi maps to (phi, 0)"| B["#35;SAT"]
  B -->|"sum-check protocol"| C["IP"]
  T["TQBF (PSPACE-complete)"] -->|"Shamir: arithmetize quantifiers"| C
  C -->|"optimal prover is computable in poly space"| P["PSPACE"]
  P -->|"TQBF complete"| T
```
*Read the arrows left to right: a reduction, then a protocol. Together the two halves give IP = PSPACE. The #SAT route is the warm-up this lecture proves.*

```mermaid
flowchart TD
  S["claim c0 = k about #35;phi"] --> R1["P sends g1(z); V checks g1(0) + g1(1) = c0 and deg <= d1"]
  R1 --> X1["V picks random r1; new claim c1 = g1(r1) about #35;phi(r1)"]
  X1 --> R2["... round i: gi(0) + gi(1) = c(i-1), then ci = gi(ri) ..."]
  R2 --> F["after round m: V checks cm = p_phi(r1, ..., rm) by direct evaluation"]
```
*Each round shrinks the claim by one variable. The verifier never sees more than one polynomial of small degree per round.*

## Core ideas

> [!definition] Definition (Sipser §10.4): Interactive proof system, IP (recap)
> A **verifier** V is a probabilistic polynomial-time TM; a **prover** P has unlimited power. Both see $w$; they exchange polynomially many messages of polynomial length; then V accepts or rejects. $\text{IP}$ is the class of languages $A$ for which some V and some (honest) P satisfy
> $$w \in A \Rightarrow \Pr[(V \leftrightarrow P) \text{ accepts } w] \ge 2/3, \qquad w \notin A \Rightarrow \text{for every } \tilde P,\ \Pr[(V \leftrightarrow \tilde P) \text{ accepts } w] \le 1/3.$$
> The crooked prover $\tilde P$ is any strategy at all. Repetition with a majority vote (an amplification lemma, as for BPP) drives the error to $2^{-n^c}$ for any constant $c$. See [[Interactive Proofs]] and [[L21 Hierarchy Theorems, BPP and Interactive Proofs]].

> [!theorem] Theorem (Sipser §10.4): $\overline{ISO} \in \text{IP}$ (recap)
> On $\langle G, H\rangle$: twice, V secretly picks $G$ or $H$, randomly permutes it into $K$, sends $K$, and asks which one it came from. V accepts iff both answers are right.

> [!proof]- Proof sketch
> If $G \not\cong H$, then $K$ is isomorphic to exactly one of them and the all-powerful P always names it: acceptance probability $1$. If $G \cong H$, then $K$ has the same distribution whichever graph V picked, so any $\tilde P$ is right with probability exactly $1/2$ per round, independently: acceptance probability $1/4 \le 1/3$.

> [!definition] Definition (Sipser §10.4): #SAT
> For a Boolean formula $\phi$ let $\#\phi$ be its number of satisfying assignments. $\#SAT = \{\langle \phi, k\rangle : \#\phi = k\}$.
> For $\phi$ on $x_1, \dots, x_m$ and **presets** $a_1, \dots, a_i \in \{0,1\}$, $\phi(a_1 \dots a_i)$ is $\phi$ with $x_1 = a_1, \dots, x_i = a_i$, and $\#\phi(a_1 \dots a_i) = \sum_{a_{i+1}, \dots, a_m \in \{0,1\}} \phi(a_1 \dots a_m)$ (with FALSE $= 0$, TRUE $= 1$).

> [!theorem] Lemma (Sipser §10.4): the two counting identities
> (1) $\#\phi(a_1 \dots a_i) = \#\phi(a_1 \dots a_i 0) + \#\phi(a_1 \dots a_i 1)$ for $0 \le i < m$. (2) $\#\phi(a_1 \dots a_m) = \phi(a_1 \dots a_m)$.

> [!proof]- Proof sketch
> (1) Split the sum over $a_{i+1}, \dots, a_m$ according to the value of $a_{i+1}$. (2) With every variable set there is a single assignment, counted as 1 if it satisfies $\phi$ and 0 otherwise.

> [!theorem] Theorem (Sipser §10.4): #SAT is coNP-hard
> $\overline{SAT} \le_P \#SAT$ via $f(\phi) = \langle \phi, 0\rangle$. Since $\overline{SAT}$ is coNP-complete (complement of Cook-Levin), every coNP language reduces to #SAT.

> [!proof]- Proof sketch
> $\phi$ is unsatisfiable iff $\#\phi = 0$ iff $\langle\phi, 0\rangle \in \#SAT$, and $f$ is computable in linear time. (For a non-formula input, map to a fixed string outside #SAT.) Note the direction: the known-hard problem $\overline{SAT}$ is on the left. #SAT is in PSPACE (count by brute force, reusing space), but it is not known to be in NP, and if it were, NP would equal coNP.

> [!theorem] Fact (lecture; standard algebra): a nonzero polynomial of degree $d$ over a field has at most $d$ roots
> Consequently, two different polynomials $g \ne s$ of degree at most $d$ over $\mathbb{F}_q$ agree on at most $d$ of the $q$ points, and for uniform $r \in \mathbb{F}_q$, $\Pr[g(r) = s(r)] \le d/q$.

> [!proof]- Proof sketch
> If $w(a) = 0$ then $w(x) = (x-a)\,w'(x)$ with $\deg w' = d-1$ (polynomial division, valid over any field). In a field, a product is zero only if a factor is, so every other root of $w$ is a root of $w'$. Induct on $d$. Apply this to $w = g - s$, which is nonzero of degree at most $d$.

> [!definition] Definition (lecture): polynomial identity testing (PIT)
> Given two polynomials $p_1, p_2$ presented as formulas or circuits, decide whether they are the same polynomial. Expanding into coefficients can take exponential time; the randomized test evaluates $w = p_1 - p_2$ at a random point of a large enough finite set and answers "equal" iff $w(r) = 0$. If $p_1 \ne p_2$, the test errs with probability **at most** (degree)/(size of the set). Repeating $t$ times with independent points drives this to at most $(\text{degree}/\text{size})^t$.

> [!theorem] Lemma (Schwartz-Zippel; Sipser §10.2 states the per-variable form)
> Let $\mathbb{F}$ be a field, $S \subseteq \mathbb{F}$ finite, and $p(x_1, \dots, x_m)$ a **nonzero** polynomial in which each variable has degree at most $d$. For $r_1, \dots, r_m$ chosen independently and uniformly from $S$:
> $$\Pr[p(r_1, \dots, r_m) = 0] \le \frac{m d}{|S|}.$$
> Total-degree form: if $\deg p = D$, then $\Pr[p(r) = 0] \le D/|S|$. With $S = \mathbb{F}_q$ the bounds read $md/q$ and $D/q$.

> [!proof]- Proof sketch (induction on $m$, as on the slide)
> $m = 1$ is the root fact. For $m > 1$ write $p = \sum_{j=0}^{d} p_j(x_2, \dots, x_m)\,x_1^{\,j}$. Since $p \ne 0$, some $p_j$ is nonzero; fix the largest such $j$. If $p(r) = 0$ then either (Case 1) $p_j(r_2, \dots, r_m) = 0$, which by induction has probability at most $(m-1)d/|S|$; or (Case 2) $p_j(r_2, \dots, r_m) \ne 0$, so $x_1 \mapsto p(x_1, r_2, \dots, r_m)$ is a nonzero univariate polynomial of degree at most $d$ and $r_1$ (independent of the others) is one of its at most $d$ roots: probability at most $d/|S|$. A union bound gives $(m-1)d/|S| + d/|S| = md/|S|$. Details, the total-degree version and applications: [[Schwartz-Zippel Lemma]].

> [!definition] Definition (Sipser §10.4): arithmetization
> Map a Boolean formula $\phi$ to a polynomial $p_\phi$ by the rules
> $$a \land b \;\to\; ab, \qquad \lnot a \;\to\; 1 - a, \qquad a \lor b \;\to\; a + b - ab,$$
> applied recursively (a variable maps to itself). On every Boolean input, $p_\phi$ equals $\phi$ (with TRUE $= 1$). Each rule at most adds degrees, so $\deg p_\phi \le |\phi|$, and the degree of $p_\phi$ in a single variable $x_i$ is at most the number of occurrences of $x_i$. Work in $\mathbb{F}_q$ for a prime $q > 2^m$, and extend $\phi(a_1 \dots a_i)$ and $\#\phi(a_1 \dots a_i)$ to field values $a_j \in \mathbb{F}_q$ by substituting into $p_\phi$:
> $$\#\phi(a_1 \dots a_i) = \sum_{a_{i+1}, \dots, a_m \in \{0,1\}} p_\phi(a_1, \dots, a_m).$$
> On Boolean presets nothing changes, and **both identities still hold for all field values** because each is an equation between polynomials (identity (1) is just splitting the sum over $a_{i+1}$).

> [!theorem] Theorem (Sipser §10.4; Lund, Fortnow, Karloff and Nisan 1992): $\#SAT \in \text{IP}$
> The sum-check protocol below has perfect completeness and soundness error at most $\sum_i d_i / q \le m\,d/q$, where $d_i$ bounds the degree of $p_\phi$ in $x_i$ and $d = \max_i d_i \le |\phi|$. Since $\sum_i d_i$ is at most the number of literal occurrences, $\sum_i d_i \le |\phi|$, so any prime $q > \max(2^m, 3|\phi|)$ makes the error below $1/3$. (The slides take $q > 2^m$ and bound the error by $m|\phi|/2^m \le 1/m$ "for large $m$"; that last step needs $|\phi|$ small compared with $2^m/m^2$, which a long formula on few variables violates. Choosing $q$ as above avoids the issue.)

> [!proof]- Proof sketch
> *Protocol (version 2) on $\langle\phi, k\rangle$.* V rejects if $k > 2^m$; set $c_0 = k \bmod q$. For $i = 1, \dots, m$: P sends a polynomial $g_i(z)$ of degree at most $d_i$ (by its coefficients), claimed to be $\#\phi(r_1 \dots r_{i-1} z)$. V checks the degree and $g_i(0) + g_i(1) = c_{i-1}$, rejecting otherwise; then V picks a uniformly random $r_i \in \mathbb{F}_q$, sends it, and sets $c_i = g_i(r_i)$. Finally V computes $p_\phi(r_1, \dots, r_m)$ itself and accepts iff it equals $c_m$.
> *Completeness.* The honest P sends $s_i(z) = \#\phi(r_1 \dots r_{i-1} z)$. By identity (1) every sum check holds, and by identity (2) the final check holds: V accepts with probability 1.
> *Soundness.* Suppose $k \ne \#\phi$ (and $k \le 2^m < q$, so $c_0 \ne \#\phi$ in $\mathbb{F}_q$). Call claim $c_i$ *true* if $c_i = s_{i+1}(0) + s_{i+1}(1) = \#\phi(r_1 \dots r_i)$ (for $i = m$: $c_m = p_\phi(r_1, \dots, r_m)$). $c_0$ is false; if V accepts, $c_m$ is true; so there is a first round $i$ where $c_{i-1}$ is false and $c_i$ is true. In that round $g_i(0) + g_i(1) = c_{i-1} \ne s_i(0) + s_i(1)$, so $g_i \ne s_i$; both have degree at most $d_i$, and $c_i = g_i(r_i) = s_i(r_i)$ means $r_i$ is a root of $g_i - s_i$. Since $g_i$ is fixed before $r_i$ is drawn, this has probability at most $d_i/q$. Union bound over $i$: $\Pr[\text{accept}] \le \sum_i d_i/q \le md/q$.
> *Efficiency.* Each $g_i$ has $d_i + 1 \le |\phi| + 1$ coefficients of $O(\log q) = O(|\phi|)$ bits, V does $O(m)$ polynomial evaluations and one evaluation of $p_\phi$, all in polynomial time.

> [!theorem] Corollary: $\text{coNP} \subseteq \text{IP}$
> IP is closed under polynomial-time mapping reductions (V first applies the reduction), so $\overline{SAT} \le_P \#SAT \in \text{IP}$ puts every coNP language in IP. Also $\text{NP} \subseteq \text{IP}$ trivially. The analogous inclusion $\text{coNP} \subseteq \text{NP}$ is not expected: it would mean $\text{NP} = \text{coNP}$, which is open and widely believed false. Interaction plus randomness appears to be strictly more powerful than a written certificate.

> [!theorem] Theorem (Sipser §10.4; Shamir 1992): $\text{IP} = \text{PSPACE}$
> Stated in this course, proved only in its weaker form $\text{coNP} \subseteq \text{IP}$.

> [!proof]- Proof sketch (outline, beyond the slides)
> $\text{IP} \subseteq \text{PSPACE}$: for a fixed V, the maximum acceptance probability over all provers is the value of a game tree of polynomial depth (V's random choices average, the prover's messages maximize), computable by depth-first search in polynomial space. $\text{PSPACE} \subseteq \text{IP}$: run sum-check on a TQBF instance $Q_1 x_1 \cdots Q_m x_m\,\psi$, arithmetizing $\forall x$ as a product $p|_{x=0} \cdot p|_{x=1}$ and $\exists x$ as $1 - (1 - p|_{x=0})(1 - p|_{x=1})$. Products double degrees, so after each quantifier a *linearization* step $p \mapsto x\,p|_{x=1} + (1-x)\,p|_{x=0}$ replaces the polynomial by a multilinear one that agrees on Boolean $x$ ([Shen 1992](https://doi.org/10.1145/146585.146613)). Each operator is checked with one sum-check-style round, and every polynomial the prover sends has small degree (at most 2, or at most $|\psi|$ at the innermost level).

> [!theorem] Beyond the slides: what lies ahead
> **Zero knowledge.** An interactive proof is zero-knowledge if whatever V sees could be simulated without the prover; the $\overline{ISO}$ protocol is zero-knowledge for an honest V, and under a cryptographic assumption (secure encryption in the original paper; one-way functions suffice by later work) every NP language has a zero-knowledge proof ([Goldreich, Micali and Wigderson 1991](https://doi.org/10.1145/116825.116852)).
> **PCP theorem.** $\text{NP} = \text{PCP}(O(\log n), O(1))$: a verifier using $O(\log n)$ random bits and reading $O(1)$ bits of a written proof can check membership in NP with constant error ([Arora et al. 1998](https://doi.org/10.1145/278298.278306); [Arora and Safra 1998](https://doi.org/10.1145/273865.273901)). Its proof uses low-degree polynomials and sum-check-style tests.

## Constructions step by step

**1. Arithmetizing a CNF formula.**
1. Each positive literal $x_j$ becomes $x_j$; each negative literal $\bar x_j$ becomes $1 - x_j$.
2. A clause $\ell_1 \lor \cdots \lor \ell_t$ becomes the fold $a \lor b \to a + b - ab$, which equals $1 - \prod_j (1 - \ell_j)$: it is 0 exactly when every literal is 0.
3. The formula becomes the product of its clause polynomials.
- *Why it works:* on $\{0,1\}$ inputs each rule computes the truth table of its connective, so $p_\phi(a) = \phi(a)$ for every Boolean $a$.
- *Size:* keep $p_\phi$ as the **unexpanded** formula, size $O(|\phi|)$. Expanding the product can create exponentially many monomials, and nobody needs it: V only ever evaluates $p_\phi$ at one point.
- *Degree:* $\deg_{x_i} p_\phi \le$ number of occurrences of $x_i$; total degree $\le |\phi|$.

**2. Choosing the field.**
1. Pick a prime $q > 2^m$, so that $0 \le \#\phi \le 2^m$ is represented faithfully mod $q$, and also $q \ge 3 \sum_i d_i$ so the error is at most $1/3$.
2. Bertrand's postulate guarantees a prime in $(N, 2N]$; V finds one with a polynomial-time primality test over $O(|\phi|)$-bit candidates.
3. Reject outright if $k > 2^m$.

**3. The sum-check protocol (version 2).**
1. $c_0 = k$. For $i = 1, \dots, m$: P sends $g_i(z)$ ($d_i + 1$ coefficients).
2. V checks $\deg g_i \le d_i$ and $g_i(0) + g_i(1) = c_{i-1}$ in $\mathbb{F}_q$; otherwise reject.
3. V sends a fresh uniform $r_i \in \mathbb{F}_q$ and sets $c_i = g_i(r_i)$.
4. After round $m$, V evaluates $p_\phi(r_1, \dots, r_m)$ from the formula and accepts iff it equals $c_m$.
- *Version 1 versus version 2:* on the slides these are the same protocol, written once as numbered steps and once as a picture of the random path. Both open with P announcing $\#\phi$, which is redundant (V only checks that it equals $k$), so the write-up above starts directly from $c_0 = k$.
- *Cost:* $m$ rounds, $O(m\,|\phi| \log q)$ bits of communication, V time polynomial in $|\phi|$.

**4. Randomized polynomial identity test.**
1. Given $p_1$ and $p_2$ as formulas of degree at most $D$, pick a prime field (or a set $S$) of size at least $2D$.
2. Draw $r$ uniformly from $S^m$ and evaluate $w(r) = p_1(r) - p_2(r)$.
3. Answer "different" if $w(r) \ne 0$ (always correct), "equal" otherwise (wrong with probability at most $D/|S| \le 1/2$).
4. Repeat $t$ times to get error at most $2^{-t}$. This places PIT in coRP; no deterministic polynomial-time algorithm is known.

**5. Template: soundness of any sum-check-style protocol.**
1. Define, for each round, what it means for the current claim to be *true*.
2. Show the initial claim is false when $w \notin A$, and that acceptance forces the final claim to be true.
3. Take the first round where a false claim turns true; show this requires the verifier's fresh randomness to hit a root of a nonzero low-degree polynomial fixed before the randomness was drawn.
4. Bound that by (degree)/(field size) and take a union bound over rounds.

## Run it

> [!lab] Sum-check protocol lab
> [Open the sum-check protocol lab](../../labs/sumcheck-protocol.html): type or pick a CNF formula on up to 4 variables, a prime $q$ and a claimed $k$. The lab shows $p_\phi$, then runs the protocol round by round with an honest prover or one of three crooked strategies (a linear patch, a constant patch, and the best possible "max-roots" patch). Step shows each polynomial, sum check and random $r_i$; "Show the truth" reveals what V cannot see. "Run 1000 trials" compares the empirical acceptance with the exact value and with the bound $\sum_i d_i / q$. A second panel is a Schwartz-Zippel playground.
> Companion app: [The wider landscape](https://computation-theory-app.vercel.app/learn?topic=beyond). All labs: [[Lab Hub]].

1. **Try** the two-clause preset ($q = 13$, $k = 3$, linear patch) and type $r$ values `5, 3`. **Predict** the claims $c_1$ and $c_2$ and the final value $p_\phi(5,3)$. **Check**: $c_1 = 12$, $c_2 = 3$, $p_\phi(5,3) = 1$, reject at the final check (Worked example 2).
2. **Try** the same preset with $r$ values `0, 7`. **Predict** whether the liar survives. **Check**: it does. The linear patch is $g_1 - s_1 = z$, whose only root is $0$; at $r_1 = 0$ the new claim $c_1 = g_1(0) = s_1(0)$ is true, and from then on the cheater can play honestly.
3. **Try** "Run 1000 trials" with the max-roots cheater on the 4-variable preset ($q = 29$, $k = 7$). **Predict** the exact acceptance $1 - (1 - 2/29)^4$ and the bound $8/29$. **Check**: about $0.249$ exact against the bound $0.276$; the observed rate is within sampling noise of $0.249$.

## Worked examples

**Worked example 1: arithmetizing $\phi = (x_1 \lor x_2) \land (\lnot x_1 \lor x_2)$ and counting.**
- Clauses: $x_1 \lor x_2 \to x_1 + x_2 - x_1x_2$; $\lnot x_1 \lor x_2 \to (1 - x_1) + x_2 - (1-x_1)x_2 = 1 - x_1 + x_1x_2$.
- $p_\phi = (x_1 + x_2 - x_1x_2)(1 - x_1 + x_1x_2) = x_1 + x_2 - x_1^2 - 2x_1x_2 + 2x_1^2x_2 + x_1x_2^2 - x_1^2x_2^2$.
- Boolean check: $p(0,0) = 0 \cdot 1 = 0$; $p(1,0) = 1 \cdot 0 = 0$; $p(0,1) = 1 \cdot 1 = 1$; $p(1,1) = 1 \cdot 1 = 1$. So $\#\phi = 2$ (exactly the assignments with $x_2 = 1$).
- Degree bounds: each variable occurs twice, so $d_1 = d_2 = 2$; indeed $\deg_{x_1} p = \deg_{x_2} p = 2$ (total degree 4 $\le |\phi|$).
- Round-1 polynomial: $s_1(z) = \#\phi(z) = p(z,0) + p(z,1) = z(1-z) + 1 = -z^2 + z + 1$, and $s_1(0) + s_1(1) = 1 + 1 = 2 = \#\phi$. Note $s_1(5) = -19$: at non-Boolean points "the number of satisfying assignments" can be negative or anything else in $\mathbb{F}_q$. It is a polynomial value, not a count.

**Worked example 2: catching a crooked prover over $\mathbb{F}_{13}$ (the animation).**
The prover claims $k = 3$. Its best simple move is to patch the true polynomial so the sum check passes.
- Round 1: true $s_1(z) = -z^2 + z + 1$ sums to 2, so P sends $g_1(z) = s_1(z) + z = -z^2 + 2z + 1$. V checks $g_1(0) + g_1(1) = 1 + 2 = 3 = c_0$ and $\deg g_1 = 2 \le 2$. Pass.
- V draws $r_1 = 5$: $c_1 = g_1(5) = -25 + 10 + 1 = -14 \equiv 12$. The truth is $s_1(5) = -19 \equiv 7$. Still a lie.
- Round 2: true $s_2(z) = p(5, z) = (5 - 4z)(-4 + 5z) = -20z^2 + 41z - 20 \equiv 6z^2 + 2z + 6$, which sums to $6 + 14 = 20 \equiv 7$. To match $c_1 = 12$ P sends $g_2 = s_2 + 5z = 6z^2 + 7z + 6$; check $6 + 19 = 25 \equiv 12$. Pass.
- V draws $r_2 = 3$: $c_2 = g_2(3) = 54 + 21 + 6 = 81 \equiv 3$.
- Final: V computes $p(5,3) = (5 + 3 - 15)(1 - 5 + 15) = (-7)(11) = -77 \equiv 1 \ne 3$. **Reject.**
- Odds for this cheater: both patches $g_i - s_i$ are multiples of $z$, so the liar survives iff $r_1 = 0$, or $r_1 \ne 0$ and $r_2 = 0$: probability $1 - (12/13)^2 = 25/169 \approx 0.148$. The theorem's bound for *every* cheater is $\sum d_i / q = 4/13 \approx 0.308$; a cheater who spends both degrees on roots reaches $1 - (11/13)^2 = 48/169 \approx 0.284$.

**Worked example 3: Schwartz-Zippel by counting, and why the field matters.**
- $w(x, y) = xy$ over $\mathbb{F}_7$ is nonzero of total degree 2. It vanishes iff $x = 0$ or $y = 0$: $7 + 7 - 1 = 13$ of the 49 points. Fraction $13/49 \approx 0.265 \le 2/7 \approx 0.286$ (total-degree form); the per-variable form gives $md/q = 2 \cdot 1/7$, the same here.
- $w(x) = (x-1)(x-2)$ over $\mathbb{F}_{11}$ has exactly 2 roots: fraction $2/11 = D/q$. The bound is tight.
- Over $\mathbb{Z}_8$, which is not a field, $w(x) = 4x$ is a nonzero degree-1 polynomial with roots $0, 2, 4, 6$: fraction $4/8$, far above $1/8$. Zero divisors break the root bound, which is why the protocol uses a **prime** modulus.

## Practice problems

**Problem 22.1 (easy).** Let $\phi = (x_1 \lor \lnot x_2) \land (x_2 \lor x_3)$. (a) Write $p_\phi$ as a product of clause polynomials. (b) Compute $\#\phi$ from the truth table and from $p_\phi$. (c) Compute $s_1(z) = \#\phi(z)$ as a polynomial and check $s_1(0) + s_1(1) = \#\phi$.

> [!example]- Solution
> (a) $x_1 \lor \lnot x_2 \to x_1 + (1 - x_2) - x_1(1 - x_2) = 1 - x_2 + x_1x_2$; $x_2 \lor x_3 \to x_2 + x_3 - x_2x_3$. So $p_\phi = (1 - x_2 + x_1x_2)(x_2 + x_3 - x_2x_3)$.
> (b) Clause 1 fails only when $x_1 = 0, x_2 = 1$; clause 2 fails only when $x_2 = x_3 = 0$. Satisfying assignments $(x_1x_2x_3)$: $001, 101, 110, 111$, so $\#\phi = 4$. Summing $p_\phi$ over $\{0,1\}^3$ gives the same 4 because $p_\phi$ is 0/1-valued there.
> (c) $s_1(z) = \sum_{x_2, x_3} p(z, x_2, x_3)$. For $x_2 = 0$: first factor $1$, second $x_3$, sum over $x_3$: $1$. For $x_2 = 1$: first factor $z$, second factor $1$, sum over $x_3$: $2z$. So $s_1(z) = 2z + 1$, and $s_1(0) + s_1(1) = 1 + 3 = 4$. Check.

**Problem 22.2 (medium).** Suppose the verifier forgot to check $\deg g_i \le d_i$. Show that a crooked prover with a false $k$ is then accepted with probability at least $1 - q^{-m}$, so the protocol is no longer sound.

> [!example]- Solution
> In round $i$ with a false claim $c_{i-1}$, let the prover send the unique polynomial $g_i$ of degree at most $q - 1$ (Lagrange interpolation through all $q$ points) with $g_i(r) = s_i(r)$ for every $r \ne 0$ and $g_i(0) = c_{i-1} - s_i(1)$. Then $g_i(0) + g_i(1) = c_{i-1}$, so the sum check passes, and $g_i \ne s_i$ only at the single point $0$. If $r_i \ne 0$, the new claim $c_i = g_i(r_i) = s_i(r_i)$ is **true**, and from then on the prover plays honestly and is accepted. If $r_i = 0$ the claim stays false and the prover repeats the trick next round. So it is rejected only when $r_1 = \cdots = r_m = 0$: $\Pr[\text{accept}] = 1 - q^{-m}$. The degree bound is what makes "two different polynomials agree on few points" usable.

**Problem 22.3 (medium).** (a) Show that if the prime $q$ satisfies $q \le 2^m$, there are formulas and false claims $k \le 2^m$ that V accepts with probability 1 when the prover simply sends the true polynomials $s_i$. (b) Why does the verifier reject $k > 2^m$ outright?

> [!example]- Solution
> (a) Take any unsatisfiable $\phi$ on $m$ variables, so $\#\phi = 0$, and $k = q \le 2^m$ (so the range check $k \le 2^m$ passes). Then $k \equiv 0 = \#\phi \pmod q$. The prover sends the true polynomials $s_i$; every check holds in $\mathbb{F}_q$ and V accepts with probability 1, although $\langle \phi, q\rangle \notin \#SAT$. The protocol checks $\#\phi \bmod q$, so it needs $q > 2^m \ge \#\phi$ and $q > k$ to make "$\equiv$" mean "$=$".
> (b) Every formula on $m$ variables has $\#\phi \le 2^m$, so $k > 2^m$ is certainly false; rejecting it also guarantees $k < q$, closing the loophole in (a) for large $k$.

**Problem 22.4 (medium-hard).** Given $n \times n$ matrices $A, B, C$ over $\mathbb{F}_q$, give an $O(n^2)$-time randomized test for $AB = C$ that never rejects a true product and accepts a false one with probability at most $1/q$. Relate it to the Schwartz-Zippel lemma.

> [!example]- Solution
> Pick $r \in \mathbb{F}_q^n$ uniformly and accept iff $A(Br) = Cr$: three matrix-vector products, $O(n^2)$ field operations. If $AB = C$ it always accepts. Otherwise $M = AB - C$ has a nonzero row $i$, and $(Mr)_i = \sum_j M_{ij} r_j$ is a nonzero polynomial of total degree 1 in $r_1, \dots, r_n$. By Schwartz-Zippel (total-degree form) it vanishes with probability at most $1/q$, and the test accepts only if it vanishes. This is Freivalds' check (1977); with $r \in \{0,1\}^n$ the same argument gives error at most $1/2$.

**Problem 22.5 (exam-hard).** Shamir's extension to TQBF arithmetizes $\forall x\, F$ as $F|_{x=0} \cdot F|_{x=1}$ and $\exists x\, F$ as $1 - (1 - F|_{x=0})(1 - F|_{x=1})$. (a) Show that on Boolean values these compute the truth value of the quantified formula. (b) Show that without further care the degree in a remaining variable can double at each quantifier, so the prover's polynomials can have exponential degree. (c) Define $L_x(F) = x\,F|_{x=1} + (1-x)\,F|_{x=0}$ and prove it agrees with $F$ whenever $x \in \{0,1\}$ and is linear in $x$. Why does inserting $L_y$ for every free variable $y$ after each quantifier fix (b)?

> [!example]- Solution
> (a) With $F|_{x=0}, F|_{x=1} \in \{0,1\}$, the product is 1 iff both are 1 (AND), and $1 - (1-a)(1-b)$ is 1 iff at least one is 1 (OR), matching $\forall$ and $\exists$ over $x \in \{0,1\}$.
> (b) If $F$ has degree $e$ in a free variable $y$, then $F|_{x=0} \cdot F|_{x=1}$ has degree up to $2e$ in $y$. With $m$ nested quantifiers above a variable this reaches $2^m \cdot e$: the prover would need to send exponentially many coefficients, and the root bound $(\text{degree})/q$ would be useless.
> (c) $L_x(F)$ at $x = 1$ is $F|_{x=1}$ and at $x = 0$ is $F|_{x=0}$, so it agrees with $F$ on Boolean $x$; and $F|_{x=0}, F|_{x=1}$ do not contain $x$, so $L_x(F)$ is linear in $x$. After each quantifier, applying $L_y$ to every free variable $y$ resets each degree to 1 without changing any value on Boolean inputs, which is all the truth of the QBF depends on. The next product then raises a degree only to 2, so every polynomial the prover sends has degree at most 2 (or the clause-size bound at the innermost level), and sum-check-style rounds, one per operator, verify the whole expression ([Shen 1992](https://doi.org/10.1145/146585.146613); Sipser §10.4).

## Self-check

1. Is #SAT known to be in NP? What would follow if it were?

> [!question]- Answer
> Not known. #SAT is coNP-hard ($\overline{SAT} \le_P \#SAT$), so #SAT $\in$ NP would give $\text{coNP} \subseteq \text{NP}$, hence $\text{NP} = \text{coNP}$, an open question believed false.

2. With the honest prover and the correct $k$, what is the probability that V accepts, and why?

> [!question]- Answer
> Exactly 1 (perfect completeness). The honest polynomials satisfy every sum check by identity (1) and the final check by identity (2), at every field point, whatever the $r_i$ are.

3. Why does the first-attempt protocol fail to show #SAT $\in$ IP, even though it is sound?

> [!question]- Answer
> It asks for every $\#\phi(a_1 \dots a_i)$ over all Boolean prefixes, $2^{m+1} - 1$ numbers in total. The verifier must run in polynomial time, so it cannot read them. Sum-check replaces the two Boolean children by one random field point per level.

4. For $\phi = (x_1 \lor x_2) \land (\lnot x_1 \lor \lnot x_2)$, is $x_1 + x_2 - 2x_1x_2$ the arithmetization $p_\phi$?

> [!question]- Answer
> No. The rules give $p_\phi = (x_1 + x_2 - x_1x_2)(1 - x_1x_2)$, which has degree 4 and differs from $x_1 + x_2 - 2x_1x_2$ (try $x_1 = x_2 = 2$: $p_\phi = 0 \cdot (-3) = 0$ versus $-4$). The two agree on all four Boolean points, which is all that XOR requires, and sum-check would work with either *as long as prover and verifier use the same one*. But "$p_\phi$" means the polynomial produced by the rules.

5. Why must the modulus be prime?

> [!question]- Answer
> The root bound ("degree $d$ means at most $d$ roots") needs a field. In $\mathbb{Z}_8$ the nonzero polynomial $4x$ has 4 roots. With a composite modulus a crooked prover could exploit zero divisors, and the soundness proof breaks.

6. A crooked prover passes every sum check in a run. Has the verifier been fooled?

> [!question]- Answer
> Not yet. A smart cheater always passes the sum checks (it patches each $g_i$). The lie is exposed at the final direct evaluation $p_\phi(r_1, \dots, r_m)$ unless some $r_i$ happened to be a root of $g_i - s_i$, which has probability at most $d_i/q$ per round.

## Exam traps

> [!trap] "If $p \ne q$ have degree $d$, then $\Pr[w(r) = 0] = d/n$ for $w = p - q$ and random $r \in \mathbb{Z}_n$."
> The slide's "$=$" should be "$\le$": $w$ has *at most* $d$ roots, possibly fewer (for example $w = x^2 + 1$ over $\mathbb{F}_7$ has none). Likewise the success probability after $k$ independent repetitions is **at least** $1 - (d/n)^k$, not equal to it. And $n$ must be prime for $\mathbb{Z}_n$ to be a field.

> [!trap] "Schwartz-Zippel holds over $\mathbb{Z}_n$ for any $n$."
> The slide states it for $\mathbb{Z}_n$; it needs a field (or at least an integral domain). Over $\mathbb{Z}_8$, $4x$ vanishes on half the points. State it as: over a field $\mathbb{F}$, sample set $S$, each variable of degree $\le d$ gives $md/|S|$; total degree $D$ gives $D/|S|$.

> [!trap] "A nonzero polynomial in $m$ variables of degree $d$ in each variable vanishes with probability at most $d/q$."
> That is the one-variable bound. With $m$ variables the per-variable form gives $md/q$ (and $xy$ over $\mathbb{F}_q$ really does vanish with probability $(2q-1)/q^2 > 1/q$).

> [!trap] "The verifier catches a lie at the first round where it is told something false."
> A crooked prover never fails a sum check if it is careful; it sends a patched $g_i$ that adds up correctly. The lie moves down the path and is caught only by the final evaluation, unless it is washed out by a lucky $r_i$.

> [!trap] "Checking the degree of $g_i$ is a formality."
> Without it, a prover can interpolate a degree-$(q-1)$ polynomial that agrees with the truth everywhere except at 0, and is rejected only if every $r_i$ is 0 (Problem 22.2).

> [!trap] "Any modulus $q > 2^m$ will do."
> It must be prime (a field) and it must exceed both $2^m$ and $k$ (Problem 22.3). It must also be large compared with $\sum_i d_i \le |\phi|$, or the soundness bound is useless. The slide's estimate $m|\phi|/2^m \le 1/m$ quietly assumes $|\phi|$ is small compared with $2^m$; a prime $q > \max(2^m, 3|\phi|)$ is safe in general.

> [!trap] "#SAT $\in$ IP shows that coNP $=$ NP" or "IP $\subseteq$ NP because the prover could write down the conversation."
> A transcript is convincing only because the verifier's coins were chosen *after* the prover committed to each $g_i$. A written transcript lets the prover pick the $r_i$ too, so it is not a certificate. In fact IP $=$ PSPACE, which is believed much larger than NP.

> [!trap] "#SAT is NP-complete."
> #SAT is coNP-hard and in PSPACE. It is not known to be in NP; the counting *function* #φ is #P-complete (Valiant 1979), a different notion from NP-completeness of a language.

## Connections

- **Back:** [[L21 Hierarchy Theorems, BPP and Interactive Proofs]] and [[Interactive Proofs]] define IP, prove $\overline{ISO} \in$ IP and state IP $=$ PSPACE; this lecture proves the first half of the hard direction.
- **Back:** [[Probabilistic Computation and BPP]] supplies one-sided versus two-sided error and amplification; sum-check has one-sided error (perfect completeness).
- **Back:** [[L14 NP and the Cook-Levin Theorem]] and [[Cook-Levin Theorem]] make SAT NP-complete, hence $\overline{SAT}$ coNP-complete, the source of the reduction to #SAT.
- **Back:** [[L19 PSPACE-Completeness]] and [[PSPACE-Completeness and TQBF]]: Shamir's theorem runs the same algebra on TQBF, the PSPACE-complete problem from that lecture.
- **Back:** [[L17 Approximation Algorithms II]] and [[Hardness of Approximation]] used the PCP theorem as a black box; this lecture shows the algebraic ideas inside it.
- **Forward:** [[Arithmetization and Sum-Check]] and [[Schwartz-Zippel Lemma]] collect the method; [[Complexity Class Zoo]] places IP $=$ PSPACE next to NP, coNP and BPP.
- **Real world:** sum-check is the core of modern *verifiable computation*: a weak client can check a powerful server's computation ([Goldwasser, Kalai and Rothblum 2015](https://doi.org/10.1145/2699436)), and many succinct proof systems build on it ([Thaler 2022](https://doi.org/10.1561/3300000030)).

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [19:46](https://www.youtube.com/watch?v=TSI3LR5WZmo&t=1186s) MIT Lecture 25, the formal definition of IP: turns the informal story into a verifier and prover model with an acceptance guarantee for the honest prover and a rejection guarantee against every crooked prover. ([[Sipser 18404 Lecture 25 - Interactive Proof Systems IP|transcript]])
- [41:45](https://www.youtube.com/watch?v=TSI3LR5WZmo&t=2505s) MIT Lecture 25, #SAT and why it is coNP-hard: defines the language of formulas paired with their exact count of satisfying assignments, introduces hardness without membership, and reduces unsatisfiability to #SAT with $k = 0$. ([[Sipser 18404 Lecture 25 - Interactive Proof Systems IP|transcript]])
- [50:40](https://www.youtube.com/watch?v=TSI3LR5WZmo&t=3040s) MIT Lecture 25, the two counting identities: splitting a count on the value of the next variable, and a fully preset formula counting as its own truth value, followed by a short check-in that uses the first one. ([[Sipser 18404 Lecture 25 - Interactive Proof Systems IP|transcript]])
- [53:13](https://www.youtube.com/watch?v=TSI3LR5WZmo&t=3193s) MIT Lecture 25, the first attempt at a #SAT protocol: the prover justifies each claimed count by the two counts below it, which catches every lie but grows into an exponential tree (Self-check 3). ([[Sipser 18404 Lecture 25 - Interactive Proof Systems IP|transcript]])
- [27:00](https://www.youtube.com/watch?v=eEXSv0jChO4&t=1620s) MIT Lecture 26, from the tree to a single path: shows why choosing a random Boolean child cannot catch a prover who keeps one chain of lies, which motivates plugging in non-Boolean field values. ([[Sipser 18404 Lecture 26 - coNP subset of IP|transcript]])
- [29:24](https://www.youtube.com/watch?v=eEXSv0jChO4&t=1764s) MIT Lecture 26, arithmetization: simulates AND, OR and NOT with field arithmetic, notes that the degree stays at most the formula length, and asks for a prime field big enough to hold every count from 0 to $2^m$. ([[Sipser 18404 Lecture 26 - coNP subset of IP|transcript]])
- [49:12](https://www.youtube.com/watch?v=eEXSv0jChO4&t=2952s) MIT Lecture 26, the core sum-check step: the prover sends the claimed one-variable polynomial by its coefficients, the verifier checks its values at 0 and 1 against the previous claim, then evaluates it at a random field element to get the next claim. ([[Sipser 18404 Lecture 26 - coNP subset of IP|transcript]])
- [1:11:53](https://www.youtube.com/watch?v=eEXSv0jChO4&t=4313s) MIT Lecture 26, soundness against a prover who lies about $k$: follows the lie down the rounds, where each false claim forces a wrong polynomial that a random point exposes with high probability, until the final direct evaluation (Exam trap on where the lie is caught). ([[Sipser 18404 Lecture 26 - coNP subset of IP|transcript]])

## Sources

- Lund, C., Fortnow, L., Karloff, H. and Nisan, N. (1992). Algebraic methods for interactive proof systems. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146605)
- Shamir, A. (1992). IP = PSPACE. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146609)
- Shen, A. (1992). IP = PSPACE: simplified proof. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146613)
- Goldwasser, S., Micali, S. and Rackoff, C. (1989). The knowledge complexity of interactive proof systems. *SIAM J. Computing* 18(1). [link](https://doi.org/10.1137/0218012)
- Babai, L. (1985). Trading group theory for randomness. STOC '85. [link](https://doi.org/10.1145/22145.22192)
- Babai, L., Fortnow, L. and Lund, C. (1991). Non-deterministic exponential time has two-prover interactive protocols. *Computational Complexity* 1(1). [link](https://doi.org/10.1007/BF01200056)
- Goldreich, O., Micali, S. and Wigderson, A. (1991). Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems. *JACM* 38(3). [link](https://doi.org/10.1145/116825.116852)
- Fortnow, L. and Sipser, M. (1988). Are there interactive protocols for co-NP languages? *Information Processing Letters* 28(5). [link](https://doi.org/10.1016/0020-0190(88)90199-8)
- Babai, L. (1990). E-mail and the unexpected power of interaction. *Proc. 5th Structure in Complexity Theory Conference*, 30-44. [link](https://doi.org/10.1109/SCT.1990.113952)
- Schwartz, J. T. (1980). Fast probabilistic algorithms for verification of polynomial identities. *JACM* 27(4). [link](https://doi.org/10.1145/322217.322225)
- Zippel, R. (1979). Probabilistic algorithms for sparse polynomials. EUROSAM '79, LNCS 72. [link](https://doi.org/10.1007/3-540-09519-5_73)
- DeMillo, R. A. and Lipton, R. J. (1978). A probabilistic remark on algebraic program testing. *Information Processing Letters* 7(4). [link](https://doi.org/10.1016/0020-0190(78)90067-4)
- Valiant, L. G. (1979). The complexity of enumeration and reliability problems. *SIAM J. Computing* 8(3). [link](https://doi.org/10.1137/0208032)
- Arora, S., Lund, C., Motwani, R., Sudan, M. and Szegedy, M. (1998). Proof verification and the hardness of approximation problems. *JACM* 45(3). [link](https://doi.org/10.1145/278298.278306)
- Arora, S. and Safra, S. (1998). Probabilistic checking of proofs: a new characterization of NP. *JACM* 45(1). [link](https://doi.org/10.1145/273865.273901)
- Goldwasser, S., Kalai, Y. T. and Rothblum, G. N. (2015). Delegating computation: interactive proofs for muggles. *JACM* 62(4). [link](https://doi.org/10.1145/2699436)
- Thaler, J. (2022). Proofs, Arguments, and Zero-Knowledge. *Foundations and Trends in Privacy and Security*. [link](https://doi.org/10.1561/3300000030)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §10.2 and §10.4. [link](https://math.mit.edu/~sipser/book.html)
- Sipser, M. (2020). 18.404J Theory of Computation, MIT OCW (source of the slides marked "Sipser OCW"). [link](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)

## Related

- [[Arithmetization and Sum-Check]]
- [[Schwartz-Zippel Lemma]]
- [[Interactive Proofs]]
- [[Probabilistic Computation and BPP]]
- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]
- [[L20 Sublinear Space and NL]]
- [[PSPACE-Completeness and TQBF]]
- [[L19 PSPACE-Completeness]]
- [[Cook-Levin Theorem]]
- [[The Class NP]]
- [[P versus NP]]
- [[Hardness of Approximation]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Final Review]]
- [[Lab Hub]]
