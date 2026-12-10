---
type: "concept"
title: "Computation History Method"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "5.1, 5.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L12 The Computation History Method]]"
  - "[[Post Correspondence Problem]]"
  - "[[Linear Bounded Automata]]"
  - "[[Mapping Reducibility]]"
  - "[[Cook-Levin Theorem]]"
source_urls:
  - "http://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1090/S0002-9904-1946-08555-9"
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
  - "https://doi.org/10.2307/1970289"
  - "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=reducibility"
  - "https://computation-theory-app.vercel.app/learn?topic=pcp-intro"
---

# Computation History Method

**The computation history method proves a problem undecidable by making its witness an accepting computation history of a Turing machine.** Given $\langle M, w\rangle$, you build an object (an LBA, a grammar, a set of dominoes, a polynomial) whose "yes" certificate exists exactly when $M$ has an accepting history on $w$. Because a history is a finite string checked by local 3-cell rules, surprisingly weak devices can verify it, so $A_{\text{TM}}$ reduces to questions about those devices.

> [!definition] Definition 5.5 (Sipser): Accepting computation history
> For a TM $M$ and input $w$, an **accepting computation history** is a finite sequence of configurations $C_1, \dots, C_\ell$ with $C_1 = q_0w$, each $C_{i+1}$ obtained from $C_i$ by one legal move of $\delta$, and $C_\ell$ accepting. It is encoded as the string $C_1\#C_2\#\cdots\#C_\ell$ (Sipser's PCP proof also adds outer `#`s). A deterministic $M$ has at most one; if $M$ does not accept $w$, it has none.
>
> **The method:** to show $B$ undecidable, give a computable map $\langle M, w\rangle \mapsto X_{M,w}$ such that "$X_{M,w}$ has the property" iff "some accepting history of $M$ on $w$ exists". Then $A_{\text{TM}} \le_m B$ or $A_{\text{TM}} \le_m \overline{B}$.

## Intuition

A run of a TM is not a mysterious global object; it is a filmstrip. Two consecutive frames $C_i$ and $C_{i+1}$ differ only in a window of three cells around the head, so "is this filmstrip legal?" breaks into many tiny local checks. Anything that can perform local comparisons between adjacent frames can act as a film inspector: an LBA comparing symbols in place, a PDA comparing one pair with its stack, dominoes forcing the bottom row to be the next frame of the top row, integer arithmetic checking digits. Undecidability enters through the one thing these inspectors cannot bound: **how long the film is**. That is why the method fits problems "involving testing for the existence of some object" (slide 38).

## Picture

![[L12-computation-history.svg]]

```mermaid
flowchart LR
  A["Assume decider R for B"] --> B["S on ⟨M, w⟩ builds X(M,w)"]
  B --> C["X(M,w) has the property iff an accepting history exists"]
  C --> D["S runs R on X(M,w), keeps or flips the answer"]
  D --> E["S decides A_TM: contradiction"]
```
*The only creative step is the middle box: design $X_{M,w}$ so that its witness **is** the history.*

## Example and non-example

**Example ($E_{\text{LBA}}$, Sipser Theorem 5.10).** $B_{M,w}$ is an LBA that accepts its input $x$ iff $x$ is an accepting history of $M$ on $w$. Then $L(B_{M,w}) \ne \emptyset$ iff $M$ accepts $w$, so $A_{\text{TM}} \le_m \overline{E_{\text{LBA}}}$. The LBA needs no extra tape because the history it checks is its own input.

**Non-example ($A_{\text{LBA}}$, Sipser Theorem 5.9).** Here the input $w$ is fixed, so the LBA has only $qng^n$ configurations and any run longer than that loops. No unbounded history can be smuggled in, and $A_{\text{LBA}}$ is decidable. The method needs the witness length to be unbounded.

**Non-example (a CFG for the *valid* histories).** For fixed $M$ and $w$ the set of valid histories has at most one element, so it is trivially context-free, but no CFG for it can be computed from $\langle M, w\rangle$: since $E_{\text{CFG}}$ is decidable, that would decide $A_{\text{TM}}$ (intuitively, one stack cannot check every adjacent pair). The method still works for $\text{ALL}_{\text{CFG}}$ by flipping to the complement: a PDA can accept the *invalid* histories by guessing one defect.

## How it is used

1. **Pick the encoding.** Plain $C_1\#C_2\#\cdots$ for LBAs and dominoes; alternate reversal $\#C_1\#C_2^{\mathcal R}\#C_3\#\cdots$ for PDAs, so LIFO popping aligns adjacent blocks.
2. **Build the verifier** for: format, start configuration $q_0w$ (hard-wire $w$), accepting final configuration, and legal steps.
3. **Fix the polarity** and say which way the oracle's answer is used:
   - $\text{PCP}$, Hilbert's $D$: positive, $A_{\text{TM}} \le_m B$ (accept iff the oracle accepts).
   - $E_{\text{LBA}}$: $A_{\text{TM}} \le_m \overline{E_{\text{LBA}}}$ (accept iff the oracle **rejects**).
   - $\text{ALL}_{\text{CFG}}$: $A_{\text{TM}} \le_m \overline{\text{ALL}_{\text{CFG}}}$ (accept iff the oracle **rejects**).
4. **Argue both directions:** an accepting history gives a witness, and any witness can be decoded back into an accepting history.
5. **Bounded version.** Cap the history at $n^k$ steps and you get the Cook-Levin tableau ([[Cook-Levin Theorem]]); cap the space at $n^k$ and reachability between configurations becomes the TQBF formula of [[PSPACE-Completeness and TQBF]].

## Common mistakes

- Reducing in the wrong direction. Always reduce **from** $A_{\text{TM}}$ **to** the new problem; reducing the new problem to $A_{\text{TM}}$ proves nothing about undecidability.
- Forgetting the polarity flip for $E_{\text{LBA}}$ and $\text{ALL}_{\text{CFG}}$, or stating $A_{\text{TM}} \le_m E_{\text{LBA}}$ when the map really goes into the complement.
- Thinking the verifier needs as much space as $M$ uses. The history is the verifier's **input**, already written out.
- Forgetting that a deterministic $M$ has at most one accepting history, which makes $L(G_{M,w})$ cofinite (hence regular) when $M$ accepts. This breaks naive reductions to $\text{REG}_{\text{CFG}}$.
- Checking only the transitions and forgetting the start and accept conditions: without them the empty or a looping history slips through.

## Where it appears

- [[L12 The Computation History Method]]: PCP, $E_{\text{LBA}}$, $\text{ALL}_{\text{CFG}}$, and Hilbert's tenth problem.
- [[L14 NP and the Cook-Levin Theorem]]: the tableau is a polynomial-time history checked by $2\times3$ windows.
- [[L18 Space Complexity]]: configuration counting and the configuration graph.
- [[L19 PSPACE-Completeness]]: $\phi_{c_1,c_2,b}$ asserts reachability between configurations.
- Related tools: [[Post Correspondence Problem]], [[Linear Bounded Automata]], [[Mapping Reducibility]].

## Sources

- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §5.1 (Definition 5.5, Theorems 5.9, 5.10, 5.13), §5.2. [link](http://math.mit.edu/~sipser/book.html)
- Post, E. L. (1946). A Variant of a Recursively Unsolvable Problem. [link](https://doi.org/10.1090/S0002-9904-1946-08555-9)
- Bar-Hillel, Y., Perles, M. and Shamir, E. (1961). On Formal Properties of Simple Phrase Structure Grammars. [link](https://doi.org/10.1524/stuf.1961.14.14.143)
- Davis, M., Putnam, H. and Robinson, J. (1961). The Decision Problem for Exponential Diophantine Equations. [link](https://doi.org/10.2307/1970289)
- Sipser, M. (2020). 18.404J Theory of Computation, MIT OCW. [link](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)

## Related

- [[L12 The Computation History Method]]
- [[Post Correspondence Problem]]
- [[Linear Bounded Automata]]
- [[Mapping Reducibility]]
- [[Reducibility]]
- [[Diagonalization and the Halting Problem]]
- [[Cook-Levin Theorem]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
