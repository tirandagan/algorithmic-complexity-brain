---
type: "hub"
title: "Midterm Review"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/hub"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Course Map]]"
  - "[[Proof Techniques]]"
  - "[[Reduction Atlas]]"
  - "[[Misconception Catalog]]"
  - "[[Final Review]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
---

# Midterm Review

The midterm pack covers **Acts I and II**: models of computation (L01 to L08) and computability (L09 to L12). It has three parts: a must-know list with links, a ten-day plan, and a ten-problem mock exam with folded solutions. The midterm is 30% of the grade.

> [!warning] Scope is not confirmed
> The supplied materials do not state the midterm date or its exact lecture range. This pack assumes L01 to L12; check Canvas and drop or add lectures accordingly. The mock problems are original practice problems, not past exam questions.

## Must-know list

Tick each line when you can state it **and** prove or apply it without notes.

### Regular languages (L01 to L04)

- [ ] DFA 5-tuple, acceptance, regular language ([[Deterministic Finite Automata]], [[L01 Introduction and Deterministic Finite Automata]])
- [ ] Product construction for union and intersection; complement by swapping accept states ([[Regular Operations and Closure Properties]])
- [ ] NFA definition with ε-moves; closure under union, concatenation, star by NFA glue ([[Nondeterministic Finite Automata]], [[L02 Regular Operations and NFAs]])
- [ ] Subset construction including ε-closure; the $2^n$ blowup and a language that needs it ([[Subset Construction]], [[L03 NFA to DFA and Regular Expressions]])
- [ ] RE → NFA (inductive), DFA → GNFA → RE (state elimination) ([[Regular Expressions and Kleene's Theorem]], [[GNFA State Elimination]])
- [ ] Pumping lemma statement with the quantifiers in the right order, and the proof that $\{0^n1^n\}$ is not regular ([[Pumping Lemma for Regular Languages]], [[L04 GNFAs and the Pumping Lemma]])
- [ ] Myhill-Nerode: distinguishable strings, minimal DFA (PS2) ([[Myhill-Nerode and DFA Minimization]])

### Context-free languages (L05 to L07)

- [ ] CFG 4-tuple, derivations, parse trees, ambiguity ([[Context-Free Grammars]], [[L05 Context-Free Grammars]])
- [ ] Chomsky normal form conversion in Sipser's order; CYK in $O(n^3)$ ([[Chomsky Normal Form]])
- [ ] PDA 6-tuple; designing PDAs with the stack as a counter or mirror ([[Pushdown Automata]], [[L06 CFL Pumping Lemma and Pushdown Automata]])
- [ ] CFG → PDA and PDA → CFG ($A_{pq}$ variables) ([[CFG-PDA Equivalence]], [[L07 PDA and CFG Equivalence]])
- [ ] CFL pumping lemma and case analysis on where $vxy$ sits ([[Pumping Lemma for Context-Free Languages]])
- [ ] CFLs are closed under union, concatenation, star and intersection with a regular language, not intersection or complement

### Computability (L08 to L12)

- [ ] TM 7-tuple, configurations, deciders versus recognizers ([[Turing Machines]], [[L08 Turing Machines]])
- [ ] Multitape and nondeterministic TMs are equivalent to single-tape TMs; enumerators ([[Turing Machine Variants]])
- [ ] Church-Turing thesis; Hilbert's tenth problem ([[Church-Turing Thesis]], [[L09 Church-Turing Thesis and Decidability]])
- [ ] $A_{DFA}, A_{NFA}, A_{REX}, E_{DFA}, EQ_{DFA}, A_{CFG}, E_{CFG}$ decidable ([[Decidable and Recognizable Languages]])
- [ ] $A_{TM}$ undecidable by diagonalization; DEC = RE ∩ coRE; $\overline{A_{TM}}$ not recognizable ([[Diagonalization and the Halting Problem]])
- [ ] Reductions: $HALT_{TM}, E_{TM}, REGULAR_{TM}, EQ_{TM}$; mapping reducibility and its rules ([[Reducibility]], [[Mapping Reducibility]], [[L10 Undecidability and Reductions]])
- [ ] Recursion theorem, SELF, alternate $A_{TM}$ proof, Rice's theorem ([[The Recursion Theorem]], [[Rice's Theorem]], [[L11 The Recursion Theorem]])
- [ ] Computation histories: $A_{LBA}$ decidable, $E_{LBA}$, $ALL_{CFG}$, PCP undecidable ([[Computation History Method]], [[Linear Bounded Automata]], [[Post Correspondence Problem]], [[L12 The Computation History Method]])

## Ten-day plan

| Day | Focus | Do |
|---|---|---|
| 1 | L01 to L02 | Re-derive the product construction and NFA glue on paper; run the app's DFA and NFA labs |
| 2 | L03 | Subset construction by hand on a 3-state NFA with ε-moves; check in the app's subset lab |
| 3 | L04 | GNFA elimination lab, then the regular pumping game until you win three languages |
| 4 | L05 | CNF converter lab on two grammars; CYK by hand once |
| 5 | L06 to L07 | Design three PDAs; CFL pumping game; PDA ↔ CFG directions |
| 6 | Mock problems 1 to 5 | Timed, 25 minutes each, then compare with folded solutions |
| 7 | L08 to L09 | Multitape simulation lab; list every decidable language from L09 with its decider |
| 8 | L10 | Reduction Atlas Part 1; write four reductions from memory with both directions |
| 9 | L11 to L12 | Quine lab; computation-history PCP lab; recursion-theorem proofs |
| 10 | Mock problems 6 to 10 and the [[Misconception Catalog]] | Timed; re-read every trap you fell into |

## Mock midterm

> [!example]- Problem 1 (DFA design). Give a DFA for $\{w \in \{0,1\}^* : w \text{ has an even number of 0s and ends in } 1\}$ and say what each state means.
> A natural first design tracks (parity of 0s, does the input end in 1?), giving four states. But when the parity is **odd** the last symbol is irrelevant: the string is rejected now, and after any further symbol the ending is determined by that symbol. So the two odd states merge and three states suffice:
> - $q_{E0}$: even number of 0s, does not end in 1 (start state: $\epsilon$ has zero 0s)
> - $q_{E1}$: even number of 0s, ends in 1 (the only accept state)
> - $q_{O}$: odd number of 0s
>
> Transitions: $q_{E0} \xrightarrow{0} q_O$, $q_{E0} \xrightarrow{1} q_{E1}$; $q_{E1} \xrightarrow{0} q_O$, $q_{E1} \xrightarrow{1} q_{E1}$; $q_O \xrightarrow{0} q_{E0}$, $q_O \xrightarrow{1} q_O$.
> Correctness: by induction on $|w|$ the machine sits in the state whose label describes $w$, and accepts exactly when the label is $E1$. Three states are necessary: $\epsilon$, $1$, $0$ are pairwise distinguishable ($1$ is accepted and the others are not; suffix $1$ separates $\epsilon$, giving $1 \in L$, from $0$, giving $01 \notin L$). The lesson: design by "what must I remember?", then check whether two remembered facts have identical futures.

> [!example]- Problem 2 (nondeterminism and blowup). Let $L_3 = \{w \in \{0,1\}^* : \text{the third symbol from the end is } 1\}$. Give a 4-state NFA and prove every DFA needs at least 8 states.
> NFA: $q_0$ loops on 0 and 1 and also moves to $q_1$ on 1 (the guess that this 1 is third from the end); $q_1 \to q_2$ and $q_2 \to q_3$ on either symbol; $q_3$ accepts.
>
> Lower bound: the 8 strings of length 3 are pairwise distinguishable. If $x \ne y$ differ first at position $i$ (say $x_i = 1, y_i = 0$), append $z = 0^{i-1}$: then the symbol of $x$ or $y$ at position $i$ becomes third from the end, so $xz \in L_3$ and $yz \notin L_3$. Eight pairwise-distinguishable strings force eight distinct DFA states (Myhill-Nerode).

> [!example]- Problem 3 (regular expression). Give a regular expression for strings over $\{a, b\}$ with no two consecutive a's, and justify it.
> $(b \cup ab)^*(\epsilon \cup a)$.
> Every a except possibly a final one is immediately followed by b, so a string with no $aa$ factors into blocks $b$ and $ab$, optionally followed by one trailing $a$. Conversely, concatenating blocks $b$ and $ab$ never creates $aa$ (each block ends in b), and a single trailing a follows a b or is the whole string.

> [!example]- Problem 4 (non-regularity). Prove $L = \{a^i b^j : i > j \ge 0\}$ is not regular.
> Suppose $L$ is regular with pumping length $p$. Take $s = a^{p+1}b^p \in L$. Any split $s = xyz$ with $|xy| \le p$ and $|y| \ge 1$ has $y = a^k$ with $1 \le k \le p$. Pump **down**: $xy^0z = a^{p+1-k}b^p$ has $p + 1 - k \le p$ a's, so $i \le j$ and the string is not in $L$. Contradiction. (Pumping up does not work here, which is why the choice of $i$ matters.)

> [!example]- Problem 5 (CFG design). Give a CFG for $\{a^i b^j c^k : i = j \text{ or } j = k\}$. Is your grammar ambiguous?
> $S \to XC \mid AY$, $X \to aXb \mid \epsilon$, $C \to cC \mid \epsilon$, $A \to aA \mid \epsilon$, $Y \to bYc \mid \epsilon$.
> $XC$ generates $a^nb^nc^*$ and $AY$ generates $a^*b^nc^n$. The grammar is ambiguous: $a^nb^nc^n$ has a derivation through each branch. In fact the language is **inherently** ambiguous (every grammar for it is ambiguous), a classic result you may cite but are not expected to prove.

> [!example]- Problem 6 (non-context-free). Prove $\{a^i b^j c^k : 0 \le i \le j \le k\}$ is not context-free.
> Assume it is, with pumping length $p$; take $s = a^pb^pc^p$. Since $|vxy| \le p$, $vy$ cannot contain both a's and c's.
> - If $vy$ contains an a (so no c): pump up to $i = 2$. The a count exceeds $p$ while the c count stays $p$; if the b count also grew it exceeds $p = $ c count, otherwise a count exceeds b count. Either way the order $i \le j \le k$ breaks.
> - If $vy$ contains a b but no a: if it has no c, pumping up makes b count exceed c count; if it has a c, pump down to $i = 0$: the b count drops below $p = $ a count, or only c's drop and the c count falls below the b count.
> - If $vy$ contains only c's: pump down; the c count falls below $p = $ b count.
> Every case leaves the language, so it is not context-free. (This is Sipser's Example 2.37 argument.)

> [!example]- Problem 7 (decidability). Show $INF_{DFA} = \{\langle A \rangle : A \text{ is a DFA and } L(A) \text{ is infinite}\}$ is decidable.
> $L(A)$ is infinite iff the state graph has a cycle that is reachable from the start state and from which some accept state is reachable: such a cycle can be pumped to produce infinitely many accepted strings, and conversely any accepted string longer than $|Q|$ repeats a state on an accepting path. Decider: on $\langle A \rangle$, compute the states reachable from $q_0$ and the states that can reach $F$ (graph search); restrict to states in both sets; accept iff this subgraph has a cycle (DFS). All steps halt.

> [!example]- Problem 8 (undecidability by reduction). Show $L_{101} = \{\langle M \rangle : M \text{ is a TM that accepts } 101\}$ is undecidable but recognizable.
> Reduce $A_{TM} \le_m L_{101}$. On $\langle M, w \rangle$ output $\langle M' \rangle$ where $M'$ = "on input $x$: if $x \ne 101$ reject; otherwise run $M$ on $w$ and accept if it accepts." Computing $\langle M' \rangle$ only writes down a description; it never runs $M$. Then $M$ accepts $w$ iff $M'$ accepts 101 iff $\langle M' \rangle \in L_{101}$. A decider for $L_{101}$ would decide $A_{TM}$.
> Recognizable: simulate $M$ on 101 and accept if it accepts. (Rice's theorem also gives undecidability: "contains 101" is a nontrivial property of $L(M)$.)

> [!example]- Problem 9 (non-recognizability). Show $\overline{L_{101}}$ is not Turing-recognizable.
> $L_{101}$ is recognizable (Problem 8). If $\overline{L_{101}}$ were also recognizable, $L_{101}$ would be decidable because DEC = RE ∩ coRE. It is not, so $\overline{L_{101}}$ is not recognizable. Equivalently, $\overline{A_{TM}} \le_m \overline{L_{101}}$ by the same function.

> [!example]- Problem 10 (recursion theorem). Show there is a TM $R$ with $L(R) = \{\langle R \rangle\}$.
> By the recursion theorem a TM may obtain its own description. $R$ = "on input $w$: obtain $\langle R \rangle$; accept if $w = \langle R \rangle$, otherwise reject." $R$ always halts and accepts exactly its own description. Variation to practise: show that some TM $Q$ has $L(Q) = \{\langle Q \rangle\}^*$.

## After the mock

- Score yourself: a full-credit answer states the construction, proves both directions (or both inclusions), and names the running time or why the machine halts.
- Every miss goes into your own copy of the [[Misconception Catalog]].
- Then move on to [[Final Review]].

## Related

- [[Course Map]]
- [[Proof Techniques]]
- [[Reduction Atlas]]
- [[Complexity Class Zoo]]
- [[Misconception Catalog]]
- [[Final Review]]
- [[Lab Hub]]
