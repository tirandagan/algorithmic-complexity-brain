# Market Research

Status: researched 2026-12-10. For a personal learning brain, "market" means the landscape of study resources a CS 601 student already has, what each does well, and the gap this brain fills.

## Buyer Hypothesis

Tiran Dagan, a PhD candidate at Stevens Institute of Technology taking the mandatory CS 601 core course, who wants to master every lecture topic for problem sets, the midterm and the final, and to connect the course to his own interactive Theory of Computation app (computation-theory-app).

## Demand Questions

- **Who uses it?** One PhD student first; the vault is shareable with classmates for concepts, labs and reviews (coaching notes stay hints only).
- **What raw materials exist?** The instructor's 22 lecture decks and 6 problem sets, Sipser 3rd ed., and the student's own computation-theory-app.
- **What output saves time?** One place per lecture that explains, shows, lets you run, and tests you; a reduction atlas and class zoo for proofs; review packs with mock exams.
- **What brings the student back?** Each lecture, each problem set, and the two exams.

## Landscape

| Resource | What it does well | What it lacks for CS 601 | Source | Retrieved | Confidence |
|---|---|---|---|---:|---|
| Sipser, 3rd ed. | The course text; rigorous, the numbering exams follow | Static; little history; no labs; approximation algorithms only in §10.1 | [Sipser book page](https://math.mit.edu/~sipser/book.html) | 2026-12-10 | evidence-based |
| MIT OCW 18.404J (Sipser's own course) | Lecture videos and notes by the textbook author | Not aligned to the Stevens slides, problem sets or approximation lectures | [MIT OCW 18.404J](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/) | 2026-12-10 | evidence-based |
| JFLAP | Widely used simulator for finite automata, PDAs, Turing machines and grammars | Desktop Java; simulation only, nothing past computability (no NP, approximation, space) | [JFLAP](https://www.jflap.org) | 2026-12-10 | practitioner |
| Automata Tutor (UPenn, RWTH Aachen) | Auto-graded automaton, regex, grammar and PDA exercises with feedback, used by thousands of students | Exercises only for automata and grammars; no complexity theory | [Alur et al., BEATCS 2015](https://www.cis.upenn.edu/~alur/BEATCS15.pdf) | 2026-12-10 | evidence-based |
| computation-theory-app (Tiran Dagan) | Interactive labs for DFA/NFA, subset construction, minimization, regex, pumping, CFG, CYK, PDA, TM, halting, PCP, SAT, 3SAT → CLIQUE | Covers Sipser chapters 0-9 at survey depth; no coaching, review packs or approximation | [computation-theory-app](https://computation-theory-app.vercel.app) | 2026-12-10 | evidence-based |
| Garey and Johnson; Vazirani; Williamson and Shmoys | Deep references for NP-completeness and approximation | Reference books, not study paths | Ledger ids `garey-johnson-1979`, `vazirani-2001`, `williamson-shmoys-2011` | 2026-12-10 | evidence-based |

## Gap This Brain Fills

1. **Alignment** to the Stevens slides, lecture by lecture, including the approximation-algorithm lectures (L16-L17) that Sipser covers only briefly, and the closing lectures on log space, randomness and interactive proofs (L20-L22), which the companion app covers only as reading.
2. **Proof labs** beyond simulators: pumping-lemma adversary games, GNFA elimination, CNF conversion, Cook-Levin tableau, reduction gadgets, approximation ratios, Savitch and PSPACE games.
3. **Coaching within the Graduate Student Code of Academic Integrity**: hint ladders and parallel examples instead of solutions.
4. **Story and sources**: each lecture told through the original papers, with every DOI verified.
5. **Exam preparation**: misconception catalog, class zoo, reduction atlas, and mock exams with solutions.

## Evidence Log

| Evidence | Source | Retrieved | Confidence | Notes |
|---|---|---:|---|---|
| JFLAP is described as the most widely used automata simulation tool, used in more than a hundred countries | [JFLAP on Wikipedia](https://en.wikipedia.org/wiki/JFLAP), citing a 2011 review | 2026-12-10 | practitioner | Secondary summary; usage figures not independently verified |
| Automata Tutor has been used in courses at 14 universities by more than 3,000 students | [Alur et al., BEATCS 2015](https://www.cis.upenn.edu/~alur/BEATCS15.pdf) | 2026-12-10 | evidence-based | Figures as of the 2015 paper |
| MIT 18.404J is taught by Sipser with full lecture videos | [MIT OCW 18.404J](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/) | 2026-12-10 | evidence-based | Fall 2020 offering |
| The companion app covers Sipser chapters 0-9 with 15 labs | [computation-theory-app source](https://github.com/tirandagan/computation-theory-app) | 2026-12-10 | evidence-based | Read from the repository on 2026-12-09 |
