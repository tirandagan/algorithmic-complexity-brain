---
type: "lecture"
title: "L08 Turing Machines"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 8
sipser: "3.1, 3.2, 3.3 (plus a preview of 7.4)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Turing Machines]]"
  - "[[Turing Machine Variants]]"
  - "[[Church-Turing Thesis]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[L07 PDA and CFG Equivalence]]"
  - "[[L09 Church-Turing Thesis and Decidability]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://doi.org/10.1112/plms/s2-43.6.544"
  - "https://doi.org/10.2307/2268280"
  - "https://doi.org/10.2307/2371045"
  - "https://doi.org/10.2307/2269326"
  - "https://doi.org/10.2307/2269031"
  - "https://doi.org/10.2307/1970290"
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.1145/321356.321362"
  - "https://doi.org/10.1137/S0097539796300921"
  - "https://plato.stanford.edu/entries/turing-machine/"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=turing-machines"
  - "https://computation-theory-app.vercel.app/learn?topic=tm-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=tm-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=tm-variants"
---

# L08 Turing Machines

A Turing machine is a finite-state control with an unbounded tape that it can **read, write and move over in both directions**. That one upgrade over finite automata and PDAs (memory you can revisit and overwrite) is enough to capture every algorithm, and it brings a third outcome with it: besides accepting and rejecting, a machine can **run forever**. The rest of the lecture shows how stable the model is. Extra tapes and nondeterminism change the running time and never the set of languages, because every step of a TM is a *local* rewrite that a plain one-tape machine can imitate.

> [!abstract] At a glance
> - The 7-tuple $(Q, \Sigma, \Gamma, \delta, q_0, q_{\text{accept}}, q_{\text{reject}})$, configurations $uqv$, the "yields" relation, and the three outcomes accept / reject / loop.
> - Recognize versus decide: a recognizer may loop on strings outside the language; a decider halts on every input.
> - Worked machines: the zig-zag decider for $\{w\#w\}$ (Sipser Example 3.9) and element distinctness with dotted markers (Example 3.12).
> - Variants: $k$-tape TMs (Theorem 3.13, $O(t^2)$ slowdown) and nondeterministic TMs (Theorem 3.16, BFS over the computation tree, $2^{O(t)}$ slowdown). Locality: legal $2\times 3$ windows (a preview of Sipser §7.4).
> - Sipser: §3.1 (Definitions 3.3, 3.5, 3.6), §3.2 (Theorems 3.13, 3.16), §3.3 (Church-Turing thesis).
> - Builds on: [[L07 PDA and CFG Equivalence]], [[Pushdown Automata]], [[Deterministic Finite Automata]]. Unlocks: [[L09 Church-Turing Thesis and Decidability]], [[L10 Undecidability and Reductions]], [[L12 The Computation History Method]], [[L14 NP and the Cook-Levin Theorem]].

## The story

In the spring of 1935 a 22-year-old Fellow of King's College, Cambridge, attended Max Newman's lectures on the foundations of mathematics. Newman described the *Entscheidungsproblem* posed by Hilbert and Ackermann in 1928: is there a "mechanical process" that decides whether a statement of first-order logic is valid? Alan Turing took the phrase literally ([MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Turing/)). Before anyone could prove that *no* such process exists, someone had to say exactly what a process *is*.

Turing's answer, submitted on 28 May 1936 and read to the London Mathematical Society that November ([Turing 1936](https://doi.org/10.1112/plms/s2-42.1.230), with a [1937 correction](https://doi.org/10.1112/plms/s2-43.6.544)), did not start from logic. It started from a person. A human "computer" working with pencil and squared paper has finitely many states of mind, uses finitely many symbols, looks at only a few squares at once, and moves attention a bounded distance at a time. Strip away everything inessential and you get a finite control, a tape of squares, a head that reads and writes one square, and a move left or right. Every restriction in the definition corresponds to a limit on what a clerk can do in one step, which is why the model is persuasive and not just convenient ([SEP: Turing Machines](https://plato.stanford.edu/entries/turing-machine/)).

The timing was close. Alonzo Church at Princeton had already proposed identifying effective calculability with $\lambda$-definability ([Church 1936](https://doi.org/10.2307/2371045)) and, in a companion note, had used it to show the *Entscheidungsproblem* unsolvable ([Church 1936b](https://doi.org/10.2307/2269326)). When Church's paper reached Cambridge, Turing added an appendix showing that his machines and $\lambda$-definability pick out the same functions, later expanded as [Turing 1937](https://doi.org/10.2307/2268280). In New York, Emil Post independently described a "worker" moving along a row of boxes, marking and erasing them under a finite list of instructions ([Post 1936](https://doi.org/10.2307/2269031)), strikingly close to Turing's machine. Turing then went to Princeton to write his PhD under Church.

The second half of the lecture tells the next thirty years of the story: people kept trying to make the machine stronger or weaker, and the class of languages would not move. Marvin Minsky showed that a finite control with just two counters, or with Post's "tag" queue, is already universal ([Minsky 1961](https://doi.org/10.2307/1970290)). Juris Hartmanis and Richard Stearns founded complexity theory partly by measuring *how much slower* one tape is than many ([Hartmanis and Stearns 1965](https://doi.org/10.1090/S0002-9947-1965-0170805-7)), and Fred Hennie and Stearns cut the overhead to $O(t \log t)$ with two tapes ([Hennie and Stearns 1966](https://doi.org/10.1145/321356.321362)). Even quantum Turing machines decide exactly the same languages, though possibly faster ([Bernstein and Vazirani 1997](https://doi.org/10.1137/S0097539796300921)). Power is robust; speed is not. That split is the hinge between computability (L08 to L12) and complexity (L13 onward).

> [!story] "Like a child's arithmetic book"
> Turing's own justification of his model, from §9 of the 1936 paper: "Computing is normally done by writing certain symbols on paper. We may suppose this paper is divided into squares like a child's arithmetic book." — A. M. Turing, *On Computable Numbers, with an Application to the Entscheidungsproblem* (1936), [doi](https://doi.org/10.1112/plms/s2-42.1.230). The one-dimensional tape is that squared paper with the rows laid end to end.

## Picture it

![[L08-tm-hierarchy-and-packing.svg]]
*Notice the cliff in panel 1: one stack gives the context-free languages, but two stacks (or one queue) already jump all the way to Turing-recognizable, and nothing after that moves the class. Panel 2 shows how $k$ tapes pack onto one tape, and panel 3 shows the legal $2\times 3$ windows that L12 and L14 reuse.*

![[L08-ntm-bfs-simulation-anim.svg]]
*Watch Tape 3: depth-first search dives forever down branch 1, 11, 111, …, while breadth-first enumeration of addresses in shortlex order reaches the accepting node 312 after finitely many restarts.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q1
    q1 --> q2: 0→x,R
    q1 --> q3: 1→x,R
    q1 --> q8: #→R
    q2 --> q2: 0,1→R
    q2 --> q4: #→R
    q3 --> q3: 0,1→R
    q3 --> q5: #→R
    q4 --> q4: x→R
    q4 --> q6: 0→x,L
    q5 --> q5: x→R
    q5 --> q6: 1→x,L
    q6 --> q6: 0,1,x→L
    q6 --> q7: #→L
    q7 --> q7: 0,1→L
    q7 --> q1: x→R
    q8 --> q8: x→R
    q8 --> qaccept: ␣→R
    qaccept --> [*]
```
*Notice: this is Sipser's $M_1$ for $\{w\#w\}$ (Sipser Example 3.9, L08 slide 50). $q_2$ and $q_3$ are the finite control's one-bit memory of the symbol just crossed off; every missing arrow goes to $q_{\text{reject}}$, which is drawn by convention as omitted.*

```mermaid
flowchart LR
    N["NTM N"] -->|"BFS over addresses<br/>Theorem 3.16, time 2^O(t)"| D3["3-tape DTM D"]
    K["k-tape TM M"] -->|"pack tapes between #<br/>Theorem 3.13, time O(t²)"| S1["1-tape TM S"]
    D3 --> K
    S1 --> C["Same recognizable and<br/>decidable languages"]
```
*Notice: the two simulations compose. NTM to 3-tape DTM to 1-tape DTM gives Corollaries 3.18 and 3.19 (L08 slide 59). Each arrow costs time, never power.*

## Core ideas

> [!definition] Definition 3.3 (Sipser): Turing machine
> A Turing machine is a 7-tuple $M = (Q, \Sigma, \Gamma, \delta, q_0, q_{\text{accept}}, q_{\text{reject}})$ of finite sets and states where $\Sigma$ is the input alphabet with blank $\text{␣} \notin \Sigma$; $\Gamma \supseteq \Sigma \cup \{\text{␣}\}$ is the tape alphabet; $\delta : Q \times \Gamma \to Q \times \Gamma \times \{L, R\}$; $q_0$ is the start state; and $q_{\text{accept}} \ne q_{\text{reject}}$.
> The input sits at the left end of a tape that is infinite to the right, the rest is blank, and the head starts on the leftmost cell. A move left from the leftmost cell leaves the head where it is. The machine halts the moment it enters $q_{\text{accept}}$ or $q_{\text{reject}}$.
> *Slide difference (L08 slide 39):* the slides make $\delta$ a **partial** function on $(Q \setminus \{q_{\text{accept}}, q_{\text{reject}}\}) \times \Gamma$ and say the machine halts when $\delta$ is undefined. Read "halts on an undefined move" as "rejects". The two conventions define the same languages.

> [!definition] Configurations and "yields" (Sipser §3.1)
> A **configuration** $uqv$ ($u, v \in \Gamma^*$, $q \in Q$) means: tape contents $uv$ followed by blanks, state $q$, head on the first symbol of $v$ (on a blank if $v = \epsilon$). The start configuration on $w$ is $q_0 w$. For $a, b, c \in \Gamma$:
> - $ua\,q_i\,bv \vdash u\,q_j\,acv$ if $\delta(q_i, b) = (q_j, c, L)$;
> - $ua\,q_i\,bv \vdash uac\,q_j\,v$ if $\delta(q_i, b) = (q_j, c, R)$;
> - $q_i\,bv \vdash q_j\,cv$ if $\delta(q_i, b) = (q_j, c, L)$ (left wall).
> An **accepting computation** is a finite sequence $C_0 \vdash C_1 \vdash \cdots \vdash C_k$ with $C_0 = q_0 w$ and $C_k$ in state $q_{\text{accept}}$ (L08 slides 48 and 49).
> *Slide typo (L08 slide 45):* the right-move rule is printed with $\delta(q_i, a)$. The head reads $b$, the symbol just right of the state, so it must be $\delta(q_i, b) = (q_j, c, R)$, as on slide 43.

> [!definition] Definitions 3.5 and 3.6 (Sipser): Recognizable and decidable
> $L(M) = \{w : M \text{ accepts } w\}$. $M$ **recognizes** $A$ if $L(M) = A$: it accepts every $w \in A$ and, on $w \notin A$, either rejects or runs forever. $M$ is a **decider** if it halts on every input; it **decides** $A$ if it is a decider and $L(M) = A$. A language is **Turing-recognizable** (recursively enumerable) if some TM recognizes it, and **decidable** (recursive) if some TM decides it.
> *Slide difference (L08 slide 6, right column):* the slide also writes "$A$ is TM-decidable if there are TMs $M, M'$ with $L(M) = A$ and $L(M') = \overline{A}$." In Sipser that is not the definition but **Theorem 4.22**, proved in [[L10 Undecidability and Reductions]]. Use the single-decider definition in proofs and cite Theorem 4.22 when you need the two-recognizer form.

> [!theorem] Locality of computation (Sipser §7.4, Claim 7.41; previewed on L08 slides 46 and 47)
> Write two configurations of equal width one above the other. If the top row is a configuration of $M$, then the bottom row is a configuration that it yields **iff every $2\times 3$ window is legal** for $\delta$. The number of possible windows is at most $(|Q| + |\Gamma| + 1)^6$, a constant for fixed $M$.
>
> > [!proof]- Proof sketch
> > A cell can change only if the head is on it or next to it, and every such change is dictated by one transition, which involves at most three adjacent cells. So consistency of all $2\times 3$ windows forces cells away from the head to stay the same and forces the head neighborhood to change according to some transition. Sipser proves the full claim in §7.4. The idea is used in [[L12 The Computation History Method]] (computation histories) and [[L14 NP and the Cook-Levin Theorem]] (the tableau).

> [!definition] Multitape TM (Sipser §3.2)
> A $k$-tape TM has $k$ tapes with independent heads and $\delta : Q \times \Gamma^k \to Q \times \Gamma^k \times \{L, R, S\}^k$. The input starts on tape 1; the other tapes start blank. (Slide 53 allows only $\{L, R\}^k$; a stay is simulated by R then L.)

> [!theorem] Theorem 3.13 (Sipser) and Corollary 3.15
> Every multitape TM has an equivalent single-tape TM. Hence a language is Turing-recognizable iff some multitape TM recognizes it, and decidable iff some multitape TM decides it. If $M$ runs in time $t(n) \ge n$, the simulator runs in time $O(t(n)^2)$.
>
> > [!proof]- Proof sketch
> > Store the $k$ tapes one after another, separated by $\#$, with a dot over the symbol under each virtual head. To simulate one move: sweep right and record the $k$ dotted symbols in the finite control (needs $|\Gamma|^k$ times as many states, still finite); sweep back, writing the new symbols and moving each dot. If a dot walks onto a $\#$, shift the rest of the tape one cell right and insert a blank. After $t$ moves the packed tape has length $O(n + t)$, so each move costs $O(n + t)$ and $t$ moves cost $O(t^2)$ when $t \ge n$. Details: [[Turing Machine Variants]].

> [!definition] Nondeterministic TM (Sipser §3.2; L08 slide 54)
> $\delta : Q \times \Gamma \to \mathcal{P}(Q \times \Gamma \times \{L, R\})$. The computations form a tree. $N$ **accepts** $w$ if **some** branch reaches $q_{\text{accept}}$. $N$ is a **decider** if on every input **every** branch halts.

> [!theorem] Theorem 3.16 (Sipser) and Corollaries 3.18, 3.19
> Every nondeterministic TM has an equivalent deterministic TM. A language is Turing-recognizable iff some NTM recognizes it, and decidable iff some NTM decides it.
>
> > [!proof]- Proof sketch
> > Let $b$ be the largest number of choices in any $\delta(q, a)$. A 3-tape DTM $D$ keeps the input on tape 1, a scratch simulation on tape 2, and an address $\alpha \in \{1, \dots, b\}^*$ on tape 3. For $\alpha = \epsilon, 1, 2, \dots, b, 11, 12, \dots$ in shortlex order, $D$ copies the input to tape 2 and follows the choices listed in $\alpha$; it accepts if this reaches $q_{\text{accept}}$. Each trial lasts at most $|\alpha|$ steps, so no infinite branch can trap $D$, and an accepting node at depth $t$ is reached after at most $\sum_{k \le t} b^k$ trials. For deciders, König's lemma bounds the depth of the finite tree, so $D$ can reject once a whole depth level has no live branch. Details: [[Turing Machine Variants]].

> [!theorem] Restricted-memory machines are already universal (Minsky 1961; Post 1943; PS3 Problems 2 and 3)
> A finite control with **two stacks**, or with **one FIFO queue**, recognizes exactly the Turing-recognizable languages. One stack gives only the context-free languages, and a third stack adds nothing. *How* to simulate a TM with these devices is the content of [[PS3 Problem 2 Coaching]] and [[PS3 Problem 3 Coaching]], so it is not written out here.

> [!definition] The Church-Turing thesis (Sipser §3.3; L08 slides 61 and 62)
> Every procedure that does a finite amount of work per step can be carried out by a Turing machine: algorithm = program = Turing machine. This is a thesis about an informal notion, not a theorem; see [[Church-Turing Thesis]] and [[L09 Church-Turing Thesis and Decidability]].

## Constructions step by step

**1. Single-tape decider for $B = \{w\#w : w \in \{0,1\}^*\}$ (Sipser Example 3.9).**
1. Scan for the leftmost symbol left of $\#$ that is not crossed off. If it is $\#$, go to step 4. Otherwise remember it (states $q_2$ / $q_3$) and overwrite it with $x$. If a blank appears before any $\#$, reject.
2. Move right past the remaining bits to $\#$, then past any $x$s.
3. If the first symbol that is not $x$ matches the remembered bit, cross it off and rewind to the rightmost $x$ left of $\#$, step right, and repeat from step 1. Otherwise reject.
4. Cross $\#$ and skip $x$s. Accept if the next symbol is a blank; reject otherwise.
- *Why it works:* invariant at the start of round $k$: the first $k - 1$ symbols on each side of $\#$ are equal and crossed off, and nothing else has changed. Each round either rejects or crosses off two more symbols, so the machine halts.
- *Cost:* at most $n/2$ rounds of $O(n)$ moves: $O(n^2)$ on one tape. A 2-tape TM copies $w$ to tape 2 and compares in $O(n)$ with no zig-zagging (slide 53).

**2. Element distinctness $E = \{\#x_1\#x_2\cdots\#x_\ell : x_i \ne x_j \text{ for } i \ne j\}$ (Sipser Example 3.12, slide 38).**
1. Check the syntax $(\#\{0,1\}^*)^*$; accept if there are fewer than two blocks.
2. Put a dot on the first and second $\#$: they mark the pair being compared.
3. Compare the two blocks after the dotted $\#$s by zig-zagging, marking matched bits temporarily. If the blocks are equal, reject.
4. Restore the bits. Move the right dot to the next $\#$; if there is none, move the left dot one block right and put the right dot on the block after it. If no such block exists, accept.
- *Why it works:* every pair $i < j$ is compared exactly once, and restoring the bits keeps the input intact for later pairs.
- *Cost:* $O(\ell^2)$ pairs, each needing $O(n)$ marker moves plus a comparison costing $O(\min(|x_i|, |x_j|) \cdot n)$; the total is $O(n^3)$.

**3. Simulating a $k$-tape TM on one tape (Theorem 3.13).**
1. Format: rewrite the input as $\#\dot{w_1}w_2\cdots w_n\#\dot{\text{␣}}\#\cdots\#\dot{\text{␣}}\#$ ($k$ segments).
2. Read pass: sweep from the first $\#$ to the last, recording the $k$ dotted symbols in the finite control.
3. Update pass: apply $\delta(q, a_1, \dots, a_k) = (q', b_1, \dots, b_k, D_1, \dots, D_k)$: in segment $i$ replace $\dot{a_i}$ by $b_i$ and move the dot one cell in direction $D_i$.
4. Overflow: if a dot lands on a $\#$, shift the suffix one cell right and write $\dot{\text{␣}}$ in the gap.
5. If $q'$ is a halting state, halt the same way.
- *Why it works:* by induction on the number of simulated moves, segment $i$ holds tape $i$ of $M$ and its dot marks head $i$.
- *Cost:* $O(n + t)$ per move, $O(t^2)$ in total for $t \ge n$; the lab below plots $s/t^2$.

**4. Simulating an NTM by breadth-first search (Theorem 3.16).**
1. Tape 1: input (never changed). Tape 2: scratch copy. Tape 3: address $\alpha$, initially $\epsilon$.
2. Copy tape 1 to tape 2. Simulate $N$, taking at step $i$ the $\alpha_i$-th choice in a fixed order of $\delta(q, a)$.
3. If the run accepts, accept. If $\alpha$ is used up, names a choice that does not exist, or the run rejects, abandon it.
4. Replace $\alpha$ by its shortlex successor and go to step 2.
- *Why it works:* an accepting path of length $t$ has an address of length $t$, and only finitely many addresses come before it.
- *Cost:* at most $\sum_{k=0}^t b^k = O(b^t)$ trials of $O(t)$ steps each, so $O(t\,b^t) = 2^{O(t)}$. Whether this exponential cost can be avoided for polynomial-time NTMs is the open [[P versus NP]] question.

## Run it

> [!lab] Multitape simulation lab
> [Open the multitape-simulation lab](../../labs/multitape-simulation.html): a single-tape machine $S$ simulates a 2-tape machine $M$ with $\#$ delimiters and dotted heads. Step one cell or one move of $M$ at a time, watch the read and update sweeps and the delimiter shifts, and compare the measured $s$ with $t^2$. All vault labs are listed in [[Lab Hub]].
> Companion app: [Turing Machines](https://computation-theory-app.vercel.app/learn?topic=turing-machines) · [The Turing machine model](https://computation-theory-app.vercel.app/learn?topic=tm-intro) · [Lab: Run a Turing machine](https://computation-theory-app.vercel.app/learn?topic=tm-lab) · [Variants of Turing machines](https://computation-theory-app.vercel.app/learn?topic=tm-variants)

1. **Try** the preset `{w#w}` on `01#01` and press *Step (1 cell)* until the move counter $t$ reaches 1. **Predict** how many cells of the packed tape $S$ visits during one move of $M$ (about two sweeps of the packed tape, plus a little for the turnaround). **Check** the status line and the counter $s$.
2. **Try** the binary +1 preset on `1011`. **Predict** whether any delimiter shift happens (yes: tape 2 grows as the copy is written, so its dot keeps walking onto the $\#$ to its right). **Check** the "shifts" counter.
3. **Try** `{w#w}` on `0110#0110` and press *Run to halt*. **Predict** whether $s/t^2$ stays bounded while $s/t$ grows. **Check** the cost log: $t = 16$ and $s/t^2 \approx 2.1$, which also completes Challenge 5.

## Worked examples

**Worked example 1: the configuration trace of $M_1$ on `1#1`.** Using the diagram above (Sipser Example 3.9):
1. $q_1\,1\#1$: read 1, write $x$, move R, go to $q_3$.
2. $x\,q_3\,\#1$: read $\#$, move R, go to $q_5$.
3. $x\#\,q_5\,1$: read 1 (matches), write $x$, move L, go to $q_6$.
4. $x\,q_6\,\#x$: read $\#$, move L, go to $q_7$.
5. $q_7\,x\#x$: read $x$, move R, go to $q_1$.
6. $x\,q_1\,\#x$: read $\#$ (no bits left), move R, go to $q_8$.
7. $x\#\,q_8\,x$: skip $x$, stay in $q_8$.
8. $x\#x\,q_8$ (head on a blank): move R to $q_{\text{accept}}$, giving $x\#x\text{␣}\,q_{\text{accept}}$.

Eight transitions, then accept. Notice step 8: the configuration $x\#x\,q_8$ is shorthand for $x\#x\,q_8\,\text{␣}$.

**Worked example 2: packing three tapes.** Suppose $M$ has tapes `01010`, `aaa`, `ba` with heads on cells 1, 2 and 0 (counting from 0). Then $S$'s tape is
$$\#\,0\,\dot{1}\,0\,1\,0\,\#\,a\,a\,\dot{a}\,\#\,\dot{b}\,a\,\#$$
If $\delta$ says "tape 2: write $c$, move R", then $\dot a$ becomes $c$ and the dot must move onto the $\#$. $S$ shifts $\#\dot{b}a\#$ one cell right and writes $\dot{\text{␣}}$ in the gap: $\#\,0\,\dot{1}\,0\,1\,0\,\#\,a\,a\,c\,\dot{\text{␣}}\,\#\,\dot{b}\,a\,\#$. That shift is the only reason the simulation is not $O(t \cdot n)$.

**Worked example 3: how far must breadth-first search go?** Let $N$ have branching factor $b = 3$ and accept along the path with address 312. Before 312 the shortlex order lists 1 address of length 0, 3 of length 1, 9 of length 2, and, among length-3 addresses, all 9 that start with 1, all 9 that start with 2, and then 311. So 312 is trial number $1 + 3 + 9 + 18 + 1 + 1 = 33$. The total number of simulated steps of $N$ is at most $0\cdot 1 + 1 \cdot 3 + 2 \cdot 9 + 3 \cdot 20 = 81$. The branch 1, 11, 111, … may be infinite, but $D$ only ever runs it for $|\alpha|$ steps.

## Practice problems

**Problem 8.1 (easy).** Under $\delta(q_7, 0) = (q_8, 1, L)$, what does $1011\,q_7\,01111$ yield? What does it yield under $\delta(q_7, 0) = (q_8, 1, R)$? And what does $q_7\,01$ yield under the first rule?

> [!example]- Solution
> The head reads the 0 just right of $q_7$. Left move: $101\,q_8\,111111$ (the 0 becomes 1 and the head moves onto the last 1 of $1011$). Right move: $10111\,q_8\,1111$. At the left wall the head cannot move left: $q_7\,01 \vdash q_8\,11$.

**Problem 8.2 (easy-medium; adapted from a Sipser Chapter 3 problem).** A TM with a **doubly infinite tape** has cells indexed by $\mathbb{Z}$, input in cells $0, \dots, n - 1$ and no left wall. Show it recognizes only Turing-recognizable languages.

> [!example]- Solution
> Build a 2-tape standard TM $S$ (then apply Theorem 3.13). Fold the tape at cell 0: tape 1 holds cells $0, 1, 2, \dots$ and tape 2 holds cells $-1, -2, \dots$, each behind an end marker $\$$ in cell 0. The finite control remembers which half the virtual head is on. On the nonnegative half, simulate moves directly. On the negative half, simulate with **L and R swapped** (moving left in $M$ moves away from cell 0, which is rightward on tape 2). When the active head would step onto $\$$, step back and switch halves: from cell 0 going left, continue at cell $-1$ (tape 2, first cell), and from cell $-1$ going right, continue at cell 0. By induction, the two tapes together with the side bit always encode $M$'s tape and head, so $S$ accepts, rejects or loops exactly when $M$ does.

**Problem 8.3 (medium; adapted from Sipser Exercises 3.15 and 3.16).** Show that the Turing-recognizable languages are closed under concatenation. Why does trying the splits one after another fail? What changes for decidable languages?

> [!example]- Solution
> Let $M_A, M_B$ recognize $A, B$. Sequential splitting fails: if $M_A$ loops on the first prefix tried, the machine never reaches the split that works. Instead use an NTM $N$: on $w$, guess a split $w = xy$, run $M_A$ on $x$ and then $M_B$ on $y$, and accept if both accept. Some branch accepts iff some split works iff $w \in A \circ B$; by Theorem 3.16 a DTM recognizes the same language. (Deterministically: dovetail over the $n + 1$ splits, running both machines on every split for $i$ steps at stage $i$.) If $M_A, M_B$ are deciders, all $n + 1$ splits can be tried one after another, since every run halts, so the decidable languages are closed under concatenation too.

**Problem 8.4 (medium-hard; adapted from a Sipser Chapter 3 problem).** A **TM with left reset** has $\delta : Q \times \Gamma \to Q \times \Gamma \times \{R, \text{RESET}\}$, where RESET sends the head to cell 0. Show these machines recognize exactly the Turing-recognizable languages.

> [!example]- Solution
> *Standard simulates reset:* put a marker in cell 0 (shift the input right); on RESET, run left until the marker, then step right.
> *Reset simulates standard:* only left moves need work. To move left from cell $k$ after writing $c$: write a hatted $\hat c$ (a tagged copy of the symbol) to mark the target, then RESET. Now advance a pebble: put it on cell 0, step right and look at the next cell. If it holds $\hat c$, the pebbled cell is $k - 1$: unhat $\hat c$, RESET, walk right to the pebble, remove it, and continue there in the new state. Otherwise RESET, walk to the pebble, move it one cell right, and repeat. If $k = 0$, just stay put (a left move at the wall does not move). Each simulated left move costs $O(k^2)$ steps, but only time is lost, never power.

**Problem 8.5 (exam-hard; classical result on two-way automata, Rabin and Scott 1959, Shepherdson 1959).** A **read-only TM** may move its head both ways over $\vdash w \dashv$ (end markers) but may never change a symbol. Prove it recognizes only regular languages.

> [!example]- Solution
> For a prefix $x$, define a behavior table $T_x$ on $Q \cup \{\text{init}\}$: $T_x(\text{init})$ is the state in which $M$, started at the left end in $q_0$, first leaves $\vdash x$ to the right, or accept, reject or loop if it never does; $T_x(q)$ is the state in which $M$ next leaves $\vdash x$ to the right after entering its last cell from the right in state $q$, or accept, reject or loop. Because nothing is ever written, $T_x$ captures everything the prefix can do in any future: each time the head re-enters $x$, the outcome is $T_x(q)$, whatever the suffix $y$ is. So $T_x = T_{x'}$ implies $xy \in L(M) \iff x'y \in L(M)$ for every $y$. There are at most $(|Q| + 3)^{|Q| + 1}$ tables, so the Myhill-Nerode relation has finitely many classes and $L(M)$ is regular ([[Myhill-Nerode and DFA Minimization]]). Moral: two-way motion alone adds nothing; the power of a TM comes from *writing*.

## Self-check

1. True or false: if $M$ recognizes $A$ and $w \notin A$, then $M$ enters $q_{\text{reject}}$ on $w$.

> [!question]- Answer
> False. A recognizer only has to *not accept* $w$; it may reject or run forever.

2. A $k$-tape TM runs in time $t(n) \ge n$. What is the running time of Sipser's single-tape simulator: $O(k\,t)$, $O(t \log t)$, $O(t^2)$ or $O(2^t)$?

> [!question]- Answer
> $O(t^2)$: each of the $t$ simulated moves sweeps a packed tape of length $O(n + t)$. ($O(t \log t)$ is the Hennie-Stearns bound for a **two**-tape simulator.)

3. Why does depth-first search fail to simulate an NTM recognizer?

> [!question]- Answer
> If the first branch explored is infinite, DFS never returns from it and never sees an accepting node on another branch.

4. True or false: an NTM decides $A$ if it has an accepting branch exactly on the strings of $A$.

> [!question]- Answer
> False. A nondeterministic decider must also halt on **every** branch of **every** input. One infinite branch disqualifies it, even on an input that some other branch accepts.

5. Why is the number of legal $2 \times 3$ windows independent of the input length?

> [!question]- Answer
> Each of the six cells holds a symbol from the fixed set $Q \cup \Gamma \cup \{\#\}$, so there are at most $(|Q| + |\Gamma| + 1)^6$ windows, a number that depends only on $M$.

6. Which recognizes strictly more languages than a deterministic one-tape TM: a 3-tape NTM, a quantum TM, a two-stack automaton, or none of these?

> [!question]- Answer
> None. All three recognize exactly the Turing-recognizable languages (Theorems 3.13 and 3.16, Minsky 1961, Bernstein-Vazirani 1997). They may differ in speed.

## Exam traps

> [!trap] "An NTM that accepts the right strings is a decider."
> A decider needs every branch to halt on every input. One looping branch makes the NTM a recognizer only.

> [!trap] "We proved the Church-Turing thesis in this lecture."
> We proved that formal models are equivalent (multitape, nondeterministic, $\lambda$-calculus). The thesis links them to the *informal* notion of an algorithm and cannot be proved; see [[Church-Turing Thesis]].

> [!trap] "Equivalent models are equally fast."
> Equivalence is about which languages are recognized or decided. The one-tape simulation costs $O(t^2)$ and the NTM simulation $2^{O(t)}$; whether the second can be made polynomial is [[P versus NP]], which is open.

> [!trap] "Moving left from cell 0 crashes or rejects."
> In Sipser's model the head simply stays on cell 0. Also, $\text{␣} \notin \Sigma$, so a blank never occurs inside the input.

> [!trap] "In $ua\,q_i\,bv$, the machine reads $a$."
> It reads $b$, the symbol to the **right** of the state. Slide 45 has a typo on exactly this point.

> [!trap] "Two stacks give something between context-free and Turing-recognizable."
> Two stacks, or one queue, already give full Turing power. There is no intermediate class here; see [[Turing Machine Variants]].

## Connections

- **Back:** [[L07 PDA and CFG Equivalence]] and [[Pushdown Automata]]: a PDA has unbounded memory with last-in, first-out access; a TM removes the access restriction. $\{w\#w\}$ is not context-free ([[Pumping Lemma for Context-Free Languages]]) but a TM decides it in $O(n^2)$.
- **Back:** [[L01 Introduction and Deterministic Finite Automata]]: the finite control is a DFA; Problem 8.5 shows that without writing, two-way motion still gives only regular languages.
- **Forward:** [[L09 Church-Turing Thesis and Decidability]] uses the thesis to justify high-level descriptions, encodes machines as strings $\langle M\rangle$, and introduces enumerators.
- **Forward:** [[L10 Undecidability and Reductions]] builds the universal machine $U$ and proves $A_{\text{TM}}$ undecidable.
- **Forward:** [[L12 The Computation History Method]] and [[L14 NP and the Cook-Levin Theorem]] turn the $2\times 3$ window idea into computation histories and the Cook-Levin tableau.
- **Forward:** [[L13 Time Complexity]] reuses the $O(t^2)$ multitape bound to show that the class P does not depend on the number of tapes.
- **Real world:** systems that must always terminate are deliberately *not* Turing-complete: eBPF programs in the Linux kernel are checked by a verifier that bounds their execution, and Bitcoin Script has no loops, precisely so that termination can be guaranteed before running them.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [47:41](https://www.youtube.com/watch?v=IycOPFmEQk8&t=2861s) MIT Lecture 5, the Turing machine model: introduces the read/write head that moves both ways on an unbounded tape, with accept and reject taking effect immediately. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [52:10](https://www.youtube.com/watch?v=IycOPFmEQk8&t=3130s) MIT Lecture 5, a first TM: crossing off $a$s, $b$s and $c$s: runs a multi-pass machine for $\{a^kb^kc^k\}$ and polls on how crossing off fits the model (extra tape symbols). ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [1:00:24](https://www.youtube.com/watch?v=IycOPFmEQk8&t=3624s) MIT Lecture 5, the 7-tuple (Definition 3.3): defines the input and tape alphabets, why the blank is not an input symbol, and the transition function. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [1:02:44](https://www.youtube.com/watch?v=IycOPFmEQk8&t=3764s) MIT Lecture 5, three outcomes: accept, reject, loop: explains that looping just means never halting and that rejecting by looping still counts as not accepting. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [1:07:28](https://www.youtube.com/watch?v=IycOPFmEQk8&t=4048s) MIT Lecture 5, deciders versus recognizers (Definitions 3.5, 3.6): defines a decider as a machine that halts on every input and draws decidable inside recognizable. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [07:22](https://www.youtube.com/watch?v=TTArY7ojshU&t=442s) MIT Lecture 6, multitape TMs (Theorem 3.13): defines $k$-tape machines and states that one tape recognizes the same languages. ([[Sipser 18404 Lecture 06 - TM Variants Church-Turing Thesis|transcript]])
- [18:27](https://www.youtube.com/watch?v=TTArY7ojshU&t=1107s) MIT Lecture 6, when a simulated tape outgrows its block: shows the single-tape simulator shifting the rest of its tape to make room, the step that costs the extra time. ([[Sipser 18404 Lecture 06 - TM Variants Church-Turing Thesis|transcript]])
- [20:11](https://www.youtube.com/watch?v=TTArY7ojshU&t=1211s) MIT Lecture 6, nondeterministic TMs (Theorem 3.16): contrasts with NFAs and PDAs, then searches the computation tree, storing each live branch in its own block (the book uses an address tape). ([[Sipser 18404 Lecture 06 - TM Variants Church-Turing Thesis|transcript]])

## Sources

- Turing, A. M. (1936). On Computable Numbers, with an Application to the Entscheidungsproblem. *Proc. London Math. Soc.* 42. [link](https://doi.org/10.1112/plms/s2-42.1.230)
- Turing, A. M. (1937). On Computable Numbers … A Correction. [link](https://doi.org/10.1112/plms/s2-43.6.544)
- Turing, A. M. (1937). Computability and λ-Definability. *Journal of Symbolic Logic* 2(4). [link](https://doi.org/10.2307/2268280)
- Church, A. (1936). An Unsolvable Problem of Elementary Number Theory. *American Journal of Mathematics* 58(2). [link](https://doi.org/10.2307/2371045)
- Church, A. (1936b). A Note on the Entscheidungsproblem. *Journal of Symbolic Logic* 1(1). [link](https://doi.org/10.2307/2269326)
- Post, E. L. (1936). Finite Combinatory Processes, Formulation 1. *Journal of Symbolic Logic* 1(3). [link](https://doi.org/10.2307/2269031)
- Minsky, M. L. (1961). Recursive Unsolvability of Post's Problem of "Tag" and Other Topics in Theory of Turing Machines. *Annals of Mathematics* 74(3). [link](https://doi.org/10.2307/1970290)
- Hartmanis, J., and Stearns, R. E. (1965). On the Computational Complexity of Algorithms. *Trans. AMS* 117. [link](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- Hennie, F. C., and Stearns, R. E. (1966). Two-Tape Simulation of Multitape Turing Machines. *Journal of the ACM* 13(4). [link](https://doi.org/10.1145/321356.321362)
- Bernstein, E., and Vazirani, U. (1997). Quantum Complexity Theory. *SIAM Journal on Computing* 26(5). [link](https://doi.org/10.1137/S0097539796300921)
- De Mol, L. (2018). Turing Machines. *Stanford Encyclopedia of Philosophy*. [link](https://plato.stanford.edu/entries/turing-machine/)
- O'Connor, J. J., and Robertson, E. F. Alan Mathison Turing. MacTutor. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Turing/)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §3.1 to §3.3 and §7.4. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[Turing Machines]]
- [[Turing Machine Variants]]
- [[Church-Turing Thesis]]
- [[Decidable and Recognizable Languages]]
- [[Pushdown Automata]]
- [[L09 Church-Turing Thesis and Decidability]]
- [[L10 Undecidability and Reductions]]
- [[L12 The Computation History Method]]
- [[PS3 Problem 2 Coaching]]
- [[PS3 Problem 3 Coaching]]
- [[Course Map]]
- [[Lab Hub]]
- [[Misconception Catalog]]
