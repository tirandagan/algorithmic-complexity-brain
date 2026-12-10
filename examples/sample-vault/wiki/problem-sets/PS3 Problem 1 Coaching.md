---
type: "coaching"
title: "PS3 Problem 1 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "1.4, 2.1, 2.2, 2.3 (Theorems 1.70, 2.34)"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L06 CFL Pumping Lemma and Pushdown Automata]]"
  - "[[Pumping Lemma for Context-Free Languages]]"
  - "[[Context-Free Grammars]]"
  - "[[L05 Context-Free Grammars]]"
source_urls:
  - "https://doi.org/10.1524/stuf.1961.14.14.143"
  - "https://doi.org/10.1016/S0019-9958(59)90362-6"
  - "https://doi.org/10.1007/BF01694004"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=cfg-lab"
  - "https://computation-theory-app.vercel.app/learn?topic=cfl-pumping"
  - "https://computation-theory-app.vercel.app/learn?topic=pl-lab"
---

# PS3 Problem 1 Coaching

For each of $L_{\text{add}} = \{a^i b^{i+j} c^j : i, j \ge 0\}$ and $L_{\text{mult}} = \{a^i b^{ij} c^j : i, j \ge 0\}$ you must decide whether it is regular, context-free but not regular, or neither, and prove it (a CFG or PDA plus a non-regularity proof for any language you call context-free).

> [!abstract] What this exercises
> - Designing a CFG by factoring strings into matched blocks, and proving $L(G)$ equals the target: [[Context-Free Grammars]], [[L05 Context-Free Grammars]].
> - Optionally a PDA instead of a grammar: [[Pushdown Automata]], [[CFG-PDA Equivalence]], [[L07 PDA and CFG Equivalence]].
> - Non-regularity via the regular pumping lemma or closure: [[Pumping Lemma for Regular Languages]], [[L04 GNFAs and the Pumping Lemma]].
> - The CFL pumping lemma (Sipser Theorem 2.34) with a full case analysis over the window $vxy$: [[Pumping Lemma for Context-Free Languages]], [[L06 CFL Pumping Lemma and Pushdown Automata]].

## Hint ladder

> [!hint]- Hint 1
> - **$L_{\text{add}}$:** The middle block has length $i + j$. Can you cut $b^{i+j}$ into two consecutive pieces, one whose length is tied only to the $a$'s and one tied only to the $c$'s? What two familiar languages then sit side by side?
> - **$L_{\text{mult}}$:** Compare the kind of constraint. A stack, or a parse-tree pump, adds the same amounts $|v|$ and $|y|$ to at most two neighbouring blocks: it handles *linear* relations between exponents. Is $i \cdot j$ linear? Also note the degenerate members: with $i = 0$ or $j = 0$ the $b$-block vanishes, so strings like $c^5$ and $a^5$ are in $L_{\text{mult}}$. Any witness you use later should have both $i$ and $j$ large.

> [!hint]- Hint 2
> - **$L_{\text{add}}$ (context-free):** Use the concatenation idea from L06 (two independent recursive variables, one for each matched pair of blocks), or a PDA that matches $a$'s against the first part of the $b$'s and then the rest of the $b$'s against the $c$'s. You must then prove $L(G) = L_{\text{add}}$ in both directions, not just show one derivation.
> - **$L_{\text{add}}$ (not regular):** Freeze one parameter. Setting $j = 0$ in your witness, or intersecting with a simple regular language, brings you back to a language you already know is not regular; justify whichever closure property you use.
> - **$L_{\text{mult}}$ (not context-free):** Take $s = a^p b^{p^2} c^p$. First dispose of every split in which $v$ or $y$ contains two different letters. Then use the length of the middle block: can a window $vxy$ with $|vxy| \le p$ contain both an $a$ and a $c$?

> [!hint]- Hint 3
> - **$L_{\text{add}}$:** For the grammar proof, show by induction what each of your two sub-variables derives, then combine. A quick sanity check: type your grammar into the [CNF converter lab](../../labs/cnf-converter.html), use "Run CYK" on a few members and non-members, and compare the accepted strings that "Verify Short Strings" lists against the definition of $L_{\text{add}}$ (that button checks the CNF conversion against your grammar, not against $L_{\text{add}}$, so the comparison is yours to make).
> - **$L_{\text{mult}}$, window inside one block:** pumping changes exactly one exponent, so the product relation breaks; check this for each of the three blocks, including the middle one.
> - **$L_{\text{mult}}$, window straddling the $a|b$ boundary:** the $c$-count is frozen at $p$. Let $r$ and $t$ be the numbers of $a$'s and $b$'s in $vy$. Write the counts in $uv^2xy^2z$, ask what $t$ would *have to* equal for the string to stay in $L_{\text{mult}}$ when $r \ge 1$, and compare that with $|vxy| \le p$. Handle $r = 0$ separately. The $b|c$ boundary is symmetric (now the $a$-count is frozen). Writing the inequalities out is your job.

## Parallel worked example

[[L06 CFL Pumping Lemma and Pushdown Automata#Practice problems]], Problem 6.3 classifies $K_{\text{sum}} = \{0^i 1^j 2^{i+j} : i, j \ge 0\}$ and $K_{\text{dbl}} = \{0^n 1^n 2^{2n} : n \ge 0\}$. It is similar in spirit: an additive language that a grammar handles, a second language that pumping kills, and the same two-part write-up (a grammar with a non-regularity proof, then a window case analysis). It differs in substance. $K_{\text{sum}}$ nests its matchings ($0^i$ around $1^j2^j$), while in $L_{\text{add}}$ the two matchings sit side by side, so your grammar has a different shape. $K_{\text{dbl}}$ fails because of two linked equalities; $L_{\text{mult}}$ is about a product, so the decisive inequality in your case analysis is yours to find, and $L_{\text{mult}}$ allows $i = 0$ or $j = 0$, which changes which short strings are members. [[L05 Context-Free Grammars#Practice problems]], Problem 5.1 (a CFG for $\{a^i b^j : i \ne j\}$ with a proof that $L(G)$ equals the language) models the two-inclusion grammar proof you owe for $L_{\text{add}}$. Practice the window case analysis in the [CFL pumping game](../../labs/pumping-game-cfl.html) (the $a^n b^n c^n$ preset) and the regular case in the [regular pumping game](../../labs/pumping-game-regular.html).

## Self-check before you submit

- [ ] A clear verdict for **each** language, using the problem's three categories.
- [ ] For the context-free one: a complete CFG or PDA, and a proof that it generates (or recognizes) exactly the language, both inclusions.
- [ ] For the context-free one: a non-regularity proof (pumping lemma with a parametric witness, or closure under intersection with a regular language, stated and justified).
- [ ] For the non-context-free one: the witness is defined in terms of an arbitrary $p$, lies in the language, and has length $\ge p$.
- [ ] Every split with $|vy| > 0$ and $|vxy| \le p$ is covered, including $v = \epsilon$ or $y = \epsilon$, mixed-letter $v$ or $y$, single-block windows, and both boundary-straddling cases.
- [ ] For each case you name the exponent $i$ you pump with and show the pumped string is outside the language.
- [ ] You note that "not context-free" already implies "not regular".

## Related

- [[L05 Context-Free Grammars]]
- [[L06 CFL Pumping Lemma and Pushdown Automata]]
- [[L07 PDA and CFG Equivalence]]
- [[L04 GNFAs and the Pumping Lemma]]
- [[Context-Free Grammars]]
- [[Pumping Lemma for Context-Free Languages]]
- [[Pumping Lemma for Regular Languages]]
- [[Pushdown Automata]]
- [[PS3 Problem 2 Coaching]]
- [[Proof Techniques]]
- [[Midterm Review]]
