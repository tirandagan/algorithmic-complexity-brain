---
type: "concept"
title: "Regular Expressions and Kleene's Theorem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L03 NFA to DFA and Regular Expressions]]"
  - "[[L04 GNFAs and the Pumping Lemma]]"
  - "[[GNFA State Elimination]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Regular Operations and Closure Properties]]"
source_urls:
  - "https://www.rand.org/pubs/research_memoranda/RM704.html"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1109/TEC.1960.5221603"
  - "https://doi.org/10.1145/321239.321249"
  - "https://doi.org/10.1145/363347.363387"
  - "https://doi.org/10.1016/S0022-0000(76)80034-7"
  - "https://doi.org/10.1007/978-3-540-70583-3_4"
  - "https://swtch.com/~rsc/regexp/regexp1.html"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=regular-expressions"
  - "https://computation-theory-app.vercel.app/learn?topic=re-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=re-equiv"
  - "https://computation-theory-app.vercel.app/learn?topic=re-lab"
---

# Regular Expressions and Kleene's Theorem

A regular expression is a finite formula built from single symbols, $\epsilon$ and $\emptyset$ with union, concatenation and star, and it names a language. **Kleene's theorem** says these formulas describe exactly the regular languages: every regular expression can be compiled into an NFA (then a DFA), and every DFA can be read back as a regular expression. Machines and formulas are two views of the same class, so you may design in whichever view is easier and convert at will.

> [!definition] Definition 1.52 (Sipser): Regular expression
> $R$ is a regular expression over $\Sigma$ if $R$ is (1) $a$ for some $a\in\Sigma$, denoting $\{a\}$; (2) $\epsilon$, denoting $\{\epsilon\}$; (3) $\emptyset$, denoting the empty language; (4) $(R_1\cup R_2)$; (5) $(R_1\circ R_2)$; or (6) $(R_1^*)$, where $R_1, R_2$ are regular expressions. Precedence, highest first: star, concatenation, union. Shorthands: $R^+ = RR^*$, and $\Sigma$ for $(a_1\cup\cdots\cup a_m)$.

> [!definition] Theorem 1.54 (Sipser; Kleene 1951/1956): Kleene's theorem
> A language is regular if and only if some regular expression describes it. Lemma 1.55 (RE $\to$ NFA) gives "if"; Lemma 1.60 (DFA $\to$ GNFA $\to$ RE) gives "only if".

## Intuition

A regular expression is a **recipe for generating** strings; an automaton is a **procedure for checking** them. Kleene's theorem says the recipe language and the checking machines have the same power. The RE $\to$ NFA direction is easy because the three regular operations are exactly the three NFA wiring tricks of [[L02 Regular Operations and NFAs]]: fork with $\epsilon$ for union, bridge with $\epsilon$ for concatenation, loop back with $\epsilon$ for star. The DFA $\to$ RE direction is harder because an arbitrary transition graph has cycles inside cycles; [[GNFA State Elimination]] untangles them one state at a time.

Algebra to keep at your fingertips (L03 slide 21): $R\cup\emptyset = R$, $R\circ\epsilon = R$, $R\circ\emptyset = \emptyset$, $\emptyset^* = \{\epsilon\}$, and $R\cup\epsilon = R$ iff $\epsilon\in L(R)$. So $\emptyset$ is the identity for union and the **absorber** for concatenation; $\epsilon$ is the identity for concatenation.

## Picture

```mermaid
flowchart LR
    RE["Regular expression R"] -->|"Lemma 1.55: Thompson/Sipser, O(size of R) states"| NFA["NFA"]
    NFA -->|"Thm 1.39: subset construction, up to 2^n states"| DFA["DFA"]
    DFA -->|"add s, a; label edges with REs"| GNFA["GNFA"]
    GNFA -->|"Lemma 1.60: rip states, possibly exponential"| RE
```
*Notice: the cycle closes, so all three formalisms describe the same class; but two of the arrows can blow up exponentially, so "equivalent" never means "equally succinct".*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q0: 0, 1
    q0 --> q1: 1
    q1 --> [*]
```
*Notice: a hand-built 2-state NFA for $(0\cup 1)^*1$. The mechanical construction would produce more states (one gadget per symbol and operator) but the same language.*

## Example and non-example

**Examples** (L03 slide 22, $\Sigma = \{0,1\}$):
- "Third-from-last bit is 1": $\Sigma^*1\Sigma\Sigma$. A five-character formula (with $\Sigma$ as shorthand), yet every DFA needs $2^3 = 8$ states (see [[Subset Construction]]).
- "Every 0 is followed by at least one 1": $1^*(01^+)^*$.
- "Starts with 0 followed only by 1s, or has no 0": $01^*\cup 1^* = (0\cup\epsilon)1^*$.
- "Length a multiple of 3": $(\Sigma\Sigma\Sigma)^*$.

**Non-examples:**
- $\{0^n1^n : n\ge 0\}$ has no regular expression: by Kleene's theorem it would be regular, contradicting the [[Pumping Lemma for Regular Languages]].
- The practical regex `^((0|1)*)\1$` uses a backreference and is **not** a regular expression in the Sipser sense: it matches exactly $\{ww : w\in\{0,1\}^*\}$, which is not regular (L04 slide 22). Matching with backreferences is NP-complete in general, as [Cox 2007](https://swtch.com/~rsc/regexp/regexp1.html) notes.

## How it is used

1. **Designing an expression by case partition.** Split the language by a structural feature (length 0, 1, at least 2; or the last two symbols), write one sub-expression per case, and union them. Then prove both inclusions: every generated string is in $L$, and every string of $L$ is generated.
2. **Prefix-free token decomposition.** For "delimited" languages (string literals, comments), describe the interior as $T^*$ for a set $T$ of tokens no one of which is a prefix of another; uniqueness of the left-to-right parse is what rules out premature closing delimiters. The parallel worked example is the escaped string-literal problem in [[L03 NFA to DFA and Regular Expressions#Practice problems]]; the graded relative is [[PS2 Problem 1 Coaching]] (hints only).
3. **Proving regularity** of a language: exhibiting any regular expression for it suffices (Lemma 1.55 does the rest).
4. **Structural induction.** To prove a property of all regular languages, induct over Definition 1.52: three base cases ($a$, $\epsilon$, $\emptyset$) and three inductive cases. The RE $\to$ NFA construction itself is such an induction, giving at most $2s(R) + k(R)$ states for $s(R)$ atoms and $k(R)$ operators, so $O(|R|)$.
5. **Fast matching.** Compile $R$ to an NFA and simulate the set of active states (Thompson 1968): $O(|R|\cdot|w|)$ time, no backtracking.

## Common mistakes

- Writing $R\circ\emptyset = R$ or $\emptyset^* = \emptyset$. Both are wrong: $R\circ\emptyset = \emptyset$ and $\emptyset^* = \{\epsilon\}$.
- Reading `0 ∪ 1*` as $(0\cup 1)^*$. Star binds tightest: it means $0\cup(1^*)$.
- Forgetting short strings ($\epsilon$, single symbols) when the case split is on "the last two symbols".
- Treating programming-language regex (backreferences, lookaround) as theory regular expressions.
- Believing DFA $\to$ RE is always small. The blowup is inherent: $\Omega(2^n)$ over large alphabets ([Ehrenfeucht and Zeiger 1976](https://doi.org/10.1016/S0022-0000(76)80034-7)) and $2^{\Omega(n)}$ even over a binary alphabet ([Gruber and Holzer 2008](https://doi.org/10.1007/978-3-540-70583-3_4)).
- Proving only one inclusion. A regex that generates only strings of $L$ but misses some is wrong.

## Where it appears

- [[L02 Regular Operations and NFAs]]: the union, concatenation and star NFA gadgets that Lemma 1.55 reuses.
- [[L03 NFA to DFA and Regular Expressions]]: Definition 1.52, the algebra rules, sample expressions and Part I of Kleene's theorem.
- [[L04 GNFAs and the Pumping Lemma]]: Part II (Lemma 1.60) via GNFAs, completing the DFA = NFA = RE triangle.
- [[L05 Context-Free Grammars]]: every regular language is context-free, so regular expressions are a special case of grammars.
- [[L19 PSPACE-Completeness]]: equivalence of regular expressions (with star) is PSPACE-complete (Stockmeyer and Meyer 1973), one reason the exponential conversions above cannot simply be avoided.

## Sources

- Kleene, S. C. (1951). Representation of Events in Nerve Nets and Finite Automata, RAND RM-704. [link](https://www.rand.org/pubs/research_memoranda/RM704.html)
- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. Automata Studies. [link](https://doi.org/10.1515/9781400882618-002)
- McNaughton, R., and Yamada, H. (1960). Regular expressions and state graphs for automata. [link](https://doi.org/10.1109/TEC.1960.5221603)
- Brzozowski, J. A. (1964). Derivatives of regular expressions. [link](https://doi.org/10.1145/321239.321249)
- Thompson, K. (1968). Programming techniques: Regular expression search algorithm. [link](https://doi.org/10.1145/363347.363387)
- Ehrenfeucht, A., and Zeiger, H. P. (1976). Complexity measures for regular expressions. [link](https://doi.org/10.1016/S0022-0000(76)80034-7)
- Gruber, H., and Holzer, M. (2008). Finite automata, digraph connectivity, and regular expression size. [link](https://doi.org/10.1007/978-3-540-70583-3_4)
- Cox, R. (2007). Regular Expression Matching Can Be Simple And Fast. [link](https://swtch.com/~rsc/regexp/regexp1.html)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §1.3. [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[L03 NFA to DFA and Regular Expressions]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[GNFA State Elimination]]
- [[Nondeterministic Finite Automata]]
- [[Subset Construction]]
- [[Regular Operations and Closure Properties]]
- [[Deterministic Finite Automata]]
- [[PS1 Problem 3 Coaching]]
- [[PS2 Problem 1 Coaching]]
- [[Proof Techniques]]
- [[Lab Hub]]
