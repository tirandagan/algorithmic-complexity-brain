---
type: "concept"
title: "P versus NP"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.2, 7.3, 7.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[The Class P]]"
  - "[[The Class NP]]"
  - "[[Cook-Levin Theorem]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
source_urls:
  - "https://www.claymath.org/millennium-problems/p-vs-np/"
  - "https://doi.org/10.1145/1562164.1562186"
  - "https://doi.org/10.1145/129712.129771"
  - "https://doi.org/10.1145/321864.321877"
  - "https://doi.org/10.1145/800157.805047"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=p-np"
  - "https://computation-theory-app.vercel.app/learn?topic=np-lab"
---

# P versus NP

**Is every language whose yes-instances can be checked in polynomial time also decidable in polynomial time?** That is, does $\mathbf{P} = \mathbf{NP}$? We know $\mathbf{P}\subseteq\mathbf{NP}$. Whether the inclusion is strict is **open**: it is one of the Clay Mathematics Institute's seven Millennium Prize Problems, and most researchers believe $\mathbf{P}\ne\mathbf{NP}$, but there is no proof either way. Because of Cook-Levin, the question is equivalent to asking whether $\mathrm{SAT}$ (or any single NP-complete problem) is in $\mathbf{P}$.

> [!definition] The question (Sipser §7.3; Clay problem statement by Cook)
> Is $\mathbf{P} = \mathbf{NP}$? Equivalent forms: $\mathrm{SAT}\in\mathbf{P}$; some NP-complete problem is in $\mathbf{P}$; every NP-complete problem is in $\mathbf{P}$. Status as of 2026: **open**. Related open questions: $\mathbf{NP}\overset{?}{=}\mathbf{coNP}$, $\mathbf{P}\overset{?}{=}\mathbf{NP}\cap\mathbf{coNP}$, $\mathbf{P}\overset{?}{=}\mathbf{PSPACE}$, $\mathbf{NP}\overset{?}{=}\mathbf{PSPACE}$.

## Intuition

Is finding as easy as checking? Checking a proposed Sudoku solution, a schedule, a factorization, or a proof of bounded length is easy. Finding one seems to need search through exponentially many candidates, and Theorem 7.11 simulates nondeterminism only by such a search. $\mathbf{P}=\mathbf{NP}$ would mean that, for every such problem, some polynomial algorithm avoids the search entirely. Gödel already saw the stakes in 1956: if proofs of length $n$ could be found in time like $n$ or $n^2$, "the mental work of a mathematician concerning Yes-or-No questions could be completely replaced by a machine" (Gödel's letter, translated in [Sipser 1992](https://doi.org/10.1145/129712.129771)).

## Picture

![[class-zoo.svg]]
*Proved: $\mathbf{P}\subseteq\mathbf{NP}\subseteq\mathbf{PSPACE}\subseteq\mathbf{EXPTIME}$ and $\mathbf{P}\ne\mathbf{EXPTIME}$. So at least one of those three inclusions is strict, but we do not know which.*

```mermaid
flowchart LR
    Q{"P = NP ?"} -->|"if yes"| Y["P = NP = coNP; every NP-complete problem has a poly-time algorithm"]
    Q -->|"if no"| N["P ⊊ NP; NP-complete problems are not in P"]
    N --> L["Ladner 1975: NP-intermediate problems exist"]
    N --> A["'unless P = NP' hardness results become unconditional lower bounds"]
```
*Both branches are consistent with everything proved so far. Which one is true is the open problem.*

## Example and non-example

- **Example of a consequence.** If $\mathbf{P}=\mathbf{NP}$, then $\mathbf{NP}=\mathbf{coNP}$ (because $\mathbf{P}$ is closed under complement), and the decision version of every NP optimization problem (TSP, knapsack, scheduling) would be polynomial; by self-reduction, so would finding optimal solutions.
- **Example of a conditional theorem.** "If $\mathbf{P}\ne\mathbf{NP}$, then general TSP has no polynomial-time constant-factor approximation" ([[Hardness of Approximation]]); "if $\mathbf{P}\ne\mathbf{NP}$, NFAs cannot be minimized in polynomial time" ([[PS4 Problem 5 Coaching|PS4 Problem 5]]). These are theorems now, because they assume the open hypothesis explicitly.
- **Non-example (does not settle it).** A SAT solver that is fast on industrial instances: the question is about the worst case over all inputs.
- **Non-example (does not settle it).** Results relative to oracles: Baker, Gill and Solovay (1975) built oracles relative to which $\mathbf{P}=\mathbf{NP}$ and others relative to which $\mathbf{P}\ne\mathbf{NP}$, so proof techniques that "relativize" cannot decide the question ([Fortnow 2009](https://doi.org/10.1145/1562164.1562186)).

## How it is used

- **As a hypothesis.** Most of the course's negative results about efficient algorithms are of the form "no polynomial algorithm unless $\mathbf{P}=\mathbf{NP}$". When you write one, name the hypothesis and show how a fast algorithm for your problem would decide an NP-complete (or coNP-complete) language in polynomial time.
- **Proof pattern for "if $X\in\mathbf{P}$ then $\mathbf{P}=\mathbf{NP}$":** reduce an NP-complete problem to $X$ (or its complement, then use that $\mathbf{P}$ is closed under complement) and apply Theorem 7.31.
- **Barriers** ([Fortnow 2009](https://doi.org/10.1145/1562164.1562186)): relativization (Baker-Gill-Solovay 1975), natural proofs (Razborov-Rudich 1997) and algebrization (Aaronson-Wigderson 2008) each rule out a broad family of proof strategies. A proof will need ideas beyond them.
- **Cryptography** relies on problems being hard on average, which needs more than $\mathbf{P}\ne\mathbf{NP}$; but $\mathbf{P}=\mathbf{NP}$ would rule out one-way functions.

## Common mistakes

- Stating that $\mathbf{P}\ne\mathbf{NP}$ has been proved, or that NP-complete problems "require exponential time". Both are open claims.
- Thinking Theorem 7.11 shows nondeterminism gives an exponential speedup: it is only an upper bound on the cost of simulation.
- Confusing $\mathbf{P}\ne\mathbf{NP}$ with "every NP problem not in P is NP-complete" (Ladner).
- Believing $\mathbf{NP}\cap\mathbf{coNP}=\mathbf{P}$ is known (open; factoring is a candidate counterexample).
- Forgetting that $\mathbf{P}\ne\mathbf{EXPTIME}$ **is** proved (time hierarchy theorem), so not every complexity separation is open.

## Where it appears

- [[L13 Time Complexity]]: the "big question" after Theorem 7.11.
- [[L14 NP and the Cook-Levin Theorem]]: slide 10's list of known and unknown relationships; Theorems 7.27 and 7.35.
- [[L15 NP-Complete Problems]]: why thousands of problems stand or fall together.
- [[L16 NP-Completeness and Approximation I]] and [[L17 Approximation Algorithms II]]: "unless $\mathbf{P}=\mathbf{NP}$" inapproximability.
- [[L18 Space Complexity]] and [[L19 PSPACE-Completeness]]: the parallel open question $\mathbf{P}\overset{?}{=}\mathbf{PSPACE}$, while Savitch shows nondeterminism is cheap for space.

## Sources

- Cook, S. A. (2000). The P versus NP Problem, official problem description. Clay Mathematics Institute. [link](https://www.claymath.org/millennium-problems/p-vs-np/)
- Fortnow, L. (2009). The status of the P versus NP problem. [link](https://doi.org/10.1145/1562164.1562186)
- Sipser, M. (1992). The history and status of the P versus NP question. [link](https://doi.org/10.1145/129712.129771)
- Ladner, R. E. (1975). On the structure of polynomial time reducibility. [link](https://doi.org/10.1145/321864.321877)
- Cook, S. A. (1971). The complexity of theorem-proving procedures. [link](https://doi.org/10.1145/800157.805047)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.2 to §7.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[The Class P]]
- [[The Class NP]]
- [[Cook-Levin Theorem]]
- [[NP-Complete Problems]]
- [[Savitch's Theorem]]
- [[Complexity Class Zoo]]
- [[Final Review]]
- [[Misconception Catalog]]
