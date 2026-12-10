---
type: "concept"
title: "Big-O and Time Complexity"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "7.1"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L13 Time Complexity]]"
  - "[[The Class P]]"
  - "[[Turing Machine Variants]]"
  - "[[Space Complexity]]"
source_urls:
  - "https://doi.org/10.1145/1008328.1008329"
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.1145/321356.321362"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=complexity"
---

# Big-O and Time Complexity

The running time of a decider is the **worst-case** number of steps it takes on inputs of length $n$, and big-O compares such functions while ignoring constant factors and small inputs. Two habits make this precise and exam-proof: measure everything in the **length of the encoding** (bits, not numeric values), and remember that exact time classes such as $\mathrm{TIME}(n)$ depend on the machine model, while polynomial time does not.

> [!definition] Running time, big-O and TIME (Sipser Definitions 7.1, 7.2, 7.7)
> For a deterministic decider $M$, $f(n) = \max\{\text{steps of } M \text{ on } w : |w| = n\}$. For $f,g:\mathbb N\to\mathbb R^+$: $f(n) = O(g(n))$ iff there are positive integers $c, n_0$ with $f(n)\le c\,g(n)$ for all $n\ge n_0$; $f(n) = o(g(n))$ iff $f(n)/g(n)\to 0$. Knuth's companions: $f = \Omega(g)$ iff $g = O(f)$, and $f = \Theta(g)$ iff both. $\mathrm{TIME}(t(n))$ is the set of languages decided by an $O(t(n))$-time **single-tape** deterministic TM.

## Intuition

Big-O asks "who wins in the long run, up to a constant budget?". Constant factors depend on the machine, the encoding and the programmer, so the theory throws them away; growth rates survive every reasonable change. Inside a polynomial only the highest power matters, the base of a logarithm is a constant factor ($\log_2 n = \log_2 10\cdot\log_{10} n$), but the base of an exponential is **not** ($3^n \ne O(2^n)$). And every polynomial loses to every exponential: $n^k = 2^{k\log_2 n} = 2^{o(n)}$.

On a Turing machine, time is mostly **head travel**. The one-tape machine for $\{0^k1^k\}$ that crosses off one pair per round trip pays $\Theta(n)$ per pair and $\Theta(n^2)$ in all; halving the counts each pass pays $O(n)$ per pass for $O(\log n)$ passes; a second tape removes the travel altogether.

## Picture

![[L13-0k1k-race-anim.svg]]
*The same language, three running times: $O(n^2)$, $O(n\log n)$ and (on two tapes) $O(n)$.*

```mermaid
flowchart LR
    A["log n"] --> B["√n"] --> C["n"] --> D["n log n"] --> E["n²"] --> F["n³"] --> G["n^k"] --> H["2^n"] --> I["3^n"] --> J["n!"]
```
*Each function is $o(\cdot)$ of the one to its right. Everything up to $n^k$ is polynomial; from $2^n$ on, exponential or worse.*

## Example and non-example

- **Example.** $f(n) = 5n^3 + 2n^2 + 22n + 6 = O(n^3)$ with $c = 6$, $n_0 = 10$: at $n = 10$, $n^3 = 1000\ge 2n^2 + 22n + 6 = 426$, and the gap only grows. Also $f = O(n^4)$ (big-O is an upper bound, not a tight one) but $f\ne O(n^2)$.
- **Example.** The slide 8 machine for $\{0^k1^k\}$ takes $\frac{n^2}{2}+\frac{7n}{2}$ steps on members, so it runs in time $O(n^2)$.
- **Non-example.** $n^2\ne O(n\log n)$: $n^2/(n\log n) = n/\log n\to\infty$, so no constant $c$ works.
- **Non-example.** $2^{2n}\ne O(2^n)$, because $2^{2n}/2^n = 2^n$ is unbounded. Constant factors in the **exponent** matter.
- **Trap example.** Trial division on a number $N$ takes about $\sqrt N$ steps. In the input length $n\approx\log_2 N$ that is $2^{n/2}$: exponential, not "square-root time".

## How it is used

- **Proving $f = O(g)$:** exhibit $c$ and $n_0$, or show $\limsup f/g<\infty$.
- **Proving $f\ne O(g)$:** show $f/g\to\infty$, or assume $c, n_0$ exist and pick $n$ large enough to contradict them.
- **Analysing an algorithm** (Sipser's style): split it into stages; bound the number of times each stage runs and the cost of one run, both in terms of the **input length**; multiply and add. For numbers, input length is the number of bits.
- **Analysing a TM:** count sweeps of the head times the length of the tape region it sweeps.
- **Model changes:** $k$ tapes to 1 tape squares the time (Theorem 7.8); RAM to TM is a polynomial blowup; NTM to DTM is exponential (Theorem 7.11). So state which model a $\mathrm{TIME}(\cdot)$ claim uses.

## Common mistakes

- Writing $O(N)$ for an algorithm on a binary number $N$ and calling it linear: it is $O(2^n)$. This "pseudo-polynomial" trap reappears in [[L15 NP-Complete Problems]].
- Reading "$=$" in $f = O(g)$ as equality: $n = O(n^2)$ does not mean $n^2 = O(n)$.
- Treating big-O as a tight bound. Use $\Theta$ when you mean "exactly this order".
- Saying $\{0^k1^k\}\in\mathrm{TIME}(n)$ because a 2-tape machine does it in linear time: $\mathrm{TIME}$ is defined on one tape, where $o(n\log n)$ time decides only regular languages.
- Forgetting that the worst case is over **all** inputs of length $n$, including ones rejected early or late.

## Where it appears

- [[L13 Time Complexity]]: definitions, the three $\{0^k1^k\}$ machines, Theorems 7.8 and 7.11.
- [[L14 NP and the Cook-Levin Theorem]]: the $O(n^{2k}\log n)$ size of the Cook-Levin formula.
- [[L15 NP-Complete Problems]]: pseudo-polynomial $O(nW)$ versus polynomial.
- [[L17 Approximation Algorithms II]] and [[L18 Space Complexity]]: the same notation for running times of approximation algorithms and for space bounds.
- Coaching: [[PS4 Problem 2 Coaching]] (bits versus values).

## Sources

- Knuth, D. E. (1976). Big Omicron and big Omega and big Theta. [link](https://doi.org/10.1145/1008328.1008329)
- Hartmanis, J., and Stearns, R. E. (1965). On the computational complexity of algorithms. [link](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- Hennie, F. C., and Stearns, R. E. (1966). Two-tape simulation of multitape Turing machines. [link](https://doi.org/10.1145/321356.321362)
- Sipser, M. (2012). Introduction to the Theory of Computation, 3rd ed., §7.1. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L13 Time Complexity]]
- [[The Class P]]
- [[Turing Machine Variants]]
- [[P versus NP]]
- [[Space Complexity]]
- [[Complexity Class Zoo]]
- [[Misconception Catalog]]
