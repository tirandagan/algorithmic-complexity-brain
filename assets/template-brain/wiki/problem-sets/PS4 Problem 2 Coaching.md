---
type: "coaching"
title: "PS4 Problem 2 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 13
sipser: "7.1, 7.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L13 Time Complexity]]"
  - "[[The Class P]]"
  - "[[Big-O and Time Complexity]]"
source_urls:
  - "https://math.mit.edu/~sipser/book.html"
  - "https://doi.org/10.4007/annals.2004.160.781"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=complexity"
---

# PS4 Problem 2 Coaching

You are asked to show that deciding whether $a^b \equiv c \pmod p$, for natural numbers $a, b, c, p$ given in binary, is in $\mathbf{P}$.

> [!abstract] What this exercises
> - Measuring running time in the **bit length** of the input, not in the values: [[L13 Time Complexity]] (slides 19 and 20, $\mathrm{RELPRIME}$), [[Big-O and Time Complexity]].
> - The template for "show $L\in\mathbf{P}$" and keeping intermediate numbers small: [[The Class P]].
> - Moving from a RAM-style algorithm to a single-tape TM: Theorem 7.8 and the Extended Church-Turing Thesis in [[L13 Time Complexity#Core ideas]].

## Hint ladder

> [!hint]- Hint 1
> Write down the input length first: $n = \Theta(\log a + \log b + \log c + \log p)$. Now look for two exponential traps in the obvious algorithm. How many multiplications does "multiply $a$ by itself $b$ times" use, as a function of $n$? And how many bits does the integer $a^b$ have before you reduce it mod $p$? Either one alone breaks polynomial time.

> [!hint]- Hint 2
> Write the exponent in binary, $b = \sum_j b_j 2^j$. Then $a^b$ is a product of the powers $a^{2^j}$ for which $b_j = 1$. How is $a^{2^{j+1}}$ obtained from $a^{2^j}$, and how many such powers can there be, in terms of the number of bits of $b$?

> [!hint]- Hint 3
> Reduction mod $p$ commutes with multiplication: $(xy) \bmod p = ((x\bmod p)(y\bmod p))\bmod p$. If you reduce after **every** multiplication, how large can any intermediate number get? Combine (number of multiplications) $\times$ (cost of one multiplication and one division of numbers of that size), then decide what to compare with $c$. Finally, decide conventions for the boundary inputs ($p = 0$, $p = 1$, $b = 0$, $c\ge p$) and say how your machine treats them.

## Parallel worked example

[[L13 Time Complexity#Practice problems]], Problem 13.1 ($\mathrm{LINCONG}\in\mathbf{P}$). It has the same shape: a number-theory question on binary inputs, an algebraic fact that turns it into a short computation, a count of iterations that is linear in the number of bits, a polynomial cost per iteration, and a final appeal to Theorem 7.8. It uses Euclid's algorithm where you need a different polynomial-time arithmetic idea, and Worked example 2 there (Euclid on $\langle 89, 55\rangle$) shows how to present an iteration count.

## Self-check before you submit

- [ ] I defined the input length $n$ in bits and used it in every bound.
- [ ] My algorithm never writes down a number whose bit length depends on the **value** of $b$.
- [ ] I stated a loop invariant (what the partial result equals after processing some bits of $b$) and proved it.
- [ ] I bounded the number of iterations by a polynomial in $n$ (not in $b$).
- [ ] I bounded the cost of each arithmetic operation on the sizes that actually occur.
- [ ] I handled the boundary inputs ($p\in\{0,1\}$, $b = 0$, $c\ge p$) explicitly.
- [ ] I concluded single-tape polynomial time via Theorem 7.8 or the Extended Church-Turing Thesis.

## Related

- [[L13 Time Complexity]]
- [[The Class P]]
- [[Big-O and Time Complexity]]
- [[PS4 Problem 3 Coaching]]
- [[PS4 Problem 4 Coaching]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
