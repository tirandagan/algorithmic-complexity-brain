---
type: "lecture"
title: "L05 Context-Free Grammars"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 5
sipser: "2.1, 7.2 (Theorem 7.16, CYK)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Context-Free Grammars]]"
  - "[[Chomsky Normal Form]]"
  - "[[L04 GNFAs and the Pumping Lemma]]"
  - "[[L06 CFL Pumping Lemma and Pushdown Automata]]"
  - "[[L07 PDA and CFG Equivalence]]"
  - "[[Course Map]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Panini/"
  - "https://doi.org/10.1109/TIT.1956.1056813"
  - "https://doi.org/10.1016/S0019-9958(59)90362-6"
  - "https://doi.org/10.1145/367236.367262"
  - "https://doi.org/10.1145/366193.366201"
  - "https://doi.org/10.1145/355588.365140"
  - "https://doi.org/10.1145/321127.321132"
  - "https://doi.org/10.1145/321138.321145"
  - "https://doi.org/10.1145/368959.368993"
  - "https://doi.org/10.1145/321356.321364"
  - "https://hdl.handle.net/2142/74304"
  - "https://doi.org/10.1016/S0019-9958(67)80007-X"
  - "https://doi.org/10.1016/S0022-0000(75)80046-8"
  - "https://amturing.acm.org/award_winners/backus_0703524.cfm"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=context-free"
  - "https://computation-theory-app.vercel.app/learn?topic=cfg-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=cfg-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=cnf-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=cyk-lab"
---

# L05 Context-Free Grammars

A context-free grammar generates strings by rewriting one variable at a time, and the record of those rewrites is a **parse tree**: the structure, not just the string, is the output. Grammars can express nesting ($0^n1^n$, balanced parentheses, arithmetic) that no finite automaton can, and every regular language is context-free. The price of that power is **ambiguity** (one string, two trees, two meanings), and the cure for messy rules is **Chomsky normal form**, whose binary trees make every derivation of a length-$n$ string exactly $2n-1$ steps long and make $O(n^3)$ parsing (CYK) possible.

> [!abstract] At a glance
> - Grammar as a 4-tuple $(V, \Sigma, R, S)$; yields $\Rightarrow$, derives $\Rightarrow^*$, the language $L(G)$; parse trees and leftmost derivations.
> - Ambiguity: two parse trees for one string; precedence stratification (`EXPR`/`TERM`/`FACTOR`) removes it for arithmetic; some languages are **inherently** ambiguous, and ambiguity is undecidable.
> - Every regular language is context-free: one variable per DFA state (slide 23).
> - Chomsky normal form and the 4-step conversion (START, DEL-$\epsilon$, UNIT, BIN/TERM), plus the CYK payoff (beyond the slides; Sipser Theorem 7.16).
> - Sipser: §2.1 (Definitions 2.2, 2.7, 2.8; Theorem 2.9), §7.2 (Theorem 7.16).
> - Builds on: [[L04 GNFAs and the Pumping Lemma]], [[Regular Expressions and Kleene's Theorem]], [[Deterministic Finite Automata]]. Unlocks: [[L06 CFL Pumping Lemma and Pushdown Automata]], [[L07 PDA and CFG Equivalence]], [[Chomsky Normal Form]].

## The story

Grammars are older than computers by more than two thousand years. The Sanskrit grammarian **Pāṇini** (the slides place him before the 4th century BCE) described Sanskrit with a compact system of nearly 4,000 rewrite rules, complete with recursion and auxiliary marker symbols ([MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Panini/)). Modern formal language theory rediscovered the generative viewpoint in the 1950s from two directions at once.

The first was linguistics. In September 1956 a young MIT linguist, **Noam Chomsky**, published "Three models for the description of language" ([Chomsky 1956](https://doi.org/10.1109/TIT.1956.1056813)). The fashionable view, inspired by Shannon, was that English could be modelled as a finite-state Markov source. Chomsky showed that nested constructions such as "if $S_1$, then $S_2$" and "either $S_3$, or $S_4$" can be embedded inside each other without bound, which no finite-state device can track, and he introduced phrase-structure grammars as a strictly stronger level. In 1959 he codified the four-level hierarchy of the lecture's slides 3 to 6 and showed that context-free grammars can be put into what we now call **Chomsky normal form** ([Chomsky 1959](https://doi.org/10.1016/S0019-9958(59)90362-6)).

The second was programming languages. At the June 1959 UNESCO conference in Paris, **John Backus** ([ACM Turing Award 1977](https://amturing.acm.org/award_winners/backus_0703524.cfm)) presented a formal metalanguage for the international algebraic language that became ALGOL. **Peter Naur** refined the notation (`::=`, `|`, angle brackets) when he edited the *Report on the Algorithmic Language ALGOL 60* ([Naur 1960](https://doi.org/10.1145/367236.367262); [Revised Report 1963](https://doi.org/10.1145/366193.366201)). **Donald Knuth** later argued in a short letter that it should be called Backus-Naur Form, not "Backus Normal Form", since it is not a normal form in the mathematical sense ([Knuth 1964](https://doi.org/10.1145/355588.365140)). In 1962 **Seymour Ginsburg and H. Gordon Rice** proved that ALGOL-style definitions generate exactly Chomsky's context-free languages ([Ginsburg and Rice 1962](https://doi.org/10.1145/321127.321132)): linguistics and compiler design had built the same object.

Ambiguity became a practical worry immediately. The classic example is the "dangling else": in `if a then if b then s else t`, which `if` owns the `else`? The 1963 Revised ALGOL 60 Report sidesteps it by requiring the statement after `then` to be unconditional. Could a tool simply detect ambiguous grammars? In 1962 **David Cantor** and **Robert Floyd** independently proved that it cannot: ambiguity of a CFG is undecidable ([Cantor 1962](https://doi.org/10.1145/321138.321145); [Floyd 1962](https://doi.org/10.1145/368959.368993)). **Rohit Parikh** showed that some languages, like the slide-22 example $\{0^i1^j2^k : i = j \text{ or } j = k\}$, are inherently ambiguous: every grammar for them is ambiguous ([Parikh 1966](https://doi.org/10.1145/321356.321364)).

Normal form turned out to be the key to parsing. Between 1965 and 1970 **Tadao Kasami** ([1965 report](https://hdl.handle.net/2142/74304)), **Daniel Younger** ([1967](https://doi.org/10.1016/S0019-9958(67)80007-X)) and **John Cocke** independently found the $O(n^3)$ dynamic program now called CYK. In 1975 **Leslie Valiant** reduced general CFG recognition to Boolean matrix multiplication, beating cubic time ([Valiant 1975](https://doi.org/10.1016/S0022-0000(75)80046-8)).

> [!story] Syntax is the easy half
> After deriving "the flower likes a girl" from the English-fragment grammar, the instructor's slide warns: "Grammar is about getting the syntax right. Getting the semantics right for human languages is an ongoing struggle! ….but we can do it for computer languages!" (L05 slides, Stevens CS 601.) A grammar happily generates grammatical nonsense; it is the *parse tree*, not the string, that a compiler turns into meaning, which is why ambiguity matters.

## Picture it

![[L05-ambiguity-and-cnf.svg]]
*Notice: the ambiguous grammar gives $a + b \times c$ two trees with different values (14 versus 20 at $a,b,c = 2,3,4$); stratifying into `EXPR`/`TERM`/`FACTOR` forces `+` above `×`; and a CNF tree for a length-$n$ string always has $n-1$ binary nodes plus $n$ terminal edges.*

![[L05-cyk-table-anim.svg]]
*Notice: CYK fills the table by increasing span length; $S$ lands in the top cell $T[1,5]$ through two different split points, which is a certificate that `baaba` is derived ambiguously.*

```mermaid
flowchart LR
    G["Any CFG G"] --> S1["1. START: new S0, rule S0 → S"]
    S1 --> S2["2. DEL: drop A → ε (A ≠ S0), add copies without nullable A"]
    S2 --> S3["3. UNIT: drop A → B, add A → u for every B → u"]
    S3 --> S4["4. BIN + TERM: split long RHS, U_a → a"]
    S4 --> C["CNF: A → BC, A → a, S0 → ε"]
```
*Notice: each step removes one kind of violation and never re-creates an earlier kind; that ordering is the whole proof of Theorem 2.9.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q0: 1
    q0 --> q1: 0
    q1 --> q0: 1
    q1 --> q2: 0
    q2 --> q0: 1
    q2 --> q3: 0
    q3 --> q3: 0, 1
    q3 --> [*]
```
*Notice: slide 23 reads the grammar straight off this DFA for "contains 000": $Q_0 \to 1Q_0 \mid 0Q_1$, $Q_1 \to 1Q_0 \mid 0Q_2$, $Q_2 \to 1Q_0 \mid 0Q_3$, $Q_3 \to 1Q_3 \mid 0Q_3 \mid \epsilon$. One rule per arrow, one $\epsilon$-rule per accept state.*

```mermaid
flowchart TD
    E1["EXPR"] --> E2["EXPR"]
    E1 --> P["+"]
    E1 --> T1["TERM"]
    E2 --> T2["TERM"] --> F1["FACTOR"] --> A["a"]
    T1 --> T3["TERM"]
    T1 --> X["×"]
    T1 --> F3["FACTOR"] --> C["c"]
    T3 --> F2["FACTOR"] --> B["b"]
```
*Notice: in the stratified grammar `×` can only appear under a `TERM`, so $b \times c$ is grouped first; the only parse tree of $a + b \times c$ means $a + (b \times c)$.*

## Core ideas

> [!definition] Definition 2.2 (Sipser): Context-free grammar
> A CFG is a 4-tuple $G = (V, \Sigma, R, S)$ where $V$ is a finite set of **variables**, $\Sigma$ is a finite set of **terminals** disjoint from $V$, $R$ is a finite set of **rules** $A \to w$ with $A \in V$ and $w \in (V \cup \Sigma)^*$, and $S \in V$ is the **start variable**. By convention the start variable is the left side of the first rule listed.

> [!definition] Yields, derives, language (Sipser §2.1)
> If $u, v, w \in (V \cup \Sigma)^*$ and $A \to w \in R$, then $uAv \Rightarrow uwv$ ("$uAv$ yields $uwv$"). $u \Rightarrow^* v$ ("$u$ derives $v$") if $u = v$ or $u \Rightarrow u_1 \Rightarrow \cdots \Rightarrow u_k \Rightarrow v$. So $\Rightarrow^*$ is the **reflexive**-transitive closure of $\Rightarrow$ (slide 15 says "transitive closure"; zero steps are allowed). $L(G) = \{w \in \Sigma^* : S \Rightarrow^* w\}$, and a language is **context-free** if some CFG generates it.

> [!definition] Parse tree and leftmost derivation (Sipser §2.1)
> A **parse tree** for $w$ is an ordered tree with root $S$, internal nodes labelled by variables whose children spell the right side of a rule (a single $\epsilon$ leaf for $A \to \epsilon$), and leaves reading $w$ left to right (slide 11's "pre-order traversal of leaves"; any standard traversal visits the leaves in the same order). A derivation is **leftmost** if every step rewrites the leftmost variable. Parse trees and leftmost derivations are in one-to-one correspondence.

> [!definition] Definition 2.7 (Sipser): Ambiguity
> $w$ is derived **ambiguously** in $G$ if it has two or more different leftmost derivations (equivalently, two or more parse trees). $G$ is **ambiguous** if it generates some string ambiguously. A context-free language is **inherently ambiguous** if every grammar for it is ambiguous; slide 22's example is $\{0^i1^j2^k : i = j \text{ or } j = k\}$ (Parikh 1966).

> [!theorem] Theorem (Sipser Problem 5.21; Cantor 1962, Floyd 1962): Ambiguity is undecidable
> $\text{AMBIG}_{\text{CFG}} = \{\langle G\rangle : G \text{ is an ambiguous CFG}\}$ is undecidable. Deciding whether a context-free language has an unambiguous grammar is also undecidable (slide 22 previews both).
>
> > [!proof]- Proof sketch
> > Reduce **from** the Post Correspondence Problem **to** $\text{AMBIG}_{\text{CFG}}$: from dominoes $(t_1, b_1), \dots, (t_k, b_k)$ build $S \to T \mid B$, $T \to t_i T a_i \mid t_i a_i$, $B \to b_i B a_i \mid b_i a_i$ with fresh index symbols $a_i$. Each of $T$ and $B$ alone is unambiguous (the index suffix spells the domino sequence), so the grammar is ambiguous iff some index sequence makes the top and bottom strings equal, i.e. iff the PCP instance has a match. Details in [[Post Correspondence Problem]] and [[L12 The Computation History Method]].

> [!theorem] Theorem (slide 23; Sipser Corollary 2.32): Every regular language is context-free
> If $M = (Q, \Sigma, \delta, q_0, F)$ is a DFA, the grammar with a variable $R_q$ per state, rules $R_q \to aR_{\delta(q,a)}$ for every $q, a$, rules $R_q \to \epsilon$ for $q \in F$, and start $R_{q_0}$ generates $L(M)$.
>
> > [!proof]- Proof sketch
> > By induction on $|w|$: $R_q \Rightarrow^* wR_r$ iff $\Delta(q, w) = r$, and every sentential form has exactly one variable, at its right end. A derivation of a terminal string must end with some $R_r \to \epsilon$, $r \in F$. So $R_{q_0} \Rightarrow^* w$ iff $\Delta(q_0, w) \in F$. (Sipser gets the same result as Corollary 2.32 from "every DFA is a PDA" plus Theorem 2.20.) Grammars of this right-linear shape generate exactly the regular languages.

> [!definition] Definition 2.8 (Sipser): Chomsky normal form
> $G$ is in CNF if every rule has the form $A \to BC$ with $B, C \in V \setminus \{S\}$, or $A \to a$ with $a \in \Sigma$, or $S \to \epsilon$ for the start variable only. So the start variable never appears on a right side, and $\epsilon$ appears only in $S \to \epsilon$.

> [!theorem] Theorem 2.9 (Sipser; "Theorem 2.10" on slide 26; Chomsky 1959): CNF conversion
> Every context-free language is generated by a CFG in Chomsky normal form.
>
> > [!proof]- Proof sketch
> > Apply four language-preserving steps in order (details in [[#Constructions step by step]]). START: add $S_0 \to S$, so the start variable is never on a right side. DEL: remove each $A \to \epsilon$ ($A \neq S_0$) and add every copy of each rule with some occurrences of $A$ deleted; add $S_0 \to \epsilon$ iff $S$ was nullable. UNIT: remove each $A \to B$ and add $A \to u$ for every $B \to u$, never re-adding a removed unit rule. BIN/TERM: replace $A \to u_1 \cdots u_k$ ($k \ge 3$) by a chain $A \to u_1C_1$, $C_1 \to u_2C_2$, …, $C_{k-2} \to u_{k-1}u_k$, and replace each terminal $a$ in a length-2 right side by a new $U_a$ with $U_a \to a$. No step re-creates a violation removed earlier, so the result is in CNF.

> [!theorem] Proposition (Sipser Chapter 2 problems; lecture slide 30): CNF derivations have length $2n-1$
> If $G$ is in CNF and $w \in L(G)$ with $|w| = n \ge 1$, then every derivation of $w$ has exactly $2n - 1$ steps, and every parse tree has $n-1$ binary nodes and $n$ terminal nodes.
>
> > [!proof]- Proof sketch
> > Strong induction on $n$. For $n = 1$ the only possibility is one step $A \to a$, because $A \to BC$ yields length $\ge 2$ ($B, C$ are not the start variable, so neither derives $\epsilon$). For $n \ge 2$ the first step is $A \to BC$ with $B \Rightarrow^* w_1$, $C \Rightarrow^* w_2$, $|w_1|, |w_2| \ge 1$; total $1 + (2|w_1| - 1) + (2|w_2| - 1) = 2n - 1$. Full proof: Practice problem 5.5.

> [!theorem] Theorem 7.16 (Sipser): CYK; every CFL is in P
> For a CNF grammar $G$ and $w$ of length $n$, membership $w \in L(G)$ is decidable in $O(|R|\, n^3)$ time and $O(|V|\, n^2)$ space. Hence every context-free language is in [[The Class P]].
>
> > [!proof]- Proof sketch
> > Let $T[i,j] = \{A : A \Rightarrow^* w_i \cdots w_j\}$. Base: $T[i,i] = \{A : A \to w_i \in R\}$. Step: $A \in T[i,j]$ iff some rule $A \to BC$ and split $i \le k < j$ have $B \in T[i,k]$ and $C \in T[k+1,j]$, because in CNF a span of length $\ge 2$ must be produced by a binary rule whose two children derive nonempty pieces. Accept iff $S \in T[1,n]$ (and handle $w = \epsilon$ by checking $S \to \epsilon$). $\Theta(n^2)$ cells, $O(n)$ splits each, $|R|$ rules per split.

## Constructions step by step

**Construction 1: DFA to right-linear CFG (slide 23).**
1. One variable $R_q$ per state; start variable $R_{q_0}$.
2. For each transition $\delta(q, a) = r$ add $R_q \to aR_r$.
3. For each $q \in F$ add $R_q \to \epsilon$.
4. *Why it works:* each sentential form $wR_q$ records "read $w$, now in state $q$".
5. *Size:* $|V| = |Q|$, $|R| = |Q||\Sigma| + |F|$.

**Construction 2: CFG to CNF (Theorem 2.9).**
1. **START.** New $S_0$, rule $S_0 \to S$.
2. **DEL.** Compute the nullable set $N = \{A : A \Rightarrow^* \epsilon\}$ by fixed point (start with $A \to \epsilon$; add $A$ if some rule $A \to X_1 \cdots X_m$ has all $X_i \in N$). Delete all $\epsilon$-rules; for each rule add every version that drops a subset of nullable occurrences (keep the right side nonempty). Add $S_0 \to \epsilon$ iff $S \in N$.
3. **UNIT.** Compute unit-reachability $A \Rightarrow^*_{\text{unit}} B$ (a graph search). For each such pair and each non-unit rule $B \to u$, add $A \to u$. Delete all unit rules (self-loops $A \to A$ simply vanish).
4. **BIN.** Replace $A \to u_1 u_2 \cdots u_k$ ($k \ge 3$) by $A \to u_1C_1, C_1 \to u_2C_2, \dots, C_{k-2} \to u_{k-1}u_k$ with fresh $C_i$.
5. **TERM.** In every length-2 right side replace terminal $a$ by $U_a$ and add $U_a \to a$.
6. *Why the order matters:* DEL can create unit rules ($A \to BC$ with $B$ nullable gives $A \to C$), so UNIT must come after DEL; UNIT never creates $\epsilon$-rules because only $S_0$ has one and $S_0$ is never on a right side.
7. *Size (a PhD subtlety):* doing DEL before BIN can blow up exponentially: $S \to A_1 \cdots A_k$ with every $A_i$ nullable yields $2^k - 1$ rules. Binarizing **first** keeps every right side at length $\le 2$, so DEL adds at most 3 versions per rule and the final grammar has size $O(|G|^2)$ (the UNIT step dominates). Sipser runs DEL first because correctness does not need small size.

**Construction 3: CYK (Sipser Theorem 7.16; not on the slides).**
1. If $w = \epsilon$, accept iff $S \to \epsilon \in R$.
2. For $i = 1..n$: $T[i,i] = \{A : A \to w_i\}$.
3. For $\ell = 2..n$, for $i = 1..n-\ell+1$, $j = i+\ell-1$, for $k = i..j-1$, for each $A \to BC$: if $B \in T[i,k]$ and $C \in T[k+1,j]$, add $A$ to $T[i,j]$ (store the backpointer $(k, B, C)$).
4. Accept iff $S \in T[1,n]$; follow backpointers to build a parse tree. Two different backpointers for the same variable reachable from the root certify ambiguity.
5. *Time:* $O(|R|\, n^3)$; *space:* $O(|V|\, n^2)$.

**Construction 4: removing ambiguity by stratification (slides 18 to 19).** One variable per precedence level, lowest precedence at the top: `EXPR → EXPR + TERM | TERM`, `TERM → TERM × FACTOR | FACTOR`, `FACTOR → (EXPR) | a | b | c`. Left recursion (`EXPR + TERM`, not `TERM + EXPR`) makes the operators left-associative; parentheses reset to the top level.

## Run it

> [!lab] CNF converter and CYK verifier
> [Open the CNF converter lab](../../labs/cnf-converter.html): load a grammar, step through the five stages (new start, $\epsilon$-rules, unit rules, long rules, terminals in binary rules) with every violation highlighted, then run CYK on the final grammar and cross-check it against the original grammar on all short strings.
> Companion app: [Context-free languages](https://computation-theory-app.vercel.app/learn?topic=context-free) · [Context-free grammars](https://computation-theory-app.vercel.app/learn?topic=cfg-intro) · [Lab: Derive with a grammar](https://computation-theory-app.vercel.app/learn?topic=cfg-lab) · [Chomsky normal form](https://computation-theory-app.vercel.app/learn?topic=cnf-intro) · [Lab: CYK parsing](https://computation-theory-app.vercel.app/learn?topic=cyk-lab). All vault labs: [[Lab Hub]].

1. **Try** the "Lecture 5 (Slides 27–30): Even 0s" preset ($X \to YXY \mid Y \mid \epsilon$, $Y \to 00 \mid \epsilon$). **Predict** whether the final grammar keeps a rule $S_0 \to \epsilon$ (yes: $X$ is nullable, so $\epsilon$ is in the language). **Check** after the $\epsilon$ stage.
2. **Try** the Sipser preset ($S \to ASA \mid aB$, $A \to B \mid S$, $B \to b \mid \epsilon$). **Predict** whether $S_0 \to \epsilon$ appears (no: every rule for $S$ contains a terminal or the non-nullable $S$) and which new unit rule the $\epsilon$ stage can create (only $S \to S$, from deleting both $A$'s in $ASA$; it is useless and gone after the unit stage). **Check.**
3. **Try** CYK on `0000` and `000` in the Lecture 5 preset. **Predict** the verdicts (accept, reject) and the number of derivation steps for `0000` ($2 \cdot 4 - 1 = 7$). **Check** that the parse tree has 3 binary nodes and 4 terminal nodes.

## Worked examples

**Worked example 1: the slide 27 to 30 conversion, done carefully.** Start: $X \to YXY \mid Y \mid \epsilon$, $Y \to 00 \mid \epsilon$. The language is $(00)^*$.
1. START: $S \to X$ (the slides name the new start $S$).
2. Remove $Y \to \epsilon$: from $X \to YXY$ add $XY$, $YX$, and $X$; from $X \to Y$ we would get $X \to \epsilon$, already present. The slides silently drop $X \to X$, which is harmless (a self-unit rule derives nothing new). Now $X \to YXY \mid Y \mid XY \mid YX \mid \epsilon$, $Y \to 00$.
3. Remove $X \to \epsilon$: from $S \to X$ add $S \to \epsilon$; from $YXY$ add $YY$; from $XY$ and $YX$ add $Y$ (already there). Now $S \to X \mid \epsilon$, $X \to YXY \mid YY \mid Y \mid XY \mid YX$, $Y \to 00$.
4. UNIT: $X \to Y$ becomes $X \to 00$; then $S \to X$ becomes $S \to YXY \mid YY \mid 00 \mid XY \mid YX$.
5. BIN/TERM: $YXY \to YZ_1$ with $Z_1 \to XY$; $00 \to Z_2Z_3$ with $Z_2 \to 0$, $Z_3 \to 0$ (one variable $U_0 \to 0$ would also do).
Result: $S \to YZ_1 \mid YY \mid Z_2Z_3 \mid XY \mid YX \mid \epsilon$; $X \to YZ_1 \mid YY \mid Z_2Z_3 \mid XY \mid YX$; $Y \to Z_2Z_3$; $Z_1 \to XY$; $Z_2 \to 0$; $Z_3 \to 0$. Check: $S$ never appears on a right side, $\epsilon$ only in $S \to \epsilon$, every other rule is binary over variables or a single terminal.

**Worked example 2: ambiguity of $S \to \epsilon \mid SS \mid (S)$ (slide 20).** Two leftmost derivations of `()()()`:
- $S \Rightarrow SS \Rightarrow (S)S \Rightarrow ()S \Rightarrow ()SS \Rightarrow ()(S)S \Rightarrow ()()S \Rightarrow ()()(S) \Rightarrow ()()()$ (root splits as `()` | `()()`).
- $S \Rightarrow SS \Rightarrow SSS \Rightarrow (S)SS \Rightarrow ()SS \Rightarrow ()(S)S \Rightarrow ()()S \Rightarrow ()()(S) \Rightarrow ()()()$ (root splits as `()()` | `()`).
They differ at step 2, so the trees differ. The language is not inherently ambiguous: slide 21's LL(1) grammar $B \to (RB \mid \epsilon$, $R \to (RR \mid )$ generates the same language unambiguously. Read $R$ as "close one currently open parenthesis". For `(())()`: $B \Rightarrow (RB$, then $R \Rightarrow (RR \Rightarrow^* ())$, then $B \Rightarrow (RB \Rightarrow ()B \Rightarrow ()$. With one symbol of lookahead the next rule is forced: `(` means $(RB$ or $(RR$, and `)` means $R \to )$.

**Worked example 3: a right-linear derivation.** In slide 23's grammar for "contains 000", derive `10001`: $Q_0 \Rightarrow 1Q_0 \Rightarrow 10Q_1 \Rightarrow 100Q_2 \Rightarrow 1000Q_3 \Rightarrow 10001Q_3 \Rightarrow 10001$. The variable after each step is the DFA state after the prefix; the final $Q_3 \to \epsilon$ is legal only because $q_3$ accepts.

## Practice problems

**Problem 5.1 (easy).** Give a CFG for $L = \{a^ib^j : i \neq j\}$, prove $L(G) = L$, and prove $G$ is unambiguous.

> [!example]- Solution
> $S \to AC \mid CB$, $A \to aA \mid a$, $B \to bB \mid b$, $C \to aCb \mid \epsilon$. By induction $L(C) = \{a^nb^n : n \ge 0\}$, $L(A) = a^+$, $L(B) = b^+$. So $L(AC) = \{a^{m+n}b^n : m \ge 1\} = \{a^ib^j : i > j\}$ and $L(CB) = \{a^ib^j : i < j\}$; their union is $L$. *Unambiguous:* the two root choices generate disjoint sets ($i > j$ versus $i < j$), so the string fixes the first rule. Under $S \to AC$, $C$ must produce all $j$ $b$'s and hence exactly $a^jb^j$ (applying $C \to aCb$ exactly $j$ times), leaving $A$ to produce $a^{i-j}$, which has one derivation ($A \to aA$ exactly $i-j-1$ times, then $A \to a$). The other case is symmetric. So every string has one parse tree.

**Problem 5.2 (medium).** Let $G$: $S \to \text{if } c \text{ then } S \mid \text{if } c \text{ then } S \text{ else } S \mid a$ over the terminals $\{\text{if}, \text{then}, \text{else}, c, a\}$. (a) Show $G$ is ambiguous. (b) Give an equivalent unambiguous grammar in which every `else` binds to the nearest unmatched `if`.

> [!example]- Solution
> (a) $w = \text{if } c \text{ then if } c \text{ then } a \text{ else } a$ has two leftmost derivations whose first steps differ: $S \Rightarrow \text{if } c \text{ then } S$ (the inner `if` owns the `else`) and $S \Rightarrow \text{if } c \text{ then } S \text{ else } S$ (the outer `if` owns it).
> (b) Split statements into **matched** $M$ (every `if` inside has its `else`) and **unmatched** $U$:
> $S \to M \mid U$; $M \to \text{if } c \text{ then } M \text{ else } M \mid a$; $U \to \text{if } c \text{ then } S \mid \text{if } c \text{ then } M \text{ else } U$.
> Erasing the $M/U$ labels maps every tree of the new grammar to a tree of $G$, so the new language is contained in $L(G)$. Conversely, parse any $w \in L(G)$ by attaching each `else` to the nearest preceding unmatched `if`; that tree never places an unmatched `if` between a `then` and its `else`, so it is a tree of the new grammar. Uniqueness: the region between a `then` and its own `else` must be derived from $M$, so it contains no unmatched `if`; therefore the `else` cannot belong to any `if` other than the nearest unmatched one, and the attachment, hence the tree, is forced.

**Problem 5.3 (medium; the grammar of Sipser Example 2.10).** Convert $S \to ASA \mid aB$, $A \to B \mid S$, $B \to b \mid \epsilon$ to CNF, showing each stage.

> [!example]- Solution
> START: $S_0 \to S$. DEL $B \to \epsilon$: $S \to ASA \mid aB \mid a$, $A \to B \mid S \mid \epsilon$, $B \to b$. DEL $A \to \epsilon$: $S \to ASA \mid SA \mid AS \mid S \mid aB \mid a$, $A \to B \mid S$. $S$ is not nullable, so no $S_0 \to \epsilon$. UNIT: drop $S \to S$; $A \to B$ gives $A \to b$; $A \to S$ and $S_0 \to S$ each receive $ASA \mid SA \mid AS \mid aB \mid a$. BIN/TERM: $C \to SA$, $U \to a$. Final:
> $S_0 \to AC \mid SA \mid AS \mid UB \mid a$; $S \to AC \mid SA \mid AS \mid UB \mid a$; $A \to AC \mid SA \mid AS \mid UB \mid a \mid b$; $B \to b$; $C \to SA$; $U \to a$.
> Compare your stages with Sipser's Example 2.10, which converts this grammar in the text and reaches the same result (with $A_1$ for $C$).

**Problem 5.4 (medium-hard).** Run CYK for $S \to AB \mid BC$, $A \to BA \mid a$, $B \to CC \mid b$, $C \to AB \mid a$ on $w = baaba$. Is $w \in L(G)$? Is it derived ambiguously?

> [!example]- Solution
> $\ell = 1$: $T[1,1] = \{B\}$, $T[2,2] = T[3,3] = T[5,5] = \{A, C\}$, $T[4,4] = \{B\}$.
> $\ell = 2$: $T[1,2] = \{S, A\}$ (from $BA, BC$); $T[2,3] = \{B\}$ (from $CC$); $T[3,4] = \{S, C\}$ (from $AB$); $T[4,5] = \{S, A\}$.
> $\ell = 3$: $T[1,3] = \emptyset$; $T[2,4] = \{B\}$ ($k = 2$: $C \cdot C$); $T[3,5] = \{B\}$ ($k = 4$: $C \cdot C$).
> $\ell = 4$: $T[1,4] = \emptyset$; $T[2,5] = \{S, A, C\}$ ($k = 2$: $A \cdot B$ gives $S$ and $C$; $k = 3$: $B \cdot A$ gives $A$; $k = 4$: $B \cdot A$ and $B \cdot C$ give $A$ and $S$).
> $\ell = 5$: $k = 1$: $B \cdot \{S,A,C\}$ gives $A$ (via $BA$) and $S$ (via $BC$); $k = 2$: $\{S,A\} \cdot B$ gives $S, C$ (via $AB$); $k = 3, 4$ give nothing. $T[1,5] = \{S, A, C\}$, so $w \in L(G)$.
> $S$ enters $T[1,5]$ by two different first rules ($S \to BC$ at $k = 1$, $S \to AB$ at $k = 2$), so there are two parse trees: $S \to B(b)\,C$ with $C \to A(a)\,B$, $B \to C(A(a)B(b))\,C(a)$; and $S \to A(B(b)A(a))\,B$ with $B \to C(A(a)B(b))\,C(a)$. Ambiguous.

**Problem 5.5 (exam-hard).** (a) Prove that in a CNF grammar every derivation of a string of length $n \ge 1$ has exactly $2n - 1$ steps. (b) Show that running DEL before BIN can produce $\Omega(2^k)$ rules from a grammar of size $O(k)$, and that binarizing first gives size $O(|G|^2)$, where $|G|$ is the total length of all rules.

> [!example]- Solution
> (a) Strong induction on $n$, proving it for every variable $A$. $n = 1$: a first step $A \to BC$ would produce length $\ge 2$, since $B, C \neq S$ cannot derive $\epsilon$; so the derivation is the single step $A \to a$. $n \ge 2$: the first step must be $A \to BC$, and the rest splits into independent derivations $B \Rightarrow^* w_1$, $C \Rightarrow^* w_2$ with $|w_1|, |w_2| \ge 1$; by hypothesis the total is $1 + (2|w_1| - 1) + (2|w_2| - 1) = 2n - 1$. (Rewriting order does not matter: the multiset of rules used is that of the parse tree.)
> (b) $G_k$: $S \to A_1A_2 \cdots A_k$, $A_i \to a \mid \epsilon$, size $O(k)$. All $A_i$ are nullable, so DEL adds all $2^k - 1$ nonempty subsequences as rules for $S$. Binarize first: add $S_0 \to S$, replace terminals in long rules by $U_a$, split each rule of length $m \ge 3$ into $m - 2$ binary rules; now $O(|G|)$ variables and rules, each right side of length $\le 2$. DEL then adds at most 3 versions per rule: still $O(|G|)$. UNIT adds, for each of $O(|G|)$ variables $A$, at most one copy of each of $O(|G|)$ non-unit rules: $O(|G|^2)$ rules of length $\le 2$. TERM adds $O(|\Sigma|)$ more.

## Self-check

1. True or false: if a grammar $G$ is ambiguous then $L(G)$ is inherently ambiguous.

> [!question]- Answer
> False. $S \to \epsilon \mid SS \mid (S)$ is ambiguous, but balanced parentheses also have the unambiguous grammar $B \to (RB \mid \epsilon$, $R \to (RR \mid )$.

2. How many derivation steps does a CNF grammar need for a string of length 10?

> [!question]- Answer
> 19, that is $2n - 1$: nine binary rules and ten terminal rules.

3. Which of these is forbidden in CNF with start variable $S_0$: (A) $S_0 \to \epsilon$, (B) $S_0 \to a$, (C) $A \to S_0B$, (D) $A \to BB$?

> [!question]- Answer
> (C). The start variable may never appear on a right side.

4. Why must $\epsilon$-rule elimination come before unit-rule elimination?

> [!question]- Answer
> Deleting a nullable $B$ from $A \to BC$ creates the new unit rule $A \to C$; running UNIT afterwards removes it. UNIT never creates $\epsilon$-rules, so the order is safe.

5. True or false: every right-linear grammar (rules $A \to wB$ or $A \to w$, $w \in \Sigma^*$) generates a regular language.

> [!question]- Answer
> True. Each variable becomes an NFA state and each rule a chain of transitions, so right-linear grammars generate exactly the regular languages.

6. What is the running time of CYK for a fixed CNF grammar, and why does it need CNF?

> [!question]- Answer
> $O(n^3)$: $\Theta(n^2)$ cells times $O(n)$ split points. CNF guarantees that every span of length $\ge 2$ splits into exactly two nonempty spans and that no unit or $\epsilon$ chains hide inside a cell.

## Exam traps

> [!trap] "Two different derivations of $w$ prove ambiguity."
> Two derivations that rewrite variables in a different order can have the same parse tree. Ambiguity needs two different **parse trees**, equivalently two different **leftmost** derivations.

> [!trap] "$S \to 0S1 \mid 01$ generates $\{0^n1^n : n \ge 0\}$."
> It generates $n \ge 1$ only. For $\epsilon$ the base rule must be $S \to \epsilon$.

> [!trap] "A grammar with $S \to \epsilon$ and $W \to SZ$ is in CNF."
> If the start variable appears on any right side, the grammar is not in strict CNF (the L07 palindrome grammar relaxes this). Step 1 adds a fresh $S_0$ precisely to prevent it.

> [!trap] "When removing $A \to \epsilon$ from $S \to AAA$, add $S \to AA$."
> Add every way of deleting a nonempty subset of the occurrences: $S \to AA$ and $S \to A$ (and $S \to \epsilon$ if allowed). With $k$ occurrences that is $2^k - 1$ versions.

> [!trap] "CYK runs on any grammar."
> Standard CYK needs CNF. Earley's algorithm handles arbitrary CFGs in $O(n^3)$.

> [!trap] "$\Rightarrow^*$ is the transitive closure of $\Rightarrow$."
> It is the reflexive-transitive closure: $u \Rightarrow^* u$ in zero steps. Slide 15's wording omits reflexivity.

> [!trap] "If a deleted unit or $\epsilon$-rule reappears, just delete it again."
> Re-adding deleted unit or $\epsilon$-rules can loop forever ($A \to B$, $B \to A$). Track what was removed, or use the nullable-set and unit-reachability formulations.

## Connections

- **Back:** [[L04 GNFAs and the Pumping Lemma]] gave the regular pumping lemma, recapped on slides 31 to 32 to set up the parse-tree version.
- **Back:** [[Deterministic Finite Automata]] and [[Regular Expressions and Kleene's Theorem]]: slide 23 turns any DFA into a grammar, so regular languages sit inside the context-free ones.
- **Forward:** [[L06 CFL Pumping Lemma and Pushdown Automata]] finishes the pumping argument previewed on slides 33 to 36 (a repeated variable on a long root-to-leaf path) and adds closure properties.
- **Forward:** [[L07 PDA and CFG Equivalence]] uses CNF directly: the instructor's CFG-to-PDA construction (slide 44) assumes a CNF grammar.
- **Later:** [[L09 Church-Turing Thesis and Decidability]] decides $A_{\text{CFG}}$ by checking all derivations of $2n - 1$ steps; [[L12 The Computation History Method]] shows $\text{ALL}_{\text{CFG}}$ is undecidable; [[L13 Time Complexity]] uses CYK to put every CFL in P.
- **Real world:** every compiler front end (Yacc/Bison, ANTLR, hand-written recursive descent) starts from a BNF grammar engineered to be unambiguous by precedence stratification; probabilistic CYK is still the exact inference algorithm for constituency parsing in computational linguistics.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [1:00:25](https://www.youtube.com/watch?v=KAySmSEGc9U&t=3625s) MIT Lecture 3, what a context-free grammar is: introduces rules, variables, terminals and the start variable, and explains why the empty string is not a terminal. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [07:46](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=466s) MIT Lecture 4, formal definition, yields and derives: gives the 4-tuple, then defines one-step yields, multi-step derives, derivations, and the language of a grammar. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [12:07](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=727s) MIT Lecture 4, which rule sets count as CFGs: resolves a check-in, ruling out a rule with context on its left side, while a grammar that can never finish a derivation is still legal and has the empty language. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [1:04:22](https://www.youtube.com/watch?v=KAySmSEGc9U&t=3862s) MIT Lecture 3, derivations and parse trees: derives 0011 in G1 while drawing the parse tree beside the intermediate strings, and identifies the language as {0^k 1^k}, context-free but not regular. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [23:06](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=1386s) MIT Lecture 4, ambiguity: shows a second arithmetic grammar with the same language in which a+a×a has two parse trees, and defines ambiguous strings and grammars. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [1:03:44](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=3824s) MIT Lecture 4, every regular language is context-free: answers a check-in by viewing a DFA as a pushdown automaton that never uses its stack, a different route from this note's DFA-to-grammar construction. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [14:31](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=871s) MIT Lecture 4, grammar layers that encode precedence: derives a+a×a in the E, T, F grammar and shows the parse tree puts × below +, which is how the layered grammar fixes precedence. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])
- [13:58](https://www.youtube.com/watch?v=m9eHViDPAJQ&t=838s) MIT Lecture 4, whether a string derives itself: answers a student question with yes, because derives allows zero steps. ([[Sipser 18404 Lecture 04 - Pushdown Automata CFG and PDA|transcript]])

## Sources

- O'Connor, J. J., and Robertson, E. F. MacTutor biography of Pāṇini. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Panini/)
- Chomsky, N. (1956). Three models for the description of language. [link](https://doi.org/10.1109/TIT.1956.1056813)
- Chomsky, N. (1959). On certain formal properties of grammars. [link](https://doi.org/10.1016/S0019-9958(59)90362-6)
- Naur, P. (ed.) (1960). Report on the Algorithmic Language ALGOL 60. [link](https://doi.org/10.1145/367236.367262)
- Naur, P. (ed.) (1963). Revised Report on the Algorithmic Language ALGOL 60. [link](https://doi.org/10.1145/366193.366201)
- Knuth, D. E. (1964). Backus Normal Form vs. Backus Naur Form. [link](https://doi.org/10.1145/355588.365140)
- Ginsburg, S., and Rice, H. G. (1962). Two families of languages related to ALGOL. [link](https://doi.org/10.1145/321127.321132)
- Cantor, D. G. (1962). On the ambiguity problem of Backus systems. [link](https://doi.org/10.1145/321138.321145)
- Floyd, R. W. (1962). On ambiguity in phrase structure languages. [link](https://doi.org/10.1145/368959.368993)
- Parikh, R. J. (1966). On context-free languages. [link](https://doi.org/10.1145/321356.321364)
- Kasami, T. (1965). An efficient recognition and syntax-analysis algorithm for context-free languages. [link](https://hdl.handle.net/2142/74304)
- Younger, D. H. (1967). Recognition and parsing of context-free languages in time $n^3$. [link](https://doi.org/10.1016/S0019-9958(67)80007-X)
- Valiant, L. G. (1975). General context-free recognition in less than cubic time. [link](https://doi.org/10.1016/S0022-0000(75)80046-8)
- ACM (1977). A.M. Turing Award: John Backus. [link](https://amturing.acm.org/award_winners/backus_0703524.cfm)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §2.1 and §7.2. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Context-Free Grammars]]
- [[Chomsky Normal Form]]
- [[Pushdown Automata]]
- [[Pumping Lemma for Context-Free Languages]]
- [[CFG-PDA Equivalence]]
- [[Regular Operations and Closure Properties]]
- [[L06 CFL Pumping Lemma and Pushdown Automata]]
- [[L07 PDA and CFG Equivalence]]
- [[PS3 Problem 1 Coaching]]
- [[Course Map]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
