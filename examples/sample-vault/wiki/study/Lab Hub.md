---
type: "hub"
title: "Lab Hub"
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
source_urls:
  - "https://computation-theory-app.vercel.app"
  - "https://github.com/tirandagan/computation-theory-app"
---

# Lab Hub

Every hands-on lab for CS 601 in one place. Two families work together. **Brain labs** are new browser labs shipped in this vault's `labs/` folder; they cover what the course needs beyond the classic simulators (adversary games, construction steppers, tableaux, approximation, space). **App labs** are the simulators in Tiran's own [computation-theory-app](https://computation-theory-app.vercel.app), deep-linked by topic. Use the app to *run* a machine; use the brain labs to *prove* something about it.

> [!lab] How to open a brain lab
> From Obsidian, click a link below; it opens in your browser. Or open the file directly, for example `labs/gnfa-elimination.html`. No install, no network: each lab is one HTML page plus a tested engine in `labs/engines/`.

## Brain labs, in course order

| Lecture | Lab | What you do | Why it matters |
|---|---|---|---|
| L04 | [GNFA State Elimination Workbench](../../labs/gnfa-elimination.html) | Convert a DFA to a GNFA, rip out states in any order, watch the regular expression grow | Kleene's theorem DFA → RE; order changes size, not language |
| L04 | [Pumping Lemma Adversary Game (regular)](../../labs/pumping-game-regular.html) | You pick $s$ and $i$; the adversary picks the split $xyz$ | Feel the quantifier order; see why a regular language cannot be beaten |
| L05 | [CNF Converter and CYK Verifier](../../labs/cnf-converter.html) | Step Sipser's five-stage CNF conversion, then check strings with CYK | Every CFG has a CNF equivalent; CFLs are in P |
| L06 | [CFL Pumping Lemma Adversary Game](../../labs/pumping-game-cfl.html) | Split $uvxyz$ with $\lvert vxy\rvert \le p$; pump $v$ and $y$ together | The case analysis behind $a^nb^nc^n \notin$ CFL |
| L08 | [Multitape Simulation](../../labs/multitape-simulation.html) | Watch one tape simulate two, with `#` separators and dotted heads | Variants add no power; the $O(t^2)$ cost reappears in L13 |
| L09-L10 | [Dovetailing Enumerator](../../labs/dovetailing-enumerator.html) | Schedule a recognizer over strings × steps; train reduction directions | Recognizable = enumerable; which way a reduction must point |
| L11 | [Quine and Recursion Theorem Lab](../../labs/quine-builder.html) | Build SELF = AB, run a real quine, see $R = ABT$ compute $t(\langle R\rangle, w)$ | A machine can obtain its own description |
| L12 | [Computation History PCP and LBA Counter](../../labs/computation-history-pcp.html) | Turn a tiny TM into dominoes; step the match that spells the history; count LBA configurations | Why $E_{LBA}$, $ALL_{CFG}$ and PCP are undecidable |
| L14 | [Cook-Levin Tableau and 2×3 Window Auditor](../../labs/cook-levin-tableau.html) | Pick nondeterministic branches, slide legal and illegal windows, count clauses | How a whole computation becomes a CNF formula |
| L15 | [NP Reduction Gadgets](../../labs/np-reduction-gadgets.html) | Compile a 3CNF formula into CLIQUE, VERTEX-COVER or SUBSET-SUM; map solutions both ways | Both directions of a reduction, made visible |
| L16-L17 | [Approximation Ratio Laboratory](../../labs/approximation-lab.html) | Compare vertex cover, greedy set cover and double-tree TSP against brute-force optima | Measured ratio versus proven bound |
| L18 | [Savitch Visualizer](../../labs/savitch-visualizer.html) | Watch CANYIELD recurse on midpoints with a stack of depth $\log t$ | NSPACE$(f) \subseteq$ SPACE$(f^2)$; space is reused |
| L19 | [TQBF and Generalized Geography Game](../../labs/tqbf-geography-game.html) | Evaluate a quantified formula as a game tree; play geography against an optimal opponent | PSPACE = winning two-player games |
| L20 | [NL Inductive Counting](../../labs/nl-inductive-counting.html) | Guess a path holding only $O(\log n)$ bits; count reachable layers $c_0, c_1, \dots$ and certify that $t$ is **un**reachable | PATH $\in$ NL and NL = coNL (Immerman-Szelepcsényi) |
| L21 | [BPP and Interactive Proof Arena](../../labs/bpp-ip-arena.html) | Amplify a coin-flipping algorithm by majority vote; play prover in the graph non-isomorphism protocol | Error falls exponentially; a cheating prover survives $r$ rounds with probability $2^{-r}$ |
| L22 | [Sum-Check Protocol](../../labs/sumcheck-protocol.html) | Arithmetize a small formula, then run the #SAT protocol against an honest or a lying prover over $\mathbb{F}_q$ | Schwartz-Zippel catches the lie; coNP $\subseteq$ IP |

## App labs (computation-theory-app)

| Lecture | App lab | Deep link |
|---|---|---|
| L01 | Build and run a DFA | [fa-lab](https://computation-theory-app.vercel.app/learn?topic=fa-lab) |
| L01 | Design your own machine (auto-graded) | [fa-builder](https://computation-theory-app.vercel.app/learn?topic=fa-builder) |
| L02 | Explore an NFA | [nfa-lab](https://computation-theory-app.vercel.app/learn?topic=nfa-lab) |
| L03 | NFA → DFA subset construction | [nfa-subset](https://computation-theory-app.vercel.app/learn?topic=nfa-subset) |
| L03 | Regex playground | [re-lab](https://computation-theory-app.vercel.app/learn?topic=re-lab) |
| L04, PS2 | Minimize a DFA | [min-lab](https://computation-theory-app.vercel.app/learn?topic=min-lab) |
| L04 | Pump a string | [pl-lab](https://computation-theory-app.vercel.app/learn?topic=pl-lab) |
| L05 | Derive with a grammar | [cfg-lab](https://computation-theory-app.vercel.app/learn?topic=cfg-lab) |
| L05 | CYK parsing | [cyk-lab](https://computation-theory-app.vercel.app/learn?topic=cyk-lab) |
| L06-L07 | Run a pushdown automaton | [pda-lab](https://computation-theory-app.vercel.app/learn?topic=pda-lab) |
| L08 | Run a Turing machine | [tm-lab](https://computation-theory-app.vercel.app/learn?topic=tm-lab) |
| L09-L10 | The halting argument (diagonalization) | [dec-reduction](https://computation-theory-app.vercel.app/learn?topic=dec-reduction) |
| L12 | PCP puzzle | [pcp-lab](https://computation-theory-app.vercel.app/learn?topic=pcp-lab) |
| L14 | SAT and the P vs NP gap | [np-lab](https://computation-theory-app.vercel.app/learn?topic=np-lab) |
| L15 | Reduction map (3SAT → CLIQUE) | [redmap-lab](https://computation-theory-app.vercel.app/learn?topic=redmap-lab) |
| L20 | L, NL, and NL = coNL (reading) | [l-nl](https://computation-theory-app.vercel.app/learn?topic=l-nl) |
| L21 | The hierarchy theorems (reading) | [hierarchy-thm](https://computation-theory-app.vercel.app/learn?topic=hierarchy-thm) |
| L21 to L22 | The wider landscape (reading) | [beyond](https://computation-theory-app.vercel.app/learn?topic=beyond) |

## Gaps the brain labs fill

The app already covers running automata, grammars and Turing machines. The brain labs add what CS 601 asks beyond Sipser's simulators: proving non-membership (the two adversary games), the DFA → RE direction of Kleene's theorem, CNF conversion, simulation costs, the recursion theorem, computation histories, the Cook-Levin tableau, multi-target NP reductions, approximation ratios, Savitch's recursion, PSPACE games, inductive counting, amplification and interactive protocols (the app covers Act IV as reading only). Natural candidates to port back into the app are the Cook-Levin tableau, the approximation lab and the geography game.

## Correctness

Each brain lab's logic lives in `labs/engines/<slug>.js` with a Node test `labs/engines/<slug>.test.cjs` built from hand-computed cases. Run them all with:

```bash
for t in labs/engines/*.test.cjs; do node "$t"; done
```

## Related

- [[Course Map]]
- [[Proof Techniques]]
- [[Reduction Atlas]]
- [[Complexity Class Zoo]]
- [[Midterm Review]]
- [[Final Review]]
