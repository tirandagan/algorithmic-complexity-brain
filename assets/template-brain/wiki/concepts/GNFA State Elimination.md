---
type: "concept"
title: "GNFA State Elimination"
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
  - "[[L04 GNFAs and the Pumping Lemma]]"
  - "[[Regular Expressions and Kleene's Theorem]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Nondeterministic Finite Automata]]"
  - "[[Lab Hub]]"
source_urls:
  - "https://doi.org/10.1109/PGEC.1963.263416"
  - "https://doi.org/10.1109/TEC.1960.5221603"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1016/S0022-0000(76)80034-7"
  - "https://doi.org/10.1007/978-3-540-70583-3_4"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=re-equiv"
---

# GNFA State Elimination

State elimination turns any DFA into an equivalent regular expression. You relabel edges with regular expressions, add a fresh start and a fresh accept state, and then **rip out** interior states one at a time. Each rip replaces every two-step detour $q_i \to q_{\text{rip}}^{+} \to q_j$ by one edge labelled $R_4 \cup R_1R_2^*R_3$. When only the start and accept states remain, the label on the single edge between them is the answer. This proves Lemma 1.60, the hard half of [[Regular Expressions and Kleene's Theorem]].

> [!definition] Definition 1.64 (Sipser): Generalized NFA
> A GNFA is a 5-tuple $G = (Q, \Sigma, \delta, q_{\text{start}}, q_{\text{accept}})$ with $\delta : (Q - \{q_{\text{accept}}\}) \times (Q - \{q_{\text{start}}\}) \to \mathcal{R}$, where $\mathcal{R}$ is the set of regular expressions over $\Sigma$ and $q_{\text{accept}} \ne q_{\text{start}}$. So the start state has no incoming edges, the accept state has no outgoing edges, and every other ordered pair (self-loops included) carries exactly one label, possibly $\emptyset$. $G$ **accepts** $w$ if $w = w_1\cdots w_k$ with each $w_i\in\Sigma^*$ and there are states $q_0 = q_{\text{start}}, q_1, \dots, q_k = q_{\text{accept}}$ with $w_i \in L(\delta(q_{i-1}, q_i))$.

> [!definition] The rip rule and Claim 1.65 (Sipser)
> To remove $q_{\text{rip}}$, for every $q_i \in Q' - \{q_{\text{accept}}\}$ and $q_j \in Q' - \{q_{\text{start}}\}$ (where $Q' = Q - \{q_{\text{rip}}\}$, and $q_i = q_j$ allowed) set
> $$\delta'(q_i, q_j) = (R_1)(R_2)^*(R_3) \cup (R_4),\quad R_1 = \delta(q_i, q_{\text{rip}}),\ R_2 = \delta(q_{\text{rip}}, q_{\text{rip}}),\ R_3 = \delta(q_{\text{rip}}, q_j),\ R_4 = \delta(q_i, q_j).$$
> **Claim 1.65:** the expression returned by repeating this until two states remain describes $L(G)$, for every choice of elimination order.

## Intuition

Think of the GNFA as a road map whose roads are labelled with "the set of words you can spell while driving this road". Closing an intersection $q_{\text{rip}}$ is safe if you build a bypass for every pair of neighbours: from $q_i$ you either drove straight to $q_j$ ($R_4$) or entered the intersection ($R_1$), circled it any number of times ($R_2^*$) and left toward $q_j$ ($R_3$). The language never changes; only the number of intersections shrinks. The proof of Claim 1.65 is induction on $|Q|$: an accepting path through $G$ that visits $q_{\text{rip}}$ is a path through $G'$ that uses the bypass, and every bypass edge in $G'$ expands back into a path of $G$.

## Picture

![[L04-gnfa-rip-surgery.svg]]
*Notice: the bypass label always keeps the old direct label $R_4$, and the same surgery must be applied to every ordered pair of neighbours, including $(q_j, q_i)$ and each self-loop.*

```mermaid
flowchart LR
    subgraph Before["Before ripping"]
        I1["q_i"] -->|"R1"| RIP["q_rip"]
        RIP -->|"R2 (self-loop)"| RIP
        RIP -->|"R3"| J1["q_j"]
        I1 -->|"R4"| J1
    end
    subgraph After["After ripping"]
        I2["q_i"] -->|"R1 R2* R3 ∪ R4"| J2["q_j"]
    end
    Before --> After
```
*Notice: four labels collapse into one; if $R_2 = \emptyset$ the star contributes $\emptyset^* = \epsilon$, so the bypass is just $R_1R_3 \cup R_4$.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> s
    s --> 1: ε
    1 --> 2: a
    1 --> 3: b
    2 --> 1: a
    2 --> 2: b
    3 --> 2: a
    3 --> 1: b
    2 --> acc: ε
    3 --> acc: ε
    acc --> [*]
```
*Notice: Sipser's 3-state DFA (L04 slides 6 to 9) after Step 1. All other required GNFA edges carry $\emptyset$ and are omitted.*

## Example and non-example

**Example: order 3, 2, 1 on the GNFA above.**
1. Rip 3. Its only entering edge is $1 \xrightarrow{b} 3$; it has no self-loop ($\emptyset^* = \epsilon$); it exits to 2 on $a$, to 1 on $b$, to acc on $\epsilon$. New labels: $(1,2): a \cup ba$; $(1,1): bb$; $(1,\text{acc}): b$.
2. Rip 2. Entering: $(1,2) = a\cup ba$; self-loop $b$; exits to 1 on $a$ and to acc on $\epsilon$. New labels: $(1,1): bb \cup (a\cup ba)b^*a$; $(1,\text{acc}): b \cup (a\cup ba)b^*$.
3. Rip 1. Entering only from $s$ with $\epsilon$; so $(s,\text{acc}) = \big(bb\cup(a\cup ba)b^*a\big)^*\big(b\cup(a\cup ba)b^*\big)$.

The [GNFA elimination lab](../../labs/gnfa-elimination.html) counts this at 27 symbols. Sipser's order 1, 2, 3 yields the textbook answer of Example 1.68 (with the unions written in a different order), $a(b\cup aa)^* \cup (b\cup a(b\cup aa)^*ab)(bb\cup(a\cup ba)(b\cup aa)^*ab)^*(\epsilon\cup(a\cup ba)(b\cup aa)^*)$ at 61 symbols, and order 2, 1, 3 gives 64. Same language, very different sizes.

**Non-example:** ripping $q_{\text{start}}$ or $q_{\text{accept}}$ is not allowed, and a "GNFA" whose start state has an incoming edge (for instance the raw DFA with its original start state kept as start) breaks the base case, because the final two-state machine would need a loop at the start.

## How it is used

1. **Proof of Lemma 1.60** (regular $\Rightarrow$ described by a regular expression): DFA $\to$ GNFA (add $s$, $a$, $\epsilon$-edges, union parallel edges, fill $\emptyset$) $\to$ rip until two states $\to$ read the label.
2. **Order heuristic:** rip states with few non-$\emptyset$ neighbours first; their bypasses touch few pairs. Simplify as you go with $R\cup\emptyset = R$, $R\emptyset = \emptyset$, $R\epsilon = R$, $\emptyset^* = \epsilon$.
3. **Designing regular expressions:** when a direct regex is hard to see, first draw a small DFA (often easy), then eliminate. This is a legitimate strategy for [[PS2 Problem 1 Coaching]] style problems.
4. **Path algebra:** the recurrence $R^{k}_{ij} = R^{k-1}_{ij} \cup R^{k-1}_{ik}(R^{k-1}_{kk})^*R^{k-1}_{kj}$ of Kleene and McNaughton-Yamada is Floyd-Warshall over regular expressions; state elimination is its graph-surgery form (Brzozowski and McCluskey 1963). The same algebra powers dataflow path expressions in compilers.
5. **Size:** each rip can roughly quadruple the expression, so the output can be $2^{O(n)}$ long. This is unavoidable in the worst case ([Ehrenfeucht and Zeiger 1976](https://doi.org/10.1016/S0022-0000(76)80034-7); over a binary alphabet [Gruber and Holzer 2008](https://doi.org/10.1007/978-3-540-70583-3_4)).

## Common mistakes

- Updating $(q_i, q_j)$ but forgetting $(q_j, q_i)$, or forgetting the self-loop update $(q_i, q_i)$ through $q_{\text{rip}}$ (L04 slide 8: "Must also separately consider $(q_j, q_i)$").
- Dropping $R_4$: the new label must **contain** the old one.
- Writing $R_1R_2R_3$ instead of $R_1R_2^*R_3$, which forbids circling zero or several times.
- Treating a missing edge as $\epsilon$ instead of $\emptyset$; a missing edge means "no way through", and $\emptyset$ absorbs concatenation.
- Forgetting to union parallel DFA edges ($a, b$ becomes $a\cup b$) before starting.
- Iterating over the old state set $Q$ instead of $Q'$ when updating (a typo on L04 slide 11; Sipser restricts to $Q'$).

## Where it appears

- [[L04 GNFAs and the Pumping Lemma]]: Definition 1.64, CONVERT($G$), Claim 1.65 and the full Sipser example.
- [[L03 NFA to DFA and Regular Expressions]]: poses the question "is there a systematic way to convert DFAs?" that this answers.
- [[L01 Introduction and Deterministic Finite Automata]]: supplies the DFAs that get converted.
- [[L02 Regular Operations and NFAs]]: the $\epsilon$-edges added in Step 1 are the same free moves.

> [!lab] Try it
> [Open the GNFA elimination lab](../../labs/gnfa-elimination.html): pick a preset, rip states in any order, and watch the regex length change. Companion app: [Equivalence with finite automata](https://computation-theory-app.vercel.app/learn?topic=re-equiv).

## Sources

- Brzozowski, J. A., and McCluskey, E. J. (1963). Signal flow graph techniques for sequential circuit state diagrams. [link](https://doi.org/10.1109/PGEC.1963.263416)
- McNaughton, R., and Yamada, H. (1960). Regular expressions and state graphs for automata. [link](https://doi.org/10.1109/TEC.1960.5221603)
- Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. Automata Studies. [link](https://doi.org/10.1515/9781400882618-002)
- Ehrenfeucht, A., and Zeiger, H. P. (1976). Complexity measures for regular expressions. [link](https://doi.org/10.1016/S0022-0000(76)80034-7)
- Gruber, H., and Holzer, M. (2008). Finite automata, digraph connectivity, and regular expression size. [link](https://doi.org/10.1007/978-3-540-70583-3_4)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §1.3 (Lemma 1.60, Definition 1.64, Claim 1.65). [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[L04 GNFAs and the Pumping Lemma]]
- [[Regular Expressions and Kleene's Theorem]]
- [[Deterministic Finite Automata]]
- [[Nondeterministic Finite Automata]]
- [[Subset Construction]]
- [[L03 NFA to DFA and Regular Expressions]]
- [[PS2 Problem 1 Coaching]]
- [[Lab Hub]]
