---
type: "lecture"
title: "L06 CFL Pumping Lemma and Pushdown Automata"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 6
sipser: "2.1 (closure), 2.2, 2.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Pumping Lemma for Context-Free Languages]]"
  - "[[Pushdown Automata]]"
  - "[[Context-Free Grammars]]"
  - "[[L05 Context-Free Grammars]]"
  - "[[L07 PDA and CFG Equivalence]]"
  - "[[Course Map]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
  - "https://doi.org/10.1007/BF01694004"
  - "https://doi.org/10.1145/321356.321364"
  - "https://doi.org/10.1145/321127.321132"
  - "https://doi.org/10.2307/1994067"
  - "https://archive.org/details/mathematicaltheo00gins"
  - "https://doi.org/10.1090/psapm/012"
  - "https://doi.org/10.1109/TIT.1956.1056813"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=cfl-pumping"
  - "https://computation-theory-app.vercel.app/learn?topic=pda-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=pda-lab"
---

# L06 CFL Pumping Lemma and Pushdown Automata

A grammar that generates a long enough string must reuse some variable on a single root-to-leaf path of the parse tree, and the piece of tree between the two copies can be deleted or repeated. That is the **CFL pumping lemma**: every long string splits as $uvxyz$ with $v$ and $y$ pumping in lockstep inside a window of length at most $p$, which a context-free language can never escape and which proves $\{a^nb^nc^n\}$ is not context-free. The same counting limit explains why CFLs are closed under union, concatenation and star but **not** under intersection or complement. The lecture then introduces the machine side of the story: the **pushdown automaton**, an NFA with an unbounded last-in first-out stack.

> [!abstract] At a glance
> - The CFL pumping lemma (Sipser Theorem 2.34): statement, the full proof ($p = b^{|V|+1}$, smallest parse tree, repeated variable in the bottom $|V|+1$ variables of a longest path), and the adversarial proof template.
> - Three non-CFLs on the slides: $\{a^ib^ic^i\}$, $\{a^ib^ia^ib^i\}$, and $\{w \in \{1,2,3,4\}^* : \#1 = \#2,\ \#3 = \#4\}$, where the choice of witness decides the game.
> - Closure: CFLs are closed under $\cup, \circ, {}^*$; not under $\cap$ or complement; but $\text{CFL} \cap \text{regular}$ is a CFL.
> - Pushdown automata: the 6-tuple, the five transition types `a, x → y`, acceptance by final state, the `$` bottom marker, and traces of the $\{a^nb^n\}$ PDA.
> - Sipser: §2.3 (Theorem 2.34, Examples 2.36 to 2.38), §2.2 (Definition 2.13), Exercise 2.2 (non-closure).
> - Builds on: [[L05 Context-Free Grammars]], [[L04 GNFAs and the Pumping Lemma]], [[Nondeterministic Finite Automata]]. Unlocks: [[L07 PDA and CFG Equivalence]], [[L08 Turing Machines]], [[PS3 Problem 1 Coaching]].

## The story

By 1960 Chomsky had defined the context-free (Type 2) grammars ([Chomsky 1956](https://doi.org/10.1109/TIT.1956.1056813)) and Backus and Naur had adopted them for ALGOL, yet no one had a systematic way to prove that something could **not** be said with such a grammar. The toolkit came from Jerusalem. In 1961 the philosopher-linguist **Yehoshua Bar-Hillel** and two young collaborators at the Hebrew University, **Micha Perles** and **Eli Shamir**, published "On formal properties of simple phrase structure grammars" in a German linguistics journal ([Bar-Hillel, Perles and Shamir 1961](https://doi.org/10.1524/stuf.1961.14.14.143)). The "BPS paper" founded the mathematical theory of context-free languages in one stroke: the pumping lemma (still often called the Bar-Hillel lemma) used to show $\{a^nb^nc^n\}$ and $\{ww\}$ are not context-free; closure under union, concatenation, star and intersection with regular sets; non-closure under intersection and complement; and decision procedures for emptiness and finiteness alongside undecidability results for equivalence.

The pumping lemma has a weakness that showed up quickly: some non-context-free languages satisfy it. In 1968 **William Ogden** strengthened it by letting the prover mark "distinguished" positions that the pumped pieces must touch ([Ogden 1968](https://doi.org/10.1007/BF01694004)). His paper's title says what it was for, "A helpful result for proving inherent ambiguity": it made results like Parikh's inherently ambiguous language $\{a^ib^jc^k : i = j \text{ or } j = k\}$ ([Parikh 1966](https://doi.org/10.1145/321356.321364)) far easier to prove. Meanwhile **Seymour Ginsburg**, with H. Gordon Rice, Edwin Spanier and Sheila Greibach, systematized the closure and decision theory ([Ginsburg and Rice 1962](https://doi.org/10.1145/321127.321132); [Ginsburg and Spanier 1964](https://doi.org/10.2307/1994067)) and wrote the first book on the subject ([Ginsburg 1966](https://archive.org/details/mathematicaltheo00gins)).

The machine model came from machine translation. At Harvard, **Anthony Oettinger** was building automatic Russian-to-English syntactic analyzers and needed to hold partially built clauses while nested clauses were processed, last in, first out. He called this memory a **pushdown store**, after the spring-loaded stacks of plates in a cafeteria, and analyzed it in a 1960 talk published in 1961 ([Oettinger 1961](https://doi.org/10.1090/psapm/012)). In Munich, Friedrich L. Bauer and Klaus Samelson had built the same idea, the *Keller* ("cellar") principle, into their method for translating arithmetic formulas. Lecture 7 shows the pushdown store is exactly as strong as a context-free grammar.

> [!story] "NOT enough!"
> The instructor's slide on applying the lemma carries a warning in red: "You must show that every choice of v,x,y leads to a violation. Showing that one choice of v,x,y leads to a violation is NOT enough!" The next slide names the real difficulty: "Tricky part: we don't know where the substring vxy occurs!" (L06 slides 8 and 9, Stevens CS 601.) Nearly every lost point on CFL pumping proofs comes from ignoring one of these two sentences.

## Picture it

![[L06-pumping-surgery-anim.svg]]
*Notice: deleting the annulus between the two copies of $R$ pumps down to $uxz$; copying it pumps up to $uv^2xy^2z$. The pieces $v$ and $y$ always move together, with the same exponent.*

![[L06-pumping-window.svg]]
*Notice: with $1^p2^p3^p4^p$ the adversary can straddle the 1|2 border and keep $\#1 = \#2$; with $1^p3^p2^p4^p$ every window of length $\le p$ misses a partner. The lower half is a cheat-sheet for the transition label `a, x → y`.*

```mermaid
flowchart LR
    A["Assume L is a CFL; adversary picks p"] --> B["You pick s ∈ L, |s| ≥ p, defined in terms of p"]
    B --> C["Adversary picks ANY s = uvxyz with |vxy| ≤ p and |vy| > 0"]
    C --> D["Case split on where the window vxy can sit"]
    D --> E["Each case: exhibit one i with u vⁱ x yⁱ z ∉ L"]
    E --> F["Every case fails, so L is not context-free"]
```
*Notice: the quantifiers alternate $\exists p\ \forall s\ \exists uvxyz\ \forall i$ for the lemma, so the refutation alternates too. You choose $s$ and $i$; the adversary chooses $p$ and the split.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q1: ε, ε → $
    q1 --> q1: a, ε → a
    q1 --> q2: b, a → ε
    q2 --> q2: b, a → ε
    q2 --> q3: ε, $ → ε
    q0 --> [*]
    q3 --> [*]
```
*Notice: this is slide 30's PDA for $\{a^nb^n : n \ge 0\}$ (accept states $q_0$ and $q_3$). The `$` pushed first is the only way the machine can ever learn that its stack is empty.*

## Core ideas

> [!theorem] Theorem 2.34 (Sipser; Bar-Hillel, Perles and Shamir 1961): Pumping lemma for context-free languages
> If $A$ is context-free, there is a number $p$ (the pumping length) such that every $s \in A$ with $|s| \ge p$ can be written $s = uvxyz$ with
> 1. $uv^ixy^iz \in A$ for every $i \ge 0$,
> 2. $|vy| > 0$, and
> 3. $|vxy| \le p$.
>
> > [!proof]- Proof sketch
> > Let $G = (V, \Sigma, R, S)$ generate $A$ and let $b \ge 2$ bound the length of every right side. **Yield-height:** by induction on height $h$ (edges on a longest root-to-leaf path), a parse tree of height $h$ has at most $b^h$ leaves. Set $p = b^{|V|+1}$. Take $s \in A$, $|s| \ge p$, and among all parse trees for $s$ choose $\tau$ with the **fewest nodes**. Since $b^{|V|} < p$, $\tau$ has height at least $|V| + 1$, so a **longest** path $\pi$ has at least $|V| + 2$ nodes: a leaf and at least $|V| + 1$ variables. Among the **lowest** $|V| + 1$ variables on $\pi$ some variable $R$ repeats (pigeonhole); call the copies $R_{\text{hi}}$ above $R_{\text{lo}}$. Let $x$ be the yield of $R_{\text{lo}}$, $vxy$ the yield of $R_{\text{hi}}$, and $u, z$ the rest. *Condition 1:* replacing the $R_{\text{hi}}$-subtree by the $R_{\text{lo}}$-subtree gives $uxz$; replacing $R_{\text{lo}}$ by a copy of the $R_{\text{hi}}$-subtree, repeatedly, gives $uv^ixy^iz$. *Condition 2:* if $v = y = \epsilon$, the pumped-down tree still yields $s$ but has fewer nodes, contradicting minimality. *Condition 3:* the subtree at $R_{\text{hi}}$ has height at most $|V| + 1$ (a longer path below $R_{\text{hi}}$ would make $\pi$ not longest), so $|vxy| \le b^{|V|+1} = p$.

> [!theorem] Ogden's lemma (Ogden 1968; beyond Sipser)
> If $A$ is context-free there is $p$ such that for every $s \in A$ with at least $p$ positions marked **distinguished**, $s = uvxyz$ where $v$ and $y$ together contain at least one distinguished position, $vxy$ contains at most $p$ distinguished positions, and $uv^ixy^iz \in A$ for all $i \ge 0$. Marking every position recovers Theorem 2.34; marking cleverly refutes some languages that satisfy the plain lemma and proves inherent ambiguity.

> [!theorem] Example 2.36 (Sipser; slide 10): $\{a^ib^ic^i : i \ge 0\}$ is not context-free
> No CFG generates it. Proof: Worked example 1.

> [!theorem] Lecture Example 3 (slide 12): $L_3 = \{w \in \{1,2,3,4\}^* : \#_1(w) = \#_2(w) \text{ and } \#_3(w) = \#_4(w)\}$ is not context-free
> The witness $1^p2^p3^p4^p$ fails, but $1^p3^p2^p4^p$ works. Proof: Worked example 2.

> [!theorem] Closure under the regular operations (slides 13 to 15; Sipser §2.1)
> If $L_1, L_2$ are context-free then so are $L_1 \cup L_2$, $L_1 \circ L_2$ and $L_1^*$.
>
> > [!proof]- Proof sketch
> > Rename variables so $V_1 \cap V_2 = \emptyset$ and take a fresh start $S$. Union: add $S \to S_1 \mid S_2$. Concatenation: add $S \to S_1S_2$. Star: add $S \to S_1S \mid \epsilon$. Each new derivation first chooses the shape, then runs the old grammars on disjoint variables, which cannot interfere.

> [!theorem] Non-closure (slide 16; Sipser Exercise 2.2)
> The context-free languages are **not** closed under intersection and **not** closed under complement.
>
> > [!proof]- Proof sketch
> > $A_1 = \{a^ib^ic^j : i, j \ge 0\}$ ($S \to XY$, $X \to aXb \mid \epsilon$, $Y \to cY \mid \epsilon$) and $A_2 = \{a^ib^jc^j : i, j \ge 0\}$ ($S \to XY$, $X \to aX \mid \epsilon$, $Y \to bYc \mid \epsilon$) are context-free, but $A_1 \cap A_2 = \{a^ib^ic^i\}$ is not. If complements of CFLs were CFLs, then $A_1 \cap A_2 = \overline{\overline{A_1} \cup \overline{A_2}}$ would be one, by closure under union. (The slide's grammars $S \to \epsilon \mid aXbY \mid Y$ and $S \to \epsilon \mid XbYc \mid X$ generate the same two languages; $S \to XY$ is simpler.)

> [!theorem] Intersection with a regular language (Sipser Problem 2.18; Bar-Hillel, Perles and Shamir 1961)
> If $A$ is context-free and $R$ is regular, then $A \cap R$ is context-free. Consequently $A \setminus R = A \cap \overline{R}$ is context-free too.
>
> > [!proof]- Proof sketch
> > Run a PDA $P$ for $A$ and a DFA $D$ for $R$ in lockstep on states $Q_P \times Q_D$: on a transition of $P$ that reads $a \in \Sigma$, also advance $D$ on $a$; on an $\epsilon$-input transition of $P$, leave $D$'s state unchanged. The stack is $P$'s alone. Accept on $F_P \times F_D$. Two PDAs cannot be combined this way because two independent stacks do not fit in one (and a two-stack machine is as strong as a Turing machine; see [[Turing Machine Variants]]).

> [!definition] Definition 2.13 (Sipser): Pushdown automaton
> A PDA is a 6-tuple $M = (Q, \Sigma, \Gamma, \delta, q_0, F)$ with finite sets $Q$ (states), $\Sigma$ (input alphabet), $\Gamma$ (stack alphabet), start state $q_0 \in Q$, accept states $F \subseteq Q$, and transition function
> $$\delta : Q \times \Sigma_\epsilon \times \Gamma_\epsilon \to \mathcal{P}(Q \times \Gamma_\epsilon),$$
> where $\Sigma_\epsilon = \Sigma \cup \{\epsilon\}$ and $\Gamma_\epsilon = \Gamma \cup \{\epsilon\}$. A PDA is nondeterministic by default.

> [!definition] Acceptance (Sipser §2.2; slide 27)
> $M$ accepts $w$ if $w = w_1 \cdots w_m$ with each $w_i \in \Sigma_\epsilon$ and there are states $r_0, \dots, r_m$ and stack strings $s_0, \dots, s_m \in \Gamma^*$ (top at the left) with $r_0 = q_0$, $s_0 = \epsilon$; $(r_{i+1}, b) \in \delta(r_i, w_{i+1}, a)$ where $s_i = at$ and $s_{i+1} = bt$ for some $a, b \in \Gamma_\epsilon$, $t \in \Gamma^*$; and $r_m \in F$. In words: **some** branch reads all of $w$ and ends in an accept state; the stack contents at the end do not matter. $M$ rejects when every branch ends in a non-accept state or gets stuck.

> [!definition] The label `a, x → y` (slides 22 to 26)
> On a transition $q \xrightarrow{a,\ x \to y} r$: read $a$ (or nothing if $a = \epsilon$), pop $x$ (or nothing if $x = \epsilon$), push $y$ (or nothing if $y = \epsilon$). The five archetypes on the slides are `a, x → y` (read, replace top), `ε, x → y` (replace top without reading), `a, ε → y` (read and push), `ε, ε → y` (silent push, e.g. the marker `$`), and `a, x → ε` (read and pop). Slide 26's text says "without reading the next input symbol" for `a, x → ε`; that is a copy-paste slip, since its picture correctly advances the input head past $a$.

> [!definition] The empty-stack hack (slides 28 to 29)
> A PDA cannot test for an empty stack: $\epsilon$ in the pop slot means "do not look", not "the stack is empty". So the first move pushes a fresh bottom marker `$`, and popping `$` later means "the stack is now empty".

## Constructions step by step

**Construction 1: the pumping length (Theorem 2.34).** Given a grammar: (1) let $b = \max(2, \text{longest right side})$; (2) set $p = b^{|V|+1}$; (3) for $|s| \ge p$ take a minimum-node parse tree; (4) walk a longest root-to-leaf path and stop at the first repeated variable counting from the bottom, within the lowest $|V|+1$ variables; (5) read off $u, v, x, y, z$ from the two nested subtrees. In CNF ($b = 2$) this gives $p = 2^{|V|+1}$; a slightly finer count for CNF grammars shows $2^{|V|}$ suffices (the bound used by Hopcroft and Ullman), but Sipser's $b^{|V|+1}$ is all an exam needs.

**Construction 2: refuting with the lemma (slide 9 template).**
1. Assume $A$ is context-free with pumping length $p$ (unknown: keep $p$ symbolic).
2. Choose $s \in A$ with $|s| \ge p$, usually with blocks of length at least $p$ so that the window $vxy$ can touch at most two adjacent blocks.
3. Let $s = uvxyz$ be **any** split with $|vxy| \le p$, $|vy| > 0$.
4. Dispose of splits where $v$ or $y$ contains two different symbols: pumping up breaks the block order.
5. Case-split on which one or two adjacent blocks the window meets; in each case name one $i$ (usually 0 or 2) with $uv^ixy^iz \notin A$, allowing $v = \epsilon$ or $y = \epsilon$.
6. Conclude that no split works, contradicting the lemma.

**Construction 3: CFG closure.** Union $S \to S_1 \mid S_2$; concatenation $S \to S_1S_2$; star $S \to S_1S \mid \epsilon$; disjoint variable sets; size $O(|G_1| + |G_2|)$.

**Construction 4: PDA $\times$ DFA for $A \cap R$.** States $Q_P \times Q_D$; for each $(q', y) \in \delta_P(q, a, x)$ with $a \in \Sigma$ add $((q', \delta_D(r, a)), y)$ to $\delta((q, r), a, x)$; for $a = \epsilon$ add $((q', r), y)$. Start $(q_0^P, q_0^D)$, accept $F_P \times F_D$. Every branch of the product projects to a branch of $P$ and to the unique run of $D$. Size $|Q_P| \cdot |Q_D|$ states.

**Construction 5: a PDA for $\{a^nb^n : n \ge 0\}$ (slide 30).** $q_0$ (start, accept) $\xrightarrow{\epsilon,\epsilon \to \$} q_1$; $q_1$ loops on `a, ε → a`; $q_1 \xrightarrow{b,\ a \to \epsilon} q_2$; $q_2$ loops on `b, a → ε`; $q_2 \xrightarrow{\epsilon,\ \$ \to \epsilon} q_3$ (accept). Invariant: in $q_1$ the stack is $a^k\$$ after $a^k$; in $q_2$ it is $a^{k-m}\$$ after $a^kb^m$. $q_3$ is reachable with all input read iff $m = k$. $\epsilon$ is accepted at $q_0$ in zero steps.

## Run it

> [!lab] CFL pumping game
> [Open the CFL pumping game](../../labs/pumping-game-cfl.html): pick a target language and a witness $s(p)$, then step through every legal adversary split $uvxyz$ ($|vxy| \le p$, $|vy| > 0$) and pump each with $i \in \{0, 1, 2, 3\}$. The game reports whether **every** split is refuted.
> Companion app: [Pumping lemma for CFLs](https://computation-theory-app.vercel.app/learn?topic=cfl-pumping) · [Pushdown automata](https://computation-theory-app.vercel.app/learn?topic=pda-intro) · [Lab: Run a pushdown automaton](https://computation-theory-app.vercel.app/learn?topic=pda-lab). All vault labs: [[Lab Hub]].

1. **Try** the "#1=#2 and #3=#4" preset with the trap witness `1^p 2^p 3^p 4^p`. **Predict** the split that survives every $i$ ($v = 1$, $x = \epsilon$, $y = 2$ at the 1|2 border). **Check**, then switch to `1^p 3^p 2^p 4^p` and confirm every split falls to $i = 2$.
2. **Try** the $a^{n^2}$ preset with witness `a^(p^2)`. **Predict** where $|uv^2xy^2z|$ lands (strictly between $p^2$ and $(p+1)^2$, because $1 \le |vy| \le p < 2p + 1$). **Check.**
3. **Try** the $a^nb^n$ preset (a genuine CFL). **Predict** the adversary's winning split for any witness $a^kb^k$, $k \ge 1$ ($v = a$, $x = \epsilon$, $y = b$ at the border). **Check** that no witness wins, then run `aab` and `abb` on the app's PDA lab and predict where each branch gets stuck.

## Worked examples

**Worked example 1: $\{a^ib^ic^i\}$ is not context-free (slide 10; Sipser Example 2.36).** Let $p$ be the pumping length and $s = a^pb^pc^p$. Take any split with $|vxy| \le p$, $|vy| > 0$.
- If $v$ or $y$ contains two kinds of symbols, $uv^2xy^2z$ has symbols out of order: not in the language.
- Otherwise $v$ and $y$ are each inside one block. Since $|vxy| \le p$ and the $b$-block has length $p$, the window cannot meet both the $a$'s and the $c$'s, so at least one of the three symbols does not occur in $vy$. As $|vy| > 0$, at least one symbol does occur. Pumping up raises the count of the occurring symbols and leaves the missing symbol at $p$: the three counts are no longer equal.
In every case $uv^2xy^2z \notin L$.

**Worked example 2: why the witness matters (slide 12).** $L_3 = \{w \in \{1,2,3,4\}^* : \#1 = \#2,\ \#3 = \#4\}$, e.g. $2321314434 \in L_3$.
- *Bad witness* $1^p2^p3^p4^p$: the adversary picks $v = 1$, $x = \epsilon$, $y = 2$ at the 1|2 border. Then $uv^ixy^iz = 1^{p+i-1}2^{p+i-1}3^p4^p \in L_3$ for every $i$. One surviving split kills the attempt.
- *Good witness* $s = 1^p3^p2^p4^p$: a window of length $\le p$ cannot contain both a 1 and a 2 (the block $3^p$ separates them) or both a 3 and a 4 (the block $2^p$ separates them). $vy$ contains some symbol $c$. If $c \in \{1, 2\}$ its partner is absent from $vy$, so pumping to $i = 2$ makes $\#1 \neq \#2$; if $c \in \{3, 4\}$, it makes $\#3 \neq \#4$. (Mixed $v$ or $y$ are also handled: the counting argument does not need the order.) So $L_3$ is not context-free.
- *Lesson:* put the two halves of every balanced pair at distance more than $p$.

**Worked example 3: running the $\{a^nb^n\}$ PDA (slides 31 to 50).** Configurations (state, unread input, stack with top at the left):
- `aaabbb`: $(q_0, aaabbb, \epsilon) \vdash (q_1, aaabbb, \$) \vdash (q_1, aabbb, a\$) \vdash (q_1, abbb, aa\$) \vdash (q_1, bbb, aaa\$) \vdash (q_2, bb, aa\$) \vdash (q_2, b, a\$) \vdash (q_2, \epsilon, \$) \vdash (q_3, \epsilon, \epsilon)$. All input read, $q_3 \in F$: **accept**.
- `aab`: $\dots \vdash (q_1, b, aa\$) \vdash (q_2, \epsilon, a\$)$, and no move pops `a` without reading. The branch ends in $q_2 \notin F$; the branch that stays in $q_0$ never reads the input. **Reject.**
- `abb`: $\dots \vdash (q_1, bb, a\$) \vdash (q_2, b, \$)$. Now `b, a → ε` cannot fire (top is `$`); `ε, $ → ε` leads to $(q_3, b, \epsilon)$, stuck with unread `b`. **Reject.**

**Worked example 4: intersection of two CFLs leaves the class (slide 16).** $\{a^ib^ic^j\} \cap \{a^ib^jc^j\}$ contains exactly the strings $a^ib^jc^k$ with $i = j$ and $j = k$, i.e. $\{a^ib^ic^i\}$, which Worked example 1 shows is not context-free. This is the cleanest way to remember "not closed under $\cap$": each language can match one pair of blocks with its stack, but no single stack can match two pairs.

## Practice problems

**Problem 6.1 (easy; Sipser Example 2.37 style).** Prove $L = \{a^ib^jc^k : 0 \le i \le j \le k\}$ is not context-free.

> [!example]- Solution
> Let $s = a^pb^pc^p$ and take any split with $|vxy| \le p$, $|vy| > 0$. The window cannot meet both $a$'s and $c$'s. *Case 1: no $c$ in $vxy$.* Pump up ($i = 2$): either the order breaks, or $\#a$ or $\#b$ exceeds $p = \#c$, violating $i \le k$ or $j \le k$ (if $vy$ contains an $a$ but no $b$, then $\#a > \#b$ violates $i \le j$). *Case 2: no $a$ in $vxy$.* Pump down ($i = 0$): if $vy$ contains a $b$ then $\#b < p = \#a$; otherwise $vy$ is all $c$'s and $\#c < p = \#b$. Either way $uxz \notin L$. Note that Case 2 really needs $i = 0$: pumping $c$'s up stays inside $L$.

**Problem 6.2 (medium).** Prove $L = \{w \in \{a,b,c\}^* : \#_a(w) = \#_b(w) = \#_c(w)\}$ is not context-free without applying the pumping lemma to $L$.

> [!example]- Solution
> If $L$ were context-free, so would be $L \cap L(a^*b^*c^*)$, since $\text{CFL} \cap \text{regular}$ is context-free. But $L \cap a^*b^*c^* = \{a^nb^nc^n\}$, which is not context-free (Worked example 1). Contradiction.

**Problem 6.3 (medium; parallel in method to [[PS3 Problem 1 Coaching|PS3 Problem 1]]).** Classify $K_{\text{sum}} = \{0^i1^j2^{i+j} : i, j \ge 0\}$ and $K_{\text{dbl}} = \{0^n1^n2^{2n} : n \ge 0\}$ as regular, context-free but not regular, or not context-free, with proofs.

> [!example]- Solution
> **$K_{\text{sum}}$ is context-free and not regular.** Since $0^i1^j2^{i+j} = 0^i(1^j2^j)2^i$, the grammar $S \to 0S2 \mid T$, $T \to 1T2 \mid \epsilon$ works: $T$ generates $1^j2^j$ and $S \Rightarrow^* 0^iT2^i$. Not regular: $K_{\text{sum}} \cap 0^*2^* = \{0^n2^n\}$, which is not regular, and regular languages are closed under intersection (or pump $0^p2^p$ with the regular lemma: $y = 0^k$, $k \ge 1$).
> **$K_{\text{dbl}}$ is not context-free.** Take $s = 0^p1^p2^{2p}$ and any split with $|vxy| \le p$, $|vy| > 0$. Mixed $v$ or $y$ breaks the block order when pumped, so let $v, y$ be single-symbol. The window cannot meet both 0's and 2's (the $1^p$ block is in between). Pump up ($i = 2$):
> - *No 2's in $vxy$:* $vy$ adds $d_0$ zeros and $d_1$ ones, $d_0 + d_1 \ge 1$, while $\#2$ stays $2p$. If $d_0 \ne d_1$ then $\#0 \ne \#1$; if $d_0 = d_1 \ge 1$ then $\#2 = 2p \ne 2(p + d_0)$.
> - *No 0's in $vxy$:* $\#0$ stays $p$, so membership would force $\#1 = p$ and $\#2 = 2p$, but $vy$ adds at least one 1 or one 2.
> Every split fails, so $K_{\text{dbl}}$ is not context-free. *Moral:* in $K_{\text{sum}}$ the two matchings nest ($0^i$ around $1^j2^j$), so one stack checks both; in $K_{\text{dbl}}$ the 2's must be matched against the 0's after the stack has already been spent comparing 0's with 1's.

**Problem 6.4 (medium-hard; Sipser Example 2.16).** Give a PDA for $L = \{a^ib^jc^k : i = j \text{ or } i = k\}$. Explain why it needs nondeterminism and trace `aabbc`, `aabcc`, `aabc`.

> [!example]- Solution
> States $q_0$ (start), $q_1, \dots, q_6$, accept $\{q_3, q_6\}$. $q_0 \xrightarrow{\epsilon,\epsilon \to \$} q_1$; $q_1$ loops `a, ε → a`. Branch $i = j$: $q_1 \xrightarrow{\epsilon,\epsilon \to \epsilon} q_2$; $q_2$ loops `b, a → ε`; $q_2 \xrightarrow{\epsilon,\ \$ \to \epsilon} q_3$; $q_3$ loops `c, ε → ε`. Branch $i = k$: $q_1 \xrightarrow{\epsilon,\epsilon \to \epsilon} q_4$; $q_4$ loops `b, ε → ε`; $q_4 \xrightarrow{\epsilon,\epsilon \to \epsilon} q_5$; $q_5$ loops `c, a → ε`; $q_5 \xrightarrow{\epsilon,\ \$ \to \epsilon} q_6$.
> Nondeterminism: after the $a$'s the machine must either spend its count on the $b$'s or save it for the $c$'s, before it can know which equality holds. ($L$ is in fact not a deterministic CFL.)
> `aabbc`: branch 1 pushes `aa`, pops both on `bb`, pops `$` into $q_3$, reads `c`: accept. `aabcc`: branch 2 skips `b`, pops both $a$'s on `cc`, pops `$` into $q_6$: accept. `aabc`: branch 1 has `a$` left when `c` arrives in $q_2$; branch 2 pops one `a` on `c` and cannot reach `$`. Reject.

**Problem 6.5 (exam-hard).** Show $L = \{w \in \{0,1\}^* : w \neq tt \text{ for all } t\}$ is context-free, and conclude again that CFLs are not closed under complement.

> [!example]- Solution
> $w \notin \{tt\}$ iff $|w|$ is odd, or $|w| = 2n$ and $w_m \neq w_{n+m}$ for some $m \le n$. In the second case, say $w_m = 0$ and $w_{n+m} = 1$, split $w$ after position $2m - 1$: the prefix has odd length with $w_m$ exactly in its center, and the suffix $w_{2m} \cdots w_{2n}$ has odd length $2(n-m)+1$ with $w_{n+m}$ exactly in its center ($n - m$ symbols on each side). Conversely, if $w = uv$ where $u$ is odd-length with center 0 and $v$ is odd-length with center 1, $|u| = 2a+1$, $|v| = 2b+1$, then $n = a + b + 1$ and the 0 at position $a + 1$ faces the 1 at position $a + 1 + n$. Grammar:
> $S \to O \mid AB \mid BA$; $O \to 0 \mid 1 \mid 0O0 \mid 0O1 \mid 1O0 \mid 1O1$ (odd length); $A \to 0 \mid 0A0 \mid 0A1 \mid 1A0 \mid 1A1$ (odd, center 0); $B \to 1 \mid 0B0 \mid 0B1 \mid 1B0 \mid 1B1$ (odd, center 1).
> Since $\{tt\}$ is not context-free (Sipser Example 2.38, witness $0^p1^p0^p1^p$) while its complement $L$ is, the class is not closed under complement.

## Self-check

1. True or false: in the CFL pumping lemma both $v$ and $y$ must be nonempty.

> [!question]- Answer
> False. Only $|vy| > 0$ is guaranteed; one of them may be $\epsilon$, and your case analysis must allow it.

2. In the proof, why choose a parse tree with the **fewest nodes**?

> [!question]- Answer
> To get $|vy| > 0$: if $v = y = \epsilon$, pumping down gives a smaller tree for the same $s$.

3. Why does $1^p2^p3^p4^p$ fail to show $L_3$ is not context-free?

> [!question]- Answer
> The split $v = 1$, $x = \epsilon$, $y = 2$ at the border keeps $\#1 = \#2$ for every $i$. A refutation must defeat **every** legal split.

4. True or false: if $A$ is context-free and $B$ is regular, then $A \setminus B$ is context-free.

> [!question]- Answer
> True. $A \setminus B = A \cap \overline{B}$, $\overline{B}$ is regular, and $\text{CFL} \cap \text{regular}$ is context-free.

5. How does a PDA test whether its stack is empty?

> [!question]- Answer
> It cannot test directly. It pushes a bottom marker `$` first; popping `$` signals an empty stack.

6. When does a PDA accept $w$: (A) every branch ends in $F$ with empty stack, (B) some branch reads all of $w$ and ends in $F$ with empty stack, (C) some branch reads all of $w$ and ends in $F$, (D) some branch visits $F$ at any time?

> [!question]- Answer
> (C). Acceptance is by final state after reading the whole input; the stack may be nonempty. (Empty-stack acceptance is equally powerful for nondeterministic PDAs; see Practice problem 7.4 in [[L07 PDA and CFG Equivalence]].)

## Exam traps

> [!trap] "Since $v$ is in the $a$'s and $y$ is in the $b$'s, both counts change."
> Only $|vy| > 0$ is guaranteed. Handle $v = \epsilon$, $y = \epsilon$, and both nonempty.

> [!trap] "$vxy$ lies in the first $p$ symbols."
> That is the regular lemma's $|xy| \le p$. Here the window $vxy$ can sit **anywhere**; your case analysis must cover every position.

> [!trap] "$L$ satisfies the pumping conditions, so $L$ is context-free."
> The lemma is necessary, not sufficient. Some non-CFLs pump; refute them with Ogden's lemma or closure properties.

> [!trap] "`a, ε → y` fires only when the stack is empty."
> $\epsilon$ in the pop slot means "do not pop and do not look". The transition fires whatever is on top. Use `$` to detect emptiness.

> [!trap] "CFLs are not closed under intersection, so $L_1 \cap L_2$ is never a CFL."
> Non-closure means some pair fails. Many intersections are context-free, e.g. whenever one language is regular, or $L_1 \subseteq L_2$.

> [!trap] "Let $p = 5$ and consider $a^5b^5c^5$."
> $p$ is the adversary's choice. Your witness must be defined for an arbitrary $p$.

> [!trap] "Pump each piece separately: try $uv^2xyz$."
> The lemma only guarantees $uv^ixy^iz$, with the **same** exponent on $v$ and $y$.

## Connections

- **Back:** [[L04 GNFAs and the Pumping Lemma]]: the regular lemma pigeonholes DFA states on one path; here we pigeonhole variables on one root-to-leaf path. The game structure is identical.
- **Back:** [[L05 Context-Free Grammars]] supplied parse trees and the preview of the repeated-variable picture (L05 slides 33 to 36).
- **Forward:** [[L07 PDA and CFG Equivalence]] proves PDAs recognize exactly the CFLs, separates deterministic from nondeterministic PDAs, and lets you answer "is it context-free?" with either a grammar or a machine.
- **Forward:** [[L08 Turing Machines]] and [[Turing Machine Variants]]: give a PDA a second stack (or replace the stack with a queue) and it becomes as powerful as a Turing machine, which is why intersecting two CFLs can leave the class ([[PS3 Problem 2 Coaching]], [[PS3 Problem 3 Coaching]]).
- **Later:** [[L09 Church-Turing Thesis and Decidability]] shows every CFL is decidable; [[L12 The Computation History Method]] shows $\text{ALL}_{\text{CFG}}$ is undecidable, consistent with non-closure under complement.
- **Real world:** CFL-and-regular intersection is the engine of pushdown model checking: a recursive program's call stack is a pushdown system, a safety property ("never release a lock you do not hold") is a finite automaton, and checking the program reduces to emptiness of their product.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [14:26](https://www.youtube.com/watch?v=IycOPFmEQk8&t=866s) MIT Lecture 5, the CFL pumping lemma (Theorem 2.34): states the five-piece split $uvxyz$ and explains why $v$ and $y$ must be pumped together. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [18:31](https://www.youtube.com/watch?v=IycOPFmEQk8&t=1111s) MIT Lecture 5, proof idea: a tall parse tree repeats a variable: argues that a long string forces a tall tree, finds a variable repeated on one path, and cuts and pastes subtrees to pump up and down. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [33:01](https://www.youtube.com/watch?v=IycOPFmEQk8&t=1981s) MIT Lecture 5, $\{0^k1^k2^k\}$ is not context-free (Example 2.36): works the standard refutation, using $|vxy| \le p$ to show the window cannot reach all three blocks. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [40:53](https://www.youtube.com/watch?v=IycOPFmEQk8&t=2453s) MIT Lecture 5, choosing the witness string: shows a witness the adversary can pump safely, then a better witness whose blocks are too far apart for $vxy$ to span. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [10:15](https://www.youtube.com/watch?v=IycOPFmEQk8&t=615s) MIT Lecture 5, closure facts: CFL $\cap$ regular, and the regular operations: has the PDA carry the DFA in its finite control, explains why two stacks cannot share one, and lists closure under union, concatenation and star. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [36:58](https://www.youtube.com/watch?v=IycOPFmEQk8&t=2218s) MIT Lecture 5, non-closure under intersection and complement: uses two context-free languages whose intersection is $\{0^k1^k2^k\}$, then rules out complement with De Morgan's laws. ([[Sipser 18404 Lecture 05 - CF Pumping Lemma Turing Machines|transcript]])
- [35:49](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=2149s) MIT Lecture 4, the PDA 6-tuple (Definition 2.13): defines the transition function and spells out what $\epsilon$ means in the input, pop and push positions. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [49:50](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=2990s) MIT Lecture 4, the bottom-of-stack marker `$`: explains that the model cannot test for an empty stack and how pushing a marker first gives the same effect. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])

## Sources

- Bar-Hillel, Y., Perles, M., and Shamir, E. (1961). On formal properties of simple phrase structure grammars. [link](https://doi.org/10.1524/stuf.1961.14.14.143)
- Ogden, W. (1968). A helpful result for proving inherent ambiguity. [link](https://doi.org/10.1007/BF01694004)
- Parikh, R. J. (1966). On context-free languages. [link](https://doi.org/10.1145/321356.321364)
- Ginsburg, S., and Rice, H. G. (1962). Two families of languages related to ALGOL. [link](https://doi.org/10.1145/321127.321132)
- Ginsburg, S., and Spanier, E. H. (1964). Bounded ALGOL-like languages. [link](https://doi.org/10.2307/1994067)
- Ginsburg, S. (1966). The Mathematical Theory of Context-Free Languages. [link](https://archive.org/details/mathematicaltheo00gins)
- Oettinger, A. G. (1961). Automatic syntactic analysis and the pushdown store. [link](https://doi.org/10.1090/psapm/012)
- Chomsky, N. (1956). Three models for the description of language. [link](https://doi.org/10.1109/TIT.1956.1056813)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §2.1 to §2.3. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Pumping Lemma for Context-Free Languages]]
- [[Pushdown Automata]]
- [[Context-Free Grammars]]
- [[Pumping Lemma for Regular Languages]]
- [[Regular Operations and Closure Properties]]
- [[CFG-PDA Equivalence]]
- [[L05 Context-Free Grammars]]
- [[L07 PDA and CFG Equivalence]]
- [[PS3 Problem 1 Coaching]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Midterm Review]]
