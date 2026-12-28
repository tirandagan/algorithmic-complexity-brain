---
type: "lecture"
title: "L04 GNFAs and the Pumping Lemma"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 4
sipser: "1.3 (Lemma 1.60, Definition 1.64, Claim 1.65, Example 1.68), 1.4 (Theorem 1.70)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[GNFA State Elimination]]"
  - "[[Pumping Lemma for Regular Languages]]"
  - "[[Regular Expressions and Kleene's Theorem]]"
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[L03 NFA to DFA and Regular Expressions]]"
  - "[[L05 Context-Free Grammars]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1109/TEC.1960.5221603"
  - "https://doi.org/10.1109/PGEC.1963.263416"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
  - "https://doi.org/10.1016/S0022-0000(76)80034-7"
  - "https://doi.org/10.1007/978-3-540-70583-3_4"
  - "https://doi.org/10.1145/990524.990528"
  - "https://doi.org/10.1090/S0002-9939-1958-0135681-9"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=re-equiv"
  - "https://computation-theory-app.vercel.app/learn?topic=nonregular"
  - "https://computation-theory-app.vercel.app/learn?topic=pl-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=pl-lab"
---

# L04 GNFAs and the Pumping Lemma

**Every DFA can be read back as a regular expression, and every regular language has a loop you can pump.** The first half of the lecture finishes Kleene's theorem: embed the DFA in a *generalized* NFA whose edges carry regular expressions, then rip out states one at a time, rerouting each pair through the bypass label $R_4 \cup R_1R_2^*R_3$, until one edge remains. The second half turns the pigeonhole principle on a $p$-state DFA into the pumping lemma: every accepted string of length at least $p$ hides a loop $y$ in its first $p$ symbols, so $xy^iz$ stays in the language for every $i \ge 0$. Used in contrapositive form, that is our first tool for proving a language is **not** regular.

> [!abstract] At a glance
> - Pipeline DFA $\to$ GNFA $\to$ regular expression (slides 1 and 2); GNFA normal form (slide 5) and formal definition (Definition 1.64, slide 10).
> - The rip rule $\delta'(q_i, q_j) = R_1R_2^*R_3 \cup R_4$, the recursive `CONVERT(G)` (slide 11) and its correctness (Claim 1.65, slide 12); Sipser's 3-state DFA worked in full (slides 6 to 9).
> - DFA $\equiv$ NFA $\equiv$ regular expression (slide 13), with exponential costs in both directions.
> - Limits of DFAs: $\{0^n1^n\}$ needs unbounded memory, yet "equal numbers of 01 and 10" is regular (slide 15): intuition is not proof.
> - Pumping lemma (Theorem 1.70), its quantifier structure, the proof template (slides 18 to 20), and proofs for $\{0^n1^n\}$ (slide 21) and unary primes (slide 23).
> - Sipser: §1.3 (Lemma 1.60, Definition 1.64, Claim 1.65), §1.4 (Theorem 1.70). Builds on: [[L03 NFA to DFA and Regular Expressions]], [[Regular Expressions and Kleene's Theorem]]. Unlocks: [[GNFA State Elimination]], [[Pumping Lemma for Regular Languages]], [[L05 Context-Free Grammars]], [[L06 CFL Pumping Lemma and Pushdown Automata]].

## The story

Both halves of this lecture come from the decade 1956 to 1963, when automata theory went from a curiosity about nerve nets to an engineering discipline.

When **Stephen Kleene** proved that every finite automaton recognizes a regular event ([Kleene 1956](https://doi.org/10.1515/9781400882618-002)), his automaton-to-expression direction was an induction on which intermediate states a path may visit. **Robert McNaughton and Hisao Yamada** ([1960](https://doi.org/10.1109/TEC.1960.5221603)) crystallized it as the recurrence $R_{ij}^{k} = R_{ij}^{k-1} \cup R_{ik}^{k-1}\big(R_{kk}^{k-1}\big)^* R_{kj}^{k-1}$. If that looks familiar, it should: it is the Floyd-Warshall all-pairs shortest-path recurrence, run over regular expressions instead of numbers.

Engineers found the same idea in a different costume. In 1963 **Janusz Brzozowski and Edward McCluskey** ([Brzozowski and McCluskey 1963](https://doi.org/10.1109/PGEC.1963.263416)) borrowed the reduction rules of *signal flow graphs* from electrical engineering: label each transition of a sequential circuit's state diagram with an expression, then eliminate nodes one at a time, folding every path through a node into a single edge. That is **state elimination**, the bypass rule of slide 8. Sipser's textbook later packaged their machine under the name **generalized nondeterministic finite automaton** (GNFA), with the tidy normal form of slide 5.

How big can the resulting expression get? Exponentially big, and unavoidably so: **Ehrenfeucht and Zeiger** ([1976](https://doi.org/10.1016/S0022-0000(76)80034-7)) gave $n$-state DFAs whose shortest equivalent regular expressions have length exponential in $n$, and **Gruber and Holzer** ([2008](https://doi.org/10.1007/978-3-540-70583-3_4)) showed that a lower bound of the form $2^{\Omega(n)}$ holds even over a binary alphabet. The elimination order changes the size (the infographic below shows 27 versus 61 symbols on a 3-state DFA) but never the language.

The pumping argument is just as old. **Rabin and Scott** ([1959](https://doi.org/10.1147/rd.32.0114)) used the pigeonhole-on-states loop to show, for example, that one can decide whether an automaton accepts infinitely many strings by examining only strings of bounded length. **Bar-Hillel, Perles and Shamir** ([1961](https://doi.org/10.1524/stuf.1961.14.14.143)) proved the corresponding iteration theorem for context-free languages, the ancestor of [[L06 CFL Pumping Lemma and Pushdown Automata]]. (Who first attached the word "pumping" to these statements is not settled by our sources; the name became standard in the textbooks that followed.) Finally, the lemma is only a **necessary** condition for regularity. **Jeffrey Jaffe** ([1978](https://doi.org/10.1145/990524.990528)) strengthened it into a pumping condition that is also sufficient, essentially rediscovering the Myhill-Nerode characterization ([Nerode 1958](https://doi.org/10.1090/S0002-9939-1958-0135681-9)) in pumping clothing; see [[Myhill-Nerode and DFA Minimization]].

> [!story] "Must we count?"
> Slide 15 sets a trap for intuition. The language of binary strings with equal numbers of the substrings 01 and 10 *looks* like it needs a counter. The slide's hint: "between consecutive occurrences of 01 there must be a 10!" So the two counts never differ by more than 1, and they are equal exactly when the string begins and ends with the same symbol: $0\Sigma^*0 \cup 1\Sigma^*1 \cup \{\epsilon, 0, 1\}$, a 5-state DFA. (L04 slide 15, Stevens CS 601.) The moral of the lecture follows: "it looks like counting" is not a proof of non-regularity; we need a tool.

## Picture it

![[L04-gnfa-rip-surgery.svg]]
*Notice: the bypass rule is applied to every ordered pair, including self-loops and pairs touching $s$ and $a$; on Sipser's DFA, ripping 3, 2, 1 gives a 27-symbol answer while Sipser's order 1, 2, 3 gives 61 symbols for the same language.*

![[L04-pumping-merry-go-round-anim.svg]]
*Notice: the repeated state appears within the first $p = 4$ steps, so the loop $y$ sits inside the first $p$ symbols ($|xy| \le p$); riding the loop zero or two times lands in the same accept state, and the last frame flips the argument to kill $\{0^n1^n\}$.*

```mermaid
flowchart LR
    A["Adversary: picks p ≥ 1<br/>(you may not choose it)"] --> B["You: pick s ∈ L, |s| ≥ p<br/>(written in terms of p)"]
    B --> C["Adversary: any split s = xyz<br/>with |y| > 0, |xy| ≤ p"]
    C --> D["You: pick i ≥ 0<br/>(may depend on x, y, z)"]
    D --> E{"xy^i z ∉ L for every<br/>legal split?"}
    E -->|yes| F["L is not regular"]
    E -->|no| G["choose a better s, or use<br/>closure / Myhill-Nerode"]
```
*Notice: a non-regularity proof is a winning strategy in this four-move game. You control only $s$ and $i$; the proof must defeat every $p$ and every legal split.*

```mermaid
stateDiagram-v2
    direction LR
    state "start (accept)" as S
    state "0...0 (accept)" as Z0
    state "0...1" as Z1
    state "1...1 (accept)" as O1
    state "1...0" as O0
    [*] --> S
    S --> Z0: 0
    S --> O1: 1
    Z0 --> Z0: 0
    Z0 --> Z1: 1
    Z1 --> Z1: 1
    Z1 --> Z0: 0
    O1 --> O1: 1
    O1 --> O0: 0
    O0 --> O0: 0
    O0 --> O1: 1
    S --> [*]
    Z0 --> [*]
    O1 --> [*]
```
*Notice: slide 15's "counting" language needs only the first symbol and the current last symbol: 5 states, so it is regular, and no pumping argument against it can succeed.*

## Core ideas

> [!definition] Definition 1.64 (Sipser): Generalized nondeterministic finite automaton
> A GNFA is a 5-tuple $G = (Q, \Sigma, \delta, q_{\text{start}}, q_{\text{accept}})$ with
> $$\delta : (Q \setminus \{q_{\text{accept}}\}) \times (Q \setminus \{q_{\text{start}}\}) \to \mathcal{R},$$
> where $\mathcal{R}$ is the set of regular expressions over $\Sigma$ and $q_{\text{accept}} \ne q_{\text{start}}$. Normal form (slide 5): the start state has no incoming and has outgoing edges to every other state; the accept state has no outgoing and has incoming edges from every other state; every other state has an edge to every state except the start, including itself. Missing edges carry $\emptyset$.

> [!definition] GNFA acceptance (Sipser §1.3; slide 10)
> $G$ accepts $w$ if $w = w_1 \cdots w_k$ with each $w_i \in \Sigma^*$ and there are states $q_0 = q_{\text{start}}, q_1, \dots, q_k = q_{\text{accept}}$ with $w_i \in L(\delta(q_{i-1}, q_i))$ for every $i$. Each move reads a whole **block** matching the label.

> [!theorem] Claim 1.65 (Sipser): `CONVERT(G)` is equivalent to $G$
> `CONVERT(G)`: if $|Q| = 2$, return $\delta(q_{\text{start}}, q_{\text{accept}})$. Otherwise pick $q_{\text{rip}} \notin \{q_{\text{start}}, q_{\text{accept}}\}$, let $Q' = Q \setminus \{q_{\text{rip}}\}$, and for every $q_i \in Q' \setminus \{q_{\text{accept}}\}$ and $q_j \in Q' \setminus \{q_{\text{start}}\}$ set
> $$\delta'(q_i, q_j) = (R_1)(R_2)^*(R_3) \cup (R_4),$$
> with $R_1 = \delta(q_i, q_{\text{rip}})$, $R_2 = \delta(q_{\text{rip}}, q_{\text{rip}})$, $R_3 = \delta(q_{\text{rip}}, q_j)$, $R_4 = \delta(q_i, q_j)$; return `CONVERT(G')`. Then $L(\texttt{CONVERT}(G)) = L(G)$. (Slide 11 quantifies over $Q$; Sipser, correctly, quantifies over $Q'$.)
>
> > [!proof]- Proof sketch (induction on $k = |Q|$; slide 12)
> > Base $k = 2$: the only path is the single edge from start to accept. Step: show $L(G') = L(G)$. If $G$ accepts $w$ along $q_{\text{start}}, \dots, q_{\text{accept}}$, either $q_{\text{rip}}$ is not on the path (each edge label $R_4$ is contained in the new label), or it occurs in maximal runs $q_i, q_{\text{rip}}, \dots, q_{\text{rip}}, q_j$ whose blocks match $R_1R_2^{t}R_3 \subseteq \delta'(q_i, q_j)$ (the run cannot start or end at $q_{\text{rip}}$, since it is neither start nor accept); either way $G'$ accepts $w$. Conversely, every edge of $G'$ is either an edge of $G$ or a path through $q_{\text{rip}}$ in $G$, so an accepting path of $G'$ expands into one of $G$. Apply the induction hypothesis to $G'$.

> [!theorem] Lemma 1.60 (Sipser): If a language is regular, it is described by a regular expression
> Take a DFA $M$; add a fresh start state with an $\epsilon$-edge to $M$'s start and a fresh accept state with $\epsilon$-edges from every accept state of $M$; merge parallel edges into unions; fill missing edges with $\emptyset$. This GNFA recognizes $L(M)$, and `CONVERT` returns an equivalent expression. With Lemma 1.55 this completes **Theorem 1.54 (Kleene)**: DFA $\equiv$ NFA $\equiv$ regular expression.

> [!theorem] Theorem 1.70 (Sipser): The pumping lemma for regular languages
> If $A$ is regular, there is a number $p \ge 1$ (the pumping length) such that every $s \in A$ with $|s| \ge p$ can be divided as $s = xyz$ with
> 1. $xy^iz \in A$ for every $i \ge 0$,
> 2. $|y| > 0$, and
> 3. $|xy| \le p$.
>
> > [!proof]- Proof sketch (pigeonhole; slides 16 and 17)
> > Let a DFA with $p$ states recognize $A$, and let $r_0, r_1, \dots, r_n$ be its run on $s = s_1 \cdots s_n \in A$, $n \ge p$. The first $p + 1$ states $r_0, \dots, r_p$ live in a set of size $p$, so $r_j = r_l$ for some $0 \le j < l \le p$. Put $x = s_1 \cdots s_j$, $y = s_{j+1} \cdots s_l$, $z = s_{l+1} \cdots s_n$. Then $|y| = l - j > 0$ and $|xy| = l \le p$. Since $\Delta(q_0, x) = r_j$, $\Delta(r_j, y) = r_j$ and $\Delta(r_j, z) = r_n \in F$, induction on $i$ gives $\Delta(q_0, xy^iz) = r_n \in F$ for every $i \ge 0$.

> [!definition] The contrapositive you actually use (slides 19 and 20)
> $A$ is **not** regular if: for every $p \ge 1$ there is some $s \in A$ with $|s| \ge p$ such that for **every** split $s = xyz$ with $|y| > 0$ and $|xy| \le p$, there is some $i \ge 0$ with $xy^iz \notin A$. In symbols, the lemma is $\exists p\, \forall s\, \exists x,y,z\, \forall i$ and its negation is $\forall p\, \exists s\, \forall x,y,z\, \exists i$.

> [!theorem] Slide 21: $\{0^n1^n : n \ge 0\}$ is not regular
> Assume a pumping length $p$. Take $s = 0^p1^p$. Any legal split has $|xy| \le p$, so $y = 0^k$ with $k \ge 1$. Then $xz, xy^2z, xy^3z, \dots$ all have unequal numbers of 0s and 1s, so they are not in the language. Contradiction.

> [!theorem] Slide 23: $\{0^n : n \text{ is prime}\}$ is not regular
> Take a prime $m \ge \max(p, 2)$ and $s = 0^m$; any split has $|y| = k$ with $1 \le k \le p$. Pump with $i = m + 1$: $|xy^{m+1}z| = m + mk = m(1 + k)$, a product of two integers $\ge 2$, hence not prime. ($i = 2$ need not work: $m + k$ can be prime.)

> [!warning] The pumping lemma is necessary, not sufficient
> Some non-regular languages satisfy all three conditions (Practice problem 4.5). To prove a language **is** regular, build a DFA, NFA or regular expression, or use closure properties. For an exact test use [[Myhill-Nerode and DFA Minimization]].

## Constructions step by step

**Construction 1: DFA to GNFA (slide 6).**
1. Add $q_{\text{start}}$ with $q_{\text{start}} \xrightarrow{\epsilon}$ (old start).
2. Add $q_{\text{accept}}$ with (each old accept state) $\xrightarrow{\epsilon} q_{\text{accept}}$; old accept states become ordinary.
3. Replace parallel edges $p \xrightarrow{a} q$, $p \xrightarrow{b} q$ by one edge $a \cup b$.
4. Every pair in $(Q \setminus \{q_{\text{accept}}\}) \times (Q \setminus \{q_{\text{start}}\})$ without an edge gets $\emptyset$.
- *Size:* $n + 2$ states, labels of length $O(|\Sigma|)$. Correct because the GNFA's accepting paths are exactly the DFA's accepting runs with an $\epsilon$ at each end.

**Construction 2: one rip (slides 7, 8, 11).**
1. Choose $q_{\text{rip}}$. A good heuristic: the state with the fewest non-$\emptyset$ in-edges times out-edges.
2. For **every** ordered pair $(q_i, q_j)$ of survivors (with $q_i \ne q_{\text{accept}}$, $q_j \ne q_{\text{start}}$, and $q_i = q_j$ allowed), replace $R_4$ by $R_1R_2^*R_3 \cup R_4$.
3. Simplify: $\emptyset \cup R = R$, $R\emptyset = \emptyset R = \emptyset$, $\emptyset^* = \epsilon$, $\epsilon R = R$. If $R_1 = \emptyset$ or $R_3 = \emptyset$ the label stays $R_4$.
- *Cost:* a rip touches $O(n^2)$ pairs; label length can roughly quadruple per rip, so the final expression may have length $2^{O(n)}$, and some DFAs force $2^{\Omega(n)}$.

**Construction 3: the non-regularity proof template (slide 20).**
1. Assume $A$ is regular; let $p$ be its pumping length (arbitrary, unknown).
2. Choose $s \in A$ with $|s| \ge p$, written in terms of $p$. Check both conditions for **every** $p \ge 1$.
3. Let $s = xyz$ be an **arbitrary** split with $|y| > 0$ and $|xy| \le p$; use $|xy| \le p$ to pin down what $y$ can be.
4. Exhibit $i \ge 0$ (often $0$ or $2$) with $xy^iz \notin A$, covering every case of the split.
5. Conclude that $A$ is not regular.
- *Shortcut:* if $A \cap R$ is a known non-regular language for some regular $R$, then $A$ is not regular, because regular languages are closed under intersection (L02). Example: $\{w : \#_0(w) = \#_1(w)\} \cap 0^*1^* = \{0^n1^n\}$.

## Run it

> [!lab] Labs for this lecture
> - [Open the GNFA elimination lab](../../labs/gnfa-elimination.html): pick an elimination order on four preset DFAs, watch every updated pair in a table, compare regular-expression lengths across orders, and test strings against both the DFA and the final expression.
> - [Open the pumping game](../../labs/pumping-game-regular.html): play the four-move game against an adversary that always picks the hardest legal split, on $\{0^n1^n\}$, $\{0^i1^j : i > j\}$, unary primes, equal 0s and 1s, and the regular "equal 01 and 10" language.
> - Companion app: [Equivalence with finite automata](https://computation-theory-app.vercel.app/learn?topic=re-equiv), [Nonregular languages](https://computation-theory-app.vercel.app/learn?topic=nonregular), [The pumping lemma](https://computation-theory-app.vercel.app/learn?topic=pl-intro), [Lab: Pump a string](https://computation-theory-app.vercel.app/learn?topic=pl-lab). All labs: [[Lab Hub]].

1. **Try** the GNFA lab's "Sipser 3-state DFA" preset, ripping states 1, 2, 3 in that order, then Reset and rip 3, 2, 1. **Predict** whether the two final expressions describe the same language and which is shorter. **Check**: the lab reports 61 symbols for 1, 2, 3 and 27 for 3, 2, 1, and the string tester agrees with the DFA on both.
2. **Try** the "L04 Practice 4.1" preset and rip $q_2$ first. **Predict** how many pairs change (only $(q_1, q_0)$, because $q_2$ has one non-$\emptyset$ in-edge and one out-edge) and the final length. **Check**: 15 symbols, tied for the best of the six orders (every order that does not leave $q_2$ for last gives 15); ripping $q_1$ first and then $q_0$ gives 30.
3. **Try** the pumping game on $\{w : \#_0(w) = \#_1(w)\}$ with the suggested string $(01)^p$, then with $0^p1^p$. **Predict** who wins each time. **Check**: with $(01)^p$ the adversary picks $y = 01$ and survives every $i$; with $0^p1^p$ the adversary must put $y$ inside the 0s and you win with $i = 2$ (or $i = 0$).

## Worked examples

**Worked example 1: Sipser's 3-state DFA, ripped in the order 3, 2, 1.** DFA: $1 \xrightarrow{a} 2$, $1 \xrightarrow{b} 3$, $2 \xrightarrow{a} 1$, $2 \xrightarrow{b} 2$, $3 \xrightarrow{a} 2$, $3 \xrightarrow{b} 1$; start 1; accept $\{2, 3\}$. GNFA: add $s \xrightarrow{\epsilon} 1$, $2 \xrightarrow{\epsilon} a$, $3 \xrightarrow{\epsilon} a$.
- **Rip 3** ($R_2 = \emptyset$, so $R_2^* = \epsilon$). Only state 1 has an edge into 3 (label $b$); 3 goes to 1 ($b$), 2 ($a$), $a$ ($\epsilon$). New labels: $(1,1) = bb$; $(1,2) = ba \cup a$; $(1,a) = b$.
- **Rip 2** ($R_2 = b$). In-edge from 1 ($a \cup ba$); out-edges to 1 ($a$) and $a$ ($\epsilon$). New labels: $(1,1) = bb \cup (a \cup ba)b^*a$; $(1, a) = b \cup (a \cup ba)b^*$.
- **Rip 1** ($R_2 = bb \cup (a \cup ba)b^*a$). In-edge from $s$ ($\epsilon$), out-edge to $a$. Answer:
$$(bb \cup (a \cup ba)b^*a)^*\,(b \cup (a \cup ba)b^*).$$
Reading it back: the starred part lists the ways to leave state 1 and return (via 3 by $bb$, or via 2 by $(a \cup ba)b^*a$); the tail lists the ways to leave 1 and stop in an accept state. Sipser's order 1, 2, 3 gives $(a(aa \cup b)^*ab \cup b)((ba \cup a)(aa \cup b)^*ab \cup bb)^*((ba \cup a)(aa \cup b)^* \cup \epsilon) \cup a(aa \cup b)^*$ (slide 9), the same language in more than twice the length.

**Worked example 2: pumping down on $L = \{0^i1^j : i > j\}$ (slide 22).** Assume pumping length $p$; take $s = 0^{p+1}1^p \in L$, $|s| = 2p + 1 \ge p$. Any legal split has $y = 0^k$, $1 \le k \le p$. Pumping **up** never helps (more 0s keep $i > j$), but $i = 0$ gives $xz = 0^{p+1-k}1^p$ with $p + 1 - k \le p$, so the 0s no longer outnumber the 1s and $xz \notin L$. Contradiction, so $L$ is not regular. The choice $s = 0^p1^p$ would have been illegal: it is not in $L$.

**Worked example 3: when pumping cannot work, intersect.** Let $L = \{w \in \{0,1\}^* : \#_0(w) = \#_1(w)\}$. If $L$ were regular, so would be $L \cap L(0^*1^*) = \{0^n1^n\}$, contradicting slide 21. One line, no case analysis. (A direct pumping proof also works with $s = 0^p1^p$, but not with $s = (01)^p$: see experiment 3.)

## Practice problems

**Problem 4.1 (easy).** Convert the DFA with states $q_0$ (start), $q_1$ (accept), $q_2$ and transitions $q_0 \xrightarrow{0} q_0$, $q_0 \xrightarrow{1} q_1$, $q_1 \xrightarrow{0} q_2$, $q_1 \xrightarrow{1} q_1$, $q_2 \xrightarrow{0} q_0$, $q_2 \xrightarrow{1} q_2$ into a regular expression by state elimination.

> [!example]- Solution
> GNFA: $s \xrightarrow{\epsilon} q_0$, $q_1 \xrightarrow{\epsilon} a$, plus the six DFA edges; all else $\emptyset$.
> Rip $q_2$ (one in-edge $q_1 \xrightarrow{0}$, self-loop $1$, one out-edge $\xrightarrow{0} q_0$): only $(q_1, q_0)$ changes, to $01^*0$.
> Rip $q_0$ (in-edges from $s$ with $\epsilon$ and from $q_1$ with $01^*0$; self-loop $0$; out-edge to $q_1$ with $1$): $(s, q_1) = 0^*1$ and $(q_1, q_1) = 1 \cup 01^*00^*1$.
> Rip $q_1$: $(s, a) = 0^*1(1 \cup 01^*00^*1)^*$.
> Check: `1`, `011`, `1001`, `101001` are accepted by both; `0`, `10`, `101` are rejected by both.

**Problem 4.2 (medium).** Prove that $L = \{a^nb^mc^{n+m} : n, m \ge 1\}$ is not regular.

> [!example]- Solution
> Assume pumping length $p$. Take $s = a^pbc^{p+1} \in L$ ($n = p$, $m = 1$), $|s| = 2p + 2 \ge p$. Since $|xy| \le p$ and the first $p$ symbols are $a$'s, $y = a^k$ with $k \ge 1$. Then $xy^2z = a^{p+k}bc^{p+1}$, and $(p + k) + 1 \ne p + 1$, so $xy^2z \notin L$. Contradiction.

**Problem 4.3 (medium-hard).** Let $E_= = \{w \in \{a,b\}^* : \#_a(w) = \#_b(w)\}$. (a) Why does $s = (ab)^p$ fail in a direct pumping proof? (b) Prove $E_=$ non-regular using closure under intersection. (c) Prove it with Myhill-Nerode instead.

> [!example]- Solution
> (a) For $p \ge 2$ the adversary may choose $x = \epsilon$, $y = ab$, $z = (ab)^{p-1}$; every $xy^iz = (ab)^{p-1+i}$ is balanced, so no $i$ wins.
> (b) $E_= \cap L(a^*b^*) = \{a^nb^n : n \ge 0\}$. If $E_=$ were regular, so would this be (intersection closure), but the slide 21 argument with $s = a^pb^p$ shows it is not.
> (c) Deliberately not written out: the Myhill-Nerode argument for $E_=$ is, symbol for symbol, the one PS2 Problem 3(e) asks you to give for $\{0^n1^n\}$ (Stevens Graduate Student Code of Academic Integrity). Find an infinite family of pairwise distinguishable prefixes, name a separating suffix for each pair, and invoke the theorem; hints are in [[PS2 Problem 3 Coaching]], and Problem 4.5(b) below shows the technique on a different language.

**Problem 4.4 (hard).** Prove that $SQ = \{a^{n^2} : n \ge 1\}$ is not regular.

> [!example]- Solution
> Assume pumping length $p$; take $s = a^{p^2}$. Any legal split has $|y| = k$ with $1 \le k \le p$. Then $|xy^2z| = p^2 + k$ and $p^2 < p^2 + k \le p^2 + p < (p+1)^2$. No perfect square lies strictly between consecutive squares, so $xy^2z \notin SQ$. (Compare slide 23: gaps between primes can be small, which is why that proof needs $i = m + 1$; gaps between squares grow, so $i = 2$ suffices.)

**Problem 4.5 (exam-hard).** Let $L = \{c^ma^nb^n : m \ge 1, n \ge 0\} \cup \{a^jb^k : j, k \ge 0\}$ over $\{a, b, c\}$. (a) Show that $L$ satisfies the pumping lemma with $p = 1$. (b) Show that $L$ is not regular.

> [!example]- Solution
> (a) Let $s \in L$, $|s| \ge 1$. If $s = c^ma^nb^n$ ($m \ge 1$), take $x = \epsilon$, $y = c$: for $i \ge 1$ we get $c^{m-1+i}a^nb^n \in L$; for $i = 0$ we get $c^{m-1}a^nb^n$, which is in the first part if $m \ge 2$ and equals $a^nb^n$, in the second part, if $m = 1$. If $s = a^jb^k$, take $y$ = its first symbol ($a$ if $j \ge 1$, else $b$); every pump stays of the form $a^{j'}b^{k'}$. All three conditions hold.
> (b) *Myhill-Nerode:* for $m \ne n$, the suffix $b^m$ puts $ca^mb^m \in L$ but $ca^nb^m \notin L$ (it starts with $c$ and has unequal counts), so the prefixes $ca^0, ca^1, \dots$ are pairwise distinguishable: infinitely many classes. *Closure:* $L \cap L(ca^*b^*) = \{ca^nb^n\}$; if a DFA $M$ recognized it, then $M$ started in $\delta(q_0, c)$ would recognize $\{a^nb^n\}$, which is not regular. Moral: a "buffer" like $c^+$ can absorb every pump, so use Myhill-Nerode or strip the buffer with closure properties.

## Self-check

**Q1.** What is the domain of a GNFA's $\delta$: $Q \times Q$, $(Q \setminus \{q_{\text{start}}\}) \times (Q \setminus \{q_{\text{accept}}\})$, $(Q \setminus \{q_{\text{accept}}\}) \times (Q \setminus \{q_{\text{start}}\})$, or $Q \times \Sigma_\epsilon$?
> [!question]- Answer
> $(Q \setminus \{q_{\text{accept}}\}) \times (Q \setminus \{q_{\text{start}}\})$: nothing leaves the accept state and nothing enters the start state.

**Q2.** True or false: the elimination order never changes the language of the final expression but can change its length a lot.
> [!question]- Answer
> True. Claim 1.65 holds for any choice of $q_{\text{rip}}$; on Sipser's DFA the lengths range from 27 to 64 symbols.

**Q3.** Why is "equal numbers of 01 and 10" regular?
> [!question]- Answer
> Occurrences of 01 and 10 alternate, so the counts differ by at most 1 and are equal iff the string has length at most 1 or starts and ends with the same symbol: $0\Sigma^*0 \cup 1\Sigma^*1 \cup \{\epsilon, 0, 1\}$, a 5-state DFA.

**Q4.** True or false: if $A$ satisfies the three pumping conditions, $A$ is regular.
> [!question]- Answer
> False. Practice problem 4.5 is a non-regular language that pumps with $p = 1$.

**Q5.** With $s = 0^{p+1}1^p$ for $\{0^i1^j : i > j\}$, which $i$ guarantees a contradiction: 1, 2, 0, or $p$?
> [!question]- Answer
> $i = 0$. Pumping up only adds 0s; deleting $y = 0^k$ leaves at most $p$ zeros against $p$ ones.

**Q6.** In the primes proof, why not simply use $i = 2$?
> [!question]- Answer
> $m + k$ may be prime (for example $m = 5$, $k = 2$ gives 7). $i = m + 1$ forces length $m(1 + k)$, which is composite.

## Exam traps

> [!trap] "Let $p = 3$" or "let $x = 0^{p-1}$, $y = 0$, $z = 1^p$."
> You choose neither $p$ nor the split. Fix an arbitrary $p$ and handle **every** split with $|y| > 0$ and $|xy| \le p$. You choose only $s$ and $i$.

> [!trap] "Pumping means $i = 2$."
> Condition 1 holds for all $i \ge 0$. For $\{0^i1^j : i > j\}$ with $s = 0^{p+1}1^p$, $i = 0$ (deleting $y$) is the only winning move.

> [!trap] "This language pumps, so it is regular."
> The lemma is necessary, not sufficient. Prove regularity by construction or closure; prove non-regularity by pumping, closure or Myhill-Nerode.

> [!trap] "When ripping $q_{\text{rip}}$, update $(q_i, q_j)$ and you are done."
> Update every ordered pair, including $(q_j, q_i)$ and self-loops $(q_i, q_i)$ that route through $q_{\text{rip}}$, and the pairs involving $q_{\text{start}}$ and $q_{\text{accept}}$.

> [!trap] "Any string of length $p$ will do."
> Check $s \in A$ and $|s| \ge p$ for every $p \ge 1$. $0^p1^p \notin \{0^i1^j : i > j\}$, and strings like $0^{p-1}1^{p-1}$ can be too short.

> [!trap] "It looks like counting, so it is not regular."
> Slide 15's 01/10 language is regular, and so is $\{w : \#_0(w) \equiv \#_1(w) \pmod{100}\}$. Ask whether the information to remember is bounded.

## Connections

- Backward: [[L03 NFA to DFA and Regular Expressions]] proved Lemma 1.55; this lecture proves Lemma 1.60 and closes [[Regular Expressions and Kleene's Theorem]].
- Backward: [[L01 Introduction and Deterministic Finite Automata]] supplies $\Delta$ and the identity $\Delta(q, uv) = \Delta(\Delta(q, u), v)$ that powers the pumping proof; the 20-state tennis DFA can be fed to state elimination too.
- Backward: [[L02 Regular Operations and NFAs]] gives closure under intersection, the shortcut in Construction 3.
- Forward: [[Myhill-Nerode and DFA Minimization]] (PS2) is the exact characterization; see [[PS2 Problem 3 Coaching]] for the guided route.
- Forward: [[L05 Context-Free Grammars]] generates $\{0^n1^n\}$ and balanced strings, the languages this lecture proved non-regular; [[L06 CFL Pumping Lemma and Pushdown Automata]] pumps two pieces in lockstep to show $\{0^n1^n2^n\}$ is not even context-free.
- Forward: [[L09 Church-Turing Thesis and Decidability]] decides $E_{\mathrm{DFA}}$ and related problems; the same pigeonhole bound gives one decider (a $p$-state DFA that accepts anything accepts a string shorter than $p$), while [[L11 The Recursion Theorem]] shows that "does this TM recognize a regular language?" is undecidable.
- Real world: state elimination over the Kleene-algebra semiring is the engine behind path-expression dataflow analysis in compilers, and the regular/non-regular boundary is why nested data (HTML, JSON, balanced parentheses) cannot be parsed by a true regular expression.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [06:42](https://www.youtube.com/watch?v=KAySmSEGc9U&t=402s) MIT Lecture 3, the GNFA: introduces generalized NFAs whose arrows carry regular expressions and which read a whole matching chunk of input in one move. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [17:59](https://www.youtube.com/watch?v=KAySmSEGc9U&t=1079s) MIT Lecture 3, ripping out a state: reduces a k-state GNFA to k-1 states by removing one state and repairing the label of every remaining pair with R1 R2* R3 ∪ R4. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [27:40](https://www.youtube.com/watch?v=KAySmSEGc9U&t=1660s) MIT Lecture 3, from DFA to GNFA: explains why converting GNFAs is enough, since a DFA becomes a GNFA once you add a new start and accept state and fill missing arrows with the empty-language label. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [39:23](https://www.youtube.com/watch?v=KAySmSEGc9U&t=2363s) MIT Lecture 3, the pumping lemma: presents it as a property every regular language has, then states the three conditions on the split s = xyz. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [45:31](https://www.youtube.com/watch?v=KAySmSEGc9U&t=2731s) MIT Lecture 3, proof of the pumping lemma: feeds a long string through a p-state DFA, whose path must revisit a state, and the loop between visits is the piece y that can be repeated or removed. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [50:37](https://www.youtube.com/watch?v=KAySmSEGc9U&t=3037s) MIT Lecture 3, {0^k 1^k} is not regular: proves it by contradiction with s = 0^p 1^p, showing every legal split pumps out of the language. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [58:15](https://www.youtube.com/watch?v=KAySmSEGc9U&t=3495s) MIT Lecture 3, closure properties as a shortcut: intersects the equal-0s-and-1s language with 0*1* to get {0^k 1^k}, so it cannot be regular, without a new pumping argument. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])
- [32:42](https://www.youtube.com/watch?v=KAySmSEGc9U&t=1962s) MIT Lecture 3, "I couldn't find a DFA" is not a proof: contrasts equal numbers of 0s and 1s (not regular) with equal numbers of 01 and 10 substrings, which looks like counting but is regular. ([[Sipser 18404 Lecture 03 - Regular Pumping Lemma Finite Automata to Regular Expressions CFG|transcript]])

## Sources

- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. *Automata Studies*. [link](https://doi.org/10.1515/9781400882618-002)
- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- Nerode, A. (1958). Linear automaton transformations. [link](https://doi.org/10.1090/S0002-9939-1958-0135681-9)
- McNaughton, R., and Yamada, H. (1960). Regular expressions and state graphs for automata. [link](https://doi.org/10.1109/TEC.1960.5221603)
- Bar-Hillel, Y., Perles, M., and Shamir, E. (1961). On formal properties of simple phrase structure grammars. [link](https://doi.org/10.1524/stuf.1961.14.14.143)
- Brzozowski, J. A., and McCluskey, E. J. (1963). Signal flow graph techniques for sequential circuit state diagrams. [link](https://doi.org/10.1109/PGEC.1963.263416)
- Ehrenfeucht, A., and Zeiger, H. P. (1976). Complexity measures for regular expressions. *JCSS* 12(2). [link](https://doi.org/10.1016/S0022-0000(76)80034-7)
- Jaffe, J. M. (1978). A necessary and sufficient pumping lemma for regular languages. *SIGACT News* 10(2). [link](https://doi.org/10.1145/990524.990528)
- Gruber, H., and Holzer, M. (2008). Finite automata, digraph connectivity, and regular expression size. ICALP 2008. [link](https://doi.org/10.1007/978-3-540-70583-3_4)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §1.3 and §1.4. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[GNFA State Elimination]]
- [[Pumping Lemma for Regular Languages]]
- [[Regular Expressions and Kleene's Theorem]]
- [[Myhill-Nerode and DFA Minimization]]
- [[Regular Operations and Closure Properties]]
- [[L03 NFA to DFA and Regular Expressions]]
- [[L05 Context-Free Grammars]]
- [[L06 CFL Pumping Lemma and Pushdown Automata]]
- [[PS2 Problem 3 Coaching]]
- [[Proof Techniques]]
- [[Midterm Review]]
- [[Misconception Catalog]]
- [[Lab Hub]]
