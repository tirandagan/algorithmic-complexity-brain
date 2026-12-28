---
type: "lecture"
title: "L01 Introduction and Deterministic Finite Automata"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 1
sipser: "0.2, 1.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[What Is a Computation]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[L02 Regular Operations and NFAs]]"
  - "[[Course Map]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1007/BF02478259"
  - "https://www.rand.org/pubs/research_memoranda/RM704.html"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1515/9781400882618-006"
  - "https://doi.org/10.1090/S0002-9939-1958-0135681-9"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1016/B978-0-12-417750-5.50022-1"
  - "https://doi.org/10.1145/360825.360855"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=fa-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=fa-formal"
  - "https://computation-theory-app.vercel.app/learn?topic=fa-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=fa-builder"
  - "https://computation-theory-app.vercel.app/learn?topic=min-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=min-lab"
---

# L01 Introduction and Deterministic Finite Automata

A deterministic finite automaton (DFA) is the simplest honest model of a computer: it reads its input once, left to right, and remembers only which of finitely many states it is in. The whole art of DFA design is choosing what each state *means*: a crisp summary of the prefix read so far that is exactly enough to decide every possible future. Lecture 1 frames the course with three puzzles (Hamiltonian cycles, chess, dominoes) that preview complexity, PSPACE and undecidability, then builds DFAs from a tennis scoreboard and shows that two states with identical futures can be merged.

> [!abstract] At a glance
> - Course frame: automata (what is a machine?), computability (what can be computed?), complexity (what can be computed efficiently?), previewed by three puzzles.
> - The 5-tuple $(Q, \Sigma, \delta, q_0, F)$, acceptance by a run $r_0, \dots, r_n$, the language $L(M)$, and regular languages.
> - Design by invariant: each state stands for "what I must remember about the prefix", e.g. the length of the trailing run of 0s.
> - First look at minimization: the 20-state tennis DFA collapses to 17 states because some states have identical futures.
> - Sipser: §0.2 (strings and languages), §1.1 (Definition 1.5, Definition 1.16).
> - Builds on: [[What Is a Computation]]. Unlocks: [[L02 Regular Operations and NFAs]], [[Myhill-Nerode and DFA Minimization]], [[Regular Operations and Closure Properties]].

## The story

Finite automata were born in neurophysiology, not engineering. In 1943 the neurophysiologist Warren McCulloch and the young logician Walter Pitts asked how a brain made of all-or-none neurons could carry out logic and keep memories. Their answer, [McCulloch and Pitts 1943](https://doi.org/10.1007/BF02478259), modelled neurons as binary threshold units wired into a network with unit time delays and feedback loops. Without meaning to, they had written down the first mathematical model of finite-state computation: a network of $k$ binary neurons can only ever be in one of $2^k$ global configurations.

In 1951 Stephen Cole Kleene, a recursion theorist who had studied under Alonzo Church at Princeton ([MacTutor biography](https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/)), took up the question at the RAND Corporation: exactly which input histories can a McCulloch-Pitts net recognize? His 102-page memorandum [RM-704 (Kleene 1951)](https://www.rand.org/pubs/research_memoranda/RM704.html), revised for the 1956 Princeton volume *Automata Studies* edited by Claude Shannon and John McCarthy ([Kleene 1956](https://doi.org/10.1515/9781400882618-002)), stripped away the neurons and kept the abstraction we now call a finite automaton, together with the algebra of "regular events" that we meet in [[L03 NFA to DFA and Regular Expressions]].

Engineers reached the same object from the hardware side. Telephone switching and early digital computers were full of sequential circuits, and designers needed to know when two internal states behaved identically so one could be removed. In the same *Automata Studies* volume, Edward F. Moore's "Gedanken-experiments on sequential machines" ([Moore 1956](https://doi.org/10.1515/9781400882618-006)) treated a machine as a black box and asked what experiments on inputs and outputs could reveal about its hidden state. That is precisely the idea behind the tennis slides: two states are indistinguishable when no future input can tell them apart.

The algebra of indistinguishability was finished in 1957 to 1959. John Myhill (in a 1957 Wright Air Development Center technical report) and Anil Nerode ([Nerode 1958](https://doi.org/10.1090/S0002-9939-1958-0135681-9)) characterized regular languages by equivalence relations of finite index, and Michael Rabin and Dana Scott put both versions into their landmark paper ([Rabin and Scott 1959](https://doi.org/10.1147/rd.32.0114)), which also proved that the minimal DFA is unique. Making minimization fast took until 1971, when John Hopcroft gave an $O(|\Sigma|\, n \log n)$ partition-refinement algorithm ([Hopcroft 1971](https://doi.org/10.1016/B978-0-12-417750-5.50022-1)). Today the same machinery runs inside every lexer generator and multi-pattern text scanner, such as the [Aho and Corasick 1975](https://doi.org/10.1145/360825.360855) dictionary matcher that would solve the lecture's Harry Potter name-search slide in one pass.

> [!story] The tennis model does not play tennis
> The instructor's slide on the minimum-state tennis DFA makes a point every automaton designer must absorb: "The finite state model captures *exactly* the set of winning sequences for the server. It does not mimic the real game, nor does it track scores faithfully." (L01 slides, Stevens CS 601.) A DFA stores the equivalence class of the future, not the history. That is why 40-30 and Advantage-Server can be the same state.

## Picture it

![[L01-tennis-minimization.svg]]
*Notice: each dashed pair on the left reaches "Win" on exactly the same set of future point sequences, so each pair collapses to one state on the right.*

![[L01-dfa-trace-anim.svg]]
*Notice: the two machines agree on every step of input 10001 except the last, where one transition ($\delta(q_3, 1)$) decides between "ends in 000" and "contains 000".*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q0: 1
    q0 --> q1: 0
    q1 --> q2: 0
    q1 --> q0: 1
    q2 --> q3: 0
    q2 --> q0: 1
    q3 --> q3: 0
    q3 --> q0: 1
    q3 --> [*]
```
*Notice: state $q_k$ means "the input so far ends in exactly $k$ zeros" (or at least 3 for $q_3$); every 1 resets the count. This is the DFA for $\{w : w \text{ ends in } 000\}$ from L01 slides 24 to 27.*

```mermaid
flowchart LR
    A["Prefix u read so far"] --> B["Invariant: what about u matters for every future x?"]
    B --> C["One state per value of the invariant"]
    C --> D["delta preserves the invariant on each symbol"]
    D --> E["F = states whose invariant means 'u is in L'"]
    E --> F["Prove by induction on |w|"]
```
*Notice: DFA design is a loop invariant argument in disguise. If you cannot name what a state means, you cannot prove the machine correct.*

## Core ideas

> [!definition] Alphabet, string, language (Sipser §0.2)
> An **alphabet** $\Sigma$ is a nonempty finite set. A **string** over $\Sigma$ is a finite sequence $w = w_1 w_2 \cdots w_n$ with $w_i \in \Sigma$; its length is $|w| = n$, and the **empty string** $\epsilon$ has length 0. $\Sigma^*$ is the set of all strings over $\Sigma$. A **language** is any subset $A \subseteq \Sigma^*$.

> [!definition] Definition 1.5 (Sipser): Finite automaton
> A (deterministic) finite automaton is a 5-tuple $M = (Q, \Sigma, \delta, q_0, F)$ where $Q$ is a finite set of **states**, $\Sigma$ is a finite **alphabet**, $\delta : Q \times \Sigma \to Q$ is the **transition function** (total: exactly one next state for every state and symbol), $q_0 \in Q$ is the **start state**, and $F \subseteq Q$ is the set of **accept states**.

> [!definition] Acceptance (Sipser §1.1)
> $M$ **accepts** $w = w_1 \cdots w_n$ if there are states $r_0, r_1, \dots, r_n$ with $r_0 = q_0$, $r_{i+1} = \delta(r_i, w_{i+1})$ for $0 \le i < n$, and $r_n \in F$. In particular $M$ accepts $\epsilon$ if and only if $q_0 \in F$.

> [!definition] Extended transition function (lecture and PS2; Hopcroft-Ullman notation, not in Sipser Ch. 1)
> $\Delta : Q \times \Sigma^* \to Q$ is defined by $\Delta(q, \epsilon) = q$ and $\Delta(q, aw) = \Delta(\delta(q, a), w)$. Then $M$ accepts $w$ iff $\Delta(q_0, w) \in F$, and $\Delta(q, uv) = \Delta(\Delta(q, u), v)$ for all strings $u, v$.

> [!definition] Definition 1.16 (Sipser): Regular language
> $L(M) = \{w \in \Sigma^* : M \text{ accepts } w\}$ is the language **recognized** by $M$. A language is **regular** if some finite automaton recognizes it.

> [!theorem] Closure under complement (Sipser §1.1, Exercise-level)
> If $A$ is regular then $\overline{A} = \Sigma^* \setminus A$ is regular.
>
> > [!proof]- Proof sketch
> > Let $M = (Q, \Sigma, \delta, q_0, F)$ recognize $A$ and set $\overline{M} = (Q, \Sigma, \delta, q_0, Q \setminus F)$. Because $\delta$ is total and deterministic, every $w$ has exactly one run, ending in $\Delta(q_0, w)$. So $\overline{M}$ accepts $w$ iff $\Delta(q_0, w) \notin F$ iff $w \notin A$. The proof uses determinism and totality in an essential way; it fails for NFAs (see [[L02 Regular Operations and NFAs#Exam traps]]).

> [!definition] Equivalent states (lecture preview; formalized in PS2, Sipser Problems 1.51 to 1.52)
> States $p, q$ of a DFA are **equivalent**, $p \sim q$, if for every $x \in \Sigma^*$: $\Delta(p, x) \in F \iff \Delta(q, x) \in F$. Strings $u, v$ are **Myhill-Nerode equivalent** for $L$, $u \equiv_L v$, if for every $x$: $ux \in L \iff vx \in L$.

> [!theorem] Myhill-Nerode theorem (Myhill 1957, Nerode 1958, Rabin-Scott 1959; Sipser Problem 1.52)
> $L$ is regular if and only if $\equiv_L$ has finitely many equivalence classes. The number of classes equals the number of states of the minimal DFA for $L$, which is unique up to renaming states.
>
> > [!proof]- Where the proof lives
> > Proving both directions is PS2 Problem 3 (parts b and d), so the argument is deliberately not written out here (Stevens Graduate Student Code of Academic Integrity). Work it out with the hint ladder in [[PS2 Problem 3 Coaching]]; [[Myhill-Nerode and DFA Minimization]] shows how the theorem is used.

## Constructions step by step

**Construction 1: design by prefix invariant** (language: binary strings ending in 000).
1. Ask what finite information about the prefix $u$ decides $ux \in L$ for every future $x$. Here it is $k = \min(3, \text{number of trailing 0s of } u)$.
2. Create one state $q_k$ for each value $k \in \{0, 1, 2, 3\}$; start at $q_0$ (the empty prefix has no trailing 0s); accept $\{q_3\}$.
3. Transitions: $\delta(q_k, 0) = q_{\min(3, k+1)}$, $\delta(q_k, 1) = q_0$.
4. Correctness: by induction on $|w|$, $\Delta(q_0, w) = q_{\min(3, t(w))}$ where $t(w)$ is the trailing-zero count. Appending 1 makes $t = 0$; appending 0 adds one.
5. Size: 4 states, and 4 is optimal because $\epsilon, 0, 00, 000$ are pairwise distinguishable (suffixes $000, 00, 0, \epsilon$ separate them). Time $O(n)$, space $O(1)$.

**Construction 2: complement by flipping accept states.** Keep $Q, \Sigma, \delta, q_0$; replace $F$ with $Q \setminus F$. Zero blowup. Requires a total deterministic $\delta$.

**Construction 3: minimization by table filling** (preview of PS2).
1. Delete states unreachable from $q_0$ (DFS, linear time).
2. Mark every pair $\{p, q\}$ with exactly one of $p, q$ in $F$ (round 0; they are separated by $\epsilon$).
3. Round $k$: mark unmarked $\{p, q\}$ if some symbol $a$ sends it to a pair marked in an earlier round. Stop when a round adds nothing.
4. Merge unmarked pairs into classes; $\delta'([p], a) = [\delta(p, a)]$.
5. Correctness: a pair is marked iff some string separates it, and the marking stops within $N$ rounds; proving both is PS2 Problem 2 (Part 10), so see [[PS2 Problem 2 Coaching]] rather than a write-up here. Time $O(|\Sigma| N^2)$ per round naively; Hopcroft's algorithm achieves $O(|\Sigma| N \log N)$.

## Run it

> [!lab] Labs for this lecture
> - Companion app: [What is a finite automaton?](https://computation-theory-app.vercel.app/learn?topic=fa-intro), [Formal definition](https://computation-theory-app.vercel.app/learn?topic=fa-formal), [Lab: Build and run a DFA](https://computation-theory-app.vercel.app/learn?topic=fa-lab), [Lab: Design your own machine](https://computation-theory-app.vercel.app/learn?topic=fa-builder), [Distinguishable states](https://computation-theory-app.vercel.app/learn?topic=min-intro), [Lab: Minimize a DFA](https://computation-theory-app.vercel.app/learn?topic=min-lab).
> - Preview the later vault labs that reuse DFAs: [Open the GNFA elimination lab](../../labs/gnfa-elimination.html) (turns a DFA into a regular expression) and [Open the pumping game](../../labs/pumping-game-regular.html) (uses a DFA's cycle to pump). All labs are listed in [[Lab Hub]].

1. **Try** building the "ends in 000" DFA in the app's DFA lab. **Predict** the state after `0001` before you run it ($q_0$, because the final 1 resets). **Check** by stepping through.
2. **Try** changing only $\delta(q_3, 1)$ from $q_0$ to $q_3$. **Predict** which of `0001`, `1000`, `0100` change their verdict (only `0001` flips, from reject to accept). **Check.**
3. **Try** the app's minimization lab on a DFA with a duplicated state. **Predict** which pairs are marked in round 0 (exactly the accept/non-accept pairs). **Check** the table.

## Worked examples

**Worked example 1: Sipser's $M_1$ (L01 slide 19).** States $q_1$ (start), $q_2$ (accept), $q_3$; $\delta(q_1, 0) = q_1$, $\delta(q_1, 1) = q_2$, $\delta(q_2, 0) = q_3$, $\delta(q_2, 1) = q_2$, $\delta(q_3, 0) = q_2$, $\delta(q_3, 1) = q_2$.
- `000`: $q_1 \to q_1 \to q_1 \to q_1$, reject.
- `001`: $q_1 \to q_1 \to q_1 \to q_2$, accept.
- `100`: $q_1 \to q_2 \to q_3 \to q_2$, accept.
- Meaning of states: $q_1$ = "no 1 yet"; $q_2$ = "seen a 1 and an even number of 0s since the last 1"; $q_3$ = "odd number of 0s since the last 1". So $L(M_1) = \{w : w \text{ contains a } 1 \text{ and an even number of } 0\text{s follow the last } 1\}$.

**Worked example 2: divisibility by 3 in binary.** Reading the most significant bit first, appending bit $b$ to a number $v$ gives $2v + b$. So only $v \bmod 3$ matters. States $q_0, q_1, q_2$, start and accept $q_0$, $\delta(q_r, b) = q_{(2r + b) \bmod 3}$. Trace `110` (six): $q_0 \xrightarrow{1} q_1 \xrightarrow{1} q_0 \xrightarrow{0} q_0$, accept. Trace `111` (seven): $q_0 \to q_1 \to q_0 \to q_1$, reject. The induction hypothesis is $\Delta(q_0, w) = q_{\mathrm{val}(w) \bmod 3}$.

**Worked example 3: tennis endgame equivalence.** From 40-30 the server wins on `w` and goes to deuce on `l`. From Advantage-Server the server wins on `w` and goes to deuce on `l`. Same outgoing behaviour into the same states, same acceptance status, so $\text{40-30} \sim \text{AD-Srvr}$. Likewise 30-30 and deuce both go to the "+1 point" class on `w` and the "-1 point" class on `l`. Merging the three pairs takes 20 states to 17.

## Practice problems

**Problem 1 (easy).** Give a DFA for binary strings whose value is divisible by 3 (leading zeros allowed, $\epsilon$ means 0) and prove it correct.

> [!example]- Solution
> $M = (\{q_0, q_1, q_2\}, \{0, 1\}, \delta, q_0, \{q_0\})$ with $\delta(q_r, b) = q_{(2r+b) \bmod 3}$, i.e. $q_0 \xrightarrow{0} q_0$, $q_0 \xrightarrow{1} q_1$, $q_1 \xrightarrow{0} q_2$, $q_1 \xrightarrow{1} q_0$, $q_2 \xrightarrow{0} q_1$, $q_2 \xrightarrow{1} q_2$. Claim: $\Delta(q_0, w) = q_{\mathrm{val}(w) \bmod 3}$. Base: $\mathrm{val}(\epsilon) = 0$. Step: if $\Delta(q_0, u) = q_r$ with $r \equiv \mathrm{val}(u)$, then $\Delta(q_0, ub) = q_{(2r+b) \bmod 3}$ and $\mathrm{val}(ub) = 2\mathrm{val}(u) + b \equiv 2r + b$. Accept iff the remainder is 0.

**Problem 2 (medium).** Minimize the DFA with states $A$ (start), $B, C, D, E, F, G$, accept states $\{C, F\}$, and transitions $A: 0 \to B, 1 \to E$; $B: 0 \to C, 1 \to D$; $C: 0 \to C, 1 \to G$; $D: 0 \to F, 1 \to E$; $E: 0 \to F, 1 \to B$; $F: 0 \to F, 1 \to G$; $G: 0, 1 \to G$. (Convention: round $k$ uses only marks from earlier rounds.)

> [!example]- Solution
> All states are reachable. Round 0 marks the 10 pairs between $\{C, F\}$ and $\{A, B, D, E, G\}$. Round 1: $\{A, B\}, \{A, D\}, \{A, E\}$ (on 0, $A \to B$ while the other goes to $C$ or $F$); $\{B, G\}, \{D, G\}, \{E, G\}$ (on 0, $G \to G$ while the other goes to $C$ or $F$). Round 2: $\{A, G\}$ (on 0 it goes to $\{B, G\}$, marked in round 1). Round 3 adds nothing. Unmarked: $\{C, F\}$, $\{B, D\}$, $\{B, E\}$, $\{D, E\}$. Classes: $[A]$, $[B] = \{B, D, E\}$, $[C] = \{C, F\}$ (accept), $[G]$. Minimal DFA: $[A] \xrightarrow{0,1} [B]$; $[B] \xrightarrow{0} [C]$, $[B] \xrightarrow{1} [B]$; $[C] \xrightarrow{0} [C]$, $[C] \xrightarrow{1} [G]$; $[G] \xrightarrow{0,1} [G]$. Language: $(0 \cup 1)1^*00^*$.

**Problem 3 (medium-hard).** For integers $p, q \ge 2$ let $A_p = \{w \in \{0,1\}^* : \#_0(w) \equiv 0 \pmod p\}$ and $B_q = \{w \in \{0,1\}^* : \#_1(w) \equiv 0 \pmod q\}$. (a) Build a DFA for $A_p \cap B_q$ with the product construction and prove it correct. (b) Prove that no DFA with fewer than $pq$ states recognizes $A_p \cap B_q$. (This practises the product construction of Sipser Theorem 1.25 on a **shared** alphabet; PS1 Problem 1, which asks for different alphabets, is deliberately not solved here.)

> [!example]- Solution
> (a) $Q = \mathbb{Z}_p \times \mathbb{Z}_q$, start $(0, 0)$, $\delta((i, j), 0) = (i + 1 \bmod p,\ j)$, $\delta((i, j), 1) = (i,\ j + 1 \bmod q)$, $F = \{(0, 0)\}$: the product of a counter for 0s mod $p$ and a counter for 1s mod $q$, with accept set $F_1 \times F_2$. By induction on $|w|$, $\Delta((0,0), w) = (\#_0(w) \bmod p,\ \#_1(w) \bmod q)$: true for $\epsilon$, and appending a 0 (or a 1) advances exactly the first (or second) coordinate. So $w$ is accepted iff both counts are $\equiv 0$.
> (b) For $0 \le i < p$, $0 \le j < q$ let $u_{ij} = 0^i 1^j$. For $(i, j) \ne (i', j')$ the suffix $x = 0^{p-i} 1^{q-j}$ gives $u_{ij}x$ the counts $(p, q)$, so $u_{ij}x \in A_p \cap B_q$, while $u_{i'j'}x$ has counts $(p + i' - i,\ q + j' - j)$, which are not both $\equiv 0$. So the $pq$ strings are pairwise distinguishable, and the distinguishing-strings lower bound ([[Myhill-Nerode and DFA Minimization#How it is used]]) gives at least $pq$ states.

**Problem 4 (hard).** Prove that any two minimum-state DFAs for the same language are isomorphic.

> [!example]- Solution
> A minimum DFA has no unreachable states and no two distinct equivalent states (otherwise deleting or merging would shrink it). For $p \in Q_1$ pick $u_p$ with $\Delta_1(q_1, u_p) = p$ and set $h(p) = \Delta_2(q_2, u_p)$. *Well defined:* if $u, v$ both reach $p$, then for all $x$, $ux \in L \iff vx \in L$, so $\Delta_2(q_2, u) \sim \Delta_2(q_2, v)$, hence equal by minimality of $M_2$. *Injective:* $h(p) = h(p')$ forces $p \sim p'$, so $p = p'$. *Surjective:* every state of $M_2$ is reached by some $w$, and $h(\Delta_1(q_1, w))$ is that state. *Structure:* $h(q_1) = q_2$; $h(\delta_1(p, a)) = \Delta_2(q_2, u_p a) = \delta_2(h(p), a)$; $p \in F_1 \iff u_p \in L \iff h(p) \in F_2$.

**Problem 5 (exam-hard).** Let $B_m = \{w \in \{0,1\}^* : |w| \ge m \text{ and the } m\text{-th symbol from the end equals the last symbol}\}$. For $m \ge 2$ find the exact size of the minimal DFA.

> [!example]- Solution
> **Answer: $3 \cdot 2^{m-1} - 1$.** Count Myhill-Nerode classes.
> 1. *Strings of length $\ge m$:* membership of $ux$ depends only on the last $m$ symbols of $ux$, so two such strings with the same last $m$ symbols are equivalent. Different last-$m$ windows $u \ne v$ are distinguishable: if they differ at position $i \ge 2$ of the window, append $0^{i-1}$, which puts $u_i$ versus $v_i$ in the $m$-th-from-last slot with last symbol 0; if they differ only at position 1, then $u_m = v_m$ and $x = \epsilon$ separates them. So there are $2^m$ classes here.
> 2. *Strings of length $m - 1$:* $u$ is equivalent to $v = \bar{c}\,u$ where $c$ is the last symbol of $u$ and $\bar c = 1 - c$. For $x = \epsilon$ both are rejected ($u$ is too short, and $v$ starts with $\bar c$ but ends with $c$). For $|x| \ge 1$ the $m$-th-from-last symbol of $ux$ lies in the last $m-1$ symbols of $u$, which $v$ shares. So these add no new classes.
> 3. *Strings of length $r \le m-2$:* distinct same-length strings differing at position $i$ are separated by $0^{m-r+i-1}$. A string of length $r$ is separated from any longer string $v$ by choosing $x$ of length $m - 1 - r \ge 1$ whose last symbol equals the $m$-th-from-last symbol of $vx$ (it lies inside $v$): then $ux$ has length $m-1$ (rejected) and $vx \in B_m$. So these give $2^{m-1} - 1$ new classes.
> Total: $2^m + 2^{m-1} - 1 = 3 \cdot 2^{m-1} - 1$. Check $m = 2$: 5 states, namely $\{\epsilon\}$, "ends in 0, rejected", "ends in 1, rejected", "ends 00", "ends 11".

## Self-check

**Q1.** True or false: a DFA may have $F = \emptyset$.
> [!question]- Answer
> True. $F \subseteq Q$ is allowed to be empty; then $L(M) = \emptyset$.

**Q2.** A 2-state DFA has $F = \{q_0\}$ with $q_0$ the start state, $\delta(q_0, 0) = \delta(q_1, 0) = q_0$, $\delta(q_0, 1) = \delta(q_1, 1) = q_1$. What does it recognize?
> [!question]- Answer
> $\{w : w = \epsilon \text{ or } w \text{ ends in } 0\}$. The accepting start state adds $\epsilon$.

**Q3.** Why does the tennis DFA shrink from 20 to 17 states?
> [!question]- Answer
> Three pairs (40-30 with AD-Srvr, 30-40 with AD-Rcvr, 30-30 with deuce) have identical futures: the same point sequences lead to "server wins" from both members.

**Q4.** True or false: flipping accept and non-accept states of a DFA recognizes the complement.
> [!question]- Answer
> True for DFAs, because each input has exactly one complete run.

**Q5.** What is the running time of Hopcroft's minimization algorithm?
> [!question]- Answer
> $O(|\Sigma|\, n \log n)$, using the "split by the smaller half" rule.

**Q6.** In Sipser's $M_1$, why is `100` accepted but `000` rejected?
> [!question]- Answer
> `100` runs $q_1 \to q_2 \to q_3 \to q_2 \in F$; `000` never leaves $q_1 \notin F$ because it has no 1.

## Exam traps

> [!trap] "The machine recognizes strings ending in 0" (forgetting $\epsilon$)
> Check $q_0 \in F$ first. If the start state accepts, $\epsilon \in L(M)$.

> [!trap] "Missing transitions just mean reject"
> In a DFA $\delta$ is total. A diagram with missing arrows is an NFA (or shorthand for an implicit dead state, which you must say explicitly in a proof).

> [!trap] "Contains 000" and "ends in 000" are the same machine
> They differ in one transition: from $q_3$ on 1, reset to $q_0$ (ends in) or stay in $q_3$ (contains). Test with `0001`.

> [!trap] "A good DFA tracks the real-world state faithfully"
> A minimal DFA merges states with identical futures even if they are different in the real world (40-30 and Advantage-Server).

> [!trap] "Two states agree on all strings of length 1, so they are equivalent"
> Equivalence needs agreement on all strings. Table filling iterates until no new marks appear.

> [!trap] "Minimize first, prune later"
> Remove unreachable states first; otherwise the quotient can keep useless classes and is not minimum.

## Connections

- Backward: [[What Is a Computation]] gives the informal picture of a machine reading input; this lecture makes it precise.
- Forward: [[L02 Regular Operations and NFAs]] uses the product construction on two DFAs and then relaxes determinism.
- Forward: [[L03 NFA to DFA and Regular Expressions]] shows every NFA can be turned back into a DFA by the [[Subset Construction]].
- Forward: [[L04 GNFAs and the Pumping Lemma]] converts DFAs to regular expressions and uses the pigeonhole principle on $|Q|$ states.
- Forward: [[Myhill-Nerode and DFA Minimization]] is the full theory behind the tennis merges and PS2.
- Later: [[L09 Church-Turing Thesis and Decidability]] uses DFAs for the first decidable languages $A_{\mathrm{DFA}}$, $E_{\mathrm{DFA}}$, $EQ_{\mathrm{DFA}}$.
- Real world: compiler lexers (flex, re2c) and multi-pattern scanners (Aho-Corasick, used in intrusion detection and antivirus signature matching) run minimized DFAs at a few CPU cycles per byte.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [24:01](https://www.youtube.com/watch?v=9syvZr-9xwk&t=1441s) MIT Lecture 1, strings and languages: defines a string as a finite sequence of alphabet symbols and a language as a set of strings, then separates the empty string from the empty language. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [19:55](https://www.youtube.com/watch?v=9syvZr-9xwk&t=1195s) MIT Lecture 1, the finite automaton as a 5-tuple: walks through states, alphabet, transition function, start state and accept states, and notes there is exactly one start state but any number of accept states, even none. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [25:54](https://www.youtube.com/watch?v=9syvZr-9xwk&t=1554s) MIT Lecture 1, formal acceptance: writes acceptance as a sequence of states that begins at the start state, follows the transition function one symbol at a time, and ends in an accept state. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [28:20](https://www.youtube.com/watch?v=9syvZr-9xwk&t=1700s) MIT Lecture 1, recognized language and regular languages: explains that every machine recognizes exactly one language (the empty language if it accepts nothing) and calls a language regular when some finite automaton recognizes it. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [31:59](https://www.youtube.com/watch?v=9syvZr-9xwk&t=1919s) MIT Lecture 1, designing a DFA by deciding what to remember: uses the even-number-of-1s language to show that each state stands for one fact the machine must keep track of while reading. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [10:50](https://www.youtube.com/watch?v=9syvZr-9xwk&t=650s) MIT Lecture 1, worked example, running a state diagram: introduces his lecture M1 (strings containing 11, not the book's M1), names its parts, points out that every state has an arrow for each symbol, and follows 01101 to acceptance. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [22:18](https://www.youtube.com/watch?v=9syvZr-9xwk&t=1338s) MIT Lecture 1, worked example, M1 as a 5-tuple: turns the same diagram into its five components and writes the transition function as a table. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])
- [45:33](https://www.youtube.com/watch?v=9syvZr-9xwk&t=2733s) MIT Lecture 1, the product construction behind Practice problem 3: proves closure under union by running both machines in parallel, with one state for each pair of their states. ([[Sipser 18404 Lecture 01 - Introduction Finite Automata Regular Expressions|transcript]])

## Sources

- McCulloch, W. S., and Pitts, W. (1943). A logical calculus of the ideas immanent in nervous activity. [link](https://doi.org/10.1007/BF02478259)
- Kleene, S. C. (1951). Representation of Events in Nerve Nets and Finite Automata, RAND RM-704. [link](https://www.rand.org/pubs/research_memoranda/RM704.html)
- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. Automata Studies. [link](https://doi.org/10.1515/9781400882618-002)
- Moore, E. F. (1956). Gedanken-experiments on sequential machines. Automata Studies. [link](https://doi.org/10.1515/9781400882618-006)
- Nerode, A. (1958). Linear automaton transformations. [link](https://doi.org/10.1090/S0002-9939-1958-0135681-9)
- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- Hopcroft, J. E. (1971). An n log n algorithm for minimizing states in a finite automaton. [link](https://doi.org/10.1016/B978-0-12-417750-5.50022-1)
- Aho, A. V., and Corasick, M. J. (1975). Efficient string matching: an aid to bibliographic search. [link](https://doi.org/10.1145/360825.360855)
- O'Connor, J. J., and Robertson, E. F. MacTutor biography of Stephen Cole Kleene. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[What Is a Computation]]
- [[Deterministic Finite Automata]]
- [[Regular Operations and Closure Properties]]
- [[Myhill-Nerode and DFA Minimization]]
- [[L02 Regular Operations and NFAs]]
- [[L03 NFA to DFA and Regular Expressions]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[PS1 Problem 1 Coaching]]
- [[PS2 Problem 2 Coaching]]
- [[Course Map]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
