---
type: "hub"
title: "Course Map"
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
  - "[[Start Here]]"
  - "[[Complexity Class Zoo]]"
  - "[[Reduction Atlas]]"
  - "[[Proof Techniques]]"
  - "[[Lab Hub]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://computation-theory-app.vercel.app"
---

# Course Map

CS 601 tells one story in four acts. **Act I** asks *what is a machine?* and builds ever stronger ones until it reaches the Turing machine. **Act II** asks *what can no machine do?* and finds that most interesting questions about programs are undecidable. **Act III** asks *what can machines do efficiently?* and meets P, NP, approximation and space. **Act IV** pushes past the P versus NP frame: what a machine can do with only logarithmic memory, why more resources provably buy more power, and what changes when the machine may flip coins or question an all-powerful prover. Every lecture below has a story note, at least one infographic, a lab, a practice set and a self-check.

![[course-map.svg]]
*What to notice: each act ends where the next begins. The Turing machine closes Act I and is the subject of Act II; the decidable languages of Act II are the universe Act III measures; Act IV refines Act III's space classes downward (L, NL) and adds randomness (BPP) and interaction (IP = PSPACE).*

Open the visual board: `wiki/canvases/CS 601 Course Map.canvas`.

## Act I: Models of computation (Sipser Ch. 1 to 3)

| # | Lecture | The one idea | Headline result | Lab | Problem sets |
|---|---|---|---|---|---|
| 1 | [[L01 Introduction and Deterministic Finite Automata]] | A machine with finite memory reads input once | Regular languages are closed under union (product construction) | `dfa`, `builder` in the app | PS1 |
| 2 | [[L02 Regular Operations and NFAs]] | Guessing (nondeterminism) makes design easy | NFAs are closed under union, concatenation, star | `nfa` in the app | PS1 |
| 3 | [[L03 NFA to DFA and Regular Expressions]] | Guessing adds no power for finite automata | NFA = DFA (subset construction); RE → NFA | `subset`, `regex` in the app | PS1, PS2 |
| 4 | [[L04 GNFAs and the Pumping Lemma]] | Long strings must loop | DFA → RE (Kleene); the pumping lemma | `labs/gnfa-elimination.html`, `labs/pumping-game-regular.html` | PS2 |
| 5 | [[L05 Context-Free Grammars]] | Recursion in rules gives nesting | Chomsky normal form; CYK in $O(n^3)$ | `labs/cnf-converter.html` | PS3 |
| 6 | [[L06 CFL Pumping Lemma and Pushdown Automata]] | A stack is exactly enough memory for nesting | CFL pumping lemma; PDAs | `labs/pumping-game-cfl.html` | PS3 |
| 7 | [[L07 PDA and CFG Equivalence]] | Grammars and stack machines are the same thing | CFG = PDA | `pda`, `cfg` in the app | PS3 |
| 8 | [[L08 Turing Machines]] | An unbounded tape gives full computation | Multitape and nondeterministic TMs add no power | `labs/multitape-simulation.html` | PS3 |

## Act II: Computability (Sipser Ch. 3 to 6)

| # | Lecture | The one idea | Headline result | Lab | Problem sets |
|---|---|---|---|---|---|
| 9 | [[L09 Church-Turing Thesis and Decidability]] | "Algorithm" means "Turing machine" | $A_{DFA}$, $A_{CFG}$, $E_{DFA}$, $EQ_{DFA}$ decidable; $A_{TM}$ undecidable by diagonalization | `labs/dovetailing-enumerator.html` | PS3, PS4 |
| 10 | [[L10 Undecidability and Reductions]] | Hardness spreads by reduction | $HALT_{TM}$, $E_{TM}$, $REGULAR_{TM}$ undecidable; mapping reducibility | `labs/dovetailing-enumerator.html` | PS4 |
| 11 | [[L11 The Recursion Theorem]] | A program can know its own code | Recursion theorem; quines; Rice's theorem | `labs/quine-builder.html` | PS3 |
| 12 | [[L12 The Computation History Method]] | Checking a computation is local | $E_{LBA}$, $ALL_{CFG}$, PCP undecidable | `labs/computation-history-pcp.html` | |

## Act III: Complexity (Sipser Ch. 7, 8, 10.1)

| # | Lecture | The one idea | Headline result | Lab | Problem sets |
|---|---|---|---|---|---|
| 13 | [[L13 Time Complexity]] | Count steps as a function of input length | Multitape → single tape costs $t^2$; P is model-independent | | PS4 |
| 14 | [[L14 NP and the Cook-Levin Theorem]] | Verifying is easy, finding may not be | SAT is NP-complete | `labs/cook-levin-tableau.html` | PS4, PS5 |
| 15 | [[L15 NP-Complete Problems]] | One hard problem makes thousands | 3SAT ≤p IS, VC, HAM-CYCLE, 3COLOR, SUBSET-SUM | `labs/np-reduction-gadgets.html` | PS5 |
| 16 | [[L16 NP-Completeness and Approximation I]] | When exact is hopeless, be provably close | VC ≤p SET-COVER, ILP; 2-approximation for vertex cover | `labs/approximation-lab.html` | PS5, PS6 |
| 17 | [[L17 Approximation Algorithms II]] | Lower-bound OPT, upper-bound ALG | Metric TSP 2-approx (Christofides 3/2); greedy set cover $H_n$; no approximation for general TSP | `labs/approximation-lab.html` | PS6 |
| 18 | [[L18 Space Complexity]] | Space can be reused, time cannot | Savitch: NSPACE$(f) \subseteq$ SPACE$(f^2)$ | `labs/savitch-visualizer.html` | |
| 19 | [[L19 PSPACE-Completeness]] | Alternating quantifiers are two-player games | TQBF and generalized geography are PSPACE-complete | `labs/tqbf-geography-game.html` | |

## Act IV: The frontier (Sipser 8.4 to 8.6, 9.1, 10.2, 10.4)

| # | Lecture | The one idea | Headline result | Lab | Problem sets |
|---|---|---|---|---|---|
| 20 | [[L20 Sublinear Space and NL]] | Do not charge for the input; a few pointers is all you get | L ⊆ NL ⊆ P; PATH is NL-complete under log-space reductions; NL = coNL | `labs/nl-inductive-counting.html` | |
| 21 | [[L21 Hierarchy Theorems, BPP and Interactive Proofs]] | More resources buy more power; coins and conversation change what "proof" means | Space and time hierarchy theorems; BPP and amplification; $\overline{ISO} \in$ IP | `labs/bpp-ip-arena.html` | |
| 22 | [[L22 Interactive Proofs and Sharp SAT]] | Turn logic into polynomials, then check one random point | Schwartz-Zippel; #SAT $\in$ IP, so coNP ⊆ IP (and IP = PSPACE) | `labs/sumcheck-protocol.html` | |

## The arc in one diagram

```mermaid
flowchart LR
  subgraph I["Act I: models"]
    DFA["DFA / NFA / RE"] --> CFG["CFG / PDA"] --> TM["Turing machine"]
  end
  subgraph II["Act II: limits"]
    TM --> DEC["decidable"]
    TM --> UND["undecidable: A_TM"]
    UND --> RED["reductions, Rice,<br/>recursion theorem,<br/>computation histories"]
  end
  subgraph III["Act III: cost"]
    DEC --> P["P"] --> NP["NP, Cook-Levin"]
    NP --> NPC["NP-complete web"] --> APX["approximation"]
    NP --> PS["PSPACE, Savitch, TQBF"]
  end
  subgraph IV["Act IV: frontier"]
    PS --> LNL["L, NL, NL = coNL"]
    PS --> HIER["hierarchy theorems"]
    NP --> BPP["BPP, interactive proofs"]
    BPP --> IP["#SAT in IP, IP = PSPACE"]
  end
```

## How to use this map

1. **Before a lecture**: read the lecture note's summary and story.
2. **After a lecture**: run the lab, work the practice problems, take the self-check.
3. **Problem sets**: open the matching coaching note in [[Lab Hub]] and the problem-set hub, climb the hint ladder one rung at a time.
4. **Before exams**: [[Midterm Review]] for Acts I and II, [[Final Review]] for the whole course (including Act IV), and the [[Misconception Catalog]].

## Related

- [[Start Here]]
- [[Complexity Class Zoo]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[Lab Hub]]
- [[Midterm Review]]
- [[Final Review]]
- [[Misconception Catalog]]
