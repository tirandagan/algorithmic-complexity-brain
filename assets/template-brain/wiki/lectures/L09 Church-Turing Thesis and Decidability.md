---
type: "lecture"
title: "L09 Church-Turing Thesis and Decidability"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 9
sipser: "3.2 (enumerators), 3.3, 4.1, 4.2 (countability and diagonalization)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Church-Turing Thesis]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[Diagonalization and the Halting Problem]]"
  - "[[Turing Machines]]"
  - "[[L08 Turing Machines]]"
  - "[[L10 Undecidability and Reductions]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9904-1902-00923-3"
  - "https://doi.org/10.1007/978-3-662-41928-1"
  - "https://doi.org/10.2307/2371045"
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "http://eudml.org/doc/144383"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1090/S0002-9904-1944-08111-1"
  - "https://doi.org/10.2307/1970289"
  - "http://www.mathnet.ru/rus/dan35274"
  - "https://plato.stanford.edu/entries/church-turing/"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=decidability"
  - "https://computation-theory-app.vercel.app/learn?topic=dec-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=tm-intro"
---

# L09 Church-Turing Thesis and Decidability

Because every reasonable model of step-by-step computation is equivalent to the Turing machine (the **Church-Turing thesis**), we may describe algorithms in plain English and treat machines, grammars and automata as strings $\langle O\rangle$ that other machines read. That lets us ask questions *about* automata, and for DFAs and CFGs the basic questions (membership, emptiness, DFA equivalence) are **decidable**. Two more tools complete the picture: a language is recognizable exactly when some machine can **list** it, which needs **dovetailing**; and a counting argument (Cantor's diagonal) shows there are only countably many machines but uncountably many languages, so **almost every language is not even recognizable**.

> [!abstract] At a glance
> - The thesis "algorithm = program = Turing machine" and the three levels of description (formal, implementation, high level). From here on, proofs use high-level descriptions.
> - Encodings $\langle O\rangle$ and decidable problems: $A_{\text{DFA}}, A_{\text{NFA}}, A_{\text{REX}}, E_{\text{DFA}}, EQ_{\text{DFA}}, A_{\text{CFG}}, E_{\text{CFG}}$; every CFL is decidable. "Life on Mars": decidability is about existence, not knowledge.
> - Enumerators and Theorem 3.21: recognizable $\iff$ enumerable, proved with the dovetailing "fishing net".
> - Countability: TMs are countable, languages are not (Cantor 1891), so some (in fact most) languages are not Turing-recognizable.
> - Sipser: §3.2 (Theorem 3.21), §3.3 (thesis, Hilbert's tenth problem), §4.1 (Theorems 4.1 to 4.9), §4.2 (Theorem 4.17, Corollary 4.18).
> - Builds on: [[L08 Turing Machines]], [[Subset Construction]], [[Myhill-Nerode and DFA Minimization]], [[Chomsky Normal Form]]. Unlocks: [[L10 Undecidability and Reductions]], [[Diagonalization and the Halting Problem]], [[L13 Time Complexity]].

## The story

On 8 August 1900, at the International Congress of Mathematicians in Paris, David Hilbert set the agenda for a century. His published address lists 23 problems; he had time to present 10 of them in the lecture, which is why the L08 slides say "10 problems". The tenth asked for an algorithm before anyone had defined the word ([Hilbert 1900, trans. Newson 1902](https://doi.org/10.1090/S0002-9904-1902-00923-3)). In 1928 Hilbert and Wilhelm Ackermann sharpened the dream into the *Entscheidungsproblem*: a mechanical procedure deciding the validity of any first-order formula ([Hilbert and Ackermann 1928](https://doi.org/10.1007/978-3-662-41928-1)). Gödel's incompleteness theorems of 1931 ended the hope for a complete axiom system, but the decision question stayed open until 1936, when [Church](https://doi.org/10.2307/2371045) and [Turing](https://doi.org/10.1112/plms/s2-42.1.230) gave formal definitions of "effectively calculable" and proved that no such procedure exists. Stephen Kleene later named the identification of the informal and formal notions "Church's thesis"; today we credit both ([SEP: The Church-Turing Thesis](https://plato.stanford.edu/entries/church-turing/)).

Hilbert's tenth problem took longer. Martin Davis, Hilary Putnam and Julia Robinson showed that every recursively enumerable set is *exponential* Diophantine ([Davis, Putnam and Robinson 1961](https://doi.org/10.2307/1970289)), and in 1970 the 22-year-old Yuri Matiyasevich removed the exponentiation using Fibonacci numbers ([Matiyasevich 1970](http://www.mathnet.ru/rus/dan35274)). The resulting MRDP theorem says the set $D$ of integer polynomials with an integer root is recognizable but undecidable. Seventy years after Paris, the answer to Hilbert's tenth question is "no such process exists".

The counting argument on the last slides is older still. Georg Cantor proved in 1874 that the real numbers cannot be listed, and in a four-page note of 1891 he gave the diagonal proof that works for **every** set: no set maps onto its own power set ([Cantor 1891](http://eudml.org/doc/144383); [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)). Forty-five years later Turing reused the same diagonal move inside computation, which is the subject of [[L10 Undecidability and Reductions]].

Between those two ideas sits the decidable coastline. Michael Rabin and Dana Scott's 1959 paper, cited for their 1976 Turing Award, showed that emptiness, finiteness and equivalence of finite automata can be decided ([Rabin and Scott 1959](https://doi.org/10.1147/rd.32.0114)), and in 1961 Bar-Hillel, Perles and Shamir showed that membership and emptiness for context-free grammars are decidable while equivalence and intersection-emptiness are not. Finally, Emil Post's 1944 address replaced arithmetic formulas with the picture of a machine that *lists* a set one element at a time, popularizing the term "recursively enumerable" and inspiring the enumerators of this lecture ([Post 1944](https://doi.org/10.1090/S0002-9904-1944-08111-1)).

> [!story] Hilbert's tenth problem, in his words
> "Given a diophantine equation with any number of unknown quantities and with rational integral numerical coefficients: to devise a process according to which it can be determined by a finite number of operations whether the equation is solvable in rational integers." — David Hilbert, *Mathematical Problems* (1900), trans. Mary Frances Winston Newson, *Bull. AMS* 8 (1902), p. 458 ([doi](https://doi.org/10.1090/S0002-9904-1902-00923-3)). Hilbert asked for an algorithm; the eventual answer (1970) was a proof that none exists.

## Picture it

![[L09-decidability-landscape.svg]]
*Notice the two scales: on the left the nested classes we can name, with landmark languages in each ring; on the right, all of them together are a single countable speck (measure 0) inside the uncountable set of all languages. Panel 3 compares the lecture's and Sipser's deciders for $EQ_{\text{DFA}}$.*

![[L09-dovetailing-net-anim.svg]]
*Watch column $s_2$: it loops forever, yet the growing square "net" still reaches $(s_3, t = 4)$ and $(s_5, t = 2)$. Every accepting cell $(s_k, t)$ is caught at stage $\max(k, t)$.*

```mermaid
flowchart LR
    R["⟨R, w⟩<br/>regex"] -->|"Lemma 1.55: regex to NFA"| N["⟨A, w⟩<br/>NFA"]
    N -->|"Theorem 1.39: subset construction"| D["⟨C, w⟩<br/>DFA"]
    D -->|"simulate |w| steps"| V{"final state in F?"}
    V -->|yes| ACC["ACCEPT"]
    V -->|no| REJ["REJECT"]
```
*Notice: $A_{\text{REX}}$ reduces to $A_{\text{NFA}}$, which reduces to $A_{\text{DFA}}$. Each conversion is an algorithm that always halts, so composing them gives a decider (L09 slides 9 to 11).*

```mermaid
flowchart LR
    REG["Regular<br/>e.g. (01)*"] --> CFL["Context-free<br/>0ⁿ1ⁿ"]
    CFL --> DEC["Decidable<br/>A_CFG, E_CFG, EQ_DFA"]
    DEC --> REC["Turing-recognizable<br/>A_TM, Hilbert's D"]
    REC --> ALL["All languages 𝒫(Σ*)<br/>uncountable"]
```
*Notice: each arrow is a proper inclusion. The first two you proved with pumping lemmas; the third is $A_{\text{TM}}$ in L10; the last is this lecture's counting argument.*

## Core ideas

> [!definition] Church-Turing thesis and levels of description (Sipser §3.3; L09 slides 1 to 6)
> Every computational process that does a finite amount of work per step can be implemented on a Turing machine. Consequently we describe TMs at three levels: **formal** (states and $\delta$), **implementation** (tape layout and head movements), and **high level** (an algorithm on the objects of the problem). From L09 on, high-level descriptions are the standard; each step must be a finite amount of work. See [[Church-Turing Thesis]].

> [!definition] Encodings (Sipser §3.3; L09 slide 7)
> Every finite object $O$ (number, graph, DFA, grammar, TM) has a binary encoding $\langle O\rangle$, and tuples are encoded as $\langle O_1, \dots, O_k\rangle$. A TM can check whether a string is a valid encoding; by convention, a decider first rejects strings that are not.

> [!theorem] Theorems 4.1 to 4.5 (Sipser): decidable problems for regular languages
> The following are decidable: $A_{\text{DFA}} = \{\langle B, w\rangle : B \text{ a DFA accepting } w\}$, $A_{\text{NFA}}$, $A_{\text{REX}}$, $E_{\text{DFA}} = \{\langle A\rangle : L(A) = \emptyset\}$, and $EQ_{\text{DFA}} = \{\langle A, B\rangle : L(A) = L(B)\}$.
>
> > [!proof]- Proof sketch
> > $A_{\text{DFA}}$: simulate $B$ on $w$ for $|w|$ steps. $A_{\text{NFA}}$ and $A_{\text{REX}}$: convert to a DFA first. $E_{\text{DFA}}$: mark $q_0$, repeatedly mark states with an incoming edge from a marked state, accept iff no accept state is marked. $EQ_{\text{DFA}}$, Sipser's route: build the product DFA $C$ for $(L(A) \cap \overline{L(B)}) \cup (\overline{L(A)} \cap L(B))$ and run the $E_{\text{DFA}}$ decider on $\langle C\rangle$. The lecture's route (slide 13): minimize both DFAs and accept iff the minimal DFAs are identical up to renaming states, which is correct by uniqueness of the minimal DFA ([[Myhill-Nerode and DFA Minimization]]).

> [!theorem] Theorems 4.7 to 4.9 (Sipser): decidable problems for context-free languages
> $A_{\text{CFG}} = \{\langle G, w\rangle : G \text{ generates } w\}$ and $E_{\text{CFG}} = \{\langle G\rangle : L(G) = \emptyset\}$ are decidable, and every context-free language is decidable.
>
> > [!proof]- Proof sketch
> > $A_{\text{CFG}}$: convert $G$ to [[Chomsky Normal Form]]; for $w = \epsilon$ check the rule $S_0 \to \epsilon$; for $|w| = n \ge 1$, every derivation has exactly $2n - 1$ steps, so list all derivations of that length (finitely many). $E_{\text{CFG}}$: mark terminals; repeatedly mark $A$ if some rule $A \to U_1 \cdots U_k$ has every $U_i$ marked; accept iff the start variable stays unmarked. Every CFL $L(G)$ is decided by running the $A_{\text{CFG}}$ decider with $G$ built in. (CYK does $A_{\text{CFG}}$ in polynomial time; see [[L13 Time Complexity]].)

> [!definition] Decidability is existence (L09 slide 16)
> Let $L = \{0\}$ if there is life on Mars and $L = \{1\}$ otherwise. One of "accept only 0" and "accept only 1" decides $L$, so $L$ is decidable, even though we do not know which machine is the right one. Decidability asks whether a decider **exists**, not whether we can name it today.

> [!definition] Enumerator (Sipser §3.2; L09 slide 17)
> An enumerator is a TM with a printer that starts on a blank tape and prints strings, possibly with repetitions and in any order. The language it enumerates is the set of strings it ever prints. If that language is infinite, the enumerator never halts.

> [!theorem] Theorem 3.21 (Sipser): recognizable iff enumerable
> A language is Turing-recognizable if and only if some enumerator enumerates it.
>
> > [!proof]- Proof sketch
> > ($\Leftarrow$) On input $w$, run the enumerator and accept if $w$ is ever printed. ($\Rightarrow$) Let $s_1, s_2, \dots$ list $\Sigma^*$ in shortlex order and let $M$ recognize $A$. For $i = 1, 2, 3, \dots$: run $M$ on each of $s_1, \dots, s_i$ for $i$ steps and print every $s_j$ accepted. If $M$ accepts $s_k$ after $t$ steps, $s_k$ is printed at stage $\max(k, t)$, and every step budget is finite, so a looping input cannot block the others (slides 20 and 21: "No matter where the fish hide, each one will be caught when the net is large enough!").

> [!definition] Definition 4.14 (Sipser): countable
> $|A| = |B|$ if there is a bijection $A \to B$. A set is **countable** if it is finite or has the same size as $\mathbb{N}$.

> [!theorem] Cantor's theorem (Cantor 1891; L09 slide 29)
> For every set $S$, no function $f : S \to \mathcal{P}(S)$ is onto. Hence $|S| < |\mathcal{P}(S)|$. (The slide says "any infinite set"; the proof works for finite sets too.)
>
> > [!proof]- Proof sketch
> > Let $X = \{x \in S : x \notin f(x)\}$. If $X = f(a)$ for some $a$, then $a \in X \iff a \notin f(a) = X$, a contradiction. So $X$ is not in the range of $f$.

> [!theorem] Theorem 4.17 and Corollary 4.18 (Sipser): some languages are not Turing-recognizable
> The set $\mathcal{B}$ of infinite binary sequences (equivalently $\mathbb{R}$, or $\mathcal{P}(\mathbb{N})$) is uncountable. The set of all TMs is countable. Therefore some languages, in fact uncountably many, are not Turing-recognizable.
>
> > [!proof]- Proof sketch
> > TMs are countable: list all binary strings in shortlex order and keep those that are valid TM encodings (slides 25 and 26). Languages over $\Sigma$ correspond to characteristic sequences: bit $f(w)$ is 1 iff $w \in L$ (slide 27). That set has the size of $\mathcal{P}(\mathbb{N})$, which is uncountable by Cantor. Each TM recognizes one language, so countably many languages are recognized and the rest are not.

> [!theorem] Recognizable languages have measure 0 (L09 slide 24; beyond Sipser)
> Choose a language at random by flipping a fair coin for each string. Each fixed language has probability 0, and countable additivity gives probability 0 to the countable set of recognizable languages. Sipser proves only the cardinality version.

> [!theorem] Hilbert's tenth problem (Sipser §3.3; Matiyasevich 1970)
> $D = \{\langle p\rangle : p \text{ an integer polynomial with an integral root}\}$ is Turing-recognizable (try integer tuples in order of increasing size) but **undecidable** (MRDP theorem). The one-variable version is decidable, because roots are bounded by a computable function of the coefficients (Sipser §3.3).

## Constructions step by step

**1. Deciding $E_{\text{DFA}}$ (Theorem 4.4).**
1. Check that the input encodes a DFA $A$.
2. Mark $q_0$.
3. Repeat until a pass marks nothing new: mark every state with an incoming transition from a marked state.
4. Accept iff no accept state is marked.
- *Why it works:* the marked states are exactly those reachable from $q_0$, and $L(A) \ne \emptyset$ iff some accept state is reachable.
- *Cost:* at most $|Q|$ passes of $O(|\delta|)$ work, polynomial.

**2. Deciding $EQ_{\text{DFA}}$, both routes (Theorem 4.5 and slide 13).**
1. Sipser: build the product DFA $C$ with state set $Q_A \times Q_B$ and accept set $(F_A \times (Q_B \setminus F_B)) \cup ((Q_A \setminus F_A) \times F_B)$, then run step 1 on $C$.
2. Lecture: delete unreachable states, minimize $A$ and $B$ (table filling), number the states of each minimal DFA by breadth-first search from the start state with symbols in a fixed order, and compare the tables.
- *Why it works:* $L(A) = L(B)$ iff $L(A) \triangle L(B) = \emptyset$; equivalently iff the minimal DFAs are isomorphic.
- *Cost:* both polynomial.

**3. Deciding $E_{\text{CFG}}$ (Theorem 4.8).**
1. Mark every terminal (and treat $\epsilon$ as marked).
2. Repeat: if some rule $A \to U_1 \cdots U_k$ has every $U_i$ marked, mark $A$. Stop when nothing new is marked (at most $|V|$ rounds).
3. Accept iff the start variable is unmarked.
- *Why it works:* $A$ gets marked iff $A$ derives some terminal string (induction on rounds one way, on parse-tree height the other).

**4. From a recognizer to an enumerator by dovetailing (Theorem 3.21).**
1. Fix the shortlex list $s_1 = \epsilon, s_2, s_3, \dots$ of $\Sigma^*$.
2. For $i = 1, 2, 3, \dots$: for $j = 1, \dots, i$, run $M$ on $s_j$ for $i$ steps; print $s_j$ if it accepts.
- *Why it works:* only accepted strings are printed, and $s_k$ accepted at step $t$ is printed at stage $\max(k, t)$. Printing duplicates is allowed.
- *Variant (used in the lab):* keep each run paused and give it one more step at a time, visiting cell $(s_j, t)$ in stage $j + t - 1$. Same idea, no restarts.

**5. Listing all TMs (slides 25 and 26).** Enumerate binary strings in shortlex order and pass each through a syntax checker that keeps only valid TM encodings. The output $M_0, M_1, M_2, \dots$ lists every TM, which gives the bijection with $\mathbb{N}$ used in L10's diagonal argument.

## Run it

> [!lab] Dovetailing enumerator lab
> [Open the dovetailing-enumerator lab](../../labs/dovetailing-enumerator.html): pick a recognizer that loops on some inputs, switch between triangle dovetailing and the naive "finish $s_j$ first" schedule, and watch which strings reach the printer. The same page has a reduction-direction trainer for [[L10 Undecidability and Reductions]]. All labs: [[Lab Hub]].
> Companion app: [Decidability](https://computation-theory-app.vercel.app/learn?topic=decidability) · [Decidable languages](https://computation-theory-app.vercel.app/learn?topic=dec-intro) · [The Turing machine model](https://computation-theory-app.vercel.app/learn?topic=tm-intro)

1. **Try** the even-length preset with triangle dovetailing. **Predict** the stage at which `00` $= s_4$ is printed, given that it is accepted at step $t = 4$ (stage $d = 4 + 4 - 1 = 7$). **Check** the printer, which shows `00 @d=7`.
2. **Try** the same preset with the naive schedule for 30 ticks. **Predict** which column the machine is stuck on ($s_2 = 0$, an odd-length string it loops on). **Check** the status line.
3. **Try** the finite preset $L = \{1, 01\}$ for 12 stages. **Predict** whether the enumerator ever announces that it is finished (it cannot: it keeps running forever). **Check**, and connect this to why an enumerator gives recognizability but not decidability.

## Worked examples

**Worked example 1: three runs of the $E_{\text{CFG}}$ marker.**
- $S \to AB \mid C$, $A \to 0A \mid 0$, $B \to 1B$, $C \to AC$. Mark $\{0, 1\}$. Round 1 marks $A$ (rule $A \to 0$). $B \to 1B$ needs $B$, $C \to AC$ needs $C$, and both rules for $S$ need $B$ or $C$. Fixed point $\{A\}$: $S$ unmarked, so **accept**, $L(G) = \emptyset$. ($B$ and $C$ only ever derive strings that still contain $B$ or $C$.)
- $S \to AB$, $A \to a$, $B \to \epsilon$. Round 1 marks $A$ and $B$ (the empty right side is vacuously all marked); round 2 marks $S$. **Reject**: $L(G) = \{a\}$.
- $S \to aS \mid B$, $B \to bB \mid c$. Round 1 marks $B$ (rule $B \to c$); round 2 marks $S$. **Reject**: $c \in L(G)$.

**Worked example 2: when is a string printed?** A recognizer for "even length" accepts an even-length $w$ at step $|w| + 2$ and loops on odd-length strings. With shortlex order $s_1 = \epsilon, s_2 = 0, s_3 = 1, s_4 = 00, \dots, s_7 = 11$:
- Lecture schedule (restart each stage): $\epsilon$ accepted at $t = 2$ is printed at stage $\max(1, 2) = 2$; $00$ at stage $\max(4, 4) = 4$; $11$ at stage $\max(7, 4) = 7$.
- Lab schedule (resume each run): stages $1 + 2 - 1 = 2$, $4 + 4 - 1 = 7$ and $7 + 4 - 1 = 10$.
- The looping strings $0, 1, 000, \dots$ get finitely many steps in each stage and never print.

**Worked example 3: the diagonal from slide 28.** The listed sequences have diagonal bits $L_0(0) = 0$, $L_1(1) = 1$, $L_2(2) = 1$, $L_3(3) = 0$, $L_4(4) = 0$, $L_5(5) = 0$, $L_6(6) = 0$. Flipping gives $C = 1001111\ldots$ Reading positions as strings ($0 \mapsto \epsilon$, $1 \mapsto 0$, $2 \mapsto 1$, $3 \mapsto 00$, $4 \mapsto 01$, $5 \mapsto 10$, $6 \mapsto 11$), $C$ contains $\epsilon, 00, 01, 10, 11$ and not $0$ or $1$ so far. $C$ differs from $L_i$ at position $i$, for every $i$. (The slide's caption calls the rows $S_i$; they are the $L_i$.)

## Practice problems

**Problem 9.1 (easy; adapted from Sipser Chapter 4 exercises).** Show that $ALL_{\text{DFA}} = \{\langle A\rangle : L(A) = \Sigma^*\}$ and $INFINITE_{\text{DFA}} = \{\langle A\rangle : L(A) \text{ is infinite}\}$ are decidable.

> [!example]- Solution
> $ALL_{\text{DFA}}$: swap accept and non-accept states to get $\overline{A}$, run the $E_{\text{DFA}}$ decider on $\langle\overline{A}\rangle$, and output its answer; $L(A) = \Sigma^* \iff L(\overline{A}) = \emptyset$.
> $INFINITE_{\text{DFA}}$: compute the set $R$ of states reachable from $q_0$ and the set $C$ of states from which an accept state is reachable (search on the reversed graph). Accept iff the subgraph on $R \cap C$ has a directed cycle (a self-loop counts). A cycle through a state that is reachable and co-reachable can be pumped to give infinitely many accepted strings; if there is no such cycle, every accepting path visits distinct states, so it has length less than $|Q|$ and $L(A)$ is finite. (Equivalently: $L(A)$ is infinite iff $A$ accepts some $w$ with $|Q| \le |w| < 2|Q|$, by the pumping lemma.)

**Problem 9.2 (easy-medium).** Show that $DISJOINT_{\text{CFG,DFA}} = \{\langle G, D\rangle : L(G) \cap L(D) = \emptyset\}$ is decidable.

> [!example]- Solution
> Convert $G$ to a PDA $P$, build the product PDA $P'$ that runs $P$ and $D$ together (states $Q_P \times Q_D$, accept when both accept), convert $P'$ back to a CFG $G'$ ([[CFG-PDA Equivalence]]), and run the $E_{\text{CFG}}$ decider on $\langle G'\rangle$. Each conversion halts and $L(G') = L(G) \cap L(D)$. Contrast: for two CFGs, intersection-emptiness is undecidable (Bar-Hillel, Perles and Shamir 1961; see [[L12 The Computation History Method]]), because the intersection of two CFLs need not be context-free.

**Problem 9.3 (medium).** For a language $A$, let $\text{PREFIX}(A) = \{u : uv \in A \text{ for some } v\}$. (a) Show that if $A$ is Turing-recognizable, so is $\text{PREFIX}(A)$, and explain why trying $v = s_1, s_2, \dots$ one at a time fails. (b) Is $\text{PREFIX}(A)$ decidable whenever $A$ is? (Part (b) uses $A_{\text{TM}}$ from L10.)

> [!example]- Solution
> (a) Let $M$ recognize $A$. On input $u$: for $i = 1, 2, \dots$, for $j = 1, \dots, i$, run $M$ on $us_j$ for $i$ steps; accept if any run accepts. If $us_k \in A$ is accepted in $t$ steps, this accepts at stage $\max(k, t)$; if $u \notin \text{PREFIX}(A)$, no run ever accepts. Trying one $v$ at a time to completion fails when $M$ loops on $us_1$ although $us_2 \in A$.
> (b) No. Let $A = \{\langle M, w\rangle\#1^t : M \text{ accepts } w \text{ within } t \text{ steps}\}$, which is decidable (simulate $t$ steps). Then $\langle M, w\rangle\# \in \text{PREFIX}(A)$ iff $M$ accepts $w$, so a decider for $\text{PREFIX}(A)$ would decide $A_{\text{TM}}$.

**Problem 9.4 (medium-hard).** Let $A_1, A_2, \dots$ be languages such that one TM decides $\{\langle i, w\rangle : w \in A_i\}$. Show that $U = \bigcup_i A_i$ is Turing-recognizable. Must $U$ be decidable?

> [!example]- Solution
> On $w$, run the decider on $\langle 1, w\rangle, \langle 2, w\rangle, \dots$ in turn (each call halts) and accept on the first yes. This accepts exactly the $w \in U$. $U$ need not be decidable: with $A_i = \{\langle N, x\rangle : N \text{ accepts } x \text{ within } i \text{ steps}\}$ the uniform decider simulates $i$ steps, yet $U = A_{\text{TM}}$, which is undecidable ([[L10 Undecidability and Reductions]]). Every recognizable language is a computable union of decidable "time-bounded" slices in this way.

**Problem 9.5 (exam-hard).** (a) Prove by diagonalization that the set of strictly increasing functions $\mathbb{N} \to \mathbb{N}$ is uncountable. (b) Using only diagonalization over a list of all TMs, prove that some **total** function $g : \mathbb{N} \to \mathbb{N}$ is not computable.

> [!example]- Solution
> (a) Given a list $f_0, f_1, \dots$, define $h(0) = f_0(0) + 1$ and $h(n) = \max(h(n-1) + 1, f_n(n) + 1)$. Then $h$ is strictly increasing and $h(n) \ne f_n(n)$, so $h$ is missing from the list.
> (b) List all TMs $M_0, M_1, \dots$ (construction 5). Let $g(n) = M_n(n) + 1$ if $M_n$ halts on $n$ with a number as output, and $g(n) = 0$ otherwise. $g$ is total. If $M_k$ computed $g$, it would halt on $k$, so $g(k) = M_k(k) + 1 \ne M_k(k) = g(k)$, a contradiction. Evaluating the first case requires knowing whether $M_n$ halts, which previews [[Diagonalization and the Halting Problem]].

## Self-check

1. True or false: $L = \{0\}$ if the Riemann Hypothesis holds and $L = \{1\}$ otherwise is undecidable, because nobody knows which case holds.

> [!question]- Answer
> False. Both $\{0\}$ and $\{1\}$ are decidable, so one of two constant-time machines decides $L$.

2. Why does the $A_{\text{CFG}}$ decider convert to Chomsky normal form first?

> [!question]- Answer
> In CNF every derivation of a string of length $n \ge 1$ has exactly $2n - 1$ steps, so the search is finite. With $\epsilon$-rules and unit rules (such as $A \to B$, $B \to A$) derivations can go on forever without producing longer strings.

3. How does the lecture's decider for $EQ_{\text{DFA}}$ differ from Sipser's?

> [!question]- Answer
> The lecture minimizes both DFAs and compares them up to renaming states; Sipser builds the symmetric-difference DFA and tests it for emptiness. Both are correct and polynomial.

4. True or false: if some enumerator prints exactly the strings of $A$ (in any order), then $A$ is decidable.

> [!question]- Answer
> False. Enumerators in arbitrary order characterize the Turing-recognizable languages (Theorem 3.21). $A_{\text{TM}}$ has an enumerator but is undecidable.

5. In the proof of Cantor's theorem, which set is shown not to be in the range of $f : S \to \mathcal{P}(S)$?

> [!question]- Answer
> $X = \{x \in S : x \notin f(x)\}$.

6. How many decidable languages over $\{0, 1\}$ are there: finitely many, countably many, or uncountably many?

> [!question]- Answer
> Countably infinitely many: every finite language is decidable (so there are infinitely many), and each decidable language has a decider, of which there are countably many.

## Exam traps

> [!trap] "To decide $A_{\text{CFG}}$, try all derivations of $G$ until $w$ appears."
> Without CNF (or CYK) the search may never end, and a decider must halt on strings $G$ does not generate.

> [!trap] "We don't know which machine decides $L$, so $L$ is undecidable."
> Decidability asks whether a decider exists. Every finite language, including one defined by an open problem, is decidable.

> [!trap] "An enumerator can run $M$ on $s_1$, then on $s_2$, and so on."
> If $M$ loops on $s_1$, nothing after it is ever printed. Give each run a finite budget per stage (dovetailing).

> [!trap] "$\epsilon$ is the blank symbol."
> Slide 18 calls $\epsilon$ "the blank symbol (string of length 0)". The empty **string** $\epsilon \in \Sigma^*$ and the tape **symbol** $\text{␣} \notin \Sigma$ are different things.

> [!trap] "Languages are uncountable, so a language can be uncountable."
> Each single language $L \subseteq \Sigma^*$ is countable. What is uncountable is the **set of all languages** $\mathcal{P}(\Sigma^*)$.

> [!trap] "$EQ_{\text{CFG}}$ is decidable, like $EQ_{\text{DFA}}$ and $E_{\text{CFG}}$."
> Sipser's proof for DFAs uses closure under complement and intersection, which CFLs lack. $EQ_{\text{CFG}}$ is undecidable ([[L12 The Computation History Method]]).

## Connections

- **Back:** [[L08 Turing Machines]] provides the model, the variants and the thesis; L09 now uses the thesis to write algorithms in English.
- **Back:** [[Subset Construction]], [[Regular Expressions and Kleene's Theorem]], [[Myhill-Nerode and DFA Minimization]] and [[Chomsky Normal Form]] are reused as subroutines inside deciders.
- **Forward:** [[L10 Undecidability and Reductions]] combines the TM list $M_0, M_1, \dots$, enumerators and Cantor's diagonal to prove $A_{\text{TM}}$ undecidable and $\overline{A_{\text{TM}}}$ unrecognizable.
- **Forward:** [[L12 The Computation History Method]] proves $ALL_{\text{CFG}}$ and $EQ_{\text{CFG}}$ undecidable, the other side of this lecture's CFG results.
- **Forward:** [[L13 Time Complexity]] asks how *fast* these decidable problems can be decided (CYK for $A_{\text{CFG}}$, path search for $E_{\text{DFA}}$).
- **Real world:** model checking of finite-state protocols is $E_{\text{DFA}}$ on a product automaton ("can the error state be reached?"), regex-filter equivalence is $EQ_{\text{DFA}}$, and checking recursive programs against regular safety properties is a $DISJOINT_{\text{CFG,DFA}}$ test.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [48:29](https://www.youtube.com/watch?v=TTArY7ojshU&t=2909s) MIT Lecture 6, the Church-Turing thesis: tells how the 1930s attempts to define an algorithm all turned out equivalent, and why that justifies working with Turing machines. ([[Sipser 18404 Lecture 06 - TM Variants Church-Turing Thesis|transcript]])
- [07:29](https://www.youtube.com/watch?v=4MgN6uxd4i4&t=449s) MIT Lecture 7, $A_{\text{DFA}}$ is decidable (Theorem 4.1): checks the encoding, simulates the DFA, and argues the simulation cannot loop. ([[Sipser 18404 Lecture 07 - Decision Problems for Automata and Grammars|transcript]])
- [30:46](https://www.youtube.com/watch?v=4MgN6uxd4i4&t=1846s) MIT Lecture 7, $EQ_{\text{DFA}}$ via symmetric difference (Theorem 4.5): builds a DFA for the strings where the two languages disagree and tests it for emptiness. ([[Sipser 18404 Lecture 07 - Decision Problems for Automata and Grammars|transcript]])
- [41:31](https://www.youtube.com/watch?v=4MgN6uxd4i4&t=2491s) MIT Lecture 7, $A_{\text{CFG}}$ and the Chomsky normal form bound (Theorem 4.7): explains why trying all derivations can run forever and how CNF caps a derivation of length-$n$ strings at $2n-1$ steps, then derives that every CFL is decidable. ([[Sipser 18404 Lecture 07 - Decision Problems for Automata and Grammars|transcript]])
- [53:47](https://www.youtube.com/watch?v=4MgN6uxd4i4&t=3227s) MIT Lecture 7, $E_{\text{CFG}}$ by marking (Theorem 4.8): marks terminals and works backwards through the rules to see whether the start variable gets marked. ([[Sipser 18404 Lecture 07 - Decision Problems for Automata and Grammars|transcript]])
- [36:20](https://www.youtube.com/watch?v=TTArY7ojshU&t=2180s) MIT Lecture 6, recognizer to enumerator by dovetailing (Theorem 3.21): builds the enumerator, admits the one-string-at-a-time plan fails on a looping input, and fixes it by running the first $i$ strings for $i$ steps. ([[Sipser 18404 Lecture 06 - TM Variants Church-Turing Thesis|transcript]])
- [20:30](https://www.youtube.com/watch?v=3PzuSPQPEU4&t=1230s) MIT Lecture 8, the reals are uncountable (Cantor's diagonal): assumes a list of all reals and builds a number that differs from the $i$-th entry in its $i$-th digit. ([[Sipser 18404 Lecture 08 - Undecidability|transcript]])
- [31:14](https://www.youtube.com/watch?v=3PzuSPQPEU4&t=1874s) MIT Lecture 8, some languages are not Turing-recognizable (Corollary 4.18): matches languages with binary sequences to show they are uncountable while Turing machines are countable. ([[Sipser 18404 Lecture 08 - Undecidability|transcript]])

## Sources

- Hilbert, D. (1902 [1900]). Mathematical Problems, trans. M. F. W. Newson. *Bull. AMS* 8(10). [link](https://doi.org/10.1090/S0002-9904-1902-00923-3)
- Hilbert, D., and Ackermann, W. (1928). *Grundzüge der theoretischen Logik*. [link](https://doi.org/10.1007/978-3-662-41928-1)
- Church, A. (1936). An Unsolvable Problem of Elementary Number Theory. [link](https://doi.org/10.2307/2371045)
- Turing, A. M. (1936). On Computable Numbers, with an Application to the Entscheidungsproblem. [link](https://doi.org/10.1112/plms/s2-42.1.230)
- Cantor, G. (1891). Ueber eine elementare Frage der Mannigfaltigkeitslehre. [link](http://eudml.org/doc/144383)
- Rabin, M. O., and Scott, D. (1959). Finite Automata and Their Decision Problems. [link](https://doi.org/10.1147/rd.32.0114)
- Post, E. L. (1944). Recursively Enumerable Sets of Positive Integers and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9904-1944-08111-1)
- Davis, M., Putnam, H., and Robinson, J. (1961). The Decision Problem for Exponential Diophantine Equations. [link](https://doi.org/10.2307/1970289)
- Matiyasevich, Yu. V. (1970). Enumerable sets are Diophantine. [link](http://www.mathnet.ru/rus/dan35274)
- Copeland, B. J. (2020). The Church-Turing Thesis. *Stanford Encyclopedia of Philosophy*. [link](https://plato.stanford.edu/entries/church-turing/)
- O'Connor, J. J., and Robertson, E. F. Georg Cantor. MacTutor. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §3.2, §3.3, §4.1, §4.2. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[Church-Turing Thesis]]
- [[Decidable and Recognizable Languages]]
- [[Diagonalization and the Halting Problem]]
- [[Turing Machines]]
- [[Context-Free Grammars]]
- [[L08 Turing Machines]]
- [[L10 Undecidability and Reductions]]
- [[L12 The Computation History Method]]
- [[PS3 Problem 4 Coaching]]
- [[PS3 Problem 5 Coaching]]
- [[Complexity Class Zoo]]
- [[Midterm Review]]
- [[Lab Hub]]
