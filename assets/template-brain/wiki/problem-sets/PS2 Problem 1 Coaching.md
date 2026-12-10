---
type: "coaching"
title: "PS2 Problem 1 Coaching"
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
  - "https://doi.org/10.1145/363347.363387"
  - "https://doi.org/10.1109/TEC.1960.5221603"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=re-lab"
---

# PS2 Problem 1 Coaching

You must give (and briefly justify) a regular expression over $\{a, b, /, \#\}$ for the language $C$ of complete comments that open with `/#`, close with `#/`, and contain no `#/` in between.

> [!abstract] What this exercises
> - Regular-expression design for "forbid a substring" constraints: [[Regular Expressions and Kleene's Theorem]], [[L03 NFA to DFA and Regular Expressions]].
> - Designing a small DFA first and converting it: [[Deterministic Finite Automata]], [[GNFA State Elimination]], [[L04 GNFAs and the Pumping Lemma]].
> - A two-direction correctness argument (every match is a comment; every comment matches): [[Proof Techniques]].

## Hint ladder

> [!hint]- Hint 1
> Every member of $C$ has the shape `/#` $u$ `#/`, where $u$ is the text strictly between the delimiters. The whole problem is to describe the allowed $u$. Ask two boundary questions before anything else: may $u$ be empty, and may $u$ **end** in `#`? (Write out the strings and check them against the definition.) The clue that `/#/` is not in $C$ tells you the opening and closing delimiters may not share a `#`; state in your answer that you read "intervening" as "inside $u$".

> [!hint]- Hint 2
> Inside $u$, the symbols `a` and `b` are always safe. A `/` is safe unless it comes right after a `#`. A `#` is the dangerous symbol: a **run** of one or more `#`s inside $u$ must be followed by something other than `/`, unless the run is the very end of $u$ (where it merges harmlessly with the closing `#/`). Try describing $u$ as a sequence of "safe chunks", each ending in a symbol after which a `/` can no longer complete a forbidden `#/`.

> [!hint]- Hint 3
> The cleanest route to a correct expression is a 5-state DFA: before anything, after `/`, inside the comment, inside after one or more `#`s, and done (with an implicit dead state). Draw it, check it on the strings below, and then eliminate states by hand with the bypass rule (the [GNFA elimination lab](../../labs/gnfa-elimination.html) demonstrates the mechanics on its preset DFAs; it does not take your own DFA as input) or read the expression off the loop structure. Test strings: `/##/`, `/###/`, `/#a##b#/` are in $C$; `/#/`, `/#a#/#/`, `/#a#/b#/` are not. Decide `/#/#/` yourself under the reading you stated in Hint 1, and make sure your expression agrees with that reading.

## Parallel worked example

[[L03 NFA to DFA and Regular Expressions#Practice problems]] contains the problem on a regular expression for **delimited escaped string literals** (text between double quotes, where a quote may appear only when escaped). It is similar in method: fix the delimiters, then describe the interior as a star of safe chunks, and verify with a DFA. It differs in the forbidden pattern: there the danger is a single symbol whose meaning depends on the symbol *before* it, while here the danger is a two-symbol pattern `#/` whose first symbol can repeat (`###...`), which is exactly what makes the run-of-`#` case and the end-of-$u$ case subtle.

## Self-check before you submit

- [ ] The expression forces the string to start with `/#` and end with `#/`.
- [ ] It rejects `/#/` and every string with a `#/` inside $u$.
- [ ] It accepts $u = \epsilon$, $u$ ending in one or more `#`, and $u$ containing `/` in safe positions.
- [ ] Your reading of "intervening" (whether the opening `#` can pair with a following `/`) is stated, and the test `/#/#/` agrees with it.
- [ ] The explanation argues both directions: every matched string is in $C$, and every member of $C$ is matched.
- [ ] Only Sipser's operators are used ($\cup$, $\circ$, $^*$, and $^+$ if you define it), and `/`, `#` are clearly terminals.

## Related

- [[L03 NFA to DFA and Regular Expressions]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[Regular Expressions and Kleene's Theorem]]
- [[GNFA State Elimination]]
- [[Deterministic Finite Automata]]
- [[PS1 Problem 3 Coaching]]
- [[PS2 Problem 2 Coaching]]
- [[Lab Hub]]
- [[Midterm Review]]
