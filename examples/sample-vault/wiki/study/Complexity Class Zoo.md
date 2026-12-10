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
  - "https://doi.org/10.1145/146585.146609"
  - "https://www.claymath.org/millennium-problems/p-vs-np/"
---

# Complexity Class Zoo

Every class in CS 601 on one page: what machine defines it, what lives inside it, what is complete for it, and which containments are **proved** versus **open**. The course climbs two ladders. The first ladder sorts languages by *what machine can recognize them at all* (REG, CFL, DEC, RE). The second sorts decidable languages by *how much time or space a decider needs* (L, NL, P, NP, PSPACE, EXPTIME). Act IV adds two classes that change the machine rather than the budget: BPP (a polynomial-time machine that may flip coins and err with small probability) and IP (a probabilistic polynomial-time verifier that may question an all-powerful prover).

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
  P --> BPP["BPP"]
  BPP --> PSPACE
  NP --> IP["IP = PSPACE"]
  coNP --> IP
```

*BPP sits between P and PSPACE; whether BPP ⊆ NP (or BPP = P) is open. IP contains NP and coNP and equals PSPACE (Shamir 1992).*

| Class | Definition | Complete problem (under the right reduction) | Key fact | Where |
|---|---|---|---|---|
| L | $\mathrm{SPACE}(\log n)$, read-only input tape plus an $O(\log n)$ work tape | (complete problems under weaker reductions are beyond the course) | $L \subseteq P$: only polynomially many configurations; undirected reachability is in L (Reingold) | [[L20 Sublinear Space and NL]], [[Log Space and NL]] |
| NL | $\mathrm{NSPACE}(\log n)$ | PATH (directed reachability), under log-space reductions $\le_L$ | $NL \subseteq P$ and $NL \subseteq \mathrm{SPACE}(\log^2 n)$; NL = coNL (Immerman, Szelepcsényi) | [[L20 Sublinear Space and NL]], [[Immerman-Szelepcsenyi Theorem]] |
| coNL | complements of NL languages | $\overline{PATH}$ | equals NL | [[Immerman-Szelepcsenyi Theorem]] |
| P | $\bigcup_k \mathrm{TIME}(n^k)$ | (P-complete under log-space reductions, beyond the course) | robust across reasonable deterministic models | [[L13 Time Complexity]], [[The Class P]] |
| NP | $\bigcup_k \mathrm{NTIME}(n^k)$, equivalently poly-time verifiers | SAT, 3SAT, CLIQUE, VERTEX-COVER, HAMPATH, SUBSET-SUM, 3COLOR | Cook-Levin: SAT is NP-complete | [[L14 NP and the Cook-Levin Theorem]], [[The Class NP]] |
| coNP | complements of NP languages | UNSAT, TAUTOLOGY | NP = coNP is **open** | [[The Class NP]] |
| PSPACE | $\bigcup_k \mathrm{SPACE}(n^k)$ | TQBF, FORMULA-GAME, generalized geography | PSPACE = NPSPACE (Savitch) | [[L19 PSPACE-Completeness]], [[PSPACE-Completeness and TQBF]] |
| EXPTIME | $\bigcup_k \mathrm{TIME}(2^{n^k})$ | (generalized chess and Go under some rules, beyond the course) | P ⊊ EXPTIME by the time hierarchy theorem | [[Big-O and Time Complexity]], [[Hierarchy Theorems]] |
| BPP | languages decided by a polynomial-time probabilistic TM with error $\le 1/3$ on every input | (no complete problem is known) | amplification drives the error below $2^{-\mathrm{poly}(n)}$; $P \subseteq BPP \subseteq PSPACE$ | [[L21 Hierarchy Theorems, BPP and Interactive Proofs]], [[Probabilistic Computation and BPP]] |
| IP | languages with an interactive proof: a probabilistic poly-time verifier accepts with probability $\ge 2/3$ (honest prover) on members, $\le 1/3$ (any prover) on non-members | TQBF (since IP = PSPACE) | $NP \subseteq IP$; $\overline{ISO} \in IP$; #SAT $\in IP$ so $coNP \subseteq IP$; IP = PSPACE | [[L21 Hierarchy Theorems, BPP and Interactive Proofs]], [[L22 Interactive Proofs and Sharp SAT]], [[Interactive Proofs]] |

## Proved versus open

| Statement | Status | Why |
|---|---|---|
| $L \subseteq NL \subseteq P \subseteq NP \subseteq PSPACE \subseteq EXPTIME$ | **proved** | A log-space machine has polynomially many configurations; an NP machine can be simulated by trying all branches in polynomial space; a PSPACE machine has exponentially many configurations |
| $PSPACE = NPSPACE$ | **proved** | [[Savitch's Theorem]]: $\mathrm{NSPACE}(f) \subseteq \mathrm{SPACE}(f^2)$ |
| $NL = coNL$ | **proved** | inductive counting (Immerman 1988; Szelepcsényi 1988); see [[Immerman-Szelepcsenyi Theorem]] |
| $NL \subseteq \mathrm{SPACE}(\log^2 n)$ | **proved** | Savitch's recursion with $O(\log n)$-bit configurations |
| $\mathrm{SPACE}(f) \subsetneq \mathrm{SPACE}(g)$ when $f = o(g)$ and $g$ is space constructible | **proved** | space hierarchy theorem; see [[Hierarchy Theorems]] |
| $P \subseteq BPP \subseteq PSPACE$ | **proved** | a deterministic machine is a PTM that never flips; a PSPACE machine can tally every branch of the coin-flip tree |
| $BPP = P$? $BPP \subseteq NP$? | **open** | widely conjectured $BPP = P$ (pseudorandomness), not proved |
| $IP = PSPACE$ | **proved** | Shamir 1992, by arithmetization; the course proves $coNP \subseteq IP$ via #SAT ([[Arithmetization and Sum-Check]]) |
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
5. If a constant number of pointers into the input suffices, it is in L; if guessing a walk one vertex at a time suffices, it is in NL. For NL-hardness, give a **log-space** reduction from PATH (a polynomial-time reduction proves nothing inside P).
6. If a coin-flipping algorithm is right with probability at least $2/3$ on **every** input, it is in BPP. If a skeptical coin-flipping verifier can be convinced by a prover, it is in IP.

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
- [[Log Space and NL]]
- [[Immerman-Szelepcsenyi Theorem]]
- [[Hierarchy Theorems]]
- [[Probabilistic Computation and BPP]]
- [[Interactive Proofs]]
- [[Final Review]]
