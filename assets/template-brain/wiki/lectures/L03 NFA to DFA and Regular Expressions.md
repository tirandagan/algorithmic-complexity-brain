---
type: "lecture"
title: "L03 NFA to DFA and Regular Expressions"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 3
sipser: "1.2 (Definition 1.37, Theorem 1.39, Corollary 1.40), 1.3 (Definition 1.52, Theorem 1.54, Lemma 1.55)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Subset Construction]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Regular Expressions and Kleene's Theorem]]"
  - "[[L02 Regular Operations and NFAs]]"
  - "[[L04 GNFAs and the Pumping Lemma]]"
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://www.rand.org/pubs/research_memoranda/RM704.html"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1109/TEC.1960.5221603"
  - "https://doi.org/10.1145/321239.321249"
  - "https://doi.org/10.1145/363347.363387"
  - "https://doi.org/10.1109/SWAT.1971.11"
  - "https://doi.org/10.1109/T-C.1971.223108"
  - "https://swtch.com/~rsc/regexp/regexp1.html"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-equiv"
  - "https://computation-theory-app.vercel.app/learn?topic=nfa-subset"
  - "https://computation-theory-app.vercel.app/learn?topic=regular-expressions"
  - "https://computation-theory-app.vercel.app/learn?topic=re-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=re-equiv"
  - "https://computation-theory-app.vercel.app/learn?topic=re-lab"
---

# L03 NFA to DFA and Regular Expressions

**A DFA can simulate an NFA by remembering the set of states its clones occupy, so nondeterminism adds no power, but it can add exponential succinctness.** The subset construction turns a $k$-state NFA into a DFA on at most $2^k$ subsets, and the language $L_k$ ("the $k$-th last symbol is 1") shows that $2^k$ is sometimes unavoidable: $k+1$ NFA states versus at least $2^k$ DFA states. The lecture then introduces regular expressions and proves the first half of Kleene's theorem: every regular expression compiles, by structural induction, into an NFA of linear size, hence into a DFA.

> [!abstract] At a glance
> - Formal NFA (Definition 1.37) with $\delta : Q \times (\Sigma \cup \{\epsilon\}) \to \wp(Q)$, acceptance by a run over $y_1 \cdots y_m$, and the $\epsilon$-closure $E(R)$.
> - Theorem 1.39 by the **subset construction**: on the slide 6 NFA, 16 subsets exist but only 5 are reachable (slides 8 and 9). Corollary 1.40: regular iff some NFA recognizes it. Moral (slide 12): "Think NFA!"
> - The blow-up is real: every DFA for $L_k$ needs $\ge 2^k$ states (pigeonhole proof, slides 18 and 19).
> - Regular expressions (Definition 1.52): three base cases, three operators, precedence $^* > \circ > \cup$, and the five "rules to remember" for $\emptyset$ and $\epsilon$.
> - Theorem 1.54 (Kleene), part I (Lemma 1.55): regular expression to NFA by structural induction. Part II waits for [[L04 GNFAs and the Pumping Lemma]].
> - Sipser: §1.2, §1.3. Builds on: [[L02 Regular Operations and NFAs]], [[Nondeterministic Finite Automata]]. Unlocks: [[Subset Construction]], [[Regular Expressions and Kleene's Theorem]], [[GNFA State Elimination]].

## The story

Lecture 3 braids together three strands from the golden age of automata theory.

The first strand is algebraic. When **Stephen Cole Kleene** studied McCulloch-Pitts nerve nets at the RAND Corporation in 1951 ([Kleene 1951, RM-704](https://www.rand.org/pubs/research_memoranda/RM704.html)), he asked whether the input histories a finite automaton can recognize have a purely algebraic description. His answer, published in *Automata Studies* ([Kleene 1956](https://doi.org/10.1515/9781400882618-002)), was the class of **regular events**: everything obtainable from finite sets by union, concatenation and an iteration operation. His first iteration was a binary operator; the unary star $E^*$ that now bears his name came with the later streamlining. Kleene proved that regular events are exactly what finite automata recognize. Without nondeterminism, though, his expression-to-automaton direction was intricate.

The second strand is nondeterminism. **Michael Rabin and Dana Scott** ([Rabin and Scott 1959](https://doi.org/10.1147/rd.32.0114)) introduced nondeterministic automata and the subset construction, which makes the expression-to-automaton direction almost mechanical: build an NFA piece by piece, then determinize. **Robert McNaughton and Hisao Yamada** ([McNaughton and Yamada 1960](https://doi.org/10.1109/TEC.1960.5221603)) turned the conversions both ways into engineering algorithms, and **Janusz Brzozowski** ([Brzozowski 1964](https://doi.org/10.1145/321239.321249)) found a third route, derivatives of regular expressions, $D_a(R) = \{w : aw \in L(R)\}$, that builds a DFA straight from an expression.

Was the $2^n$ in the subset construction an artifact or a law? In 1971 **Albert Meyer and Michael Fischer** ([Meyer and Fischer 1971](https://doi.org/10.1109/SWAT.1971.11)) and, independently, **F. R. Moore** ([Moore 1971](https://doi.org/10.1109/T-C.1971.223108)) exhibited $n$-state NFAs whose smallest equivalent DFAs have $2^n$ states (an earlier 1963 Soviet paper by O. B. Lupanov is often credited with the first such example). Nondeterminism buys nothing in **expressive power** for finite automata and everything in **descriptional complexity**: the lesson of slides 13 to 19.

The third strand is software. In June 1968 **Ken Thompson** at Bell Labs published a four-page note ([Thompson 1968](https://doi.org/10.1145/363347.363387)) describing how his QED editor compiled a regular expression into an NFA (emitting IBM 7094 machine code on the fly) and ran all its states in parallel. That pipeline, expression to NFA by structural induction, then simulate or determinize, is exactly Lemma 1.55 plus Theorem 1.39, and it went on into `ed`, `grep`, `lex` and their descendants. Slide 23 notes that "regex evolved" beyond the mathematician's regular expression; features such as backreferences describe non-regular languages like $\{ww\}$ and make matching NP-hard, which is one reason backtracking engines can be slow while Thompson-style engines stay linear ([Cox 2007](https://swtch.com/~rsc/regexp/regexp1.html)).

> [!story] "Moral: Think NFA!"
> After chaining "every DFA is an NFA", "NFAs are closed under $\cup, \circ, ^*$" and "every NFA has an equivalent DFA", slide 12 concludes that regular languages are closed under the regular operations and states the moral in three words: "Moral: Think NFA!" It then asks the question the rest of the lecture answers: "So, is there any sense in which NFAs more powerful than DFAs?" (L03 slide 12, Stevens CS 601, quoted as written). The answer: not in power, but in size.

## Picture it

![[L03-subset-lattice.svg]]
*Notice: the three invariants on the left (A always present; B forces C; C without B forces D) carve the 16 subsets down to exactly the 5 that the DFA can ever be in; the bottom strip shows why no trick can avoid $2^k$ states for $L_k$.*

![[L03-subset-bfs-anim.svg]]
*Notice: each step pops one subset, applies "read the symbol, then close under $\epsilon$", and only enqueues subsets it has never seen; the queue empties after 5 subsets.*

```mermaid
stateDiagram-v2
    direction LR
    state "{A}" as SA
    state "{A,B,C}" as SABC
    state "{A,B,C,D}" as SABCD
    state "{A,C,D}" as SACD
    state "{A,D}" as SAD
    [*] --> SA
    SA --> SA: 0
    SA --> SABC: 1
    SABC --> SACD: 0
    SABC --> SABCD: 1
    SACD --> SAD: 0
    SACD --> SABCD: 1
    SABCD --> SACD: 0
    SABCD --> SABCD: 1
    SAD --> SA: 0
    SAD --> SABC: 1
    SACD --> [*]
    SABCD --> [*]
    SAD --> [*]
```
*Notice: this is the slide 9 DFA after pruning. Each subset records which positions can still be "the 1 that matters": $B \in R$ iff the last bit is 1, $C \in R$ iff one of the last two bits is 1, and $D \in R$ iff the 2nd- or 3rd-last bit is 1. The three subsets containing $D$ accept, and the machine is already minimal.*

```mermaid
flowchart LR
    R["regular expression R"] -->|"Lemma 1.55: structural induction (this lecture)"| N["NFA, O(size of R) states"]
    N -->|"Theorem 1.39: subset construction (this lecture)"| D["DFA, up to 2^n states"]
    D -->|"Lemma 1.60: GNFA state elimination (L04)"| R
    D -.->|"every DFA is an NFA"| N
```
*Notice: the triangle closes only in L04; each arrow is a construction with its own size cost, and only the NFA-to-DFA arrow can be exponential in states.*

## Core ideas

> [!definition] Definition 1.37 (Sipser): Nondeterministic finite automaton
> $N = (Q, \Sigma, \delta, q_0, F)$ with $Q$ finite, $\Sigma$ finite, $q_0 \in Q$, $F \subseteq Q$ and
> $$\delta : Q \times (\Sigma \cup \{\epsilon\}) \to \wp(Q).$$
> (Slides write $\wp(Q)$ and $\Phi$; Sipser writes $\mathcal{P}(Q)$, $\Sigma_\varepsilon$ and $\emptyset$.)

> [!definition] NFA acceptance (Sipser §1.2; slide 5)
> $N$ accepts $w$ if $w = y_1 y_2 \cdots y_m$ with each $y_i \in \Sigma \cup \{\epsilon\}$ and there are states $r_0, \dots, r_m$ with $r_0 = q_0$, $r_{i+1} \in \delta(r_i, y_{i+1})$ for $0 \le i < m$, and $r_m \in F$. The $\epsilon$'s let $m$ exceed $|w|$.

> [!definition] $\epsilon$-closure (Sipser §1.2; slide 11)
> For $R \subseteq Q$, $E(R) = \{q : q \text{ is reachable from some } r \in R \text{ by } 0 \text{ or more } \epsilon\text{-transitions}\}$. Then $R \subseteq E(R)$, $E(E(R)) = E(R)$ and $E(R_1 \cup R_2) = E(R_1) \cup E(R_2)$. (Slide 11 writes "$q \in N$"; read "$q \in Q$".)

> [!theorem] Theorem 1.39 (Sipser; Rabin and Scott 1959): Every NFA has an equivalent DFA
>
> > [!proof]- Proof sketch (subset construction)
> > Given $N$, let $M = (\wp(Q), \Sigma, \delta', q_0', F')$ with $q_0' = E(\{q_0\})$, $\delta'(R, a) = E\big(\bigcup_{r \in R} \delta(r, a)\big)$ and $F' = \{R : R \cap F \ne \emptyset\}$. Claim, by induction on $|w|$: $\Delta'(q_0', w)$ is exactly the set of states $N$ can be in after reading $w$. Base: on $\epsilon$, $N$ can be exactly in $E(\{q_0\})$. Step: $q$ is possible after $ua$ iff some $r$ possible after $u$ has an $a$-move to some $s$ with $q \in E(\{s\})$, which is the definition of $\delta'$. So $M$ accepts $w$ iff some possible final state of $N$ is in $F$ iff $N$ accepts $w$. Details: [[Subset Construction]].

> [!theorem] Corollary 1.40 (Sipser): Regular iff NFA-recognizable
> A language is regular if and only if some NFA recognizes it. Combined with L02, **regular languages are closed under union, concatenation and star**.

> [!theorem] Theorem (lecture slides 14 to 19; Meyer and Fischer 1971, Moore 1971; not in Sipser's main text): The blow-up is necessary
> For $k \ge 1$ let $L_k = \{w \in \{0,1\}^* : |w| \ge k \text{ and the } k\text{-th symbol from the end is } 1\}$. Some NFA with $k+1$ states recognizes $L_k$, but every DFA recognizing $L_k$ has at least $2^k$ states.
>
> > [!proof]- Proof sketch (pigeonhole, slides 18 and 19)
> > NFA: $q_0$ loops on $0, 1$, then $q_0 \xrightarrow{1} q_1 \xrightarrow{0,1} \cdots \xrightarrow{0,1} q_k$, accept $q_k$: it guesses which 1 is the $k$-th last. Lower bound: suppose a DFA with fewer than $2^k$ states. Two distinct strings $w \ne v$ of length $k$ reach the same state. Let $i$ be a position where they differ (slides take the rightmost). Append $0^{i-1}$: both $w0^{i-1}$ and $v0^{i-1}$ still reach a common state, so the DFA gives them the same verdict. But in a string of length $k + i - 1$ the $k$-th last symbol sits at position $i$, which is $w_i$ in one and $v_i \ne w_i$ in the other, so exactly one is in $L_k$. Contradiction. A shift-register DFA on the last $k$ bits achieves $2^k$, so the bound is tight.

> [!definition] Definition 1.52 (Sipser): Regular expression
> $R$ is a regular expression over $\Sigma$ if $R$ is $a$ (for $a \in \Sigma$), $\epsilon$, $\emptyset$, $(R_1 \cup R_2)$, $(R_1 \circ R_2)$ or $(R_1^*)$ for regular expressions $R_1, R_2$; $L(R)$ is defined in the obvious way. Precedence: star, then concatenation, then union. Shorthands: $R^+ = RR^*$, $\Sigma = (a_1 \cup \cdots \cup a_m)$.

> [!definition] Rules to remember (slide 21)
> $R \circ \emptyset = \emptyset$; $R \circ \epsilon = R$; $\emptyset^* = \epsilon$; $R \cup \emptyset = R$; $R \cup \epsilon = R$ if and only if $\epsilon \in L(R)$. So $\emptyset$ annihilates concatenation and is neutral for union, while $\epsilon$ is neutral for concatenation.

> [!theorem] Theorem 1.54 (Sipser; Kleene 1951/1956): Kleene's theorem
> A language is regular if and only if some regular expression describes it.
>
> > [!proof]- Proof of part I, Lemma 1.55 (regular expression to NFA)
> > Structural induction on $R$. Base cases: $a$ (two states, one $a$-edge, accept the second), $\epsilon$ (one accepting state, no edges), $\emptyset$ (one non-accepting state, no edges). Inductive cases: for $R_1 \cup R_2$, $R_1 \circ R_2$ and $R_1^*$ apply Theorems 1.45, 1.47, 1.49 from [[L02 Regular Operations and NFAs]] to the NFAs given by the induction hypothesis. Then apply Theorem 1.39. Part II (Lemma 1.60) is the GNFA construction in [[L04 GNFAs and the Pumping Lemma]].

## Constructions step by step

**Construction 1: lazy subset construction (Theorem 1.39).**
1. Compute $q_0' = E(\{q_0\})$; put it in a queue and a visited set.
2. Pop $R$. For each $a \in \Sigma$: collect $\bigcup_{r \in R} \delta(r, a)$, then close under $\epsilon$. That set is $\delta'(R, a)$; if new, add it to the queue.
3. Repeat until the queue is empty. Mark $R$ accepting iff $R \cap F \ne \emptyset$. If some $\delta'(R, a) = \emptyset$, keep $\emptyset$ as a dead state that loops on every symbol.
4. Correctness: the induction in Theorem 1.39; unreachable subsets never matter because no input leads to them.
5. Cost: at most $2^n$ states; each transition costs $O(n + |\delta|)$ with graph search for $E$, so $O(2^n |\Sigma| (n + |\delta|))$ worst case, and far less when few subsets are reachable (5 of 16 on slide 9).

**Construction 2: regular expression to NFA (Lemma 1.55; Thompson's construction).**
1. Parse $R$ into a tree respecting precedence $^* > \circ > \cup$.
2. Bottom-up, build the base NFAs for leaves and wire children with the L02 gadgets (union: new start with two $\epsilon$-edges; concatenation: $\epsilon$-bridges; star: new accepting start plus loop-backs).
3. Correctness: structural induction, each gadget proved in L02.
4. Size: with $s$ atom occurrences and $k$ operators, at most $2s + k$ states (Practice problem 3.4), i.e. $O(|R|)$ states. Sipser's gadgets add one $\epsilon$-edge per accept state at each concatenation and star, so the edge count can grow faster; Thompson's single-accept variant keeps every state's out-degree at most 2, so it has $O(|R|)$ edges as well.

**Construction 3: the shift-register DFA for $L_k$.**
1. States: all $2^k$ bit strings $b_1 \cdots b_k$ ("the last $k$ bits, padding with 0 on the left"); start $0^k$.
2. $\delta(b_1 b_2 \cdots b_k, d) = b_2 \cdots b_k d$.
3. Accept iff $b_1 = 1$. Padding with 0 is safe because a string shorter than $k$ has no $k$-th last symbol and must be rejected.
4. $2^k$ states, matching the lower bound, so it is minimal.

## Run it

> [!lab] Labs for this lecture
> - Companion app: [NFAs = DFAs](https://computation-theory-app.vercel.app/learn?topic=nfa-equiv), [Lab: NFA → DFA conversion](https://computation-theory-app.vercel.app/learn?topic=nfa-subset), [Regular expressions](https://computation-theory-app.vercel.app/learn?topic=regular-expressions), [The regular operations](https://computation-theory-app.vercel.app/learn?topic=re-intro), [Equivalence with finite automata](https://computation-theory-app.vercel.app/learn?topic=re-equiv), [Lab: Regex playground](https://computation-theory-app.vercel.app/learn?topic=re-lab).
> - Vault lab preview: [Open the GNFA elimination lab](../../labs/gnfa-elimination.html). Its "2-state Contains-b DFA (L03 Slide 27)" preset answers slide 27's question ahead of L04, and its "Test a string against DFA & final RE" box checks a regular expression against a DFA on any input. All labs: [[Lab Hub]].

1. **Try** the slide 6 NFA in the app's subset-construction lab. **Predict** $q_0'$ and $\delta'(\{A\}, 1)$ before you click. ($q_0' = \{A\}$, and $\delta'(\{A\}, 1) = \{A, B, C\}$, not $\{A, B\}$, because of $B \xrightarrow{\epsilon} C$.) **Check**, then predict $\delta'(\{A,B,C\}, 0) = \{A, C, D\}$ (accepting) and check again.
2. **Try** the regex playground with $1^*(01^+)^*$ (slide 22, "every 0 is followed by a 1"). **Predict** the verdicts on $\epsilon$, `0`, `1011`, `1001`, `0101` (accept, reject, accept, reject, accept). **Check.** Then try $0 \cup 1^*$ against $(0 \cup 1)^*$ on `01` and explain the difference by precedence.
3. **Try** the GNFA lab's "2-state Contains-b DFA (L03 Slide 27)" preset and eliminate both states. **Predict** the final expression ($a^*b(a \cup b)^*$, 9 symbols in either order). **Check** it in the lab's test box on `aab` (accept) and `aaa` (reject).

## Worked examples

**Worked example 1: the slide 6 to 9 subset construction, as a table.** NFA: $A \xrightarrow{0,1} A$, $A \xrightarrow{1} B$, $B \xrightarrow{0,1,\epsilon} C$, $C \xrightarrow{0,1} D$, $F = \{D\}$.

| $R$ | $\delta'(R, 0)$ | $\delta'(R, 1)$ | accept? |
|---|---|---|---|
| $\{A\}$ (start) | $\{A\}$ | $E(\{A,B\}) = \{A,B,C\}$ | no |
| $\{A,B,C\}$ | $\{A, C, D\}$ | $E(\{A,B,C,D\}) = \{A,B,C,D\}$ | no |
| $\{A,C,D\}$ | $\{A, D\}$ | $E(\{A,B,D\}) = \{A,B,C,D\}$ | yes |
| $\{A,B,C,D\}$ | $\{A,C,D\}$ | $\{A,B,C,D\}$ | yes |
| $\{A,D\}$ | $\{A\}$ | $E(\{A,B\}) = \{A,B,C\}$ | yes |

Five states. Sanity check on `0110` (third-last is 1): $\{A\} \to \{A\} \to \{A,B,C\} \to \{A,B,C,D\} \to \{A,C,D\}$, accept. On `1000`: $\{A\} \to \{A,B,C\} \to \{A,C,D\} \to \{A,D\} \to \{A\}$, reject (the 1 is now fourth from the end).

**Worked example 2: the lower bound for $L_3$ on concrete strings.** Suppose a DFA had at most 7 states. Among the 8 strings of length 3, two collide; say $w = 010$ and $v = 000$, which differ at position $i = 2$. Append $0^{i-1} = 0$: $w0 = 0100$ and $v0 = 0000$. Both reach the same state, but the third-last symbol of $0100$ is $1$ (in $L_3$) and of $0000$ is $0$ (not in $L_3$). Whatever pair collides, the same recipe produces a contradiction, so every DFA for $L_3$ has at least 8 states.

**Worked example 3: proving a regular expression correct (slide 22).** Claim: $L(1^*(01^+)^*) = \{w : \text{every } 0 \text{ in } w \text{ is immediately followed by a } 1\}$.
- ($\subseteq$) In a string of $1^*$ there is no 0. Each block $01^+$ puts a 1 right after its 0. Concatenating blocks never places a 0 last, so every 0 is followed by a 1.
- ($\supseteq$) Let $w$ satisfy the property. Cut $w$ just before each 0. The first piece has no 0, so it is in $1^*$. Every other piece starts with 0, contains no other 0, and the 0 is followed by a 1, so the piece is $01^m$ with $m \ge 1$, i.e. in $01^+$.

## Practice problems

**Problem 3.1 (easy).** Give regular expressions for (a) $A_1 = \{w \in \{a,b\}^* : w \text{ does not contain } bb\}$ and (b) $A_2 = \{w \in \{0,1\}^* : w \text{ has an even number of 0s and at least one 1}\}$, with brief justification.

> [!example]- Solution
> (a) $(a \cup ba)^*(\epsilon \cup b)$. ($\supseteq$) Cut $w$ just after every $a$. Each piece that ends in $a$ contains no other $a$, so it is $b^j a$, and $j \le 1$ because $w$ has no $bb$: the piece is $a$ or $ba$. The piece after the last $a$ is $b^j$ with $j \le 1$: $\epsilon$ or $b$. ($\subseteq$) In a generated string every $b$ is either immediately followed by an $a$ (inside a block $ba$) or is the last symbol, so $bb$ never occurs.
> (b) Let $E = (1^*01^*0)^*1^*$ (even number of 0s). Then $R = E1E \cup E01^+0E$. Every generated string has an even number of 0s and a 1. Conversely, pick any 1 in $w$ and let $j$ be the number of 0s before it. If $j$ is even, $w = u1v$ with $u, v \in L(E)$. If $j$ is odd, the 1 sits between the $j$-th and $(j+1)$-th 0 (the latter exists because the total is even), so $w = u0x0v$ with $x \in 1^+$, $u$ having $j-1$ zeros and $v$ an even number, so $w \in L(E01^+0E)$.

**Problem 3.2 (medium).** Convert the NFA with states $1$ (start), $2, 3, 4$ (accept $\{4\}$), $\delta(1, \epsilon) = \{2\}$, $\delta(1, a) = \{1\}$, $\delta(2, a) = \{4\}$, $\delta(2, b) = \{3\}$, $\delta(3, \epsilon) = \{1\}$, $\delta(3, a) = \delta(3, b) = \{4\}$, $\delta(4, b) = \{2\}$ to a DFA, building only reachable subsets.

> [!example]- Solution
> Closures: $E(\{1\}) = \{1,2\}$, $E(\{2\}) = \{2\}$, $E(\{3\}) = \{1,2,3\}$, $E(\{4\}) = \{4\}$. Start $\{1,2\}$.
> $\{1,2\}$: $a \to E(\{1,4\}) = \{1,2,4\}$; $b \to E(\{3\}) = \{1,2,3\}$.
> $\{1,2,4\}$: $a \to \{1,2,4\}$; $b \to E(\{3,2\}) = \{1,2,3\}$.
> $\{1,2,3\}$: $a \to E(\{1,4\}) = \{1,2,4\}$; $b \to E(\{3,4\}) = \{1,2,3,4\}$.
> $\{1,2,3,4\}$: $a \to \{1,2,4\}$; $b \to E(\{2,3,4\}) = \{1,2,3,4\}$.
> Four reachable subsets out of 16; accepting: $\{1,2,4\}$ and $\{1,2,3,4\}$. It is already minimal: $b$ separates $\{1,2\}$ from $\{1,2,3\}$ and separates $\{1,2,4\}$ from $\{1,2,3,4\}$, and $\epsilon$ separates accepting from non-accepting.

**Problem 3.3 (medium-hard).** Over $\Sigma = \{a, b, ", \backslash\}$, let $S$ be the double-quoted string literals: an opening `"`, then zero or more items, each an ordinary letter (`a` or `b`) or an escape (`\"` or `\\`), then a closing `"`. Give a regular expression for $S$ and prove it correct.

> [!example]- Solution
> $R_S = \text{"}\,(a \cup b \cup \backslash\backslash \cup \backslash\text{"})^*\,\text{"}$. Let $T = \{a, b, \backslash\backslash, \backslash\text{"}\}$. $T$ is a **prefix-free code**: one-symbol tokens start with a letter, two-symbol tokens start with $\backslash$ and differ in the second symbol. ($\subseteq$) Every literal is `"` $t_1 \cdots t_k$ `"` with $t_i \in T$. ($\supseteq$) If $w = $ `"`$u$`"` with $u \in T^*$, then $u$ parses uniquely left to right, so every `"` inside $u$ is the second half of an escape and every $\backslash$ inside $u$ is paired; in particular $u$ cannot end in a lone $\backslash$ that would escape the closing quote. That rules out `"""`, `"\"` and `"a\\"b"`.

**Problem 3.4 (hard).** (a) Apply the structural construction to $R = (01 \cup 0)^*1$. (b) Prove that the construction gives at most $2s(R) + k(R)$ states, where $s$ counts atom occurrences ($a$, $\epsilon$, $\emptyset$) and $k$ counts operators.

> [!example]- Solution
> (a) $0$: $p_0 \xrightarrow{0} p_1$; $1$: $p_2 \xrightarrow{1} p_3$; concatenation adds $p_1 \xrightarrow{\epsilon} p_2$ (4 states). Second $0$: $p_4 \xrightarrow{0} p_5$. Union: new $u_0$ with $\epsilon$-edges to $p_0, p_4$; accept $\{p_3, p_5\}$ (7 states). Star: new accepting $s_0 \xrightarrow{\epsilon} u_0$ and loop-backs $p_3, p_5 \xrightarrow{\epsilon} u_0$ (8 states). Trailing $1$: $p_6 \xrightarrow{1} p_7$. Final concatenation: $\epsilon$-edges from $s_0, p_3, p_5$ to $p_6$; start $s_0$; accept $\{p_7\}$. Total 10 states, within the bound $2 \cdot 4 + 4 = 12$.
> (b) Induction. Base: $a$ gives 2, $\epsilon$ and $\emptyset$ give 1, all $\le 2 = 2 \cdot 1 + 0$. Union: $n_1 + n_2 + 1 \le (2s_1 + k_1) + (2s_2 + k_2) + 1 = 2s + k$. Concatenation: $n_1 + n_2 \le 2s + k - 1$. Star: $n_1 + 1 \le 2s_1 + k_1 + 1 = 2s + k$.

**Problem 3.5 (exam-hard).** Show that the $2^n$ bound is exactly tight: for every $n \ge 2$ give an $n$-state NFA over $\{a, b, c\}$ whose minimal DFA has exactly $2^n$ states.

> [!example]- Solution
> $Q = \{0, \dots, n-1\}$, start $0$, accept $\{n-1\}$, no $\epsilon$-moves. $a$: $i \mapsto i+1 \bmod n$ (rotate). $b$: $0 \mapsto \{0, 1\}$, others fixed (add 1 when 0 is present). $c$: $0 \mapsto \emptyset$, others fixed (delete 0).
> *All $2^n$ subsets reachable.* From $T_m = \{n-m+1, \dots, n-1, 0\}$, the word $ba^{n-1}$ adds 1 then rotates by $-1$, giving $T_{m+1}$; from $T_1 = \{0\}$, after $n-1$ rounds we reach $Q$. From any $R$ containing $j$, the word $a^{(n-j) \bmod n}\,c\,a^{j}$ rotates $j$ to 0, deletes it and rotates back, giving $R \setminus \{j\}$. Deleting elements one at a time from $Q$ reaches every subset (including $\emptyset$).
> *All pairs distinguishable.* If $j \in S \setminus T$, the word $a^{(n-1-j) \bmod n}$ rotates $j$ to $n-1$; since rotation is a bijection, $S$ lands on a set containing $n-1$ and $T$ on one that does not.
> So the subset DFA is reachable and reduced, hence minimal, with $2^n$ states.

## Self-check

**Q1.** In the subset construction, what is the DFA's start state: $\{q_0\}$, $E(\{q_0\})$, $\delta(q_0, \epsilon)$, or $Q$?
> [!question]- Answer
> $E(\{q_0\})$: every state reachable from $q_0$ by zero or more $\epsilon$-moves. $\delta(q_0, \epsilon)$ misses $q_0$ itself and longer $\epsilon$-paths.

**Q2.** True or false: $R \circ \emptyset = R$ and $R \cup \emptyset = R$.
> [!question]- Answer
> False. $R \cup \emptyset = R$, but $R \circ \emptyset = \emptyset$: there is nothing to concatenate with.

**Q3.** What is the minimum number of states of a DFA for $L_5$?
> [!question]- Answer
> $2^5 = 32$: the pigeonhole bound gives $\ge 32$ and the shift-register DFA achieves 32.

**Q4.** Which expression equals $\emptyset^*$: $\emptyset$, $\epsilon$, $\Sigma^*$, or $a^*$?
> [!question]- Answer
> $\epsilon$. Star includes the concatenation of zero strings.

**Q5.** True or false: an $n$-state NFA always needs $2^n$ DFA states.
> [!question]- Answer
> False. $2^n$ is a worst case. The slide 6 NFA needs only 5 of 16, and a DFA viewed as an NFA needs only $n$.

**Q6.** What are the three base cases of the induction in Lemma 1.55?
> [!question]- Answer
> $a$ for $a \in \Sigma$, $\epsilon$, and $\emptyset$.

## Exam traps

> [!trap] "$\epsilon$ and $\emptyset$ behave the same in a regular expression."
> $\emptyset$ kills concatenation ($R\emptyset = \emptyset$) and vanishes in unions; $\epsilon$ vanishes in concatenation ($R\epsilon = R$) and adds the empty string in unions; and $\emptyset^* = \epsilon$, not $\emptyset$.

> [!trap] "The start state of the subset DFA is $\{q_0\}$, and $\delta'(R, a) = \bigcup \delta(r, a)$."
> Both need the $\epsilon$-closure. On slide 8 forgetting it gives $\{A, B\}$ instead of $\{A, B, C\}$ and silently loses accepted strings.

> [!trap] "If no NFA state has an $a$-move, leave $\delta'(R, a)$ blank."
> A DFA is total. The empty subset $\emptyset$ is a legitimate dead state that loops to itself on every symbol.

> [!trap] "On an exam, draw all $2^n$ subsets."
> Build lazily from $E(\{q_0\})$. Slide 9 keeps 5 of 16 subsets; drawing 32 subsets for a 5-state NFA wastes the exam.

> [!trap] "$0 \cup 1^*$ means $(0 \cup 1)^*$."
> Star binds tightest, then concatenation, then union. $0 \cup 1^*$ is $\{0\} \cup \{1\}^*$, which rejects `01`.

> [!trap] "Programming-language regex and regular expressions are the same."
> Backreferences such as `(.*)\1` describe $\{ww\}$, which is not regular (L04 slide 22). Mathematical regular expressions use only $\Sigma$, $\epsilon$, $\emptyset$, $\cup$, $\circ$, $^*$.

## Connections

- Backward: [[L02 Regular Operations and NFAs]] provides the NFA clone model and the three closure gadgets reused in Lemma 1.55.
- Backward: [[L01 Introduction and Deterministic Finite Automata]] provides $\Delta$ and the induction on $|w|$ used in Theorem 1.39; the $L_k$ lower bound is a Myhill-Nerode argument in disguise ([[Myhill-Nerode and DFA Minimization]]).
- Forward: [[L04 GNFAs and the Pumping Lemma]] closes Kleene's theorem with [[GNFA State Elimination]] and then uses the same pigeonhole idea to prove the [[Pumping Lemma for Regular Languages]].
- Forward: [[L05 Context-Free Grammars]] generalizes regular expressions to grammars; every regular language is context-free.
- Forward: [[L19 PSPACE-Completeness]]: because determinizing can blow up, deciding whether an NFA accepts every string ($ALL_{\mathrm{NFA}}$) or whether two regular expressions are equivalent is PSPACE-complete (Stockmeyer and Meyer 1973), see [[PSPACE-Completeness and TQBF]].
- Real world: lexer generators (`lex`, `flex`) run exactly regex to NFA to DFA to minimal DFA; engines such as RE2 avoid the $2^k$ blow-up of patterns like `.*a.{20}` by simulating the NFA or caching only the subset states actually visited ([Cox 2007](https://swtch.com/~rsc/regexp/regexp1.html)).

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [20:51](https://www.youtube.com/watch?v=oNsscmUwjMU&t=1251s) MIT Lecture 2, formal definition of an NFA: gives the 5-tuple, whose transition function reads a symbol or the empty string and returns a set of states from the power set. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [27:11](https://www.youtube.com/watch?v=oNsscmUwjMU&t=1631s) MIT Lecture 2, every NFA has an equivalent DFA: states the theorem and says he will leave out empty-string arrows, so the epsilon-closure step of this note is not shown in the video. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [28:42](https://www.youtube.com/watch?v=oNsscmUwjMU&t=1722s) MIT Lecture 2, the subset construction: has the DFA track the set of states the NFA could be in, with one DFA state per subset, the start subset as start state, and accept states for subsets that contain an NFA accept state. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [33:28](https://www.youtube.com/watch?v=oNsscmUwjMU&t=2008s) MIT Lecture 2, size of the subset DFA: asks how many states the construction produces and explains the count of 2^n subsets. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [52:21](https://www.youtube.com/watch?v=oNsscmUwjMU&t=3141s) MIT Lecture 2, regular expression to NFA (Kleene, part I): states the theorem and splits regular expressions into atomic and composite cases for the conversion. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [54:17](https://www.youtube.com/watch?v=oNsscmUwjMU&t=3257s) MIT Lecture 2, the three base cases: builds the small NFAs for a single symbol, the empty string and the empty language, which show why ε and ∅ behave differently. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])
- [57:07](https://www.youtube.com/watch?v=oNsscmUwjMU&t=3427s) MIT Lecture 2, worked conversion: converts (a ∪ ab)* step by step, using the concatenation, union and star constructions from earlier in the lecture. ([[Sipser 18404 Lecture 02 - Nondeterminism Closure Properties Regular Expressions to Finite|transcript]])

## Sources

- Kleene, S. C. (1951). Representation of Events in Nerve Nets and Finite Automata, RAND RM-704. [link](https://www.rand.org/pubs/research_memoranda/RM704.html)
- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. *Automata Studies*. [link](https://doi.org/10.1515/9781400882618-002)
- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- McNaughton, R., and Yamada, H. (1960). Regular expressions and state graphs for automata. [link](https://doi.org/10.1109/TEC.1960.5221603)
- Brzozowski, J. A. (1964). Derivatives of regular expressions. *JACM* 11(4). [link](https://doi.org/10.1145/321239.321249)
- Thompson, K. (1968). Programming techniques: Regular expression search algorithm. *CACM* 11(6). [link](https://doi.org/10.1145/363347.363387)
- Meyer, A. R., and Fischer, M. J. (1971). Economy of description by automata, grammars, and formal systems. SWAT 1971. [link](https://doi.org/10.1109/SWAT.1971.11)
- Moore, F. R. (1971). On the bounds for state-set size in the proofs of equivalence between deterministic, nondeterministic, and two-way finite automata. [link](https://doi.org/10.1109/T-C.1971.223108)
- Cox, R. (2007). Regular Expression Matching Can Be Simple And Fast. [link](https://swtch.com/~rsc/regexp/regexp1.html)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §1.2 and §1.3. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[Subset Construction]]
- [[Nondeterministic Finite Automata]]
- [[Regular Expressions and Kleene's Theorem]]
- [[Regular Operations and Closure Properties]]
- [[Myhill-Nerode and DFA Minimization]]
- [[L02 Regular Operations and NFAs]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[PS1 Problem 3 Coaching]]
- [[PS2 Problem 1 Coaching]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Lab Hub]]
