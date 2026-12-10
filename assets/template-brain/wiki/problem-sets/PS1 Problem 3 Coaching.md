---
type: "coaching"
title: "PS1 Problem 3 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L03 NFA to DFA and Regular Expressions]]"
  - "[[Regular Expressions and Kleene's Theorem]]"
  - "[[GNFA State Elimination]]"
  - "[[L04 GNFAs and the Pumping Lemma]]"
source_urls:
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1109/TEC.1960.5221603"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=re-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=re-equiv"
---

# PS1 Problem 3 Coaching

You must write regular expressions, each with a short correctness argument, for (a) strings over $\{a, b\}$ that do not end in $ba$, and (b) binary strings that split as $\alpha \circ \beta$ where $\alpha$ has an even number of 1s and $\beta$ has an even number of 0s.

> [!abstract] What this exercises
> - Designing regular expressions by case partition and by concatenating simpler pieces: [[Regular Expressions and Kleene's Theorem]], [[L03 NFA to DFA and Regular Expressions]].
> - Cross-checking an expression against an automaton, and converting automata to expressions: [[GNFA State Elimination]], [[L04 GNFAs and the Pumping Lemma]].
> - Closure under complement and concatenation as a design aid: [[Regular Operations and Closure Properties]].

## Hint ladder

> [!hint]- Hint 1
> - **(a)** Split $\{a, b\}^*$ by length: length 0, length 1, length at least 2. Which of the short strings are in the language? People lose points on exactly these.
> - **(b)** Read the definition as a *concatenation of two languages*: $A$ = strings with an even number of 1s, $B$ = strings with an even number of 0s. The language is $A \circ B$, where the split point is existential ("there is some split that works").

> [!hint]- Hint 2
> - **(a)** For length at least 2, there are four possible two-symbol endings and exactly three are allowed. Group the allowed ones compactly by their **last** symbol, then put the short cases back in with $\cup$.
> - **(b)** For $A$: a string with an even number of 1s is a run of 0s followed by repeated "units", each unit containing exactly two 1s with 0s allowed around them. Write one unit as a small expression, star it, and add what may trail. $B$ is the same idea with the roles of 0 and 1 swapped. You do not need to simplify $A \circ B$ to be correct.

> [!hint]- Hint 3
> - **(a)** Test your expression on $\epsilon$, `a`, `b`, `aa`, `ab`, `bb` (all should match) and `ba`, `aba`, `bba` (none should). Independent check: build the 3-state DFA for "ends in $ba$", flip its accept states, and eliminate its states by hand with the bypass rule (the [GNFA elimination lab](../../labs/gnfa-elimination.html) demonstrates the procedure on its preset DFAs; it does not accept your own DFA); the two expressions may look different but must describe the same language.
> - **(b)** Before trusting any simplification, decide membership of short strings **by trying every split**: for example `10` has three splits $(\epsilon, 10), (1, 0), (10, \epsilon)$; check each one. Make sure your expression agrees on `0`, `1`, `01`, `10`, `110`. The correctness explanation is then two sentences: why your expression for $A$ is exactly $A$ (count 1s per unit), and why concatenation captures "some split exists".

## Parallel worked example

[[L03 NFA to DFA and Regular Expressions#Practice problems]] has the problem on regular expressions with **structural constraints** (strings that do not *start* with $ab$, and a parity expression). It is similar in technique: partition by short cases, then build parity languages from repeated units. It differs in where the constraint sits (an ending instead of a beginning, which changes which short strings are exceptions) and in (b), where two *different* parity conditions are glued by an existential split rather than a single parity condition on the whole string.

## Self-check before you submit

- [ ] (a) The expression handles $\epsilon$ and every length-1 string explicitly or provably.
- [ ] (a) A brief argument that every matched string avoids the ending $ba$, and every string avoiding it is matched.
- [ ] (b) Separate expressions (or a clear argument) for the "even 1s" part and the "even 0s" part, each justified by counting.
- [ ] (b) The explanation addresses the existential split: a string is in the language if **some** split works, and concatenation expresses exactly that.
- [ ] Both answers tested on the short strings listed in the hints; no simplification step changed the language.
- [ ] Notation follows Sipser ($\cup$, $\circ$, $^*$, $\epsilon$); no programming-regex extensions such as `?` or character classes unless defined.

## Related

- [[L03 NFA to DFA and Regular Expressions]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[Regular Expressions and Kleene's Theorem]]
- [[GNFA State Elimination]]
- [[Regular Operations and Closure Properties]]
- [[Deterministic Finite Automata]]
- [[PS2 Problem 1 Coaching]]
- [[Lab Hub]]
- [[Midterm Review]]
