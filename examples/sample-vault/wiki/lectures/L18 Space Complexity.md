---
type: "lecture"
title: "L18 Space Complexity"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 18
sipser: "8.1, 8.2"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Space Complexity]]"
  - "[[Savitch's Theorem]]"
  - "[[PSPACE-Completeness and TQBF]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[L19 PSPACE-Completeness]]"
  - "[[Complexity Class Zoo]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1016/S0022-0000(70)80006-X"
  - "https://doi.org/10.1145/800125.804029"
  - "https://doi.org/10.1090/S0002-9947-1965-0170805-7"
  - "https://doi.org/10.1109/FOCS.1965.11"
  - "https://doi.org/10.1109/FOCS.1965.14"
  - "https://doi.org/10.1016/S0019-9958(64)90120-2"
  - "https://doi.org/10.1137/0217058"
  - "https://doi.org/10.1007/BF00299636"
  - "https://eatcs.org/index.php/godel-prize?id=383"
  - "https://math.mit.edu/~sipser/book.html"
  - "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=space-complexity"
  - "https://computation-theory-app.vercel.app/learn?topic=space-intro"
  - "https://computation-theory-app.vercel.app/learn?topic=savitch"
  - "https://computation-theory-app.vercel.app/learn?topic=l-nl"
  - "https://computation-theory-app.vercel.app/learn?topic=hierarchy-thm"
---

# L18 Space Complexity

**Time is spent once; space can be erased and used again.** Measuring a Turing machine by the number of tape cells it touches, instead of the number of steps it takes, sandwiches every space class between two time classes: $\mathrm{TIME}(t) \subseteq \mathrm{SPACE}(t) \subseteq \mathrm{TIME}(2^{O(t)})$, which gives $\mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXPTIME}$. The surprise of the lecture is Savitch's Theorem: a deterministic machine can simulate a nondeterministic one with only the *square* of its space, so $\mathrm{NPSPACE} = \mathrm{PSPACE}$, a collapse that nobody knows how to prove for time.

> [!abstract] At a glance
> - Space complexity of deciders (deterministic and nondeterministic), $\mathrm{SPACE}(f(n))$ and $\mathrm{NSPACE}(f(n))$, and the two time-space inclusions proved by configuration counting.
> - $\mathrm{SAT} \in \mathrm{SPACE}(n)$, hence $\mathrm{NP} \subseteq \mathrm{PSPACE}$; $ALL_{\mathrm{DFA}}$ is easy, but $\overline{ALL_{\mathrm{NFA}}}$ needs a "short rejected string" lemma and a nondeterministic guesser to land in $\mathrm{NSPACE}(n)$.
> - Savitch's Theorem $\mathrm{NSPACE}(f(n)) \subseteq \mathrm{SPACE}(f^2(n))$ via the midpoint procedure `CANYIELD`, then $\mathrm{PSPACE} = \mathrm{NPSPACE}$, the hierarchy $\mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXPTIME}$, and the definition of $\mathrm{PSPACE}$-completeness.
> - Sipser: Chapter 8 introduction (Definitions 8.1, 8.2, Examples 8.3, 8.4), §8.1 (Theorem 8.5), §8.2 (Definition 8.6, Figure 8.7), §8.3 opening (Definition 8.8); background on $\mathrm{L}$, $\mathrm{NL}$ from §8.4 to §8.6.
> - Builds on: [[L13 Time Complexity]], [[L14 NP and the Cook-Levin Theorem]], [[Nondeterministic Finite Automata]], [[Linear Bounded Automata]].
> - Unlocks: [[L19 PSPACE-Completeness]], [[PSPACE-Completeness and TQBF]], [[Formula Games and Generalized Geography]].

## The story

Space complexity was born in the same year as time complexity. In 1965 Juris Hartmanis and Richard Stearns defined complexity classes by the running time of multitape Turing machines ([Hartmanis and Stearns 1965](https://doi.org/10.1090/S0002-9947-1965-0170805-7)), and that same year, at the Symposium on Switching Circuit Theory and Logical Design, Stearns, Hartmanis and Philip Lewis did the same for the amount of tape, then called "memory" or "tape complexity", and proved that more space lets a machine decide strictly more languages ([Stearns, Hartmanis and Lewis 1965](https://doi.org/10.1109/FOCS.1965.11)). A companion paper at the same symposium showed that every context-free language can be recognized with only $O(\log^2 n)$ tape ([Lewis, Stearns and Hartmanis 1965](https://doi.org/10.1109/FOCS.1965.14)), an early hint that clever reuse of memory beats the obvious algorithm.

A year earlier, linguistics had already posed the central question. **Sige-Yuki Kuroda** proved that nondeterministic linear bounded automata recognize exactly the context-sensitive languages ([Kuroda 1964](https://doi.org/10.1016/S0019-9958(64)90120-2)) and asked two questions that became famous as the *LBA problems*: is deterministic linear space as powerful as nondeterministic linear space, and are context-sensitive languages closed under complement? In today's notation the first asks whether $\mathrm{SPACE}(n) = \mathrm{NSPACE}(n)$. It is **still open**.

In 1970 **Walter Savitch**, who had studied tape complexity as a doctoral student at Berkeley, published the answer that made space famous ([Savitch 1970](https://doi.org/10.1016/S0022-0000(70)80006-X)). For time, simulating nondeterminism seemed to cost an exponential, and it still does as far as anyone can prove. For space, Savitch showed the cost is at most a square: $\mathrm{NSPACE}(f(n)) \subseteq \mathrm{SPACE}(f^2(n))$ for space-constructible $f(n) \ge \log n$. He phrased the heart of the argument as *threading a maze*: decide whether a directed graph has a path from one room to another while remembering as little as possible. The trick is to guess a midpoint, solve the first half, **erase**, and solve the second half in the very same cells. Whether the square is necessary is unknown to this day.

Three years later **Larry Stockmeyer and Albert Meyer** turned the slide's innocent example $ALL_{\mathrm{NFA}}$ into a theorem: universality of regular expressions and NFAs is $\mathrm{PSPACE}$-complete ([Stockmeyer and Meyer 1973](https://doi.org/10.1145/800125.804029)), in the same paper that made $\mathrm{TQBF}$ complete for $\mathrm{PSPACE}$ ([[L19 PSPACE-Completeness]]). That explains the slide's remark that $\overline{ALL_{\mathrm{NFA}}}$ is "not known to be in NP or in co-NP": placing it in either class would give $\mathrm{NP} = \mathrm{PSPACE}$.

Kuroda's second question fell in 1987. **Neil Immerman** at Yale ([Immerman 1988](https://doi.org/10.1137/0217058)) and **Róbert Szelepcsényi**, then a student in Bratislava ([Szelepcsényi 1988](https://doi.org/10.1007/BF00299636)), independently proved by *inductive counting* that $\mathrm{NSPACE}(f(n)) = \mathrm{coNSPACE}(f(n))$ for $f(n) \ge \log n$. Most experts had expected the opposite, by analogy with $\mathrm{NP}$ versus $\mathrm{coNP}$. They shared the 1995 Gödel Prize ([EATCS](https://eatcs.org/index.php/godel-prize?id=383)). Space, it turns out, collapses in ways time refuses to.

> [!story] "Space can be reused over and over"
> The slide that proves $\mathrm{NP} \subseteq \mathrm{PSPACE}$ ends with the motto of the whole chapter: "Time keeps marching on, no going back. But Space can be reused over and over!" (L18 slides, Stevens CS 601). Every theorem in this lecture is that sentence made precise: configuration counting bounds time by space, `SAT` reuses one assignment-sized scratchpad $2^m$ times, and Savitch reuses the same stack frame for the left and right halves of every recursive call.

## Picture it

![[L18-space-hierarchy.svg]]
*Notice the colour of each relationship: two equalities are proved (space collapses), two strict separations are proved by hierarchy theorems, and every other inclusion is open, even though at least one of $\mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} \subseteq \mathrm{EXPTIME}$ must be strict.*

![[L18-savitch-stack-anim.svg]]
*Watch Slot 2 and Slot 3: after the left half $c_0 \to c_4$ returns, the right half $c_4 \to c_7$ is computed in exactly the cells the left half vacated, so at most $\log_2 8 + 1 = 4$ frames ($b = 8, 4, 2, 1$; the animation draws the slots for $b = 8, 4, 2$) ever coexist even though many calls run over time.*

```mermaid
flowchart LR
  L["L = SPACE(log n)"] --> NL["NL = coNL"]
  NL --> P["P"]
  P --> NP["NP"]
  NP --> PS["PSPACE = NPSPACE"]
  PS --> EXP["EXPTIME"]
  L -. "strict (space hierarchy)" .-> PS
  P -. "strict (time hierarchy)" .-> EXP
```
*Solid arrows are inclusions whose strictness is open; dotted arrows are proved strict. $\mathrm{NL} = \mathrm{coNL}$ and $\mathrm{PSPACE} = \mathrm{NPSPACE}$ are theorems; $\mathrm{L}$ versus $\mathrm{NL}$, $\mathrm{P}$ versus $\mathrm{NP}$ and $\mathrm{NP}$ versus $\mathrm{PSPACE}$ are not.*

```mermaid
flowchart TD
  A["CANYIELD(c1, c2, b)"] --> B{"b = 1?"}
  B -->|yes| C["accept iff c1 = c2 or c1 yields c2 in one step of N"]
  B -->|no| D["next configuration cmid of size f(n)"]
  D --> E["left: CANYIELD(c1, cmid, ceil(b/2))"]
  E -->|accept| F["right: CANYIELD(cmid, c2, floor(b/2)) in the same cells"]
  E -->|reject| D
  F -->|accept| G["accept"]
  F -->|reject| D
  D -->|"no cmid left"| H["reject"]
```
*The two recursive calls are made one after the other, never side by side. That single fact turns an exponential path into a stack of depth $\log_2 b$.*

## Core ideas

> [!definition] Definition 8.1 (Sipser): Space complexity
> Let $M$ be a deterministic TM that halts on all inputs. Its **space complexity** is $f:\mathbb{N}\to\mathbb{N}$, where $f(n)$ is the maximum number of tape cells $M$ scans on any input of length $n$; we say $M$ **runs in space** $f(n)$. If $M$ is a nondeterministic TM all of whose branches halt on all inputs, $f(n)$ is the maximum number of cells scanned on **any branch** for any input of length $n$. (The slide adds $f(n) \ge n$: a single-tape machine must at least hold its input. Sublinear space needs a read-only input tape, Sipser §8.4.)

> [!definition] Definition 8.2 (Sipser): Space complexity classes
> For $f:\mathbb{N}\to\mathbb{R}^+$,
> $$\mathrm{SPACE}(f(n)) = \{L : L \text{ is decided by an } O(f(n))\text{-space deterministic TM}\},$$
> $$\mathrm{NSPACE}(f(n)) = \{L : L \text{ is decided by an } O(f(n))\text{-space nondeterministic TM}\}.$$

> [!theorem] Theorem (L18 slide 1; Sipser §8.1 and §8.2): Time-space inclusions
> For $t(n) \ge n$: (1) $\mathrm{TIME}(t(n)) \subseteq \mathrm{SPACE}(t(n))$ and $\mathrm{NTIME}(t(n)) \subseteq \mathrm{NSPACE}(t(n))$; (2) $\mathrm{SPACE}(t(n)) \subseteq \mathrm{TIME}(2^{O(t(n))}) = \bigcup_c \mathrm{TIME}(c^{t(n)})$, and also $\mathrm{NSPACE}(t(n)) \subseteq \mathrm{TIME}(2^{O(t(n))})$. Corollary: $\mathrm{P} \subseteq \mathrm{PSPACE}$ and $\mathrm{PSPACE} \subseteq \mathrm{EXPTIME}$.

> [!proof]- Proof sketch
> (1) In $t(n)$ steps the head moves at most $t(n)$ times, so it scans at most $t(n) + 1$ cells (absorbed by the $O(\cdot)$ in Definition 8.2). (2) A configuration of a machine confined to $s = O(t(n))$ cells is a state, a head position and a tape content: at most $|Q| \cdot s \cdot |\Gamma|^{s} = 2^{O(t(n))}$ possibilities. A deterministic decider never repeats a configuration (a repeat would mean it loops forever), so it halts within $2^{O(t(n))}$ steps. For a nondeterministic space-$t$ decider, a deterministic machine builds the configuration graph ($2^{O(t(n))}$ nodes) and searches it for an accepting configuration reachable from the start, in time polynomial in its size, which is still $2^{O(t(n))}$.

> [!theorem] Example 8.3 (Sipser): $\mathrm{SAT} \in \mathrm{SPACE}(n)$, hence $\mathrm{NP} \subseteq \mathrm{PSPACE}$
> The machine $M_1$: on $\langle\phi\rangle$ with variables $x_1,\dots,x_m$, for each assignment evaluate $\phi$; accept if some assignment satisfies it. It uses linear space although it may run for $2^m$ rounds.

> [!proof]- Proof sketch
> Each round writes one assignment ($m \le n$ bits) and evaluates $\phi$ in $O(n)$ cells; the next round **overwrites** the same cells. So $\mathrm{SAT} \in \mathrm{SPACE}(n)$. To get all of $\mathrm{NP}$: either combine with Cook-Levin ($A \le_p \mathrm{SAT}$ for every $A \in \mathrm{NP}$) and closure of $\mathrm{PSPACE}$ under $\le_p$ (Problem 18.3), or directly let a decider for $A$ enumerate every certificate of length $n^k$ and run the polynomial-time verifier on each, reusing space. A third route: $\mathrm{NP} \subseteq \mathrm{NPSPACE} = \mathrm{PSPACE}$ by Savitch.

> [!theorem] Lemma (L18 slide 4; Sipser Example 8.4): Short rejected strings
> If an NFA $A$ with $q$ states rejects some string, it rejects a string of length at most $2^q$ (in fact at most $2^q - 1$).

> [!proof]- Proof sketch
> Run the subset ("clones") simulation on a shortest rejected $w = w_1\cdots w_m$: let $S_i$ be the set of states active after $w_1\cdots w_i$, so $S_m \cap F = \emptyset$. If $m \ge 2^q$, the $m + 1$ sets $S_0,\dots,S_m$ cannot all differ, so $S_i = S_j$ for some $i < j$. Deleting $w_{i+1}\cdots w_j$ leaves a shorter string that drives $A$ through the same sets afterwards and ends in $S_m$, still rejected. That contradicts minimality.

> [!theorem] Theorem (Sipser Example 8.4): $\overline{ALL_{\mathrm{NFA}}} \in \mathrm{NSPACE}(n)$
> $\overline{ALL_{\mathrm{NFA}}} = \{\langle A\rangle : A \text{ is an NFA and } L(A) \ne \Sigma^*\}$ is decided by a nondeterministic TM in linear space. Consequently $ALL_{\mathrm{NFA}} \in \mathrm{coNSPACE}(n)$, and by Savitch both lie in $\mathrm{SPACE}(n^2)$.

> [!proof]- Proof sketch
> Keep the current set $S$ of active states ($q$ bits) and a binary counter up to $2^q$ ($q + 1$ bits). Repeatedly: if $S \cap F = \emptyset$, accept; if the counter reached $2^q$, reject this branch; otherwise guess a symbol $\sigma$, replace $S$ by the $\varepsilon$-closure of $\delta(S, \sigma)$, and increment. By the lemma an accepting branch exists iff $A$ rejects something. Every branch halts thanks to the counter. Space $O(q) \subseteq O(n)$. The deterministic alternative on slide 4 must store a candidate string of length up to $2^q$, which costs $2^{O(n)}$ space: the guess saves an exponential.

> [!theorem] Theorem 8.5 (Sipser): Savitch's Theorem (Savitch 1970)
> For any function $f:\mathbb{N}\to\mathbb{R}^+$ with $f(n) \ge n$,
> $$\mathrm{NSPACE}(f(n)) \subseteq \mathrm{SPACE}(f^2(n)).$$
> (The slide states $f(n) \ge n$; the theorem holds for space-constructible $f(n) \ge \log n$ using a read-only input tape, Sipser §8.4.) See [[Savitch's Theorem]].

> [!proof]- Proof sketch
> Let NTM $N$ decide $A$ in space $f(n)$; modify it to erase its tape and park the head before accepting, so there is one accepting configuration $c_{\text{accept}}$. There are at most $t = |Q| \cdot f(n) \cdot d^{f(n)} = 2^{O(f(n))}$ configurations ($d = |\Gamma|$); round $t$ up to a power of 2. `CANYIELD(c1, c2, b)` decides whether $N$ can go from $c_1$ to $c_2$ in at most $b$ steps: if $b = 1$, check $c_1 = c_2$ or one legal step; otherwise, for every configuration $c_{\text{mid}}$ of size $f(n)$, test `CANYIELD(c1, cmid, b/2)` and then, **reusing the same space**, `CANYIELD(cmid, c2, b/2)`. Accept $w$ iff `CANYIELD(cstart, caccept, t)`. Correctness: a computation of length at most $b$ has a midpoint. Space: each frame holds $c_1, c_2, c_{\text{mid}}$ and $b$ in binary, $O(f(n))$ cells; depth $\log_2 t = O(f(n))$; total $O(f^2(n))$. The machine must compute $f(n)$ to enumerate configurations, which is why constructibility is assumed (the assumption can be removed by trying $f = 1, 2, 3, \dots$).

> [!definition] Definition 8.6 (Sipser): PSPACE (and NPSPACE)
> $$\mathrm{PSPACE} = \bigcup_{k} \mathrm{SPACE}(n^k), \qquad \mathrm{NPSPACE} = \bigcup_{k} \mathrm{NSPACE}(n^k).$$

> [!theorem] Theorem (Sipser §8.2): $\mathrm{PSPACE} = \mathrm{NPSPACE}$
> Nondeterminism adds no power to polynomial-space computation.

> [!proof]- Proof sketch
> $\mathrm{PSPACE} \subseteq \mathrm{NPSPACE}$ because a deterministic TM is a special NTM. Conversely, by Savitch, $\mathrm{NSPACE}(n^k) \subseteq \mathrm{SPACE}(n^{2k})$ for every $k$, so $\bigcup_k \mathrm{NSPACE}(n^k) \subseteq \bigcup_k \mathrm{SPACE}(n^{2k}) = \mathrm{PSPACE}$. Since deterministic space is closed under complement (swap accept and reject of a decider), also $\mathrm{PSPACE} = \mathrm{coPSPACE}$.

> [!theorem] Theorem (L18 slide 10; Sipser Figure 8.7 and §9.1): The hierarchy
> $$\mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE} = \mathrm{NPSPACE} \subseteq \mathrm{EXPTIME}, \qquad \mathrm{P} \subsetneq \mathrm{EXPTIME}.$$
> The strict inclusion comes from the time hierarchy theorem (Sipser §9.1). So at least one of the three inclusions $\mathrm{P} \subseteq \mathrm{NP}$, $\mathrm{NP} \subseteq \mathrm{PSPACE}$, $\mathrm{PSPACE} \subseteq \mathrm{EXPTIME}$ is strict, and **which one is open**. All three are believed strict.

> [!definition] Definition 8.8 (Sipser): PSPACE-complete
> $B$ is **$\mathrm{PSPACE}$-complete** if (1) $B \in \mathrm{PSPACE}$ and (2) every $A \in \mathrm{PSPACE}$ satisfies $A \le_p B$ (polynomial-*time* mapping reduction). If only (2) holds, $B$ is **$\mathrm{PSPACE}$-hard**. The slide ends by asking whether natural complete problems exist; [[L19 PSPACE-Completeness]] answers with $\mathrm{TQBF}$ and Generalized Geography, and Stockmeyer-Meyer showed $ALL_{\mathrm{NFA}}$ is one too.

> [!theorem] Beyond the slides (Sipser §8.4 to §8.6): $\mathrm{L}$, $\mathrm{NL}$, and $\mathrm{NL} = \mathrm{coNL}$
> With a read-only input tape and a work tape, $\mathrm{L} = \mathrm{SPACE}(\log n)$ and $\mathrm{NL} = \mathrm{NSPACE}(\log n)$. Savitch gives $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$; Immerman and Szelepcsényi proved $\mathrm{NSPACE}(f(n)) = \mathrm{coNSPACE}(f(n))$ for $f(n) \ge \log n$, so $\mathrm{NL} = \mathrm{coNL}$. The space hierarchy theorem (Sipser §9.1) gives $\mathrm{L} \subsetneq \mathrm{PSPACE}$. Open: $\mathrm{L} \stackrel{?}{=} \mathrm{NL}$, $\mathrm{NL} \stackrel{?}{=} \mathrm{P}$.

## Constructions step by step

**1. Configuration counting: $\mathrm{SPACE}(t(n)) \subseteq \mathrm{TIME}(2^{O(t(n))})$.**
1. Fix a deterministic decider $M$ that uses at most $s(n) \le c_0 t(n)$ cells.
2. Count configurations: $|Q|$ states $\times$ $s(n)$ head positions $\times$ $|\Gamma|^{s(n)}$ tape contents.
3. Rewrite: $|Q| \cdot s(n) \cdot |\Gamma|^{s(n)} = 2^{\log|Q| + \log s(n) + s(n)\log|\Gamma|} = 2^{O(t(n))}$, using $\log s(n) = O(\log t(n)) \subseteq O(t(n))$.
4. A halting deterministic run has no repeated configuration, so its length is below this count.
- *Why it works:* determinism means a repeated configuration repeats forever, contradicting "always halts".
- *Bound:* the time bound is a pure counting bound; nothing is simulated.

**2. `SAT` in linear space (Example 8.3).**
1. Reserve $m$ cells for an assignment, initialized to $0\cdots0$.
2. Evaluate $\phi$ under the assignment (a pass over the input that substitutes values and simplifies in $O(n)$ cells).
3. If true, accept. Otherwise increment the assignment as a binary counter, erasing the evaluation scratch.
4. After $1\cdots1$ fails, reject.
- *Space:* $O(n)$. *Time:* $2^m \cdot \mathrm{poly}(n)$. Same cells, $2^m$ times.

**3. Guessing a rejected string for $\overline{ALL_{\mathrm{NFA}}}$ (Example 8.4).**
1. Write $S = E(\{q_0\})$ as a $q$-bit vector; set a $(q+1)$-bit counter to 0.
2. If $S \cap F = \emptyset$: accept.
3. If the counter equals $2^q$: reject this branch.
4. Guess $\sigma \in \Sigma$; overwrite $S$ with $E(\delta(S, \sigma))$; increment; go to 2.
- *Why it works:* the short-witness lemma; the counter guarantees every branch halts, as a decider must.
- *Space:* $O(q) = O(n)$. Writing the guessed string down instead would cost $2^q$ cells.

**4. `CANYIELD` (Theorem 8.5).**
1. Preprocess $N$: unique accepting configuration; compute $f(n)$ and $t = 2^{\lceil d f(n)\rceil}$ with $d$ chosen so $t$ exceeds the configuration count.
2. Call `CANYIELD(cstart, caccept, t)`.
3. In a call with $b > 1$, loop $c_{\text{mid}}$ over all strings of length $f(n)$ that encode configurations, in lexicographic order; for each, call left then right with bounds $\lceil b/2\rceil$ and $\lfloor b/2\rfloor$.
4. Return accept as soon as both halves accept; reject when the loop ends.
- *Why it works:* strong induction on $b$; a shortest accepting computation repeats no configuration, so it has length at most $t$.
- *Space:* $(\log_2 t + 1)$ frames $\times$ $O(f(n))$ cells $= O(f^2(n))$. *Time:* $2^{O(f^2(n))}$, enormous (Problem 18.5).

## Run it

> [!lab] Savitch stack-reuse lab
> [Open the Savitch visualizer](../../labs/savitch-visualizer.html): step `CANYIELD(c1, c2, t)` on a small configuration graph and watch the "Total calls executed" counter race ahead of "Peak stack depth". Presets: *5-Node Chain (c0 -> c4, dist = 4)*, *6-Node Nondeterministic NTM Graph (dead branch + accept)*, *8-Node Path (c0 -> c7, t = 8, peak depth = 4)*, *Disconnected Graph (No Accepting Path)*. More labs: [[Lab Hub]].
> Companion app: [Space Complexity](https://computation-theory-app.vercel.app/learn?topic=space-complexity) · [Space, PSPACE and games](https://computation-theory-app.vercel.app/learn?topic=space-intro) · [Savitch's theorem](https://computation-theory-app.vercel.app/learn?topic=savitch) · [L, NL, and NL = coNL](https://computation-theory-app.vercel.app/learn?topic=l-nl) · [The hierarchy theorems](https://computation-theory-app.vercel.app/learn?topic=hierarchy-thm)

1. **Try** the 5-Node Chain with `CANYIELD(c0, c4, 3)` and then with bound 4. **Predict** each verdict before stepping. **Check**: bound 3 rejects (no midpoint is within 2 steps of $c_0$ and within 1 step of $c_4$), bound 4 accepts through $c_{\text{mid}} = c_2$.
2. **Try** the 8-Node Path with $t = 8$. **Predict** the peak stack depth and whether the total number of calls is larger or smaller than 8. **Check**: peak depth is $\log_2 8 + 1 = 4$, while dozens of calls execute; the green "REUSE" events show a right half landing in a slot the left half just vacated.
3. **Try** the 6-Node NTM graph, whose configurations $c_1$ and $c_3$ form a cycle. **Predict** whether `CANYIELD` can loop forever on the cycle. **Check**: it halts and accepts $c_0 \to c_5$, because recursion is driven by the step bound $b$, which halves each level, not by walking the graph.

## Worked examples

**Worked example 1: a 30-symbol witness from an 11-state NFA.**
Over the unary alphabet $\{1\}$, let $A$ have an accepting start state $s$ with $\varepsilon$-moves to three cycles: $a_0 \to a_1 \to a_0$ (accept $a_1$), $b_0 \to b_1 \to b_2 \to b_0$ (accept $b_1, b_2$) and $c_0 \to c_1 \to \cdots \to c_4 \to c_0$ (accept $c_1,\dots,c_4$). So $q = 11$.
- $\varepsilon$ is accepted ($s \in F$). After reading $1^k$ with $k \ge 1$, the active set is $\{a_{k \bmod 2}, b_{k \bmod 3}, c_{k \bmod 5}\}$.
- $1^k$ is rejected iff all three components sit on their non-accepting state 0, i.e. $k \equiv 0 \pmod 2$, $\pmod 3$ and $\pmod 5$, i.e. $30 \mid k$. The shortest rejected string is $1^{30}$, longer than $q = 11$.
- The lemma's bound $2^{11} = 2048 \ge 30$ holds, and the guesser of Example 8.4 finds $1^{30}$ on the branch that keeps guessing 1, using an 11-bit set and a 12-bit counter. A deterministic search through strings would have to *write down* candidates of length up to $2^{11}$. Adding cycles of lengths 7, 11, 13, ... makes the shortest witness (the product of the cycle lengths) grow faster than any polynomial in $q$, roughly like $e^{\Theta(\sqrt{q \ln q})}$, which is why no polynomial bound works and the lemma's safe general bound is $2^q$.

**Worked example 2: tracing `CANYIELD` on a 5-node chain.**
Configurations $c_0 \to c_1 \to c_2 \to c_3 \to c_4$ (each yields only the next). Query `CANYIELD(c0, c4, 4)`; midpoints are tried in the order $c_0, c_1, c_2, \dots$
- $c_{\text{mid}} = c_0$: left `(c0, c0, 2)` accepts (zero steps), right `(c0, c4, 2)` rejects.
- $c_{\text{mid}} = c_1$: left `(c0, c1, 2)` accepts, right `(c1, c4, 2)` rejects (distance 3).
- $c_{\text{mid}} = c_2$: left `(c0, c2, 2)` accepts via its own midpoint $c_1$ with base calls `(c0, c1, 1)` and `(c1, c2, 1)`; then right `(c2, c4, 2)` runs **in the same frames** and accepts via $c_3$. Answer: accept.
- Peak stack: frames for $b = 4, 2, 1$, that is $\log_2 4 + 1 = 3$ frames. With bound 3 the halves are $\lceil 3/2\rceil = 2$ and $\lfloor 3/2\rfloor = 1$; a midpoint would need distance $\le 2$ from $c_0$ (only $c_0, c_1, c_2$) and distance $\le 1$ to $c_4$ (only $c_3, c_4$). No overlap, so reject. The exact threshold is the true distance 4.

**Worked example 3: the `SAT` scratchpad.**
Take $\phi = (x_1 \lor x_2) \land (\bar x_1 \lor x_3) \land (\bar x_2 \lor \bar x_3)$, $m = 3$. The work area holds 3 assignment bits plus room to evaluate.
- Round `000`: clause 1 false, reject the round, erase. Round `001`: clause 1 still false. Round `010`: $(x_1 \lor x_2)$ true, $(\bar x_1 \lor x_3)$ true, $(\bar x_2 \lor \bar x_3)$ true. Accept.
- Had $\phi$ been unsatisfiable, all $2^3 = 8$ rounds would run in the same cells. Space stays $O(n)$ while time grows like $2^m$, exactly the motto: the clock cannot be rewound, the tape can.

## Practice problems

**Problem 18.1 (easy).** A deterministic TM $M$ has $|Q| = 10$, $|\Gamma| = 4$, always halts, and scans at most $2n$ cells on inputs of length $n$. Give an explicit bound (no hidden constants) on its number of steps. Does the same bound apply to every branch of a nondeterministic TM with the same parameters?

> [!example]- Solution
> Configurations: $10$ states $\times$ $2n$ head positions $\times$ $4^{2n} = 16^n$ tape contents, so $N(n) = 20n \cdot 16^n$. A halting deterministic run never repeats a configuration, so it makes at most $N(n) - 1 = 20n\cdot 16^n - 1$ steps. For an NTM decider, yes: if some branch repeated a configuration $c$, the cycle $c \vdash^* c$ could be followed forever, giving an infinite branch, which a decider (all branches halt) cannot have. So every branch has at most $20n \cdot 16^n - 1$ steps. Even for a machine that only *accepts* in space $2n$, a shortest accepting branch repeats nothing and obeys the same bound.

**Problem 18.2 (medium; closure properties in the style of Sipser's Chapter 8 exercises).** Prove that $\mathrm{PSPACE}$ is closed under (a) complement, (b) union and intersection, (c) concatenation, (d) star.

> [!example]- Solution
> Let $M_A, M_B$ decide $A, B$ in space $O(n^a), O(n^b)$; $k = \max(a, b)$.
> (a) Swap accept and reject of $M_A$; same space.
> (b) Run $M_A(w)$, store its one-bit answer, erase, run $M_B(w)$; combine with OR or AND. Space $O(n^k)$.
> (c) For $i = 0, \dots, n$ (an $O(\log n)$-bit counter): run $M_A$ on $w_1\cdots w_i$; if it accepts, erase and run $M_B$ on $w_{i+1}\cdots w_n$; accept if both accept for some $i$. Space $O(n + n^k)$.
> (d) If $w = \varepsilon$ accept. Otherwise keep a cursor $p \leftarrow 1$; while $p \le n$, guess an end $e \ge p$, run $M_A$ on $w_p\cdots w_e$, reject the branch if it rejects, else $p \leftarrow e + 1$; accept when $p = n + 1$. This is an $O(n^a)$-space NTM, so $A^* \in \mathrm{NPSPACE} = \mathrm{PSPACE}$. (A deterministic alternative: a bit table $d[0..n]$ with $d[0] = 1$ and $d[j] = 1$ iff some $i < j$ has $d[i] = 1$ and $w_{i+1}\cdots w_j \in A$, using $O(n + n^a)$ space.)

**Problem 18.3 (medium).** Prove: if $A \le_p B$ and $B \in \mathrm{PSPACE}$ then $A \in \mathrm{PSPACE}$. Why must the reduction run in polynomial *time*?

> [!example]- Solution
> Let $f$ run in time $O(n^r)$ and $M_B$ use space $O(m^s)$. On $w$: compute $f(w)$ (time $O(n^r)$, hence space $O(n^r)$, and $|f(w)| \le c\,n^r$); run $M_B$ on $f(w)$, using $O((n^r)^s) = O(n^{rs})$ space; answer as $M_B$ does. Correct because $w \in A \iff f(w) \in B$; total space $O(n^{rs})$. The time bound matters twice. First, it caps $|f(w)|$; a polynomial-space reducer could print an exponentially long string. Second, with polynomial-space reductions the notion of completeness collapses: every $B \in \mathrm{PSPACE}$ other than $\emptyset$ and $\Sigma^*$ would be "complete", because the reducer could decide $A$ itself and print a fixed yes- or no-instance of $B$.

**Problem 18.4 (medium-hard).** $EQ_{\mathrm{NFA}} = \{\langle A, B\rangle : A, B \text{ NFAs}, L(A) = L(B)\}$. Prove $EQ_{\mathrm{NFA}} \in \mathrm{SPACE}(n^2)$.

> [!example]- Solution
> *Short separating string:* simulate both NFAs by their active sets $(S_A, S_B)$; there are $2^{q_A + q_B}$ pairs. A shortest string in $L(A) \triangle L(B)$ cannot repeat a pair (cut the loop, as in the lemma), so it has length $< 2^{q_A + q_B}$.
> *$\overline{EQ_{\mathrm{NFA}}} \in \mathrm{NSPACE}(n)$:* keep $S_A$, $S_B$ (with $\varepsilon$-closures) and a $(q_A + q_B + 1)$-bit counter. Accept if exactly one of $S_A \cap F_A$, $S_B \cap F_B$ is nonempty; reject the branch when the counter reaches $2^{q_A + q_B}$; otherwise guess $\sigma$, update both sets, increment. Space $O(q_A + q_B) = O(n)$.
> *Finish:* Savitch gives $\overline{EQ_{\mathrm{NFA}}} \in \mathrm{SPACE}(n^2)$; deterministic space is closed under complement, so $EQ_{\mathrm{NFA}} \in \mathrm{SPACE}(n^2) \subseteq \mathrm{PSPACE}$.

**Problem 18.5 (exam-hard).** (a) Show that Savitch's proof works for $f(n) = \log n$ on a TM with a read-only input tape, giving $\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)$. What must a configuration record? (b) Bound the running time of `CANYIELD`, and explain why the midpoint trick does not show $\mathrm{NP} \subseteq \mathrm{P}$.

> [!example]- Solution
> (a) A configuration records the state ($O(1)$ bits), the input-head position ($\lceil\log_2 n\rceil$ bits), the work-head position ($O(\log\log n)$ bits) and the work-tape contents ($O(\log n)$ bits). The input itself is **not** part of a configuration: it never changes and every call can read it. So a configuration has $O(\log n)$ bits, there are $t = |Q| \cdot n \cdot O(\log n) \cdot |\Gamma|^{O(\log n)} = n^{O(1)}$ of them, the depth is $\log_2 t = O(\log n)$, and each frame holds $O(\log n)$ bits: $O(\log^2 n)$ in total. (For $\mathrm{NL} \subseteq \mathrm{P}$ one uses breadth-first search on the polynomial-size configuration graph instead.)
> (b) A call with bound $b$ loops over all $t$ midpoints and makes up to two calls with bound about $b/2$, so the number of calls satisfies $T(b) \le 2t \cdot T(b/2)$, giving $T(t) \le (2t)^{\log_2 t + 1} = 2^{O(\log^2 t)}$. For an $f(n)$-space NTM, $\log t = O(f(n))$, so the time is $2^{O(f^2(n))}$: $n^{O(\log n)}$ for $f = \log n$, $2^{O(n^2)}$ for $f = n$. For an $\mathrm{NP}$ machine that runs $n^k$ steps (hence space $n^k$), start the recursion at $b = n^k$: depth $O(\log n)$, but every level still loops over $t = 2^{O(n^k)}$ midpoints, so time is $2^{O(n^k \log n)}$, worse than trying all $2^{n^k}$ certificates. Savitch buys space with time; it says nothing about $\mathrm{P}$ versus $\mathrm{NP}$, which remains open.

## Self-check

1. True or false: a deterministic TM that runs in $O(n^3)$ space and always halts must halt within $2^{O(n^3)}$ steps.

> [!question]- Answer
> True. It has at most $|Q| \cdot O(n^3) \cdot |\Gamma|^{O(n^3)} = 2^{O(n^3)}$ configurations and cannot repeat one.

2. Why does `SAT` need only linear space when checking all assignments takes exponential time?

> [!question]- Answer
> The same $O(n)$ cells hold one assignment and its evaluation, and they are overwritten for the next assignment. Space is reused; time is not.

3. In the proof that $\overline{ALL_{\mathrm{NFA}}} \in \mathrm{NSPACE}(n)$, how much space does the counter up to $2^q$ need: $2^q$ cells, $q^2$ cells, $O(q)$ cells, or $O(\log q)$ cells?

> [!question]- Answer
> $O(q)$ cells: a binary counter up to $2^q$ has $q + 1$ bits. Storing a *string* of length $2^q$ (slide 4's deterministic plan) is what would cost $2^q$ cells.

4. True or false: Savitch's Theorem gives $\mathrm{NSPACE}(n) \subseteq \mathrm{SPACE}(n^2)$, which proves $\mathrm{SPACE}(n) \neq \mathrm{NSPACE}(n)$.

> [!question]- Answer
> False. An upper bound is not a separation. $\mathrm{SPACE}(n) \stackrel{?}{=} \mathrm{NSPACE}(n)$ is Kuroda's first LBA problem and is open.

5. In `CANYIELD(c1, c2, b)` for an $f(n)$-space NTM, what are the recursion depth and the space per frame?

> [!question]- Answer
> Depth $\log_2 t = O(f(n))$ because $b$ starts at $t = 2^{O(f(n))}$ and halves; each frame stores $O(f(n))$ cells (configurations and $b$ in binary). Total $O(f^2(n))$.

6. Which inclusion is known to be strict: $\mathrm{P} \subseteq \mathrm{NP}$, $\mathrm{NP} \subseteq \mathrm{PSPACE}$, $\mathrm{PSPACE} \subseteq \mathrm{EXPTIME}$, or $\mathrm{P} \subseteq \mathrm{EXPTIME}$?

> [!question]- Answer
> Only $\mathrm{P} \subsetneq \mathrm{EXPTIME}$, by the time hierarchy theorem. The other three are open (at least one of them must be strict).

## Exam traps

> [!trap] "A linear-space machine runs in linear time."
> $\mathrm{SPACE}(n)$ machines may run for $2^{O(n)}$ steps, like $M_1$ for `SAT`. The correct sandwich is $\mathrm{TIME}(t) \subseteq \mathrm{SPACE}(t) \subseteq \mathrm{TIME}(2^{O(t)})$.

> [!trap] "Savitch's algorithm is divide and conquer, so it runs in polynomial time."
> Every level loops over all $2^{O(f(n))}$ midpoints, so the time is $2^{O(f^2(n))}$. Only the *space* is $O(f^2(n))$.

> [!trap] "The guesser for $\overline{ALL_{\mathrm{NFA}}}$ does not need a counter."
> Without the $2^q$ cap, a branch could guess symbols forever when $L(A) = \Sigma^*$. A space-bounded NTM *decider* must halt on every branch.

> [!trap] "`CANYIELD(cstart, caccept, t)` works as is for any NTM."
> An NTM can accept in many configurations (different leftovers on the tape). Either make the accepting configuration unique (erase, park the head, then accept) or loop over all accepting configurations at the top level.

> [!trap] "PSPACE = NPSPACE, so by the same argument P = NP."
> Savitch erases the left half and reuses its cells for the right half. Time cannot be erased, so the argument has no time analogue; $\mathrm{P}$ versus $\mathrm{NP}$ is open.

> [!trap] "Counting to $2^q$ takes $2^q$ cells."
> A counter up to $N$ takes $\lceil\log_2(N+1)\rceil$ bits. Confusing "store the count" with "store the string" is exactly the gap between slide 4 ($2^{O(n)}$ space) and slide 5 ($O(n)$ space).

> [!trap] "$\mathrm{PSPACE}$-hardness can use polynomial-space reductions."
> Definition 8.8 uses polynomial-*time* reductions. With space-bounded reductions every nontrivial language in $\mathrm{PSPACE}$ would be complete, so the notion would say nothing.

## Connections

- **Back:** [[L13 Time Complexity]] and [[Big-O and Time Complexity]] supply $\mathrm{TIME}(t)$ and the model conventions that the time-space inclusions compare against.
- **Back:** [[L14 NP and the Cook-Levin Theorem]] supplies $\mathrm{SAT}$, verifiers and the Cook-Levin tableau; together with Problem 18.3 they give $\mathrm{NP} \subseteq \mathrm{PSPACE}$.
- **Back:** [[L03 NFA to DFA and Regular Expressions]] and the [[Subset Construction]] are the "clones" argument behind the $2^q$ witness bound.
- **Back:** [[L12 The Computation History Method]] and [[Linear Bounded Automata]]: an LBA is a linear-space machine, Lemma 5.8's $q\,n\,g^n$ configuration count is the same counting used here, and Kuroda's LBA problems are statements about $\mathrm{SPACE}(n)$ and $\mathrm{NSPACE}(n)$.
- **Forward:** [[L19 PSPACE-Completeness]] and [[PSPACE-Completeness and TQBF]] turn `CANYIELD` into a quantified Boolean formula; the universal quantifier there plays the role that space reuse plays here.
- **Forward:** [[Formula Games and Generalized Geography]] shows why two-player games with polynomially many moves live in $\mathrm{PSPACE}$.
- **Sideways:** [[PS4 Problem 5 Coaching]] connects 3CNF formulas to NFAs and the hardness of NFA questions; it is the time-complexity cousin of $ALL_{\mathrm{NFA}}$.
- **Real world:** model checkers such as SPIN and NuSMV decide reachability in state spaces exponential in the system description, and symbolic (BDD-based) and on-the-fly reachability rely on the same principle that memory can be reused, the principle Savitch's theorem exploits; regular-expression and NFA equivalence checking in verification tools is $\mathrm{PSPACE}$-hard in the worst case for the reasons in Stockmeyer-Meyer.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [01:35](https://www.youtube.com/watch?v=cT_qwkTigv4&t=95s) MIT Lecture 17, how space is measured (Definitions 8.1 and 8.2): counts the cells a decider visits, takes the worst single branch for a nondeterministic machine, then builds SPACE, NSPACE, PSPACE and NPSPACE from that measure. ([[Sipser 18404 Lecture 17 - Space Complexity PSPACE Savitchs Theorem|transcript]])
- [11:23](https://www.youtube.com/watch?v=cT_qwkTigv4&t=683s) MIT Lecture 17, time versus space: argues that a machine cannot visit more cells than it takes steps, then bounds the running time of a space-bounded decider by counting its configurations. ([[Sipser 18404 Lecture 17 - Space Complexity PSPACE Savitchs Theorem|transcript]])
- [24:26](https://www.youtube.com/watch?v=cT_qwkTigv4&t=1466s) MIT Lecture 17, `SAT` in linear space, hence $\mathrm{NP} \subseteq \mathrm{PSPACE}$ (Example 8.3): steps through the assignments like an odometer in the same cells, then uses reductions to `SAT` to bring all of NP along. ([[Sipser 18404 Lecture 17 - Space Complexity PSPACE Savitchs Theorem|transcript]])
- [1:01:36](https://www.youtube.com/watch?v=cT_qwkTigv4&t=3696s) MIT Lecture 17, guessing a long witness under a counter: puts the DFA ladder problem in nondeterministic linear space by guessing one rung at a time and capping the number of steps, the same pattern as the $\overline{ALL_{\mathrm{NFA}}}$ guesser of Example 8.4. ([[Sipser 18404 Lecture 17 - Space Complexity PSPACE Savitchs Theorem|transcript]])
- [1:07:55](https://www.youtube.com/watch?v=cT_qwkTigv4&t=4075s) MIT Lecture 17, the midpoint recursion as a warm-up for Savitch: solves the ladder problem deterministically by trying every middle string and halving the step bound on each side. ([[Sipser 18404 Lecture 17 - Space Complexity PSPACE Savitchs Theorem|transcript]])
- [24:50](https://www.youtube.com/watch?v=aVv9WXwW95w&t=1490s) MIT Lecture 18, Savitch's theorem (Theorem 8.5): recasts the ladder recursion on configurations of a nondeterministic machine and totals $O(f(n))$ cells per level over $O(f(n))$ levels. ([[Sipser 18404 Lecture 18 - PSPACE-Completeness|transcript]])
- [34:13](https://www.youtube.com/watch?v=aVv9WXwW95w&t=2053s) MIT Lecture 18, one accepting configuration: answers a student by having the machine erase its tape and park its head before accepting, the fix behind the `CANYIELD` exam trap. ([[Sipser 18404 Lecture 18 - PSPACE-Completeness|transcript]])
- [33:06](https://www.youtube.com/watch?v=cT_qwkTigv4&t=1986s) MIT Lecture 17, the map of the classes: places P, NP, coNP and PSPACE in one picture and stresses that even P versus PSPACE is open. ([[Sipser 18404 Lecture 17 - Space Complexity PSPACE Savitchs Theorem|transcript]])

## Sources

- Hartmanis, J. and Stearns, R. E. (1965). On the computational complexity of algorithms. *Transactions of the AMS* 117. [link](https://doi.org/10.1090/S0002-9947-1965-0170805-7)
- Stearns, R. E., Hartmanis, J. and Lewis, P. M. (1965). Hierarchies of memory limited computations. *SWCT 1965*. [link](https://doi.org/10.1109/FOCS.1965.11)
- Lewis, P. M., Stearns, R. E. and Hartmanis, J. (1965). Memory bounds for recognition of context-free and context-sensitive languages. *SWCT 1965*. [link](https://doi.org/10.1109/FOCS.1965.14)
- Kuroda, S.-Y. (1964). Classes of languages and linear-bounded automata. *Information and Control* 7(2). [link](https://doi.org/10.1016/S0019-9958(64)90120-2)
- Savitch, W. J. (1970). Relationships between nondeterministic and deterministic tape complexities. *JCSS* 4(2). [link](https://doi.org/10.1016/S0022-0000(70)80006-X)
- Stockmeyer, L. J. and Meyer, A. R. (1973). Word problems requiring exponential time: preliminary report. *STOC 1973*. [link](https://doi.org/10.1145/800125.804029)
- Immerman, N. (1988). Nondeterministic space is closed under complementation. *SIAM J. Computing* 17(5). [link](https://doi.org/10.1137/0217058)
- Szelepcsényi, R. (1988). The method of forced enumeration for nondeterministic automata. *Acta Informatica* 26(3). [link](https://doi.org/10.1007/BF00299636)
- EATCS (1995). Gödel Prize citation: Neil Immerman and Róbert Szelepcsényi. [link](https://eatcs.org/index.php/godel-prize?id=383)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §8.1 to §8.3, §9.1. [link](https://math.mit.edu/~sipser/book.html)
- Sipser, M. (2020). 18.404J Theory of Computation, MIT OCW (source of the Savitch proof slide). [link](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)

## Related

- [[Space Complexity]]
- [[Savitch's Theorem]]
- [[PSPACE-Completeness and TQBF]]
- [[Formula Games and Generalized Geography]]
- [[Linear Bounded Automata]]
- [[Nondeterministic Finite Automata]]
- [[The Class NP]]
- [[P versus NP]]
- [[L19 PSPACE-Completeness]]
- [[L14 NP and the Cook-Levin Theorem]]
- [[Complexity Class Zoo]]
- [[Final Review]]
- [[Lab Hub]]
