---
type: "coaching"
title: "PS3 Problem 3 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "3.1, 3.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L08 Turing Machines]]"
  - "[[Turing Machine Variants]]"
  - "[[Turing Machines]]"
  - "[[PS3 Problem 2 Coaching]]"
source_urls:
  - "https://doi.org/10.2307/2371809"
  - "https://doi.org/10.2307/1970290"
  - "https://doi.org/10.1088/0950-7671/26/12/301"
  - "https://www-math.mit.edu/~sipser/book.html"
---

# PS3 Problem 3 Coaching

You are asked to show that a **FIFO automaton** (a PDA whose stack is replaced by a queue that is pushed at one end and pulled at the other, inspired by EDSAC's mercury delay lines) is as powerful as a TM: (a) a TM simulates one step of a FIFO automaton; (b) a FIFO machine simulates a TM step that moves right; (c) a FIFO machine simulates a TM step that moves left.

> Stevens Graduate Student Code of Academic Integrity: this page gives hints and a checklist only. Work the problem yourself before opening each hint.

> [!abstract] What this exercises
> - Simulating one machine model by another, one step at a time: [[Turing Machine Variants]], [[L08 Turing Machines#Constructions step by step]].
> - Configurations, markers and boundary cases on a TM tape: [[Turing Machines]], [[L08 Turing Machines#Core ideas]].
> - Memory with restricted access, contrasted with a stack: [[Pushdown Automata]]. Historical context: Wilkes and Renwick's EDSAC ([1949](https://doi.org/10.1088/0950-7671/26/12/301)) stored bits in a circulating delay line, which is a queue.

## Hint ladder

### Part (a): a TM simulates a FIFO automaton

> [!hint]- Hint 1
> You may design a multitape TM and appeal to Theorem 3.13. Which tapes would be convenient: one for the read-only input, one for the queue?

> [!hint]- Hint 2
> Keep the queue's contents in one contiguous block on its tape. Decide which end of the block is the push end and which is the pull end, and how the TM finds each end (blanks or markers).

> [!hint]- Hint 3
> List what one FIFO transition requires: possibly read the current input symbol and advance, possibly pull (read and erase at one end), change state, possibly push (write at the other end). Say how the TM performs each piece and what happens when the block needs room on the push side. Also say how the TM's finite control remembers the FIFO automaton's state, and when the TM accepts.

### Part (b): a FIFO machine simulates a right move

> [!hint]- Hint 1
> Pulling a symbol and immediately pushing it back **rotates** the queue without changing the cyclic order of its contents, just like the pulses circulating in a delay line. So the queue can hold the whole TM tape as a cycle.

> [!hint]- Hint 2
> Choose an invariant for the start of each simulated TM step. Which tape cell would be most convenient to have at the pulling end of the queue? You will also want a special symbol in the queue marking where the tape's used portion ends, so that the cycle has a recognizable seam.

> [!hint]- Hint 3
> Suppose the cell under the head is at the pulling end. For $\delta(q, a) = (q', b, R)$: after you pull it and push the newly written symbol, which cell is now at the pulling end? Does your invariant still hold? What must happen if the symbol now exposed is your end-of-tape marker, meaning the head just moved onto a fresh blank cell?

### Part (c): a FIFO machine simulates a left move

> [!hint]- Hint 1
> Keep the same invariant as in part (b). After a left move, the cell you want at the pulling end is the one immediately to the left of the cell just written. Where is that cell in the queue now? You can only move symbols from the pulling end to the pushing end.

> [!hint]- Hint 2
> You will have to rotate almost the entire queue, but the finite control cannot count up to the tape length. So you need a way to recognize the moment to stop. What could you mark when you push the newly written symbol?

> [!hint]- Hint 3
> Try holding one pulled symbol "in hand" in the finite control while you rotate, so that the machine always sees one position ahead before deciding what to push. Combine that one-symbol delay with your mark to stop at exactly the right cell. Check the special case where the head is already at the leftmost cell, and make sure the end-of-tape marker passes through the rotation unharmed.

## Parallel worked example

See [[L08 Turing Machines#Practice problems]], **Problem 8.4** (TM with left reset). That machine also cannot step left directly: it simulates a left move using only "go back to the start" and forward motion, with a marker on the target cell and a pebble that advances until its right neighbor is the marked cell. Part (c) has the same difficulty (a backward step in a model that only moves forward) in a cyclic setting, where "go back to the start" is replaced by rotating the queue.

## Self-check before you submit

- [ ] (a) You specify the TM's tape layout and how it finds both ends of the queue.
- [ ] (a) You handle reading or not reading input, pulling, pushing (including making room), state change, and acceptance.
- [ ] (b) You state the invariant precisely: which cell is at which end of the queue at the start of each step, and where the end-of-tape marker is.
- [ ] (b) You show a right move preserves the invariant, including the case where the head moves onto a new blank cell.
- [ ] (c) You explain how the machine knows when to stop rotating without counting.
- [ ] (c) You handle the leftmost-cell case and show the invariant holds afterwards.
- [ ] (b, c) You explain how the input is initially loaded and how acceptance and rejection of the TM carry over.
- [ ] You do not claim efficiency: a left move costs a full rotation, which is fine for a simulation.

## Related

- [[L08 Turing Machines]]
- [[Turing Machine Variants]]
- [[Turing Machines]]
- [[Pushdown Automata]]
- [[Church-Turing Thesis]]
- [[PS3 Problem 2 Coaching]]
- [[Midterm Review]]
