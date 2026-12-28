---
type: "lecture"
title: "L12 The Computation History Method"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 12
sipser: "5.1, 5.2, 3.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Computation History Method]]"
  - "[[Post Correspondence Problem]]"
  - "[[Linear Bounded Automata]]"
  - "[[Mapping Reducibility]]"
  - "[[L11 The Recursion Theorem]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9904-1946-08555-9"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1016/s0019-9958(63)90169-4"
  - "https://doi.org/10.1016/S0019-9958(64)90120-2"
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
  - "https://doi.org/10.2307/1970289"
  - "http://www.mathnet.ru/eng/dan35274"
  - "https://doi.org/10.2307/2318447"
  - "https://doi.org/10.1016/0304-3975(89)90080-7"
  - "https://doi.org/10.4230/LIPIcs.STACS.2015.649"
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1007/BF00299636"
  - "http://math.mit.edu/~sipser/book.html"
  - "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=reducibility"
  - "https://computation-theory-app.vercel.app/learn?topic=pcp-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=pcp-lab"
---

# L12 The Computation History Method

**To prove that a question about a non-machine object is undecidable, arrange for its witness to be an accepting computation history of a Turing machine.** A history $C_1\#C_2\#\cdots\#C_{\text{accept}}$ is a finite string, and checking it is *local*: consecutive configurations agree everywhere except in a three-cell window around the head. So any device that can check "each block follows from the previous one", whether an LBA scanning in place, a PDA guessing one flaw, or a set of dominoes whose bottom row runs one configuration ahead, inherits the undecidability of $A_{\text{TM}}$. Lecture 12 runs this one idea through PCP, $E_{\text{LBA}}$ and $\text{ALL}_{\text{CFG}}$, and names it as the engine behind Hilbert's tenth problem.

> [!abstract] At a glance
> - Recap of `SELF = AB` and `R = ABT` (slides 1 to 3), then two PCP puzzles: the minion set that spells `minionsbananas` and Sipser's four-domino set that spells `abcaaabc`.
> - Configurations $uqv$ and accepting computation histories (Definition 5.5), and why verifying a history is a local check.
> - $\text{PCP}$ is undecidable: $A_{\text{TM}} \le_m \text{MPCP} \le_m \text{PCP}$ with dominoes whose bottom runs one configuration ahead, "Pac-Man" tiles, and the star trick (Theorem 5.15).
> - LBAs: $A_{\text{LBA}}$ is decidable by counting $qng^n$ configurations (Theorem 5.9), yet $E_{\text{LBA}}$ is undecidable (Theorem 5.10).
> - $\text{ALL}_{\text{CFG}}$ is undecidable: a PDA accepts every string that is **not** an accepting history, with every second configuration reversed (Theorem 5.13).
> - Sipser: §5.1 (computation histories, LBAs, $\text{ALL}_{\text{CFG}}$), §5.2 (PCP), §3.1 (configurations).
> - Builds on: [[L10 Undecidability and Reductions]], [[Mapping Reducibility]], [[Turing Machines]], [[Pushdown Automata]], [[CFG-PDA Equivalence]], [[L11 The Recursion Theorem]].
> - Unlocks: [[L14 NP and the Cook-Levin Theorem]] (the tableau is a time-bounded history), [[L18 Space Complexity]] (LBAs are linear space; configuration counting), [[L19 PSPACE-Completeness]].

## The story

The first undecidable problems, Turing's halting problem and Church's undecidability results of 1936, were about machines and logic. The natural worry was that undecidability was a disease of self-reference that would never infect "ordinary" mathematics. The computation history method is how it escaped.

The first escape route was a puzzle about strings. **Emil Post**, a Polish-born logician at the City College of New York who had independently described a Turing-like model in 1936 ([MacTutor: Post](https://mathshistory.st-andrews.ac.uk/Biographies/Post/)), published a five-page note in 1946, ["A Variant of a Recursively Unsolvable Problem"](https://doi.org/10.1090/S0002-9904-1946-08555-9). It introduced what we now call the **Post Correspondence Problem** over a two-letter alphabet and proved it unsolvable by encoding derivations of his normal systems into top/bottom mismatches of dominoes. PCP became the fruit fly of undecidability: easy to state on a napkin, rich enough to simulate any machine. The exact threshold is still being mapped. [Ehrenfeucht, Karhumäki and Rozenberg (1982)](https://doi.org/10.1016/0304-3975(89)90080-7) proved PCP **decidable** for two dominoes, and [Neary (STACS 2015)](https://doi.org/10.4230/LIPIcs.STACS.2015.649) proved it **undecidable** for five. Three and four dominoes are **open**.

The second route ran through memory. In [Rabin and Scott 1959](https://doi.org/10.1147/rd.32.0114), two-way read-only automata turned out to be no stronger than DFAs, and the authors remarked on the jump in power if the head may rewrite its input. John Myhill took up that remark in a 1960 Air Force technical note on **linear bounded automata**. [Landweber (1963)](https://doi.org/10.1016/s0019-9958(63)90169-4) showed deterministic LBAs accept only context-sensitive languages, and [Kuroda (1964)](https://doi.org/10.1016/S0019-9958(64)90120-2) proved that nondeterministic LBAs accept **exactly** the context-sensitive languages. Kuroda closed with two "LBA problems". The second (are context-sensitive languages closed under complement?) fell in 1987 to [Immerman (1988)](https://doi.org/10.1137/0217058) and the Slovak student [Szelepcsényi (1988)](https://doi.org/10.1007/BF00299636), who shared the 1995 Gödel Prize ([EATCS](https://eatcs.org/index.php/godel-prize?id=383)). The first (does $\text{DSPACE}(n) = \text{NSPACE}(n)$?) is **still open**.

The third route ran through grammars. [Bar-Hillel, Perles and Shamir (1961)](https://doi.org/10.1524/stuf.1961.14.14.143), the same paper that gave the CFL pumping lemma, proved that universality and equivalence of context-free grammars are undecidable by reduction from PCP; the undecidability of ambiguity followed shortly afterwards by a similar PCP reduction. The direct proof on slides 30 to 37, where a PDA hunts for a flaw in a history with alternate configurations reversed, is the version Sipser teaches.

The grand prize was **Hilbert's tenth problem** (1900): give an algorithm that decides whether a polynomial equation with integer coefficients has an integer solution. [Davis, Putnam and Robinson (1961)](https://doi.org/10.2307/1970289) showed that every recursively enumerable set is *exponential* Diophantine. In January 1970, the 22-year-old **Yuri Matiyasevich** supplied the missing piece, a Diophantine relation of exponential growth built from Fibonacci numbers ([Matiyasevich 1970](http://www.mathnet.ru/eng/dan35274)). The answer to Hilbert was "no algorithm exists" ([Davis 1973](https://doi.org/10.2307/2318447)). Slide 7 dates the theorem 1971; the proof was completed and published in **1970**, and 1971 matches later expositions. Every one of these proofs hides a computation history inside the object: in a polynomial's integer roots, in a domino match, in a string an LBA accepts, in a string a grammar misses.

> [!story] "The object is the computation history in some form"
> The lecture's recap slide states the method in one breath: "Computation History Method is useful for showing the undecidability of problems involving testing for the existence of some object. ... In each case, the object is the computation history in some form." (L12 slide 38, Stevens CS 601, after Sipser's MIT 18.404J slides.) The four objects are an integral solution ($D$), an accepted string ($E_{\text{LBA}}$), a match ($\text{PCP}$), and a rejected string ($\text{ALL}_{\text{CFG}}$).

## Picture it

![[L12-computation-history.svg]]
*Notice the polarity badges: PCP and Hilbert's $D$ get positive reductions from $A_{\text{TM}}$, while $E_{\text{LBA}}$ and $\text{ALL}_{\text{CFG}}$ get reductions into their complements. The bottom panel shows why reversing $C_2$ makes LIFO popping line up with left-to-right reading.*

![[L12-computation-history-anim.svg]]
*Watch the lag values in the step captions: 3, 3, 3, 2, 2, 0. Transition and copy tiles never shrink the lag; only the tiles that exist because $q_{\text{accept}}$ appeared (Pac-Man and closer) let the top catch up.*

```mermaid
flowchart LR
  MW["⟨M, w⟩"] --> V["Verifier for: x is an accepting history of M on w"]
  V --> L1["LBA B(M,w) accepts exactly the valid history"]
  V --> L2["PDA B(M,w) accepts every string that is NOT a valid history"]
  V --> L3["Dominoes P(M,w): bottom runs one configuration ahead"]
  L1 --> R1["L(B) nonempty iff M accepts w, so A_TM reduces to complement of E_LBA"]
  L2 --> R2["L(B) is not all strings iff M accepts w, so A_TM reduces to complement of ALL_CFG"]
  L3 --> R3["a match exists iff M accepts w, so A_TM reduces to MPCP, then to PCP"]
```
*Every arrow on the left is a computable construction from $\langle M, w\rangle$; the only thing that changes across the three problems is the polarity on the right.*

```mermaid
flowchart LR
  X["input x"] --> G{"PDA guesses where x is wrong"}
  G --> B1["Branch 1: bad format (regular check)"]
  G --> B2["Branch 2: first block is not q0 w"]
  G --> B3["Branch 3: last block has no q_accept"]
  G --> B4["Branch 4: push block i, pop against block i+1, find an illegal step"]
  B1 --> ACC["accept x"]
  B2 --> ACC
  B3 --> ACC
  B4 --> ACC
```
*Nondeterminism is an existential quantifier: one bad spot is enough to accept. That is why the PDA recognizes the invalid histories, a union of local defects, and not the valid ones.*

## Core ideas

> [!definition] Definition (Sipser §3.1; slide 24): Configuration
> A configuration of a one-tape TM is a triple (state $q$, head position $p$, tape contents $t$), encoded as the string $uqv$ where $t = uv$ and the head scans the first symbol of $v$ (a blank if $v = \epsilon$). Example: $(q_3, 6, \texttt{aaaaaabbbbb})$ is encoded $\texttt{aaaaa}\,q_3\,\texttt{abbbbb}$. The slide writes $t_1 q t_2$.

> [!definition] Definition 5.5 (Sipser): Accepting computation history
> Let $M$ be a TM and $w$ an input. An **accepting computation history** for $M$ on $w$ is a sequence of configurations $C_1, \dots, C_\ell$ where $C_1$ is the start configuration $q_0w$, each $C_{i+1}$ legally follows from $C_i$ by $\delta$, and $C_\ell$ is an accepting configuration. A rejecting history ends in $q_{\text{reject}}$ instead. Histories are **finite**: if $M$ loops on $w$, it has neither kind. A deterministic $M$ has **at most one** history on $w$.

> [!definition] Definition 5.6 (Sipser): Linear bounded automaton
> An **LBA** is a one-tape TM whose head may not move off the portion of the tape that holds the input. Equivalently, the input is bracketed by endmarkers the head cannot cross. Allowing $c|w|$ cells adds no power: pack $c$ symbols into one cell with alphabet $\Gamma^c$. See [[Linear Bounded Automata]].

> [!theorem] Lemma 5.8 (Sipser): Counting LBA configurations
> An LBA with $q$ states and $g$ tape symbols has exactly $q\cdot n\cdot g^n$ configurations on a tape of length $n$.

> [!proof]- Proof sketch
> A configuration is fixed by its state ($q$ choices), head position ($n$ choices) and tape contents ($g^n$ choices), and every combination is a distinct configuration.

> [!theorem] Theorem 5.9 (Sipser): $A_{\text{LBA}}$ is decidable
> $A_{\text{LBA}} = \{\langle B, w\rangle : B \text{ is an LBA that accepts } w\}$ is decidable.

> [!proof]- Proof sketch
> Simulate $B$ on $w$ for $qng^n$ steps (use $n = 1$ with one blank cell if $w = \epsilon$). Accept if it accepted, reject if it rejected **or is still running**. If $B$ runs $qng^n$ steps without halting it has visited $qng^n + 1$ configurations, so by pigeonhole one repeats; a deterministic machine that repeats a configuration loops forever. The decider always halts. (For a nondeterministic LBA, search the configuration graph instead.)

> [!theorem] Theorem 5.10 (Sipser): $E_{\text{LBA}}$ is undecidable
> $E_{\text{LBA}} = \{\langle B\rangle : B \text{ is an LBA and } L(B) = \emptyset\}$ is undecidable. The reduction is $A_{\text{TM}} \le_m \overline{E_{\text{LBA}}}$.

> [!proof]- Proof sketch
> From $\langle M, w\rangle$ build an LBA $B_{M,w}$ that accepts $x$ iff $x$ is an accepting history of $M$ on $w$: check that $x = C_1\#\cdots\#C_\ell$ is well formed, that $C_1 = q_0w$ (with $w$ hard-wired into $B_{M,w}$'s states), that $C_\ell$ is accepting, and that each $C_{i+1}$ follows from $C_i$ by zig-zagging between them and marking matched symbols with dotted copies. Marks live in the tape alphabet, so no extra cells are used. Then $L(B_{M,w}) \ne \emptyset$ iff $M$ accepts $w$. If $R$ decided $E_{\text{LBA}}$, then $S$ = "build $B_{M,w}$, run $R$, **flip** its answer" would decide $A_{\text{TM}}$.

> [!theorem] Theorem 5.13 (Sipser): $\text{ALL}_{\text{CFG}}$ is undecidable
> $\text{ALL}_{\text{CFG}} = \{\langle G\rangle : G \text{ is a CFG and } L(G) = \Sigma^*\}$ is undecidable, via $A_{\text{TM}} \le_m \overline{\text{ALL}_{\text{CFG}}}$. Consequently $\text{EQ}_{\text{CFG}}$ is undecidable (compare with a fixed grammar for $\Sigma^*$).

> [!proof]- Proof sketch
> Write histories as $\#C_1\#C_2^{\mathcal R}\#C_3\#C_4^{\mathcal R}\#\cdots\#$ (even-numbered configurations reversed). Build a nondeterministic PDA $D_{M,w}$ (the slides call it $B_{M,w}$) that accepts $x$ iff $x$ has **some** defect: bad format, $C_1 \ne q_0w$, no $q_{\text{accept}}$ at the end, or some adjacent pair that is not a legal step. To test a pair, push block $i$ and pop it while reading block $i+1$; LIFO order reverses block $i$, and since exactly one of the two blocks is written reversed, the symbols line up position by position. Convert $D_{M,w}$ to a CFG $G_{M,w}$ (Sipser Theorem 2.20). Then $L(G_{M,w}) = \Sigma^*$ iff $M$ has no accepting history on $w$ iff $M$ does not accept $w$. Flip the answer of an $\text{ALL}_{\text{CFG}}$ decider to decide $A_{\text{TM}}$.

> [!definition] Definition (Sipser §5.2): PCP and MPCP
> An instance is a finite set of dominoes $P = \left\{\left[\frac{t_1}{b_1}\right], \dots, \left[\frac{t_k}{b_k}\right]\right\}$. A **match** is a **nonempty** sequence $i_1, \dots, i_\ell$ (repeats allowed) with $t_{i_1}\cdots t_{i_\ell} = b_{i_1}\cdots b_{i_\ell}$. $\text{PCP} = \{\langle P\rangle : P \text{ has a match}\}$. In **MPCP** the match must start with the first domino. See [[Post Correspondence Problem]].

> [!theorem] Theorem 5.15 (Sipser): PCP is undecidable
> $\text{PCP}$ (and $\text{MPCP}$) are undecidable, via the positive reductions $A_{\text{TM}} \le_m \text{MPCP} \le_m \text{PCP}$. Both are Turing-recognizable.

> [!proof]- Proof sketch
> Build $P'_{M,w}$ whose start domino $\left[\frac{\#}{\#q_0w_1\cdots w_n\#}\right]$ puts the bottom one configuration ahead. Transition dominoes $\left[\frac{qa}{br}\right]$ and $\left[\frac{cqa}{rcb}\right]$ plus copy dominoes force the top to spell $C_i$ while the bottom spells $C_{i+1}$; none of them lets the top shorten its deficit. Only after $q_{\text{accept}}$ appears do the "Pac-Man" dominoes $\left[\frac{aq_{\text{accept}}}{q_{\text{accept}}}\right]$, $\left[\frac{q_{\text{accept}}a}{q_{\text{accept}}}\right]$ and the closer $\left[\frac{q_{\text{accept}}\#\#}{\#}\right]$ let the top catch up. So a match exists iff $M$ accepts $w$. The star trick (Construction 5 below) then forces any PCP match to begin with the start domino. Recognizability: enumerate index sequences by length.

> [!theorem] Theorem (MRDP: Davis, Putnam, Robinson 1961; Matiyasevich 1970): Hilbert's tenth problem
> $D = \{\langle p\rangle : p(x_1, \dots, x_k) = 0 \text{ has an integer solution}\}$ is undecidable. (Sipser mentions this in Chapter 3 and §5.1; the proof is not in the book.)

> [!proof]- Proof sketch
> Show that every Turing-recognizable set $S$ is Diophantine: there is a polynomial $p_S$ with $w \in S$ iff $\exists \vec{x}\;p_S(w, \vec{x}) = 0$. The variables encode an accepting computation history as huge integers (digits in a large base), and polynomial identities check the local transition rules. The hard step is expressing exponentiation by a polynomial, which Matiyasevich did with Fibonacci numbers. Then $A_{\text{TM}} \le_m D$. The lecture skips the details ("would take entire semester").

> [!theorem] Theorem (Kuroda 1964; beyond Sipser): LBAs and context-sensitive languages
> Nondeterministic LBAs recognize exactly the context-sensitive languages, i.e. $\text{NSPACE}(n)$. Whether deterministic LBAs are as strong ($\text{DSPACE}(n) \stackrel{?}{=} \text{NSPACE}(n)$) is **open**. Closure under complement was proved by Immerman and Szelepcsényi (1988).

> [!proof]- Proof sketch
> A context-sensitive (noncontracting) grammar never shrinks its sentential form, so an NLBA can guess a derivation of $w$ backwards inside $|w|$ cells. Conversely, a grammar can generate a word together with a marked track and then simulate the LBA on that track, erasing the track only if the LBA accepts. Details: Kuroda's paper.

## Constructions step by step

**1. Decider for $A_{\text{LBA}}$ (Theorem 5.9).**
1. On $\langle B, w\rangle$ read $q = |Q|$, $g = |\Gamma|$, $n = \max(|w|, 1)$.
2. Compute $N = q\cdot n\cdot g^n$ in binary.
3. Simulate $B$ on $w$ for at most $N$ steps with a binary step counter.
4. Accept if $B$ accepts; reject if $B$ rejects or the counter runs out.
- *Why it works:* pigeonhole on configurations plus determinism.
- *Cost:* time $O(N) = 2^{O(n)}$ simulation steps; decidable but exponential.

**2. History verifier $B_{M,w}$ (Theorem 5.10).**
1. Check format $C_1\#C_2\#\cdots\#C_\ell$ with exactly one state symbol per block.
2. Check $C_1 = q_0w$ symbol by symbol against $w$ stored in the finite control; check that $q_{\text{accept}}$ occurs in $C_\ell$ and in no earlier block.
3. For each $i$: repeatedly dot the leftmost undotted symbol of $C_i$ and the leftmost undotted symbol of $C_{i+1}$ and compare. Away from the head they must be equal; at the window $c\,q\,a$ around the state, remember the window in the finite control and check the corresponding window of $C_{i+1}$ against $\delta(q, a)$ (allow one extra blank at the right end when $M$ moves right off its written tape).
4. Accept iff every check passes.
- *Why it is an LBA:* dots are extra tape symbols, not extra cells; the head never leaves $x$.
- *Why it always halts:* each pass dots one more symbol, so it runs in $O(|x|^2)$ steps. (This matters in Practice problem 2.)

**3. Flaw-finding PDA $D_{M,w}$ (Theorem 5.13).**
1. Fix the encoding $\#C_1\#C_2^{\mathcal R}\#C_3\#C_4^{\mathcal R}\#\cdots\#$.
2. Nondeterministically choose one of four branches (see the second diagram above).
3. Branches 1 to 3 are regular checks done in the finite control.
4. Branch 4: skip to a guessed block $i$ (tracking parity), push it, then pop while reading block $i+1$; accept if the pair disagrees outside the head window, the window disagrees with $\delta$, or the lengths do not fit.
5. Convert $D_{M,w}$ to an equivalent CFG.
- *Size:* polynomial in $|\langle M, w\rangle|$ (the window table has $O(|Q|\cdot|\Gamma|^3)$ entries); computable from $\langle M, w\rangle$.

**4. The MPCP instance $P'_{M,w}$ (Theorem 5.15).** First normalize $M$ so it never tries to move left off cell 1, and replace $w = \epsilon$ by $\sqcup$.
1. *Part 1 (start):* $\left[\frac{\#}{\#q_0w_1\cdots w_n\#}\right]$.
2. *Part 2 (right moves):* $\left[\frac{qa}{br}\right]$ for every $\delta(q, a) = (r, b, R)$, $q \ne q_{\text{reject}}$.
3. *Part 3 (left moves):* $\left[\frac{cqa}{rcb}\right]$ for every $\delta(q, a) = (r, b, L)$ and every $c \in \Gamma$.
4. *Part 4 (copy and grow):* $\left[\frac{a}{a}\right]$ for every $a \in \Gamma$, plus $\left[\frac{\#}{\#}\right]$ and $\left[\frac{\#}{\sqcup\#}\right]$.
5. *Part 5 (Pac-Man):* $\left[\frac{aq_{\text{accept}}}{q_{\text{accept}}}\right]$ and $\left[\frac{q_{\text{accept}}a}{q_{\text{accept}}}\right]$ for every $a \in \Gamma$.
6. *Part 6 (closer):* $\left[\frac{q_{\text{accept}}\#\#}{\#}\right]$.
- *Why it works:* Parts 2 to 4 never make the top longer than the bottom, so the deficit that Part 1 creates can be paid off only by Parts 5 and 6, which need $q_{\text{accept}}$ on the bottom.
- *Size:* $O(|Q|\cdot|\Gamma|^2)$ dominoes plus a start domino of length $|w| + 3$, built in polynomial time. The slide also lists $\left[\frac{\#}{\#\sqcup}\right]$; Sipser uses only $\left[\frac{\#}{\sqcup\#}\right]$ because a one-way tape grows only to the right.

**5. MPCP to PCP: the star trick (Sipser Part 7).** For $u = u_1\cdots u_m$ write $\star u = \star u_1\star u_2\cdots\star u_m$, $u\star = u_1\star u_2\star\cdots u_m\star$, and $\star u\star$ for both. From $P' = \{[t_1/b_1], \dots, [t_k/b_k]\}$ build
$$P = \left\{\left[\frac{\star t_1}{\star b_1\star}\right]\right\} \cup \left\{\left[\frac{\star t_i}{b_i\star}\right] : 1 \le i \le k\right\} \cup \left\{\left[\frac{\star\diamond}{\diamond}\right]\right\}.$$
1. Only $\left[\frac{\star t_1}{\star b_1\star}\right]$ starts with the same symbol on top and bottom, so every PCP match starts with it (assuming no $b_i$ is empty, which holds for $P'_{M,w}$).
2. After that, the bottom always ends with one surplus $\star$, which only $\left[\frac{\star\diamond}{\diamond}\right]$ can absorb.
3. Deleting the stars from a PCP match of $P$ gives an MPCP match of $P'$ and conversely.
- *Size:* $|P| = k + 2$ dominoes, each at most about twice as long.

## Run it

> [!lab] Computation history and PCP lab
> [Open the computation-history PCP lab](../../labs/computation-history-pcp.html): pick a tiny TM, let the lab generate Sipser's Part 1 to 6 dominoes, place them one at a time while a lag meter tracks how far the bottom leads, toggle the Part 7 star padding, and use the LBA configuration counter $q\cdot n\cdot g^n$. Presets: "1. Single Right Move", "2. Two Right Moves (w = ab)", "3. Right then Left Move", "4. Right-End Blank Expansion". All vault labs are listed in [[Lab Hub]].
> Companion app: [Reducibility](https://computation-theory-app.vercel.app/learn?topic=reducibility) · [The Post Correspondence Problem](https://computation-theory-app.vercel.app/learn?topic=pcp-intro) · [Lab: PCP puzzle](https://computation-theory-app.vercel.app/learn?topic=pcp-lab)

1. **Try** preset "1. Single Right Move" ($\delta(q_0, 0) = (q_{\text{accept}}, 1, R)$, $w = 0$) and step to `MATCH`. **Predict** the lag after each of the six dominoes before you place it. **Check**: 3, 3, 3, 2, 2, 0. The lag first drops on the Pac-Man tile $\left[\frac{1\,q_{\text{accept}}}{q_{\text{accept}}}\right]$.
2. **Try** preset "3. Right then Left Move" ($w = 01$). **Predict** which Part 3 domino the second step needs. **Check**: $C_2 = 1\,q_1\,1$ and $\delta(q_1, 1) = (q_{\text{accept}}, 0, L)$, so the tile is $\left[\frac{1\,q_1\,1}{q_{\text{accept}}\,1\,0}\right]$ (with $c = 1$), giving $C_3 = q_{\text{accept}}\,1\,0$.
3. **Try** the star-padding toggle, then the LBA counter. **Predict** (a) how many padded dominoes can open a match and (b) the smallest $n$ with $q = 10$, $g = 4$ that pushes $q n g^n$ past $10^{80}$. **Check**: (a) exactly one, the padded start tile; (b) $n = 128$, since $10\cdot128\cdot4^{128} \approx 1.5\times10^{80}$ while $n = 127$ gives only about $3.7\times10^{79}$. Huge, but finite, which is the whole point of Theorem 5.9.

## Worked examples

**Worked example 1: solving Sipser's §5.2 example by "lag accounting".** $P = \left\{\left[\frac{b}{ca}\right], \left[\frac{a}{ab}\right], \left[\frac{ca}{a}\right], \left[\frac{abc}{c}\right]\right\}$.
- A match must start with a domino whose top and bottom agree on their common prefix: only $\left[\frac{a}{ab}\right]$ works. Top `a`, bottom `ab`, bottom leads by `b`.
- The next top must start with `b`: $\left[\frac{b}{ca}\right]$. Top `ab`, bottom `abca`, lead `ca`.
- Next top must start `ca`: $\left[\frac{ca}{a}\right]$. Top `abca`, bottom `abcaa`, lead `a`.
- Next: $\left[\frac{a}{ab}\right]$. Top `abcaa`, bottom `abcaaab`, lead `ab`. Only $\left[\frac{abc}{c}\right]$ starts with `ab`: top `abcaaabc`, bottom `abcaaabc`. **Match of length 5.** The same accounting shows why the minion puzzle's 8-domino match spells `minionsbananas` on both rows.

**Worked example 2: the first round of $P'_{M,w}$ for $w = 223$ (slide 27).** Let $\delta(q_0, 2) = (q_7, 4, R)$.
- Start: top `#`, bottom `# q0 2 2 3 #`. The bottom leads by $C_1\#$.
- To match `q0 2` on top, the only fitting domino is $\left[\frac{q_0\,2}{4\,q_7}\right]$; then copy tiles $\left[\frac{2}{2}\right]$, $\left[\frac{3}{3}\right]$ and $\left[\frac{\#}{\#}\right]$.
- Now top = `# q0 2 2 3 #` and bottom = `# q0 2 2 3 # 4 q7 2 3 #`. The top has spelled $C_1$ and the bottom has spelled $C_2 = 4\,q_7\,2\,3$. The lead is again one full configuration: the gap moved right without shrinking.
- If $M$ eventually reaches, say, $C_\ell = 4\,5\,q_{\text{accept}}\,3$, the Pac-Man tiles eat `5` and `3` and `4` one per round (each round the configuration shrinks by one symbol), until the bottom ends `# q_accept #` and the closer $\left[\frac{q_{\text{accept}}\#\#}{\#}\right]$ seals the match.

**Worked example 3: the alternating-reversal check on a real pair.** Let $\delta(q_0, a) = (q_1, x, R)$, $C_1 = q_0\,a\,b\,c$, so $C_2 = x\,q_1\,b\,c$.
- Without reversal the PDA pushes $q_0, a, b, c$ and pops $c, b, a, q_0$ while reading $x, q_1, b, c$: it compares `c` with `x`. Garbage.
- With $C_2^{\mathcal R} = c\,b\,q_1\,x$ it pops $c, b, a, q_0$ against $c, b, q_1, x$: `c=c`, `b=b`, and the last two positions are the head window, checked against $\delta$: the window $(a, q_0)$ must become $(q_1, x)$, which is exactly what reversing $q_0\,a \to x\,q_1$ gives. The pair is legal, so branch 4 dies here.
- Lab test case: toy $M_0$ with $\delta(q_0, 0) = (q_{\text{accept}}, 1, R)$ on $w = 00$. The valid string is $\#q_0\,0\,0\#0\,q_{\text{accept}}\,1\#$ (since $C_2 = 1\,q_{\text{accept}}\,0$ reversed). Every branch fails, the PDA rejects it, so $L(G_{M_0,00}) \ne \Sigma^*$, matching "$M_0$ accepts 00". The unreversed string $\#q_0\,0\,0\#1\,q_{\text{accept}}\,0\#$ is accepted by branch 4 (read as a reversed block it claims $C_2 = 0\,q_{\text{accept}}\,1$, which is not the successor).

## Practice problems

**Problem 12.1 (easy).** $\text{PCP}_1$ is PCP over the unary alphabet $\{1\}$: dominoes $\left[\frac{1^{a_i}}{1^{b_i}}\right]$. Prove $\text{PCP}_1$ is decidable, in fact in linear time.

> [!example]- Solution
> Over one letter, strings are equal iff their lengths are equal. Let $d_i = a_i - b_i$. A sequence using domino $i$ exactly $c_i \ge 0$ times ($\sum c_i \ge 1$) is a match iff $\sum_i c_i d_i = 0$. **Claim:** a match exists iff some $d_i = 0$, or some $d_i > 0$ and some $d_j < 0$. ($\Leftarrow$) If $d_i = 0$, domino $i$ alone is a match. If $d_i > 0 > d_j$, use domino $i$ exactly $-d_j$ times and domino $j$ exactly $d_i$ times: $(-d_j)d_i + d_i d_j = 0$. ($\Rightarrow$) If all $d_i > 0$ (or all $< 0$), every nonempty sequence has positive (negative) sum. The decider computes the $d_i$ in one pass and checks signs.

**Problem 12.2 (medium).** Prove $\text{INFINITE}_{\text{LBA}} = \{\langle B\rangle : L(B) \text{ infinite}\}$ and $\text{ALL}_{\text{LBA}} = \{\langle B\rangle : L(B) = \Sigma^*\}$ are undecidable. Do not assume an arbitrary LBA halts.

> [!example]- Solution
> *$\text{INFINITE}_{\text{LBA}}$:* from $\langle M, w\rangle$ build $B'$: on input $x$, check $x = y\$0^k$ with one `$` and only 0s after it; treat `$` as a right endmarker and run the history verifier $B_{M,w}$ on $y$; accept iff it accepts. If $M$ accepts $w$ with history $y^*$, then $L(B') = \{y^*\$0^k : k \ge 0\}$ is infinite; otherwise $L(B') = \emptyset$. So $A_{\text{TM}} \le_m \text{INFINITE}_{\text{LBA}}$.
> *$\text{ALL}_{\text{LBA}}$:* the verifier $B_{M,w}$ **always halts** (Construction 2), so swapping its accept and reject states gives an LBA $\overline{B}_{M,w}$ with $L(\overline{B}_{M,w}) = \overline{L(B_{M,w})}$. If $M$ accepts $w$, the valid history is missing from $L(\overline{B}_{M,w})$; otherwise $L(\overline{B}_{M,w}) = \Sigma^*$. So $A_{\text{TM}} \le_m \overline{\text{ALL}_{\text{LBA}}}$. Swapping states of an arbitrary LBA would be wrong: inputs on which it loops stay rejected in both machines.

**Problem 12.3 (medium-hard; adapted from Sipser Chapter 5 exercises and Bar-Hillel, Perles, Shamir 1961).** Prove $\text{EQ}_{\text{CFG}}$, $\text{DISJOINT}_{\text{CFG}} = \{\langle G_1, G_2\rangle : L(G_1)\cap L(G_2) = \emptyset\}$ and $\text{AMBIG}_{\text{CFG}}$ undecidable.

> [!example]- Solution
> *$\text{EQ}_{\text{CFG}}$:* $\langle G\rangle \mapsto \langle G, G_{\text{all}}\rangle$ with $L(G_{\text{all}}) = \Sigma^*$ shows $\text{ALL}_{\text{CFG}} \le_m \text{EQ}_{\text{CFG}}$.
> *$\text{DISJOINT}_{\text{CFG}}$:* given $P$ with $k$ dominoes, add fresh index symbols $a_1, \dots, a_k$. Let $G_{\text{top}}$: $T \to t_iTa_i \mid t_ia_i$ and $G_{\text{bot}}$: $B \to b_iBa_i \mid b_ia_i$. Their languages are $t_{i_1}\cdots t_{i_\ell}\,a_{i_\ell}\cdots a_{i_1}$ and the same with $b$'s. A common string splits uniquely into a $\Sigma$-part and an index part; the index part fixes the sequence and the $\Sigma$-part says the tops equal the bottoms. So the intersection is nonempty iff $P$ has a match: $\text{PCP} \le_m \overline{\text{DISJOINT}_{\text{CFG}}}$.
> *$\text{AMBIG}_{\text{CFG}}$:* let $G_P$ have $S \to T \mid B$. Each of $G_{\text{top}}$, $G_{\text{bot}}$ is unambiguous (the index suffix, read from the right, dictates every rule). So a string has two leftmost derivations iff it is derived both via $T$ and via $B$, iff $P$ has a match: $\text{PCP} \le_m \text{AMBIG}_{\text{CFG}}$.

**Problem 12.4 (hard).** Classify $\text{PCP}$, $E_{\text{LBA}}$ and $\text{ALL}_{\text{CFG}}$ as recognizable, co-recognizable, or neither.

> [!example]- Solution
> **$\text{PCP}$: recognizable, not co-recognizable.** Enumerate index sequences by length and accept on a match. If it were also co-recognizable it would be decidable (Sipser Theorem 4.22), contradicting Theorem 5.15.
> **$E_{\text{LBA}}$: co-recognizable, not recognizable.** For $\overline{E_{\text{LBA}}}$: run the $A_{\text{LBA}}$ decider on $\langle B, w_1\rangle, \langle B, w_2\rangle, \dots$ in order; accept if one accepts (each call halts, so no dovetailing is needed). Not recognizable, else decidable.
> **$\text{ALL}_{\text{CFG}}$: co-recognizable, not recognizable.** For $\overline{\text{ALL}_{\text{CFG}}}$: run the $A_{\text{CFG}}$ decider (CNF plus CYK) on $w_1, w_2, \dots$ and accept when one is rejected. Not recognizable, else decidable.
> (Malformed encodings go to the complement side in each case.)

**Problem 12.5 (exam-hard; related to Greibach's theorem).** $\text{REG}_{\text{CFG}} = \{\langle G\rangle : L(G) \text{ regular}\}$. (a) Explain why reusing $G_{M,w}$ from Theorem 5.13 does not reduce $A_{\text{TM}}$ to $\text{REG}_{\text{CFG}}$. (b) Prove $\text{REG}_{\text{CFG}}$ undecidable.

> [!example]- Solution
> (a) A deterministic $M$ has at most one accepting history $x^*$. If $M$ rejects or loops, $L(G_{M,w}) = \Sigma^*$; if $M$ accepts, $L(G_{M,w}) = \Sigma^* \setminus \{x^*\}$, which is **cofinite, hence regular**. Both cases land in $\text{REG}_{\text{CFG}}$, so the map distinguishes nothing.
> (b) Reduce $\text{ALL}_{\text{CFG}} \le_m \text{REG}_{\text{CFG}}$. Let $K = \{0^n1^n\}$ and $\overline{K} = \{0,1\}^*\setminus K$, which is context-free. With fresh symbols $0, 1, \#$, map $G$ to $G'$ with
> $$L(G') = L(G)\,\#\,\{0,1\}^* \;\cup\; \Sigma^*\,\#\,\overline{K},$$
> built by $S' \to S_G\#A \mid C\#S_{\overline K}$. If $L(G) = \Sigma^*$ then $L(G') = \Sigma^*\#\{0,1\}^*$, regular. If $u_0 \notin L(G)$ and $L(G')$ were regular, then $L(G') \cap u_0\#\{0,1\}^* = u_0\#\overline{K}$ would be regular, hence so would its complement inside $u_0\#\{0,1\}^*$, namely $u_0\#K$, and stripping the fixed prefix would make $K$ regular. Contradiction. So $L(G')$ is regular iff $L(G) = \Sigma^*$.

## Self-check

1. An LBA has $q$ states and $g$ tape symbols. How many configurations does it have on an input of length $n \ge 1$: $qgn$, $qng^n$, $q^nng$, or $2^{qng}$?

> [!question]- Answer
> $q\cdot n\cdot g^n$: state, head position, tape contents (Lemma 5.8).

2. True or false: since $A_{\text{LBA}}$ is decidable, $E_{\text{LBA}}$ is decidable too.

> [!question]- Answer
> False. $A_{\text{LBA}}$ fixes one input, so the tape length is fixed. $E_{\text{LBA}}$ asks about inputs of every length, and an input can be an arbitrarily long computation history of an unrestricted TM.

3. Why does the PDA in the $\text{ALL}_{\text{CFG}}$ proof accept the strings that are **not** accepting histories?

> [!question]- Answer
> Validity needs every adjacent pair checked, which one stack cannot do in one pass. Invalidity needs one bad spot, which a nondeterministic PDA can guess and check with one push-and-pop.

4. Why are the even-numbered configurations written reversed?

> [!question]- Answer
> Pushing $C_i$ and popping it reverses it. If $C_{i+1}$ is written reversed relative to $C_i$, the popped symbols meet the read symbols in matching positions.

5. What does the domino $\left[\frac{\#}{\sqcup\#}\right]$ do in $P'_{M,w}$?

> [!question]- Answer
> It inserts a blank before the `#` at the right end of the next configuration, giving the head a cell to scan when $M$ moves right past its written tape.

6. True or false: PCP is known to be undecidable already for 5 dominoes and decidable for 2.

> [!question]- Answer
> True (Neary 2015; Ehrenfeucht, Karhumäki and Rozenberg 1982). The cases of 3 and 4 dominoes are open.

## Exam traps

> [!trap] "LBAs are weak like DFAs, so $E_{\text{LBA}}$ must be decidable."
> Only $A_{\text{LBA}}$ is decidable, because fixing $w$ caps the configurations at $qng^n$. In $E_{\text{LBA}}$ the input length is unbounded, so one LBA can verify histories of any length.

> [!trap] "An LBA cannot check a TM with unbounded tape: it only has $|w|$ cells."
> $B_{M,w}$'s input is not $w$; it is the whole candidate history $x$, which is as long as it needs to be. $B_{M,w}$ checks $x$ in place.

> [!trap] "$A_{\text{TM}} \le_m E_{\text{LBA}}$ and $A_{\text{TM}} \le_m \text{ALL}_{\text{CFG}}$."
> Both reductions go into the **complements**: $M$ accepts $w$ iff $L(B_{M,w}) \ne \emptyset$ iff $L(G_{M,w}) \ne \Sigma^*$, so the decider $S$ flips the oracle's answer. Only $A_{\text{TM}} \le_m \text{MPCP} \le_m \text{PCP}$ keeps the answer. (Undecidability follows either way, since decidable languages are closed under complement.)

> [!trap] "The empty sequence is a match."
> A match is a **nonempty** sequence. Otherwise every instance would match trivially.

> [!trap] "MPCP and PCP are obviously the same problem."
> Without forcing the start domino, a copy tile $\left[\frac{a}{a}\right]$ is a match of length one whether or not $M$ accepts. The star trick is what makes the second reduction work.

> [!trap] "Swap accept and reject to complement any LBA."
> An LBA can loop. Swapping works only for an LBA proved to halt on every input, such as $B_{M,w}$, or after adding a $qng^n$ step counter.

> [!trap] "When $M$ accepts $w$, $L(G_{M,w})$ is not regular."
> It is $\Sigma^*$ minus one string, which is regular. Undecidability of $\text{REG}_{\text{CFG}}$ needs an extra nonregular gadget (Practice problem 12.5).

## Connections

- **Back:** [[L10 Undecidability and Reductions]] gives $A_{\text{TM}}$, mapping reductions and the "flip the oracle" pattern used for $E_{\text{LBA}}$ and $\text{ALL}_{\text{CFG}}$.
- **Back:** [[L07 PDA and CFG Equivalence]] lets us design a PDA and get a CFG for free; [[L09 Church-Turing Thesis and Decidability]] gives the deciders for $A_{\text{CFG}}$ used in Practice problem 12.4.
- **Back:** [[L11 The Recursion Theorem]] (recapped on slides 1 to 3) proves undecidability by self-reference; this lecture proves it for objects that cannot refer to themselves.
- **Forward:** [[L14 NP and the Cook-Levin Theorem]] lays a polynomial-length history out as a tableau and checks the same 3-cell windows with Boolean clauses.
- **Forward:** [[L18 Space Complexity]] identifies LBAs with linear space and turns configuration counting into the configuration graph of Savitch's theorem; [[L19 PSPACE-Completeness]] encodes reachability between configurations in a quantified formula.
- **Real world:** because $\text{AMBIG}_{\text{CFG}}$ and $\text{EQ}_{\text{CFG}}$ are undecidable, parser generators (Yacc/Bison, ANTLR) restrict grammars to LR($k$) or LL($k$) classes they can check. Equivalence of *deterministic* PDAs is decidable, a hard theorem of [Sénizergues (ICALP 1997)](https://doi.org/10.1007/3-540-63165-8_221).

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [17:45](https://www.youtube.com/watch?v=MGqoLm2aAgc&t=1065s) MIT Lecture 10, configurations and accepting computation histories: defines a configuration as a snapshot of state, head and tape, fixes the string format with the state left of the head, then chains configurations with # into a history. ([[Sipser 18404 Lecture 10 - Computation History Method|transcript]])
- [28:23](https://www.youtube.com/watch?v=MGqoLm2aAgc&t=1703s) MIT Lecture 10, linear bounded automata and why $A_{\text{LBA}}$ is decidable: defines a TM confined to its input cells, then counts states times head positions times tape contents to bound how long a non-looping run can last. ([[Sipser 18404 Lecture 10 - Computation History Method|transcript]])
- [34:51](https://www.youtube.com/watch?v=MGqoLm2aAgc&t=2091s) MIT Lecture 10, $E_{\text{LBA}}$ is undecidable: builds the LBA that accepts only accepting histories of M on w and explains it is handed to the emptiness decider, never run. ([[Sipser 18404 Lecture 10 - Computation History Method|transcript]])
- [1:08:32](https://www.youtube.com/watch?v=MGqoLm2aAgc&t=4112s) MIT Lecture 10, $\text{ALL}_{\text{CFG}}$ is undecidable: switches to a PDA that accepts every string failing to be an accepting history and tests whether it accepts everything. ([[Sipser 18404 Lecture 10 - Computation History Method|transcript]])
- [1:14:49](https://www.youtube.com/watch?v=MGqoLm2aAgc&t=4489s) MIT Lecture 10, why every other configuration is written reversed: shows the stack pops a configuration backwards and fixes this by reversing the even-numbered blocks. ([[Sipser 18404 Lecture 10 - Computation History Method|transcript]])
- [1:18:13](https://www.youtube.com/watch?v=MGqoLm2aAgc&t=4693s) MIT Lecture 10, why the PDA accepts the junk rather than the histories: answers a student by noting that a bad string fails in one guessable place, while a good one must be checked everywhere. ([[Sipser 18404 Lecture 10 - Computation History Method|transcript]])
- [06:52](https://www.youtube.com/watch?v=MGqoLm2aAgc&t=412s) MIT Lecture 10, the Post Correspondence Problem: defines dominoes and matches, then builds a match for a four-domino example step by step. ([[Sipser 18404 Lecture 10 - Computation History Method|transcript]])
- [54:25](https://www.youtube.com/watch?v=MGqoLm2aAgc&t=3265s) MIT Lecture 10, building the dominoes $P_{M,w}$: starts from the opening domino for w = 223, adds transition, copy and # dominoes, then the Pac-Man and closing dominoes. ([[Sipser 18404 Lecture 10 - Computation History Method|transcript]])

## Sources

- Post, E. L. (1946). A Variant of a Recursively Unsolvable Problem. *Bull. AMS* 52(4). [link](https://doi.org/10.1090/S0002-9904-1946-08555-9)
- Rabin, M. O. and Scott, D. (1959). Finite Automata and Their Decision Problems. *IBM J. Res. Dev.* 3(2). [link](https://doi.org/10.1147/rd.32.0114)
- Bar-Hillel, Y., Perles, M. and Shamir, E. (1961). On Formal Properties of Simple Phrase Structure Grammars. [link](https://doi.org/10.1524/stuf.1961.14.14.143)
- Davis, M., Putnam, H. and Robinson, J. (1961). The Decision Problem for Exponential Diophantine Equations. *Annals of Math.* 74(3). [link](https://doi.org/10.2307/1970289)
- Landweber, P. S. (1963). Three Theorems on Phrase Structure Grammars of Type 1. [link](https://doi.org/10.1016/s0019-9958(63)90169-4)
- Kuroda, S.-Y. (1964). Classes of Languages and Linear-Bounded Automata. [link](https://doi.org/10.1016/S0019-9958(64)90120-2)
- Matiyasevich, Yu. V. (1970). Enumerable sets are Diophantine. *Doklady Akad. Nauk SSSR* 191(2). [link](http://www.mathnet.ru/eng/dan35274)
- Davis, M. (1973). Hilbert's Tenth Problem is Unsolvable. *Amer. Math. Monthly* 80(3). [link](https://doi.org/10.2307/2318447)
- Ehrenfeucht, A., Karhumäki, J. and Rozenberg, G. (1982). The (generalized) Post correspondence problem with lists consisting of two words is decidable. *TCS* 21. [link](https://doi.org/10.1016/0304-3975(89)90080-7)
- Immerman, N. (1988). Nondeterministic Space is Closed under Complementation. [link](https://doi.org/10.1137/0217058)
- Szelepcsényi, R. (1988). The Method of Forced Enumeration for Nondeterministic Automata. [link](https://doi.org/10.1007/BF00299636)
- EATCS (1995). Gödel Prize: Immerman and Szelepcsényi. [link](https://eatcs.org/index.php/godel-prize?id=383)
- Neary, T. (2015). Undecidability in Binary Tag Systems and the Post Correspondence Problem for Five Pairs of Words. STACS 2015. [link](https://doi.org/10.4230/LIPIcs.STACS.2015.649)
- Sénizergues, G. (1997). The equivalence problem for deterministic pushdown automata is decidable. ICALP 1997. [link](https://doi.org/10.1007/3-540-63165-8_221)
- O'Connor, J. J. and Robertson, E. F. MacTutor biography of Emil Leon Post. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Post/)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §3.1, §5.1, §5.2. [link](http://math.mit.edu/~sipser/book.html)
- Sipser, M. (2020). 18.404J Theory of Computation, MIT OCW (source of slides 6 to 38). [link](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)

## Related

- [[Computation History Method]]
- [[Post Correspondence Problem]]
- [[Linear Bounded Automata]]
- [[Mapping Reducibility]]
- [[Reducibility]]
- [[Decidable and Recognizable Languages]]
- [[Pushdown Automata]]
- [[Context-Free Grammars]]
- [[Cook-Levin Theorem]]
- [[L11 The Recursion Theorem]]
- [[L14 NP and the Cook-Levin Theorem]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[Lab Hub]]
