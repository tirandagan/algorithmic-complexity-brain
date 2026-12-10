---
type: "hub"
title: "Misconception Catalog"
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
  - "[[Proof Techniques]]"
  - "[[Reduction Atlas]]"
  - "[[Midterm Review]]"
  - "[[Final Review]]"
  - "[[Course Map]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
---

# Misconception Catalog

Every exam trap from the 22 lecture notes in one place: 150 wrong beliefs that cost points on CS 601 problem sets and exams, each with its correction folded underneath. Read the title, decide what is wrong before you open it, then check. Generated from the `[!trap]` callouts in each lecture's **Exam traps** section, so fixing a trap in a lecture note and regenerating keeps this page in sync.

> [!tip] How to use it
> Before the midterm, drill Acts I and II; before the final, all four. Any trap you get wrong: open the linked lecture, redo its practice problems, and add the trap to your own short list.

## The five most expensive traps

1. **Reversed reductions.** To show $B$ is hard, reduce a known-hard problem **to** $B$. See [[Reduction Atlas]].
2. **Choosing the pumping split yourself.** You choose $s$ and $i$; the adversary chooses $x, y, z$ (or $u, v, x, y, z$) and you must beat **every** split. See [[Proof Techniques]].
3. **Recognizable is not decidable.** A recognizer may loop; only a decider halts on every input. DEC = RE ∩ coRE. See [[Complexity Class Zoo]].
4. **NP-hard is not NP-complete.** NP-completeness also needs membership in NP. See [[NP-Complete Problems]].
5. **Measuring time in the value instead of the length.** Numbers are written in binary; a loop to $t$ is exponential in $\log t$. See [[Big-O and Time Complexity]].

## Act I: models of computation

### [[L01 Introduction and Deterministic Finite Automata#Exam traps|L01 Introduction and Deterministic Finite Automata]]

> [!trap]- "The machine recognizes strings ending in 0" (forgetting $\epsilon$)
> Check $q_0 \in F$ first. If the start state accepts, $\epsilon \in L(M)$.

> [!trap]- "Missing transitions just mean reject"
> In a DFA $\delta$ is total. A diagram with missing arrows is an NFA (or shorthand for an implicit dead state, which you must say explicitly in a proof).

> [!trap]- "Contains 000" and "ends in 000" are the same machine
> They differ in one transition: from $q_3$ on 1, reset to $q_0$ (ends in) or stay in $q_3$ (contains). Test with `0001`.

> [!trap]- "A good DFA tracks the real-world state faithfully"
> A minimal DFA merges states with identical futures even if they are different in the real world (40-30 and Advantage-Server).

> [!trap]- "Two states agree on all strings of length 1, so they are equivalent"
> Equivalence needs agreement on all strings. Table filling iterates until no new marks appear.

> [!trap]- "Minimize first, prune later"
> Remove unreachable states first; otherwise the quotient can keep useless classes and is not minimum.

### [[L02 Regular Operations and NFAs#Exam traps|L02 Regular Operations and NFAs]]

> [!trap]- "To complement an NFA, flip its accept states."
> Acceptance is "some clone accepts". Flipping gives "some clone rejects", which is a different language. Convert to a DFA with the [[Subset Construction]] first, then flip.

> [!trap]- "For $A^*$, just make the old start state accepting."
> Breaks whenever the old start state has incoming edges ($a^*b$ falsely accepts `a`). Always add a fresh accepting start state with no incoming edges.

> [!trap]- "In $A_1 \circ A_2$, keep $N_1$'s accept states."
> Then the machine recognizes $A_1 \cup (A_1 \circ A_2)$. Unmark $F_1$; those states only get $\epsilon$-bridges to $q_2$.

> [!trap]- "An NFA guesses correctly, so it can count or solve harder problems."
> The guesses range over finitely many states, and L03 proves NFAs recognize exactly the regular languages. The gain is succinctness, not power.

> [!trap]- "No $\epsilon$-moves happen before the first symbol."
> The initial clone set is $E(\{q_0\})$. If $q_0 \xrightarrow{\epsilon} f$ with $f \in F$, the NFA accepts $\epsilon$ even though $q_0 \notin F$.

> [!trap]- "The product construction works for any two DFAs as written."
> Slide 8 assumes one shared alphabet. If $a \in \Sigma_2 \setminus \Sigma_1$ then $\delta_1(r_1, a)$ is undefined, so the product as written is not a DFA over $\Sigma_1 \cup \Sigma_2$. Repairing this is the heart of [[PS1 Problem 1 Coaching|PS1 Problem 1]], so think it through there with the hint ladder.

### [[L03 NFA to DFA and Regular Expressions#Exam traps|L03 NFA to DFA and Regular Expressions]]

> [!trap]- "$\epsilon$ and $\emptyset$ behave the same in a regular expression."
> $\emptyset$ kills concatenation ($R\emptyset = \emptyset$) and vanishes in unions; $\epsilon$ vanishes in concatenation ($R\epsilon = R$) and adds the empty string in unions; and $\emptyset^* = \epsilon$, not $\emptyset$.

> [!trap]- "The start state of the subset DFA is $\{q_0\}$, and $\delta'(R, a) = \bigcup \delta(r, a)$."
> Both need the $\epsilon$-closure. On slide 8 forgetting it gives $\{A, B\}$ instead of $\{A, B, C\}$ and silently loses accepted strings.

> [!trap]- "If no NFA state has an $a$-move, leave $\delta'(R, a)$ blank."
> A DFA is total. The empty subset $\emptyset$ is a legitimate dead state that loops to itself on every symbol.

> [!trap]- "On an exam, draw all $2^n$ subsets."
> Build lazily from $E(\{q_0\})$. Slide 9 keeps 5 of 16 subsets; drawing 32 subsets for a 5-state NFA wastes the exam.

> [!trap]- "$0 \cup 1^*$ means $(0 \cup 1)^*$."
> Star binds tightest, then concatenation, then union. $0 \cup 1^*$ is $\{0\} \cup \{1\}^*$, which rejects `01`.

> [!trap]- "Programming-language regex and regular expressions are the same."
> Backreferences such as `(.*)\1` describe $\{ww\}$, which is not regular (L04 slide 22). Mathematical regular expressions use only $\Sigma$, $\epsilon$, $\emptyset$, $\cup$, $\circ$, $^*$.

### [[L04 GNFAs and the Pumping Lemma#Exam traps|L04 GNFAs and the Pumping Lemma]]

> [!trap]- "Let $p = 3$" or "let $x = 0^{p-1}$, $y = 0$, $z = 1^p$."
> You choose neither $p$ nor the split. Fix an arbitrary $p$ and handle **every** split with $|y| > 0$ and $|xy| \le p$. You choose only $s$ and $i$.

> [!trap]- "Pumping means $i = 2$."
> Condition 1 holds for all $i \ge 0$. For $\{0^i1^j : i > j\}$ with $s = 0^{p+1}1^p$, $i = 0$ (deleting $y$) is the only winning move.

> [!trap]- "This language pumps, so it is regular."
> The lemma is necessary, not sufficient. Prove regularity by construction or closure; prove non-regularity by pumping, closure or Myhill-Nerode.

> [!trap]- "When ripping $q_{\text{rip}}$, update $(q_i, q_j)$ and you are done."
> Update every ordered pair, including $(q_j, q_i)$ and self-loops $(q_i, q_i)$ that route through $q_{\text{rip}}$, and the pairs involving $q_{\text{start}}$ and $q_{\text{accept}}$.

> [!trap]- "Any string of length $p$ will do."
> Check $s \in A$ and $|s| \ge p$ for every $p \ge 1$. $0^p1^p \notin \{0^i1^j : i > j\}$, and strings like $0^{p-1}1^{p-1}$ can be too short.

> [!trap]- "It looks like counting, so it is not regular."
> Slide 15's 01/10 language is regular, and so is $\{w : \#_0(w) \equiv \#_1(w) \pmod{100}\}$. Ask whether the information to remember is bounded.

### [[L05 Context-Free Grammars#Exam traps|L05 Context-Free Grammars]]

> [!trap]- "Two different derivations of $w$ prove ambiguity."
> Two derivations that rewrite variables in a different order can have the same parse tree. Ambiguity needs two different **parse trees**, equivalently two different **leftmost** derivations.

> [!trap]- "$S \to 0S1 \mid 01$ generates $\{0^n1^n : n \ge 0\}$."
> It generates $n \ge 1$ only. For $\epsilon$ the base rule must be $S \to \epsilon$.

> [!trap]- "A grammar with $S \to \epsilon$ and $W \to SZ$ is in CNF."
> If the start variable appears on any right side, the grammar is not in strict CNF (the L07 palindrome grammar relaxes this). Step 1 adds a fresh $S_0$ precisely to prevent it.

> [!trap]- "When removing $A \to \epsilon$ from $S \to AAA$, add $S \to AA$."
> Add every way of deleting a nonempty subset of the occurrences: $S \to AA$ and $S \to A$ (and $S \to \epsilon$ if allowed). With $k$ occurrences that is $2^k - 1$ versions.

> [!trap]- "CYK runs on any grammar."
> Standard CYK needs CNF. Earley's algorithm handles arbitrary CFGs in $O(n^3)$.

> [!trap]- "$\Rightarrow^*$ is the transitive closure of $\Rightarrow$."
> It is the reflexive-transitive closure: $u \Rightarrow^* u$ in zero steps. Slide 15's wording omits reflexivity.

> [!trap]- "If a deleted unit or $\epsilon$-rule reappears, just delete it again."
> Re-adding deleted unit or $\epsilon$-rules can loop forever ($A \to B$, $B \to A$). Track what was removed, or use the nullable-set and unit-reachability formulations.

### [[L06 CFL Pumping Lemma and Pushdown Automata#Exam traps|L06 CFL Pumping Lemma and Pushdown Automata]]

> [!trap]- "Since $v$ is in the $a$'s and $y$ is in the $b$'s, both counts change."
> Only $|vy| > 0$ is guaranteed. Handle $v = \epsilon$, $y = \epsilon$, and both nonempty.

> [!trap]- "$vxy$ lies in the first $p$ symbols."
> That is the regular lemma's $|xy| \le p$. Here the window $vxy$ can sit **anywhere**; your case analysis must cover every position.

> [!trap]- "$L$ satisfies the pumping conditions, so $L$ is context-free."
> The lemma is necessary, not sufficient. Some non-CFLs pump; refute them with Ogden's lemma or closure properties.

> [!trap]- "`a, ε → y` fires only when the stack is empty."
> $\epsilon$ in the pop slot means "do not pop and do not look". The transition fires whatever is on top. Use `$` to detect emptiness.

> [!trap]- "CFLs are not closed under intersection, so $L_1 \cap L_2$ is never a CFL."
> Non-closure means some pair fails. Many intersections are context-free, e.g. whenever one language is regular, or $L_1 \subseteq L_2$.

> [!trap]- "Let $p = 5$ and consider $a^5b^5c^5$."
> $p$ is the adversary's choice. Your witness must be defined for an arbitrary $p$.

> [!trap]- "Pump each piece separately: try $uv^2xyz$."
> The lemma only guarantees $uv^ixy^iz$, with the **same** exponent on $v$ and $y$.

### [[L07 PDA and CFG Equivalence#Exam traps|L07 PDA and CFG Equivalence]]

> [!trap]- "For $A \to BC$, pop $A$, push $B$, then push $C$."
> That leaves $C$ on top and parses the right side backwards. Push right-to-left: $C$, then $B$.

> [!trap]- "In Lemma 2.27's rule $A_{pq} \to aA_{rs}b$, $a$ and $b$ are input symbols."
> They range over $\Sigma_\epsilon$: pushes and pops often read nothing (pushing `$`, or the two halves of a split move). Slide 47's "$a, b \in \Sigma$" is a slip.

> [!trap]- "Two arrows with different labels cannot conflict, so the PDA is deterministic."
> `0, ε → *` and `ε, $ → ε` from the same state conflict when the top is `$` and the next input is `0` (slide 5). Check all four cells for every state, input symbol and stack symbol.

> [!trap]- "Merging the push state and the pop state of the $ww^R$ machine is a harmless simplification."
> The merged machine accepts `0011`: it can push and pop at any time, so it recognizes strings that cancel into nested equal pairs, not palindromes (slide 11).

> [!trap]- "Empty-stack and final-state acceptance are equivalent, also for DPDAs."
> Equivalent for nondeterministic PDAs (Practice problem 7.4). For DPDAs, empty-stack acceptance captures only prefix-free DCFLs.

> [!trap]- "The nesting rules $A_{pq} \to aA_{rs}b$ are enough."
> Without the split rules $A_{pq} \to A_{pr}A_{rq}$ the grammar only covers runs whose stack never empties in the middle and misses inputs like `()()`.

> [!trap]- "Slide 44's PDA works for any CNF grammar as drawn."
> If $S \to \epsilon$ is a rule, add the loop $\epsilon, S \to \epsilon$, or the PDA can never accept $\epsilon$ (it cannot remove $S$ to expose `$`).

### [[L08 Turing Machines#Exam traps|L08 Turing Machines]]

> [!trap]- "An NTM that accepts the right strings is a decider."
> A decider needs every branch to halt on every input. One looping branch makes the NTM a recognizer only.

> [!trap]- "We proved the Church-Turing thesis in this lecture."
> We proved that formal models are equivalent (multitape, nondeterministic, $\lambda$-calculus). The thesis links them to the *informal* notion of an algorithm and cannot be proved; see [[Church-Turing Thesis]].

> [!trap]- "Equivalent models are equally fast."
> Equivalence is about which languages are recognized or decided. The one-tape simulation costs $O(t^2)$ and the NTM simulation $2^{O(t)}$; whether the second can be made polynomial is [[P versus NP]], which is open.

> [!trap]- "Moving left from cell 0 crashes or rejects."
> In Sipser's model the head simply stays on cell 0. Also, $\text{␣} \notin \Sigma$, so a blank never occurs inside the input.

> [!trap]- "In $ua\,q_i\,bv$, the machine reads $a$."
> It reads $b$, the symbol to the **right** of the state. Slide 45 has a typo on exactly this point.

> [!trap]- "Two stacks give something between context-free and Turing-recognizable."
> Two stacks, or one queue, already give full Turing power. There is no intermediate class here; see [[Turing Machine Variants]].


## Act II: computability

### [[L09 Church-Turing Thesis and Decidability#Exam traps|L09 Church-Turing Thesis and Decidability]]

> [!trap]- "To decide $A_{\text{CFG}}$, try all derivations of $G$ until $w$ appears."
> Without CNF (or CYK) the search may never end, and a decider must halt on strings $G$ does not generate.

> [!trap]- "We don't know which machine decides $L$, so $L$ is undecidable."
> Decidability asks whether a decider exists. Every finite language, including one defined by an open problem, is decidable.

> [!trap]- "An enumerator can run $M$ on $s_1$, then on $s_2$, and so on."
> If $M$ loops on $s_1$, nothing after it is ever printed. Give each run a finite budget per stage (dovetailing).

> [!trap]- "$\epsilon$ is the blank symbol."
> Slide 18 calls $\epsilon$ "the blank symbol (string of length 0)". The empty **string** $\epsilon \in \Sigma^*$ and the tape **symbol** $\text{␣} \notin \Sigma$ are different things.

> [!trap]- "Languages are uncountable, so a language can be uncountable."
> Each single language $L \subseteq \Sigma^*$ is countable. What is uncountable is the **set of all languages** $\mathcal{P}(\Sigma^*)$.

> [!trap]- "$EQ_{\text{CFG}}$ is decidable, like $EQ_{\text{DFA}}$ and $E_{\text{CFG}}$."
> Sipser's proof for DFAs uses closure under complement and intersection, which CFLs lack. $EQ_{\text{CFG}}$ is undecidable ([[L12 The Computation History Method]]).

### [[L10 Undecidability and Reductions#Exam traps|L10 Undecidability and Reductions]]

> [!trap]- "Assume $A_{\text{TM}}$ is decidable and use it to decide $X$."
> That shows $X \le A_{\text{TM}}$, which proves nothing. Assume $X$ is decidable and build a decider for $A_{\text{TM}}$.

> [!trap]- "$S$ runs $M$ on $w$, then builds $M_1$ according to the result."
> If $M$ loops on $w$, $S$ never halts, so $S$ is not a decider and $f$ is not computable. The simulation of $M$ on $w$ must sit inside the code of $M_1$.

> [!trap]- "$A_{\text{TM}} \le E_{\text{TM}}$, so $A_{\text{TM}} \le_m E_{\text{TM}}$."
> The slide's reduction flips the answer, which $\le_m$ forbids, and $A_{\text{TM}} \le_m E_{\text{TM}}$ is in fact false. To prove a language not recognizable, give a **mapping** reduction from $\overline{A_{\text{TM}}}$.

> [!trap]- "$f$ only needs to be defined on valid encodings $\langle M, w\rangle$."
> $f$ must be total on $\Sigma^*$. A malformed string is in $\overline{A_{\text{TM}}}$, so map it to a fixed string on the correct side of $B$.

> [!trap]- "Any property that mentions a TM falls to Rice's theorem."
> Properties about states, head moves, step counts, or rejecting versus looping are not properties of $L(M)$. They can be decidable ($L_A$, $L_B$) or undecidable ($L_C$) and need a direct proof.

> [!trap]- "Undecidable means not recognizable."
> $A_{\text{TM}}$ and $HALT_{\text{TM}}$ are undecidable and recognizable; $E_{\text{TM}}$ is undecidable and co-recognizable; $REGULAR_{\text{TM}}$, $FINITE_{\text{TM}}$ and $EQ_{\text{TM}}$ are neither.

### [[L11 The Recursion Theorem#Exam traps|L11 The Recursion Theorem]]

> [!trap]- "The Recursion Theorem lets a program rewrite its own code while it runs."
> $\langle R\rangle$ is a fixed string determined when $R$ is built from $T$. $R$ only computes a copy of it onto the tape; its transition table never changes.

> [!trap]- "The fixed point is a string equation $\langle R\rangle = f(\langle R\rangle)$."
> It is a behavioral equation $L(R) = L(f(\langle R\rangle))$. Mixing these up loses credit on Theorem 6.8 questions.

> [!trap]- "Run $\mathcal{E}$ until a longer machine appears" needs no justification.
> You must argue that $\text{MIN}_{\text{TM}}$ is infinite and that the selected $D$ is the same for every input. The enumerator need not list machines in order of length.

> [!trap]- "Swapping accept and reject is a computable $f$ with no fixed point."
> Any machine that loops on every input is a fixed point: both languages are empty. Always remember the third outcome, looping.

> [!trap]- "The diagonal trick works if $H$ is only a recognizer."
> If $H$ may loop, $D$ may loop too, and "D does not accept" is consistent with $H$ never answering. $A_{\text{TM}}$ *is* recognizable. The proofs need $H$ to be a decider.

> [!trap]- "$Q$ prints $w$."
> $Q$ prints $\langle P_w\rangle$, a program. Only running $P_w$ prints $w$. Keep $w$, $P_w$ and $\langle P_w\rangle$ apart.

> [!trap]- "Unprovable means false."
> $\phi_U$ is true and unprovable; in a sound system its negation is false and also unprovable, so $\phi_U$ is independent of the system.

### [[L12 The Computation History Method#Exam traps|L12 The Computation History Method]]

> [!trap]- "LBAs are weak like DFAs, so $E_{\text{LBA}}$ must be decidable."
> Only $A_{\text{LBA}}$ is decidable, because fixing $w$ caps the configurations at $qng^n$. In $E_{\text{LBA}}$ the input length is unbounded, so one LBA can verify histories of any length.

> [!trap]- "An LBA cannot check a TM with unbounded tape: it only has $|w|$ cells."
> $B_{M,w}$'s input is not $w$; it is the whole candidate history $x$, which is as long as it needs to be. $B_{M,w}$ checks $x$ in place.

> [!trap]- "$A_{\text{TM}} \le_m E_{\text{LBA}}$ and $A_{\text{TM}} \le_m \text{ALL}_{\text{CFG}}$."
> Both reductions go into the **complements**: $M$ accepts $w$ iff $L(B_{M,w}) \ne \emptyset$ iff $L(G_{M,w}) \ne \Sigma^*$, so the decider $S$ flips the oracle's answer. Only $A_{\text{TM}} \le_m \text{MPCP} \le_m \text{PCP}$ keeps the answer. (Undecidability follows either way, since decidable languages are closed under complement.)

> [!trap]- "The empty sequence is a match."
> A match is a **nonempty** sequence. Otherwise every instance would match trivially.

> [!trap]- "MPCP and PCP are obviously the same problem."
> Without forcing the start domino, a copy tile $\left[\frac{a}{a}\right]$ is a match of length one whether or not $M$ accepts. The star trick is what makes the second reduction work.

> [!trap]- "Swap accept and reject to complement any LBA."
> An LBA can loop. Swapping works only for an LBA proved to halt on every input, such as $B_{M,w}$, or after adding a $qng^n$ step counter.

> [!trap]- "When $M$ accepts $w$, $L(G_{M,w})$ is not regular."
> It is $\Sigma^*$ minus one string, which is regular. Undecidability of $\text{REG}_{\text{CFG}}$ needs an extra nonregular gadget (Practice problem 12.5).


## Act III: complexity

### [[L13 Time Complexity#Exam traps|L13 Time Complexity]]

> [!trap]- "The algorithm is $O(N)$ in the number $N$, so it is linear time."
> Inputs are written in binary, so the input length is $n \approx \log_2 N$ and $O(N) = O(2^n)$ is exponential. Only a unary encoding $1^N$ makes $N$ the input length. This "pseudo-polynomial" trap returns for $\mathrm{SUBSET\text{-}SUM}$ in [[L15 NP-Complete Problems]].

> [!trap]- "$\mathrm{TIME}(t(n))$ is the same on every model."
> Only $\mathbf{P}$ (and other classes closed under polynomial change) is model-invariant. $\{0^k1^k\}$ is in linear time on 2 tapes, but no one-tape machine decides it in $o(n\log n)$.

> [!trap]- "Polynomial means fast and exponential means slow."
> $n^{100}$ is in $\mathbf{P}$ and hopeless in practice; $2^n$ is tiny at $n = 10$. The distinction is asymptotic and structural: polynomials are closed under composition and survive every change of reasonable model.

> [!trap]- "The halving machine can skip the parity check."
> Without it, $(a,b) = (5,4)$ halves to $(2,2)$, then $(1,1)$, then $(0,0)$, and the machine accepts `000001111`, which is not in the language.

> [!trap]- "A CYK cell only needs the variable that makes the parse work."
> Each cell must hold the union over **all** splits and **all** rules. Slide 25 shows only $S$ in $T(1,4)$; the full entry is $\{S,R,T\}$. Remember the $w = \epsilon$ case separately.

> [!trap]- "Theorem 7.11 proves that nondeterminism gives an exponential speedup."
> It gives an exponential *upper bound* on the cost of removing nondeterminism. Whether a polynomial simulation exists is the open P versus NP question; see [[P versus NP]].

### [[L14 NP and the Cook-Levin Theorem#Exam traps|L14 NP and the Cook-Levin Theorem]]

> [!trap]- "NP means not polynomial, so NP problems are hard."
> $\mathbf{P}\subseteq\mathbf{NP}$: $\emptyset$, $\{0^k1^k\}$ and $\mathrm{PATH}$ are all in $\mathbf{NP}$. "Hard" is NP-**hard**, and even that is a worst-case statement.

> [!trap]- "To show $X$ is NP-hard, reduce $X$ to SAT."
> Backwards. $A\le_{\mathrm{P}} B$ means $A$ is no harder than $B$. Reduce a known NP-complete problem **to** $X$.

> [!trap]- "coNP is everything that is not in NP."
> $\mathbf{coNP}$ is the set of complements of NP languages. It overlaps $\mathbf{NP}$ (it contains all of $\mathbf{P}$), and the two might even be equal.

> [!trap]- "My verifier is polynomial in $|w| + |c|$, so the language is in NP."
> Without $|c|\le\mathrm{poly}(|w|)$ every recognizable language qualifies (Practice Problem 14.3). Bound the certificate and the verifier's time in $|w|$.

> [!trap]- "The Cook-Levin formula needs exponentially many clauses to become CNF."
> Each window involves 6 cells over a constant alphabet, so at most $|C|^6$ clauses per window. The machine $M$ is fixed for the language; only $w$ is the input to the reduction.

> [!trap]- "PRIMES (or COMPOSITES) is NP-complete."
> Both are in $\mathbf{P}$ (AKS 2004). Even before that, $\mathrm{PRIMES}\in\mathbf{NP}\cap\mathbf{coNP}$ (Pratt 1975), so NP-completeness would have implied $\mathbf{NP} = \mathbf{coNP}$.

> [!trap]- "Theorem 7.35 says P = NP."
> It says **if** an NP-complete problem is in $\mathbf{P}$, then $\mathbf{P} = \mathbf{NP}$. Nobody knows whether the hypothesis holds; see [[P versus NP]].

### [[L15 NP-Complete Problems#Exam traps|L15 NP-Complete Problems]]

> [!trap]- "I showed $A\le_{\mathrm{P}} X$, so $X$ is NP-complete."
> That shows only NP-hardness (even $A_{\mathrm{TM}}$ is NP-hard). You must also show $X\in\mathbf{NP}$ with an explicit certificate and verifier.

> [!trap]- "To prove $X$ hard, reduce $X$ to 3SAT."
> Backwards. The reduction must take an **arbitrary** instance of the known NP-complete problem and build an instance of $X$.

> [!trap]- "The forward direction is enough; the reverse is obvious."
> The $\Leftarrow$ direction is where gadgets fail: jumping rows in the Hamiltonian reduction, carries in subset sum, a gadget that colors itself without any true literal. Prove both.

> [!trap]- "The DP for knapsack or subset sum is polynomial."
> It is polynomial in the **value** $W$, not in the length of the input. In the reduction, $W\approx 10^{n+k}$ is written with only $n+k$ digits.

> [!trap]- "The reduction must produce every possible instance of the target."
> No. It may produce only very special instances (weights 1 and 2 in TSP, gadget graphs in 3COLOR). A fast algorithm for all instances would in particular solve those.

> [!trap]- "Clauses of length 1 and 2 can be ignored in CNFSAT to 3CNFSAT."
> Slide 2 only splits a 5-clause. On an exam, pad short clauses with fresh variables (or repeat literals if the definition allows it), and say so.

### [[L16 NP-Completeness and Approximation I#Exam traps|L16 NP-Completeness and Approximation I]]

> [!trap]- "The 2-approximation needs a maximum matching."
> Any **maximal** matching, found greedily in linear time, suffices. The proof uses only disjointness and maximality.

> [!trap]- "FIND-VERTEX-COVER $\le_p$ VERTEX-COVER is a mapping reduction."
> It asks the oracle many adaptive questions, so it is a polynomial-time Turing reduction. A mapping reduction makes one query and copies the answer.

> [!trap]- "VERTEX-COVER $\le_p$ SET-COVER shows Vertex Cover is hard."
> Backwards. A reduction $A \le_p B$ transfers hardness from $A$ to $B$. This one shows Set Cover is at least as hard as Vertex Cover.

> [!trap]- "Equivalent problems approximate equally well."
> $S$ is independent iff $V \setminus S$ is a cover, so the two decision problems are equivalent, yet Vertex Cover has a 2-approximation while maximum independent set cannot be approximated within $n^{1-\varepsilon}$ unless P = NP (Håstad; Zuckerman). Complementing turns a small additive error in the cover into a huge relative error in the independent set.

> [!trap]- "The matching algorithm also works for weighted Vertex Cover."
> Taking both endpoints can buy a vertex of weight $10^9$ next to a neighbor of weight 1. Use LP rounding (slides 18 to 20), whose proof is weight-aware.

> [!trap]- "$\min_{1 \le j \le k}$ of the cluster diameters" (slide 21 as printed).
> Minimizing over clusters would let one singleton cluster make the objective 0. The objective is the **maximum** diameter, minimized over partitions.

> [!trap]- "Slide 24 rules out approximating TSP, period."
> Only for arbitrary costs. The weight $\rho|V| + 1$ on a non-edge $(u, w)$ exceeds $c(u, v) + c(v, w) = 2$ whenever $u$ and $w$ have a common neighbor, so the instance is not metric.

### [[L17 Approximation Algorithms II#Exam traps|L17 Approximation Algorithms II]]

> [!trap]- "The cost of the tree is no more than cost(T)" (slide 19 as printed).
> The MST is the cheapest spanning tree, so $\mathrm{cost}(T) \le \mathrm{cost}(\text{tour minus an edge}) \le \mathrm{OPT}$. Write the inequality in that direction.

> [!trap]- "$\mathrm{cost}(T) < \mathrm{OPT}$ always."
> Only with strictly positive costs. With zero-cost edges allowed, equality is possible; $\le$ is all the proof needs.

> [!trap]- "Christofides can use a bipartite matching algorithm."
> The graph on $O$ is complete and not bipartite; polynomial time needs Edmonds's blossom algorithm.

> [!trap]- "The algorithm satisfies $\tfrac78\mathrm{OPT}$ clauses, which might be less than $\tfrac78 m$."
> It satisfies $\ge \tfrac78 m \ge \tfrac78\mathrm{OPT}$: the bound against $m$ is the stronger one, since $\mathrm{OPT} \le m$.

> [!trap]- "Randomized rounding always outputs a cover."
> It outputs a cover only with probability $\ge 1 - 1/e$. Feasibility must be checked and the procedure repeated (or uncovered elements patched).

> [!trap]- "$\tfrac32$ is optimal for metric TSP."
> Not known. Karlin-Klein-Oveis Gharan beat it by about $10^{-36}$, and the best NP-hardness bound is only a small constant above 1. Euclidean TSP even has a PTAS.

> [!trap]- "Derandomizing just means trying every assignment."
> That is exponential. Conditional expectations fix one variable at a time, computing two exact expectations per step: $O(n)$ steps.

### [[L18 Space Complexity#Exam traps|L18 Space Complexity]]

> [!trap]- "A linear-space machine runs in linear time."
> $\mathrm{SPACE}(n)$ machines may run for $2^{O(n)}$ steps, like $M_1$ for `SAT`. The correct sandwich is $\mathrm{TIME}(t) \subseteq \mathrm{SPACE}(t) \subseteq \mathrm{TIME}(2^{O(t)})$.

> [!trap]- "Savitch's algorithm is divide and conquer, so it runs in polynomial time."
> Every level loops over all $2^{O(f(n))}$ midpoints, so the time is $2^{O(f^2(n))}$. Only the *space* is $O(f^2(n))$.

> [!trap]- "The guesser for $\overline{ALL_{\mathrm{NFA}}}$ does not need a counter."
> Without the $2^q$ cap, a branch could guess symbols forever when $L(A) = \Sigma^*$. A space-bounded NTM *decider* must halt on every branch.

> [!trap]- "`CANYIELD(cstart, caccept, t)` works as is for any NTM."
> An NTM can accept in many configurations (different leftovers on the tape). Either make the accepting configuration unique (erase, park the head, then accept) or loop over all accepting configurations at the top level.

> [!trap]- "PSPACE = NPSPACE, so by the same argument P = NP."
> Savitch erases the left half and reuses its cells for the right half. Time cannot be erased, so the argument has no time analogue; $\mathrm{P}$ versus $\mathrm{NP}$ is open.

> [!trap]- "Counting to $2^q$ takes $2^q$ cells."
> A counter up to $N$ takes $\lceil\log_2(N+1)\rceil$ bits. Confusing "store the count" with "store the string" is exactly the gap between slide 4 ($2^{O(n)}$ space) and slide 5 ($O(n)$ space).

> [!trap]- "$\mathrm{PSPACE}$-hardness can use polynomial-space reductions."
> Definition 8.8 uses polynomial-*time* reductions. With space-bounded reductions every nontrivial language in $\mathrm{PSPACE}$ would be complete, so the notion would say nothing.

### [[L19 PSPACE-Completeness#Exam traps|L19 PSPACE-Completeness]]

> [!trap]- "To prove game $X$ PSPACE-hard, reduce $X$ to TQBF."
> That only shows $X \in \text{PSPACE}$. Hardness needs $\text{TQBF} \le_p X$ (or $\text{GG} \le_p X$): known-hard problem on the left.

> [!trap]- "PSPACE-complete just means PSPACE-hard."
> A completeness proof has two parts. Forgetting $X \in \text{PSPACE}$ (for a game: polynomial game length plus minimax) proves only hardness.

> [!trap]- "TQBF runs in linear space, so it is fast."
> The evaluator makes $2^k$ calls for $k$ quantifiers. Linear space, exponential time. Space is reused; time is not.

> [!trap]- "On slide 12, reject as soon as one of Player I's moves fails."
> Player I needs just **one** good move. Reject only after every edge $(b, b')$ has been tried. And if $b'$ has no unvisited out-neighbour, "all replies lose for Player II" is vacuously true: Player I wins at once.

> [!trap]- "The 2nd try has polynomial depth, so it has polynomial size."
> Depth $O(n^k)$ with two copies per level means $2^{O(n^k)}$ leaves. Polynomial depth is a space argument (Savitch); size needs a single copy per level.

> [!trap]- "Undirected Generalized Geography is PSPACE-complete too."
> Undirected vertex geography is in P via maximum matchings (Fraenkel, Scheinerman and Ullman 1993). Directedness, and the cycles it creates, matter.

> [!trap]- "$n \times n$ chess is PSPACE-complete, like Geography."
> Without a polynomial move limit it is EXPTIME-complete (Fraenkel and Lichtenstein 1981). GG is in PSPACE because each move burns a vertex, capping the game at $|V|$ moves.

> [!trap]- "TQBF is PSPACE-complete, so it is not in NP."
> That is the open question $\text{NP} \stackrel{?}{=} \text{PSPACE}$. Nobody has proved TQBF $\notin$ NP, or even TQBF $\notin$ P.


## Act IV: the frontier

### [[L20 Sublinear Space and NL#Exam traps|L20 Sublinear Space and NL]]

> [!trap]- "A log-space machine cannot read its whole input."
> It can read every symbol, many times. What it cannot do is *remember* much: at any moment it holds $O(1)$ positions and counters.

> [!trap]- "$\mathrm{NL} \subseteq \mathrm{P}$ follows from Savitch."
> Savitch gives $\log^2 n$ space, hence only $n^{O(\log n)}$ time. The polynomial bound comes from the polynomial-size configuration graph and BFS (or from $\mathrm{PATH}$ being $\mathrm{NL}$-complete and in $\mathrm{P}$).

> [!trap]- "For $\mathrm{NL}$-hardness, a polynomial-time reduction from PATH is enough."
> Inside $\mathrm{P}$, polynomial-time reductions make every nontrivial language complete. $\mathrm{NL}$-hardness needs $\le_L$. And the direction is $\mathrm{PATH} \le_L X$ (the known-hard problem on the left), not $X \le_L \mathrm{PATH}$, which only shows $X \in \mathrm{NL}$.

> [!trap]- "To compose two log-space reductions, write the intermediate string to the work tape."
> It can be polynomially long. Recompute each symbol on demand.

> [!trap]- "$\overline{\mathrm{PATH}} \in \mathrm{NL}$ because the machine guesses a 'non-path'."
> There is no such certificate. The machine certifies the **number** of reachable nodes, layer by layer, then exhibits that many reachable nodes none of which is $t$.

> [!trap]- "The inductive-counting machine stores the layers $R_d$."
> That would take up to $m$ bits. It stores only $c_d$, which is why it must re-guess every path, cubically many times.

> [!trap]- "When computing $c_{d+1}$, a candidate $v$ that is already in $R_d$ needs a separate test $u = v$."
> Not for $v \ne s$: such a $v$ has a path of length $\le d$ from $s$, and its predecessor on that path lies in $R_{d-1} \subseteq R_d$ with an edge to $v$, so the edge test finds it. Only $s$ itself (path of length 0) needs special handling, which is why $c_{d+1}$ starts at 1 and the loop skips $v = s$. Forgetting this on the slide's $\mathit{path}_{d+1}$ procedure gives the wrong answer exactly when $t = s$.

> [!trap]- "A random walk shows undirected reachability is in L."
> A random walk gives randomized log space with one-sided error (1979). Deterministic log space is Reingold's theorem (2008). For **directed** graphs, membership in $\mathrm{L}$ is equivalent to $\mathrm{L} = \mathrm{NL}$ and is open.

> [!trap]- "Immerman-Szelepcsényi shows $\mathrm{L} = \mathrm{NL}$" (or "$\mathrm{NP} = \mathrm{coNP}$").
> It shows only that nondeterministic space classes are closed under complement. Determinism versus nondeterminism for log space, and $\mathrm{NP}$ versus $\mathrm{coNP}$, remain open.

### [[L21 Hierarchy Theorems, BPP and Interactive Proofs#Exam traps|L21 Hierarchy Theorems, BPP and Interactive Proofs]]

> [!trap]- "In inductive counting, $v \in R_{d+1}$ iff some $u \in R_d$ has an edge to $v$."
> Also $v = u$ itself counts: $R_d \subseteq R_{d+1}$ because paths have length *at most* $d+1$. The slide's step "if $u$ has an edge to $t$" silently assumes this; write "$u = v$ or $(u,v) \in E$" (Sipser's version) unless every node has a self-loop.

> [!trap]- "The space hierarchy shows $\mathrm{SPACE}(n) \subsetneq \mathrm{SPACE}(2n)$."
> $\mathrm{SPACE}(f)$ already means $O(f)$ space, so $\mathrm{SPACE}(n) = \mathrm{SPACE}(2n)$. The theorem needs $f = o(g)$.

> [!trap]- "The time hierarchy separates $\mathrm{TIME}(f)$ from $\mathrm{TIME}(g)$ whenever $f = o(g)$."
> Sipser's theorem needs $f = o(g/\log g)$ and $g$ time constructible. Without the log gap the theorem is silent (it does not say the classes are equal).

> [!trap]- "The hierarchy theorems can separate P from NP, or L from P."
> They compare the same kind of resource (deterministic space with deterministic space, deterministic time with deterministic time). $\mathrm{P} \subsetneq \mathrm{EXPTIME}$ and $\mathrm{NL} \subsetneq \mathrm{PSPACE}$ are what they give; P vs NP and L vs P remain open.

> [!trap]- "Amplification gives one machine whose error is below $2^{-p(n)}$ for every polynomial $p$."
> The quantifiers go the other way: for each fixed polynomial $p$ there is a polynomial-time $M_2$ (with $O(p(n))$ runs) whose error is at most $2^{-p(n)}$. The slide's shorthand "$\epsilon_2 < 2^{-\mathrm{poly}(n)}$" means exactly this. Error 0 is never reached this way.

> [!trap]- "BPP machines guess like NP machines, so $\mathrm{NP} \subseteq \mathrm{BPP}$."
> NP needs only one accepting branch among exponentially many; BPP needs a $2/3$ majority. $\mathrm{NP} \subseteq \mathrm{BPP}$ is open and widely believed false. What is known is $\mathrm{RP} \subseteq \mathrm{NP}$.

> [!trap]- "$\overline{ISO} \in \mathrm{IP}$, so $\overline{ISO} \in \mathrm{NP}$."
> An interactive proof is not a certificate: it relies on the verifier's secret randomness and on interaction. Whether $\overline{ISO} \in \mathrm{NP}$ is open.

> [!trap]- "IP allows an all-powerful prover, so IP contains undecidable languages."
> $\mathrm{IP} = \mathrm{PSPACE}$. The verifier's polynomial-time checks limit what any prover can certify.

### [[L22 Interactive Proofs and Sharp SAT#Exam traps|L22 Interactive Proofs and Sharp SAT]]

> [!trap]- "If $p \ne q$ have degree $d$, then $\Pr[w(r) = 0] = d/n$ for $w = p - q$ and random $r \in \mathbb{Z}_n$."
> The slide's "$=$" should be "$\le$": $w$ has *at most* $d$ roots, possibly fewer (for example $w = x^2 + 1$ over $\mathbb{F}_7$ has none). Likewise the success probability after $k$ independent repetitions is **at least** $1 - (d/n)^k$, not equal to it. And $n$ must be prime for $\mathbb{Z}_n$ to be a field.

> [!trap]- "Schwartz-Zippel holds over $\mathbb{Z}_n$ for any $n$."
> The slide states it for $\mathbb{Z}_n$; it needs a field (or at least an integral domain). Over $\mathbb{Z}_8$, $4x$ vanishes on half the points. State it as: over a field $\mathbb{F}$, sample set $S$, each variable of degree $\le d$ gives $md/|S|$; total degree $D$ gives $D/|S|$.

> [!trap]- "A nonzero polynomial in $m$ variables of degree $d$ in each variable vanishes with probability at most $d/q$."
> That is the one-variable bound. With $m$ variables the per-variable form gives $md/q$ (and $xy$ over $\mathbb{F}_q$ really does vanish with probability $(2q-1)/q^2 > 1/q$).

> [!trap]- "The verifier catches a lie at the first round where it is told something false."
> A crooked prover never fails a sum check if it is careful; it sends a patched $g_i$ that adds up correctly. The lie moves down the path and is caught only by the final evaluation, unless it is washed out by a lucky $r_i$.

> [!trap]- "Checking the degree of $g_i$ is a formality."
> Without it, a prover can interpolate a degree-$(q-1)$ polynomial that agrees with the truth everywhere except at 0, and is rejected only if every $r_i$ is 0 (Problem 22.2).

> [!trap]- "Any modulus $q > 2^m$ will do."
> It must be prime (a field) and it must exceed both $2^m$ and $k$ (Problem 22.3). It must also be large compared with $\sum_i d_i \le |\phi|$, or the soundness bound is useless. The slide's estimate $m|\phi|/2^m \le 1/m$ quietly assumes $|\phi|$ is small compared with $2^m$; a prime $q > \max(2^m, 3|\phi|)$ is safe in general.

> [!trap]- "#SAT $\in$ IP shows that coNP $=$ NP" or "IP $\subseteq$ NP because the prover could write down the conversation."
> A transcript is convincing only because the verifier's coins were chosen *after* the prover committed to each $g_i$. A written transcript lets the prover pick the $r_i$ too, so it is not a certificate. In fact IP $=$ PSPACE, which is believed much larger than NP.

> [!trap]- "#SAT is NP-complete."
> #SAT is coNP-hard and in PSPACE. It is not known to be in NP; the counting *function* #φ is #P-complete (Valiant 1979), a different notion from NP-completeness of a language.


## Related

- [[Proof Techniques]]
- [[Reduction Atlas]]
- [[Complexity Class Zoo]]
- [[Midterm Review]]
- [[Final Review]]
- [[Course Map]]
