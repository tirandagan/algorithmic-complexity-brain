---
type: "lecture"
title: "L02 Regular Operations and NFAs"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 2
sipser: "1.1 (Definition 1.23, Theorems 1.25-1.26), 1.2 (Theorems 1.45, 1.47, 1.49)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Regular Operations and Closure Properties]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Deterministic Finite Automata]]"
  - "[[L01 Introduction and Deterministic Finite Automata]]"
  - "[[L03 NFA to DFA and Regular Expressions]]"
  - "[[Subset Construction]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://amturing.acm.org/award_winners/scott_1193622.cfm"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1145/363347.363387"
  - "https://swtch.com/~rsc/regexp/regexp1.html"
  - "https://amturing.acm.org/award_winners/thompson_4588371.cfm"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=re-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=nondeterminism"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-lab"
---

# L02 Regular Operations and NFAs

**Regular languages are closed under union, concatenation and star, and the cleanest way to see it is to let the machine guess.** Union yields to a deterministic product construction that runs two DFAs in lockstep, but concatenation does not: a one-pass DFA cannot know where $x$ ends and $y$ begins. Lecture 2 changes the rules of the game: a **nondeterministic** finite automaton may split into clones, take free $\epsilon$-moves and accept if any clone survives in an accept state. With that power, union, concatenation and star become three small wiring diagrams whose size is additive.

> [!abstract] At a glance
> - The three regular operations $\cup$, $\circ$, $^*$ on languages (the slides' oreo/ginger and cookie/icecream example) and the central claim "regular languages are closed under regular operations".
> - Theorem 1.25 by the **product construction** $Q_1 \times Q_2$ (8 states on the slide 7 example), with intersection as a one-line corollary.
> - Why concatenation defeats a DFA (slide 10) and how an $\epsilon$-bridge "magically guesses" the split point (slides 11 and 12).
> - NFA semantics as **clones**: process the symbol first, then take every free move; a clone with no move dies; accept iff some clone ends in $F$.
> - NFA closure under $\cup, \circ, ^*$ (Theorems 1.45, 1.47, 1.49) with $n_1+n_2+1$, $n_1+n_2$ and $n_1+1$ states, and the classic star trap.
> - Sipser: §1.1 (Definition 1.23, Theorems 1.25 and 1.26), §1.2 (Theorems 1.45, 1.47, 1.49). Builds on: [[L01 Introduction and Deterministic Finite Automata]], [[Deterministic Finite Automata]]. Unlocks: [[L03 NFA to DFA and Regular Expressions]], [[Subset Construction]], [[Regular Expressions and Kleene's Theorem]].

## The story

Nondeterminism is arguably the most consequential idea in theoretical computer science, and it entered the field through a paper about finite automata. In the summer of 1957 two young logicians, **Michael O. Rabin** and **Dana S. Scott**, both connected to Alonzo Church's Princeton, spent the summer at IBM Research. Their brief was to put the new theory of finite automata, begun by Kleene's study of nerve nets ([Kleene 1956](https://doi.org/10.1515/9781400882618-002)), on a clean mathematical footing.

The result, published in the April 1959 *IBM Journal of Research and Development* as "Finite Automata and Their Decision Problems" ([Rabin and Scott 1959](https://doi.org/10.1147/rd.32.0114)), did much more. It introduced machines that may *choose* among several next states, proved that such machines recognize exactly the same languages as deterministic ones (the subset construction you meet in [[L03 NFA to DFA and Regular Expressions]]), and showed how the extra freedom makes closure proofs almost effortless. Rabin and Scott's original model allowed several start states rather than $\epsilon$-moves; the $\epsilon$-transitions used in Sipser and in the slides were folded in soon after because they make wiring machines together trivial.

The prophetic part is what happened when later researchers added the same freedom to stronger machines. For pushdown automata it adds genuine power ([[L06 CFL Pumping Lemma and Pushdown Automata]]): nondeterministic PDAs recognize more than deterministic ones. For polynomial-time Turing machines it creates the class NP and the open question $\mathrm{P} \overset{?}{=} \mathrm{NP}$ ([[L14 NP and the Cook-Levin Theorem]]). For space-bounded machines it creates NL and Savitch's theorem ([[L18 Space Complexity]]). The guess-and-verify reading of slide 12, "magically guess when one 1 remains in the unseen input", is the same intuition that later defines NP: a certificate is a recorded guess.

Nondeterminism also turned out to be practical. In June 1968 **Ken Thompson** published a four-page note in *Communications of the ACM* ([Thompson 1968](https://doi.org/10.1145/363347.363387)) that compiled a regular expression into an NFA and simulated **all live states at once**, one character at a time: exactly the clone model of slide 14. Decades later, **Russ Cox** showed that engines which instead backtrack through one branch at a time can take exponential time on innocent-looking patterns, while the Thompson simulation stays linear in the text ([Cox 2007](https://swtch.com/~rsc/regexp/regexp1.html)). Thompson shared the 1983 Turing Award with Dennis Ritchie for UNIX ([ACM](https://amturing.acm.org/award_winners/thompson_4588371.cfm)); Rabin and Scott had received theirs in 1976.

> [!story] The Turing Award citation for nondeterminism
> The ACM's 1976 citation for Dana Scott reads: "Along with Michael O. Rabin, for their joint paper 'Finite Automata and Their Decision Problem,' which introduced the idea of nondeterministic machines, which has proved to be an enormously valuable concept. Their (Scott & Rabin) classic paper has been a continuous source of inspiration for subsequent work in this field." ([ACM A.M. Turing Award, Dana S. Scott](https://amturing.acm.org/award_winners/scott_1193622.cfm)). Note that the citation prints "Decision Problem" in the singular; the paper's title is plural.

## Picture it

![[L02-nfa-closure-kit.svg]]
*Notice: each closure construction adds at most one state and a few $\epsilon$-arrows, so sizes add ($n_1 + n_2 + 1$, $n_1 + n_2$, $n_1 + 1$); the star card shows why the new start state must be fresh.*

![[L02-nfa-clones-anim.svg]]
*Notice: on every symbol each clone first moves (or dies), and only then do new clones appear along $\epsilon$-arrows; the input 10110 is accepted because one clone sits in $q_4$ at the end.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q0: 0
    q0 --> q1: 1
    q1 --> q1: 0, 1
    q1 --> p0: ε (guess the split)
    p0 --> p0: 0
    p0 --> p1: 1
    p1 --> p1: 0
    p1 --> p2: 1
    p2 --> p2: 0, 1
    p1 --> [*]
```
*Notice: this is slide 12. The left half recognizes $A$ = "at least one 1", the right half $B$ = "exactly one 1". The $\epsilon$-bridge from $q_1$ to $p_0$ lets the machine bet that exactly one 1 remains; wrong bets die in $p_2$ or never reach $p_1$. The whole machine recognizes $A \circ B = \{w : w \text{ has at least two 1s}\}$.*

```mermaid
flowchart LR
    W["input w, read once"] --> M1["M1 state r1"]
    W --> M2["M2 state r2"]
    M1 --> P["product state (r1, r2)"]
    M2 --> P
    P --> U{"union: r1 in F1 or r2 in F2"}
    P --> I{"intersection: r1 in F1 and r2 in F2"}
    P --> D{"difference: r1 in F1 and r2 not in F2"}
```
*Notice: one product machine serves every Boolean combination; only the accept set changes. This is why Idea 2 on slide 6 ("run both at once") succeeds where Idea 1 ("run one, then the other") fails.*

## Core ideas

> [!definition] Definition 1.23 (Sipser): The regular operations
> For languages $A, B$: **union** $A \cup B = \{w : w \in A \text{ or } w \in B\}$; **concatenation** $A \circ B = \{xy : x \in A,\ y \in B\}$; **star** $A^* = \{x_1 x_2 \cdots x_k : k \ge 0,\ x_i \in A\}$. Because $k = 0$ is allowed, $\epsilon \in A^*$ for every $A$, and $\emptyset^* = \{\epsilon\}$.

> [!example] The slide 3 example
> With $A = \{\text{oreo}, \text{ginger}\}$ and $B = \{\text{cookie}, \text{icecream}\}$: $A \circ B$ has the four strings oreocookie, oreoicecream, gingercookie, gingericecream, and $A^*$ contains $\epsilon$, oreo, ginger, oreoginger, gingeroreo, oreooreo, and so on.

> [!theorem] Theorem 1.25 (Sipser): Closure under union
> If $A_1$ and $A_2$ are regular, so is $A_1 \cup A_2$.
>
> > [!proof]- Proof sketch (product construction)
> > Let $M_i = (Q_i, \Sigma, \delta_i, q_i, F_i)$ recognize $A_i$ (same alphabet, as on slide 8). Define $M = (Q_1 \times Q_2, \Sigma, \delta, (q_1, q_2), F)$ with $\delta((r_1, r_2), a) = (\delta_1(r_1, a), \delta_2(r_2, a))$ and $F = (F_1 \times Q_2) \cup (Q_1 \times F_2)$. By induction on $|w|$, $\Delta((q_1, q_2), w) = (\Delta_1(q_1, w), \Delta_2(q_2, w))$: the base case is $w = \epsilon$, and the step applies $\delta$ componentwise. So $M$ accepts $w$ iff $\Delta_1(q_1, w) \in F_1$ or $\Delta_2(q_2, w) \in F_2$, iff $w \in A_1 \cup A_2$.

> [!theorem] Corollary (Sipser §1.1): Closure under intersection
> If $A_1, A_2$ are regular, so is $A_1 \cap A_2$: use the same product with $F = F_1 \times F_2$, or use De Morgan, $A_1 \cap A_2 = \overline{\overline{A_1} \cup \overline{A_2}}$, together with complement closure from [[L01 Introduction and Deterministic Finite Automata]].

> [!theorem] Theorem 1.26 (Sipser): Closure under concatenation
> If $A_1, A_2$ are regular, so is $A_1 \circ A_2$. Slide 9 states it; slides 10 to 12 show why a direct DFA proof stalls, and the proof is completed by Theorem 1.47 below plus the NFA-to-DFA equivalence of [[L03 NFA to DFA and Regular Expressions]].

> [!definition] Nondeterministic finite automaton (informal, slides 13 and 14; formal version is Sipser Definition 1.37 in L03)
> Each state may have **outgoing $\epsilon$-transitions**, **several** outgoing transitions with the same label, or **none** for some label. Processing: start with clones in every state reachable from $q_0$ by $\epsilon$-moves. For each input symbol $a$, every clone reads $a$; a clone with no $a$-edge **dies**; a clone with several $a$-edges **splits**; then every clone spawns clones along all $\epsilon$-paths. The NFA **accepts** iff, after the last symbol, at least one clone is in an accept state. See [[Nondeterministic Finite Automata]].

> [!theorem] Theorem 1.45 (Sipser): NFA languages are closed under union
> If NFAs $N_1, N_2$ recognize $A_1, A_2$, some NFA recognizes $A_1 \cup A_2$.
>
> > [!proof]- Proof sketch
> > Make the state sets disjoint and add a fresh start state $q_0$ with $\delta(q_0, \epsilon) = \{q_1, q_2\}$ and no other moves; keep $F = F_1 \cup F_2$. Any accepting run leaves $q_0$ by one $\epsilon$-move and then stays inside one machine, so it accepts iff that machine accepts. Size $n_1 + n_2 + 1$.

> [!theorem] Theorem 1.47 (Sipser): NFA languages are closed under concatenation
> If NFAs $N_1, N_2$ recognize $A_1, A_2$, some NFA recognizes $A_1 \circ A_2$.
>
> > [!proof]- Proof sketch
> > Start at $q_1$; add an $\epsilon$-edge from every $f \in F_1$ to $q_2$; accept only in $F_2$. No edge returns from $N_2$ to $N_1$, so every accepting run reads some prefix $x$ inside $N_1$ ending in $F_1$ (so $x \in A_1$), crosses one bridge, and reads the rest $y$ inside $N_2$ ending in $F_2$ (so $y \in A_2$). Conversely, glue accepting runs for $x$ and $y$ with the bridge. Size $n_1 + n_2$.

> [!theorem] Theorem 1.49 (Sipser): NFA languages are closed under star
> If NFA $N_1$ recognizes $A$, some NFA recognizes $A^*$.
>
> > [!proof]- Proof sketch
> > Add a fresh **accepting** start state $q_0$ with $\delta(q_0, \epsilon) = \{q_1\}$, and add $\epsilon$-edges from every $f \in F_1$ back to $q_1$ (not to $q_0$). Then $\epsilon$ is accepted at $q_0$, and $x_1 \cdots x_k$ ($k \ge 1$, $x_i \in A$) is accepted by looping through $N_1$ $k$ times. Conversely, cut any accepting run at the loop-back edges; each piece starts at $q_1$ and ends in $F_1$, so it spells a string of $A$. Size $n_1 + 1$.

> [!theorem] Where the lecture stops (slide 20)
> So far we have proved that **NFA-recognizable** languages are closed under the regular operations. To conclude the same for **regular** (DFA-recognizable) languages we need: every NFA has an equivalent DFA (Theorem 1.39, next lecture). Moral of L03: "Think NFA!"

## Constructions step by step

**Construction 1: product DFA (union, intersection, any Boolean combination).**
1. Input: DFAs $M_1, M_2$ over the same $\Sigma$ (if the alphabets differ, the construction needs repair; working that out is [[PS1 Problem 1 Coaching|PS1 Problem 1]]).
2. States $Q_1 \times Q_2$, start $(q_1, q_2)$, transitions componentwise.
3. Accept set: $F_1 \times Q_2 \cup Q_1 \times F_2$ (union), $F_1 \times F_2$ (intersection), $F_1 \times (Q_2 \setminus F_2)$ (difference).
4. Correctness: the invariant $\Delta((q_1, q_2), w) = (\Delta_1(q_1, w), \Delta_2(q_2, w))$, by induction on $|w|$.
5. Size: $|Q_1| \cdot |Q_2|$, which can be necessary: for coprime $m, n$ the language $\{a^k : m \mid k \text{ and } n \mid k\}$ needs $mn$ states.

**Construction 2: NFA union.** Fresh $q_0$, two $\epsilon$-edges, keep both accept sets. Correct because the first move commits to one side. $n_1 + n_2 + 1$ states.

**Construction 3: NFA concatenation.** $\epsilon$-bridges $F_1 \to q_2$; unmark $F_1$; start $q_1$; accept $F_2$. Correct because there is no way back from $N_2$, so each accepting run crosses exactly one bridge. $n_1 + n_2$ states.

**Construction 4: NFA star.** Fresh accepting start $q_0 \xrightarrow{\epsilon} q_1$; loop-backs $F_1 \xrightarrow{\epsilon} q_1$. Correct because the fresh state has no incoming edges, so the only extra string it adds is $\epsilon$. $n_1 + 1$ states.

**Construction 5: simulating an NFA by clone sets (Thompson 1968).**
1. $S \leftarrow E(\{q_0\})$, the $\epsilon$-closure (graph search along $\epsilon$-edges).
2. For each symbol $a$: $S \leftarrow E\left(\bigcup_{r \in S} \delta(r, a)\right)$.
3. Accept iff $S \cap F \ne \emptyset$.
4. Cost: each step touches each state and edge at most once, so $O(|w| \cdot (|Q| + |\delta|))$ time and $O(|Q|)$ space. This is the same set $S$ that becomes a single DFA state in the [[Subset Construction]].

## Run it

> [!lab] Labs for this lecture
> - Companion app: [The regular operations](https://computation-theory-app.vercel.app/learn?topic=re-intro), [Nondeterminism](https://computation-theory-app.vercel.app/learn?topic=nondeterminism), [Nondeterministic computation](https://computation-theory-app.vercel.app/learn?topic=nfa-intro), [Lab: Explore an NFA](https://computation-theory-app.vercel.app/learn?topic=nfa-lab).
> - The vault labs that use these constructions come in L04: [Open the GNFA elimination lab](../../labs/gnfa-elimination.html) (regular expressions read off a DFA) and [Open the pumping game](../../labs/pumping-game-regular.html). All labs are listed in [[Lab Hub]].

1. **Try** Sipser's $N_1$ (contains 101 or 11) in the app's NFA lab on input `10110`. **Predict** the clone set after each symbol before you step: $\{q_1\} \to \{q_1, q_2, q_3\} \to \{q_1, q_3\} \to \{q_1, q_2, q_3, q_4\} \to \{q_1, q_2, q_3, q_4\} \to \{q_1, q_3, q_4\}$. **Check** that the run accepts.
2. **Try** the input `01001`. **Predict** whether any clone reaches $q_4$ (no: the sets go $\{q_1\}, \{q_1\}, \{q_1, q_2, q_3\}, \{q_1, q_3\}, \{q_1\}, \{q_1, q_2, q_3\}$). **Check** the reject verdict and notice that the $q_3$ clones die on 0.
3. **Try** the input `11`. **Predict** the set after the first 1. It is $\{q_1, q_2, q_3\}$, not $\{q_1, q_2\}$, because the $\epsilon$-move $q_2 \to q_3$ fires immediately. **Check** that the second 1 then reaches $q_4$ and the string is accepted.

## Worked examples

**Worked example 1: the slide 7 product.** $M_1$ has states $q_0, q_1$ and recognizes "ends in 1" ($q_1$ means "last symbol was 1"). $M_2$ has states $r_0, \dots, r_3$, where $r_j$ means "number of 1s $\equiv j \pmod 4$", and accepts in $r_3$ (as read from the slide 7 diagram). The product has $2 \times 4 = 8$ states, and for union the accept set is $\{q_1\} \times \{r_0, \dots, r_3\} \cup \{(q_0, r_3)\}$: five states.
- `0111`: $(q_0, r_0) \xrightarrow{0} (q_0, r_0) \xrightarrow{1} (q_1, r_1) \xrightarrow{1} (q_1, r_2) \xrightarrow{1} (q_1, r_3)$, accept (both coordinates accept).
- `1110`: $(q_0, r_0) \to (q_1, r_1) \to (q_1, r_2) \to (q_1, r_3) \xrightarrow{0} (q_0, r_3)$, accept (three 1s, although it ends in 0).
- `0110`: ends in $(q_0, r_2)$, reject. For **intersection** only $(q_1, r_3)$ would accept, so `1110` would be rejected.

**Worked example 2: why the concatenation DFA stalls, and the bridge.** Slide 10 takes $A$ = "contains at least one 1" (DFA $q_0, q_1$) and $B$ = "contains exactly one 1" (DFA $p_0, p_1, p_2$). Then $A \circ B = \{w : w \text{ contains at least two 1s}\}$: split just before the last 1. A DFA reading `0101` cannot know, when it first enters $q_1$, whether the 1 it will need for $B$ is still ahead. With the $\epsilon$-bridge $q_1 \to p_0$ the clone sets on `0101` are:
- start $\{q_0\}$; read 0: $\{q_0\}$; read 1: $\{q_1\}$ then $\epsilon$ gives $\{q_1, p_0\}$;
- read 0: $\{q_1, p_0\}$; read 1: $q_1 \to q_1$, $p_0 \to p_1$, then $\epsilon$: $\{q_1, p_0, p_1\}$. Since $p_1 \in F$, accept.
On `0100` the last two steps give $\{q_1, p_0\}$ twice; no clone reaches $p_1$ and the string is rejected, as it should be (only one 1).

**Worked example 3: the star trap, concretely.** Let $N_1$ recognize $A = a^*b$: states $q_1$ (start) and $q_2$ (accept), with $q_1 \xrightarrow{a} q_1$ and $q_1 \xrightarrow{b} q_2$. The shortcut "make $q_1$ accepting and add $q_2 \xrightarrow{\epsilon} q_1$" accepts `a` (loop at $q_1$, end in an accept state), but $a \notin (a^*b)^*$ because every nonempty string of $(a^*b)^*$ ends in $b$. The correct construction adds a fresh accepting $q_0$ with $q_0 \xrightarrow{\epsilon} q_1$; on `a` the only live clone ends in $q_1 \notin F$, so `a` is rejected, while $\epsilon$, `b`, `ab` and `abaab` are accepted.

## Practice problems

**Problem 2.1 (easy).** Design an NFA with at most 6 states over $\{0, 1\}$ for $L = \{w : w \text{ ends in } 01 \text{ or contains } 110\}$.

> [!example]- Solution
> States $q_0$ (start), $a_1, a_2, b_1, b_2, b_3$; accept $\{a_2, b_3\}$. $q_0$ loops on 0 and 1. Branch A (ends in 01): $q_0 \xrightarrow{0} a_1 \xrightarrow{1} a_2$, and $a_2$ has no outgoing edges, so a clone survives in $a_2$ only if the last two symbols are 01. Branch B (contains 110): $q_0 \xrightarrow{1} b_1 \xrightarrow{1} b_2 \xrightarrow{0} b_3$, and $b_3$ loops on 0 and 1. A run accepts iff it enters branch A exactly two symbols before the end on a suffix 01, or enters branch B at the start of an occurrence of 110. Six states and no $\epsilon$-moves; the shared looping start replaces a union gadget.

**Problem 2.2 (medium).** NFA $N$ over $\{a, b\}$ with states $q_0$ (start), $q_1, q_2, q_3$ (accept $\{q_3\}$): $\delta(q_0, \epsilon) = \{q_1\}$, $\delta(q_0, a) = \{q_0\}$; $\delta(q_1, \epsilon) = \{q_2\}$, $\delta(q_1, b) = \{q_2\}$; $\delta(q_2, \epsilon) = \{q_1\}$, $\delta(q_2, a) = \{q_3\}$; $\delta(q_3, b) = \{q_0, q_3\}$; all others empty. Trace the clone sets on `aba` and `bb`, and explain why the $\epsilon$-cycle $q_1 \leftrightarrow q_2$ causes no infinite loop.

> [!example]- Solution
> $E(S)$ is a reachability set on a finite graph, so a cycle only means "already visited": $E(\{q_0\}) = \{q_0, q_1, q_2\}$, $E(\{q_1\}) = E(\{q_2\}) = \{q_1, q_2\}$, $E(\{q_3\}) = \{q_3\}$.
> `aba`: $S_0 = \{q_0, q_1, q_2\}$. Read $a$: $\{q_0\} \cup \{q_3\} = \{q_0, q_3\}$, closure $\{q_0, q_1, q_2, q_3\}$. Read $b$: $\{q_2\} \cup \{q_0, q_3\}$, closure $\{q_0, q_1, q_2, q_3\}$. Read $a$: $\{q_0, q_3\}$, closure $\{q_0, q_1, q_2, q_3\}$. Contains $q_3$: **accept**.
> `bb`: $S_0 = \{q_0, q_1, q_2\}$. Read $b$: only $q_1 \to q_2$, closure $\{q_1, q_2\}$. Read $b$: again $\{q_1, q_2\}$. No $q_3$: **reject**.

**Problem 2.3 (medium-hard).** Prove that if $A$ is regular then so are $\mathrm{PREFIX}(A) = \{u : \exists v,\ uv \in A\}$ and $\mathrm{SUFFIX}(A) = \{v : \exists u,\ uv \in A\}$.

> [!example]- Solution
> Let $M = (Q, \Sigma, \delta, q_0, F)$ be a DFA for $A$.
> PREFIX: let $F_{\text{pre}} = \{q : \exists v,\ \Delta(q, v) \in F\}$ (states that can still reach $F$; compute by reverse graph search from $F$). Then $u \in L(Q, \Sigma, \delta, q_0, F_{\text{pre}})$ iff $\exists v$ with $\Delta(\Delta(q_0, u), v) = \Delta(q_0, uv) \in F$ iff $u \in \mathrm{PREFIX}(A)$. Same number of states.
> SUFFIX: let $Q_{\text{reach}}$ be the states reachable from $q_0$. Build an NFA with a fresh start state $s$ and $\delta(s, \epsilon) = Q_{\text{reach}}$, otherwise the transitions of $M$, accept $F$. It accepts $v$ iff some reachable $q = \Delta(q_0, u)$ has $\Delta(q, v) \in F$, i.e. $uv \in A$. Using all of $Q$ instead of $Q_{\text{reach}}$ would be wrong: an unreachable state with a path to $F$ would add suffixes of strings that $M$ never reads from $q_0$. Regularity follows because NFA languages are regular (L03).

**Problem 2.4 (hard).** For a language $A$ let $\tfrac12 A = \{x : \exists y,\ |y| = |x| \text{ and } xy \in A\}$, the first halves of the even-length strings of $A$. Prove that $\tfrac12 A$ is regular when $A$ is.

> [!example]- Solution
> Let $M = (Q, \Sigma, \delta, q_0, F)$ be a DFA for $A$. For $k \ge 0$ let $R_k = \{q : \exists y,\ |y| = k,\ \Delta(q, y) \in F\}$, the states that reach $F$ in exactly $k$ steps. Then $R_0 = F$ and $R_{k+1} = \mathrm{Pre}(R_k)$, where $\mathrm{Pre}(S) = \{p : \exists b \in \Sigma,\ \delta(p, b) \in S\}$.
> Build a DFA with states $Q \times \mathcal{P}(Q)$, start $(q_0, F)$, transitions $((q, S), a) \mapsto (\delta(q, a), \mathrm{Pre}(S))$, and accept states $\{(q, S) : q \in S\}$. By induction on $|x|$, the state after reading $x$ is $(\Delta(q_0, x), R_{|x|})$: the first coordinate is $M$'s run, the second ignores the symbols and only counts them.
> So the DFA accepts $x$ iff $\Delta(q_0, x) \in R_{|x|}$ iff some $y$ with $|y| = |x|$ has $\Delta(q_0, xy) = \Delta(\Delta(q_0, x), y) \in F$ iff $x \in \tfrac12 A$. Size $|Q| \cdot 2^{|Q|}$ (only reachable pairs need to be built). The unknown future $y$ is summarized by a *set* of states, as in the subset construction.

**Problem 2.5 (exam-hard).** Let $E_1(A)$ be the strings at edit distance at most 1 from some string of $A$ (one substitution, insertion or deletion). Prove that $E_1(A)$ is regular when $A$ is.

> [!example]- Solution
> Two layers of a DFA $M$ for $A$: layer 0 = "no edit used", layer 1 = "edit used". States $Q \times \{0, 1\}$, start $(q_0, 0)$, accept $F \times \{0, 1\}$. Layer 1 copies $M$ exactly. From $(q, 0)$ on input $a$: stay faithful, $(\delta(q, a), 0)$; **substitute**, $(\delta(q, b), 1)$ for any $b$; **insert** (the input has an extra symbol), $(q, 1)$. From $(q, 0)$ on $\epsilon$: **delete** (the input is missing a symbol), $(\delta(q, b), 1)$ for any $b$.
> No edge goes back from layer 1 to layer 0, so an accepting run crosses at most once. A run that never crosses accepts exactly $A$. A run that crosses by substitution reads $xay$ while $M$ follows $xby \in A$; by insertion reads $xay$ while $M$ follows $xy \in A$; by deletion reads $xy$ while $M$ follows $xby \in A$. Conversely each single edit of some $u \in A$ gives such a run. $2|Q|$ states; $k$ edits need $(k+1)|Q|$.

## Self-check

**Q1.** True or false: replacing $F$ by $Q \setminus F$ in an NFA always gives an NFA for the complement.
> [!question]- Answer
> False. NFA acceptance is existential: a string can have one clone in $F$ and another in $Q \setminus F$, so it would be accepted by both machines; dead clones are ignored by both. Determinize first, then flip.

**Q2.** In the product of $M_1$ ($m$ states) and $M_2$ ($n$ states), which accept set gives $A_1 \cap A_2$: (A) $(F_1 \times Q_2) \cup (Q_1 \times F_2)$, (B) $F_1 \times F_2$, (C) $(Q_1 \setminus F_1) \times (Q_2 \setminus F_2)$, (D) $F_1 \cup F_2$?
> [!question]- Answer
> (B). Both coordinates must accept. (C) recognizes $\overline{A_1} \cap \overline{A_2}$; (D) is not even a set of pairs.

**Q3.** What is $\emptyset^*$?
> [!question]- Answer
> $\{\epsilon\}$: star always allows $k = 0$ pieces.

**Q4.** Why does the star construction add a new start state instead of marking $q_1$ accepting?
> [!question]- Answer
> If $q_1$ has incoming edges inside $N_1$ (for example the $a$-loop of $a^*b$), marking it accepting accepts strings such as `a` that are not in $A^*$. A fresh state has no incoming edges, so it adds only $\epsilon$.

**Q5.** True or false: every DFA is an NFA.
> [!question]- Answer
> True: take $\delta_N(q, a) = \{\delta(q, a)\}$ and $\delta_N(q, \epsilon) = \emptyset$.

**Q6.** On slide 15, what happens to a clone that reads 0 in a state with no 0-edge, and when is the string rejected?
> [!question]- Answer
> That clone dies; the others continue. The string is rejected only if, after the last symbol, no surviving clone is in an accept state (including the case that all clones died).

## Exam traps

> [!trap] "To complement an NFA, flip its accept states."
> Acceptance is "some clone accepts". Flipping gives "some clone rejects", which is a different language. Convert to a DFA with the [[Subset Construction]] first, then flip.

> [!trap] "For $A^*$, just make the old start state accepting."
> Breaks whenever the old start state has incoming edges ($a^*b$ falsely accepts `a`). Always add a fresh accepting start state with no incoming edges.

> [!trap] "In $A_1 \circ A_2$, keep $N_1$'s accept states."
> Then the machine recognizes $A_1 \cup (A_1 \circ A_2)$. Unmark $F_1$; those states only get $\epsilon$-bridges to $q_2$.

> [!trap] "An NFA guesses correctly, so it can count or solve harder problems."
> The guesses range over finitely many states, and L03 proves NFAs recognize exactly the regular languages. The gain is succinctness, not power.

> [!trap] "No $\epsilon$-moves happen before the first symbol."
> The initial clone set is $E(\{q_0\})$. If $q_0 \xrightarrow{\epsilon} f$ with $f \in F$, the NFA accepts $\epsilon$ even though $q_0 \notin F$.

> [!trap] "The product construction works for any two DFAs as written."
> Slide 8 assumes one shared alphabet. If $a \in \Sigma_2 \setminus \Sigma_1$ then $\delta_1(r_1, a)$ is undefined, so the product as written is not a DFA over $\Sigma_1 \cup \Sigma_2$. Repairing this is the heart of [[PS1 Problem 1 Coaching|PS1 Problem 1]], so think it through there with the hint ladder.

## Connections

- Backward: [[L01 Introduction and Deterministic Finite Automata]] supplies the 5-tuple, $\Delta$ and the induction-on-$|w|$ proof style used for the product.
- Backward: [[Deterministic Finite Automata]] and complement closure combine with the product to give intersection and difference.
- Forward: [[L03 NFA to DFA and Regular Expressions]] formalizes NFAs, proves Theorem 1.39 by the [[Subset Construction]], and reuses Constructions 2 to 4 as the induction step of regular expression to NFA.
- Forward: [[L04 GNFAs and the Pumping Lemma]] relabels NFA edges with whole regular expressions (GNFAs) and uses closure under intersection to simplify non-regularity proofs.
- Forward: [[L06 CFL Pumping Lemma and Pushdown Automata]] keeps the same clone semantics for pushdown automata, where nondeterminism finally adds power.
- Forward: [[L14 NP and the Cook-Levin Theorem]] turns "guess the split, then verify" into the definition of NP; whether that guessing helps for polynomial time is the open [[P versus NP]] question.
- Real world: RE2 (Google), Go's `regexp` and Rust's `regex` crate simulate the clone set directly (Thompson's method), which guarantees time linear in the text and avoids catastrophic backtracking ([Cox 2007](https://swtch.com/~rsc/regexp/regexp1.html)).

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [33:47](https://www.youtube.com/watch?v=9syvZr-9xwk&t=2027s) MIT Lecture 1, the regular operations: introduces union, concatenation and star as operations on languages, works them on small word languages, and stresses that star always contains the empty string. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [45:33](https://www.youtube.com/watch?v=9syvZr-9xwk&t=2733s) MIT Lecture 1, closure under union by the product construction: builds a machine on pairs of states that runs both DFAs at once, and notes that requiring both coordinates to accept would give intersection instead. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [56:06](https://www.youtube.com/watch?v=9syvZr-9xwk&t=3366s) MIT Lecture 1, why a direct DFA for concatenation stalls: tries simulating the first machine and then switching to the second, and shows the switch point cannot be known before the rest of the input arrives. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [06:30](https://www.youtube.com/watch?v=oNsscmUwjMU&t=390s) MIT Lecture 2, nondeterminism and the NFA: introduces NFAs by example, showing several moves or none on a symbol, empty-string arrows, and the rule that one accepting path overrules every rejecting one. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [16:37](https://www.youtube.com/watch?v=oNsscmUwjMU&t=997s) MIT Lecture 2, when every clone dies: finishes the N1 example on abb, where all branches die, so that input and every extension of it are rejected. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [24:00](https://www.youtube.com/watch?v=oNsscmUwjMU&t=1440s) MIT Lecture 2, three ways to picture nondeterminism: compares the parallel view (the machine copies itself at each choice), the tree-of-possibilities view, and the view of a machine that always guesses right. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [40:44](https://www.youtube.com/watch?v=oNsscmUwjMU&t=2444s) MIT Lecture 2, NFA concatenation: adds empty-string arrows from the first machine's accept states to the second machine's start state, so the NFA guesses where the split falls. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [44:26](https://www.youtube.com/watch?v=oNsscmUwjMU&t=2666s) MIT Lecture 2, NFA star and the start-state trap: adds loop-back arrows from accept states to the start, then explains why making the old start state accepting is wrong and adds a fresh accepting start state instead. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])

## Sources

- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. *IBM Journal of Research and Development* 3(2). [link](https://doi.org/10.1147/rd.32.0114)
- Association for Computing Machinery (1976). Dana S. Scott, A.M. Turing Award citation. [link](https://amturing.acm.org/award_winners/scott_1193622.cfm)
- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. *Automata Studies*. [link](https://doi.org/10.1515/9781400882618-002)
- Thompson, K. (1968). Programming techniques: Regular expression search algorithm. *CACM* 11(6). [link](https://doi.org/10.1145/363347.363387)
- Association for Computing Machinery (1983). Kenneth Lane Thompson, A.M. Turing Award citation. [link](https://amturing.acm.org/award_winners/thompson_4588371.cfm)
- Cox, R. (2007). Regular Expression Matching Can Be Simple And Fast. [link](https://swtch.com/~rsc/regexp/regexp1.html)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §1.1 and §1.2. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[Regular Operations and Closure Properties]]
- [[Nondeterministic Finite Automata]]
- [[Deterministic Finite Automata]]
- [[Subset Construction]]
- [[Regular Expressions and Kleene's Theorem]]
- [[L01 Introduction and Deterministic Finite Automata]]
- [[L03 NFA to DFA and Regular Expressions]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[PS1 Problem 1 Coaching]]
- [[PS1 Problem 2 Coaching]]
- [[PS1 Problem 4 Coaching]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Lab Hub]]
