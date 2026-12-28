---
type: "lecture"
title: "L13 Time Complexity"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 13
sipser: "7.1, 7.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Big-O and Time Complexity]]"
  - "[[The Class P]]"
  - "[[Turing Machine Variants]]"
  - "[[Chomsky Normal Form]]"
  - "[[L12 The Computation History Method]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.4153/CJM-1965-045-4"
  - "https://doi.org/10.1145/321356.321362"
  - "https://doi.org/10.1016/S0019-9958(67)80007-X"
  - "https://doi.org/10.1145/1008328.1008329"
  - "https://plato.stanford.edu/entries/computational-complexity/"
  - "https://doi.org/10.4007/annals.2004.160.781"
  - "https://amturing.acm.org/award_winners/hartmanis_1059260.cfm"
  - "https://www.cs.princeton.edu/~wayne/kleinberg-tardos/"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=complexity"
  - "https://computation-theory-app.vercel.app/learn?topic=p-np"
  - "https://computation-theory-app.vercel.app/learn?topic=cyk-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=tm-variants"
---

# L13 Time Complexity

Computability asked *whether* a language can be decided; complexity asks *how many steps* a decider needs, as a function of the **input length** $n$. Lecture 13 defines worst-case running time and big-O, shows that the exact time of a problem depends on the machine model ($\{0^k1^k\}$ takes $O(n\log n)$ on one tape but $O(n)$ on two), and then shows that **polynomial** time does not depend on the model, which makes $\mathbf{P} = \bigcup_k \mathrm{TIME}(n^k)$ a robust class. The lecture's punchline is a gap: removing extra tapes costs only a square (Theorem 7.8), but removing nondeterminism costs an exponential in the best known simulation (Theorem 7.11). That gap is the P versus NP question.

> [!abstract] At a glance
> - Time = number of transitions; running time $f(n)$ = the worst case over all inputs of length $n$; we compare functions with big-O.
> - $\{0^k1^k\}$ three ways: crossing off pairs ($O(n^2)$, one tape), halving with a parity check ($O(n\log n)$, one tape), copy-and-match ($O(n)$, two tapes).
> - Theorem 7.8 (multitape to one tape costs $O(t^2)$) versus Theorem 7.11 (NTM to DTM costs $2^{O(t)}$), the Extended Church-Turing Thesis, and $\mathbf{P}$.
> - Members of $\mathbf{P}$: $\mathrm{PATH}$ (graph search), $\mathrm{RELPRIME}$ (Euclid, measured in **bits**), every CFL (CYK dynamic programming).
> - Sipser: §7.1 (Definitions 7.1, 7.2, 7.7; Theorems 7.8, 7.11), §7.2 (Definition 7.12; Theorems 7.14, 7.15, 7.16).
> - Builds on: [[Turing Machine Variants]], [[Chomsky Normal Form]], [[L08 Turing Machines]], [[L09 Church-Turing Thesis and Decidability]]. Unlocks: [[L14 NP and the Cook-Levin Theorem]], [[The Class NP]], [[P versus NP]], [[L18 Space Complexity]].

## The story

For thirty years after Turing's 1936 paper, the theory of computation asked a yes-or-no question: is there an algorithm at all? Once electronic computers existed, that question stopped being enough. Euclid's algorithm decides whether two 500-digit numbers are coprime in a few thousand divisions; trial division by every candidate up to $\sqrt{a}$ would outlast the universe. Both procedures halt on every input, so computability theory cannot tell them apart.

The vocabulary for growth rates was borrowed from analytic number theory. Paul Bachmann introduced the symbol $O$ in 1894 and Edmund Landau popularized it in 1909. In 1976 Donald Knuth asked computer scientists to adopt $\Omega$ and $\Theta$ alongside it and traced the notation's history ([Knuth 1976](https://doi.org/10.1145/1008328.1008329)).

Complexity theory became a field in 1965. Juris Hartmanis and Richard Stearns, working at the General Electric Research Laboratory in Schenectady, New York, defined time-bounded classes of multitape Turing machines, proved that more time buys strictly more power (the first time hierarchy theorem), and studied how changing the number of tapes changes running time ([Hartmanis and Stearns 1965](https://doi.org/10.1090/S0002-9947-1965-0170805-7)). A year later Fred Hennie and Stearns showed that **two** tapes can simulate any fixed number of tapes with only a logarithmic-factor slowdown ([Hennie and Stearns 1966](https://doi.org/10.1145/321356.321362)); a **single** tape, by contrast, can genuinely need the square, which is why Sipser's Theorem 7.8 is stated with $O(t^2(n))$. Hartmanis and Stearns shared the 1993 ACM Turing Award for founding the field ([ACM](https://amturing.acm.org/award_winners/hartmanis_1059260.cfm)).

The claim that *polynomial* time is the right mathematical stand-in for "feasible" arrived independently from two directions in 1964 and 1965 ([SEP: Computational Complexity Theory](https://plato.stanford.edu/entries/computational-complexity/)). The logician Alan Cobham went looking for a machine-independent class of feasible functions and found the polynomial-time computable ones. The combinatorialist Jack Edmonds, at the National Bureau of Standards, published the blossom algorithm for maximum matching in general graphs and argued in the same paper that a "good" algorithm is one whose running time grows algebraically rather than exponentially in the size of the input ([Edmonds 1965](https://doi.org/10.4153/CJM-1965-045-4)). Their shared idea, now called the Cobham-Edmonds thesis, is exactly the slide definition $\mathbf{P} = \bigcup_k \mathrm{TIME}(n^k)$.

The first victories came fast. Tadao Kasami (1965), Daniel Younger (1967) and John Cocke independently showed that every context-free language can be recognized in cubic time by filling a table bottom-up ([Younger 1967](https://doi.org/10.1016/S0019-9958(67)80007-X)), turning the exponential derivation search of [[L09 Church-Turing Thesis and Decidability]] into the CYK table of slides 22 to 25. The most famous confirmation came much later. In 2002 Manindra Agrawal and his undergraduate students Neeraj Kayal and Nitin Saxena at IIT Kanpur proved that primality testing is in $\mathbf{P}$ ([Agrawal, Kayal and Saxena 2004](https://doi.org/10.4007/annals.2004.160.781)), settling a problem that, like $\mathrm{RELPRIME}$ on slide 19, looks exponential if you naively try divisors. Both stories carry the same lesson as this lecture: measure the input in **bits**, and ask whether the algorithm is polynomial in that length.

> [!story] Two questions that started a field
> Alan Cobham opened his 1964 Jerusalem congress talk by asking: "is it harder to multiply than to add? and second, why?" (quoted in [SEP: Computational Complexity Theory](https://plato.stanford.edu/entries/computational-complexity/)). Answering "harder" needs a yardstick that does not change when you switch computers. Polynomial time in the input length is that yardstick, and the instructor's slide 18 adds the honest caveat: "No, $n^{100}$ is not efficient, but at least it's not exponential!"

## Picture it

![[L13-input-size-and-simulation.svg]]
*Notice the left panel: the input is 100 bits long, so trial division up to $\sqrt a = 2^{n/2}$ is exponential in $n$ (about $2^{50} \approx 1.1\times10^{15}$ divisions, roughly 36 years at $10^6$ per second) while Euclid needs at most about $2n$ divisions. The right panel contrasts the polynomial cost of Theorem 7.8 with the exponential cost of Theorem 7.11.*

![[L13-0k1k-race-anim.svg]]
*Notice that head travel, not "number of ideas", is what a one-tape machine pays for: the pairing machine shuttles once per pair, the halving machine once per halving, and the two-tape machine never shuttles at all.*

```mermaid
flowchart LR
    K["k-tape DTM, time t(n)"] -->|"Thm 7.8: pack tapes onto one"| B["1-tape DTM, time O(t²)"]
    R["RAM, C, Java, time t(n)"] -->|"Extended Church-Turing thesis"| B
    N["1-tape NTM, time t(n)"] -->|"Thm 7.11: search the choice tree"| E["1-tape DTM, time 2^O(t)"]
    B --> P["polynomial stays polynomial: P is model-invariant"]
    E --> Q["polynomial becomes exponential: P vs NP is open"]
```
*Notice that every arrow on the top two rows squares or raises the time to a fixed power, so a polynomial stays a polynomial. Only the nondeterministic row leaves polynomial time, and nobody knows whether that loss is necessary.*

```mermaid
flowchart LR
    I["CNF grammar G, input w of length n"] --> L1["length 1: T(i,i) = variables A with A → w_i"]
    L1 --> LL["length ℓ = 2..n, every start i, end j = i+ℓ−1"]
    LL --> S["every split k with i ≤ k ≤ j−1, every rule A → BC"]
    S --> U["add A if B ∈ T(i,k) and C ∈ T(k+1,j)"]
    U --> D["accept iff S ∈ T(1,n)"]
```
*Notice the three nested loops (length, start, split) over a constant-size rule set: $O(n^2)$ cells times $O(n)$ splits gives $O(n^3)$, the proof that every CFL is in $\mathbf{P}$.*

## Core ideas

> [!definition] Definition 7.1 (Sipser): Running time
> Let $M$ be a deterministic TM that halts on every input. The **running time** (time complexity) of $M$ is $f:\mathbb{N}\to\mathbb{N}$, where $f(n)$ is the **maximum** number of steps $M$ uses on any input of length $n$. We say $M$ runs in time $f(n)$, or is an $f(n)$-time TM. Time is measured as a function of the input **length**, never of a number's numeric value.

> [!definition] Definition 7.2 (Sipser): Big-O
> For $f, g:\mathbb{N}\to\mathbb{R}^+$ (Sipser's $\mathbb{R}^+$ means the nonnegative reals), $f(n) = O(g(n))$ if there are positive integers $c$ and $n_0$ with $f(n) \le c\,g(n)$ for every $n \ge n_0$. Read it as "$g$ is an asymptotic upper bound for $f$". Little-o (Sipser §7.1): $f(n) = o(g(n))$ if $\lim_{n\to\infty} f(n)/g(n) = 0$. See [[Big-O and Time Complexity]].

> [!theorem] Polynomial versus exponential (L13 slides 5 and 6)
> For every fixed $k$: $n^k = O(2^n)$, and in fact $n^k = 2^{k\log_2 n} = 2^{o(n)}$. Example from the slide: $n^{1000} < 2^n$ for every $n > 2^{15}$.

> [!proof]- Proof sketch
> $n^{1000} < 2^n \iff 1000\log_2 n < n$. At $n = 2^{15} = 32768$ the left side is $15000 < 32768$, and $n/\log_2 n$ is increasing for $n \ge 3$, so the inequality persists. In general $\lim_{n\to\infty} k\log_2 n / n = 0$, which is the little-o statement.

> [!definition] Definition 7.7 (Sipser): Time complexity class
> For $t:\mathbb{N}\to\mathbb{R}^+$, $\mathrm{TIME}(t(n))$ is the set of languages decided by an $O(t(n))$-time **single-tape deterministic** TM. Slide 10: $\{0^k1^k : k\ge 0\} \in \mathrm{TIME}(n\log n)$ and $\{w\#w : w\in\{0,1\}^*\} \in \mathrm{TIME}(n^2)$.

> [!theorem] Theorem 7.8 (Sipser): Multitape to single tape
> Let $t(n) \ge n$. Every $t(n)$-time multitape TM has an equivalent $O(t^2(n))$-time single-tape TM.

> [!proof]- Proof sketch
> Use the L08 simulation: the $k$ tapes are written side by side on one tape, separated by `#`, with a dotted symbol marking each virtual head. In $t(n)$ steps each virtual tape uses at most $t(n)$ cells, so the packed region has length $O(t(n))$ for fixed $k$. One simulated step = one sweep to read the $k$ dotted symbols + one sweep to update them, plus at most $k$ right-shifts of the suffix when a virtual head runs onto a `#`. That is $O(t(n))$ per step, so $t(n)\cdot O(t(n)) + O(n) = O(t^2(n))$ total (the $O(n)$ formatting cost is absorbed because $t(n)\ge n$).

> [!definition] Definition 7.9 (Sipser): Running time of an NTM
> Let $N$ be a nondeterministic decider (every branch halts on every input). Its running time $f(n)$ is the maximum number of steps used on **any branch** of its computation on any input of length $n$.

> [!theorem] Theorem 7.11 (Sipser): NTM to deterministic TM
> Let $t(n) \ge n$. Every $t(n)$-time nondeterministic single-tape TM has an equivalent $2^{O(t(n))}$-time deterministic single-tape TM.

> [!proof]- Proof sketch
> Let $b$ be the largest number of choices in $N$'s transition function (a constant). The computation tree has depth at most $t(n)$, so at most $\sum_{i\le t(n)} b^i = O(b^{t(n)})$ nodes. A 3-tape DTM visits the nodes breadth-first, replaying each node's choice string from the root in $O(t(n))$ steps: total $O(t(n)\,b^{t(n)}) = 2^{O(t(n))}$. Converting 3 tapes to 1 by Theorem 7.8 squares this, and $(2^{O(t(n))})^2 = 2^{O(t(n))}$.

> [!definition] Extended Church-Turing Thesis (L13 slide 17; discussed informally in Sipser §7.2)
> All "reasonable" deterministic models (multitape TMs, random-access machines, Scheme, C++, Java) are **polynomially equivalent**: if $L$ is decided in time $t(n)$ on one of them, then $L \in \mathrm{TIME}(t^k(n))$ for a fixed $k$. This is a thesis about models, not a theorem. Probabilistic and quantum models are where it is debated (Shor's factoring algorithm); the deterministic version is the one this course uses.

> [!definition] Definition 7.12 (Sipser): The class P
> $$\mathbf{P} = \bigcup_{k\ge 1}\mathrm{TIME}(n^k).$$
> $\mathbf{P}$ is invariant across all reasonable deterministic models, and it roughly captures "realistically solvable". See [[The Class P]].

> [!theorem] Theorem 7.14 (Sipser): $\mathrm{PATH} \in \mathbf{P}$
> $\mathrm{PATH} = \{\langle G,s,t\rangle : G \text{ is a directed graph with a directed path from } s \text{ to } t\} \in \mathbf{P}$.

> [!proof]- Proof sketch
> Mark $s$. Repeat: scan all edges, and for each edge $(u,v)$ with $u$ marked and $v$ unmarked, mark $v$; stop when a pass marks nothing. Accept iff $t$ is marked. At most $m = |V|$ passes (a simple path has fewer than $m$ edges), each polynomial in the input length. Breadth-first or depth-first search does it in $O(|V|+|E|)$ on a RAM. Contrast: brute force over all paths can examine $m^m$ candidate sequences.

> [!theorem] Theorem 7.15 (Sipser): $\mathrm{RELPRIME} \in \mathbf{P}$
> $\mathrm{RELPRIME} = \{\langle a,b\rangle : a, b \text{ are relatively prime}\} \in \mathbf{P}$, with $a, b$ in binary.

> [!proof]- Proof sketch
> Run Euclid: replace $(a,b)$ by $(b, a \bmod b)$ until $b = 0$; accept iff the result is 1. Correctness: any common divisor of $a, b$ divides $r = a - qb$, and conversely, so $\gcd(a,b) = \gcd(b,r)$. Time: for $a \ge b > 0$, $r = a \bmod b < a/2$ (if $b \le a/2$ then $r < b \le a/2$; if $b > a/2$ then $q = 1$ and $r = a - b < a/2$). So every two steps both numbers lose at least one bit, giving at most about $2\log_2 b$ iterations, each a polynomial-time division. Trial division up to $\sqrt a$ is **not** polynomial: $\sqrt a = 2^{(\log_2 a)/2}$ is exponential in the bit length.

> [!theorem] Theorem 7.16 (Sipser): Every context-free language is in P
> For each CFG $G$, $L(G) \in \mathbf{P}$.

> [!proof]- Proof sketch
> Convert $G$ to [[Chomsky Normal Form]] (a constant-time preprocessing step, since $G$ is fixed). On input $w$ of length $n \ge 1$, fill $T(i,j)$ = the set of variables deriving $w_i\cdots w_j$, by increasing length $j - i + 1$. A variable derives a substring of length at least 2 iff its first rule is some $A \to BC$ with $B \Rightarrow^* w_i\cdots w_k$ and $C\Rightarrow^* w_{k+1}\cdots w_j$ for some split $k$, which is what the table checks. Accept iff $S \in T(1,n)$; for $w = \epsilon$ accept iff $S\to\epsilon$ is a rule. Time $O(n^3)$. The L09 decider that tries all derivations of length $2n - 1$ is exponential because there can be exponentially many derivations.

> [!theorem] One tape cannot beat $n\log n$ on a nonregular language (a classical one-tape lower bound; Sipser §7.1 states it and leaves the proof as an end-of-chapter problem)
> Any language decided in $o(n\log n)$ time by a single-tape deterministic TM is regular. Since $\{0^k1^k\}$ is not regular, the halving-and-parity machine's $O(n\log n)$ is optimal for one tape, and the two-tape $O(n)$ machine shows that $\mathrm{TIME}(\cdot)$ classes are model-dependent.

## Constructions step by step

**Construction 1: $\{0^k1^k\}$ in $O(n\log n)$ on one tape** (slide 9, Sipser §7.1).
1. Scan; reject if a 0 appears to the right of a 1. Return to the left end. ($\le 2n$ steps.)
2. While both some 0 and some 1 remain uncrossed: (a) scan, and reject if the total number of uncrossed symbols is odd; (b) scan again, crossing off every other 0 starting with the first and every other 1 starting with the first. ($\le 4n$ steps per round.)
3. Accept iff no 0s and no 1s remain.
- *Why it is correct:* with $a$ uncrossed 0s and $b$ uncrossed 1s, a round replaces $(a,b)$ by $(\lfloor a/2\rfloor, \lfloor b/2\rfloor)$, and the parity check rejects unless $a \equiv b \pmod 2$. Reading the parity bits from round to round reads off the binary expansions of $a$ and $b$ from the least significant bit, so the machine accepts iff $a = b$.
- *Time:* each round halves $\max(a,b)$, so at most $1 + \log_2 n$ rounds; total $2n + 4n(1+\log_2 n) + n = O(n\log n)$.

**Construction 2: Theorem 7.8 (pack $k$ tapes onto one).**
1. Rewrite the input as `#` $\dot w_1 w_2\cdots w_n$ `#` $\dot\sqcup$ `#` $\cdots$ `#` (one region per tape, a dot on each virtual head).
2. Per simulated step: sweep left to right recording the $k$ dotted symbols in the finite control; sweep again applying $M$'s transition, rewriting symbols and moving dots.
3. If a dot must move onto a `#`, shift the rest of the tape one cell right and write a blank there.
- *Size:* the packed region has $O(t(n))$ cells, so each step costs $O(t(n))$ and the run costs $O(t^2(n))$.

**Construction 3: Theorem 7.11 (breadth-first search of the choice tree).**
1. Tape 1 holds $w$ (never changed), tape 2 is scratch, tape 3 holds an address in $\{1,\dots,b\}^*$.
2. For each address in shortlex order up to length $t(n)$: copy $w$ to tape 2 and replay $N$ following the address; accept if that branch accepts.
3. Reject when every address has been tried without acceptance (every branch halts within $t(n)$ steps, so this is a decider).
4. Convert the 3-tape machine to one tape with Theorem 7.8.
- *Size:* $O(b^{t(n)})$ addresses $\times$ $O(t(n))$ replay $= 2^{O(t(n))}$.

**Construction 4: Euclid's algorithm for $\mathrm{RELPRIME}$.**
1. Order so that $a \ge b$. While $b > 0$: compute $r = a \bmod b$ by binary long division and set $(a,b)\leftarrow(b,r)$.
2. Accept iff $a = 1$.
- *Time:* $O(n)$ iterations, each $O(n^2)$ bit operations for $n$-bit numbers, so $O(n^3)$ on a RAM and polynomial on one tape.

**Construction 5: CYK for a fixed CNF grammar.** See the second Mermaid picture.
- *Correctness:* induction on the substring length; in CNF every derivation of a length-$\ge 2$ string starts with a binary rule, and there are no unit rules.
- *Time:* $\binom{n+1}{2}$ cells $\times$ at most $n - 1$ splits $\times$ $|R|$ rules $= O(n^3)$ for fixed $G$; still polynomial ($O(|R|\,n^3)$) when a CNF grammar is part of the input.

## Run it

> [!lab] Labs for this lecture
> - Vault lab: [Open the multitape simulation lab](../../labs/multitape-simulation.html). It runs Theorem 7.8 live: a 2-tape machine, its packed single tape with dotted heads, and a running count of single-tape steps $s$ against simulated steps $t$, so you can watch $s/t^2$ stay bounded.
> - Next lecture's lab, for the NTM side of the gap: [Open the Cook-Levin tableau lab](../../labs/cook-levin-tableau.html). All labs are listed in [[Lab Hub]].
> - Companion app: [Time complexity](https://computation-theory-app.vercel.app/learn?topic=complexity), [P and NP](https://computation-theory-app.vercel.app/learn?topic=p-np), [Lab: CYK parsing](https://computation-theory-app.vercel.app/learn?topic=cyk-lab), [Variants of Turing machines](https://computation-theory-app.vercel.app/learn?topic=tm-variants).

1. **Try** the $\{0^n1^n\}$ preset in the multitape lab on `000111`, then on `00001111`. **Predict** how the ratio $s/t^2$ changes as the input grows (it should stay roughly constant, because the packed tape grows linearly with $t$). **Check** the counter at ACCEPT.
2. **Try** the "Binary Copy + Increment" preset and watch for delimiter shifts. **Predict** whether a shift costs $O(1)$ or $O(t)$ single-tape steps (it is $O(t)$: the whole suffix moves one cell). **Check** that the total still fits $O(t^2)$, because there are at most $k$ shifts per simulated step.
3. **Try** the app's CYK lab with $S\to RT$, $R\to TR\mid a$, $T\to TR\mid b$ on `baba`. **Predict** the top cell before you fill it: it is $\{S, R, T\}$, not just $\{S\}$ (see Worked example 3). **Check** whether the tool lists all three.

## Worked examples

**Worked example 1: exact step counts and where the crossover lies** (slides 8 and 9). Take $w = 0^{k}1^{k}$, $n = 2k$.
- Pairing machine: $2n$ (phase 1) $+\ \frac{n}{2}(n+1)$ (each of $n/2$ round trips costs about $n+1$) $+\ n$ (phase 3) $= \frac{n^2}{2} + \frac{7n}{2}$. At $n = 16$: $32 + 136 + 16 = 184$ steps.
- Halving machine, slide bound: $2n + 4n(1 + \log_2 n) + n = 7n + 4n\log_2 n$. At $n = 16$: $112 + 256 = 368$, *more* than the pairing machine.
- The halving bound wins once $\frac{n^2}{2} + \frac{7n}{2} > 7n + 4n\log_2 n$, i.e. $n > 7 + 8\log_2 n$. At $n = 52$: $52 < 7 + 8(5.70) = 52.6$ (pairing still smaller); at $n = 54$: $54 > 7 + 8(5.75) = 53.0$ (halving smaller). Lesson: big-O hides constants, which is exactly why the definition only promises "for all $n \ge n_0$".

**Worked example 2: Euclid on the worst case.** Consecutive Fibonacci numbers are the slowest inputs for Euclid. Run $\langle 89, 55\rangle$:
$89 = 1\cdot 55 + 34$, $55 = 1\cdot 34 + 21$, $34 = 1\cdot 21 + 13$, $21 = 1\cdot 13 + 8$, $13 = 1\cdot 8 + 5$, $8 = 1\cdot 5 + 3$, $5 = 1\cdot 3 + 2$, $3 = 1\cdot 2 + 1$, $2 = 2\cdot 1 + 0$.
- Nine divisions; the bound $2\log_2 55 + 1 \approx 12.6$ holds. $\gcd = 1$, so $\langle 89, 55\rangle \in \mathrm{RELPRIME}$.
- Check the halving claim on the first two steps: $(89, 55) \to (55, 34) \to (34, 21)$, and $34 < 89/2$.
- Input size: about $7 + 6 = 13$ bits. Trial division would test divisors up to $\sqrt{89}$, which is tiny here but grows like $2^{n/2}$.

**Worked example 3: the complete CYK table for `baba`** (slides 22 to 25), grammar $S\to RT$, $R\to TR\mid a$, $T\to TR\mid b$.
- Length 1: $T(1,1) = \{T\}$, $T(2,2) = \{R\}$, $T(3,3) = \{T\}$, $T(4,4) = \{R\}$.
- Length 2: $T(1,2)$ from $T\cdot R$ gives $\{R, T\}$; $T(2,3)$ from $R\cdot T$ gives $\{S\}$; $T(3,4) = \{R, T\}$.
- Length 3: $T(1,3)$: split 1 gives $T\cdot S$ (no rule), split 2 gives $\{R,T\}\cdot T \ni RT$, so $\{S\}$. $T(2,4)$: split 2 gives $R\cdot\{R,T\}\ni RT$, split 3 gives $S\cdot R$ (no rule), so $\{S\}$.
- Length 4: split 2 gives $\{R,T\}\cdot\{R,T\}$, which contains $RT$ (so $S$) **and** $TR$ (so $R$ and $T$). Splits 1 and 3 add nothing. So $T(1,4) = \{S, R, T\}$.
- The slide shows only $S$ in $T(1,4)$. That is enough to accept, but a CYK table must contain **every** variable; graders check the full set.

## Practice problems

**Problem 13.1 (easy to medium; parallel to [[PS4 Problem 2 Coaching|PS4 Problem 2]]).** Show that $\mathrm{LINCONG} = \{\langle a,b,m\rangle : m \ge 1 \text{ and } ax \equiv b \pmod m \text{ has an integer solution } x\}$ is in $\mathbf{P}$, with $a, b, m$ in binary.

> [!example]- Solution
> **Fact:** $ax\equiv b \pmod m$ is solvable iff $d = \gcd(a,m)$ divides $b$. If $d \mid b$, write $b = kd$; Bézout gives $u, v$ with $au + mv = d$, so $a(ku) \equiv b$. If $ax - b = qm$, then $d$ divides $a$ and $m$, hence divides $b = ax - qm$. (For $a = 0$: $d = m$ and the congruence reads $0 \equiv b$, consistent.)
> **Algorithm:** check the encoding and $m \ge 1$; compute $d$ by Euclid; compute $b \bmod d$ by long division; accept iff it is 0.
> **Time:** with $n = |\langle a,b,m\rangle|$, Euclid makes $O(n)$ divisions of $O(n)$-bit numbers, $O(n^2)$ bit operations each, so $O(n^3)$ on a RAM. A polynomial-time algorithm on a multitape TM or RAM gives a polynomial-time single-tape TM (Theorem 7.8 and the Extended Church-Turing Thesis), so $\mathrm{LINCONG}\in\mathbf{P}$.

**Problem 13.2 (medium; parallel to [[PS4 Problem 3 Coaching|PS4 Problem 3]]).** (a) Show $\mathrm{SUBSET}_{\mathrm{DFA}} = \{\langle M_1, M_2\rangle : M_1, M_2 \text{ are DFAs over } \Sigma \text{ and } L(M_1)\subseteq L(M_2)\}\in\mathbf{P}$. (b) Show $\mathrm{PREFIXCLOSED}_{\mathrm{DFA}} = \{\langle M\rangle : M \text{ is a DFA and } xy \in L(M) \Rightarrow x\in L(M)\}\in\mathbf{P}$.

> [!example]- Solution
> (a) $L(M_1)\subseteq L(M_2) \iff L(M_1)\cap\overline{L(M_2)} = \emptyset$. Build the product DFA on $Q_1\times Q_2$ with start $(q_1, q_2)$, $\delta((p,q),a) = (\delta_1(p,a),\delta_2(q,a))$, and accept states $F_1\times(Q_2\setminus F_2)$. It recognizes $L(M_1)\cap\overline{L(M_2)}$ (complementing a DFA is free, see [[L01 Introduction and Deterministic Finite Automata]]). Run BFS from the start state and accept iff no accept state of the product is reachable. Size: $|Q_1||Q_2|$ states and $|\Sigma||Q_1||Q_2|$ edges, polynomial in the input; BFS is linear in that.
> (b) Claim: $L(M)$ is prefix-closed iff every state that is both **reachable** from $q_0$ and **co-reachable** (some accept state is reachable from it) lies in $F$. If $q$ is reachable by $x$ and reaches $F$ by $y$, then $xy\in L(M)$, so prefix closure forces $x\in L(M)$, i.e. $q\in F$. Conversely, if $xy\in L(M)$, then $q = \hat\delta(q_0,x)$ is reachable and co-reachable, so $q\in F$ and $x\in L(M)$. Algorithm: BFS from $q_0$ (set $R$), BFS from $F$ on reversed edges (set $C$), accept iff $R\cap C\subseteq F$. Time $O(|Q||\Sigma|)$.

**Problem 13.3 (medium; a classic Sipser Chapter 7 problem).** Prove that $\mathbf{P}$ is closed under star: if $A\in\mathbf{P}$ then $A^*\in\mathbf{P}$.

> [!example]- Solution
> Trying every way to cut $w$ into pieces is exponential ($2^{n-1}$ cuttings). Use dynamic programming instead. Let $M_A$ decide $A$ in time $O(n^k)$. On $w = w_1\cdots w_n$: if $n = 0$ accept. Set $D[0] = \text{true}$. For $j = 1,\dots,n$: $D[j] = \text{true}$ iff some $i < j$ has $D[i] = \text{true}$ and $M_A$ accepts $w_{i+1}\cdots w_j$. Accept iff $D[n] = \text{true}$.
> *Correctness* by induction on $j$: $w_1\cdots w_j\in A^*$ iff it splits as (a prefix in $A^*$) followed by (a nonempty last block in $A$). Empty blocks never help, so requiring $i < j$ loses nothing.
> *Time:* $\binom{n+1}{2}$ calls to $M_A$ on strings of length at most $n$, so $O(n^{k+2})$.

**Problem 13.4 (medium-hard; parallel to [[PS4 Problem 4 Coaching|PS4 Problem 4]]).** A Horn clause has at most one positive literal. Prove $\mathrm{HORNSAT} = \{\langle\phi\rangle : \phi \text{ is a satisfiable conjunction of Horn clauses}\}\in\mathbf{P}$.

> [!example]- Solution
> Read each clause as an implication: $(x_i)$ is "true $\Rightarrow x_i$"; $(\overline{x_{i_1}}\vee\cdots\vee\overline{x_{i_r}}\vee y)$ is "$x_{i_1}\wedge\cdots\wedge x_{i_r}\Rightarrow y$"; an all-negative clause is "$x_{i_1}\wedge\cdots\wedge x_{i_r}\Rightarrow$ false".
> **Algorithm (minimal model):** set every variable false. Repeat until nothing changes: if some clause with a positive literal $y$ has every body variable true and $y$ false, set $y$ true. Finally accept iff every all-negative clause has at least one false variable.
> **Correctness:** by induction on the loop, every variable the algorithm sets true is true in **every** satisfying assignment, so if an all-negative clause ends with all its variables true, no assignment satisfies $\phi$ and rejecting is right. If the check passes, every implication clause holds (otherwise the loop would continue) and every all-negative clause has a false variable, so the final assignment satisfies $\phi$.
> **Time:** each round makes at least one variable true, so at most $m \le n$ rounds of an $O(n)$ scan: $O(n^2)$.

**Problem 13.5 (exam-hard).** Let $\mathrm{PAL} = \{w\in\{0,1\}^* : w = w^R\}$. (a) Decide $\mathrm{PAL}$ in $O(n)$ time on a 2-tape TM. (b) Decide it in $O(n^2)$ on one tape. (c) Show every one-tape TM for $\mathrm{PAL}$ needs $\Omega(n^2)$ steps on some inputs, so the square in Theorem 7.8 cannot be removed.

> [!example]- Solution
> (a) Copy $w$ to tape 2 while tape 1's head walks right; move tape 1's head back to the left end while tape 2's head stays at the right end; then walk tape 1 right and tape 2 left, comparing. About $3n$ steps.
> (b) Repeatedly remember and cross off the leftmost unmarked symbol, walk to the rightmost unmarked symbol, check it matches and cross it off, walk back. $\lceil n/2\rceil$ rounds of $O(n)$ steps. (Or apply Theorem 7.8 to (a).)
> (c) Crossing sequences (Hennie 1965). Use inputs $x\,0^m\,x^R$ with $x\in\{0,1\}^m$, $n = 3m$. For a cell boundary $j$ inside the middle block, let $C_j(x)$ be the sequence of states in which the head crosses boundary $j$. *Claim:* $x\ne y$ implies $C_j(x)\ne C_j(y)$. Otherwise splice the run on $x0^mx^R$ left of $j$ with the run on $y0^my^R$ right of $j$: the machine behaves identically on each side and accepts $x0^my^R$, which is not a palindrome. *Counting:* with $q = |Q|$, fewer than $q^L$ crossing sequences have length below $L$. Take $L = m/(2\log_2 q)$, so $q^L = 2^{m/2}$: for each of the $m+1$ middle boundaries, at least $2^m - 2^{m/2}$ strings $x$ have $|C_j(x)|\ge L$. Every crossing is a step, so the average running time over $x$ is at least $(m+1)(1-2^{-m/2})L = \Omega(m^2) = \Omega(n^2)$, and some input attains at least the average.

## Self-check

**Q1.** True or false: if $L$ is decided in $O(n)$ time by a 2-tape TM, then $L\in\mathrm{TIME}(n)$.
> [!question]- Answer
> False. $\mathrm{TIME}(\cdot)$ is defined with single-tape machines. Theorem 7.8 only gives $L\in\mathrm{TIME}(n^2)$, and $\mathrm{PAL}$ shows that the square can be necessary.

**Q2.** Why is trial division up to $\sqrt a$ not a polynomial-time algorithm for $\mathrm{RELPRIME}$?
> [!question]- Answer
> The input length is $n = \Theta(\log a + \log b)$ bits, and $\sqrt a = 2^{(\log_2 a)/2} = 2^{\Omega(n)}$ divisions is exponential in $n$.

**Q3.** An NTM runs in time $O(n^3)$. What deterministic one-tape bound does Theorem 7.11 give: $O(n^6)$, $2^{O(n)}$, $2^{O(n^3)}$, or $O(3^n)$?
> [!question]- Answer
> $2^{O(n^3)}$: the theorem maps time $t(n)$ to $2^{O(t(n))}$.

**Q4.** True or false: $n^{1000} = O(2^n)$.
> [!question]- Answer
> True. $n^{1000} < 2^n$ for all $n > 2^{15}$ (slide 5), so $c = 1$, $n_0 = 2^{15}+1$ work.

**Q5.** In Euclid's algorithm with $a\ge b>0$, how large can $r = a \bmod b$ be compared with $a$?
> [!question]- Answer
> Strictly less than $a/2$: if $b\le a/2$ then $r<b\le a/2$; if $b > a/2$ then $r = a-b < a/2$.

**Q6.** True or false: CYK for a fixed CNF grammar fills $O(n^2)$ cells in $O(n^3)$ total time, which proves every CFL is in $\mathbf{P}$.
> [!question]- Answer
> True. Each of the $\binom{n+1}{2}$ cells tries at most $n-1$ splits against a constant number of rules.

## Exam traps

> [!trap] "The algorithm is $O(N)$ in the number $N$, so it is linear time."
> Inputs are written in binary, so the input length is $n \approx \log_2 N$ and $O(N) = O(2^n)$ is exponential. Only a unary encoding $1^N$ makes $N$ the input length. This "pseudo-polynomial" trap returns for $\mathrm{SUBSET\text{-}SUM}$ in [[L15 NP-Complete Problems]].

> [!trap] "$\mathrm{TIME}(t(n))$ is the same on every model."
> Only $\mathbf{P}$ (and other classes closed under polynomial change) is model-invariant. $\{0^k1^k\}$ is in linear time on 2 tapes, but no one-tape machine decides it in $o(n\log n)$.

> [!trap] "Polynomial means fast and exponential means slow."
> $n^{100}$ is in $\mathbf{P}$ and hopeless in practice; $2^n$ is tiny at $n = 10$. The distinction is asymptotic and structural: polynomials are closed under composition and survive every change of reasonable model.

> [!trap] "The halving machine can skip the parity check."
> Without it, $(a,b) = (5,4)$ halves to $(2,2)$, then $(1,1)$, then $(0,0)$, and the machine accepts `000001111`, which is not in the language.

> [!trap] "A CYK cell only needs the variable that makes the parse work."
> Each cell must hold the union over **all** splits and **all** rules. Slide 25 shows only $S$ in $T(1,4)$; the full entry is $\{S,R,T\}$. Remember the $w = \epsilon$ case separately.

> [!trap] "Theorem 7.11 proves that nondeterminism gives an exponential speedup."
> It gives an exponential *upper bound* on the cost of removing nondeterminism. Whether a polynomial simulation exists is the open P versus NP question; see [[P versus NP]].

## Connections

- Backward: [[L08 Turing Machines]] and [[Turing Machine Variants]] built the multitape and NTM simulations that this lecture re-analyzes for time.
- Backward: [[L09 Church-Turing Thesis and Decidability]] decided $A_{\mathrm{CFG}}$ by trying all derivations of length $2n - 1$, which is exponential; CYK makes it cubic.
- Backward: [[Chomsky Normal Form]] guarantees binary parse trees, which is what makes CYK's split loop complete.
- Forward: [[L14 NP and the Cook-Levin Theorem]] turns the Theorem 7.8 versus 7.11 gap into the definition of $\mathbf{NP}$ and the question [[P versus NP]].
- Forward: [[L15 NP-Complete Problems]] reuses the bits-versus-value lesson for $\mathrm{SUBSET\text{-}SUM}$ and knapsack.
- Forward: [[L18 Space Complexity]] swaps time for space, where removing nondeterminism costs only a square ([[Savitch's Theorem]]).
- Real world: parser generators and natural-language parsers descend from CYK; Euclid's algorithm and fast modular arithmetic run inside every RSA and Diffie-Hellman handshake; AKS showed primality is in $\mathbf{P}$, although practical systems still use faster randomized tests.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [04:46](https://www.youtube.com/watch?v=asjAc90L8rE&t=286s) MIT Lecture 12, worst-case running time and big-O: groups inputs by length, takes the maximum step count, and brings in big-O while stating the $n^2$ bound for $\{0^k1^k\}$. ([[Sipser 18404 Lecture 12 - Time Complexity|transcript]])
- [31:45](https://www.youtube.com/watch?v=asjAc90L8rE&t=1905s) MIT Lecture 12, time complexity classes $\mathrm{TIME}(t(n))$: defines running in time $t(n)$ on a one-tape machine and draws the nested classes, noting every regular language sits in linear time. ([[Sipser 18404 Lecture 12 - Time Complexity|transcript]])
- [14:54](https://www.youtube.com/watch?v=asjAc90L8rE&t=894s) MIT Lecture 12, the $O(n\log n)$ halving machine: crosses off every other symbol each pass and uses the parity of what remains to catch unequal counts. ([[Sipser 18404 Lecture 12 - Time Complexity|transcript]])
- [19:58](https://www.youtube.com/watch?v=asjAc90L8rE&t=1198s) MIT Lecture 12, why one tape cannot beat $n\log n$ here: states that anything a one-tape machine decides in $o(n\log n)$ time is regular, without proving it. ([[Sipser 18404 Lecture 12 - Time Complexity|transcript]])
- [24:15](https://www.youtube.com/watch?v=asjAc90L8rE&t=1455s) MIT Lecture 12, two tapes give $O(n)$, so time depends on the model: copies the 0s to a second tape and matches them in one pass, then contrasts this model dependence with computability. ([[Sipser 18404 Lecture 12 - Time Complexity|transcript]])
- [46:30](https://www.youtube.com/watch?v=asjAc90L8rE&t=2790s) MIT Lecture 12, Theorem 7.8: multitape to one tape squares the time: reanalyzes the old simulation: each simulated step costs a scan of $O(t(n))$ cells, and there are $t(n)$ steps. ([[Sipser 18404 Lecture 12 - Time Complexity|transcript]])
- [52:57](https://www.youtube.com/watch?v=asjAc90L8rE&t=3177s) MIT Lecture 12, the class $\mathbf{P}$: defines P as the union of $\mathrm{TIME}(n^k)$ and argues it is the same for every reasonable deterministic model and a rough test for practical solvability. ([[Sipser 18404 Lecture 12 - Time Complexity|transcript]])
- [58:16](https://www.youtube.com/watch?v=asjAc90L8rE&t=3496s) MIT Lecture 12, $\mathrm{PATH} \in \mathbf{P}$: defines directed s-t reachability and solves it by repeatedly marking nodes reachable from marked ones. ([[Sipser 18404 Lecture 12 - Time Complexity|transcript]])

## Sources

- Hartmanis, J., and Stearns, R. E. (1965). On the computational complexity of algorithms. [link](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- Edmonds, J. (1965). Paths, trees, and flowers. [link](https://doi.org/10.4153/CJM-1965-045-4)
- Hennie, F. C., and Stearns, R. E. (1966). Two-tape simulation of multitape Turing machines. [link](https://doi.org/10.1145/321356.321362)
- Younger, D. H. (1967). Recognition and parsing of context-free languages in time $n^3$. [link](https://doi.org/10.1016/S0019-9958(67)80007-X)
- Knuth, D. E. (1976). Big Omicron and big Omega and big Theta. [link](https://doi.org/10.1145/1008328.1008329)
- Agrawal, M., Kayal, N., and Saxena, N. (2004). PRIMES is in P. [link](https://doi.org/10.4007/annals.2004.160.781)
- Dean, W. (2021). Computational Complexity Theory. Stanford Encyclopedia of Philosophy. [link](https://plato.stanford.edu/entries/computational-complexity/)
- ACM (1993). A.M. Turing Award: Juris Hartmanis. [link](https://amturing.acm.org/award_winners/hartmanis_1059260.cfm)
- Wayne, K., Kleinberg, J., and Tardos, E. (2005). Lecture slides for Algorithm Design (slide 7 reproduces Table 2.1 of Kleinberg and Tardos, *Algorithm Design*). [link](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.1 and §7.2. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Big-O and Time Complexity]]
- [[The Class P]]
- [[The Class NP]]
- [[P versus NP]]
- [[Turing Machine Variants]]
- [[Chomsky Normal Form]]
- [[L12 The Computation History Method]]
- [[L14 NP and the Cook-Levin Theorem]]
- [[PS4 Problem 2 Coaching]]
- [[PS4 Problem 3 Coaching]]
- [[PS4 Problem 4 Coaching]]
- [[Complexity Class Zoo]]
- [[Lab Hub]]
- [[Misconception Catalog]]
