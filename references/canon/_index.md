---
type: "reference"
title: "Canon Reference Layer"
created: "2026-12-09"
updated: "2026-12-10"
status: "active"
---

# Canon Reference Layer

The 37 works this brain treats as authoritative for CS 601: the Sipser textbook and the original papers behind each lecture. Each entry distills what the work established, what it does not establish, why it matters for the course, and which ledger sources back it. Every entry is folded into a wiki concept note so the canon is navigable memory rather than a bibliography.

Confidence tags follow `references/CONFIDENCE_TAGS.md`: evidence-based (proved theorem or primary-source fact), practitioner (teaching convention), contested (disputed attribution or interpretation), folklore (popular claim without a primary source).

## Method

1. Six Gemini 4 Neon researchers (R1 to R6, 2026-12-10) read the lecture slides and gathered primary sources with canonical URLs.
2. Every DOI was checked against Crossref on 2026-12-10; four wrong DOIs were corrected.
3. The lead distilled each canon target into the entry below and folded it into the matching concept note.

## Ledger

| # | Work | Confidence | Fold | Lectures | Status |
|---|---|---|---|---|---|
| 001 | [Michael Sipser - Introduction to the Theory of Computation, 3rd edition (2012)](001-michael-sipser-introduction-to-the-theory-of-computation-3rd-edi.md) | evidence-based | [[What Is a Computation]], [[Deterministic Finite Automata]], [[Church-Turing Thesis]] | L01-L22 | distilled |
| 002 | [Alan Turing - On Computable Numbers, with an Application to the Entscheidungspro](002-alan-turing-on-computable-numbers-with-an-application-to-the-ent.md) | evidence-based | [[Turing Machines]], [[Diagonalization and the Halting Problem]], [[Church-Turing Thesis]] | L08-L10 | distilled |
| 003 | [Alonzo Church - An Unsolvable Problem of Elementary Number Theory (1936)](003-alonzo-church-an-unsolvable-problem-of-elementary-number-theory.md) | evidence-based | [[Church-Turing Thesis]] | L09 | distilled |
| 004 | [Warren McCulloch and Walter Pitts - A Logical Calculus of the Ideas Immanent in](004-warren-mcculloch-and-walter-pitts-a-logical-calculus-of-the-idea.md) | evidence-based | [[What Is a Computation]], [[Deterministic Finite Automata]] | L01 | distilled |
| 005 | [Stephen Kleene - Representation of Events in Nerve Nets and Finite Automata (195](005-stephen-kleene-representation-of-events-in-nerve-nets-and-finite.md) | evidence-based | [[Regular Expressions and Kleene's Theorem]], [[Regular Operations and Closure Properties]] | L02-L04 | distilled |
| 006 | [Michael Rabin and Dana Scott - Finite Automata and Their Decision Problems (1959](006-michael-rabin-and-dana-scott-finite-automata-and-their-decision.md) | evidence-based | [[Nondeterministic Finite Automata]], [[Subset Construction]] | L02-L03 | distilled |
| 007 | [Anil Nerode - Linear Automaton Transformations (1958) and the Myhill-Nerode Theo](007-anil-nerode-linear-automaton-transformations-1958-and-the-myhill.md) | evidence-based | [[Myhill-Nerode and DFA Minimization]] | L04, PS2 | distilled |
| 008 | [John Hopcroft - An n log n Algorithm for Minimizing States in a Finite Automaton](008-john-hopcroft-an-n-log-n-algorithm-for-minimizing-states-in-a-fi.md) | evidence-based | [[Myhill-Nerode and DFA Minimization]] | PS2 | distilled |
| 009 | [Noam Chomsky - Three Models for the Description of Language (1956) and On Certai](009-noam-chomsky-three-models-for-the-description-of-language-1956-a.md) | evidence-based | [[Context-Free Grammars]], [[Chomsky Normal Form]] | L05 | distilled |
| 010 | [Bar-Hillel, Perles and Shamir - On Formal Properties of Simple Phrase Structure](010-bar-hillel-perles-and-shamir-on-formal-properties-of-simple-phra.md) | evidence-based | [[Pumping Lemma for Context-Free Languages]], [[Pumping Lemma for Regular Languages]] | L04, L06 | distilled |
| 011 | [Younger (1967) and Kasami (1965) - The CYK Cubic-Time Parsing Algorithm](011-younger-1967-and-kasami-1965-the-cyk-cubic-time-parsing-algorith.md) | evidence-based | [[Chomsky Normal Form]], [[Context-Free Grammars]] | L05, L13 | distilled |
| 012 | [Emil Post - A Variant of a Recursively Unsolvable Problem (1946)](012-emil-post-a-variant-of-a-recursively-unsolvable-problem-1946.md) | evidence-based | [[Post Correspondence Problem]] | L12 | distilled |
| 013 | [Henry Gordon Rice - Classes of Recursively Enumerable Sets and Their Decision Pr](013-henry-gordon-rice-classes-of-recursively-enumerable-sets-and-the.md) | evidence-based | [[Rice's Theorem]] | PS3, L10-L11 | distilled |
| 014 | [Stephen Kleene - On Notation for Ordinal Numbers (1938) and the Recursion Theore](014-stephen-kleene-on-notation-for-ordinal-numbers-1938-and-the-recu.md) | evidence-based | [[The Recursion Theorem]] | L11 | distilled |
| 015 | [Kurt Godel - On Formally Undecidable Propositions (1931)](015-kurt-godel-on-formally-undecidable-propositions-1931.md) | evidence-based | [[Diagonalization and the Halting Problem]], [[The Recursion Theorem]] | L10-L11 | distilled |
| 016 | [Yuri Matiyasevich - Hilbert's Tenth Problem (1970)](016-yuri-matiyasevich-hilbert-s-tenth-problem-1970.md) | evidence-based | [[Decidable and Recognizable Languages]], [[Church-Turing Thesis]] | L09 | distilled |
| 017 | [Juris Hartmanis and Richard Stearns - On the Computational Complexity of Algorit](017-juris-hartmanis-and-richard-stearns-on-the-computational-complex.md) | evidence-based | [[Big-O and Time Complexity]], [[The Class P]], [[Hierarchy Theorems]] | L13, L21 | distilled |
| 018 | [Stephen Cook - The Complexity of Theorem-Proving Procedures (1971)](018-stephen-cook-the-complexity-of-theorem-proving-procedures-1971.md) | evidence-based | [[Cook-Levin Theorem]], [[The Class NP]] | L14 | distilled |
| 019 | [Leonid Levin - Universal Sequential Search Problems (1973)](019-leonid-levin-universal-sequential-search-problems-1973.md) | evidence-based | [[Cook-Levin Theorem]] | L14 | distilled |
| 020 | [Richard Karp - Reducibility Among Combinatorial Problems (1972)](020-richard-karp-reducibility-among-combinatorial-problems-1972.md) | evidence-based | [[NP-Complete Problems]], [[Polynomial-Time Reductions]] | L15-L16 | distilled |
| 021 | [Michael Garey and David Johnson - Computers and Intractability (1979)](021-michael-garey-and-david-johnson-computers-and-intractability-197.md) | evidence-based | [[NP-Complete Problems]], [[Polynomial-Time Reductions]] | L15-L16 | distilled |
| 022 | [David Johnson - Approximation Algorithms for Combinatorial Problems (1974)](022-david-johnson-approximation-algorithms-for-combinatorial-problem.md) | evidence-based | [[Approximation Algorithms]], [[Set Cover Greedy Approximation]] | L16-L17 | distilled |
| 023 | [Vasek Chvatal - A Greedy Heuristic for the Set-Covering Problem (1979)](023-vasek-chvatal-a-greedy-heuristic-for-the-set-covering-problem-19.md) | evidence-based | [[Set Cover Greedy Approximation]] | L17, PS6 | distilled |
| 024 | [Nicos Christofides - Worst-Case Analysis of a New Heuristic for the Travelling S](024-nicos-christofides-worst-case-analysis-of-a-new-heuristic-for-th.md) | evidence-based | [[TSP Approximation]] | L17 | distilled |
| 025 | [Avi Wigderson - Improving the Performance Guarantee for Approximate Graph Colori](025-avi-wigderson-improving-the-performance-guarantee-for-approximat.md) | evidence-based | [[Approximation Algorithms]] | L17, PS6 | distilled |
| 026 | [Arora, Lund, Motwani, Sudan and Szegedy - Proof Verification and the Hardness of](026-arora-lund-motwani-sudan-and-szegedy-proof-verification-and-the.md) | evidence-based | [[Hardness of Approximation]] | L17 | distilled |
| 027 | [Walter Savitch - Relationships Between Nondeterministic and Deterministic Tape C](027-walter-savitch-relationships-between-nondeterministic-and-determ.md) | evidence-based | [[Savitch's Theorem]], [[Space Complexity]] | L18 | distilled |
| 028 | [Larry Stockmeyer and Albert Meyer - Word Problems Requiring Exponential Time (19](028-larry-stockmeyer-and-albert-meyer-word-problems-requiring-expone.md) | evidence-based | [[PSPACE-Completeness and TQBF]] | L19 | distilled |
| 029 | [Lichtenstein and Sipser - Go is Polynomial-Space Hard (1980) and Schaefer - On t](029-lichtenstein-and-sipser-go-is-polynomial-space-hard-1980-and-sch.md) | evidence-based | [[Formula Games and Generalized Geography]] | L19 | distilled |
| 030 | [Immerman (1988) and Szelepcsenyi (1987) - Nondeterministic Space is Closed Under](030-immerman-1988-and-szelepcsenyi-1987-nondeterministic-space-is-cl.md) | evidence-based | [[Space Complexity]], [[Immerman-Szelepcsenyi Theorem]] | L18, L20-L21 | distilled |
| 031 | [Stephen Cook - The P versus NP Problem (Clay Mathematics Institute official prob](031-stephen-cook-the-p-versus-np-problem-clay-mathematics-institute.md) | evidence-based | [[P versus NP]], [[The Class NP]] | L13-L15 | distilled |
| 032 | [Lance Fortnow - The Status of the P versus NP Problem (Communications of the ACM](032-lance-fortnow-the-status-of-the-p-versus-np-problem-communicatio.md) | evidence-based | [[P versus NP]] | L13-L15 | distilled |
| 033 | [Goldwasser, Micali and Rackoff (1989) and Babai (1985) - Interactive Proof Syste](033-interactive-proofs-goldwasser-micali-rackoff-and-babai.md) | evidence-based | [[Interactive Proofs]] | L21-L22 | distilled |
| 034 | [Lund, Fortnow, Karloff and Nisan (1992) and Shamir (1992) - IP = PSPACE](034-lund-fortnow-karloff-nisan-and-shamir-ip-pspace.md) | evidence-based | [[Arithmetization and Sum-Check]], [[Interactive Proofs]] | L22 | distilled |
| 035 | [Schwartz (1980), Zippel (1979) and DeMillo-Lipton (1978) - Random Evaluation of ](035-schwartz-zippel-demillo-lipton-random-evaluation-of-polynomials.md) | evidence-based | [[Schwartz-Zippel Lemma]] | L22 | distilled |
| 036 | [Jones (1975) and Reingold (2008) - Log-Space Reductions and Undirected Connectiv](036-jones-log-space-reductions-and-reingold-undirected-connectivity.md) | evidence-based | [[Log Space and NL]] | L20 | distilled |
| 037 | [John Gill (1977) - Computational Complexity of Probabilistic Turing Machines](037-john-gill-computational-complexity-of-probabilistic-turing-machin.md) | evidence-based | [[Probabilistic Computation and BPP]] | L21 | distilled |
