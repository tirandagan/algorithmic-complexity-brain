---
type: "concept"
title: "Context-Free Grammars"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "2.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L05 Context-Free Grammars]]"
  - "[[Chomsky Normal Form]]"
  - "[[Pushdown Automata]]"
  - "[[CFG-PDA Equivalence]]"
  - "[[Pumping Lemma for Context-Free Languages]]"
  - "[[Regular Expressions and Kleene's Theorem]]"
source_urls:
  - "https://doi.org/10.1109/TIT.1956.1056813"
  - "https://doi.org/10.1016/S0019-9958(59)90362-6"
  - "https://doi.org/10.1145/367236.367262"
  - "https://doi.org/10.1145/355588.365140"
  - "https://doi.org/10.1145/321127.321132"
  - "https://doi.org/10.1145/321138.321145"
  - "https://doi.org/10.1145/368959.368993"
  - "https://doi.org/10.1145/321356.321364"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Panini/"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=context-free"
  - "https://computation-theory-app.vercel.app/learn?topic=cfg-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=cfg-lab"
---

# Context-Free Grammars

A context-free grammar (CFG) generates strings by repeatedly replacing one variable with the right-hand side of one of its rules, no matter what surrounds that variable. That freedom from context is exactly what lets a grammar express **nesting**: matched parentheses, $0^n1^n$, `begin ... end` blocks, an `if` inside an `if`. Every derivation is secretly a parse tree, and the tree (not the order in which you rewrote symbols) is what carries meaning. A grammar is **ambiguous** when one string has two different trees.

> [!definition] Definition 2.2 (Sipser): Context-free grammar
> A CFG is a 4-tuple $G = (V, \Sigma, R, S)$: a finite set $V$ of **variables**, a finite set $\Sigma$ of **terminals** disjoint from $V$, a finite set $R$ of **rules** $A \to w$ with $A \in V$ and $w \in (V \cup \Sigma)^*$, and a **start variable** $S \in V$.
> For a rule $A \to w$ and strings $u, v \in (V \cup \Sigma)^*$, $uAv \Rightarrow uwv$ ($uAv$ **yields** $uwv$). $u \Rightarrow^* v$ ($u$ **derives** $v$) if $u = v$ or a finite chain of yields leads from $u$ to $v$, so $\Rightarrow^*$ is the reflexive-transitive closure of $\Rightarrow$ (the L05 slide says "transitive closure"; zero steps are allowed). The language is $L(G) = \{w \in \Sigma^* : S \Rightarrow^* w\}$, and a language is **context-free** (a CFL) if some CFG generates it.

> [!definition] Definition 2.7 (Sipser): Ambiguity
> A derivation is **leftmost** if every step replaces the leftmost remaining variable. A string $w$ is derived **ambiguously** in $G$ if it has two or more different leftmost derivations, equivalently two or more different parse trees. $G$ is **ambiguous** if it generates some string ambiguously. A CFL is **inherently ambiguous** if every grammar for it is ambiguous, e.g. $\{0^i1^j2^k : i = j \text{ or } j = k\}$ (Parikh 1966).

## Intuition

- A variable names a *kind of phrase*; the rule $A \to w$ says "one way to build an $A$ is $w$". Context-free means the rewrite of $A$ never looks at its neighbours.
- Recursion **through the middle**, as in $S \to 0S1$, plants matching symbols on both sides of a hole. A DFA reading left to right would need to count without bound; the grammar just keeps the hole open.
- Many derivations share one parse tree: they differ only in which variable was expanded first. Fixing "always expand the leftmost variable" picks one derivation per tree, which is why ambiguity is defined through leftmost derivations or trees.
- Every regular language is context-free: give each DFA state $q$ a variable $Q_q$, add $Q_q \to a\,Q_{\delta(q,a)}$ for each transition and $Q_f \to \epsilon$ for each accept state (L05 slide 23). The result is a **right-linear** grammar, and right-linear grammars generate exactly the regular languages.

## Picture

![[L05-ambiguity-and-cnf.svg]]
*Notice: the one-variable expression grammar gives $a + b \times c$ two trees with different values (14 and 20 when $a, b, c = 2, 3, 4$); stratifying into EXPR, TERM, FACTOR forces the single tree that respects precedence.*

```mermaid
flowchart TD
  S1["S"] --> z1["0"]
  S1 --> S2["S"]
  S1 --> o1["1"]
  S2 --> z2["0"]
  S2 --> o2["1"]
```
*Notice: the parse tree of $0011$ under $S \to 0S1 \mid 01$. Reading the leaves left to right gives the derived string; the inner $S$ is the "hole" that keeps the 0s and 1s matched.*

## Example and non-example

**Example ($\{0^i\#1^i : i \ge 0\}$, L05 slides 8 and 10).** $A \to 0A1 \mid B$, $B \to \#$. Derivation of $00\#11$: $A \Rightarrow 0A1 \Rightarrow 00A11 \Rightarrow 00B11 \Rightarrow 00\#11$. (The slide also lists $A \to 0B1$, which is redundant given $A \to 0A1$ and $A \to B$.)

**Example (ambiguous versus unambiguous, L05 slides 20 and 21).** $S \to \epsilon \mid SS \mid (S)$ generates the balanced parentheses but gives $()()()$ a left-branching and a right-branching tree. The grammar $B \to (RB \mid \epsilon$, $R \to (RR \mid )$ generates the same language with exactly one tree per string; it is LL(1), so a parser can choose each rule from one symbol of lookahead.

**Non-example (not a CFL).** $\{a^nb^nc^n : n \ge 0\}$ has no CFG at all: [[Pumping Lemma for Context-Free Languages]] refutes it with $s = a^pb^pc^p$.

**Non-example (not a CFG).** A rule such as $AB \to BA$ has two symbols on its left side, so it rewrites *in context*. Such rules belong to context-sensitive (Type 1) or unrestricted (Type 0) grammars in the Chomsky hierarchy, not to CFGs.

## How it is used

1. **Design by decomposition.** Split the language into a union, or each string into nested or concatenated blocks whose counts match. Example: $\{a^ib^jc^k : i = j \text{ or } j = k\} = \{a^ib^ic^k\} \cup \{a^ib^jc^j\}$ gives $S \to S_1 \mid S_2$, $S_1 \to XC$, $X \to aXb \mid \epsilon$, $C \to cC \mid \epsilon$, $S_2 \to AY$, $A \to aA \mid \epsilon$, $Y \to bYc \mid \epsilon$ (necessarily ambiguous on $a^nb^nc^n$, since this language is inherently ambiguous).
2. **Prove $L(G) = L$ by two inclusions.** $L(G) \subseteq L$: induction on derivation length with an invariant on sentential forms (for example "every sentential form is $0^kS1^k$ or $0^k1^k$"). $L \subseteq L(G)$: for each $w \in L$, build a derivation, usually by induction on $|w|$.
3. **Prove ambiguity** by exhibiting one string with two distinct leftmost derivations (or trees). **Prove unambiguity** by showing the string's shape forces every rule choice, then inducting.
4. **Closure constructions** (L06 slides 13 to 15). Rename variables apart, add a fresh start $S$: union $S \to S_1 \mid S_2$, concatenation $S \to S_1S_2$, star $S \to S_1S \mid \epsilon$.
5. **Switch representation** when it helps: CFG to [[Chomsky Normal Form]] for algorithms (CYK, deciding $A_{\text{CFG}}$), CFG to PDA for machine arguments ([[CFG-PDA Equivalence]]).

## Common mistakes

> [!trap] "Two different derivations of $w$ prove the grammar ambiguous."
> Two derivations that expand the same tree in a different order are not evidence. You need two different **trees**, or two different **leftmost** derivations.

> [!trap] "$S \to 0S1 \mid 01$ generates $\{0^n1^n : n \ge 0\}$."
> It misses $\epsilon$. The language is $\{0^n1^n : n \ge 1\}$; add $S \to \epsilon$ (and drop $01$) for $n \ge 0$.

> [!trap] "An ambiguous grammar means an inherently ambiguous language."
> Ambiguity belongs to a grammar. Balanced parentheses has both an ambiguous and an unambiguous grammar. Only languages like $\{0^i1^j2^k : i = j \text{ or } j = k\}$ are inherently ambiguous.

> [!trap] "CFLs are closed under intersection and complement, like regular languages."
> They are closed under $\cup$, $\circ$, $*$ and under intersection with a *regular* language, but not under $\cap$ or complement: $\{a^ib^ic^j\} \cap \{a^ib^jc^j\} = \{a^ib^ic^i\}$.

> [!trap] "A program can check a grammar for ambiguity."
> Deciding whether a CFG is ambiguous is undecidable (Cantor 1962, Floyd 1962, by reduction from the Post Correspondence Problem). So is deciding whether its language is inherently ambiguous.

## Where it appears

- [[L05 Context-Free Grammars]]: definitions, derivations, parse trees, ambiguity, regular languages as CFLs, CNF.
- [[L06 CFL Pumping Lemma and Pushdown Automata]]: closure properties and the pumping lemma proved on parse trees.
- [[L07 PDA and CFG Equivalence]]: every CFG becomes a PDA and back.
- [[L09 Church-Turing Thesis and Decidability]]: $A_{\text{CFG}}$ and $E_{\text{CFG}}$ are decidable.
- [[L12 The Computation History Method]]: $ALL_{\text{CFG}}$ is undecidable.
- [[L13 Time Complexity]]: every CFL is in P (CYK).
- [[PS3 Problem 1 Coaching]]: classify two languages and give a CFG or PDA for the context-free one.

## Sources

- Chomsky, N. (1956). Three models for the description of language. [link](https://doi.org/10.1109/TIT.1956.1056813)
- Chomsky, N. (1959). On certain formal properties of grammars. [link](https://doi.org/10.1016/S0019-9958(59)90362-6)
- Naur, P. (ed.) (1960). Report on the Algorithmic Language ALGOL 60. [link](https://doi.org/10.1145/367236.367262)
- Knuth, D. E. (1964). Backus Normal Form vs. Backus Naur Form. [link](https://doi.org/10.1145/355588.365140)
- Ginsburg, S., and Rice, H. G. (1962). Two families of languages related to ALGOL. [link](https://doi.org/10.1145/321127.321132)
- Cantor, D. G. (1962). On the ambiguity problem of Backus systems. [link](https://doi.org/10.1145/321138.321145)
- Floyd, R. W. (1962). On ambiguity in phrase structure languages. [link](https://doi.org/10.1145/368959.368993)
- Parikh, R. J. (1966). On context-free languages. [link](https://doi.org/10.1145/321356.321364)
- O'Connor, J. J., and Robertson, E. F. MacTutor biography of Panini. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Panini/)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §2.1. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[Chomsky Normal Form]]
- [[Pushdown Automata]]
- [[CFG-PDA Equivalence]]
- [[Pumping Lemma for Context-Free Languages]]
- [[Regular Expressions and Kleene's Theorem]]
- [[Regular Operations and Closure Properties]]
- [[Post Correspondence Problem]]
- [[L05 Context-Free Grammars]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
