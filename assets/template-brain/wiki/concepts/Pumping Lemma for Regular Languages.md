---
type: "concept"
title: "Pumping Lemma for Regular Languages"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L04 GNFAs and the Pumping Lemma]]"
  - "[[Myhill-Nerode and DFA Minimization]]"
  - "[[Pumping Lemma for Context-Free Languages]]"
  - "[[Deterministic Finite Automata]]"
  - "[[Proof Techniques]]"
source_urls:
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
  - "https://doi.org/10.1145/990524.990528"
  - "https://doi.org/10.1090/S0002-9939-1958-0135681-9"
  - "http://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=nonregular"
  - "https://computation-theory-app.vercel.app/learn?topic=pl-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=pl-lab"
---

# Pumping Lemma for Regular Languages

A DFA with $p$ states that reads $p$ or more symbols must revisit some state within its first $p$ steps, so the stretch of input between the two visits is a loop that can be skipped or repeated without changing the verdict. The pumping lemma turns this pigeonhole fact into a test that every regular language passes; a language that fails it is **not regular**. It is a one-way tool: passing the test proves nothing, and for an exact characterization you need [[Myhill-Nerode and DFA Minimization]].

> [!definition] Theorem 1.70 (Sipser): The pumping lemma
> If $A$ is regular, there is a number $p\ge 1$ (the pumping length) such that every $s\in A$ with $|s|\ge p$ can be written $s = xyz$ with
> 1. $xy^iz\in A$ for every $i\ge 0$,
> 2. $|y| > 0$, and
> 3. $|xy|\le p$.
>
> In quantifiers: $\exists p\ \forall s\in A,\ |s|\ge p\ \exists x,y,z\ \big(s = xyz \wedge |y|>0 \wedge |xy|\le p \wedge \forall i\ge 0:\ xy^iz\in A\big)$.
> To prove $A$ non-regular, show the negation: $\forall p\ \exists s\in A,\ |s|\ge p\ \forall x,y,z$ with $s = xyz,\ |y|>0,\ |xy|\le p\ \exists i\ge 0:\ xy^iz\notin A$.

> [!proof]- Proof sketch
> Let a DFA with $p$ states recognize $A$, and let $r_0, \dots, r_n$ be its run on $s$, $n\ge p$. Among $r_0, \dots, r_p$ ($p+1$ states) two coincide, say $r_j = r_l$ with $j<l\le p$. Put $x = s_1\cdots s_j$, $y = s_{j+1}\cdots s_l$, $z$ = the rest. Then $|y| = l - j > 0$, $|xy| = l\le p$, and since $\Delta(r_j, y) = r_j$, every $xy^iz$ ends in the same accept state $r_n$.

## Intuition

The lemma is a **game with alternating quantifiers** (L04 slide 20). The adversary, who claims $A$ is regular, picks $p$. You pick a string $s\in A$ with $|s|\ge p$, as a formula in $p$. The adversary splits $s = xyz$ subject to $|y|>0$ and $|xy|\le p$. You pick $i\ge 0$ and must land outside $A$. You win only with a strategy that beats **every** $p$ and **every** legal split. Condition 3 is your best friend: it pins $y$ inside the first $p$ symbols, so a well-chosen $s$ (like $0^p1^p$) leaves the adversary no room.

## Picture

![[L04-pumping-merry-go-round-anim.svg]]
*Notice: the first repeated state appears within the first $p$ transitions, which is exactly why $|xy|\le p$; pumping down ($i=0$) skips the loop entirely.*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q: x
    q --> q: y (the merry-go-round)
    q --> qf: z
    qf --> [*]
```
*Notice: $\Delta(q_0, x) = q$, $\Delta(q, y) = q$, $\Delta(q, z) = q_f\in F$, so every $xy^iz$ reaches $q_f$ (L04 slide 17).*

```mermaid
flowchart LR
    A["Adversary: picks p"] --> B["You: pick s in A, |s| >= p"]
    B --> C["Adversary: any split s = xyz, |y| > 0, |xy| <= p"]
    C --> D["You: pick i >= 0 with xy^i z not in A"]
    D --> E["Every split loses, so A is not regular"]
```
*Notice: you never choose $p$ or the split; you only choose $s$ and $i$, and $i$ may depend on the split.*

## Example and non-example

**Example 1 (pump down).** $A = \{0^i1^j : i > j\}$. Take $s = 0^{p+1}1^p\in A$. Since $|xy|\le p$, $y = 0^k$ with $k\ge 1$. Pumping **up** only adds 0s and stays in $A$; pump **down**: $xz = 0^{p+1-k}1^p$ has at most $p$ zeros against $p$ ones, so $xz\notin A$.

**Example 2 (pick $i$ cleverly).** $A = \{0^n : n \text{ prime}\}$ (L04 slide 23). Take $s = 0^m$ for a prime $m\ge\max(p,2)$, and let $|y| = k\ge 1$. Pumping to $i = 2$ gives length $m+k$, which may be prime. Pumping to $i = m+1$ gives length $m + mk = m(1+k)$, a product of two integers $\ge 2$, so composite.

**Non-example 1: looks like counting, but regular.** $D = \{w\in\{0,1\}^* : w \text{ has as many } 01 \text{ as } 10 \text{ substrings}\}$ (L04 slide 15). Occurrences of 01 and 10 alternate, so $D = 0\Sigma^*0\cup 1\Sigma^*1\cup\{\epsilon,0,1\}$, recognized by a 5-state DFA. Any pumping attempt fails because $D$ really is regular.

**Non-example 2: pumpable, yet not regular.** $L = \{c^ma^nb^n : m\ge 1, n\ge 0\}\cup\{a^jb^k : j,k\ge 0\}$ satisfies the lemma with $p = 1$: pump the first symbol ($y = c$, or $y = a$, or $y = b$); deleting the only $c$ lands in the second part. Yet the prefixes $ca^n$ are pairwise distinguishable ($ca^m\cdot b^m\in L$ but $ca^n\cdot b^m\notin L$ for $n\ne m$), so by Myhill-Nerode $L$ is not regular. The lemma is **necessary, not sufficient**.

## How it is used

1. **Five-step non-regularity template** (L04 slide 20): assume regular; let $p$ be the pumping length; choose $s\in A$, $|s|\ge p$; show every legal split fails for some $i$; conclude.
2. **Choosing $s$:** put the "hard part" in the first $p$ symbols ($0^p1^p$, $a^pbc^{p+1}$), and check $s\in A$ and $|s|\ge p$ for **every** $p\ge 1$.
3. **Closure first, pumping second:** intersect with a regular language to strip noise. For $\{w : \#_a(w) = \#_b(w)\}$, intersecting with $a^*b^*$ gives $\{a^nb^n\}$; if the original were regular, so would be the intersection.
4. **Decision procedures** from the same loop argument: a $p$-state DFA accepts some string iff it accepts one of length $<p$, and accepts infinitely many iff it accepts one with length in $[p, 2p)$; this is the engine behind deciding emptiness and finiteness for DFAs.

> [!lab] Try it
> [Open the pumping game](../../labs/pumping-game-regular.html): play the prover against an adversary on $\{0^n1^n\}$, $\{0^i1^j : i>j\}$, primes, and the regular 01/10 language. Companion app: [The pumping lemma](https://computation-theory-app.vercel.app/learn?topic=pl-intro), [Lab: Pump a string](https://computation-theory-app.vercel.app/learn?topic=pl-lab).

## Common mistakes

- **Choosing $p$ or the split yourself** ("let $p = 3$", "let $y = 0$"). Both belong to the adversary; your argument must cover all of them.
- **Never pumping down.** Condition 1 includes $i = 0$; for $\{0^i1^j : i>j\}$ it is the only winning move.
- **Using the lemma to prove a language regular.** Impossible; build a DFA, NFA or regex instead.
- **A string that is not in $A$, or too short.** $0^p1^p\notin\{0^i1^j : i>j\}$.
- **A string with a harmless loop.** For $\{\#_0 = \#_1\}$, $s = (01)^p$ lets the adversary take $y = 01$ and survive every $i$.
- **"Looks like counting, so non-regular."** Check whether the needed memory is bounded (the 01/10 language) before reaching for the lemma.

## Where it appears

- [[L04 GNFAs and the Pumping Lemma]]: statement, merry-go-round proof, $\{0^n1^n\}$ and primes, the 01/10 surprise.
- [[L01 Introduction and Deterministic Finite Automata]]: the DFA runs whose repeated states the proof exploits.
- [[L03 NFA to DFA and Regular Expressions]]: the same pigeonhole idea gives the $2^k$ lower bound for DFAs.
- [[L06 CFL Pumping Lemma and Pushdown Automata]]: the two-loop analogue for context-free languages (Bar-Hillel, Perles and Shamir 1961).
- [[L09 Church-Turing Thesis and Decidability]]: emptiness and finiteness of DFA languages are decidable by the loop argument.

## Sources

- Rabin, M. O., and Scott, D. (1959). Finite automata and their decision problems. [link](https://doi.org/10.1147/rd.32.0114)
- Bar-Hillel, Y., Perles, M., and Shamir, E. (1961). On formal properties of simple phrase structure grammars. [link](https://doi.org/10.1524/stuf.1961.14.14.143)
- Nerode, A. (1958). Linear automaton transformations. [link](https://doi.org/10.1090/S0002-9939-1958-0135681-9)
- Jaffe, J. M. (1978). A necessary and sufficient pumping lemma for regular languages. [link](https://doi.org/10.1145/990524.990528)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §1.4 (Theorem 1.70). [link](http://www-math.mit.edu/~sipser/book.html)

## Related

- [[L04 GNFAs and the Pumping Lemma]]
- [[Myhill-Nerode and DFA Minimization]]
- [[Pumping Lemma for Context-Free Languages]]
- [[Deterministic Finite Automata]]
- [[Regular Operations and Closure Properties]]
- [[PS2 Problem 3 Coaching]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Lab Hub]]
