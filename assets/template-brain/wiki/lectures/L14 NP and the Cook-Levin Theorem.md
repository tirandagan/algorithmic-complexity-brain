---
type: "lecture"
title: "L14 NP and the Cook-Levin Theorem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 14
sipser: "7.3, 7.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[The Class NP]]"
  - "[[Polynomial-Time Reductions]]"
  - "[[Cook-Levin Theorem]]"
  - "[[P versus NP]]"
  - "[[L13 Time Complexity]]"
  - "[[L15 NP-Complete Problems]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1145/800157.805047"
  - "https://www.mathnet.ru/eng/ppi914"
  - "https://doi.org/10.1109/MAHC.1984.10036"
  - "https://doi.org/10.1145/129712.129771"
  - "https://doi.org/10.1137/0204018"
  - "https://doi.org/10.1145/321864.321877"
  - "https://doi.org/10.4007/annals.2004.160.781"
  - "https://doi.org/10.1145/1562164.1562186"
  - "https://www.claymath.org/millennium-problems/p-vs-np/"
  - "https://amturing.acm.org/award_winners/cook_n991950.cfm"
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.6028/jres.071B.033"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=p-np"
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
  - "https://computation-theory-app.vercel.app/learn?topic=np-lab"
---

# L14 NP and the Cook-Levin Theorem

$\mathbf{NP}$ is the class of languages whose **yes**-instances have short proofs (certificates) that a deterministic machine can check in polynomial time; equivalently, the languages decided by polynomial-time nondeterministic TMs. Polynomial-time reductions let us compare problems, and an NP-complete problem is one every NP problem reduces to. The Cook-Levin theorem supplies the first one: for any NP machine $M$ and input $w$, a polynomial-size CNF formula can say "this $T\times(T+3)$ grid is an accepting computation of $M$ on $w$", using nothing but **local** $2\times 3$ window checks. So $\mathrm{SAT}$ (even $\mathrm{CNFSAT}$) is NP-complete, and $\mathrm{SAT}\in\mathbf{P}$ would mean $\mathbf{P} = \mathbf{NP}$.

> [!abstract] At a glance
> - Hard to find, easy to check: Hamiltonian cycle, $\mathrm{COMPOSITES}$, $\mathrm{SAT}$. Verifiers, certificates and $\mathbf{NP}$; Theorem 7.20 shows verifiers = polynomial-time NTMs.
> - $\mathbf{coNP}$, the haystack analogy, and the map of what is known and what is open (slide 10).
> - $A \le_{\mathrm{P}} B$, Theorem 7.31 (reductions transfer membership in $\mathbf{P}$), NP-completeness and the recipe "show $X\in\mathbf{NP}$ and $\mathrm{SAT}\le_{\mathrm{P}} X$".
> - Cook-Levin: the tableau, $\phi = \phi_{\text{cell}}\wedge\phi_{\text{start}}\wedge\phi_{\text{move}}\wedge\phi_{\text{accept}}$, legal $2\times 3$ windows, size $O(n^{2k}\log n)$, and $\mathrm{CNFSAT}$.
> - Sipser: §7.3 (Definitions 7.18, 7.19, 7.21; Theorem 7.20; Corollary 7.22), §7.4 (Definitions 7.28, 7.29, 7.34; Theorems 7.31, 7.35, 7.36, 7.37).
> - Builds on: [[L13 Time Complexity]], [[Mapping Reducibility]], [[Computation History Method]]. Unlocks: [[L15 NP-Complete Problems]], [[NP-Complete Problems]], [[P versus NP]], [[L16 NP-Completeness and Approximation I]].

## The story

On 20 March 1956, Kurt Gödel wrote from Princeton to John von Neumann, who was by then gravely ill with cancer. Gödel imagined a machine that decides whether a formula of first-order logic has a proof of length at most $n$, and asked how fast the number of steps $\varphi(n)$ must grow. If $\varphi(n)$ grew only like $n$ or $n^2$, he observed, the consequences would be enormous (see the quotation below). No reply is known; von Neumann died in February 1957. The letter became widely known only decades later, and Michael Sipser's English translation appears in his survey of the problem's history ([Sipser 1992](https://doi.org/10.1145/129712.129771)).

Fifteen years after the letter, the question took its modern form independently on both sides of the Iron Curtain. In May 1971, at the third ACM Symposium on Theory of Computing, Stephen Cook of the University of Toronto proved that every language accepted by a polynomial-time nondeterministic machine reduces in polynomial time to deciding whether a propositional formula is a tautology (equivalently, to satisfiability of its negation), and that the restriction to three literals per clause is just as hard ([Cook 1971](https://doi.org/10.1145/800157.805047)). Cook used *Turing* (oracle) reductions; the *mapping* reductions this course uses were made standard by Richard Karp a year later (see [[L15 NP-Complete Problems]]). Cook received the 1982 ACM Turing Award for this work ([ACM](https://amturing.acm.org/award_winners/cook_n991950.cfm)).

In Moscow, Leonid Levin, a student of Andrei Kolmogorov working in the Soviet tradition of *perebor* (brute-force search) problems, found the same phenomenon for **search** problems. His two-page 1973 paper showed that six "universal" search problems, among them a tiling problem and a problem about propositional formulas, are each as hard as every problem of the kind ([Levin 1973](https://www.mathnet.ru/eng/ppi914)). Because of Cold War isolation, many Western researchers learned the details only from Boris Trakhtenbrot's 1984 history of perebor ([Trakhtenbrot 1984](https://doi.org/10.1109/MAHC.1984.10036)). The theorem now carries both names.

The structure of $\mathbf{NP}$ filled in quickly. Vaughan Pratt showed that every prime has a short, checkable certificate, so $\mathrm{PRIMES}\in\mathbf{NP}\cap\mathbf{coNP}$ ([Pratt 1975](https://doi.org/10.1137/0204018)), decades before Agrawal, Kayal and Saxena put it in $\mathbf{P}$ ([AKS 2004](https://doi.org/10.4007/annals.2004.160.781)). Richard Ladner proved that if $\mathbf{P}\ne\mathbf{NP}$, then $\mathbf{NP}$ contains problems that are neither in $\mathbf{P}$ nor NP-complete ([Ladner 1975](https://doi.org/10.1145/321864.321877)), so the world is not simply "easy or complete". In 2000 the Clay Mathematics Institute made P versus NP one of its seven Millennium Prize Problems, with an official description written by Cook ([Clay Mathematics Institute](https://www.claymath.org/millennium-problems/p-vs-np/)). Lance Fortnow's survey explains why it is so stubborn: three families of proof techniques (relativization, natural proofs and algebrization) are known to be unable to settle it by themselves ([Fortnow 2009](https://doi.org/10.1145/1562164.1562186)). **P versus NP is open**, and so is $\mathbf{NP}$ versus $\mathbf{coNP}$.

> [!story] Gödel's letter to von Neumann (20 March 1956)
> "...this would have consequences of the greatest importance. Namely, it would obviously mean that in spite of the undecidability of the *Entscheidungsproblem*, the mental work of a mathematician concerning Yes-or-No questions could be completely replaced by a machine. After all, one would simply have to choose the natural number $n$ so large that when the machine does not deliver a result, it makes no sense to think more about the problem." Kurt Gödel, translated in [Sipser 1992](https://doi.org/10.1145/129712.129771). Read "proof of length $n$" as a certificate and "the machine" as a verifier, and this is the P versus NP question fifteen years early.

## Picture it

![[L14-cook-levin-tableau.svg]]
*Notice that each of the four subformulas checks one thing, and only $\phi_{\text{move}}$ talks about two rows at once, through $2\times 3$ windows whose number of legal patterns depends on the machine, not on $n$.*

![[L14-window-audit-anim.svg]]
*Watch the window slide along a pair of rows: edge cells of a window may change because a head sits just outside it, but a centre cell may change only if a state is in the window's top row. The planted bug far from the head is caught by the window centred on it.*

```mermaid
flowchart LR
    subgraph V2N["Verifier to NTM"]
        V["verifier V(w, c), time O(n^k)"] --> G["NTM guesses c of length ≤ O(n^k)"]
        G --> R1["run V(w, c), copy its answer"]
    end
    subgraph N2V["NTM to verifier"]
        N["NTM N, time O(n^k), b choices per step"] --> C["certificate c = the choice sequence"]
        C --> R2["V replays N on w following c, accepts iff that branch accepts"]
    end
```
*Notice that the certificate and the nondeterministic choices are the same object seen from two sides. That is Theorem 7.20, and it is why "polynomial certificate" and "polynomial NTM" define the same class.*

```mermaid
flowchart LR
    X["any A in NP, NTM M with time T = O(n^k)"] --> W["input w"]
    W --> R["reduction R: write φ_w = φ_cell ∧ φ_start ∧ φ_move ∧ φ_accept"]
    R --> S["φ_w has O(n^2k) variables x_ijs and O(n^2k) clauses"]
    S --> Q["φ_w satisfiable ⟺ some branch of M accepts w"]
    Q --> D["so A ≤p CNFSAT, and CNFSAT is NP-complete"]
```
*Notice the direction: the reduction maps every NP problem **to** SAT. That is what makes SAT a root from which later reductions flow outward.*

## Core ideas

> [!definition] Definition 7.18 (Sipser): Verifier
> A **verifier** for $A$ is a (deterministic) algorithm $V$ with $A = \{w : V \text{ accepts } \langle w, c\rangle \text{ for some string } c\}$. The string $c$ is a **certificate** (witness) of membership. $V$ is a **polynomial-time verifier** if it runs in time polynomial in $|w|$, which forces the useful part of $c$ to have length polynomial in $|w|$.

> [!definition] Definition 7.19 (Sipser): NP
> $\mathbf{NP}$ is the class of languages that have polynomial-time verifiers. "NP" stands for *nondeterministic polynomial time*, not "not polynomial". See [[The Class NP]].

> [!definition] Definition 7.21 (Sipser): NTIME
> $\mathrm{NTIME}(t(n))$ is the class of languages decided by an $O(t(n))$-time nondeterministic single-tape TM (every branch halts).

> [!theorem] Theorem 7.20 and Corollary 7.22 (Sipser): Verifiers equal NTMs
> A language is in $\mathbf{NP}$ iff some nondeterministic polynomial-time TM decides it. Hence $\mathbf{NP} = \bigcup_k \mathrm{NTIME}(n^k)$.

> [!proof]- Proof sketch
> ($\Rightarrow$) Given an $O(n^k)$ verifier $V$, the NTM guesses a string $c$ of length at most $O(n^k)$ (longer certificates are never read), runs $V(\langle w,c\rangle)$ and copies its answer. ($\Leftarrow$) Given an NTM $N$ with $b$ choices per step and time $O(n^k)$, the verifier reads $c\in\{1,\dots,b\}^*$ as the choice sequence, replays $N$ on $w$ along it, and accepts iff that branch accepts. Both directions run in polynomial time. See Construction 1.

> [!theorem] Members of NP (L14 slides 3 to 5; Sipser Theorems 7.24 and 7.25)
> $\mathrm{HAMCYCLE}$ (certificate: the cycle), $\mathrm{COMPOSITES} = \{N : N = ab,\ a,b > 1\}$ (certificate: $a, b$), $\mathrm{SAT}$ (certificate: an assignment), $\mathrm{CLIQUE} = \{\langle G,k\rangle : G \text{ has a } k\text{-clique}\}$ (certificate: the $k$ vertices) and $\mathrm{SUBSET\text{-}SUM}$ (certificate: the chosen indices) are in $\mathbf{NP}$. Every language in $\mathbf{P}$ is in $\mathbf{NP}$ (ignore the certificate).

> [!definition] coNP (Sipser §7.3)
> $\mathbf{coNP} = \{\overline{L} : L\in\mathbf{NP}\}$. Equivalently, $L\in\mathbf{coNP}$ iff there are a polynomial $p$ and a polynomial-time $V$ with $w\in L \iff V$ accepts $\langle w,c\rangle$ **for every** $c$ of length at most $p(|w|)$. Examples: $\mathrm{PRIMES}$, $\overline{\mathrm{SAT}}$ (unsatisfiable formulas), $\mathrm{NOHAM}$. It is the class of language complements, **not** the set of languages outside $\mathbf{NP}$.

> [!theorem] Known and open (L14 slide 10)
> Known: $\mathrm{REGULAR}\subsetneq\mathrm{CFL}\subsetneq\mathbf{P}$; $\mathbf{P} = \mathbf{coP}\subseteq\mathbf{NP}\cap\mathbf{coNP}$; $\mathbf{NP}\cup\mathbf{coNP}\subseteq\mathbf{PSPACE}\subseteq\mathbf{EXPTIME}$; $\mathbf{P}\subsetneq\mathbf{EXPTIME}$ (time hierarchy theorem). **Open:** $\mathbf{P}\overset{?}{=}\mathbf{NP}$, $\mathbf{NP}\overset{?}{=}\mathbf{coNP}$, $\mathbf{P}\overset{?}{=}\mathbf{NP}\cap\mathbf{coNP}$, $\mathbf{NP}\overset{?}{=}\mathbf{PSPACE}$, $\mathbf{PSPACE}\overset{?}{=}\mathbf{EXPTIME}$. Because $\mathbf{P}\ne\mathbf{EXPTIME}$, at least one of the inclusions $\mathbf{P}\subseteq\mathbf{NP}\subseteq\mathbf{PSPACE}\subseteq\mathbf{EXPTIME}$ is strict, but nobody knows which.

> [!definition] Definitions 7.28 and 7.29 (Sipser): Polynomial-time reducibility
> $f:\Sigma^*\to\Sigma^*$ is **polynomial-time computable** if a polynomial-time TM halts with exactly $f(w)$ on its tape on every input $w$. $A$ is **polynomial-time mapping reducible** to $B$, written $A\le_{\mathrm{P}} B$, if such an $f$ satisfies $w\in A\iff f(w)\in B$ for every $w$. (The slides write $\le_P$.) This is [[Mapping Reducibility]] with a clock; see [[Polynomial-Time Reductions]].

> [!theorem] Theorem 7.31 (Sipser): Reductions transfer easiness
> If $A\le_{\mathrm{P}} B$ and $B\in\mathbf{P}$, then $A\in\mathbf{P}$. Also $\le_{\mathrm{P}}$ is transitive.

> [!proof]- Proof sketch
> If $f$ runs in time $O(n^a)$, then $|f(w)| = O(n^a)$ because a machine writes at most one symbol per step. Decide $A$ by computing $f(w)$ and running $B$'s $O(m^b)$ decider on it: $O(n^a) + O((n^a)^b) = O(n^{ab})$. Transitivity: $g\circ f$ is computable in the same kind of bound, and $w\in A\iff f(w)\in B\iff g(f(w))\in C$.

> [!definition] Definition 7.34 (Sipser): NP-complete, NP-hard
> $B$ is **NP-hard** if $A\le_{\mathrm{P}} B$ for every $A\in\mathbf{NP}$. $B$ is **NP-complete** if, in addition, $B\in\mathbf{NP}$.

> [!theorem] Theorems 7.35 and 7.36 (Sipser): Using NP-completeness
> (7.35) If $B$ is NP-complete and $B\in\mathbf{P}$, then $\mathbf{P}=\mathbf{NP}$ (and then $\mathbf{NP} = \mathbf{coNP}$ too, since $\mathbf{P}$ is closed under complement). (7.36) If $B$ is NP-complete, $C\in\mathbf{NP}$ and $B\le_{\mathrm{P}} C$, then $C$ is NP-complete.

> [!proof]- Proof sketch
> (7.35) Every $A\in\mathbf{NP}$ has $A\le_{\mathrm{P}} B\in\mathbf{P}$, so $A\in\mathbf{P}$ by Theorem 7.31. (7.36) For $A\in\mathbf{NP}$: $A\le_{\mathrm{P}} B$ and $B\le_{\mathrm{P}} C$, so $A\le_{\mathrm{P}} C$ by transitivity.

> [!theorem] Theorem 7.37 (Sipser): Cook-Levin theorem
> $\mathrm{SAT}$ is NP-complete. The construction produces CNF formulas, so $\mathrm{CNFSAT} = \{\langle\phi\rangle : \phi \text{ is a satisfiable CNF formula}\}$ is NP-complete (slide 26). Equivalently (Sipser Theorem 7.27): $\mathrm{SAT}\in\mathbf{P}\iff\mathbf{P}=\mathbf{NP}$. See [[Cook-Levin Theorem]].

> [!proof]- Proof sketch
> $\mathrm{SAT}\in\mathbf{NP}$: guess an assignment, evaluate. For hardness, fix $A\in\mathbf{NP}$ and an NTM $M$ deciding it in time $T = T(n) = O(n^k)$; pad halted branches so every branch has exactly $T$ configurations. Let $C = Q\cup\Gamma\cup\{\#\}$ and introduce $x_{i,j,s}$ for $1\le i\le T$, $1\le j\le T+3$, $s\in C$ ("cell $(i,j)$ holds $s$"). Then:
> $\phi_{\text{cell}} = \bigwedge_{i,j}\Big[\big(\bigvee_{s\in C}x_{i,j,s}\big)\wedge\bigwedge_{s\ne t}(\overline{x_{i,j,s}}\vee\overline{x_{i,j,t}})\Big]$ (exactly one symbol per cell);
> $\phi_{\text{start}} = x_{1,1,\#}\wedge x_{1,2,q_0}\wedge x_{1,3,w_1}\wedge\cdots\wedge x_{1,n+2,w_n}\wedge\bigwedge_{n+2<j<T+3}x_{1,j,\sqcup}\wedge x_{1,T+3,\#}$;
> $\phi_{\text{accept}} = \bigvee_{i,j}x_{i,j,q_{\text{accept}}}$; and $\phi_{\text{move}} = \bigwedge_{i,j}[\text{the } 2\times 3 \text{ window at } (i,j) \text{ is legal}]$.
> If $M$ accepts $w$, the accepting tableau satisfies $\phi$. Conversely, a satisfying assignment defines a grid (by $\phi_{\text{cell}}$) whose first row is the start configuration (by $\phi_{\text{start}}$), each of whose rows legally follows the previous one (by the window claim below), and which contains $q_{\text{accept}}$ (by $\phi_{\text{accept}}$): an accepting branch. Size: $O(T^2)$ cells, a constant number of clauses per cell and per window, $O(\log T)$ bits per variable index, so $|\langle\phi\rangle| = O(n^{2k}\log n)$, built in polynomial time.

> [!theorem] Window claim (Sipser §7.4)
> If row $i$ is a configuration and every $2\times 3$ window between rows $i$ and $i+1$ is legal, then row $i+1$ is a configuration that legally follows row $i$.

> [!proof]- Proof sketch
> A cell at distance at least 2 from the state symbol is the **centre** of a window whose top row has no state, and legal windows never change a centre cell unless a state is above it; so it is copied. The window centred on the state, with top row $(a, q, b)$, must show one of the outcomes of $\delta(q,b)$: bottom $(q', a, c)$ for a left move or $(a, c, q')$ for a right move. Overlapping windows agree on shared cells, and `#` columns never change. So row $i+1$ is exactly one legal successor. Width 3 matters: in a $2\times 2$ window every cell is an edge cell (Practice Problem 14.4).

> [!theorem] Ladner's theorem (Ladner 1975; beyond Sipser)
> If $\mathbf{P}\ne\mathbf{NP}$, then there are languages in $\mathbf{NP}\setminus\mathbf{P}$ that are not NP-complete. Natural candidates (not proved to be intermediate) include graph isomorphism and the decision version of factoring.

## Constructions step by step

**Construction 1: verifier to NTM and back (Theorem 7.20).**
1. Verifier $V$ in time $cn^k$ to NTM $N$: on $w$, nondeterministically write $y$ with $|y|\le cn^k$; run $V(\langle w,y\rangle)$; copy the answer. Time $O(n^k)$.
2. NTM $N$ (time $cn^k$, at most $b$ choices) to verifier $V$: on $\langle w,y\rangle$ with $y\in\{1,\dots,b\}^*$, simulate $N$ on $w$ for $cn^k$ steps, taking choice $y_t$ at step $t$; reject if $y$ runs out or names a nonexistent choice; accept iff the simulated branch accepts.
- *Why it works:* $w\in L\iff$ some branch of length at most $cn^k$ accepts $\iff$ some $y$ makes $V$ accept.

**Construction 2: composing reductions (Theorem 7.31 and transitivity).**
1. Run the reduction transducer $M_f$ on $w$ ($O(n^a)$ steps, output length $O(n^a)$).
2. Run $M_B$ (or the next reduction $M_g$) on $f(w)$: $O((n^a)^b) = O(n^{ab})$ steps.
- *Why it works:* each $\iff$ chains; a polynomial of a polynomial is a polynomial. This is why NP-completeness proofs can be chained along the [[Reduction Atlas]].

**Construction 3: the Cook-Levin reduction $w\mapsto\phi_w$ (Theorem 7.37).**
1. Fix the NTM $M$ for $A$, its time bound $T(n) = O(n^k)$ with $T\ge n$, and $C = Q\cup\Gamma\cup\{\#\}$ (constant size).
2. Precompute, once per machine, the list of legal $2\times 3$ windows: at most $|C|^6$ patterns, independent of $w$.
3. On input $w$, write the $T(T+3)|C|$ variables $x_{i,j,s}$.
4. Write $\phi_{\text{cell}}$: per cell, 1 long clause and $\binom{|C|}{2}$ two-literal clauses.
5. Write $\phi_{\text{start}}$: $T+3$ unit clauses pinning row 1 to `# q0 w1 ... wn ⊔ ... ⊔ #`.
6. Write $\phi_{\text{move}}$ in CNF: for each window position $(i,j)$ with $1\le i\le T-1$, $2\le j\le T+2$, and each **illegal** 6-tuple $(b_1,\dots,b_6)$, the clause $(\overline{x_{i,j-1,b_1}}\vee\overline{x_{i,j,b_2}}\vee\overline{x_{i,j+1,b_3}}\vee\overline{x_{i+1,j-1,b_4}}\vee\overline{x_{i+1,j,b_5}}\vee\overline{x_{i+1,j+1,b_6}})$.
7. Write $\phi_{\text{accept}}$: one clause with $T(T+3)$ literals.
- *Size:* $(T-1)(T+1)$ window positions $\times$ at most $|C|^6$ clauses each, plus $O(T^2)$ for the rest: $O(n^{2k})$ clauses of constant width (except the accept clause), $O(\log n)$ bits per literal, so $O(n^{2k}\log n)$ bits.
- *Why CNF does not blow up:* each window constraint mentions only 6 cells and constantly many symbols, so forbidding illegal patterns one clause at a time costs a constant per window. (Distributing a large DNF would blow up, which is why we forbid the illegal patterns instead.)

## Run it

> [!lab] Labs for this lecture
> - Vault lab: [Open the Cook-Levin tableau lab](../../labs/cook-levin-tableau.html). Choose a preset NTM and input, pick the nondeterministic branch choices, watch the $T\times(T+3)$ tableau fill, step a $2\times 3$ window across it, inject an illegal mutation, and read off which of $\phi_{\text{cell}}, \phi_{\text{start}}, \phi_{\text{move}}, \phi_{\text{accept}}$ hold. Four auto-checked challenges.
> - Preview for L15: [Open the NP reduction gadgets lab](../../labs/np-reduction-gadgets.html). All labs: [[Lab Hub]].
> - Companion app: [P and NP](https://computation-theory-app.vercel.app/learn?topic=p-np), [NP-completeness](https://computation-theory-app.vercel.app/learn?topic=np-complete), [Lab: SAT and the P vs NP gap](https://computation-theory-app.vercel.app/learn?topic=np-lab).

1. **Try** the preset "Slide 22 NTM on ab" with branch choices 0, 0, 0. **Predict** row 3 of the tableau before stepping (it is `# q2 b c _ _ #`; see Worked example 2). **Check**, and confirm that all four subformulas are satisfied.
2. **Try** flipping the choice at step 2 (the $(q_1, b)$ fork). **Predict** which subformula fails: not $\phi_{\text{move}}$ (the run is still legal) but $\phi_{\text{accept}}$, because that branch ends in $q_{\text{rej}}$. **Check.** This is the meaning of "SAT picks an accepting branch, if one exists".
3. **Try** *Inject Illegal Mutation*. **Predict** which window turns red: the one **centred** on the mutated cell, because its top row has no state yet its centre changed. **Check**, then read the violated clause.

## Worked examples

**Worked example 1: verifier and NTM for SAT on the slide formula.** $\phi_1 = (x_1\vee x_2)\wedge(\neg x_2\vee x_3)\wedge(\neg x_1\vee x_2\vee\neg x_3)$.
- Certificate $c = (x_1, x_2, x_3) = (T, F, F)$. The verifier evaluates: clause 1 true by $x_1$; clause 2 true by $\neg x_2$; clause 3 true by $\neg x_3$. Accept. Time linear in $|\phi_1|$.
- NTM view: at each of 3 steps it guesses a bit; the computation tree has $2^3 = 8$ leaves, one per assignment, and $N$ accepts iff some leaf accepts. Here the satisfying leaves are exactly $(T,F,F)$, $(F,T,T)$ and $(T,T,T)$ (check: $(F,T,T)$ and $(T,T,T)$ both satisfy clause 1 by $x_2$, clause 2 by $x_3$, clause 3 by $x_2$; the other five assignments each falsify clause 1, 2 or 3).
- Deciding (not verifying) by brute force means checking up to $2^n$ leaves: the "big question" of [[L13 Time Complexity]].

**Worked example 2: a complete tableau** (the lab's "Slide 22 NTM on ab" preset, Sipser's Figure 7.39 transitions $\delta(q_1,a) = \{(q_1,b,R)\}$, $\delta(q_1,b) = \{(q_2,c,L),(q_2,a,R)\}$, plus the lab's extra rule that $q_2$ accepts on any non-blank symbol and rejects on blank). Input $w = ab$, $T = 4$, rows of $T + 3 = 7$ cells.
- Row 1: `# q1 a b _ _ #` (pinned by $\phi_{\text{start}}$).
- Row 2: `# b q1 b _ _ #` ($q_1$ reads $a$, writes $b$, moves right).
- Row 3, branch $(q_2,c,L)$: `# q2 b c _ _ #`. The window centred on column 3 has top `b q1 b` and bottom `q2 b c`, the left-move pattern.
- Row 4: `# b qacc c _ _ #` ($q_2$ reads $b$). $\phi_{\text{accept}}$ is satisfied.
- Other branch at row 3, $(q_2,a,R)$: `# b a q2 _ _ #`, then row 4 `# b a _ qrej _ #`. All windows are legal but no $q_{\text{accept}}$ appears, so this assignment fails $\phi_{\text{accept}}$. The formula is satisfiable because **some** branch accepts.

**Worked example 3: counting the formula for that tableau.** $|C| = 4$ states $+$ 4 tape symbols ($a,b,c,\sqcup$) $+\ \#= 9$; cells $4\times 7 = 28$.
- Variables: $28\times 9 = 252$.
- $\phi_{\text{cell}}$: $28\times(1 + \binom{9}{2}) = 28\times 37 = 1036$ clauses.
- $\phi_{\text{start}}$: 7 unit clauses. $\phi_{\text{accept}}$: 1 clause of 28 literals.
- $\phi_{\text{move}}$: $(T-1)(T+1) = 15$ window positions, each with at most $9^6 = 531441$ forbidding clauses. Enormous, but a **constant** that depends only on $M$. As $n$ grows only the number of cells and windows grows, like $T^2 = O(n^{2k})$.

## Practice problems

**Problem 14.1 (easy; closure properties).** Prove $\mathbf{NP}$ is closed under union, intersection, concatenation and star. Explain why "swap accept and reject" does not show closure under complement.

> [!example]- Solution
> Let polynomial-time NTMs $N_A, N_B$ decide $A, B$. **Union:** guess $i\in\{1,2\}$ and run $N_A$ or $N_B$. **Intersection:** run $N_A$; if it accepts, run $N_B$ and copy its answer; a branch accepts iff both halves accept. **Concatenation:** guess a split $w = uv$, run $N_A(u)$, then $N_B(v)$. **Star:** accept $\epsilon$; otherwise guess $n-1$ cut bits splitting $w = u_1\cdots u_r$ into nonempty pieces and run $N_A$ on each in turn; time at most $n\cdot t_A(n) + O(n)$. All polynomial.
> **Complement:** an NTM accepts iff **some** branch accepts. After swapping, it accepts iff some branch of the original **rejects**, which can happen for $w\in A$ when $N_A$ has both kinds of branches. Deciding $\overline A$ requires "**every** branch rejects", a $\forall$ condition: that is $\mathbf{coNP}$, and $\mathbf{NP}\overset{?}{=}\mathbf{coNP}$ is open.

**Problem 14.2 (medium; parallel to the conditional conclusion in [[PS4 Problem 5 Coaching|PS4 Problem 5]]).** Prove that if some NP-complete $L$ lies in $\mathbf{coNP}$, then $\mathbf{NP} = \mathbf{coNP}$.

> [!example]- Solution
> **$\mathbf{NP}\subseteq\mathbf{coNP}$:** take $A\in\mathbf{NP}$, so $A\le_{\mathrm{P}} L$ by some $f$. Negating both sides of $w\in A\iff f(w)\in L$ gives $\overline A\le_{\mathrm{P}}\overline L$ by the same $f$. Since $\overline L\in\mathbf{NP}$ and $\mathbf{NP}$ is closed under $\le_{\mathrm{P}}$ (verify $\overline A$ by running $\overline L$'s verifier on $\langle f(w), c\rangle$; $|f(w)|$ is polynomial in $|w|$), $\overline A\in\mathbf{NP}$, i.e. $A\in\mathbf{coNP}$.
> **$\mathbf{coNP}\subseteq\mathbf{NP}$:** if $B\in\mathbf{coNP}$ then $\overline B\in\mathbf{NP}\subseteq\mathbf{coNP}$, so $B\in\mathbf{NP}$.

**Problem 14.3 (medium; why certificates must be short).** Call $V$ a *weak verifier* for $A$ if $A = \{w : \exists c,\ V \text{ accepts } \langle w,c\rangle\}$ and $V$ runs in time polynomial in $|\langle w,c\rangle|$, with no bound on $|c|$. Show that the languages with weak verifiers are exactly the Turing-recognizable languages.

> [!example]- Solution
> ($\subseteq$) Given a weak verifier $V$ (a decider), recognize $A$ by trying $c = \epsilon, 0, 1, 00, \dots$ in shortlex order and accepting if some $V(\langle w,c\rangle)$ accepts.
> ($\supseteq$) Let $M$ recognize $A$. Let $V$ on $\langle w, c\rangle$ run $M$ on $w$ for $|c|$ steps and accept iff $M$ accepts within them. Then $w\in A\iff$ some $c = 1^t$ makes $V$ accept, and $V$ runs in time polynomial in $|w| + |c|$. So even $A_{\mathrm{TM}}$ has a weak verifier: the requirement "polynomial in $|w|$" (hence $|c|\le\mathrm{poly}(|w|)$) is what makes $\mathbf{NP}$ a class of decidable, and plausibly tractable, languages.

**Problem 14.4 (hard; why $2\times 3$).** Show by an explicit machine that checking only $2\times 2$ windows would make the Cook-Levin reduction unsound.

> [!example]- Solution
> Take $\Gamma\supseteq\{0,1,2,\sqcup\}$ and an NTM with $\delta(q_0,0) = (q_{\text{rej}},0,R)$, $\delta(q_0,1) = (q_{\text{acc}},1,R)$, $\delta(q_0,2) = (q_{\text{acc}},2,L)$. On $w = 0010$ it rejects at its first step.
> Two $2\times 2$ windows are legal because they occur in real runs: $\delta(q_0,2)$ turns `0 1 q0 2` into `0 qacc 1 2`, so the window `[0 1 / 0 qacc]` (state-free top row, right cell becomes a state) is legal; $\delta(q_0,1)$ turns `q0 1 0` into `1 qacc 0`, so `[1 0 / qacc 0]` is legal.
> Fake tableau: row 1 `# q0 0 0 1 0 _ ... #`; row 2 `# 0 qrej 0 qacc 0 _ ... #` (the real step, plus a phantom $q_{\text{acc}}$ replacing the 1 in column 5); later rows copy row 2. Every $2\times 2$ window is legal: columns 2 to 3 and 3 to 4 show the real step, columns 4 to 5 are `[0 1 / 0 qacc]`, columns 5 to 6 are `[1 0 / qacc 0]`, and the rest are unchanged or halted copies. So $\phi$ with $2\times 2$ windows is satisfied, yet $M$ rejects $w$.
> A $2\times 3$ window centred on column 5 has top `0 1 0` (no state) and bottom `0 qacc 0`: its centre changed, which is illegal. Width 3 gives every cell a window in which both of its neighbours are visible.

**Problem 14.5 (exam-hard; parallel to the "short certificate" issue in [[PS5 Problem 3 Coaching|PS5 Problem 3]]).** Let $\mathrm{LINSYS}_{\mathbb Q} = \{\langle A,b\rangle : A\in\mathbb Z^{m\times n},\ b\in\mathbb Z^m, \text{ and } Ax=b \text{ has a solution } x\in\mathbb Q^n\}$. (a) Show that if a rational solution exists, then one exists whose binary encoding (numerators and denominators) has length polynomial in the input size $L = |\langle A,b\rangle|$. (b) Conclude that $\mathrm{LINSYS}_{\mathbb Q}\in\mathbf{NP}$. (c) Explain why it is in fact in $\mathbf P$.

> [!example]- Solution
> (a) Every entry of $A$ and $b$ has at most $L$ bits, and $m, n \le L$.
> *Step 1 (determinant bound).* For a $k\times k$ integer matrix $B$ with entries of absolute value below $2^L$, expanding $\det B$ over the $k!$ permutations gives $|\det B| \le k!\,2^{kL} \le 2^{k\log_2 k + kL}$. With $k\le L$, every such determinant has $O(L^2)$ bits.
> *Step 2 (drop redundant equations).* Let $r = \operatorname{rank} A$; since the system is consistent, also $r = \operatorname{rank}[A\mid b]$. Choose $r$ linearly independent rows of $A$. Every other row is a rational combination of the chosen rows, and consistency forces its right-hand side to be the same combination of theirs. So any solution of the $r$ chosen equations satisfies all $m$. (If $r = 0$ then $A = 0$, consistency forces $b = 0$, and $x = 0$ works.)
> *Step 3 (make it square).* The chosen rows have rank $r$, so some $r$ of their columns form an invertible $r\times r$ submatrix $B$. Set the other $n - r$ variables to $0$. The remaining system $By = b'$ ($b'$ = the chosen right-hand sides) has the unique solution given by Cramer's rule, $y_j = \det(B_j)/\det(B)$, where $B_j$ is $B$ with column $j$ replaced by $b'$. All these matrices are $r\times r$ with entries taken from $A$ and $b$. By Step 1 every numerator and the common denominator have $O(L^2)$ bits, so the whole vector $x$ takes $O(nL^2) = O(L^3)$ bits.
> *Example.* $x + 2y = 3$, $2x + 4y = 6$, $3x - y = 2$. The second equation is twice the first, so keep rows 1 and 3: $B = \begin{pmatrix}1&2\\3&-1\end{pmatrix}$, $\det B = -7$. Then $x = \det\begin{pmatrix}3&2\\2&-1\end{pmatrix}/(-7) = (-7)/(-7) = 1$ and $y = \det\begin{pmatrix}1&3\\3&2\end{pmatrix}/(-7) = (-7)/(-7) = 1$. The dropped row checks: $2 + 4 = 6$.
> (b) The certificate is the vector from (a), written as fractions. The verifier evaluates each of the $m$ equations exactly over a common denominator, where every product and sum stays polynomially many bits, and compares the result with $b_i$. That is polynomial time. A no-instance has no rational solution at all, so no certificate passes. Hence $\mathrm{LINSYS}_{\mathbb Q}\in\mathbf{NP}$ (Definition 7.18).
> (c) Gaussian elimination over $\mathbb Q$ decides consistency with $O(n^3)$ arithmetic operations. The danger is bit growth in the intermediate fractions. [Edmonds (1967)](https://doi.org/10.6028/jres.071B.033) showed that with a careful implementation every intermediate number is a ratio of subdeterminants of the input, so by Step 1 it has polynomial size, and the algorithm runs in polynomial time. Fraction-free elimination variants achieve the same. So $\mathrm{LINSYS}_{\mathbb Q}\in\mathbf P$.
> *Lesson.* NP membership requires proving that **some** short certificate exists for **every** yes-instance. Here the natural certificate, a solution, works because a solution can always be chosen small. For a new problem that is a claim to prove, not something to assume.

## Self-check

**Q1.** What does NP stand for?
> [!question]- Answer
> Nondeterministic polynomial time. It does not mean "not polynomial": $\mathbf{P}\subseteq\mathbf{NP}$.

**Q2.** True or false: if $L\in\mathbf{NP}\cap\mathbf{coNP}$, then $L\in\mathbf{P}$.
> [!question]- Answer
> Not known. Whether $\mathbf{P} = \mathbf{NP}\cap\mathbf{coNP}$ is open; the decision version of factoring is in $\mathbf{NP}\cap\mathbf{coNP}$ with no known polynomial algorithm.

**Q3.** To prove a new $X\in\mathbf{NP}$ is NP-complete using SAT, do you show $X\le_{\mathrm{P}}\mathrm{SAT}$ or $\mathrm{SAT}\le_{\mathrm{P}} X$?
> [!question]- Answer
> $\mathrm{SAT}\le_{\mathrm{P}} X$. The other direction holds for every $X\in\mathbf{NP}$ (by Cook-Levin) and proves nothing about hardness.

**Q4.** Why is the encoded formula $O(n^{2k}\log n)$ bits rather than $O(n^{2k})$?
> [!question]- Answer
> It has $O(n^{2k})$ literal occurrences, and naming a variable $x_{i,j,s}$ needs $O(\log T) = O(\log n)$ bits for the indices.

**Q5.** True or false: the number of legal $2\times 3$ windows grows with $n$.
> [!question]- Answer
> False. It is at most $|C|^6$, a constant fixed by the machine. Only the number of window **positions** grows.

**Q6.** Why is $\mathrm{PRIMES}\in\mathbf{coNP}$ easy to see without Pratt or AKS?
> [!question]- Answer
> Its complement $\mathrm{COMPOSITES}$ has an obvious certificate (a factor pair), so $\mathrm{COMPOSITES}\in\mathbf{NP}$.

## Exam traps

> [!trap] "NP means not polynomial, so NP problems are hard."
> $\mathbf{P}\subseteq\mathbf{NP}$: $\emptyset$, $\{0^k1^k\}$ and $\mathrm{PATH}$ are all in $\mathbf{NP}$. "Hard" is NP-**hard**, and even that is a worst-case statement.

> [!trap] "To show $X$ is NP-hard, reduce $X$ to SAT."
> Backwards. $A\le_{\mathrm{P}} B$ means $A$ is no harder than $B$. Reduce a known NP-complete problem **to** $X$.

> [!trap] "coNP is everything that is not in NP."
> $\mathbf{coNP}$ is the set of complements of NP languages. It overlaps $\mathbf{NP}$ (it contains all of $\mathbf{P}$), and the two might even be equal.

> [!trap] "My verifier is polynomial in $|w| + |c|$, so the language is in NP."
> Without $|c|\le\mathrm{poly}(|w|)$ every recognizable language qualifies (Practice Problem 14.3). Bound the certificate and the verifier's time in $|w|$.

> [!trap] "The Cook-Levin formula needs exponentially many clauses to become CNF."
> Each window involves 6 cells over a constant alphabet, so at most $|C|^6$ clauses per window. The machine $M$ is fixed for the language; only $w$ is the input to the reduction.

> [!trap] "PRIMES (or COMPOSITES) is NP-complete."
> Both are in $\mathbf{P}$ (AKS 2004). Even before that, $\mathrm{PRIMES}\in\mathbf{NP}\cap\mathbf{coNP}$ (Pratt 1975), so NP-completeness would have implied $\mathbf{NP} = \mathbf{coNP}$.

> [!trap] "Theorem 7.35 says P = NP."
> It says **if** an NP-complete problem is in $\mathbf{P}$, then $\mathbf{P} = \mathbf{NP}$. Nobody knows whether the hypothesis holds; see [[P versus NP]].

## Connections

- Backward: [[L13 Time Complexity]] gave $\mathbf{P}$ and Theorem 7.11's exponential NTM simulation, which this lecture turns into a question.
- Backward: [[L12 The Computation History Method]] used unbounded accepting computation histories to prove undecidability; the Cook-Levin tableau is a **polynomially bounded** computation history, and it proves NP-completeness.
- Backward: [[Mapping Reducibility]] from [[L10 Undecidability and Reductions]] becomes $\le_{\mathrm{P}}$ once the reduction must run in polynomial time.
- Forward: [[L15 NP-Complete Problems]] grows the reduction tree from $\mathrm{CNFSAT}$ to 3SAT, independent set, vertex cover, 3-coloring, Hamiltonian cycle, TSP and subset sum.
- Forward: [[L16 NP-Completeness and Approximation I]] asks what to do when an optimization problem is NP-hard.
- Forward: [[L19 PSPACE-Completeness]] reuses the tableau idea for $\mathrm{TQBF}$, with quantifiers in place of one existential guess.
- Real world: modern CDCL SAT solvers turn Cook-Levin around, compiling hardware verification, planning and scheduling problems into CNF and often solving million-clause instances; public-key cryptography needs one-way functions, which can exist only if $\mathbf{P}\ne\mathbf{NP}$.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [29:23](https://www.youtube.com/watch?v=1VhnDdQsELo&t=1763s) MIT Lecture 14, NP as easy verification: recasts NP as languages whose members have short, quickly checkable certificates, using the path for HAMPATH and a factor for COMPOSITES. ([[Sipser 18404 Lecture 14 - P and NP SAT Poly-Time Reducibility|transcript]])
- [07:36](https://www.youtube.com/watch?v=1VhnDdQsELo&t=456s) MIT Lecture 14, nondeterministic running time, NTIME and NP: defines time for an NTM as the longest branch, then takes the union of $\mathrm{NTIME}(n^k)$ to get NP. ([[Sipser 18404 Lecture 14 - P and NP SAT Poly-Time Reducibility|transcript]])
- [25:59](https://www.youtube.com/watch?v=1VhnDdQsELo&t=1559s) MIT Lecture 14, COMPOSITES is in NP: guesses a factor, explains why numbers must be written in binary rather than unary, and notes that primality is in fact in P. ([[Sipser 18404 Lecture 14 - P and NP SAT Poly-Time Reducibility|transcript]])
- [34:54](https://www.youtube.com/watch?v=1VhnDdQsELo&t=2094s) MIT Lecture 14, coNP and the complement of HAMPATH: polls whether non-Hamiltonian graphs have short certificates and warns that flipping an NTM's answer does not complement its language. ([[Sipser 18404 Lecture 14 - P and NP SAT Poly-Time Reducibility|transcript]])
- [1:12:59](https://www.youtube.com/watch?v=1VhnDdQsELo&t=4379s) MIT Lecture 14, polynomial-time reducibility: adapts mapping reductions to run in polynomial time and shows that a reduction to an easy problem makes the source easy. ([[Sipser 18404 Lecture 14 - P and NP SAT Poly-Time Reducibility|transcript]])
- [08:14](https://www.youtube.com/watch?v=6Az1gtDRaAU&t=494s) MIT Lecture 16, the Cook-Levin plan and the tableau: states that every NP language reduces to SAT, then defines the $n^k\times n^k$ tableau as one accepting branch written row by row. ([[Sipser 18404 Lecture 16 - Cook-Levin Theorem|transcript]])
- [24:08](https://www.youtube.com/watch?v=6Az1gtDRaAU&t=1448s) MIT Lecture 16, the cell variables and $\phi_{\text{cell}}$: introduces one indicator variable per cell and symbol, forces exactly one per cell, and polls on why there are $O(n^{2k})$ variables. ([[Sipser 18404 Lecture 16 - Cook-Levin Theorem|transcript]])
- [47:48](https://www.youtube.com/watch?v=6Az1gtDRaAU&t=2868s) MIT Lecture 16, $\phi_{\text{move}}$ and legal $2\times 3$ windows: shows legal and illegal windows and builds the move formula as an AND over all windows of an OR over the legal ones. ([[Sipser 18404 Lecture 16 - Cook-Levin Theorem|transcript]])

## Sources

- Cook, S. A. (1971). The complexity of theorem-proving procedures. STOC '71. [link](https://doi.org/10.1145/800157.805047)
- Levin, L. A. (1973). Universal sequential search problems. Problemy Peredachi Informatsii 9(3). [link](https://www.mathnet.ru/eng/ppi914)
- Trakhtenbrot, B. A. (1984). A survey of Russian approaches to perebor (brute-force searches) algorithms. [link](https://doi.org/10.1109/MAHC.1984.10036)
- Sipser, M. (1992). The history and status of the P versus NP question. STOC '92 (contains the translation of Gödel's letter). [link](https://doi.org/10.1145/129712.129771)
- Pratt, V. R. (1975). Every prime has a succinct certificate. [link](https://doi.org/10.1137/0204018)
- Ladner, R. E. (1975). On the structure of polynomial time reducibility. [link](https://doi.org/10.1145/321864.321877)
- Agrawal, M., Kayal, N., and Saxena, N. (2004). PRIMES is in P. [link](https://doi.org/10.4007/annals.2004.160.781)
- Fortnow, L. (2009). The status of the P versus NP problem. [link](https://doi.org/10.1145/1562164.1562186)
- Cook, S. A. (2000). The P versus NP Problem, official problem description. Clay Mathematics Institute. [link](https://www.claymath.org/millennium-problems/p-vs-np/)
- ACM (1982). A.M. Turing Award: Stephen A. Cook. [link](https://amturing.acm.org/award_winners/cook_n991950.cfm)
- Edmonds, J. (1967). Systems of distinct representatives and linear algebra. *J. Res. NBS* 71B. [link](https://doi.org/10.6028/jres.071B.033)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.3 and §7.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[The Class NP]]
- [[Polynomial-Time Reductions]]
- [[Cook-Levin Theorem]]
- [[P versus NP]]
- [[The Class P]]
- [[Computation History Method]]
- [[Mapping Reducibility]]
- [[L13 Time Complexity]]
- [[L15 NP-Complete Problems]]
- [[PS4 Problem 5 Coaching]]
- [[PS5 Problem 3 Coaching]]
- [[Complexity Class Zoo]]
- [[Reduction Atlas]]
- [[Lab Hub]]
