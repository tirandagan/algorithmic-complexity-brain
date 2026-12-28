---
type: "lecture"
title: "L07 PDA and CFG Equivalence"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 7
sipser: "2.2, 2.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[CFG-PDA Equivalence]]"
  - "[[Pushdown Automata]]"
  - "[[Chomsky Normal Form]]"
  - "[[L06 CFL Pumping Lemma and Pushdown Automata]]"
  - "[[L08 Turing Machines]]"
  - "[[Course Map]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1090/psapm/012"
  - "https://doi.org/10.1016/S0019-9958(63)90306-1"
  - "https://doi.org/10.1145/1463822.1463848"
  - "https://doi.org/10.1016/S0049-237X(08)72023-8"
  - "https://doi.org/10.1145/321250.321254"
  - "https://doi.org/10.1016/S0019-9958(65)90426-2"
  - "https://doi.org/10.1016/S0019-9958(66)80019-0"
  - "https://doi.org/10.1016/S0304-3975(00)00285-1"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=pda-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=pda-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=cfg-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=context-free"
---

# L07 PDA and CFG Equivalence

**A language is context-free if and only if some pushdown automaton recognizes it** (Sipser Theorem 2.20). Going from grammar to machine, the stack holds the not-yet-matched rest of a leftmost derivation; going from machine to grammar, a variable $A_{pq}$ stands for every input that carries the machine from state $p$ with an empty stack to state $q$ with an empty stack, and such a "stack mountain" either nests (one arch) or touches the ground in the middle (two arches). Unlike finite automata, pushdown automata lose power when made deterministic: $\{w\#w^R\}$ has a deterministic PDA, but $\{ww^R\}$ needs a guess.

> [!abstract] At a glance
> - PDA design: balanced parentheses, equal numbers of 0s and 1s (a "deterministic" PDA on slide 5 that is not quite deterministic, and a 2-state nondeterministic one).
> - Deterministic PDAs (Sipser Definition 2.39): exactly one of the four cells $\delta(q,a,x), \delta(q,a,\epsilon), \delta(q,\epsilon,x), \delta(q,\epsilon,\epsilon)$ is nonempty; $\text{REG} \subsetneq \text{DCFL} \subsetneq \text{CFL}$.
> - Lemma 2.21 (CFG to PDA), traced on the palindrome grammar and the input `010111010`, then built formally from a CNF grammar (slide 44).
> - Lemma 2.27 (PDA to CFG): normalize, then $A_{pq} \to aA_{rs}b \mid A_{pr}A_{rq} \mid \epsilon$; Claims 2.30 and 2.31.
> - Sipser: §2.2 (Theorem 2.20, Lemmas 2.21 and 2.27, Corollary 2.32), §2.4 (Definition 2.39, Theorem 2.42).
> - Builds on: [[L06 CFL Pumping Lemma and Pushdown Automata]], [[L05 Context-Free Grammars]], [[Chomsky Normal Form]]. Unlocks: [[L08 Turing Machines]], [[Turing Machine Variants]], [[L09 Church-Turing Thesis and Decidability]].

## The story

Anthony Oettinger's 1961 paper on the pushdown store ([Oettinger 1961](https://doi.org/10.1090/psapm/012)) gave linguists and compiler writers a machine; within two years three groups proved it was exactly as strong as a context-free grammar. **Noam Chomsky** showed it in a 1962 MIT Research Laboratory of Electronics progress report, "Context-free grammars and pushdown storage". **Marcel-Paul Schützenberger**, the French mathematician and physician who worked closely with Chomsky, published an algebraic version in 1963 ([Schützenberger 1963](https://doi.org/10.1016/S0019-9958(63)90306-1)), and the two wrote "The algebraic theory of context-free languages" the same year ([Chomsky and Schützenberger 1963](https://doi.org/10.1016/S0049-237X(08)72023-8)). Its representation theorem says every context-free language is a homomorphic image of the intersection of a bracket (Dyck) language with a regular language, which is the slogan "a CFL is regular structure plus one kind of nesting" made precise. **R. James Evey**, Oettinger's doctoral student at Harvard, proved the equivalence in his 1963 thesis and presented it at the Fall Joint Computer Conference ([Evey 1963](https://doi.org/10.1145/1463822.1463848)).

Another Oettinger student, **Sheila Greibach**, then attacked normal forms. In 1965 she proved that every $\epsilon$-free context-free language has a grammar whose rules all look like $A \to aB_1 \cdots B_k$ ([Greibach 1965](https://doi.org/10.1145/321250.321254)). Feed such a grammar to the construction of this lecture and you get a pushdown automaton that reads one input symbol on every single move.

Compiler writers asked a sharper question: which context-free languages can be parsed **deterministically**, in one left-to-right pass with no backtracking? In 1965 **Donald Knuth** defined LR($k$) grammars and proved that they generate exactly the languages of deterministic pushdown automata, and that one symbol of lookahead always suffices ([Knuth 1965](https://doi.org/10.1016/S0019-9958(65)90426-2)); that paper is the theory under Yacc and Bison. In 1966 **Seymour Ginsburg and Sheila Greibach** worked out the theory of deterministic context-free languages: they are closed under complement (a delicate argument, because a deterministic PDA can loop on $\epsilon$-moves), every one of them is unambiguous, and they form a strict subclass of the context-free languages ([Ginsburg and Greibach 1966](https://doi.org/10.1016/S0019-9958(66)80019-0)).

One question resisted for over thirty years. Equivalence of two context-free grammars is undecidable, while equivalence of two DFAs is easy. Where do **deterministic** PDAs fall? In 1997 **Géraud Sénizergues** announced that DPDA equivalence is decidable; the full proof appeared in 2001 ([Sénizergues 2001](https://doi.org/10.1016/S0304-3975(00)00285-1)) and won the 2002 Gödel Prize.

> [!story] "NPDAs rule!"
> The instructor's slides compress the lecture's surprise into three lines. Under the 2-state machine for equal 0s and 1s: "Many computation paths will fail, but one will accept a string in L." Then: "NPDAs rule! Every DPDA is an NPDA. But NPDAs can recognize languages that DPDAs cannot." And under the palindrome machine: "If we merge q1, q2 then 0011 will be accepted, but it is not in the language!" (L07 slides 6, 9 and 11, Stevens CS 601.) For finite automata, nondeterminism was a convenience; for pushdown automata it is real power.

## Picture it

![[L07-cfg-to-pda-stack-anim.svg]]
*Notice: at every frame, (input consumed so far) followed by (stack without `$`) is the current leftmost sentential form; a binary rule $A \to BC$ pushes $C$ first so that $B$ ends up on top.*

![[L07-stack-mountains.svg]]
*Notice: plot stack height against time for an input that goes from $(p, \text{empty})$ to $(q, \text{empty})$. Either the first symbol pushed is the last popped (one arch: $A_{pq} \to aA_{rs}b$), or the height returns to 0 at some state $r$ (two arches: $A_{pq} \to A_{pr}A_{rq}$).*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> qstart
    qstart --> qinit: ε, ε → $
    qinit --> qloop: ε, ε → S
    qloop --> qAtoBC: ε, A → C
    qAtoBC --> qloop: ε, ε → B
    qloop --> qloop: ε, A → a   /   a, a → ε   /   ε, S → ε (if S → ε)
    qloop --> qaccept: ε, $ → ε
    qaccept --> [*]
```
*Notice: slide 44's machine for a CNF grammar. There is one auxiliary state per binary rule $A \to BC$ (one is drawn); everything else happens on self-loops of $q_{\text{loop}}$. The slide omits the loop $\epsilon, S \to \epsilon$, which is needed exactly when $S \to \epsilon$ is a rule.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q1: ε, ε → $
    q1 --> q1: 0, ε → 0 / 1, ε → 1
    q1 --> q2: # , ε → ε  (DPDA)  or  ε, ε → ε  (NPDA guess)
    q2 --> q2: 0, 0 → ε / 1, 1 → ε
    q2 --> q3: ε, $ → ε
    q3 --> [*]
```
*Notice: slides 10 and 11 differ in one label. With the marker `#` the switch from pushing to popping is forced (deterministic, $\{w\#w^R\}$); without it the machine must guess the middle ($\{ww^R\}$, which no DPDA recognizes).*

```mermaid
flowchart LR
    G["CFG G"] -->|"Thm 2.9"| C["CNF grammar"]
    C -->|"Lemma 2.21: stack = rest of leftmost derivation"| P["PDA M"]
    P -->|"normalize: one accept state, empty stack, push XOR pop"| P2["PDA P′"]
    P2 -->|"Lemma 2.27: variables A_pq"| G2["CFG G′"]
    G2 -.->|"same language"| G
```
*Notice: the two lemmas close a loop, so "context-free" can be certified by either a grammar or a machine, whichever is easier for the problem in front of you.*

## Core ideas

> [!definition] Definition 2.39 (Sipser; slide 7): Deterministic PDA
> A DPDA is a 6-tuple $(Q, \Sigma, \Gamma, \delta, q_0, F)$ with $\delta : Q \times \Sigma_\epsilon \times \Gamma_\epsilon \to (Q \times \Gamma_\epsilon) \cup \{\emptyset\}$ such that for every $q \in Q$, $a \in \Sigma$, $x \in \Gamma$, **exactly one** of
> $$\delta(q, a, x),\quad \delta(q, a, \epsilon),\quad \delta(q, \epsilon, x),\quad \delta(q, \epsilon, \epsilon)$$
> is not $\emptyset$. (The slide writes $\Phi$ for $\emptyset$.) A language is a **deterministic context-free language (DCFL)** if some DPDA recognizes it. Many texts use "at most one" and let a DPDA halt when nothing applies; that is equivalent to sending missing cases to a non-accepting trap state.

> [!theorem] Hierarchy (Sipser §2.4; Ginsburg and Greibach 1966): $\text{REG} \subsetneq \text{DCFL} \subsetneq \text{CFL}$
> Every DFA is a DPDA that ignores its stack, and $\{a^nb^n\}$ is a non-regular DCFL. Every DPDA is a PDA. The second inclusion is strict: $\{ww^R : w \in \{0,1\}^*\}$ (slide 11) and $\{a^ib^jc^k : i = j \text{ or } j = k\}$ are context-free but not deterministic. The palindrome proof needs DCFL structure theory beyond this course; Practice problem 7.5(b) gives a short proof that **some** CFL is not a DCFL.

> [!theorem] Theorem 2.42 (Sipser; Ginsburg and Greibach 1966): DCFLs are closed under complement
> If $L$ is a DCFL then so is $\overline{L}$. DCFLs are also closed under intersection with a regular language, but **not** under union or intersection (nor under concatenation, star or reversal). Every DCFL has an unambiguous grammar.
>
> > [!proof]- Proof sketch
> > Swapping accept and non-accept states almost works, as for DFAs, but two things go wrong: a DPDA can enter an infinite loop of $\epsilon$-moves before finishing the input, and after the last symbol it can pass through both accept and non-accept states via $\epsilon$-moves. Sipser first converts the DPDA so that it always reads its whole input (detecting and redirecting $\epsilon$-loops) and then makes acceptance depend only on the states entered right before reading the next symbol; only then is the swap correct.

> [!theorem] Theorem 2.20 (Sipser): CFG-PDA equivalence
> A language is context-free if and only if some pushdown automaton recognizes it.
>
> > [!proof]- Proof sketch
> > Lemma 2.21 gives the forward direction and Lemma 2.27 the converse; both are below. Corollary 2.32 follows: every regular language is context-free, since an NFA is a PDA that never touches its stack.

> [!theorem] Lemma 2.21 (Sipser; slide 44): CFG to PDA
> If $L$ is context-free then some PDA recognizes $L$.
>
> > [!proof]- Proof sketch
> > Take a grammar for $L$ (the slide assumes CNF). The PDA pushes `$` and the start variable, then loops: if the top is a variable $A$, nondeterministically pop it and push the right side of some rule $A \to w$ (right-to-left, so the leftmost symbol of $w$ is on top); if the top is a terminal $a$, read $a$ from the input and pop it (stuck if they differ); if the top is `$`, pop it and accept. Invariant: in $q_{\text{loop}}$, after reading $u$ with stack $\gamma\$$, $S \Rightarrow^*_{\text{lm}} u\gamma$. When $\gamma = \epsilon$ and the input is used up, $u = w$ is derived; conversely each leftmost derivation is simulated move by move.

> [!theorem] Lemma 2.27 (Sipser; slides 45 to 48): PDA to CFG
> If a PDA recognizes $L$ then $L$ is context-free.
>
> > [!proof]- Proof sketch
> > Normalize $P$ to $P'$ with one accept state $q_{\text{accept}}$, an empty stack at the start and at acceptance, and every move a push of one symbol or a pop of one symbol (never both, never neither). Variables $A_{pq}$ for all states $p, q$; start $A_{q_0, q_{\text{accept}}}$. Rules: (1) $A_{pq} \to aA_{rs}b$ whenever $(r, u) \in \delta(p, a, \epsilon)$ and $(q, \epsilon) \in \delta(s, b, u)$, with $a, b \in \Sigma_\epsilon$ (slide 47 writes $a, b \in \Sigma$, which would miss moves that read nothing); (2) $A_{pq} \to A_{pr}A_{rq}$ for all $p, q, r$; (3) $A_{pp} \to \epsilon$. Then Claims 2.30 and 2.31 show $A_{pq} \Rightarrow^* x$ iff $x$ takes $P'$ from $(p, \text{empty})$ to $(q, \text{empty})$.

> [!theorem] Claims 2.30 and 2.31 (Sipser)
> **2.30:** if $A_{pq} \Rightarrow^* x$ then $x$ can bring $P'$ from $p$ with empty stack to $q$ with empty stack (induction on the number of derivation steps). **2.31:** if $x$ can bring $P'$ from $p$ with empty stack to $q$ with empty stack, then $A_{pq} \Rightarrow^* x$ (induction on the number of computation steps).
>
> > [!proof]- Proof sketch
> > 2.30: for $A_{pq} \to aA_{rs}b$, the run for $y$ from $(r, \text{empty})$ to $(s, \text{empty})$ never looks below its starting height, so it also runs from $(r, u)$ to $(s, u)$; wrap it with the push of $u$ and the pop of $u$. For $A_{pq} \to A_{pr}A_{rq}$, concatenate the two runs. 2.31: a run of $k \ge 1$ steps starts with a push and ends with a pop. If the stack is empty at some intermediate moment in state $r$, split there and use $A_{pr}A_{rq}$. Otherwise the symbol $u$ pushed first stays at the bottom until the final pop; the middle part is a shorter run from $r$ to $s$ that never touches $u$, giving $A_{pq} \to aA_{rs}b$.

> [!theorem] Beyond Sipser: three landmarks
> **Greibach normal form** (Greibach 1965): every $\epsilon$-free CFL has a grammar with all rules $A \to aB_1 \cdots B_k$, giving a PDA with no $\epsilon$-input moves. **LR($k$) = DCFL** (Knuth 1965): the deterministic CFLs are exactly the languages of LR(1) grammars. **DPDA equivalence is decidable** (Sénizergues 2001), whereas $\text{EQ}_{\text{CFG}}$ is undecidable ([[L12 The Computation History Method]]).

## Constructions step by step

**Construction 1: CNF grammar to PDA (slide 44).** Given CNF $G = (V, \Sigma, R, S)$:
1. Stack alphabet $\Gamma = V \cup \Sigma \cup \{\$\}$; states $q_{\text{start}}, q_{\text{init}}, q_{\text{loop}}, q_{\text{accept}}$.
2. $q_{\text{start}} \xrightarrow{\epsilon,\epsilon \to \$} q_{\text{init}} \xrightarrow{\epsilon,\epsilon \to S} q_{\text{loop}}$.
3. For each $A \to BC$: a fresh state $q_{A \to BC}$ with $q_{\text{loop}} \xrightarrow{\epsilon,\ A \to C} q_{A \to BC} \xrightarrow{\epsilon,\ \epsilon \to B} q_{\text{loop}}$ ($C$ first, so $B$ is on top).
4. For each $A \to a$: loop $\epsilon, A \to a$ (or directly $a, A \to \epsilon$).
5. If $S \to \epsilon \in R$: loop $\epsilon, S \to \epsilon$ (missing from the slide).
6. For each $a \in \Sigma$: loop $a, a \to \epsilon$.
7. $q_{\text{loop}} \xrightarrow{\epsilon,\ \$ \to \epsilon} q_{\text{accept}}$.
- *Size:* $4 + |\{A \to BC \in R\}|$ states, $|\Gamma| = |V| + |\Sigma| + 1$. Without CNF (Sipser's version), a rule $A \to u_1 \cdots u_k$ uses a chain of $k - 1$ new states pushing $u_k, \dots, u_1$.

**Construction 2: normalizing a PDA (Lemma 2.27, phase A).**
1. New start state that pushes `$` and jumps to the old start.
2. New single accept state $q_{\text{accept}}$; from each old accept state an $\epsilon$-move to a stack-emptying state that pops every symbol, then pops `$` into $q_{\text{accept}}$.
3. Replace each move that pops and pushes ($a, x \to y$ with $x, y \in \Gamma$) by two moves through a new state: pop $x$ reading $a$, then push $y$ reading nothing.
4. Replace each move that does neither ($a, \epsilon \to \epsilon$) by "push a dummy $d$ reading $a$" then "pop $d$ reading nothing".

**Construction 3: the grammar $G$ (Lemma 2.27, phase B).** Variables $\{A_{pq}\}$, start $A_{q_0, q_{\text{accept}}}$; rules (1) to (3) as in the lemma. *Size:* $|Q|^2$ variables, $|Q|^3$ split rules, at most (number of push moves) $\times$ (number of pop moves) nesting rules, $|Q|$ $\epsilon$-rules. The result usually has many useless variables; prune those that generate nothing or are unreachable.

**Construction 4: auditing determinism.** For each state $q$, each input $a \in \Sigma$ and each stack symbol $x \in \Gamma$, count how many of the four cells $\delta(q,a,x)$, $\delta(q,a,\epsilon)$, $\delta(q,\epsilon,x)$, $\delta(q,\epsilon,\epsilon)$ are nonempty. More than one anywhere means nondeterminism (even if no two arrows carry the same label); zero means a missing move, to be sent to a trap state.

## Run it

> [!lab] Labs for this lecture
> There is no dedicated L07 vault lab; use these. [Open the CNF converter lab](../../labs/cnf-converter.html) to produce the CNF grammar that slide 44 starts from (its "Binary Palindromes (L7 Slides 13–43)" preset is this lecture's grammar). [Open the CFL pumping game](../../labs/pumping-game-cfl.html) to see why $\{ww\}$, recognized by no PDA at all, differs from $\{ww^R\}$.
> Companion app: [Pushdown automata](https://computation-theory-app.vercel.app/learn?topic=pda-intro) · [Lab: Run a pushdown automaton](https://computation-theory-app.vercel.app/learn?topic=pda-lab) · [Lab: Derive with a grammar](https://computation-theory-app.vercel.app/learn?topic=cfg-lab) · [Context-free languages](https://computation-theory-app.vercel.app/learn?topic=context-free). All vault labs: [[Lab Hub]].

1. **Try** the palindrome preset in the CNF converter. **Predict** whether the first stage changes anything (yes: $S$ appears on the right of $W \to SZ$ and $X \to SA$, so a fresh $S_0$ is added; the slide grammar is not strict CNF). **Check**, and notice that $S_0 \to \epsilon$ survives because $\epsilon$ is a palindrome.
2. **Try** the slide 11 NPDA for $\{ww^R\}$ in the app's PDA lab on `0110` and `0011`. **Predict** accept, reject. Then merge $q_1$ and $q_2$ into one state and **predict** that `0011` is now accepted (push 0, pop 0, push 1, pop 1). **Check.**
3. **Try** slide 44's PDA for Practice problem 7.2's grammar on `aabb`, by hand or with the animated figure above. **Predict** how many $\epsilon$-moves happen before the first input symbol is read (5: push `$`, push $S_0$, pop $S_0$/push $C$, push $A$, replace $A$ by $a$). **Check.**

## Worked examples

**Worked example 1: parsing `010111010` with a stack (slides 13 to 43).** Grammar: $S \to 0 \mid 1 \mid \epsilon \mid ZW \mid AX$, $Z \to 0$, $A \to 1$, $W \to SZ$, $X \to SA$ (palindromes: $ZW \Rightarrow 0S0$, $AX \Rightarrow 1S1$). Stack shown top-left, `$` at the bottom; "match" pops a terminal against the input.

| Step | Move | Read so far | Stack |
|---|---|---|---|
| 0 | push `$`, push $S$ | | $S\$$ |
| 1 | $S \to ZW$, $Z \to 0$, match | 0 | $W\$$ |
| 2 | $W \to SZ$, $S \to AX$, $A \to 1$, match | 01 | $XZ\$$ |
| 3 | $X \to SA$, $S \to ZW$, $Z \to 0$, match | 010 | $WAZ\$$ |
| 4 | $W \to SZ$, $S \to AX$, $A \to 1$, match | 0101 | $XZAZ\$$ |
| 5 | $X \to SA$, $S \to 1$, match | 01011 | $AZAZ\$$ |
| 6 | $A \to 1$, match; $Z \to 0$, match | 0101110 | $AZ\$$ |
| 7 | $A \to 1$, match; $Z \to 0$, match | 010111010 | $\$$ |
| 8 | pop `$` into $q_{\text{accept}}$ | 010111010 | empty: **accept** |

At every row, "read so far" followed by the stack (minus `$`) is a sentential form of the leftmost derivation; e.g. row 3 gives $010\,WAZ$, and indeed $S \Rightarrow^*_{\text{lm}} 010WAZ$. The PDA's only nondeterminism is which rule to apply; the run above is the one branch that guesses right.

**Worked example 2: auditing slide 5's "deterministic" PDA.** The slide's machine for equal numbers of 0s and 1s counts the excess with `*` symbols above `$`. In state $q_2$ (excess of 0s) it has `0, ε → *`, `1, * → ε`, and `ε, $ → ε` (return to the start when the count reaches zero). Take $q = q_2$, $a = 0$, $x = \$$: both $\delta(q_2, 0, \epsilon)$ and $\delta(q_2, \epsilon, \$)$ are nonempty, which violates Definition 2.39. This configuration really occurs: on input `010`, after `01` the machine sits in $q_2$ with only `$` on the stack and the next symbol `0`. Repair: in a state that has an $\epsilon$-input move popping `$`, every reading move must name a specific stack symbol (no `a, ε → y` moves); Practice problem 7.1 builds a strictly deterministic machine.

**Worked example 3: the marked palindromes are deterministic.** Slide 10's DPDA for $\{w\#w^R\}$, completed with a trap state for missing moves:
- `01#10`: push `0`, push `1`; on `#` switch to $q_2$; pop `1` on `1`, pop `0` on `0`; top is `$`, so $\epsilon, \$ \to \epsilon$ into $q_3$: **accept**.
- `01#01`: after `#` the top is `1` but the input is `0`; no move applies (trap): **reject**.
- `#`: push `$`, switch on `#`, pop `$`: **accept** ($w = \epsilon$).
Check the cells: in $q_2$ with top `$` only $\delta(q_2, \epsilon, \$)$ is defined, and with top `0` only $\delta(q_2, 0, 0)$; there is never a choice. Remove the `#` and the switch must become a guess (slide 11).

## Practice problems

**Problem 7.1 (easy).** Build a DPDA that satisfies Definition 2.39 strictly for $L = \{w \in \{0,1\}^* : \#_0(w) = \#_1(w)\}$.

> [!example]- Solution
> Keep `$` at the bottom forever and store the excess with symbols `0` or `1` above it. States $q_s$ (start), $q_{\text{eq}}$ (accept), $q_{\text{pos}}$, $q_{\text{neg}}$, helpers $h_0, h_1$; $\Gamma = \{\$, 0, 1\}$.
> - $q_s \xrightarrow{\epsilon,\epsilon \to \$} q_{\text{eq}}$.
> - $q_{\text{eq}}$ (top is `$`): $0, \$ \to \$$ into $h_0$; $1, \$ \to \$$ into $h_1$. Helpers: $h_0 \xrightarrow{\epsilon,\epsilon \to 0} q_{\text{pos}}$, $h_1 \xrightarrow{\epsilon,\epsilon \to 1} q_{\text{neg}}$.
> - $q_{\text{pos}}$: $0, 0 \to 0$ into $h_0$ (one more excess 0); $1, 0 \to \epsilon$ stay; $\epsilon, \$ \to \$$ into $q_{\text{eq}}$.
> - $q_{\text{neg}}$: $1, 1 \to 1$ into $h_1$; $0, 1 \to \epsilon$ stay; $\epsilon, \$ \to \$$ into $q_{\text{eq}}$.
> Audit: $q_{\text{eq}}$ has only $(0, \$)$ and $(1, \$)$; in $q_{\text{pos}}$ the top `0` enables only $(0,0)$ and $(1,0)$, the top `$` enables only $(\epsilon, \$)$; helpers have one $\epsilon,\epsilon$ move. Unreachable combinations (e.g. top `1` in $q_{\text{pos}}$) go to a trap. The invariant "stack $= c^k\$$ where $c$ is the majority symbol and $k = |\#_0 - \#_1|$" proves correctness; the machine is in $q_{\text{eq}}$ after reading all input iff $k = 0$.

**Problem 7.2 (medium).** For the CNF grammar $S_0 \to AC \mid AB \mid \epsilon$, $S \to AC \mid AB$, $C \to SB$, $A \to a$, $B \to b$ (it generates $\{a^nb^n : n \ge 0\}$): (a) build slide 44's PDA, including the $\epsilon$-rule fix; (b) give an accepting configuration sequence for `aabb`.

> [!example]- Solution
> (a) $\Gamma = \{S_0, S, A, B, C, a, b, \$\}$. Setup: $q_{\text{start}} \xrightarrow{\epsilon,\epsilon \to \$} q_{\text{init}} \xrightarrow{\epsilon,\epsilon \to S_0} q_{\text{loop}}$. Binary rules through auxiliary states $q_1, \dots, q_5$: $S_0 \to AC$ ($\epsilon, S_0 \to C$ then $\epsilon,\epsilon \to A$), $S_0 \to AB$, $S \to AC$, $S \to AB$, $C \to SB$ ($\epsilon, C \to B$ then $\epsilon,\epsilon \to S$). Loops on $q_{\text{loop}}$: $\epsilon, S_0 \to \epsilon$; $\epsilon, A \to a$; $\epsilon, B \to b$; $a, a \to \epsilon$; $b, b \to \epsilon$. Accept: $q_{\text{loop}} \xrightarrow{\epsilon,\ \$ \to \epsilon} q_{\text{accept}}$.
> (b) Leftmost derivation $S_0 \Rightarrow AC \Rightarrow aC \Rightarrow aSB \Rightarrow aABB \Rightarrow aaBB \Rightarrow aabB \Rightarrow aabb$. Configurations (state, unread, stack): $(q_{\text{start}}, aabb, \epsilon) \vdash (q_{\text{init}}, aabb, \$) \vdash (q_{\text{loop}}, aabb, S_0\$) \vdash (q_1, aabb, C\$) \vdash (q_{\text{loop}}, aabb, AC\$) \vdash (q_{\text{loop}}, aabb, aC\$) \vdash (q_{\text{loop}}, abb, C\$) \vdash (q_5, abb, B\$) \vdash (q_{\text{loop}}, abb, SB\$) \vdash (q_4, abb, BB\$) \vdash (q_{\text{loop}}, abb, ABB\$) \vdash (q_{\text{loop}}, abb, aBB\$) \vdash (q_{\text{loop}}, bb, BB\$) \vdash (q_{\text{loop}}, bb, bB\$) \vdash (q_{\text{loop}}, b, B\$) \vdash (q_{\text{loop}}, b, b\$) \vdash (q_{\text{loop}}, \epsilon, \$) \vdash (q_{\text{accept}}, \epsilon, \epsilon)$.

**Problem 7.3 (medium).** $P'$ has states $p$ (start), $q$ (accept), $\Gamma = \{X\}$, and moves: $(p, X) \in \delta(p, 0, \epsilon)$; $(q, \epsilon) \in \delta(p, 1, X)$; $(q, \epsilon) \in \delta(q, 1, X)$. It has a single accept state and every move pushes or pops exactly one symbol, but it does not empty its stack before accepting. (a) Apply Lemma 2.27's grammar construction. (b) Simplify, identify the language the grammar generates, and compare it with $L(P')$.

> [!example]- Solution
> (a) Variables $A_{pp}, A_{pq}, A_{qp}, A_{qq}$; start $A_{pq}$. Nesting rules pair the only push ($p \to p$ reading 0, so the inner run starts at $r = p$) with each pop ($s = p$ or $s = q$, ending at $q$ reading 1): $A_{pq} \to 0A_{pp}1 \mid 0A_{pq}1$. Split rules: $A_{xy} \to A_{xz}A_{zy}$ for all $x, y, z \in \{p, q\}$ (8 rules). Base: $A_{pp} \to \epsilon$, $A_{qq} \to \epsilon$.
> (b) Every rule for $A_{qp}$ has $A_{qp}$ on its right side, so $A_{qp}$ generates nothing; delete it. Then $A_{pp}$ and $A_{qq}$ generate only $\epsilon$ (rules $A_{pp} \to A_{pp}A_{pp} \mid \epsilon$). Substituting, $A_{pq} \to 01 \mid 0A_{pq}1$, plus the useless $A_{pq} \to A_{pp}A_{pq} \mid A_{pq}A_{qq}$. So the grammar generates $\{0^n1^n : n \ge 1\}$, exactly the inputs that take $P'$ from $(p, \text{empty})$ to $(q, \text{empty})$; $\epsilon$ is excluded because $p \neq q$. By final state, however, $P'$ accepts $\{0^n1^m : 1 \le m \le n\}$ (for example `001`, ending in $q$ with one $X$ left), which is exactly why the normalization in Construction 2 requires emptying the stack before accepting.

**Problem 7.4 (medium-hard).** Give a PDA an initial stack symbol $Z_0$ and say it accepts $w$ **by empty stack** if some branch reads all of $w$ and empties the stack: $N(M) = \{w : (q_0, w, Z_0) \vdash^* (q, \epsilon, \epsilon) \text{ for some } q\}$. Prove: $L$ is recognized by some PDA by final state (Sipser's definition) iff $L = N(M')$ for some PDA $M'$.

> [!example]- Solution
> ($\Rightarrow$) From $M = (Q, \Sigma, \Gamma, \delta, q_0, F)$ build $M'$ with $Z_0 = \$ \notin \Gamma$, all moves of $M$, a new state $q_c$, moves $q \xrightarrow{\epsilon,\epsilon \to \epsilon} q_c$ for each $q \in F$, and loops $\epsilon, x \to \epsilon$ on $q_c$ for every $x \in \Gamma \cup \{\$\}$. $M$'s moves never pop `$`, so they run exactly as in $M$ above it. The stack can empty only in $q_c$, which reads no input, so $M'$ empties its stack with all of $w$ read iff some branch of $M$ reads all of $w$ and is in $F$. So $N(M') = L(M)$.
> ($\Leftarrow$) From $M'$ build $M$: $q_{\text{start}} \xrightarrow{\epsilon,\epsilon \to \$} q_{\text{push}} \xrightarrow{\epsilon,\epsilon \to Z_0} q_0'$, all moves of $M'$, and $q \xrightarrow{\epsilon,\ \$ \to \epsilon} q_{\text{acc}}$ for every state $q$ of $M'$, with $F = \{q_{\text{acc}}\}$. `$` is exposed exactly when $M'$ has emptied its own stack; $q_{\text{acc}}$ reads nothing more. So $L(M) = N(M')$.
> *Caution:* for **deterministic** PDAs the two modes differ; empty-stack DPDAs accept only prefix-free languages (once the stack is empty the machine cannot continue), so $\{0, 00\}$ is a DCFL that no DPDA accepts by empty stack.

**Problem 7.5 (exam-hard).** (a) Prove that DCFLs are not closed under union. (b) Prove $\text{DCFL} \neq \text{CFL}$ using only closure properties and Lecture 6.

> [!example]- Solution
> (a) $D_1 = \{a^ib^ic^k\}$ and $D_2 = \{a^ib^jc^j\}$ are DCFLs (the blocks come in a fixed order, so a DPDA knows when to push and when to pop; for $D_2$ it skips the $a$'s, pushes $b$'s and pops them against $c$'s). If DCFLs were closed under union, then since they are closed under complement (Theorem 2.42), $D_1 \cap D_2 = \overline{\overline{D_1} \cup \overline{D_2}}$ would be a DCFL, hence a CFL. But $D_1 \cap D_2 = \{a^ib^ic^i\}$ is not even context-free. So $\overline{D_1} \cup \overline{D_2}$ is a union of two DCFLs that is not a DCFL.
> (b) If every CFL were a DCFL, CFLs would be closed under complement (Theorem 2.42), and with closure under union, also under intersection by De Morgan. That contradicts $\{a^ib^ic^j\} \cap \{a^ib^jc^j\} = \{a^ib^ic^i\}$ (L06 slide 16). So $\text{DCFL} \subsetneq \text{CFL}$. (This shows some CFL, e.g. the union in part (a), is not deterministic; showing that the specific language $\{ww^R\}$ is not deterministic needs a finer argument.)

## Self-check

1. True or false: just as every NFA has an equivalent DFA, every PDA has an equivalent DPDA.

> [!question]- Answer
> False. $\text{DCFL} \subsetneq \text{CFL}$; $\{ww^R\}$ has a PDA but no DPDA.

2. In the CFG-to-PDA construction, in what order are $B$ and $C$ pushed for $A \to BC$?

> [!question]- Answer
> $C$ first, then $B$, so that $B$, the leftmost symbol, is on top and is expanded or matched first.

3. In the PDA normalization for Lemma 2.27, how is a move $p \xrightarrow{a,\ \epsilon \to \epsilon} q$ that neither pushes nor pops replaced?

> [!question]- Answer
> By $p \xrightarrow{a,\ \epsilon \to d} r \xrightarrow{\epsilon,\ d \to \epsilon} q$ through a new state $r$ with a dummy symbol $d$, so every move changes the height by exactly one.

4. What does the variable $A_{pq}$ generate?

> [!question]- Answer
> Exactly the strings that take $P'$ from state $p$ with an empty stack to state $q$ with an empty stack (Claims 2.30 and 2.31).

5. True or false: if $P'$ has $n$ states, Lemma 2.27's grammar has $n^2$ variables.

> [!question]- Answer
> True: one $A_{pq}$ per ordered pair of states.

6. Which is true of DCFLs: (A) closed under union and complement, (B) closed under intersection but not complement, (C) closed under complement but not union, (D) closed under neither?

> [!question]- Answer
> (C). Complement yes (Theorem 2.42), union no (Practice problem 7.5).

## Exam traps

> [!trap] "For $A \to BC$, pop $A$, push $B$, then push $C$."
> That leaves $C$ on top and parses the right side backwards. Push right-to-left: $C$, then $B$.

> [!trap] "In Lemma 2.27's rule $A_{pq} \to aA_{rs}b$, $a$ and $b$ are input symbols."
> They range over $\Sigma_\epsilon$: pushes and pops often read nothing (pushing `$`, or the two halves of a split move). Slide 47's "$a, b \in \Sigma$" is a slip.

> [!trap] "Two arrows with different labels cannot conflict, so the PDA is deterministic."
> `0, ε → *` and `ε, $ → ε` from the same state conflict when the top is `$` and the next input is `0` (slide 5). Check all four cells for every state, input symbol and stack symbol.

> [!trap] "Merging the push state and the pop state of the $ww^R$ machine is a harmless simplification."
> The merged machine accepts `0011`: it can push and pop at any time, so it recognizes strings that cancel into nested equal pairs, not palindromes (slide 11).

> [!trap] "Empty-stack and final-state acceptance are equivalent, also for DPDAs."
> Equivalent for nondeterministic PDAs (Practice problem 7.4). For DPDAs, empty-stack acceptance captures only prefix-free DCFLs.

> [!trap] "The nesting rules $A_{pq} \to aA_{rs}b$ are enough."
> Without the split rules $A_{pq} \to A_{pr}A_{rq}$ the grammar only covers runs whose stack never empties in the middle and misses inputs like `()()`.

> [!trap] "Slide 44's PDA works for any CNF grammar as drawn."
> If $S \to \epsilon$ is a rule, add the loop $\epsilon, S \to \epsilon$, or the PDA can never accept $\epsilon$ (it cannot remove $S$ to expose `$`).

## Connections

- **Back:** [[L06 CFL Pumping Lemma and Pushdown Automata]] defined PDAs, the `$` marker and acceptance; [[L05 Context-Free Grammars]] supplied CNF, which slide 44 assumes, and leftmost derivations, which the stack stores.
- **Back:** [[Subset Construction]]: determinizing an NFA always works; the failure of the analogous move for PDAs is this lecture's main contrast.
- **Forward:** [[L08 Turing Machines]] (slides 49 to 51): replace the stack by a read/write tape and the machine can loop forever; add a second stack or use a queue instead and you already have a Turing machine ([[PS3 Problem 2 Coaching]], [[PS3 Problem 3 Coaching]]).
- **Forward:** [[L09 Church-Turing Thesis and Decidability]] decides $A_{\text{CFG}}$ and $E_{\text{CFG}}$, freely switching between grammars and PDAs; [[L12 The Computation History Method]] shows $\text{ALL}_{\text{CFG}}$ and hence $\text{EQ}_{\text{CFG}}$ are undecidable, in contrast with Sénizergues's decidable DPDA equivalence.
- **Forward:** [[L13 Time Complexity]]: every CFL is in P (CYK), even though PDAs are nondeterministic.
- **Real world:** production parsers are DPDAs. Knuth's LR(1) = DCFL theorem is why Yacc, Bison and Menhir run in linear time, and why language designers add delimiters (`end`, braces, `;`) that play the role of the `#` in $w\#w^R$.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [43:23](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=2603s) MIT Lecture 4, $\{ww^R\}$ needs nondeterminism: builds a PDA that pushes the first half and guesses where the middle is, and says deterministic PDAs are strictly weaker. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [48:29](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=2909s) MIT Lecture 4, what happens to the stack when a PDA branches: answers a common question by explaining that each branch gets its own copy of the stack and runs independently. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [51:19](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=3079s) MIT Lecture 4, CFG to PDA (Lemma 2.21): frames the PDA as a recognizer that guesses the grammar's substitutions and keeps the intermediate string on the stack. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [57:15](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=3435s) MIT Lecture 4, the trap of rewriting below the top of the stack: shows the naive simulation cheating by editing deep in the stack, then fixes it by expanding only the top symbol and matching terminals against the input. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [1:00:50](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=3650s) MIT Lecture 4, the full construction and its stack trace: lists the four steps of the PDA and replays the stack contents on a sample input. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [1:02:08](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=3728s) MIT Lecture 4, the converse direction (Theorem 2.20): states that every PDA has an equivalent grammar and leaves the proof to the book. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [1:03:34](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=3814s) MIT Lecture 4, every regular language is context-free (Corollary 2.32): uses a poll to point out that an NFA is a PDA that never touches its stack. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])

## Sources

- Oettinger, A. G. (1961). Automatic syntactic analysis and the pushdown store. [link](https://doi.org/10.1090/psapm/012)
- Schützenberger, M. P. (1963). On context-free languages and push-down automata. [link](https://doi.org/10.1016/S0019-9958(63)90306-1)
- Evey, R. J. (1963). Application of pushdown-store machines. [link](https://doi.org/10.1145/1463822.1463848)
- Chomsky, N., and Schützenberger, M. P. (1963). The algebraic theory of context-free languages. [link](https://doi.org/10.1016/S0049-237X(08)72023-8)
- Greibach, S. A. (1965). A new normal-form theorem for context-free phrase structure grammars. [link](https://doi.org/10.1145/321250.321254)
- Knuth, D. E. (1965). On the translation of languages from left to right. [link](https://doi.org/10.1016/S0019-9958(65)90426-2)
- Ginsburg, S., and Greibach, S. A. (1966). Deterministic context free languages. [link](https://doi.org/10.1016/S0019-9958(66)80019-0)
- Sénizergues, G. (2001). L(A)=L(B)? Decidability results from complete formal systems. [link](https://doi.org/10.1016/S0304-3975(00)00285-1)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §2.2 and §2.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[CFG-PDA Equivalence]]
- [[Pushdown Automata]]
- [[Context-Free Grammars]]
- [[Chomsky Normal Form]]
- [[Nondeterministic Finite Automata]]
- [[Turing Machine Variants]]
- [[L06 CFL Pumping Lemma and Pushdown Automata]]
- [[L08 Turing Machines]]
- [[PS3 Problem 2 Coaching]]
- [[Course Map]]
- [[Proof Techniques]]
- [[Complexity Class Zoo]]
