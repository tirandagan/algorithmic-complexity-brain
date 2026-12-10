---
type: "concept"
title: "Turing Machine Variants"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "3.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L08 Turing Machines]]"
  - "[[Turing Machines]]"
  - "[[Church-Turing Thesis]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[Big-O and Time Complexity]]"
  - "[[PS3 Problem 2 Coaching]]"
source_urls:
  - "https://doi.org/10.2307/1970290"
  - "https://doi.org/10.2307/2371809"
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.1145/321356.321362"
  - "https://doi.org/10.1137/S0097539796300921"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=tm-variants"
---

# Turing Machine Variants

Multiple tapes, nondeterminism, a doubly infinite tape, a "stay put" move, a printer instead of an input (enumerators), two stacks, or a single queue: every reasonable change to the Turing machine leaves the class of **recognizable** languages and the class of **decidable** languages exactly where they were. The changes affect **speed**: a $k$-tape machine is simulated on one tape with quadratic slowdown, and a nondeterministic machine on a deterministic one with exponential slowdown. This robustness is the main evidence for the [[Church-Turing Thesis]].

> [!definition] Two central variants (Sipser §3.2)
> A **$k$-tape TM** has $\delta : Q \times \Gamma^k \to Q \times \Gamma^k \times \{L, R, S\}^k$, input on tape 1, other tapes blank. A **nondeterministic TM** has $\delta : Q \times \Gamma \to \mathcal{P}(Q \times \Gamma \times \{L, R\})$; it accepts if some branch of its computation tree accepts, and it is a **decider** only if every branch halts on every input.
> **Theorem 3.13:** every multitape TM has an equivalent single-tape TM (time $t \mapsto O(t^2)$ for $t(n) \ge n$). **Theorem 3.16:** every NTM has an equivalent deterministic TM (time $t \mapsto 2^{O(t)}$). **Corollaries 3.15, 3.18, 3.19:** the same languages are recognizable, and the same are decidable, in all three models.

## Intuition

- **Packing.** Put the $k$ tapes side by side on one tape between $\#$ markers and mark each virtual head with a dot. One move of $M$ becomes "sweep to read the dots, sweep back to update them". The tape is only $O(n + t)$ long, so each move costs $O(n + t)$.
- **Breadth-first, not depth-first.** An NTM's computation tree may have infinite branches. Depth-first search can get stuck in one; trying addresses $\epsilon, 1, 2, \dots, b, 11, 12, \dots$ in shortlex order, restarting from the root each time, reaches every finite accepting node.
- **Power plateaus, speed does not.** Once a model can store an unbounded tape it can simulate any other such model; the only question left is how fast, which is the subject of complexity theory.

## Picture

![[L08-ntm-bfs-simulation-anim.svg]]
*Notice: the address tape counts $\epsilon \to 1 \to 2 \to 3 \to 11 \to \cdots \to 312$; every trial halts after $|\alpha|$ steps, so the infinite branch 1, 11, 111, … cannot trap the simulator.*

```mermaid
flowchart LR
    NTM["Nondeterministic TM"] -->|"BFS on address tape: 2^O(t)"| T3["3-tape DTM"]
    KT["k-tape TM"] -->|"pack with # and dots: O(t²)"| T1["1-tape DTM"]
    T3 --> KT
    DI["Doubly infinite tape"] -->|"fold at cell 0"| KT
    SP["Stay-put moves"] -->|"R then L"| T1
    EN["Enumerator"] <-->|"dovetailing (Theorem 3.21)"| T1
    QS["2 stacks or 1 queue"] <-->|"PS3 Problems 2 and 3"| T1
```
*Notice: every arrow is a simulation. Arrows into the 1-tape DTM show "no extra power"; the two-way arrows show equivalence in both directions.*

## Example and non-example

**Example (a variant that adds nothing).** A doubly infinite tape: fold it at cell 0 onto two tapes, simulating moves on the negative half with L and R swapped, then apply Theorem 3.13 (worked as [[L08 Turing Machines#Practice problems]], Problem 8.2).

**Example (a "weak" variant that is still universal).** A finite control with **two stacks**, or with **one FIFO queue**, recognizes all Turing-recognizable languages (Minsky 1961; Post 1943). Even two **counters** suffice ([Minsky 1961](https://doi.org/10.2307/1970290)). The simulations are PS3 Problems 2 and 3 and are coached, not solved, in [[PS3 Problem 2 Coaching]] and [[PS3 Problem 3 Coaching]].

**Non-example (a variant that loses power).** A **read-only** TM (two-way head, no writing) recognizes only regular languages ([[L08 Turing Machines#Practice problems]], Problem 8.5). A finite control with a single stack is a PDA and recognizes only context-free languages. Taking away the ability to write, or restricting memory to one stack, drops below the plateau.

| Variant | Same recognizable languages? | Simulation cost |
|---|---|---|
| $k$ tapes | yes (Theorem 3.13) | $O(t^2)$ on one tape; $O(t \log t)$ on two tapes ([Hennie and Stearns 1966](https://doi.org/10.1145/321356.321362)) |
| Nondeterminism | yes (Theorem 3.16) | $2^{O(t)}$ known; polynomial is the [[P versus NP]] question |
| Doubly infinite tape, stay-put, left reset | yes | polynomial |
| Enumerator | yes (Theorem 3.21) | not a time bound: dovetailing |
| 2 stacks, 1 queue, 2 counters | yes (Minsky 1961, Post 1943) | counters: exponential |
| Quantum TM | yes ([Bernstein and Vazirani 1997](https://doi.org/10.1137/S0097539796300921)) | exponential classical simulation known; polynomial is open |
| Read-only TM, 1 stack | **no** (regular, context-free) | — |

## How it is used

1. **Design with the convenient model, conclude for the standard one.** Use extra tapes or nondeterministic guessing in a construction, then cite Theorem 3.13 or 3.16. Example: closure of recognizable languages under concatenation by guessing the split point.
2. **Prove equivalence by mutual simulation.** Show each model simulates one step of the other; state the invariant that links their configurations; handle boundary cases (left wall, growing tape).
3. **NTM deciders need every branch to halt.** When you guess, make sure every branch halts if you claim decidability.
4. **Count the overhead when time matters.** The $O(t^2)$ bound shows that P is the same for 1-tape and $k$-tape machines ([[L13 Time Complexity]]); the $2^{O(t)}$ bound is why NP is not obviously inside P ([[The Class NP]]).

## Common mistakes

- **"Nondeterminism or extra tapes recognize more languages."** They do not; they may be faster.
- **"An NTM with a looping branch can still be a decider if another branch accepts."** It cannot.
- **"Two stacks give a class between context-free and recognizable."** Two stacks already give everything recognizable.
- **Using DFS to simulate an NTM.** It fails on infinite branches; use BFS over addresses.
- **Forgetting the overflow shift** when a packed head walks onto a $\#$; without it the single-tape simulation is wrong, not just slow.

## Where it appears

- [[L08 Turing Machines]] proves Theorems 3.13 and 3.16 and states the two-stack and queue results.
- [[L09 Church-Turing Thesis and Decidability]] treats enumerators as a variant and proves Theorem 3.21.
- [[L13 Time Complexity]] measures the cost of the multitape and nondeterministic simulations.
- [[L14 NP and the Cook-Levin Theorem]] uses NTMs to define NP.

## Sources

- Minsky, M. L. (1961). Recursive Unsolvability of Post's Problem of "Tag" and Other Topics in Theory of Turing Machines. [link](https://doi.org/10.2307/1970290)
- Post, E. L. (1943). Formal Reductions of the General Combinatorial Decision Problem. [link](https://doi.org/10.2307/2371809)
- Hartmanis, J., and Stearns, R. E. (1965). On the Computational Complexity of Algorithms. [link](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- Hennie, F. C., and Stearns, R. E. (1966). Two-Tape Simulation of Multitape Turing Machines. [link](https://doi.org/10.1145/321356.321362)
- Bernstein, E., and Vazirani, U. (1997). Quantum Complexity Theory. [link](https://doi.org/10.1137/S0097539796300921)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §3.2. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[Turing Machines]]
- [[L08 Turing Machines]]
- [[Church-Turing Thesis]]
- [[Pushdown Automata]]
- [[The Class NP]]
- [[P versus NP]]
- [[PS3 Problem 2 Coaching]]
- [[PS3 Problem 3 Coaching]]
- [[Lab Hub]]
