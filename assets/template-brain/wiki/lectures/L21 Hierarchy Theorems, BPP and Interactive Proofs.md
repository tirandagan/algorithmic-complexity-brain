---
type: "lecture"
title: "L21 Hierarchy Theorems, BPP and Interactive Proofs"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 21
sipser: "9.1, 10.2, 10.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Hierarchy Theorems]]"
  - "[[Probabilistic Computation and BPP]]"
  - "[[Interactive Proofs]]"
  - "[[Immerman-Szelepcsenyi Theorem]]"
  - "[[L20 Sublinear Space and NL]]"
  - "[[L22 Interactive Proofs and Sharp SAT]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1007/BF00299636"
  - "https://eatcs.org/index.php/godel-prize?id=383"
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.1109/FOCS.1965.11"
  - "https://doi.org/10.1145/321356.321362"
  - "https://doi.org/10.1109/SWAT.1972.29"
  - "https://doi.org/10.1137/0206006"
  - "https://doi.org/10.1016/0022-314X(80)90084-0"
  - "https://doi.org/10.1137/0206049"
  - "https://doi.org/10.4007/annals.2004.160.781"
  - "https://doi.org/10.1137/0218012"
  - "https://doi.org/10.1145/22145.22192"
  - "https://doi.org/10.1145/12130.12137"
  - "https://doi.org/10.1145/116825.116852"
  - "https://doi.org/10.1145/146585.146605"
  - "https://doi.org/10.1145/146585.146609"
  - "https://math.mit.edu/~sipser/book.html"
  - "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=hierarchy-thm"
  - "https://computation-theory-app.vercel.app/learn?topic=beyond"
---

# L21 Hierarchy Theorems, BPP and Interactive Proofs

**More resources buy strictly more power, and coins plus conversation buy a new kind of proof.** The hierarchy theorems use Cantor's diagonal argument, with a ruler and a stopwatch attached, to prove that asymptotically more space (or more time, by more than a logarithmic factor) decides strictly more languages; this gives the first unconditional separations, $\mathrm{NL} \subsetneq \mathrm{PSPACE}$ and $\mathrm{P} \subsetneq \mathrm{EXPTIME}$. Then the lecture lets the machine flip coins: BPP is polynomial time with error at most $1/3$, and majority voting drives that error below $2^{-p(n)}$ for any polynomial $p$. Finally a coin-flipping verifier talks to an all-powerful prover, and graph non-isomorphism, which has no known short certificate, gets a two-round interactive proof; in fact $\mathrm{IP} = \mathrm{PSPACE}$.

> [!abstract] At a glance
> - Recap and finish of $\mathrm{NL} = \mathrm{coNL}$: inductive counting computes $c_d = |R_d|$ layer by layer and certifies $t \notin R_m$ (full story in [[L20 Sublinear Space and NL]]).
> - Space hierarchy theorem: the diagonalizer $D$, its three fixes (padding $\langle M\rangle 10^k$, the $2^{f(n)}$ step cutoff, space constructibility), and the corollaries $\mathrm{NL} \subsetneq \mathrm{PSPACE} \subsetneq \mathrm{EXPSPACE}$.
> - Time hierarchy theorem with its $\log f(n)$ gap, and $\mathrm{P} \subsetneq \mathrm{EXPTIME}$.
> - Probabilistic Turing machines, error probability, BPP, the amplification lemma with the calculation, and NP versus BPP computation trees.
> - Provers and verifiers, ISO and $\overline{ISO}$, the IP model (honest $P$, crooked $\tilde P$, thresholds $2/3$ and $1/3$), $\overline{ISO} \in \mathrm{IP}$, and the statement $\mathrm{IP} = \mathrm{PSPACE}$.
> - Sipser: §8.6 (Theorem 8.27, recap), §9.1 (Definitions 9.1, 9.8, Theorems 9.3, 9.10), §10.2 (Definition 10.4, Lemma 10.5), §10.4. The slides on PTMs, BPP and IP carry the "Sipser OCW" mark (MIT OCW deck).
> - Builds on: [[L20 Sublinear Space and NL]], [[L18 Space Complexity]], [[Savitch's Theorem]], [[Diagonalization and the Halting Problem]], [[The Class NP]].
> - Unlocks: [[L22 Interactive Proofs and Sharp SAT]], [[Hierarchy Theorems]], [[Probabilistic Computation and BPP]], [[Interactive Proofs]], [[Complexity Class Zoo]], [[Final Review]].

## The story

In 1965 **Juris Hartmanis** and **Richard Stearns**, at the General Electric Research Laboratory in Schenectady, published ["On the computational complexity of algorithms"](https://doi.org/10.1090/S0002-9947-1965-0170805-7). The paper gave the field its name, defined classes of sequences computable within a time bound, and proved the first hierarchy theorem: with enough extra time a Turing machine can compute strictly more. The proof is Cantor's diagonal argument from [[L10 Undecidability and Reductions]] with a stopwatch attached. Their original gap was quadratic; the next year [Hennie and Stearns 1966](https://doi.org/10.1145/321356.321362) showed that two tapes can simulate any number of tapes with only a logarithmic slowdown, which brought the gap for multitape machines down to the $\log f(n)$ factor of today's time hierarchy theorem. (In Sipser's single-tape version the same log comes from dragging a step counter along, as you will see below.) In the same year, with Philip Lewis, Stearns and Hartmanis proved the space version in ["Hierarchies of memory limited computations"](https://doi.org/10.1109/FOCS.1965.11), where the read-only input tape and sublinear space first appear. Hartmanis and Stearns received the 1993 Turing Award for founding computational complexity.

The hierarchy theorems turned "harder" into a theorem rather than a feeling. [Meyer and Stockmeyer 1972](https://doi.org/10.1109/SWAT.1972.29) used the space hierarchy to show that deciding equivalence of regular expressions extended with a squaring operator needs exponential space, one of the first natural problems *proved* intractable (Sipser's $EQ_{REX\uparrow}$, with exponentiation, is the same idea). In 1988, [Immerman 1988](https://doi.org/10.1137/0217058) and [Szelepcsényi 1988](https://doi.org/10.1007/BF00299636) independently showed that nondeterministic space is closed under complement, sharing the [1995 Gödel Prize](https://eatcs.org/index.php/godel-prize?id=383); this lecture finishes their proof.

Randomness entered through number theory. [Solovay and Strassen 1977](https://doi.org/10.1137/0206006) and [Rabin 1980](https://doi.org/10.1016/0022-314X(80)90084-0) gave fast primality tests that flip coins and are wrong with tiny probability. **John Gill** made such algorithms into a theory: ["Computational complexity of probabilistic Turing machines"](https://doi.org/10.1137/0206049) (1977) defined probabilistic machines and the classes now called BPP and RP. Primality stayed the showcase of randomized computation until [Agrawal, Kayal and Saxena 2004](https://doi.org/10.4007/annals.2004.160.781) put PRIMES in P, and most researchers now conjecture that $\mathrm{P} = \mathrm{BPP}$.

Interaction came from cryptography. **Shafi Goldwasser, Silvio Micali and Charles Rackoff** (STOC 1985; [journal version 1989](https://doi.org/10.1137/0218012)) asked how much *knowledge* a proof must reveal, and defined interactive proofs and zero knowledge. In the same STOC, **László Babai** introduced [Arthur-Merlin games](https://doi.org/10.1145/22145.22192), where the verifier's coins are public; [Goldwasser and Sipser 1986](https://doi.org/10.1145/12130.12137) proved that private coins add no power. The graph non-isomorphism protocol you will see is due to [Goldreich, Micali and Wigderson](https://doi.org/10.1145/116825.116852). In late 1989 [Lund, Fortnow, Karloff and Nisan](https://doi.org/10.1145/146585.146605) showed that every coNP language has an interactive proof, and within weeks [Shamir](https://doi.org/10.1145/146585.146609) proved $\mathrm{IP} = \mathrm{PSPACE}$. Lecture [[L22 Interactive Proofs and Sharp SAT]] tells that part.

> [!story] The professor and the students
> The IP slides (Sipser OCW) explain the model with a classroom. The professor wants to know whether two graphs are isomorphic and hands the job to the students, but "he doesn't trust their answer. He must be convinced." A claimed isomorphism is easy to check. A claimed *non*-isomorphism is not, so the professor secretly picks one graph, scrambles it, and asks the students which one it was. If they keep getting it right, over and over, he is convinced.

## Picture it

![[L21-hierarchy-diagonal.svg]]
*Notice that $D$ never needs to know which machines are "small": it simulates every $M$ on infinitely many padded copies $\langle M\rangle 10^k$, and once $k$ is large, $M$'s space fits inside the $f(n)$ marked cells and $D$ answers the opposite.*

![[L21-iso-protocol-anim.svg]]
*Watch the prover's panel. When $G \not\cong H$, $K$ is isomorphic to exactly one input graph, so the prover always knows. When $G \cong H$, $K$ is isomorphic to both, its distribution does not depend on the coin, and the prover is reduced to guessing: caught with probability $3/4$ over two rounds.*

```mermaid
flowchart TD
  W["D on input w, n = |w|"] --> F["compute f(n), mark off f(n) cells"]
  F --> C{"w = ⟨M⟩10^k for some TM M?"}
  C -->|"no"| R1["reject"]
  C -->|"yes"| S["simulate M on w inside the marked cells, counting steps"]
  S -->|"needs more than f(n) cells"| R2["reject"]
  S -->|"more than 2^f(n) steps"| R3["reject"]
  S -->|"M accepts"| R4["reject"]
  S -->|"M rejects"| A["accept"]
```
*The space diagonalizer as a flowchart. Every exit is a halt, so $D$ is a decider, and every branch stays inside $O(f(n))$ cells.*

```mermaid
flowchart LR
  L["L"] --> NL["NL = coNL"]
  NL --> P["P"]
  P --> RP["RP"]
  RP --> BPP["BPP"]
  RP --> NP["NP"]
  NP --> IP["IP = PSPACE"]
  BPP --> IP
  IP --> EXP["EXPTIME"]
  NL -.->|"strict, space hierarchy"| IP
  P -.->|"strict, time hierarchy"| EXP
```
*Solid arrows are inclusions. Dotted arrows are proved strict. Every other solid arrow might be an equality; whether $\mathrm{NP} \subseteq \mathrm{BPP}$ or $\mathrm{BPP} \subseteq \mathrm{NP}$ is open.*

## Core ideas

### Finishing NL = coNL (recap of [[Immerman-Szelepcsenyi Theorem]])

> [!definition] Definition (lecture; Sipser §8.6): An NTM computes a function
> NTM $M$ computes $f:\Sigma^* \to \Sigma^*$ if, for every $w$, (1) every branch of $M$ on $w$ either halts with $f(w)$ on its tape or rejects, and (2) at least one branch does not reject. Branches may die, but no surviving branch may output a wrong value.

> [!theorem] Theorem 8.27 (Sipser): NL = coNL (Immerman 1988, Szelepcsényi 1988)
> $\overline{PATH} \in \mathrm{NL}$, hence $\mathrm{NL} = \mathrm{coNL}$. More generally $\mathrm{NSPACE}(s(n)) = \mathrm{coNSPACE}(s(n))$ for every $s(n) \ge \log n$.

> [!proof]- Proof sketch (inductive counting)
> Let $G$ have $m$ nodes, $R_d = \{u : \text{a path } s \leadsto u \text{ of length} \le d\}$ and $c_d = |R_d|$, so $c_0 = 1$ and $R_m = R$.
> *Counting certifies non-membership.* Given $c_d$, a branch can decide "$v \in R_{d+1}$?" without error: set $k \leftarrow 0$; for each node $u$, either skip it or guess a path $s \leadsto u$ of length $\le d$ (reject the branch if the guess fails) and set $k \leftarrow k+1$, noting whether $u = v$ or $(u, v) \in E$. At the end, if $k \ne c_d$ reject the branch. A surviving branch has found *all* of $R_d$, so its answer is correct.
> *Counting the next layer.* Running that test for every $v$ and counting the YES answers computes $c_{d+1}$ from $c_d$. Iterate from $c_0 = 1$ to $c_m$.
> *Finish.* With $c_m$ in hand, re-find all $c_m$ reachable nodes as above; if none is $t$, accept. A branch cannot lie by skipping a reachable node (then $k < c_m$) or by inventing one (it must exhibit a path).
> *Space.* Only $d, u, v, k, c_d, c_{d+1}$ and the current node and step count of one guessed path: $O(\log m)$ bits.
> *Closing.* $PATH$ is NL-complete under $\le_L$ and NL is closed under $\le_L$, so $A \in \mathrm{coNL}$ gives $\overline{A} \le_L PATH$, hence $A \le_L \overline{PATH} \in \mathrm{NL}$.[^succ]

### The hierarchy theorems

> [!definition] Definition 9.1 (Sipser): Space constructible
> A function $f:\mathbb{N}\to\mathbb{N}$ with $f(n) = \Omega(\log n)$ is **space constructible** if the map $1^n \mapsto$ (binary representation of $f(n)$) is computable in space $O(f(n))$. Examples: $\log n$, $\log^2 n$, $n$, $n\log n$, $n^2$, $2^n$. Notation: $\mathrm{SPACE}(o(f(n)))$ is the class of languages decided by some TM in space $o(f(n))$.

> [!theorem] Theorem 9.3 (Sipser): Space hierarchy theorem
> For any space constructible $f$, there is a language $A$ decidable in $O(f(n))$ space but not in $o(f(n))$ space. Equivalently $\mathrm{SPACE}(o(f(n))) \subsetneq \mathrm{SPACE}(f(n))$.

> [!proof]- Proof sketch
> $D$ = "On input $w$, $n = |w|$: (1) compute $f(n)$ (space constructibility) and mark off $f(n)$ cells; if a later stage needs more, reject. (2) If $w$ is not $\langle M\rangle 10^k$ for some TM $M$, reject. (3) Simulate $M$ on $w$, counting steps; if the count exceeds $2^{f(n)}$, reject. (4) If $M$ accepts, reject; if $M$ rejects, accept." Let $A = L(D)$. $D$ uses $O(f(n))$ space (the counter needs $f(n)$ bits), so $A \in \mathrm{SPACE}(f(n))$.
> Suppose $M$ decides $A$ in space $g(n) = o(f(n))$. $D$ simulates $M$ with a constant-factor overhead $c$ (it depends on $M$'s alphabet), so for large $n$, $c\,g(n) < f(n)$ and the simulation fits. **Fix 1:** because $D$ tests $M$ on *every* $\langle M\rangle 10^k$, some input is long enough. **Fix 2:** $M$ is a decider using $o(f(n))$ space, so it halts within its number of configurations, which for large $n$ is below the cutoff;[^cutoff] the cutoff only matters for inputs whose $M$ would loop, and it guarantees $D$ always halts. **Fix 3:** space constructibility lets $D$ mark off $f(n)$ cells within $O(f(n))$ space. On such a long input $D$ does the opposite of $M$, so $L(M) \ne A$: contradiction.

> [!theorem] Corollaries (Sipser §9.1): strict space ladders
> (a) If $f(n) = o(g(n))$ and $g$ is space constructible, then $\mathrm{SPACE}(f(n)) \subsetneq \mathrm{SPACE}(g(n))$.
> (b) $\mathrm{SPACE}(n^{\epsilon_1}) \subsetneq \mathrm{SPACE}(n^{\epsilon_2})$ for $0 \le \epsilon_1 < \epsilon_2$.
> (c) $\mathrm{NL} \subsetneq \mathrm{PSPACE}$, so in particular $\mathrm{L} \ne \mathrm{PSPACE}$.
> (d) $\mathrm{PSPACE} \subsetneq \mathrm{EXPSPACE}$.

> [!proof]- Proof sketch
> (a) Theorem 9.3 for $g$ gives $A \in \mathrm{SPACE}(g) \setminus \mathrm{SPACE}(o(g)) \subseteq \mathrm{SPACE}(g) \setminus \mathrm{SPACE}(f)$. (b) Pick a rational $\epsilon$ in between; $n^{\epsilon}$ is space constructible. (c) Savitch: $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$; by (a) $\mathrm{SPACE}(\log^2 n) \subsetneq \mathrm{SPACE}(n) \subseteq \mathrm{PSPACE}$. (d) Theorem 9.3 with $f(n) = 2^n$ gives $A \in \mathrm{SPACE}(2^n) \subseteq \mathrm{EXPSPACE}$ with $A \notin \mathrm{SPACE}(o(2^n))$. Every $n^k = o(2^n)$, so $\mathrm{PSPACE} \subseteq \mathrm{SPACE}(o(2^n))$ and $A \notin \mathrm{PSPACE}$.

> [!definition] Definition 9.8 (Sipser): Time constructible
> A function $t:\mathbb{N}\to\mathbb{N}$ with $t(n) = \Omega(n\log n)$ is **time constructible** if $1^n \mapsto$ (binary representation of $t(n)$) is computable in time $O(t(n))$. Examples: $n\log n$, $n\sqrt n$, $n^2$, $2^n$.

> [!theorem] Theorem 9.10 (Sipser): Time hierarchy theorem
> For any time constructible $t$, there is a language $A$ decidable in $O(t(n))$ time but not in $o\big(t(n)/\log t(n)\big)$ time.

> [!proof]- Proof sketch
> $D$ = "On input $w$, $n = |w|$: (1) compute $t(n)$ and store $\lceil t(n)/\log t(n)\rceil$ in a binary counter; decrement it before every simulated step and reject if it reaches 0. (2) If $w$ is not $\langle M\rangle 10^k$, reject. (3) Simulate $M$ on $w$. (4) If $M$ accepts, reject; if $M$ rejects, accept." $D$ is a single-tape machine, so it keeps $M$'s current state, $M$'s transition table and the counter on extra tracks **next to the head** and drags them along. Moving a counter of $\log t(n)$ bits costs $O(\log t(n))$ per simulated step, so $D$ runs in $O\big(\tfrac{t(n)}{\log t(n)} \cdot \log t(n)\big) = O(t(n))$ time. If $M$ decided $A$ in time $g(n) = o(t(n)/\log t(n))$, then on a long enough $\langle M\rangle 10^k$ the simulation finishes before the counter runs out and $D$ disagrees with $M$. The $\log$ in the statement is the price of the bookkeeping, not of the diagonal argument.

> [!theorem] Corollaries (Sipser §9.1): strict time ladders
> (a) If $f(n) = o\big(g(n)/\log g(n)\big)$ and $g$ is time constructible, then $\mathrm{TIME}(f(n)) \subsetneq \mathrm{TIME}(g(n))$.
> (b) $\mathrm{TIME}(n^{\epsilon_1}) \subsetneq \mathrm{TIME}(n^{\epsilon_2})$ for $1 \le \epsilon_1 < \epsilon_2$.
> (c) $\mathrm{P} \subsetneq \mathrm{EXPTIME}$.

> [!proof]- Proof sketch
> (a) as in the space case. (b) $n^{\epsilon_1} = o(n^{\epsilon}/\log n^{\epsilon})$ for any rational $\epsilon_1 < \epsilon < \epsilon_2$. (c) Theorem 9.10 with $t(n) = 2^n$ gives $A \in \mathrm{TIME}(2^n) \subseteq \mathrm{EXPTIME}$ with $A$ not decidable in time $o(2^n/n)$. Every $n^k = o(2^n/n)$, so $A \notin \mathrm{P}$.

> [!theorem] Consequence (Sipser §9.1): EXPSPACE-complete problems are intractable
> $B$ is **EXPSPACE-complete** if $B \in \mathrm{EXPSPACE}$ and $A \le_p B$ for every $A \in \mathrm{EXPSPACE}$; example: $EQ_{REX\uparrow}$, equivalence of regular expressions with exponentiation ([Meyer and Stockmeyer 1972](https://doi.org/10.1109/SWAT.1972.29)). Every such $B$ satisfies $B \notin \mathrm{PSPACE}$, hence $B \notin \mathrm{P}$.

> [!proof]- Proof sketch
> If $B \in \mathrm{PSPACE}$, every $A \in \mathrm{EXPSPACE}$ satisfies $A \le_p B$, and PSPACE is closed under $\le_p$, so $\mathrm{EXPSPACE} \subseteq \mathrm{PSPACE}$, contradicting Corollary (d). Unlike NP-completeness, this is an unconditional lower bound.

### Probabilistic computation

> [!definition] Definition (Sipser §10.2): Probabilistic Turing machine and error
> A **probabilistic TM** (PTM) is an NTM in which every step has one or two legal moves; a two-way step is a fair **coin flip**. A branch $b$ with $k$ coin flips has $\Pr[b] = 2^{-k}$, $\Pr[M \text{ accepts } w] = \sum_{b \text{ accepts}} \Pr[b]$ and $\Pr[M \text{ rejects } w] = 1 - \Pr[M \text{ accepts } w]$. $M$ decides $A$ **with error probability** $\epsilon$ if for every $w$: $w \in A \Rightarrow \Pr[M \text{ rejects } w] \le \epsilon$, and $w \notin A \Rightarrow \Pr[M \text{ accepts } w] \le \epsilon$.

> [!definition] Definition 10.4 (Sipser): BPP
> $\mathrm{BPP} = \{A : \text{some polynomial-time PTM decides } A \text{ with error probability } 1/3\}$. Error is **two-sided**: the machine may wrongly accept and wrongly reject.

> [!theorem] Lemma 10.5 (Sipser): Amplification
> Let $0 < \epsilon < 1/2$ be a constant. For every polynomial $p(n)$, a polynomial-time PTM $M_1$ with error $\epsilon$ has an equivalent polynomial-time PTM $M_2$ with error at most $2^{-p(n)}$.[^amp]

> [!proof]- Proof sketch (the calculation)
> $M_2$ runs $M_1$ independently $k$ times (take $k$ even, $k = 2j$) and outputs the majority, counting a tie as wrong. Fix $w$; let $\epsilon_w \le \epsilon$ be $M_1$'s actual error on $w$, and take a sequence $S$ of results with $c$ correct and $x$ wrong, $c + x = k$. $M_2$ errs only if $x \ge c$, i.e. $x \ge j$. Since $\epsilon_w < 1 - \epsilon_w$ and $t(1-t)$ increases on $[0, 1/2]$,
> $$\Pr[S] = \epsilon_w^{x}(1-\epsilon_w)^{c} \le \big(\epsilon_w(1-\epsilon_w)\big)^{j} \le \big(\epsilon(1-\epsilon)\big)^{j}.$$
> There are at most $2^k$ sequences, so
> $$\Pr[M_2 \text{ errs}] \le 2^{2j}\big(\epsilon(1-\epsilon)\big)^{j} = \big(4\epsilon(1-\epsilon)\big)^{k/2}.$$
> Because $\epsilon \ne 1/2$, $4\epsilon(1-\epsilon) < 1$. Choosing $k \ge 2p(n)/\log_2\frac{1}{4\epsilon(1-\epsilon)}$, which is $O(p(n))$, makes the error at most $2^{-p(n)}$; $M_2$ still runs in polynomial time.

> [!definition] Definition (Sipser §10.2): RP and coRP (one-sided error)
> $A \in \mathrm{RP}$ if a polynomial-time PTM accepts every $w \in A$ with probability $\ge 1/2$ and accepts no $w \notin A$. $\mathrm{coRP} = \{\overline{A} : A \in \mathrm{RP}\}$. Repetition with "accept if any run accepts" amplifies one-sided error: $k$ runs leave error $\le 2^{-k}$.

> [!theorem] Known inclusions and an open question
> $\mathrm{P} \subseteq \mathrm{RP} \subseteq \mathrm{BPP} \subseteq \mathrm{PSPACE}$, $\mathrm{RP} \subseteq \mathrm{NP}$, and BPP is closed under complement. Whether $\mathrm{NP} \subseteq \mathrm{BPP}$, $\mathrm{BPP} \subseteq \mathrm{NP}$ or $\mathrm{P} = \mathrm{BPP}$ is **open**.

> [!proof]- Proof sketch
> $\mathrm{P} \subseteq \mathrm{RP}$: ignore the coins. $\mathrm{RP} \subseteq \mathrm{BPP}$: two runs, accept if either accepts, gives error $\le 1/4$. $\mathrm{RP} \subseteq \mathrm{NP}$: an accepting coin sequence is a certificate (it exists iff $w \in A$). $\mathrm{BPP} \subseteq \mathrm{PSPACE}$: all branches have length $\le p(n)$, so enumerate the $2^{p(n)}$ coin strings one at a time in the same space, count accepting ones in a $p(n)$-bit counter, and compare with $2^{p(n)}/2$. Complement: swap accept and reject.

The NP and BPP computation-tree slide is the picture to remember. For NP, $w \in A$ means **at least one** accepting branch, and $w \notin A$ means **none**: a needle in an exponential haystack. For BPP, $w \in A$ means **most** branches accept and $w \notin A$ means **most** reject: a poll you can sample. Nothing about a single accepting needle makes it likely to be hit by random sampling, which is why $\mathrm{NP} \subseteq \mathrm{BPP}$ is not expected.

### Interactive proofs

> [!definition] Definition (Sipser §10.4): Graph isomorphism
> Undirected graphs $G$ and $H$ are **isomorphic**, $G \cong H$, if some bijection $\pi$ of the nodes maps edges to edges and non-edges to non-edges. $ISO = \{\langle G, H\rangle : G \cong H\}$. $ISO \in \mathrm{NP}$ (the certificate is $\pi$). Unknown: whether $ISO \in \mathrm{P}$, whether $ISO$ is NP-complete, whether $\overline{ISO} \in \mathrm{NP}$.

> [!definition] Definition (Sipser §10.4): Interactive proof systems and IP
> The **verifier** $V$ is a probabilistic polynomial-time machine; the **prover** $P$ has unlimited computational power. Both read the input $w$; they exchange polynomially many messages of polynomial length; then $V$ accepts or rejects. $\Pr[(V \leftrightarrow P) \text{ accepts } w]$ is over $V$'s coins. $A \in \mathrm{IP}$ if there are $V$ and an honest $P$ with
> - **completeness:** $w \in A \Rightarrow \Pr[(V \leftrightarrow P) \text{ accepts } w] \ge 2/3$;
> - **soundness:** $w \notin A \Rightarrow$ for **every** prover $\tilde P$, $\Pr[(V \leftrightarrow \tilde P) \text{ accepts } w] \le 1/3$.
>
> $\tilde P$ is the "crooked" prover trying to make $V$ accept a false claim. Repeating the protocol and taking the majority amplifies $2/3$ and $1/3$ to $1 - 2^{-p(n)}$ and $2^{-p(n)}$, as in Lemma 10.5.

> [!theorem] Theorem (Sipser §10.4): $\overline{ISO} \in \mathrm{IP}$
> The following protocol on input $\langle G, H\rangle$ (same number of nodes) shows it. Repeat twice: $V$ secretly picks $X \in \{G, H\}$ by a fair coin, applies a uniformly random permutation to get $K$, and sends $K$; $P$ replies "$G$" or "$H$". $V$ accepts iff $P$ named $X$ both times.

> [!proof]- Proof sketch
> *Completeness.* If $G \not\cong H$, $K$ is isomorphic to exactly one of them. The unbounded prover finds out which and is always right: $\Pr = 1 \ge 2/3$.
> *Soundness.* If $G \cong H$, then $\pi(G)$ for a uniform $\pi$ is a uniformly random member of the common isomorphism class, and so is $\pi(H)$. So the distribution of $K$ is the same for both coin values: $K$ is independent of the coin. Any $\tilde P$, however it computes its answer, is right with probability exactly $1/2$ per round, and the two rounds use independent coins: $\Pr = 1/4 \le 1/3$.
> *Efficiency.* $V$ needs polynomially many coins to pick a random permutation and polynomial time to apply it; the prover's work is not charged.

> [!theorem] Theorem (easy inclusions, Sipser §10.4)
> $\mathrm{NP} \subseteq \mathrm{IP}$, $\mathrm{BPP} \subseteq \mathrm{IP}$ and $\mathrm{IP} \subseteq \mathrm{PSPACE}$.

> [!proof]- Proof sketch
> NP: the prover sends a certificate and $V$ checks it deterministically (error 0). BPP: $V$ ignores the prover. $\mathrm{IP} \subseteq \mathrm{PSPACE}$: for fixed $w$ and $V$, the prover maximizing acceptance can be computed by a recursion over all possible message histories and $V$'s coin strings; each level stores one polynomial-length message, the depth is polynomial, and every acceptance probability is a fraction with denominator $2^{\mathrm{poly}(n)}$, so it fits in polynomially many bits. A PSPACE machine therefore computes $\max_{P}\Pr[(V \leftrightarrow P) \text{ accepts } w]$ and compares it with $1/2$.

> [!theorem] Theorem (Sipser §10.4): $\mathrm{IP} = \mathrm{PSPACE}$ (Shamir 1992)
> Every language decidable in polynomial space has an interactive proof, and conversely.

> [!proof]- Proof outline (completed in L22)
> $\mathrm{IP} \subseteq \mathrm{PSPACE}$ is the previous theorem. For $\mathrm{PSPACE} \subseteq \mathrm{IP}$ it suffices to give an interactive proof for the PSPACE-complete TQBF (IP is closed under $\le_p$: the verifier applies the reduction first). The lecture proves the weaker $\mathrm{coNP} \subseteq \mathrm{IP}$ next time: arithmetize a formula into a polynomial over a finite field and let the verifier check the prover's claimed number of satisfying assignments one variable at a time, at random field points ([[Arithmetization and Sum-Check]], [[Schwartz-Zippel Lemma]]). Shamir's extra idea handles the quantifiers of TQBF.

## Constructions step by step

**1. Inductive counting in $O(\log n)$ space (compact recap).**
1. $c_0 \leftarrow 1$.
2. For $d = 0, 1, \dots, m-1$: $c_{d+1} \leftarrow 0$; for each node $v$, run the "is $v \in R_{d+1}$" test from the proof above (guess-and-verify all of $R_d$, reject the branch if fewer than $c_d$ nodes are found) and increment $c_{d+1}$ on YES.
3. Re-find all $c_m$ reachable nodes; reject the branch if fewer are found; accept iff none equals $t$.
- *Why it works:* each surviving branch has verified a path to every node it counted and has counted exactly the right number, so it has seen all of $R_d$.
- *Cost:* $O(\log m)$ space, polynomially many steps per branch. Full walkthrough: [[L20 Sublinear Space and NL]].

**2. The diagonalizers $D$ (Theorems 9.3 and 9.10).**
1. Compute the bound in its own budget: mark off $f(n)$ cells (space), or load a counter with $\lceil t(n)/\log t(n)\rceil$ (time).
2. Parse $w$ as $\langle M\rangle 1 0^k$; reject if impossible.
3. Simulate $M$ on $w$: in the marked cells with an $f(n)$-bit step counter (space), or with $M$'s state, table and the counter on tracks beside the head, decrementing per step (time).
4. Output the opposite of $M$; reject on overflow or timeout.
- *Why it works:* each small $M$ is run on infinitely many inputs, so on some long one the simulation completes and $D$ disagrees with $M$.
- *Cost:* $O(f(n))$ space; or $O(\log t(n))$ per simulated step, $O(t(n))$ time in total.

**3. Amplifying a BPP machine.**
1. Given $\epsilon < 1/2$ and target error $2^{-p(n)}$, set $k = 2\left\lceil p(n)/\log_2\frac{1}{4\epsilon(1-\epsilon)} \right\rceil$.
2. Run $M_1$ $k$ times with fresh coins; output the majority (tie: reject, it counts as an error in the bound).
- *Why it works:* Lemma 10.5's bound $(4\epsilon(1-\epsilon))^{k/2} \le 2^{-p(n)}$.
- *Cost:* $k = O(p(n))$ runs, so polynomial time.

**4. The $\overline{ISO}$ protocol.**
1. $V$: flip $b \in \{G, H\}$; pick a uniform permutation $\pi$; send $K = \pi(X_b)$.
2. $P$: answer the graph to which $K$ is isomorphic.
3. Repeat $r$ times with fresh coins; accept iff all answers are right.
- *Why it works:* completeness 1, soundness $2^{-r}$ (secret coin, uniform $\pi$).
- *Cost:* $O(r \cdot n^2)$ verifier time; $r = 2$ already meets $1/3$.

**5. Template: separating two classes with a hierarchy theorem.**
1. Sandwich: find a constructible $g$ with $\mathcal{C}_1 \subseteq \mathrm{SPACE}(o(g))$ and $\mathrm{SPACE}(g) \subseteq \mathcal{C}_2$ (for time: $\mathcal{C}_1 \subseteq \mathrm{TIME}(o(g/\log g))$ and $\mathrm{TIME}(g) \subseteq \mathcal{C}_2$).
2. The hierarchy theorem gives $A \in \mathcal{C}_2 \setminus \mathcal{C}_1$; with $\mathcal{C}_1 \subseteq \mathcal{C}_2$ this is $\mathcal{C}_1 \subsetneq \mathcal{C}_2$.
3. Savitch is often the first sandwich step for nondeterministic classes ($\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$).

## Run it

> [!lab] BPP and IP arena
> [Open the BPP and IP arena](../../labs/bpp-ip-arena.html). **Amplification tab:** choose a per-run error $\epsilon$ (decimal or a fraction like 1/3) and a number of runs $k$; the lab shows the exact majority-vote error from the binomial distribution (as an exact fraction for small $k$), Sipser's counting bound $(4\epsilon(1-\epsilon))^{k/2}$, the Chernoff bound $e^{-2k(1/2-\epsilon)^2}$, and the empirical error of simulated votes, with the error region shaded on the distribution. **Protocol tab:** pick a graph pair (isomorphic or not), play the prover yourself or watch an all-powerful or a cheating prover, and compare the acceptance rate over many protocols with the prediction $1$ or $2^{-r}$.
> Companion app: [The hierarchy theorems](https://computation-theory-app.vercel.app/learn?topic=hierarchy-thm) · [The wider landscape](https://computation-theory-app.vercel.app/learn?topic=beyond). All labs: [[Lab Hub]].

1. **Try** $\epsilon = 1/3$, $k = 3$. **Predict** the exact majority error before looking. **Check**: $3 \cdot (1/3)^2 (2/3) + (1/3)^3 = 7/27 \approx 0.259$, already below $1/3$.
2. **Try** keeping $\epsilon = 1/3$ and raising $k$ until the exact error is at most $0.01$. **Predict** whether you need more or fewer runs than Sipser's bound suggests ($k = 79$). **Check**: $k = 47$ suffices; the counting bound is safe but loose, and the Chernoff bound is looser still ($k = 83$).
3. **Try** the pentagon versus pentagram pair with $r = 2$ and the all-powerful prover, then Play three times. **Predict** the acceptance rate. **Check**: about $0.25$, the same as the "always G" cheater, because the pentagram *is* a pentagon. Switch to Path P4 versus star and the rate jumps to exactly $1$.

## Worked examples

**Worked example 1: amplification by hand.**
Take $\epsilon = 1/3$ and odd $k$ (no ties). $M_2$ errs iff at least $\lceil k/2 \rceil$ runs err.
- $k = 3$: $\binom32 (1/3)^2(2/3) + \binom33 (1/3)^3 = 6/27 + 1/27 = 7/27 \approx 0.259$.
- $k = 5$: $\big[\binom53 \cdot 4 + \binom54 \cdot 2 + \binom55\big]/3^5 = (40 + 10 + 1)/243 = 51/243 = 17/81 \approx 0.210$.
- Target $2^{-20}$: the bound $(4 \cdot \tfrac13 \cdot \tfrac23)^{k/2} = (8/9)^{k/2} \le 2^{-20}$ needs $k \ge 40/\log_2(9/8) \approx 235.4$, so $k = 237$ (odd). The exact binomial tail reaches $2^{-20}$ already at $k = 193$. Either way, about 200 runs push the error below one in a million, and doubling the runs squares the bound.
- At $\epsilon = 1/2$ every $k$ gives exactly $1/2$ for odd $k$: there is nothing to amplify.

**Worked example 2: the $\overline{ISO}$ protocol on concrete graphs.**
- *Non-isomorphic, same degrees.* $G = C_6$ (a hexagon) and $H = 2K_3$ (two disjoint triangles). Both have 6 nodes, 6 edges and all degrees 2, so cheap invariants do not separate them, but $C_6$ is connected and $2K_3$ is not. Whatever relabeling $K$ the verifier sends, the prover checks whether $K$ is connected and answers correctly every time: acceptance 1.
- *Isomorphic.* $G$ = the pentagon with edges $01, 12, 23, 34, 40$ and $H$ = the pentagram with edges $02, 24, 41, 13, 30$. The pentagram is the cycle $0\,2\,4\,1\,3$, so $\pi = (0 \mapsto 0, 1 \mapsto 2, 2 \mapsto 4, 3 \mapsto 1, 4 \mapsto 3)$ maps $G$ onto $H$: $01 \mapsto 02$, $12 \mapsto 24$, $23 \mapsto 41$, $34 \mapsto 13$, $40 \mapsto 30$. Every $K$ the verifier sends is a 5-cycle, consistent with both coins. Whatever rule the prover uses, it is right with probability $1/2$ in each round, so two rounds accept with probability $1/4$.

**Worked example 3: what the time hierarchy can and cannot separate.**
- $\mathrm{TIME}(n\log n) \subsetneq \mathrm{TIME}(n^2)$: $g = n^2$ is time constructible and $\frac{n \log n}{n^2/\log n^2} = \frac{2\log^2 n}{n} \to 0$.
- $\mathrm{TIME}(2^n) \subsetneq \mathrm{TIME}(n^2 2^n)$: $\frac{2^n}{n^2 2^n/\log(n^2 2^n)} = \frac{n + 2\log n}{n^2} \to 0$.
- $\mathrm{TIME}(n^2)$ versus $\mathrm{TIME}(n^2\log n)$: $\frac{n^2}{n^2\log n/\log(n^2\log n)} = \frac{2\log n + \log\log n}{\log n} \to 2 \ne 0$. Theorem 9.10 does **not** separate them. That is a limit of the proof, not a proof that the classes are equal.
- Space has no log gap: $\mathrm{SPACE}(n) \subsetneq \mathrm{SPACE}(n\log n)$ because $n = o(n \log n)$.

## Practice problems

**Problem 21.1 (easy).** For each pair, say whether a hierarchy theorem proves the first class is a proper subset of the second, and why. (a) $\mathrm{SPACE}(\log n)$ vs $\mathrm{SPACE}(\log^2 n)$. (b) $\mathrm{TIME}(n^3)$ vs $\mathrm{TIME}(n^3\sqrt{\log n})$. (c) $\mathrm{SPACE}(n)$ vs $\mathrm{SPACE}(n + \log n)$. (d) $\mathrm{TIME}(2^n)$ vs $\mathrm{TIME}(4^n)$.

> [!example]- Solution
> (a) Yes: $\log n = o(\log^2 n)$ and $\log^2 n$ is space constructible.
> (b) No: $n^3 / \big(n^3\sqrt{\log n}/\log(n^3\sqrt{\log n})\big) = \Theta(\log n/\sqrt{\log n}) = \Theta(\sqrt{\log n}) \to \infty$, so the condition fails. The theorem is silent.
> (c) No, and in fact the classes are equal: $n + \log n \le 2n$, and $\mathrm{SPACE}(f)$ is defined with $O(f)$, so constant factors do not matter.
> (d) Yes: $2^n = o(4^n/\log 4^n) = o(4^n/2n)$, and $4^n$ is time constructible.

**Problem 21.2 (medium).** A polynomial-time PTM has error $\epsilon = 1/4$. (a) Compute the exact error of majority-of-3. (b) Using Sipser's bound, find the smallest odd $k$ that guarantees error at most $10^{-3}$. (c) How many runs does the bound require for error $2^{-n}$ on inputs of length $n$?

> [!example]- Solution
> (a) $3(1/4)^2(3/4) + (1/4)^3 = 9/64 + 1/64 = 10/64 = 5/32 \approx 0.156$.
> (b) $4\epsilon(1-\epsilon) = 3/4$, so we need $(3/4)^{k/2} \le 10^{-3}$, i.e. $k \ge 2\ln(1000)/\ln(4/3) \approx 48.02$: $k = 49$. (The exact binomial tail meets $10^{-3}$ already at $k = 33$; check it in the lab.)
> (c) $(3/4)^{k/2} \le 2^{-n}$ iff $k \ge 2n/\log_2(4/3) \approx 4.82\,n$: linearly many runs, so the amplified machine is still polynomial time.

**Problem 21.3 (medium).** Prove that BPP is closed under complement and under union, and that $\mathrm{BPP} \subseteq \mathrm{PSPACE}$.

> [!example]- Solution
> *Complement:* if $M$ decides $A$ with error $1/3$, swapping accept and reject decides $\overline{A}$ with error $1/3$.
> *Union:* amplify the machines $M_A, M_B$ to error $\le 1/6$ each (Lemma 10.5). $M$ = "run both, accept iff either accepts". If $w \in A \cup B$, say $w \in A$, then $M$ rejects only if $M_A$ rejects: probability $\le 1/6$. If $w \notin A \cup B$, $M$ accepts only if $M_A$ or $M_B$ errs: probability $\le 1/6 + 1/6 = 1/3$ by the union bound. Polynomial time is preserved.
> *PSPACE:* let every branch of $M$ have length $\le p(n)$ (pad with dummy flips so all branches flip exactly $p(n)$ coins). Enumerate coin strings $r \in \{0,1\}^{p(n)}$ in a reusable $p(n)$-bit register, run $M$ deterministically on $(w, r)$ in polynomial space, and count acceptances in a $(p(n)+1)$-bit counter. Accept iff the count exceeds $2^{p(n)-1}$. Space is polynomial; time is exponential.

**Problem 21.4 (medium-hard).** (a) Show that at least one inclusion in $\mathrm{L} \subseteq \mathrm{NL} \subseteq \mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE}$ is proper, and at least one in $\mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXPTIME}$ is proper. (b) TQBF is PSPACE-complete under log-space reductions (the construction of Theorem 8.9 can be carried out in log space). Show that $\mathrm{TQBF} \notin \mathrm{SPACE}(\log^k n)$ for every fixed $k$.

> [!example]- Solution
> (a) If all five classes in the first chain were equal, then $\mathrm{NL} = \mathrm{PSPACE}$, contradicting $\mathrm{NL} \subsetneq \mathrm{PSPACE}$. If all four in the second were equal, $\mathrm{P} = \mathrm{EXPTIME}$, contradicting the time hierarchy. We do not know *which* inclusion is proper.
> (b) Suppose $\mathrm{TQBF} \in \mathrm{SPACE}(\log^k n)$. Take any $A \in \mathrm{PSPACE}$ and a log-space reduction $R$ with $A \le_L \mathrm{TQBF}$. On input $w$, $|R(w)| \le n^c$. Run the $\log^k$-space decider on $R(w)$ without writing $R(w)$ down: whenever it asks for symbol $i$, recompute $R(w)$ from scratch and keep only symbol $i$ (the composition trick from L20). Space: $O(\log n)$ for $R$ plus $O(\log^k(n^c)) = O(\log^k n)$. So $\mathrm{PSPACE} \subseteq \mathrm{SPACE}(\log^k n) \subsetneq \mathrm{SPACE}(n) \subseteq \mathrm{PSPACE}$ (space hierarchy, $\log^k n = o(n)$): contradiction.

**Problem 21.5 (exam-hard).** Consider variants of the $\overline{ISO}$ protocol. (a) $V$ announces its coin $b$ before the prover answers. (b) $V$ uses the identity permutation, sending $K = X_b$ itself. (c) $V$ uses $r$ rounds. For each, give the soundness error, and explain in one sentence what property of the original protocol each variant destroys or changes.

> [!example]- Solution
> (a) Soundness error 1: a crooked prover repeats $b$ and is always "right", even when $G \cong H$. Destroyed property: **privacy of the coin**. (Public-coin protocols for $\overline{ISO}$ do exist, but they are different protocols, built on Goldwasser and Sipser's set lower-bound technique.)
> (b) Soundness error 1 whenever $G \ne H$ as labeled graphs: the prover compares $K$ with $G$ and $H$ symbol by symbol, which works even if $G \cong H$. Destroyed property: **$K$'s distribution must be independent of $b$ when $G \cong H$**, which needs a uniformly random relabeling. (Any non-uniform choice of $\pi$ can leak $b$ for some pairs.)
> (c) Completeness stays 1 and soundness becomes exactly $2^{-r}$ (independent rounds, each won with probability $1/2$). $r = 2$ gives $1/4 \le 1/3$; $r = p(n)$ gives error $2^{-p(n)}$ with polynomially many rounds.

## Self-check

1. Why does $D$ run $M$ on all inputs $\langle M\rangle 10^k$ instead of only on $\langle M\rangle$?

> [!question]- Answer
> $M$ might use $c\,g(n)$ cells with a huge constant $c$, so on the short input $\langle M\rangle$ the simulation may not fit in $f(n)$ cells. Since $g = o(f)$, it fits for all large $n$; padding guarantees $D$ meets $M$ on arbitrarily long inputs.

2. Is $\mathrm{SPACE}(n^2) \subsetneq \mathrm{SPACE}(n^2\log n)$? Is $\mathrm{TIME}(n^2) \subsetneq \mathrm{TIME}(n^2 \log n)$ provable by Theorem 9.10?

> [!question]- Answer
> Yes for space: $n^2 = o(n^2\log n)$ and $n^2 \log n$ is space constructible. No for time: the condition $n^2 = o(n^2\log n/\log(n^2\log n))$ fails because the ratio tends to 2 (Worked example 3).

3. Where does the $\log t(n)$ in the time hierarchy theorem come from?

> [!question]- Answer
> From $D$'s bookkeeping. A single-tape $D$ must carry the step counter (about $\log t(n)$ bits) and $M$'s description along with the simulated head, costing $O(\log t(n))$ per simulated step. To finish in $O(t(n))$ time, $D$ can afford only $t(n)/\log t(n)$ simulated steps.

4. Would BPP change if $1/3$ were replaced by $1/100$? By $0.49$? By $1/2$?

> [!question]- Answer
> No change for any constant strictly below $1/2$ (amplification moves between them in polynomial time). With error $1/2$ the definition is useless: a fair coin decides every language with error $1/2$.

5. In the $\overline{ISO}$ protocol, what exactly goes wrong if $G \cong H$ and the prover is all-powerful?

> [!question]- Answer
> Nothing helps the prover: $K$ is a uniformly random relabeling of the common isomorphism class whichever coin was flipped, so $K$ carries no information about the coin. Unlimited power cannot extract information that is not there, so each answer is right with probability $1/2$.

6. Why is $\mathrm{IP} \subseteq \mathrm{PSPACE}$ even though the prover is all-powerful?

> [!question]- Answer
> All that matters is the *best possible* acceptance probability against $V$, and that can be computed by exhaustive recursion over $V$'s coins and all polynomial-length messages, reusing space level by level. Unlimited power buys nothing beyond what polynomial space can simulate.

## Exam traps

> [!trap] "In inductive counting, $v \in R_{d+1}$ iff some $u \in R_d$ has an edge to $v$."
> Also $v = u$ itself counts: $R_d \subseteq R_{d+1}$ because paths have length *at most* $d+1$. The slide's step "if $u$ has an edge to $t$" silently assumes this; write "$u = v$ or $(u,v) \in E$" (Sipser's version) unless every node has a self-loop.

> [!trap] "The space hierarchy shows $\mathrm{SPACE}(n) \subsetneq \mathrm{SPACE}(2n)$."
> $\mathrm{SPACE}(f)$ already means $O(f)$ space, so $\mathrm{SPACE}(n) = \mathrm{SPACE}(2n)$. The theorem needs $f = o(g)$.

> [!trap] "The time hierarchy separates $\mathrm{TIME}(f)$ from $\mathrm{TIME}(g)$ whenever $f = o(g)$."
> Sipser's theorem needs $f = o(g/\log g)$ and $g$ time constructible. Without the log gap the theorem is silent (it does not say the classes are equal).

> [!trap] "The hierarchy theorems can separate P from NP, or L from P."
> They compare the same kind of resource (deterministic space with deterministic space, deterministic time with deterministic time). $\mathrm{P} \subsetneq \mathrm{EXPTIME}$ and $\mathrm{NL} \subsetneq \mathrm{PSPACE}$ are what they give; P vs NP and L vs P remain open.

> [!trap] "Amplification gives one machine whose error is below $2^{-p(n)}$ for every polynomial $p$."
> The quantifiers go the other way: for each fixed polynomial $p$ there is a polynomial-time $M_2$ (with $O(p(n))$ runs) whose error is at most $2^{-p(n)}$. The slide's shorthand "$\epsilon_2 < 2^{-\mathrm{poly}(n)}$" means exactly this. Error 0 is never reached this way.

> [!trap] "BPP machines guess like NP machines, so $\mathrm{NP} \subseteq \mathrm{BPP}$."
> NP needs only one accepting branch among exponentially many; BPP needs a $2/3$ majority. $\mathrm{NP} \subseteq \mathrm{BPP}$ is open and widely believed false. What is known is $\mathrm{RP} \subseteq \mathrm{NP}$.

> [!trap] "$\overline{ISO} \in \mathrm{IP}$, so $\overline{ISO} \in \mathrm{NP}$."
> An interactive proof is not a certificate: it relies on the verifier's secret randomness and on interaction. Whether $\overline{ISO} \in \mathrm{NP}$ is open.

> [!trap] "IP allows an all-powerful prover, so IP contains undecidable languages."
> $\mathrm{IP} = \mathrm{PSPACE}$. The verifier's polynomial-time checks limit what any prover can certify.

## Connections

- **Back:** [[L20 Sublinear Space and NL]] and [[Log Space and NL]] supply L, NL, log-space reductions and the start of inductive counting; [[Immerman-Szelepcsenyi Theorem]] is the full story.
- **Back:** [[L10 Undecidability and Reductions]] and [[Diagonalization and the Halting Problem]]: $D$ is the halting-problem diagonal with resource limits, which turns "undecidable" into "not decidable within $o(f)$".
- **Back:** [[L18 Space Complexity]] and [[Savitch's Theorem]] give $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$, the first step of $\mathrm{NL} \subsetneq \mathrm{PSPACE}$; [[L13 Time Complexity]] and [[Turing Machine Variants]] explain why simulations cost time.
- **Back:** [[L14 NP and the Cook-Levin Theorem]] and [[The Class NP]] give the certificate view that IP generalizes.
- **Forward:** [[L22 Interactive Proofs and Sharp SAT]] proves $\mathrm{coNP} \subseteq \mathrm{IP}$ with [[Arithmetization and Sum-Check]] and the [[Schwartz-Zippel Lemma]]; [[Hardness of Approximation]] rests on PCPs, the non-interactive descendants of IP.
- **Forward:** [[Complexity Class Zoo]] places BPP, RP, IP and EXPSPACE; [[P versus NP]] remains open beside $\mathrm{P} \stackrel{?}{=} \mathrm{BPP}$.
- **Real world:** randomized primality testing (Miller-Rabin) still generates RSA keys because it is faster than the deterministic AKS test; interactive and zero-knowledge proofs, compiled into non-interactive form, are deployed in privacy-preserving cryptocurrencies and in "proofs of computation" for outsourced work.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [14:11](https://www.youtube.com/watch?v=vqFRAWeEcUs&t=851s) MIT Lecture 21, inductive counting for NL = coNL: explains why a branch that knows exactly how many nodes are reachable can find them all and so certify that $t$ is not among them, before writing out the algorithm. ([[Sipser 18404 Lecture 21 - Hierarchy Theorems|transcript]])
- [45:24](https://www.youtube.com/watch?v=vqFRAWeEcUs&t=2724s) MIT Lecture 21, the space hierarchy theorem: states that every space constructible bound has a language needing exactly that much space, then outlines the diagonalizing machine $D$ that does the opposite of each small-space machine. ([[Sipser 18404 Lecture 21 - Hierarchy Theorems|transcript]])
- [58:58](https://www.youtube.com/watch?v=vqFRAWeEcUs&t=3538s) MIT Lecture 21, why $D$ reads its input as $\langle M\rangle$ followed by trailing zeros: a machine inside $o(f(n))$ space may carry a huge constant, so $D$ meets each machine on infinitely many padded inputs until the simulation fits (Self-check 1). ([[Sipser 18404 Lecture 21 - Hierarchy Theorems|transcript]])
- [1:09:07](https://www.youtube.com/watch?v=vqFRAWeEcUs&t=4147s) MIT Lecture 21, the time hierarchy theorem and its log gap: reruns the diagonal argument with $f(n)$ as a clock and traces the extra log factor to carrying $M$'s description and the counter along with the single tape head (Self-check 3). ([[Sipser 18404 Lecture 21 - Hierarchy Theorems|transcript]])
- [12:41](https://www.youtube.com/watch?v=N32bnUliSzo&t=761s) MIT Lecture 22, EXPTIME- and EXPSPACE-complete problems are provably intractable: defines completeness for the exponential classes and argues that a complete problem inherits the separation the hierarchy theorems give, so it lies outside P. ([[Sipser 18404 Lecture 22 - Provably Intractable Problems Oracles|transcript]])
- [11:30](https://www.youtube.com/watch?v=Vp_AzDGQyrA&t=690s) MIT Lecture 23, the class BPP: defines it through polynomial-time probabilistic machines that may err with probability at most 1/3 on every input, in either direction. ([[Sipser 18404 Lecture 23 - Probabilistic Computation BPP|transcript]])
- [12:57](https://www.youtube.com/watch?v=Vp_AzDGQyrA&t=777s) MIT Lecture 23, the amplification lemma: explains why the constant 1/3 is arbitrary, why error 1/2 is worthless (a coin flip achieves it), and how repeated runs with a majority vote drive the error down (Self-check 4). ([[Sipser 18404 Lecture 23 - Probabilistic Computation BPP|transcript]])
- [10:40](https://www.youtube.com/watch?v=TSI3LR5WZmo&t=640s) MIT Lecture 25, interactive proofs through graph non-isomorphism: casts the verifier as a probabilistic polynomial-time professor and the prover as all-powerful students, then shows how secretly relabeled graphs let the students prove two graphs differ. ([[Sipser 18404 Lecture 25 - Interactive Proof Systems IP|transcript]])

## Sources

- Hartmanis, J. and Stearns, R. E. (1965). On the computational complexity of algorithms. *Transactions of the AMS* 117. [link](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- Stearns, R. E., Hartmanis, J. and Lewis, P. M. (1965). Hierarchies of memory limited computations. *6th SWCT (FOCS)*. [link](https://doi.org/10.1109/FOCS.1965.11)
- Hennie, F. C. and Stearns, R. E. (1966). Two-tape simulation of multitape Turing machines. *JACM* 13(4). [link](https://doi.org/10.1145/321356.321362)
- Meyer, A. R. and Stockmeyer, L. J. (1972). The equivalence problem for regular expressions with squaring requires exponential space. *13th SWAT*. [link](https://doi.org/10.1109/SWAT.1972.29)
- Immerman, N. (1988). Nondeterministic space is closed under complementation. *SIAM J. Comput.* 17(5). [link](https://doi.org/10.1137/0217058)
- Szelepcsényi, R. (1988). The method of forced enumeration for nondeterministic automata. *Acta Informatica* 26. [link](https://doi.org/10.1007/BF00299636)
- EATCS (1995). Gödel Prize 1995: Immerman and Szelepcsényi. [link](https://eatcs.org/index.php/godel-prize?id=383)
- Solovay, R. and Strassen, V. (1977). A fast Monte-Carlo test for primality. *SIAM J. Comput.* 6(1). [link](https://doi.org/10.1137/0206006)
- Rabin, M. O. (1980). Probabilistic algorithm for testing primality. *J. Number Theory* 12(1). [link](https://doi.org/10.1016/0022-314X(80)90084-0)
- Gill, J. (1977). Computational complexity of probabilistic Turing machines. *SIAM J. Comput.* 6(4). [link](https://doi.org/10.1137/0206049)
- Agrawal, M., Kayal, N. and Saxena, N. (2004). PRIMES is in P. *Annals of Mathematics* 160(2). [link](https://doi.org/10.4007/annals.2004.160.781)
- Goldwasser, S., Micali, S. and Rackoff, C. (1989). The knowledge complexity of interactive proof systems. *SIAM J. Comput.* 18(1). [link](https://doi.org/10.1137/0218012)
- Babai, L. (1985). Trading group theory for randomness. *STOC '85*. [link](https://doi.org/10.1145/22145.22192)
- Goldwasser, S. and Sipser, M. (1986). Private coins versus public coins in interactive proof systems. *STOC '86*. [link](https://doi.org/10.1145/12130.12137)
- Goldreich, O., Micali, S. and Wigderson, A. (1991). Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems. *JACM* 38(3). [link](https://doi.org/10.1145/116825.116852)
- Lund, C., Fortnow, L., Karloff, H. and Nisan, N. (1992). Algebraic methods for interactive proof systems. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146605)
- Shamir, A. (1992). IP = PSPACE. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146609)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.6, §9.1, §10.2, §10.4. [link](https://math.mit.edu/~sipser/book.html)
- Sipser, M. (2020). 18.404J Theory of Computation, MIT OCW (source of the slides marked "Sipser OCW"). [link](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)

## Related

- [[Hierarchy Theorems]]
- [[Probabilistic Computation and BPP]]
- [[Interactive Proofs]]
- [[Immerman-Szelepcsenyi Theorem]]
- [[Log Space and NL]]
- [[L20 Sublinear Space and NL]]
- [[L22 Interactive Proofs and Sharp SAT]]
- [[Arithmetization and Sum-Check]]
- [[Savitch's Theorem]]
- [[Space Complexity]]
- [[Diagonalization and the Halting Problem]]
- [[The Class NP]]
- [[P versus NP]]
- [[Complexity Class Zoo]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Final Review]]
- [[Lab Hub]]

[^succ]: The slide that computes $path_{d+1}$ from $c_d$ tests only "$u$ has an edge to $t$". Because $R_d \subseteq R_{d+1}$, the test must also succeed when $u = t$. Every node of $R_d$ other than $s$ is entered by an edge from $R_{d-1} \subseteq R_d$, so the only node the edge-only test can miss is the start node $s$ itself, whenever $s$ has no self-loop and no node of $R_d$ has an edge back to $s$; then $c_{d+1}$ comes out one too small. Sipser's proof of Theorem 8.27 includes the case $u = v$.

[^cutoff]: A fine point. On an input of length $n$, a machine with a read-only input tape and $g(n)$ work cells has at most $n \cdot g(n) \cdot |Q| \cdot |\Gamma|^{g(n)} = 2^{O(g(n)) + \log n}$ configurations. When $f$ grows faster than $\log n$ this is below $2^{f(n)}$ for large $n$. When $f(n) = \Theta(\log n)$ the factor $n$ matters, and $D$ should count to a slightly larger bound such as $n \cdot 2^{f(n)}$, which still needs only $O(f(n))$ bits. Any cutoff $D$ can count in $O(f(n))$ space that exceeds $M$'s configuration count for large $n$ works.

[^amp]: The slide writes "can strengthen to make $\epsilon_2 < 2^{-\mathrm{poly}(n)}$". Read it with the quantifiers of Lemma 10.5: the polynomial is fixed first, then the machine is built. There is no single polynomial-time machine whose error is below $2^{-p(n)}$ for every polynomial $p$ simultaneously through this construction.
