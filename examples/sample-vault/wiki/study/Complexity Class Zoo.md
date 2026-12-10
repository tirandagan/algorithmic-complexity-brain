---
type: "hub"
title: "Complexity Class Zoo"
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
  - "[[Reduction Atlas]]"
  - "[[P versus NP]]"
  - "[[Space Complexity]]"
  - "[[Decidable and Recognizable Languages]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://doi.org/10.1137/0217058"
  - "https://www.claymath.org/millennium-problems/p-vs-np/"
---

# Complexity Class Zoo

Every class in CS 601 on one page: what machine defines it, what lives inside it, what is complete for it, and which containments are **proved** versus **open**. The course climbs two ladders. The first ladder sorts languages by *what machine can recognize them at all* (REG, CFL, DEC, RE). The second sorts decidable languages by *how much time or space a decider needs* (L, NL, P, NP, PSPACE, EXPTIME).

![[class-zoo.svg]]
*What to notice: the computability ladder (left) has only strict inclusions; on the complexity ladder (right) only the dashed edges are open questions, and at least one of them must be strict.*

## Ladder 1: what can be recognized

```mermaid
flowchart LR
  REG["REG<br/>DFA / NFA / regex"] -->|"⊊ (0ⁿ1ⁿ)"| CFL["CFL<br/>CFG / PDA"]
  CFL -->|"⊊ (aⁿbⁿcⁿ)"| DEC["DEC<br/>TM that always halts"]
  DEC -->|"⊊ (A_TM)"| RE["RE (Turing-recognizable)"]
  DEC -->|"⊊ (complement of A_TM)"| coRE["coRE"]
```

| Class | Defined by | Closed under | Separating witness | Where |
|---|---|---|---|---|
| REG | DFA, NFA, regular expression | union, concatenation, star, complement, intersection, reversal | $\{0^n1^n\}$ is not regular | [[L01 Introduction and Deterministic Finite Automata]], [[L04 GNFAs and the Pumping Lemma]] |
| CFL | context-free grammar, pushdown automaton | union, concatenation, star, intersection **with a regular language**; **not** intersection or complement | $\{a^nb^nc^n\}$ is not context-free | [[L05 Context-Free Grammars]], [[L06 CFL Pumping Lemma and Pushdown Automata]] |
| DEC | Turing machine that halts on every input | union, intersection, complement, concatenation, star | $A_{TM}$ is recognizable but not decidable | [[L09 Church-Turing Thesis and Decidability]] |
| RE | Turing machine (may loop) or enumerator | union, intersection, concatenation, star; **not** complement | $\overline{A_{TM}}$ is not recognizable | [[L10 Undecidability and Reductions]] |
| coRE | complements of RE languages | | $A_{TM}$ is not co-recognizable | [[L10 Undecidability and Reductions]] |

> [!theorem] DEC = RE ∩ coRE (Sipser §4.2)
> A language is decidable if and only if both it and its complement are Turing-recognizable.
> [!proof]- Proof sketch
> If $A$ is decidable, so is $\overline{A}$, and deciders are recognizers. Conversely, run recognizers for $A$ and $\overline{A}$ in parallel (alternating steps); every input is in exactly one of them, so one of the two machines accepts, and we answer accordingly. This is why $\overline{A_{TM}}$ cannot be recognizable.

## Ladder 2: how much time or space

```mermaid
flowchart LR
  L["L"] --> NL["NL = coNL"]
  NL --> P["P"]
  P --> NP["NP"]
  P --> coNP["coNP"]
  NP --> PSPACE["PSPACE = NPSPACE"]
  coNP --> PSPACE
  PSPACE --> EXPTIME["EXPTIME"]
  L -. "⊊ (space hierarchy)" .-> PSPACE
  P -. "⊊ (time hierarchy)" .-> EXPTIME
```

| Class | Definition | Complete problem (under the right reduction) | Key fact | Where |
|---|---|---|---|---|
| L | $\mathrm{SPACE}(\log n)$ | (complete under log-space reductions is beyond the course) | $L \subseteq NL$ | [[L18 Space Complexity]] |
| NL | $\mathrm{NSPACE}(\log n)$ | PATH (directed reachability) | NL = coNL (Immerman, Szelepcsényi) | [[Space Complexity]] |
| P | $\bigcup_k \mathrm{TIME}(n^k)$ | (P-complete under log-space reductions, beyond the course) | robust across reasonable deterministic models | [[L13 Time Complexity]], [[The Class P]] |
| NP | $\bigcup_k \mathrm{NTIME}(n^k)$, equivalently poly-time verifiers | SAT, 3SAT, CLIQUE, VERTEX-COVER, HAMPATH, SUBSET-SUM, 3COLOR | Cook-Levin: SAT is NP-complete | [[L14 NP and the Cook-Levin Theorem]], [[The Class NP]] |
| coNP | complements of NP languages | UNSAT, TAUTOLOGY | NP = coNP is **open** | [[The Class NP]] |
| PSPACE | $\bigcup_k \mathrm{SPACE}(n^k)$ | TQBF, FORMULA-GAME, generalized geography | PSPACE = NPSPACE (Savitch) | [[L19 PSPACE-Completeness]], [[PSPACE-Completeness and TQBF]] |
| EXPTIME | $\bigcup_k \mathrm{TIME}(2^{n^k})$ | (generalized chess and Go under some rules, beyond the course) | P ⊊ EXPTIME by the time hierarchy theorem | [[Big-O and Time Complexity]] |

## Proved versus open

| Statement | Status | Why |
|---|---|---|
| $L \subseteq NL \subseteq P \subseteq NP \subseteq PSPACE \subseteq EXPTIME$ | **proved** | A log-space machine has polynomially many configurations; an NP machine can be simulated by trying all branches in polynomial space; a PSPACE machine has exponentially many configurations |
| $PSPACE = NPSPACE$ | **proved** | [[Savitch's Theorem]]: $\mathrm{NSPACE}(f) \subseteq \mathrm{SPACE}(f^2)$ |
| $NL = coNL$ | **proved** | inductive counting (Immerman 1988; Szelepcsényi 1988) |
| $P \neq EXPTIME$ and $L \neq PSPACE$ | **proved** | hierarchy theorems (diagonalization) |
| $P = NP$? | **open** | Clay Millennium Prize problem; see [[P versus NP]] |
| $NP = coNP$? | **open** | if NP ≠ coNP then P ≠ NP |
| $P = PSPACE$? $L = NL$? $NL = P$? | **open** | at least one inclusion in $L \subseteq \dots \subseteq PSPACE$ must be strict, because $L \neq PSPACE$; nobody knows which |

> [!trap] "NP means not polynomial"
> NP stands for *nondeterministic polynomial time*. Every problem in P is also in NP. Saying a problem "is NP" says nothing about it being hard; "NP-hard" and "NP-complete" do.

> [!trap] "NP-hard problems are all in NP"
> NP-hard means every NP problem reduces to it. It need not be in NP: the halting problem is NP-hard and undecidable. NP-complete = NP-hard **and** in NP.

## How to place a new language

1. Is it decidable? If you can only search forever for a witness, it may be RE but not DEC. Try a reduction from $A_{TM}$ ([[Reduction Atlas]]).
2. If decidable, find a deterministic algorithm and bound its time on the **input length in bits** (numbers in binary). Polynomial gives P.
3. If you can verify a proposed certificate in polynomial time, it is in NP. To show NP-complete, reduce a known NP-complete problem **to** it.
4. If the problem has alternating quantifiers or two-player game structure and polynomial space suffices, it is in PSPACE; reduce TQBF or generalized geography to it for PSPACE-hardness.

## Related

- [[Course Map]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[Decidable and Recognizable Languages]]
- [[The Class P]]
- [[The Class NP]]
- [[NP-Complete Problems]]
- [[Space Complexity]]
- [[Savitch's Theorem]]
- [[PSPACE-Completeness and TQBF]]
- [[P versus NP]]
- [[Final Review]]
