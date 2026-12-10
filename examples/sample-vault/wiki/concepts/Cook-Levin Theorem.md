---
type: "concept"
title: "Cook-Levin Theorem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[The Class NP]]"
  - "[[Computation History Method]]"
  - "[[NP-Complete Problems]]"
source_urls:
  - "https://doi.org/10.1145/800157.805047"
  - "https://www.mathnet.ru/eng/ppi914"
  - "https://doi.org/10.1109/MAHC.1984.10036"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
  - "https://computation-theory-app.vercel.app/learn?topic=np-lab"
---

# Cook-Levin Theorem

$\mathrm{SAT}$ is NP-complete: every language in $\mathbf{NP}$ reduces to Boolean satisfiability in polynomial time. The proof writes, for a fixed polynomial-time NTM $M$ and an input $w$, a CNF formula that is satisfiable exactly when some branch of $M$ accepts $w$; the formula describes a grid of configurations and checks it with purely **local** $2\times 3$ window constraints. Because the output is in CNF, $\mathrm{CNFSAT}$ is NP-complete too, and it is the root of every NP-completeness reduction in the course.

> [!definition] Theorem 7.37 (Sipser): Cook-Levin
> $\mathrm{SAT}=\{\langle\phi\rangle : \phi \text{ is a satisfiable Boolean formula}\}$ is NP-complete. For every $A\in\mathbf{NP}$ there is a polynomial-time $w\mapsto\phi_w$, with $\phi_w$ in CNF, such that $w\in A\iff\phi_w\in\mathrm{SAT}$. Consequently $\mathrm{SAT}\in\mathbf{P}\iff\mathbf{P}=\mathbf{NP}$ (Sipser Theorem 7.27).

## Intuition

A computation is a movie; each frame is a configuration. Stack $T$ frames into a $T\times(T+3)$ grid (a `#` at each end, one state cell, $T$ tape cells). A grid is a genuine accepting computation iff four checkable things hold: every cell holds exactly one symbol; row 1 is the start configuration on $w$; $q_{\text{accept}}$ appears; and every pair of consecutive rows is a legal step. The last condition looks global but is **local**: in one step a TM changes only the cells next to its head, so it suffices that every $2\times 3$ window is one of a finite list of legal patterns fixed by $\delta$. Nondeterminism costs nothing: the formula allows every legal branch, and a satisfying assignment picks an accepting one.

## Picture

![[L14-cook-levin-tableau.svg]]
*The four subformulas and their sizes; $\phi_{\text{move}}$ is the only one that looks at two rows.*

```mermaid
flowchart LR
    G["grid of x_ijs variables, T rows × (T+3) columns"] --> C["φ_cell: one symbol per cell"]
    G --> S["φ_start: row 1 = # q0 w ⊔...⊔ #"]
    G --> M["φ_move: every 2×3 window legal"]
    G --> A["φ_accept: q_accept somewhere"]
    C --> PHI["φ_w = conjunction of all four, CNF, size O(n^2k log n)"]
    S --> PHI
    M --> PHI
    A --> PHI
```
*Each piece is CNF on its own, so the conjunction is CNF.*

## Example and non-example

- **Example.** The lab preset "Slide 22 NTM on ab" ($T = 4$): rows `# q1 a b _ _ #`, `# b q1 b _ _ #`, `# q2 b c _ _ #`, `# b qacc c _ _ #` satisfy all four subformulas. The other branch at row 3, `# b a q2 _ _ #`, leads to $q_{\text{rej}}$ and fails only $\phi_{\text{accept}}$. Worked out in [[L14 NP and the Cook-Levin Theorem#Worked examples]].
- **Example of an illegal window.** Top `a b a`, bottom `a a a`: no state in the top row, yet the centre changed. $\phi_{\text{move}}$ contains a clause forbidding exactly this pattern at every position.
- **Non-example ($2\times 2$ windows).** With only $2\times 2$ windows a fake tableau can create a phantom $q_{\text{accept}}$ far from the head, because both cells of a $2\times 2$ window are edge cells and either may legally change when a head sits just outside. [[L14 NP and the Cook-Levin Theorem#Practice problems|Practice Problem 14.4]] gives an explicit machine.
- **Non-example (misreading the size).** The number of *legal patterns* is at most $|C|^6$, a constant. What grows with $n$ is the number of *positions*, $(T-1)(T+1) = O(n^{2k})$.

## How it is used

- **As the root of hardness.** After Cook-Levin, NP-hardness of $X$ needs only one reduction from a known NP-complete problem (Theorem 7.36); see [[NP-Complete Problems]].
- **As a template:** "simulate a machine by local constraints on a grid". The same idea proves undecidability with unbounded grids in the [[Computation History Method]] (PCP, $\mathrm{ALL}_{\mathrm{CFG}}$, tiling) and PSPACE-hardness of $\mathrm{TQBF}$ in [[L19 PSPACE-Completeness]].
- **In practice:** any NP search problem can be compiled into CNF and handed to a SAT solver. Hardware verification and bounded model checking do exactly this.

Proof checklist for exam answers: (1) $\mathrm{SAT}\in\mathbf{NP}$; (2) fix $M$ and $T = O(n^k)$; (3) define variables; (4) write the four subformulas; (5) prove both directions, citing the window claim for $\Leftarrow$; (6) bound the size, including the $O(\log n)$ bits per variable index.

## Common mistakes

- Treating the NTM as part of the input. $M$ is fixed for the language $A$; only $w$ is the input to the reduction, which is why the window table is a constant.
- Claiming that converting $\phi_{\text{move}}$ to CNF blows up exponentially. Forbid illegal windows one clause at a time: $O(1)$ clauses per window.
- Forgetting $\mathrm{SAT}\in\mathbf{NP}$, half of "NP-complete".
- Saying the theorem shows SAT needs exponential time. It shows SAT is as hard as anything in $\mathbf{NP}$; whether that is hard is open ([[P versus NP]]).
- Forgetting the padding convention: halted branches repeat their last configuration so that every branch has exactly $T$ rows.

## Where it appears

- [[L14 NP and the Cook-Levin Theorem]]: statement, tableau, windows, size.
- [[L15 NP-Complete Problems]]: $\mathrm{CNFSAT}$ is the root; $\mathrm{CNFSAT}\le_{\mathrm{P}}\mathrm{3CNFSAT}$ starts the tree.
- [[L12 The Computation History Method]]: the unbounded ancestor of the tableau.
- [[L19 PSPACE-Completeness]]: the quantified analogue for $\mathrm{TQBF}$.

## Sources

- Cook, S. A. (1971). The complexity of theorem-proving procedures. [link](https://doi.org/10.1145/800157.805047)
- Levin, L. A. (1973). Universal sequential search problems. [link](https://www.mathnet.ru/eng/ppi914)
- Trakhtenbrot, B. A. (1984). A survey of Russian approaches to perebor algorithms. [link](https://doi.org/10.1109/MAHC.1984.10036)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L14 NP and the Cook-Levin Theorem]]
- [[The Class NP]]
- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[Computation History Method]]
- [[P versus NP]]
- [[Lab Hub]]
