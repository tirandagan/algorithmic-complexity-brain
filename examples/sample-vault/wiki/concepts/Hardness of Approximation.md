---
type: "concept"
title: "Hardness of Approximation"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.4, 10.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Approximation Algorithms]]"
  - "[[L16 NP-Completeness and Approximation I]]"
  - "[[L17 Approximation Algorithms II]]"
  - "[[P versus NP]]"
  - "[[Polynomial-Time Reductions]]"
source_urls:
  - "https://doi.org/10.1145/321958.321975"
  - "https://doi.org/10.1145/278298.278306"
  - "https://doi.org/10.1145/502090.502098"
  - "https://doi.org/10.1145/285055.285059"
  - "https://doi.org/10.1145/2591796.2591884"
  - "https://doi.org/10.1016/j.jcss.2007.06.019"
  - "https://doi.org/10.1016/0304-3975(85)90224-5"
  - "https://doi.org/10.1017/CBO9780511921735"
---

# Hardness of Approximation

Hardness of approximation proves that, unless $\mathrm{P} = \mathrm{NP}$, **no** polynomial-time algorithm achieves a given ratio. The tool is a **gap**: a polynomial-time reduction from an NP-complete problem that sends yes-instances to instances with small $\mathrm{OPT}$ and no-instances to instances with $\mathrm{OPT}$ more than $\rho$ times larger. A $\rho$-approximation would tell the two apart and so decide the NP-complete problem. For several problems the hardness threshold exactly matches a simple algorithm: $\tfrac78$ for MAX-3SAT, $\ln n$ for Set Cover, 2 for metric $k$-clustering.

> [!definition] Gap problems and gap-introducing reductions
> For a minimization problem and numbers $a < b$, a reduction $f$ from a language $L$ is **gap-introducing** if, for every input $w$: $w \in L \Rightarrow \mathrm{OPT}(f(w)) \le a$, and $w \notin L \Rightarrow \mathrm{OPT}(f(w)) > b$. If $L$ is NP-complete and $f$ runs in polynomial time, then a polynomial-time $\rho$-approximation with $\rho \le b/a$ implies $\mathrm{P} = \mathrm{NP}$ (run it and compare its cost with $b$; a $\rho$-approximation on a yes-instance returns at most $\rho a \le b$). The maximization version is symmetric. A problem is **APX-hard** if every problem in APX reduces to it by approximation-preserving (PTAS) reductions; consequently an APX-hard problem has no PTAS unless $\mathrm{P} = \mathrm{NP}$, i.e., some constant $\rho > 1$ is NP-hard to achieve.
>
> **PCP Theorem** (Arora, Lund, Motwani, Sudan, Szegedy; Arora and Safra; 1998): $\mathrm{NP} = \mathrm{PCP}(\log n, 1)$, i.e., every NP statement has a proof that a randomized verifier can check by reading only a constant number of bits. Equivalently, there is a constant $\varepsilon > 0$ such that distinguishing satisfiable 3-CNF formulas from those where every assignment fails an $\varepsilon$ fraction of clauses is NP-hard.

## Intuition

- **Exact reductions are fragile with respect to ratios.** An ordinary reduction only promises "yes maps to yes". A gap reduction promises "no maps to *far from* yes", which is what an approximation algorithm can detect.
- **The PCP Theorem is the universal gap generator.** It turns the "one violated clause" difference between satisfiable and unsatisfiable formulas into a constant-fraction difference, which then propagates through gap-preserving reductions.
- **Tight thresholds are a two-sided story.** An algorithm proves "at least this good is possible"; a gap reduction proves "better is impossible unless P = NP". When the numbers meet, the problem's approximability is understood.

## Picture

```mermaid
flowchart LR
  L["NP-complete L (e.g. HAM-CYCLE, 3SAT)"] --> F["Gap reduction f (polynomial time)"]
  F --> YES["w in L: OPT(f(w)) ≤ a"]
  F --> NO["w not in L: OPT(f(w)) > b"]
  YES --> ALG["ρ-approximation, ρ ≤ b/a: output ≤ ρa ≤ b"]
  NO --> ALG2["any output ≥ OPT > b"]
  ALG --> D["Compare output with b: decides L"]
  ALG2 --> D
```
*Notice: the approximation algorithm never needs to be exact; the gap does the work.*

## Example and non-example

**Example (general TSP, L16 slide 24).** From $G = (V, E)$ build costs 1 on edges and $\rho|V| + 1$ on non-edges. Hamiltonian graphs give $\mathrm{OPT} = |V|$; others give $\mathrm{OPT} \ge (\rho + 1)|V| > \rho|V|$. So no constant $\rho$ is achievable unless P = NP (Sahni and Gonzalez 1976). See [[TSP Approximation]].

**Example (MAX-3SAT, L17 slide 36).** Håstad (2001): for every $\varepsilon > 0$ it is NP-hard to satisfy a $(\tfrac78 + \varepsilon)$ fraction of the optimum, even on satisfiable formulas, so the coin-flip $\tfrac78$ algorithm is optimal unless P = NP.

**Example (metric $k$-clustering).** Gonzalez (1985) showed that a $(2 - \varepsilon)$-approximation for minimum maximum-diameter clustering is NP-hard, so farthest-first traversal is optimal. The construction is a gap version of the exact reduction you build in [[PS5 Problem 1 Coaching|PS5 Problem 1]], so it is deliberately not spelled out here.

**Non-example (an ordinary reduction).** $S$ is an independent set iff $V \setminus S$ is a vertex cover, so INDEPENDENT-SET $\equiv_p$ VERTEX-COVER exactly. Yet Vertex Cover is 2-approximable while maximum independent set is NP-hard to approximate within $n^{1-\varepsilon}$ (Håstad; Zuckerman). The complement map does not preserve ratios, so it proves nothing about approximation.

## How it is used

1. **Reading a threshold table.** (Unless noted, "hard" means NP-hard.)
   - Vertex Cover: 2 achievable; hard below about $1.36$ (Dinur-Safra) and $\sqrt2 - \varepsilon$ (Khot-Minzer-Safra); $2 - \varepsilon$ hard only **if** the Unique Games Conjecture holds ([Khot and Regev 2008](https://doi.org/10.1016/j.jcss.2007.06.019)).
   - Set Cover: $H_n \le \ln n + 1$ achievable; $(1 - \varepsilon)\ln n$ hard (Feige 1998 under a quasi-polynomial assumption; Dinur and Steurer 2014 under P ≠ NP).
   - MAX-3SAT: $\tfrac78$ achievable and tight (Håstad 2001).
   - Metric TSP: $\tfrac32 - 10^{-36}$ achievable; hard only below about $\tfrac{123}{122}$. Wide open.
   - General TSP, Max Clique, Max Independent Set, Chromatic Number: no constant factor; the last three are hard even within $n^{1-\varepsilon}$.
2. **Proving a lower bound yourself:** pick an NP-complete source, design costs so that yes and no instances are separated by a multiplicative gap, and check that the gap survives the target's feasibility rules.
3. **Knowing what is open.** P versus NP is open, so every statement here is conditional on P ≠ NP. The Unique Games Conjecture is open. The right constant for metric TSP is open.

## Common mistakes

- Saying "NP-hard to approximate" without the condition: all these results say "unless P = NP" (or under a stated conjecture).
- Claiming Vertex Cover is NP-hard to approximate within $2 - \varepsilon$. That is conditional on the Unique Games Conjecture.
- Attributing Håstad's $\tfrac78$ to the Unique Games Conjecture; it is an unconditional NP-hardness result (given the PCP machinery).
- Reversing the logic of a gap reduction: it maps **from** the NP-complete problem **to** the optimization problem whose approximability you are bounding.
- Treating NP-hardness of the exact optimum as hardness of approximation; Vertex Cover is NP-hard exactly and still 2-approximable.

## Where it appears

- [[L16 NP-Completeness and Approximation I]]: general TSP (slide 24), the PCP-era story of Vertex Cover.
- [[L17 Approximation Algorithms II]]: Håstad's theorem (slide 36), the recap of general TSP (slide 30), Set Cover's $\ln n$ threshold.
- [[Approximation Algorithms]]: the algorithmic side of each threshold.
- [[P versus NP]]: every result here would collapse if P = NP.

## Sources

- Sahni, S., and Gonzalez, T. (1976). P-complete approximation problems. [link](https://doi.org/10.1145/321958.321975)
- Gonzalez, T. F. (1985). Clustering to minimize the maximum intercluster distance. [link](https://doi.org/10.1016/0304-3975(85)90224-5)
- Arora, S., Lund, C., Motwani, R., Sudan, M., and Szegedy, M. (1998). Proof verification and the hardness of approximation problems. [link](https://doi.org/10.1145/278298.278306)
- Feige, U. (1998). A threshold of ln n for approximating set cover. [link](https://doi.org/10.1145/285055.285059)
- Håstad, J. (2001). Some optimal inapproximability results. [link](https://doi.org/10.1145/502090.502098)
- Khot, S., and Regev, O. (2008). Vertex cover might be hard to approximate to within 2 − ε. [link](https://doi.org/10.1016/j.jcss.2007.06.019)
- Dinur, I., and Steurer, D. (2014). Analytical approach to parallel repetition. [link](https://doi.org/10.1145/2591796.2591884)
- Williamson, D. P., and Shmoys, D. B. (2011). The Design of Approximation Algorithms, Ch. 16. [link](https://doi.org/10.1017/CBO9780511921735)

## Related

- [[Approximation Algorithms]]
- [[Vertex Cover Approximation]]
- [[Set Cover Greedy Approximation]]
- [[TSP Approximation]]
- [[P versus NP]]
- [[Polynomial-Time Reductions]]
- [[Cook-Levin Theorem]]
- [[L16 NP-Completeness and Approximation I]]
- [[L17 Approximation Algorithms II]]
- [[Complexity Class Zoo]]
