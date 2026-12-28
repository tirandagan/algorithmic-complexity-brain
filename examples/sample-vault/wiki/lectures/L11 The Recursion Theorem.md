---
type: "lecture"
title: "L11 The Recursion Theorem"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 11
sipser: "6.1, 6.2, 5.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[The Recursion Theorem]]"
  - "[[Rice's Theorem]]"
  - "[[Diagonalization and the Halting Problem]]"
  - "[[Mapping Reducibility]]"
  - "[[L10 Undecidability and Reductions]]"
  - "[[L12 The Computation History Method]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.2307/2267778"
  - "https://doi.org/10.1007/bf01700692"
  - "https://archive.org/details/theoryofselfrepr00vonn_0"
  - "https://doi.org/10.1038/scientificamerican0462-84"
  - "https://doi.org/10.1002/spe.4380020411"
  - "https://doi.org/10.1090/S0002-9947-1953-0053041-6"
  - "https://doi.org/10.1145/358198.358210"
  - "https://doi.org/10.1016/0167-4048(87)90122-2"
  - "https://doi.org/10.1007/0-387-34799-2_28"
  - "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=recursion-thm"
  - "https://computation-theory-app.vercel.app/learn?topic=advanced-computability"
  - "https://computation-theory-app.vercel.app/learn?topic=rice"
  - "https://computation-theory-app.vercel.app/learn?topic=kolmogorov"
---

# L11 The Recursion Theorem

**Every Turing machine can obtain its own description and then compute with it.** The trick that makes this possible is a split between *code* and *data*: one part of the machine writes a passive copy of the rest, and the rest rebuilds the first part from that copy using a fixed, computable "print this string" constructor. Once self-reference is a legal programming step, undecidability proofs collapse to three lines: get your own code, ask the alleged oracle about yourself, and do the opposite.

> [!abstract] At a glance
> - Self-reproducing programs (quines) exist, and the English/Lisp quines on the slides show the code/data split.
> - Lemma 6.1 (the printer constructor $q$), the machine `SELF = AB`, and the full Recursion Theorem `R = ABT` with $r(w) = t(\langle R\rangle, w)$.
> - Applications: $A_{\text{TM}}$ undecidable again, $\text{REGULAR}_{\text{TM}}$ undecidable, $\text{MIN}_{\text{TM}}$ not Turing-recognizable, the Fixed-Point Theorem, and an explicit true but unprovable sentence (Gödel).
> - Sipser: §6.1 (Recursion Theorem), §6.2 (logic, from the MIT OCW slides), §5.3 (computable functions, mapping reducibility).
> - Builds on: [[L10 Undecidability and Reductions]], [[Diagonalization and the Halting Problem]], [[Turing Machines]], [[Mapping Reducibility]].
> - Unlocks: [[Rice's Theorem]], [[PS3 Problem 6 Coaching]], [[L12 The Computation History Method]], and the self-simulation behind the hierarchy theorems in [[L18 Space Complexity]].

## The story

The Recursion Theorem was not born from a wish to write self-printing programs. In 1938 **Stephen Cole Kleene**, a student of Alonzo Church at Princeton ([MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/)), was building effective notations for transfinite ordinals. Defining ordinal arithmetic by recursion on notations required a program that could refer to its own index while it computed. In a six-page paper, [Kleene 1938, "On Notation for Ordinal Numbers"](https://doi.org/10.2307/2267778), he proved what is now called the **Second Recursion Theorem**: any computable transformation of programs has a program whose behavior it leaves unchanged, and any program may be given access to its own index ([SEP: Recursive Functions](https://plato.stanford.edu/entries/recursive-functions/)). The proof is a finite substitution trick closely related to the diagonal construction in [Gödel 1931](https://doi.org/10.1007/bf01700692), where a sentence of arithmetic manages to talk about its own provability ([SEP: Gödel's Incompleteness Theorems](https://plato.stanford.edu/entries/godel-incompleteness/)).

A decade later, the same architecture reappeared in engineering. At the 1948 Hixon Symposium, **John von Neumann** asked how a machine could build a copy of itself without an infinite regress of blueprints inside blueprints. His answer, completed after his death by Arthur Burks in [*Theory of Self-Reproducing Automata* (1966)](https://archive.org/details/theoryofselfrepr00vonn_0), is exactly `SELF = AB`: a universal constructor reads a passive description tape and uses it twice, once *interpreted* as instructions to build the offspring's machinery and once *copied verbatim* as data for the offspring.

Self-reference then moved into language and software. The philosopher **W. V. Quine** popularized indirect self-reference without the word "this" in his 1962 *Scientific American* essay [“Paradox”](https://doi.org/10.1038/scientificamerican0462-84): a phrase that yields falsehood when preceded by its own quotation. **Paul Bratley and Jean Millo** described practical self-reproducing programs in real languages in [1972](https://doi.org/10.1002/spe.4380020411), and Douglas Hofstadter later named such programs **quines** in Quine's honor. Meanwhile **H. G. Rice** proved in [1953](https://doi.org/10.1090/S0002-9947-1953-0053041-6) that every nontrivial property of the language a program recognizes is undecidable, a result that the Recursion Theorem proves in a few lines (and that you prove yourself in [[PS3 Problem 6 Coaching|PS3 Problem 6]]).

In 1983 and 1984 the theorem acquired a security face. Accepting the 1983 ACM Turing Award ([ACM](https://amturing.acm.org/award_winners/thompson_4588371.cfm)), **Ken Thompson** described a compiler binary that recognizes when it is compiling the `login` program (and inserts a backdoor) and when it is compiling the compiler itself (and re-inserts both tricks). Once bootstrapped, the malicious source can be deleted; the Trojan reproduces through the binary alone ([Thompson 1984](https://doi.org/10.1145/358198.358210)). In the same years **Fred Cohen**, a USC doctoral student advised by Leonard Adleman, ran the first experimental computer viruses and proved that perfect virus detection is undecidable ([Cohen 1987](https://doi.org/10.1016/0167-4048(87)90122-2)); [Adleman (CRYPTO '88)](https://doi.org/10.1007/0-387-34799-2_28) then formalized viruses with recursion theory. The practical defense against Thompson's attack, Diverse Double-Compiling, came from [Wheeler 2005](https://doi.org/10.1109/CSAC.2005.17).

> [!story] "You can't trust code that you did not totally create yourself"
> In the closing "Moral" section of his Turing lecture, Thompson writes: "The moral is obvious. You can't trust code that you did not totally create yourself. (Especially code from companies that employ people like me.)" — Ken Thompson, *Reflections on Trusting Trust*, Communications of the ACM 27(8), 1984 ([doi](https://doi.org/10.1145/358198.358210)). The attack is the Recursion Theorem with $T$ = "compile, and inject myself".

## Picture it

![[L11-recursion-theorem.svg]]
*Notice that the definition order T, B, A, R is acyclic; the only "loop" happens at run time, when B turns the data ⟨BT⟩ back into the code ⟨A⟩.*

![[L11-recursion-theorem-anim.svg]]
*Watch the tape: R is given only w, yet after A and B run, the pair (⟨R⟩, w) sits on the tape for T.*

```mermaid
flowchart LR
  subgraph Compile["Definition time (no cycle)"]
    T["Fix T: any TM computing t(s, w)"] --> BT["Fix B, then the string ⟨BT⟩"]
    BT --> A["A := P'⟨BT⟩ (prints ⟨BT⟩ after w)"]
    A --> R["R := A then B then T"]
  end
  subgraph Run["Run time on input w"]
    W["tape: w"] -->|A| W2["w, ⟨BT⟩"]
    W2 -->|"B: q'(⟨BT⟩) = ⟨A⟩"| W3["⟨R⟩, w"]
    W3 -->|T| OUT["t(⟨R⟩, w)"]
  end
```
*The arrows inside "Definition time" are dependencies; the arrows inside "Run time" are control transfers. The theorem lives in the gap between the two.*

```mermaid
flowchart LR
  H["Assume oracle H decides L"] --> D["Build D: get ⟨D⟩ (Recursion Thm)"]
  D --> Q["Run H on ⟨D⟩ (or ⟨D, w⟩)"]
  Q --> X["Do the opposite of H's claim"]
  X --> C["Contradiction, so H cannot exist"]
```
*Every application in this lecture is an instance of this four-box template.*

## Core ideas

> [!definition] Definition 5.17 (Sipser): Computable function
> $f:\Sigma^*\to\Sigma^*$ is computable if some TM $M$, on every input $w$, halts with exactly $f(w)$ on its tape.

> [!definition] Definition 5.20 (Sipser): Mapping reducibility
> $A \le_m B$ if there is a computable $f$ with $w \in A \iff f(w) \in B$ for every $w$. (The slide writes $A_{\text{TM}} <_m \overline{E_{\text{TM}}}$; read it as $\le_m$.)

> [!theorem] Lemma 6.1 (Sipser): The printer constructor
> There is a computable $q:\Sigma^*\to\Sigma^*$ such that for every $w$, $q(w) = \langle P_w\rangle$, where $P_w$ ignores its input, erases the tape, prints $w$, and halts.

> [!proof]- Proof sketch
> TM $Q$ on input $w = w_1\cdots w_n$ writes out the description of a machine with an erase phase followed by states $s_1,\dots,s_n$, where $s_i$ writes $w_i$, moves right and enters $s_{i+1}$, and $s_{n+1}$ halts. Each symbol costs $O(1)$ states, so $Q$ always halts and $|\langle P_w\rangle| = O(|w|\log|w|)$ with binary state numbers.

> [!theorem] Theorem 6.2 (Sipser): A self-reproducing machine exists
> There is a TM `SELF` that, on any input, prints $\langle \text{SELF}\rangle$ and halts.

> [!proof]- Proof sketch
> Define $B$ first: on input $\langle M\rangle$, compute $q(\langle M\rangle)$, combine it with $\langle M\rangle$ into the description of "$P_{\langle M\rangle}$ then $M$", print that, halt. Now fix $A = P_{\langle B\rangle}$ and let `SELF` run $A$ then $B$. $A$ writes $\langle B\rangle$; $B$ computes $q(\langle B\rangle) = \langle A\rangle$, combines, and prints $\langle AB\rangle = \langle\text{SELF}\rangle$. $B$ never mentions $A$, so there is no circular definition.

> [!theorem] Theorem 6.3 (Sipser): The Recursion Theorem (Kleene 1938)
> Let $T$ compute $t:\Sigma^*\times\Sigma^*\to\Sigma^*$. There is a TM $R$ computing $r:\Sigma^*\to\Sigma^*$ with
> $$r(w) = t(\langle R\rangle, w)\quad\text{for every } w.$$
> It also holds for partial $t$: $R$ loops on $w$ exactly when $T$ loops on $(\langle R\rangle, w)$.

> [!proof]- Proof sketch
> Let $q'(s) = \langle P'_s\rangle$, where $P'_s$ keeps its input $w$ and appends $s$. Let $B$, on tape $(w, \langle M\rangle)$, compute $q'(\langle M\rangle)$, combine it with $\langle M\rangle$, leave $(\text{combined}, w)$ on the tape, and pass control onward. Set $A = P'_{\langle BT\rangle}$ and $R = ABT$. On $w$: $A$ leaves $(w, \langle BT\rangle)$; $B$ computes $q'(\langle BT\rangle) = \langle A\rangle$ and leaves $(\langle ABT\rangle, w) = (\langle R\rangle, w)$; $T$ outputs $t(\langle R\rangle, w)$.

> [!theorem] Theorem 6.5 (Sipser): $A_{\text{TM}}$ is undecidable (Recursion Theorem proof)
> No TM decides $A_{\text{TM}} = \{\langle M,w\rangle : M \text{ accepts } w\}$.

> [!proof]- Proof sketch
> If $H$ decides $A_{\text{TM}}$, let $D$ on $w$: get $\langle D\rangle$; run $H(\langle D,w\rangle)$; reject if $H$ accepts, accept if $H$ rejects. Since $H$ always halts, $D$ accepts $w$ iff $H$ says it does not. Contradiction.

> [!theorem] Theorem (lecture slide 5; statement is Sipser 5.3): $\text{REGULAR}_{\text{TM}}$ is undecidable
> No TM decides $\{\langle M\rangle : L(M)\text{ is regular}\}$. Sipser proves this by reduction from $A_{\text{TM}}$; the lecture gives a Recursion Theorem proof.

> [!proof]- Proof sketch
> If $H$ decides it, let $D$ on $w$: get $\langle D\rangle$; if $H(\langle D\rangle)$ accepts, accept iff $w\in\{0^n1^n\}$; otherwise accept. If $H$ says "regular", $L(D)=\{0^n1^n\}$, which is not regular. If $H$ says "not regular", $L(D)=\Sigma^*$, which is regular. Either way $H$ is wrong.

> [!definition] Definition (Sipser §6.1): Minimal TM
> $M$ is minimal if no TM $M'$ with $L(M') = L(M)$ has $|\langle M'\rangle| < |\langle M\rangle|$. $\text{MIN}_{\text{TM}} = \{\langle M\rangle : M\text{ is minimal}\}$. Several minimal machines of equal length can exist for one language; the slide's "the shortest TM" glosses over ties.

> [!theorem] Theorem 6.7 (Sipser): $\text{MIN}_{\text{TM}}$ is not Turing-recognizable
> No enumerator lists exactly the minimal TMs.

> [!proof]- Proof sketch
> If enumerator $\mathcal{E}$ lists $\text{MIN}_{\text{TM}}$, let $C$ on $w$: get $\langle C\rangle$; run $\mathcal{E}$ until it prints some $\langle D\rangle$ with $|\langle D\rangle| > |\langle C\rangle|$; simulate $D$ on $w$. Such a $D$ exists because $\text{MIN}_{\text{TM}}$ is infinite (infinitely many recognizable languages, each with a minimal machine) while only finitely many strings are short. The same $D$ is chosen for every $w$, so $L(C) = L(D)$ with $C$ shorter, contradicting minimality of $D$.

> [!theorem] Theorem 6.8 (Sipser): Fixed-Point Theorem
> For every computable $f:\Sigma^*\to\Sigma^*$ there is a TM $R$ such that $f(\langle R\rangle)$ describes a TM equivalent to $R$: $L(R) = L(f(\langle R\rangle))$. (Strings that are not valid encodings are read as a TM that rejects everything.)

> [!proof]- Proof sketch
> $R$ on $w$: get $\langle R\rangle$; compute $f(\langle R\rangle)$; simulate that machine on $w$. Because $f$ is total, the same machine is simulated on every $w$.

> [!theorem] Theorem (MIT OCW slides 9 and 10; Gödel 1931): A true but unprovable statement
> In any sound proof system whose proofs are mechanically checkable and that can express "$\langle M,w\rangle\in\overline{A_{\text{TM}}}$", some true statement has no proof. Explicitly, let $R$ on any input: get $\langle R\rangle$, form $\phi_U \equiv \langle R,0\rangle\in\overline{A_{\text{TM}}}$, search all proofs, and accept if one proves $\phi_U$. Then $\phi_U$ is true and unprovable.

> [!proof]- Proof sketch
> Non-constructive version: checkability makes the set of provable statements recognizable; if every true "$\langle M,w\rangle\in\overline{A_{\text{TM}}}$" were provable, $\overline{A_{\text{TM}}}$ would be recognizable, which is false. Explicit version: if $\phi_U$ had a proof, $R$ would find it and accept 0, so $\phi_U$ would be false, contradicting soundness. Hence $\phi_U$ has no proof, so $R$ never accepts 0, so $\phi_U$ is true.

> [!theorem] Rice's Theorem (Sipser Problem 5.28; Rice 1953)
> Every nontrivial property of the languages of TMs is undecidable. See [[Rice's Theorem]]. The Recursion Theorem proof is exactly [[PS3 Problem 6 Coaching|PS3 Problem 6]], so it is not written out here.

## Constructions step by step

**1. The printer constructor $q$ (Lemma 6.1).**
1. Read $w = w_1\cdots w_n$.
2. Emit an erase phase: sweep right to the end of the input, sweep back writing blanks.
3. For $i = 1,\dots,n$ emit state $s_i$: write $w_i$, move right, go to $s_{i+1}$.
4. Emit $s_{n+1}$ as the halting state and output the whole description.
- *Why it works:* each step is a fixed template, so $Q$ halts on every input with a valid encoding.
- *Size:* $O(n)$ states, description length $O(n\log n)$.

**2. `SELF = AB` (Theorem 6.2).**
1. Write down $B$ completely: "on $\langle M\rangle$, compute $q(\langle M\rangle)$, prepend it to $\langle M\rangle$ as a two-stage machine, print, halt."
2. Only now compute the string $\langle B\rangle$ and set $A = P_{\langle B\rangle}$ (modified to hand control to $B$ instead of halting).
3. Run: $A$ prints $\langle B\rangle$; $B$ computes $\langle A\rangle = q(\langle B\rangle)$; $B$ prints $\langle AB\rangle$.
- *Why it works:* $A$ depends on $B$, but $B$ does not depend on $A$. The "combine" step must use the same wiring convention that was used to build `SELF`.

**3. `R = ABT` (Theorem 6.3).**
1. Fix $T$.
2. Fix $B$ (generic, uses $q'$).
3. Fix the string $\langle BT\rangle$; set $A = P'_{\langle BT\rangle}$.
4. Run on $w$: $(w) \xrightarrow{A} (w, \langle BT\rangle) \xrightarrow{B} (\langle R\rangle, w) \xrightarrow{T} t(\langle R\rangle, w)$.
- *Size:* $|\langle R\rangle| = O(|\langle T\rangle|\log|\langle T\rangle|)$ (the printer $A$ for $\langle BT\rangle$ dominates), and $\langle R\rangle$ is computable from $\langle T\rangle$ in polynomial time.

**4. Using the theorem in a proof (template).**
1. Assume the object you want to refute (decider $H$, enumerator $\mathcal{E}$, proof system).
2. Describe a machine that begins "obtain own description $\langle X\rangle$".
3. Feed $\langle X\rangle$ to the assumed object; make sure this call **halts and does not depend on the input $w$** when you need the same choice on every input.
4. Behave so that the object's answer about $X$ is false.

## Run it

> [!lab] Quine and Recursion Theorem lab
> [Open the quine-builder lab](../../labs/quine-builder.html): build `SELF = AB`, edit $B$ and watch $A = P_{\langle B\rangle}$ change, step through `R = ABT`, sabotage a mock $\text{REGULAR}_{\text{TM}}$ oracle, and run a real JavaScript quine in the page.
> Companion app: [The recursion theorem](https://computation-theory-app.vercel.app/learn?topic=recursion-thm) · [Advanced computability](https://computation-theory-app.vercel.app/learn?topic=advanced-computability) · [Rice's theorem](https://computation-theory-app.vercel.app/learn?topic=rice) · [Kolmogorov complexity](https://computation-theory-app.vercel.app/learn?topic=kolmogorov)

1. **Try** the "Naive Circular Trap" preset. **Predict** whether a dependency cycle is reported and which two machines are in it. **Check** the stage: the cycle is A → B → A and nothing compiles.
2. **Try** `SELF = AB`, change the Stage B tag to your name, and step to Halt. **Predict** whether ⟨A⟩ changes and whether the output still equals ⟨SELF⟩. **Check**: ⟨A⟩ grows to contain your new tag, and the exact-quine banner still appears.
3. **Try** the $\text{REGULAR}_{\text{TM}}$ sabotage preset with $w = 0011$ and then $w = 001$, under both oracle verdicts. **Predict** $D$'s answer in each of the four cases. **Check**: under ACCEPT, $D$ accepts 0011 and rejects 001 (it recognizes $0^n1^n$); under REJECT, $D$ accepts both (it recognizes $\Sigma^*$).

## Worked examples

**Worked example 1: the English quine, analyzed as `SELF = AB`.**
The slide's sentence is: PRINT OUT TWO COPIES OF THE FOLLOWING, THE SECOND ONE IN QUOTES: "PRINT OUT TWO COPIES OF THE FOLLOWING, THE SECOND ONE IN QUOTES:"
- The quoted half is **data**; it plays the role of $\langle B\rangle$ written on the tape by $A$.
- The unquoted command is **code**; it plays the role of $B$. "Two copies, the second in quotes" is exactly "compute $q$ of the data (put it in quotes, i.e. turn it into a printer for itself) and combine it with the data".
- Executing the command prints the unquoted line followed by the quoted line, which is the original sentence. The Lisp quine on the slide does the same thing: `(lambda (x) (list x (list (quote quote) x)))` applied to its own quotation returns the pair (code, quoted code).

**Worked example 2: why the $\text{MIN}_{\text{TM}}$ proof is airtight.**
Suppose an enumerator printed minimal machines in the order $D_1, D_2, \dots$ with lengths $40, 12, 95, 7, 300, \dots$ and suppose $|\langle C\rangle| = 90$.
- $C$ runs $\mathcal{E}$ and skips $D_1$ (40), $D_2$ (12), stops at $D_3$ (95 > 90). The order of enumeration does not matter; only existence of some long machine matters.
- $D_3$ is the first long machine on **every** input $w$, because $\mathcal{E}$ ignores $w$. So $C$ simulates the same $D_3$ on every input and $L(C) = L(D_3)$.
- $C$ has length 90 < 95, so $D_3$ was not minimal. The enumerator printed a non-minimal machine: contradiction.
- If $\text{MIN}_{\text{TM}}$ were finite the search could run forever, which is why the proof must argue infinitude: for each $k$ the language $\{0^k\}$ is recognizable, these languages are distinct, and each has its own minimal machine.

**Worked example 3: a fixed point of a concrete transformer.**
Let $f(\langle M\rangle)$ = description of $M$ with accept and reject states swapped. This $f$ is computable, so by Theorem 6.8 some $R$ has $L(R) = L(f(\langle R\rangle))$. Which one? Any $R$ that loops on every input: swapping accept and reject in a machine that never halts gives a machine that never halts, and both languages are $\emptyset$. The theorem is consistent because TMs have three outcomes, not two.

## Practice problems

**Problem 11.1 (easy; adapted from Sipser Exercise 6.1).** Build a TM $\text{SELF}_2$ that ignores its input and prints $\langle\text{SELF}_2\rangle\#\langle\text{SELF}_2\rangle$. Give (a) a one-line Recursion Theorem proof and (b) an explicit $AB$ construction.

> [!example]- Solution
> (a) Let $T$ on $(s, w)$ print $s\#s$. By Theorem 6.3 some $R$ has $r(w) = \langle R\rangle\#\langle R\rangle$; take $\text{SELF}_2 = R$.
> (b) Define $B$ first: on $\langle M\rangle$, compute $q(\langle M\rangle)$, form $s = \langle P_{\langle M\rangle}M\rangle$, print $s\#s$, halt. Set $A = P_{\langle B\rangle}$ (handing control to $B$). On any input, $A$ prints $\langle B\rangle$, $B$ computes $q(\langle B\rangle) = \langle A\rangle$, forms $s = \langle AB\rangle$, and prints $s\#s$. $B$ was fixed before $A$, so nothing is circular.

**Problem 11.2 (medium).** Using the Recursion Theorem directly (no reduction from $A_{\text{TM}}$), prove that $\text{EQ}_{\text{TM}}$ and $\text{INFINITE}_{\text{TM}} = \{\langle M\rangle : L(M)\text{ infinite}\}$ are undecidable.

> [!example]- Solution
> $\text{EQ}_{\text{TM}}$: fix $M_\emptyset$ rejecting everything. If $H$ decides $\text{EQ}_{\text{TM}}$, let $D$ on $w$: get $\langle D\rangle$; run $H(\langle D, M_\emptyset\rangle)$; accept if $H$ accepts, reject if $H$ rejects. If $H$ accepts, it claims $L(D) = \emptyset$, but $D$ accepts everything. If $H$ rejects, it claims $L(D)\ne\emptyset$, but $D$ rejects everything. Contradiction either way.
> $\text{INFINITE}_{\text{TM}}$: if $H$ decides it, let $D$ on $w$: get $\langle D\rangle$; if $H(\langle D\rangle)$ accepts, reject; else accept. "Infinite" makes $L(D) = \emptyset$; "finite" makes $L(D) = \Sigma^*$. Contradiction. In both proofs the oracle call does not depend on $w$ and always halts, which is what makes $L(D)$ one of two clean languages.

**Problem 11.3 (medium-hard; adapted from Sipser §6.1).** Prove there are two **distinct** TMs $M_1, M_2$ such that, on any input, $M_1$ prints $\langle M_2\rangle$ and $M_2$ prints $\langle M_1\rangle$.

> [!example]- Solution
> Let $T$ on $(s, w)$ print $q(s)$. By the Recursion Theorem there is $M_1$ that prints $q(\langle M_1\rangle)$ on every input. Let $M_2$ be the machine described by $q(\langle M_1\rangle)$, that is $M_2 = P_{\langle M_1\rangle}$, which prints $\langle M_1\rangle$. So $M_1$ prints $\langle M_2\rangle$ and $M_2$ prints $\langle M_1\rangle$. They are distinct because the printer construction satisfies $|q(s)| > |s|$ (it needs at least one state per symbol of $s$), so $|\langle M_2\rangle| > |\langle M_1\rangle|$.

**Problem 11.4 (hard).** Let $f$ be computable. (a) Prove $f$ has infinitely many semantic fixed points $R$ with $L(R) = L(f(\langle R\rangle))$. (b) Give a computable $f$ with no syntactic fixed point $\langle R\rangle = f(\langle R\rangle)$, and explain why this does not contradict Theorem 6.8.

> [!example]- Solution
> (a) Suppose only $\langle R_1\rangle,\dots,\langle R_k\rangle$ are fixed points. For each $i$ pick $d_i = \langle M_{\Sigma^*}\rangle$ if $L(R_i)=\emptyset$ and $d_i = \langle M_\emptyset\rangle$ otherwise. Define $g(x) = d_i$ if $x = \langle R_i\rangle$, else $g(x) = f(x)$. The finite table makes $g$ computable (we need only that such a TM exists, not that we can find it). Theorem 6.8 gives $R^*$ with $L(R^*) = L(g(\langle R^*\rangle))$. $R^*$ is not any $R_i$, since $L(d_i)\ne L(R_i)$ by construction. So $g(\langle R^*\rangle) = f(\langle R^*\rangle)$ and $R^*$ is a new fixed point of $f$: contradiction.
> (b) Let $f$ add one unreachable state. Then $|f(\langle R\rangle)| > |\langle R\rangle|$ for every $R$, so no string equality is possible. Theorem 6.8 promises only equal *languages*, and for this $f$ every $R$ is a semantic fixed point.

**Problem 11.5 (exam-hard; adapted from Sipser §6.1 and §6.4).** (1) Prove every Turing-recognizable subset of $\text{MIN}_{\text{TM}}$ is finite. (2) With $K(x)$ the length of a shortest TM description that prints $x$ on blank input, let $I = \{x : K(x)\ge|x|\}$. Show $I$ is infinite and has no infinite Turing-recognizable subset.

> [!example]- Solution
> (1) Repeat the $\text{MIN}_{\text{TM}}$ proof with an enumerator $\mathcal{E}_S$ for an infinite recognizable $S\subseteq\text{MIN}_{\text{TM}}$: $C$ waits for some $\langle D\rangle\in S$ longer than itself and simulates it. Infinitude of $S$ guarantees the wait ends; $L(C) = L(D)$ with $C$ shorter contradicts $D\in S\subseteq\text{MIN}_{\text{TM}}$.
> (2) Infinite: there are $2^n$ strings of length $n$ but only $2^n - 1$ descriptions shorter than $n$, and each description prints at most one string, so some $x_n$ of each length $n$ has $K(x_n)\ge n$. No infinite recognizable subset: if $\mathcal{E}_S$ enumerates infinite $S\subseteq I$, let $B$ on blank input get $\langle B\rangle$, run $\mathcal{E}_S$ until some $x$ with $|x| > |\langle B\rangle|$ appears, print $x$. Then $K(x)\le|\langle B\rangle| < |x|$, contradicting $x\in I$. (This is the computability core of Chaitin's incompleteness theorem.)

## Self-check

1. True or false: in `SELF = AB`, $A$ needs $\langle B\rangle$ and $B$ needs $\langle A\rangle$, so the construction is circular.

> [!question]- Answer
> False. $B$ is defined first and never mentions $A$; at run time it computes $\langle A\rangle = q(\langle B\rangle)$ from the string $A$ printed.

2. Why does step 2 of the $\text{MIN}_{\text{TM}}$ proof ("run $\mathcal{E}$ until it prints a TM longer than $C$") terminate?

> [!question]- Answer
> $\text{MIN}_{\text{TM}}$ is infinite and only finitely many strings are at most $|\langle C\rangle|$ long, so any enumerator, in any order, eventually prints a longer one.

3. Does Theorem 6.8 promise $\langle R\rangle = f(\langle R\rangle)$ or $L(R) = L(f(\langle R\rangle))$?

> [!question]- Answer
> Only $L(R) = L(f(\langle R\rangle))$, equal behavior. A padding transformer has no string fixed point at all.

4. True or false: the map sending $\langle M\rangle$ to a TM for $\overline{L(M)}$ violates the Fixed-Point Theorem, since no language equals its complement.

> [!question]- Answer
> False. That map is not computable (recognizable languages are not closed under complement, e.g. $\overline{A_{\text{TM}}}$), so the theorem does not apply.

5. In the explicit Gödel sentence $\phi_U$, which property of the proof system rules out a proof of $\phi_U$: completeness, soundness, decidability of truth, or closure under negation?

> [!question]- Answer
> Soundness. A proof would make $R$ accept 0, making $\phi_U$ false, and a sound system proves only true statements.

6. Why can't a source-code audit of the C compiler reveal Thompson's Trojan?

> [!question]- Answer
> The Trojan lives only in the compiler binary, which re-inserts itself (and the `login` backdoor) whenever it compiles clean compiler source.

## Exam traps

> [!trap] "The Recursion Theorem lets a program rewrite its own code while it runs."
> $\langle R\rangle$ is a fixed string determined when $R$ is built from $T$. $R$ only computes a copy of it onto the tape; its transition table never changes.

> [!trap] "The fixed point is a string equation $\langle R\rangle = f(\langle R\rangle)$."
> It is a behavioral equation $L(R) = L(f(\langle R\rangle))$. Mixing these up loses credit on Theorem 6.8 questions.

> [!trap] "Run $\mathcal{E}$ until a longer machine appears" needs no justification.
> You must argue that $\text{MIN}_{\text{TM}}$ is infinite and that the selected $D$ is the same for every input. The enumerator need not list machines in order of length.

> [!trap] "Swapping accept and reject is a computable $f$ with no fixed point."
> Any machine that loops on every input is a fixed point: both languages are empty. Always remember the third outcome, looping.

> [!trap] "The diagonal trick works if $H$ is only a recognizer."
> If $H$ may loop, $D$ may loop too, and "D does not accept" is consistent with $H$ never answering. $A_{\text{TM}}$ *is* recognizable. The proofs need $H$ to be a decider.

> [!trap] "$Q$ prints $w$."
> $Q$ prints $\langle P_w\rangle$, a program. Only running $P_w$ prints $w$. Keep $w$, $P_w$ and $\langle P_w\rangle$ apart.

> [!trap] "Unprovable means false."
> $\phi_U$ is true and unprovable; in a sound system its negation is false and also unprovable, so $\phi_U$ is independent of the system.

## Connections

- **Back:** [[L10 Undecidability and Reductions]] supplies the diagonal proof of $A_{\text{TM}}$, the fact that $\overline{A_{\text{TM}}}$ is not recognizable (used in the Gödel slide), and mapping reductions.
- **Back:** [[L09 Church-Turing Thesis and Decidability]] gives the enumerator characterization of recognizable languages used for $\text{MIN}_{\text{TM}}$.
- **Back:** [[L08 Turing Machines]] gives encodings $\langle M\rangle$ and universal simulation, which $R$ uses to "simulate $f(\langle R\rangle)$".
- **Forward:** [[L12 The Computation History Method]] opens by recapping `SELF = AB` and `R = ABT`, then moves to undecidability for non-TM objects.
- **Forward:** [[Rice's Theorem]] and [[PS3 Problem 6 Coaching]] generalize the $\text{REGULAR}_{\text{TM}}$ proof to every nontrivial semantic property.
- **Forward:** [[L18 Space Complexity]] and the hierarchy theorems reuse diagonalization with self-simulation.
- **Real world:** reproducible and bootstrappable builds, and Diverse Double-Compiling ([Wheeler 2005](https://doi.org/10.1109/CSAC.2005.17)), exist because of Thompson's compiler quine; undecidability of perfect antivirus scanning ([Cohen 1987](https://doi.org/10.1016/0167-4048(87)90122-2)) is why security tools rely on heuristics and sandboxing.

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [10:27](https://www.youtube.com/watch?v=N-_XmLanPYg&t=627s) MIT Lecture 11, the printer constructor $q$ (Lemma 6.1): introduces the map from a string to a machine that prints it and calls it a kind of quoting. ([[Sipser 18404 Lecture 11 - Recursion Theorem and Logic|transcript]])
- [12:40](https://www.youtube.com/watch?v=N-_XmLanPYg&t=760s) MIT Lecture 11, building `SELF = AB`: draws the two-stage machine where A writes ⟨B⟩ and B rebuilds ⟨A⟩ by applying q to the tape. ([[Sipser 18404 Lecture 11 - Recursion Theorem and Logic|transcript]])
- [19:49](https://www.youtube.com/watch?v=N-_XmLanPYg&t=1189s) MIT Lecture 11, why `SELF = AB` is not circular: answers a student by noting that B is written first and never contains A. ([[Sipser 18404 Lecture 11 - Recursion Theorem and Logic|transcript]])
- [23:41](https://www.youtube.com/watch?v=N-_XmLanPYg&t=1421s) MIT Lecture 11, the English quine: builds up from simple print instructions to a sentence that reproduces itself without the word "this", then polls which part is action and which is template. ([[Sipser 18404 Lecture 11 - Recursion Theorem and Logic|transcript]])
- [31:26](https://www.youtube.com/watch?v=N-_XmLanPYg&t=1886s) MIT Lecture 11, the Recursion Theorem `R = ABT`: states the theorem as a compiler that hands T its own description and walks through the three-part proof. ([[Sipser 18404 Lecture 11 - Recursion Theorem and Logic|transcript]])
- [38:34](https://www.youtube.com/watch?v=N-_XmLanPYg&t=2314s) MIT Lecture 11, $A_{\text{TM}}$ undecidable via self-reference: gives the short proof where R asks H about itself and does the opposite. ([[Sipser 18404 Lecture 11 - Recursion Theorem and Logic|transcript]])
- [48:35](https://www.youtube.com/watch?v=N-_XmLanPYg&t=2915s) MIT Lecture 11, $\text{MIN}_{\text{TM}}$ is not Turing-recognizable: defines minimal machines, runs the wait-for-a-longer-machine proof, then polls on infinite subsets of $\text{MIN}_{\text{TM}}$ (Problem 11.5). ([[Sipser 18404 Lecture 11 - Recursion Theorem and Logic|transcript]])
- [1:03:25](https://www.youtube.com/watch?v=N-_XmLanPYg&t=3805s) MIT Lecture 11, a true but unprovable statement (Gödel): lists soundness and checkability, derives that some true statement about $\overline{A_{\text{TM}}}$ has no proof, and sketches the explicit sentence. ([[Sipser 18404 Lecture 11 - Recursion Theorem and Logic|transcript]])

## Sources

- Kleene, S. C. (1938). On Notation for Ordinal Numbers. *Journal of Symbolic Logic* 3(4). [link](https://doi.org/10.2307/2267778)
- Gödel, K. (1931). Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I. [link](https://doi.org/10.1007/bf01700692)
- von Neumann, J. and Burks, A. W. (ed.) (1966). *Theory of Self-Reproducing Automata*. [link](https://archive.org/details/theoryofselfrepr00vonn_0)
- Quine, W. V. (1962). Paradox. *Scientific American* 206(4). [link](https://doi.org/10.1038/scientificamerican0462-84)
- Bratley, P. and Millo, J. (1972). Computer recreations: Self-reproducing programs. [link](https://doi.org/10.1002/spe.4380020411)
- Rice, H. G. (1953). Classes of Recursively Enumerable Sets and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9947-1953-0053041-6)
- Thompson, K. (1984). Reflections on Trusting Trust. *CACM* 27(8). [link](https://doi.org/10.1145/358198.358210)
- ACM (1983). A.M. Turing Award: Kenneth Lane Thompson. [link](https://amturing.acm.org/award_winners/thompson_4588371.cfm)
- Cohen, F. (1987). Computer Viruses: Theory and Experiments. [link](https://doi.org/10.1016/0167-4048(87)90122-2)
- Adleman, L. M. (1990). An Abstract Theory of Computer Viruses. CRYPTO '88. [link](https://doi.org/10.1007/0-387-34799-2_28)
- Wheeler, D. A. (2005). Countering Trusting Trust through Diverse Double-Compiling. [link](https://doi.org/10.1109/CSAC.2005.17)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §5.3, §6.1, §6.2. [link](http://math.mit.edu/~sipser/book.html)
- Sipser, M. (2020). 18.404J Theory of Computation, MIT OCW (source of slides 8 to 10). [link](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)
- Stanford Encyclopedia of Philosophy: Recursive Functions. [link](https://plato.stanford.edu/entries/recursive-functions/); Gödel's Incompleteness Theorems. [link](https://plato.stanford.edu/entries/godel-incompleteness/)
- MacTutor: Stephen Cole Kleene. [link](https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/)

## Related

- [[The Recursion Theorem]]
- [[Rice's Theorem]]
- [[Diagonalization and the Halting Problem]]
- [[Decidable and Recognizable Languages]]
- [[Mapping Reducibility]]
- [[Reducibility]]
- [[Turing Machines]]
- [[PS3 Problem 6 Coaching]]
- [[L12 The Computation History Method]]
- [[Proof Techniques]]
- [[Reduction Atlas]]
- [[Lab Hub]]
