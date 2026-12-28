---
type: "lecture"
title: "L10 Undecidability and Reductions"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-28"
lecture: 10
sipser: "4.2, 5.1, 5.3"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/lecture"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[Diagonalization and the Halting Problem]]"
  - "[[Reducibility]]"
  - "[[Mapping Reducibility]]"
  - "[[Decidable and Recognizable Languages]]"
  - "[[L09 Church-Turing Thesis and Decidability]]"
  - "[[L11 The Recursion Theorem]]"
  - "[[Sipser 18404 Lecture Transcripts]]"
source_urls:
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://doi.org/10.1112/plms/s2-43.6.544"
  - "http://eudml.org/doc/144383"
  - "https://doi.org/10.1090/S0002-9904-1944-08111-1"
  - "https://doi.org/10.1090/S0002-9947-1953-0053041-6"
  - "https://doi.org/10.2307/2371045"
  - "https://doi.org/10.2307/2269326"
  - "https://plato.stanford.edu/entries/turing-machine/"
  - "https://www-math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=dec-halting"
  - "https://computation-theory-app.vercel.app/learn?topic=dec-reduction"
  - "https://computation-theory-app.vercel.app/learn?topic=reducibility"
  - "https://computation-theory-app.vercel.app/learn?topic=red-mapping"
  - "https://computation-theory-app.vercel.app/learn?topic=rice"
---

# L10 Undecidability and Reductions

$A_{\text{TM}} = \{\langle M, w\rangle : M \text{ accepts } w\}$ is **recognizable but undecidable**. A universal machine recognizes it by simulation, and a diagonal machine that asks a would-be decider about itself and then does the opposite shows that no decider exists. Its complement is therefore **not even recognizable**, since a language is decidable exactly when it and its complement are both recognizable. From then on we prove undecidability by **reduction**: to show $B$ is hard, turn any $\langle M, w\rangle$ into an instance of $B$ *without running* $M$, so that a decider for $B$ would decide $A_{\text{TM}}$. The precise version, **mapping reducibility** $\le_m$, also carries recognizability and so lets us prove that languages are not recognizable.

> [!abstract] At a glance
> - The universal TM $U$ recognizes $A_{\text{TM}}$; the diagonal machine $D$ shows $A_{\text{TM}}$ is undecidable (Theorem 4.11), told on the slides as "The Wizard of Sch(t)ick".
> - Co-recognizability: decidable $\iff$ recognizable and co-recognizable (Theorem 4.22), so $\overline{A_{\text{TM}}}$ is not recognizable (Corollary 4.23). The lecture proves it by running two enumerators in parallel.
> - Reductions: $A_{\text{TM}} \le HALT_{\text{TM}}$, $A_{\text{TM}} \le E_{\text{TM}}$, $A_{\text{TM}} \le REGULAR_{\text{TM}}$ (Theorems 5.1 to 5.3), all built from an **auxiliary machine** $M_1$.
> - Mapping reducibility (Definition 5.20): transfers decidability and recognizability (Theorems 5.22, 5.28), forbids answer flipping, and classifies $E_{\text{TM}}$, $REGULAR_{\text{TM}}$, $EQ_{\text{TM}}$ (Theorem 5.30).
> - Sipser: §4.2 (Theorems 4.11, 4.22, Corollary 4.23), §5.1 (Theorems 5.1 to 5.4), §5.3 (Definitions 5.17, 5.20; Theorems 5.22, 5.28, 5.30).
> - Builds on: [[L09 Church-Turing Thesis and Decidability]], [[Decidable and Recognizable Languages]], [[Pumping Lemma for Regular Languages]]. Unlocks: [[L11 The Recursion Theorem]], [[Rice's Theorem]], [[L12 The Computation History Method]], [[Polynomial-Time Reductions]].

## The story

Section 6 of Turing's 1936 paper contains, almost in passing, the idea behind every computer built since: a single machine that, given the description of any other machine on its tape, does whatever that machine would do ([Turing 1936](https://doi.org/10.1112/plms/s2-42.1.230)). Programs are data. The universal machine $U$ on L10 slide 2 is that machine, and the slide is right to call it "the basis of hardware and virtual computers."

Turing immediately turned universality against itself. If a machine could decide, for every description, whether that machine is "circle-free" (keeps printing digits forever), one could combine it with the universal machine and Cantor's diagonal trick ([Cantor 1891](http://eudml.org/doc/144383)) to build a machine that disagrees with every machine in the list, including itself. So no such decider exists, and neither does one for "does this machine ever print 0?" From the second result Turing derived the unsolvability of Hilbert's *Entscheidungsproblem*, months after Church had reached the same conclusion with the $\lambda$-calculus ([Church 1936a](https://doi.org/10.2307/2371045); [Church 1936b](https://doi.org/10.2307/2269326)). Turing never wrote the words "halting problem". The name and the modern formulation, "does $M$ halt on $w$?", were popularized by Martin Davis in his 1958 textbook *Computability and Unsolvability* ([SEP: Turing Machines](https://plato.stanford.edu/entries/turing-machine/)).

Once one problem is known to be unsolvable, the economical way to get more is to show that solving a new problem would solve the old one. Emil Post made this a theory in his 1944 address to the American Mathematical Society ([Post 1944](https://doi.org/10.1090/S0002-9904-1944-08111-1)). He defined **many-one reducibility** (Sipser's *mapping* reducibility, $\le_m$), in which one computable translation of the question suffices, and contrasted it with the more liberal **Turing reducibility**, in which the solver may consult an oracle many times, an idea from Turing's Princeton PhD thesis under Church (1938, published 1939). Post also asked whether there is a recognizable undecidable problem strictly easier than the halting problem. "Post's problem" stayed open until Friedberg and Muchnik answered yes, independently, in 1956 and 1957.

As undecidability proofs piled up (halting, emptiness, finiteness, regularity), Henry Gordon Rice noticed that they all used the same auxiliary-machine trick. In 1953 he proved that **every** nontrivial property of the language a machine recognizes is undecidable ([Rice 1953](https://doi.org/10.1090/S0002-9947-1953-0053041-6)). The "TRICK" box on the last slide of this lecture is the seed of [[Rice's Theorem]], and it is the reason no compiler, linter or antivirus engine can perfectly decide a nontrivial property of what arbitrary programs do.

> [!story] "A single machine"
> "It is possible to invent a single machine which can be used to compute any computable sequence." — A. M. Turing, opening of §6 ("The universal computing machine"), *On Computable Numbers, with an Application to the Entscheidungsproblem*, Proc. London Math. Soc. (1936) ([doi](https://doi.org/10.1112/plms/s2-42.1.230)). The same section that gave us stored-program computers gave us the first undecidable problem.

## Picture it

![[L10-diagonal-paradox-and-reduction-compass.svg]]
*Notice three things: row $D$ flips each diagonal entry, so the cell $(D, \langle D\rangle)$ cannot be filled; the compass says the known-hard language goes on the **left** of $\le$; and the factory reminds you that $S$ only **writes** $\langle M_1\rangle$, it never runs $M(w)$.*

![[L10-reduction-switch-anim.svg]]
*Watch the hidden bit "does $M$ accept $w$?" flip: $L(M_1)$ jumps between $\{0^n1^n\}$ (not regular) and $\Sigma^*$ (regular), so a regularity decider would read off the bit.*

```mermaid
flowchart LR
    IN["input ⟨M, w⟩"] --> F["S writes ⟨M₁⟩:<br/>M₁(x): if x ≠ w reject;<br/>else run M on w"]
    F --> R{"assumed decider R<br/>for E_TM on ⟨M₁⟩"}
    R -->|"accepts: L(M₁) = ∅"| REJ["S rejects"]
    R -->|"rejects: L(M₁) = {w}"| ACC["S accepts"]
```
*Notice: $S$ always halts, because writing $\langle M_1\rangle$ is a finite text edit and $R$ is a decider. $S$ **flips** $R$'s answer, which is allowed for $\le$ (slide 14) but not for $\le_m$.*

```mermaid
flowchart LR
    AT["A_TM<br/>recognizable,<br/>undecidable"] -->|"≤m (Example 5.24)"| HALT["HALT_TM<br/>recognizable,<br/>undecidable"]
    CO["co-A_TM<br/>not recognizable"] -->|"≤m (M₁ trick)"| E["E_TM<br/>co-recognizable only"]
    AT -->|"≤m"| REG["REGULAR_TM<br/>neither"]
    CO -->|"≤m"| REG
    AT -->|"≤m"| EQ["EQ_TM<br/>neither (Theorem 5.30)"]
    CO -->|"≤m"| EQ
```
*Notice the pattern: a mapping reduction **from** $\overline{A_{\text{TM}}}$ proves a language is not recognizable; one **from** $A_{\text{TM}}$ proves it is not co-recognizable. Getting both means "neither".*

## Core ideas

> [!definition] The acceptance problem and the universal machine (Sipser §4.2; slide 2)
> $A_{\text{TM}} = \{\langle M, w\rangle : M \text{ is a TM that accepts } w\}$. The universal TM $U$: on $\langle M, w\rangle$, simulate $M$ on $w$; accept if it accepts, reject if it rejects. $U$ loops when $M$ loops, so it **recognizes** $A_{\text{TM}}$ but does not decide it.

> [!theorem] Theorem 4.11 (Sipser): $A_{\text{TM}}$ is undecidable
> No Turing machine decides $A_{\text{TM}}$.
>
> > [!proof]- Proof sketch
> > Suppose $H$ decides $A_{\text{TM}}$. Build $D$: on input $\langle M\rangle$, run $H$ on $\langle M, \langle M\rangle\rangle$; if $H$ accepts, reject; if $H$ rejects, accept. Since $H$ always halts, so does $D$. Run $D$ on $\langle D\rangle$. If $D$ accepts $\langle D\rangle$, then $H$ rejected $\langle D, \langle D\rangle\rangle$, so $D$ does not accept $\langle D\rangle$. If $D$ rejects $\langle D\rangle$, then $H$ accepted, so $D$ accepts $\langle D\rangle$. Both cases are contradictions (slides 3 and 4). In table form (slide 5): row $M_i$, column $\langle M_j\rangle$ holds $H$'s verdict on $\langle M_i, \langle M_j\rangle\rangle$; $D$'s row is the flipped diagonal, so $D$ cannot be any row, yet $D$ is a TM. *Notation:* slide 5 writes $H(M_i, \langle M_j\rangle)$; the input is $\langle M_i, \langle M_j\rangle\rangle$, and a looping $M_i$ gets the verdict reject.

> [!definition] Co-Turing-recognizable (Sipser §4.2)
> $A$ is **co-Turing-recognizable** if $\overline{A}$ is Turing-recognizable.

> [!theorem] Theorem 4.22 (Sipser): decidable = recognizable and co-recognizable
> A language is decidable if and only if it is both Turing-recognizable and co-Turing-recognizable.
>
> > [!proof]- Proof sketch
> > ($\Rightarrow$) A decider recognizes $A$, and the decider with answers swapped recognizes $\overline{A}$. ($\Leftarrow$) Given recognizers $M_1$ for $A$ and $M_2$ for $\overline{A}$, on input $w$ run both in parallel, one step each in turn. Every $w$ is in exactly one of $A$, $\overline{A}$, so exactly one of them eventually accepts: accept if $M_1$ does, reject if $M_2$ does.

> [!theorem] Corollary 4.23 (Sipser): $\overline{A_{\text{TM}}}$ is not Turing-recognizable
> Hence the Turing-recognizable languages are **not** closed under complement.
>
> > [!proof]- Proof sketch
> > Lecture version (slide 6): $A_{\text{TM}}$ has an enumerator $\mathcal{E}_1$ (Theorem 3.21). If $\overline{A_{\text{TM}}}$ had an enumerator $\mathcal{E}_2$, then "on $\langle M, w\rangle$, run $\mathcal{E}_1$ and $\mathcal{E}_2$ in parallel; accept if $\mathcal{E}_1$ prints the input, reject if $\mathcal{E}_2$ does" would decide $A_{\text{TM}}$, contradicting Theorem 4.11. Sipser's version uses Theorem 4.22 with recognizers instead of enumerators; the ideas are the same.

> [!definition] Reducibility (slide 14; Sipser §5.1)
> $A \le B$ ("$A$ reduces to $B$") if a decider for $B$ can be used as a subroutine to build a decider for $A$. Then: if $B$ is decidable, so is $A$; **if $A$ is undecidable, so is $B$**. The decider for $A$ may call the $B$-decider several times and may flip its answers. (The precise version is Turing reducibility, Sipser §6.3.) See [[Reducibility]].

> [!theorem] Theorems 5.1 to 5.4 (Sipser): four undecidable languages
> $HALT_{\text{TM}} = \{\langle M, w\rangle : M \text{ halts on } w\}$, $E_{\text{TM}} = \{\langle M\rangle : L(M) = \emptyset\}$, $REGULAR_{\text{TM}} = \{\langle M\rangle : L(M) \text{ is regular}\}$ and $EQ_{\text{TM}} = \{\langle M_1, M_2\rangle : L(M_1) = L(M_2)\}$ are undecidable.
>
> > [!proof]- Proof sketch
> > The first three reduce $A_{\text{TM}}$ to the language (constructions 2 to 4 below, slides 15 to 18). $EQ_{\text{TM}}$: $E_{\text{TM}} \le EQ_{\text{TM}}$, since $\langle M\rangle \in E_{\text{TM}}$ iff $\langle M, M_\emptyset\rangle \in EQ_{\text{TM}}$, where $M_\emptyset$ rejects everything.

> [!definition] Definitions 5.17 and 5.20 (Sipser): computable function, mapping reducibility
> $f : \Sigma^* \to \Sigma^*$ is **computable** if some TM, on every input $w$, halts with exactly $f(w)$ on its tape. $A$ is **mapping reducible** to $B$, $A \le_m B$, if some computable $f$ satisfies $w \in A \iff f(w) \in B$ for every $w \in \Sigma^*$, including strings that are not well-formed encodings. See [[Mapping Reducibility]].

> [!theorem] Theorems 5.22 and 5.28, Corollaries 5.23 and 5.29 (Sipser)
> If $A \le_m B$ and $B$ is decidable, then $A$ is decidable. If $A \le_m B$ and $B$ is Turing-recognizable, then $A$ is Turing-recognizable. Contrapositively: if $A \le_m B$ and $A$ is undecidable (respectively not recognizable), then so is $B$.
>
> > [!proof]- Proof sketch
> > On input $w$, compute $f(w)$ (always halts) and run $B$'s decider (respectively recognizer) on it, answering as it does. Because $w \in A \iff f(w) \in B$, the answers are correct, and the machine halts whenever $B$'s machine does.

> [!theorem] Two structural facts about $\le_m$
> (1) **Complements:** the same $f$ that witnesses $A \le_m B$ witnesses $\overline{A} \le_m \overline{B}$, since $w \notin A \iff f(w) \notin B$. Sipser uses this in Theorem 5.30. (2) $\le_m$ is **transitive**. Proving (2) is [[PS4 Problem 1 Coaching|PS4 Problem 1(a)]], so the proof is not written out here.

> [!theorem] Theorem 5.30 (Sipser): $EQ_{\text{TM}}$ is neither recognizable nor co-recognizable
> See Problem 10.4 below for the two mapping reductions.

> [!theorem] Rice's theorem (Sipser Problem 5.28; Rice 1953)
> Every nontrivial property of the languages of Turing machines is undecidable: if $P$ is a set of TM descriptions such that $L(M_1) = L(M_2)$ implies ($\langle M_1\rangle \in P \iff \langle M_2\rangle \in P$), and some machines are in $P$ and some are not, then $P$ is undecidable. The slides' TRICK box is the core idea. A proof via the Recursion Theorem is [[PS3 Problem 6 Coaching|PS3 Problem 6]], so no proof is written here; see [[Rice's Theorem]].

> [!definition] Status of the landmark languages
> | Language | Recognizable? | Co-recognizable? | Decidable? |
> |---|---|---|---|
> | $A_{\text{TM}}$, $HALT_{\text{TM}}$ | yes | no | no |
> | $E_{\text{TM}}$ | no | yes | no |
> | $REGULAR_{\text{TM}}$, $EQ_{\text{TM}}$ | no | no | no |
> | $A_{\text{DFA}}$, $A_{\text{CFG}}$, $E_{\text{CFG}}$ | yes | yes | yes |

## Constructions step by step

**1. The diagonal machine (Theorem 4.11).**
1. Assume a decider $H$ for $A_{\text{TM}}$.
2. Define $D$ on $\langle M\rangle$: run $H(\langle M, \langle M\rangle\rangle)$ and output the opposite.
3. Ask what $D$ does on $\langle D\rangle$; both answers contradict the specification of $H$.
- *Why it needs a decider:* with the recognizer $U$ in place of $H$, $D$ would just loop on $\langle D\rangle$ and there would be no contradiction.

**2. $A_{\text{TM}} \le HALT_{\text{TM}}$ (Theorem 5.1, slide 15).**
1. Assume a decider $R$ for $HALT_{\text{TM}}$. On $\langle M, w\rangle$, run $R$.
2. If $R$ rejects, $M$ loops on $w$: reject.
3. If $R$ accepts, simulate $M$ on $w$, which is now guaranteed to halt, and answer as $M$ does.
- *Mapping version (Sipser Example 5.24):* $f(\langle M, w\rangle) = \langle M', w\rangle$ where $M'$ runs $M$ and **loops** wherever $M$ would reject. Then $M$ accepts $w$ iff $M'$ halts on $w$.

**3. $A_{\text{TM}} \le E_{\text{TM}}$ (Theorem 5.2, slides 16 and 17).**
1. The naive attempt, $R(\langle M\rangle)$, fails: "$L(M) \ne \emptyset$" does not say whether $w \in L(M)$ (slide 16).
2. Instead write $\langle M_1\rangle$ where $M_1$ on $x$: if $x \ne w$, reject; else run $M$ on $w$ and accept if it accepts. So $L(M_1) = \{w\}$ if $M$ accepts $w$, and $L(M_1) = \emptyset$ otherwise.
3. Run $R(\langle M_1\rangle)$ and output the **opposite**.
- *Mapping consequence:* $f(\langle M, w\rangle) = \langle M_1\rangle$, with malformed inputs sent to a fixed machine with empty language, witnesses $\overline{A_{\text{TM}}} \le_m E_{\text{TM}}$. So $E_{\text{TM}}$ is **not recognizable**.

**4. $A_{\text{TM}} \le REGULAR_{\text{TM}}$ (Theorem 5.3, slide 18).**
1. Write $\langle M_1\rangle$ where $M_1$ on $x$: if $x = 0^n1^n$ for some $n$, accept; else run $M$ on $w$ and accept if it accepts.
2. If $M$ accepts $w$, $L(M_1) = \Sigma^*$ (regular). Otherwise $L(M_1) = \{0^n1^n\}$ (not regular, by the [[Pumping Lemma for Regular Languages]]).
3. Run $R(\langle M_1\rangle)$ and output its answer, with no flip. This is a mapping reduction $A_{\text{TM}} \le_m REGULAR_{\text{TM}}$.

**5. The auxiliary-machine template (the slides' TRICK).**
1. Pick two target languages, one with the property and one without.
2. Write a machine $M_1$ whose language is the first if $M$ accepts $w$ and the second otherwise. The simulation of $M$ on $w$ lives **inside** $M_1$.
3. The reduction outputs $\langle M_1\rangle$ (a finite text edit) and never runs $M$ itself.
4. For a mapping reduction, check the biconditional in **both** cases, choose the polarity (from $A_{\text{TM}}$ or from $\overline{A_{\text{TM}}}$), and send malformed inputs to the correct side.

## Run it

> [!lab] Reduction-direction trainer and dovetailing lab
> [Open the dovetailing-enumerator lab](../../labs/dovetailing-enumerator.html) and scroll to **"Which way does the reduction point?"**: six statements about $\le_m$, auto-graded with the theorem each one rests on. The top half of the page shows the dovetailing used to recognize $A_{\text{TM}}$-style languages. All labs: [[Lab Hub]].
> Companion app: [The halting problem](https://computation-theory-app.vercel.app/learn?topic=dec-halting) · [Lab: The halting argument](https://computation-theory-app.vercel.app/learn?topic=dec-reduction) · [Reducibility](https://computation-theory-app.vercel.app/learn?topic=reducibility) · [Mapping reducibility](https://computation-theory-app.vercel.app/learn?topic=red-mapping) · [Rice's theorem](https://computation-theory-app.vercel.app/learn?topic=rice)

1. **Try** statement 2, "If $B \le_m A_{\text{TM}}$, then $B$ is undecidable." **Predict** true or false before clicking (false: every decidable $B$ reduces to $A_{\text{TM}}$). **Check** the explanation.
2. **Try** statement 4, about $A_{\text{TM}} \le E_{\text{TM}}$ versus $A_{\text{TM}} \le_m E_{\text{TM}}$. **Predict** which complement argument rules out the mapping version. **Check**: it would give $\overline{A_{\text{TM}}} \le_m \overline{E_{\text{TM}}}$, but $\overline{E_{\text{TM}}}$ is recognizable and $\overline{A_{\text{TM}}}$ is not.
3. **Try** statements 3 and 6 together. **Predict** which direction recognizability travels along $A \le_m B$ (from $B$ back to $A$, never to $\overline{A}$). **Check**, then score 6 / 6 to complete Challenge 5.

## Worked examples

**Worked example 1: the diagonal on a finite corner.** Suppose $H$'s verdicts on the first three machines are: $M_1$ accepts $\langle M_1\rangle$, $\langle M_3\rangle$ and rejects $\langle M_2\rangle$; $M_2$ accepts $\langle M_1\rangle$, $\langle M_2\rangle$ and rejects $\langle M_3\rangle$; $M_3$ rejects all three. The diagonal is accept, accept, reject, so $D$'s row starts reject, reject, accept: $D$ differs from $M_1$ on $\langle M_1\rangle$, from $M_2$ on $\langle M_2\rangle$, from $M_3$ on $\langle M_3\rangle$, and so on forever. If $D$ were $M_k$ for some $k$, entry $(k, k)$ would have to equal its own flip. (This is the table in the infographic.)

**Worked example 2: classifying $E_{\text{TM}}$ completely.**
- *Not recognizable:* construction 3 gives $\overline{A_{\text{TM}}} \le_m E_{\text{TM}}$; by Corollary 5.29, $E_{\text{TM}}$ is not recognizable.
- *Co-recognizable:* $\overline{E_{\text{TM}}} = \{\langle M\rangle : L(M) \ne \emptyset\}$ is recognized by dovetailing $M$ over $s_1, s_2, \dots$ (as in [[L09 Church-Turing Thesis and Decidability#Constructions step by step]]) and accepting when some run accepts.
- *Why $A_{\text{TM}} \le_m E_{\text{TM}}$ is impossible:* it would give $\overline{A_{\text{TM}}} \le_m \overline{E_{\text{TM}}}$, making $\overline{A_{\text{TM}}}$ recognizable. The slide's reduction is fine because it is a $\le$ reduction that flips $R$'s answer.

**Worked example 3: $REGULAR_{\text{TM}}$ is neither recognizable nor co-recognizable.**
- $A_{\text{TM}} \le_m REGULAR_{\text{TM}}$ by construction 4. By the complement fact, $\overline{A_{\text{TM}}} \le_m \overline{REGULAR_{\text{TM}}}$, so $REGULAR_{\text{TM}}$ is not co-recognizable.
- $\overline{A_{\text{TM}}} \le_m REGULAR_{\text{TM}}$: let $M_2$ on $x$ first run $M$ on $w$, and if $M$ accepts, accept iff $x = 0^n1^n$. If $M$ accepts $w$, $L(M_2) = \{0^n1^n\}$, not regular; otherwise $L(M_2) = \emptyset$, regular. So $\langle M, w\rangle \notin A_{\text{TM}} \iff \langle M_2\rangle \in REGULAR_{\text{TM}}$, and $REGULAR_{\text{TM}}$ is not recognizable.
- The swap between the two constructions is the whole trick: "accept $0^n1^n$ first, then maybe everything" versus "maybe accept $0^n1^n$, else nothing".

## Practice problems

**Problem 10.1 (easy).** Let $ACC_\epsilon = \{\langle M\rangle : \epsilon \in L(M)\}$. Show it is Turing-recognizable, and show it is undecidable by a mapping reduction $A_{\text{TM}} \le_m ACC_\epsilon$.

> [!example]- Solution
> Recognizer: on $\langle M\rangle$, simulate $M$ on $\epsilon$ and answer as it does. Reduction: $f(\langle M, w\rangle) = \langle M'\rangle$ where $M'$ on any $x$ ignores $x$, runs $M$ on $w$ and accepts if $M$ accepts; malformed inputs go to a fixed machine that rejects $\epsilon$. Writing $\langle M'\rangle$ always halts. If $M$ accepts $w$, $L(M') = \Sigma^* \ni \epsilon$; otherwise $L(M') = \emptyset$. So $\langle M, w\rangle \in A_{\text{TM}} \iff f(\langle M, w\rangle) \in ACC_\epsilon$, and Corollary 5.23 gives undecidability.

**Problem 10.2 (easy-medium).** Show that if $A$ is decidable and $B \ne \emptyset, \Sigma^*$, then $A \le_m B$. What happens when $B = \emptyset$ or $B = \Sigma^*$?

> [!example]- Solution
> Fix $b_{\text{in}} \in B$ and $b_{\text{out}} \notin B$. Let $f(w)$ run $A$'s decider on $w$ and output $b_{\text{in}}$ if it accepts and $b_{\text{out}}$ if it rejects. $f$ is computable because the decider halts, and $w \in A \iff f(w) = b_{\text{in}} \in B$. If $B = \emptyset$, then $f(w) \in B$ never holds, so $A \le_m \emptyset$ iff $A = \emptyset$; symmetrically $A \le_m \Sigma^*$ iff $A = \Sigma^*$. Moral: $\le_m$-reductions *into* a language say nothing about its hardness unless the source language is hard.

**Problem 10.3 (medium).** Let $FINITE_{\text{TM}} = \{\langle M\rangle : L(M) \text{ is finite}\}$. Prove it is neither recognizable nor co-recognizable.

> [!example]- Solution
> *$A_{\text{TM}} \le_m FINITE_{\text{TM}}$:* $f_1(\langle M, w\rangle) = \langle M_1\rangle$ where $M_1$ on $x$ simulates $M$ on $w$ for $|x|$ steps, rejects if $M$ has accepted by then, and accepts otherwise. If $M$ accepts $w$ at step $t$, $M_1$ accepts exactly the strings shorter than $t$: finite. If not, $L(M_1) = \Sigma^*$: infinite. Malformed inputs go to a machine accepting $\Sigma^*$. By the complement fact, $\overline{A_{\text{TM}}} \le_m \overline{FINITE_{\text{TM}}}$, so $FINITE_{\text{TM}}$ is not co-recognizable.
> *$\overline{A_{\text{TM}}} \le_m FINITE_{\text{TM}}$:* $f_2(\langle M, w\rangle) = \langle M_2\rangle$ where $M_2$ ignores $x$, runs $M$ on $w$ and accepts if $M$ accepts. $L(M_2)$ is $\Sigma^*$ (infinite) or $\emptyset$ (finite). Malformed inputs belong to $\overline{A_{\text{TM}}}$, so send them to a machine with empty language. So $FINITE_{\text{TM}}$ is not recognizable. The step-bounded trick in $f_1$ (run $M$ for $|x|$ steps) is the standard tool for proving non-co-recognizability.

**Problem 10.4 (medium-hard; Sipser Theorem 5.30).** Prove $EQ_{\text{TM}}$ is neither recognizable nor co-recognizable.

> [!example]- Solution
> Let $M_1$ on any $x$ run $M$ on $w$ and accept if it accepts, so $L(M_1) \in \{\Sigma^*, \emptyset\}$. Let $T_\emptyset$ reject everything and $T_{\Sigma^*}$ accept everything.
> *Not recognizable:* $\langle M, w\rangle \mapsto \langle M_1, T_\emptyset\rangle$. If $M$ accepts $w$ the languages differ; if not, both are $\emptyset$. So $\overline{A_{\text{TM}}} \le_m EQ_{\text{TM}}$ (malformed inputs go to $\langle T_\emptyset, T_\emptyset\rangle \in EQ_{\text{TM}}$).
> *Not co-recognizable:* $\langle M, w\rangle \mapsto \langle M_1, T_{\Sigma^*}\rangle$ gives $A_{\text{TM}} \le_m EQ_{\text{TM}}$ (malformed inputs go to $\langle T_\emptyset, T_{\Sigma^*}\rangle \notin EQ_{\text{TM}}$), hence $\overline{A_{\text{TM}}} \le_m \overline{EQ_{\text{TM}}}$.

**Problem 10.5 (exam-hard).** Decidable or undecidable? Say whether Rice's theorem applies, then prove it.
(a) $L_A = \{\langle M\rangle : M \text{ writes a non-blank symbol at some point when run on } \epsilon\}$.
(b) $L_B = \{\langle M\rangle : M \text{ moves its head left at some point when run on } 010\}$.
(c) $L_C = \{\langle M\rangle : M \text{ enters } q_{\text{reject}} \text{ on some input}\}$.

> [!example]- Solution
> None of the three is a property of $L(M)$ alone, so Rice's theorem does not apply; each needs a direct argument.
> (a) **Decidable.** As long as $M$ writes only blanks, the tape stays entirely blank, so what $M$ reads is always a blank and its next move depends only on its state. Simulate $M$ on $\epsilon$ for $|Q| + 1$ steps: if it writes a non-blank symbol, accept; if it halts, reject; otherwise some state has repeated with an all-blank tape, so the run repeats forever without writing: reject.
> (b) **Decidable.** If $M$ never moves left, its head advances one cell per step. After 3 steps it is past the input and every cell it reads is a fresh blank, so its behavior depends only on its state. Simulate $3 + |Q| + 1$ steps: a left move means accept; halting or a repeated state (only right moves forever after) means reject.
> (c) **Undecidable** (and recognizable, by dovetailing over inputs). Two machines with $L = \emptyset$, one rejecting everything and one looping on everything, disagree on membership in $L_C$, which confirms Rice does not apply. Reduction $A_{\text{TM}} \le_m L_C$: $M'$ ignores its input and runs $M$ on $w$, with $M$'s reject state replaced by an infinite loop and $M$'s accept state replaced by $q_{\text{reject}}$. If $M$ accepts $w$, $M'$ enters $q_{\text{reject}}$ on every input; otherwise it never does.

## Self-check

1. True or false: to prove a new language $X$ undecidable, show $X \le A_{\text{TM}}$.

> [!question]- Answer
> False. Reduce the known undecidable language to the new one: $A_{\text{TM}} \le X$. Every decidable language reduces to $A_{\text{TM}}$, so $X \le A_{\text{TM}}$ proves nothing about hardness.

2. Which is true of $E_{\text{TM}}$: decidable; recognizable but not co-recognizable; co-recognizable but not recognizable; or neither?

> [!question]- Answer
> Co-recognizable but not recognizable. $\overline{E_{\text{TM}}}$ is recognizable by dovetailing, and $\overline{A_{\text{TM}}} \le_m E_{\text{TM}}$ shows $E_{\text{TM}}$ is not recognizable.

3. In the reduction $A_{\text{TM}} \le E_{\text{TM}}$, why does $S$ not run $M$ on $w$ while building $M_1$?

> [!question]- Answer
> $M$ might loop on $w$, and then $S$ would not halt. $S$ only writes the description $\langle M_1\rangle$, which takes finite time, and hands it to the decider $R$.

4. True or false: if $A \le_m B$ and $B$ is Turing-recognizable, then $A$ is Turing-recognizable.

> [!question]- Answer
> True (Theorem 5.28): compute $f(w)$ and run $B$'s recognizer on it.

5. Why does Rice's theorem not apply to $\{\langle M\rangle : M \text{ has fewer than 100 states}\}$?

> [!question]- Answer
> It is not a property of $L(M)$: machines with the same language can have different numbers of states. The language is decidable by counting states in $\langle M\rangle$.

6. What goes wrong if both $A_{\text{TM}}$ and $\overline{A_{\text{TM}}}$ have enumerators?

> [!question]- Answer
> Running both enumerators in parallel and waiting for the input to appear would decide $A_{\text{TM}}$, contradicting Theorem 4.11.

## Exam traps

> [!trap] "Assume $A_{\text{TM}}$ is decidable and use it to decide $X$."
> That shows $X \le A_{\text{TM}}$, which proves nothing. Assume $X$ is decidable and build a decider for $A_{\text{TM}}$.

> [!trap] "$S$ runs $M$ on $w$, then builds $M_1$ according to the result."
> If $M$ loops on $w$, $S$ never halts, so $S$ is not a decider and $f$ is not computable. The simulation of $M$ on $w$ must sit inside the code of $M_1$.

> [!trap] "$A_{\text{TM}} \le E_{\text{TM}}$, so $A_{\text{TM}} \le_m E_{\text{TM}}$."
> The slide's reduction flips the answer, which $\le_m$ forbids, and $A_{\text{TM}} \le_m E_{\text{TM}}$ is in fact false. To prove a language not recognizable, give a **mapping** reduction from $\overline{A_{\text{TM}}}$.

> [!trap] "$f$ only needs to be defined on valid encodings $\langle M, w\rangle$."
> $f$ must be total on $\Sigma^*$. A malformed string is in $\overline{A_{\text{TM}}}$, so map it to a fixed string on the correct side of $B$.

> [!trap] "Any property that mentions a TM falls to Rice's theorem."
> Properties about states, head moves, step counts, or rejecting versus looping are not properties of $L(M)$. They can be decidable ($L_A$, $L_B$) or undecidable ($L_C$) and need a direct proof.

> [!trap] "Undecidable means not recognizable."
> $A_{\text{TM}}$ and $HALT_{\text{TM}}$ are undecidable and recognizable; $E_{\text{TM}}$ is undecidable and co-recognizable; $REGULAR_{\text{TM}}$, $FINITE_{\text{TM}}$ and $EQ_{\text{TM}}$ are neither.

## Connections

- **Back:** [[L09 Church-Turing Thesis and Decidability]] supplies the list $M_0, M_1, \dots$ of all TMs, enumerators (Theorem 3.21) and Cantor's diagonal, the three ingredients of Theorem 4.11 and Corollary 4.23.
- **Back:** [[L04 GNFAs and the Pumping Lemma]] proves $\{0^n1^n\}$ is not regular, which makes the $REGULAR_{\text{TM}}$ reduction work.
- **Forward:** [[L11 The Recursion Theorem]] re-proves $A_{\text{TM}}$ undecidable by letting $D$ obtain its own description, and proves Rice's theorem ([[PS3 Problem 6 Coaching]]).
- **Forward:** [[L12 The Computation History Method]] reduces $A_{\text{TM}}$ to problems about LBAs, CFGs and dominoes ([[Post Correspondence Problem]]), where the "machine" in the target is no longer a TM.
- **Forward:** [[L14 NP and the Cook-Levin Theorem]] and [[Polynomial-Time Reductions]] restrict $\le_m$ to polynomial-time $f$; the direction discipline is identical.
- **Real world:** by Rice's theorem, static analyzers, type checkers and malware scanners cannot decide nontrivial behavioral properties of arbitrary programs exactly. They choose to be sound but incomplete (false alarms), unsound (missed bugs), or bounded (check only the first $k$ steps).

## Watch Sipser explain this

Moments in Michael Sipser's MIT 18.404 Fall 2020 lectures that teach this lecture's ideas. Full list: [[Sipser 18404 Lecture Transcripts]].

- [40:57](https://www.youtube.com/watch?v=3PzuSPQPEU4&t=2457s) MIT Lecture 8, $A_{\text{TM}}$ is undecidable (Theorem 4.11): assumes a decider $H$, builds $D$ that does the opposite of $H$ on a machine's own description, and runs $D$ on itself. ([[Sipser 18404 Lecture 08 - Undecidability|transcript]])
- [47:07](https://www.youtube.com/watch?v=3PzuSPQPEU4&t=2827s) MIT Lecture 8, why it is called diagonalization: fills a table of machines against descriptions and shows $D$'s row is the flipped diagonal, so it matches no row. ([[Sipser 18404 Lecture 08 - Undecidability|transcript]])
- [55:52](https://www.youtube.com/watch?v=3PzuSPQPEU4&t=3352s) MIT Lecture 8, $\overline{A_{\text{TM}}}$ is not recognizable (Theorem 4.22, Corollary 4.23): proves a language is decidable when it and its complement are both recognizable by running the two recognizers in parallel. ([[Sipser 18404 Lecture 08 - Undecidability|transcript]])
- [1:06:44](https://www.youtube.com/watch?v=3PzuSPQPEU4&t=4004s) MIT Lecture 8, $A_{\text{TM}} \le HALT_{\text{TM}}$ (Theorem 5.1): uses a halting decider first and simulates only when told the machine will halt. ([[Sipser 18404 Lecture 08 - Undecidability|transcript]])
- [22:09](https://www.youtube.com/watch?v=N28g_YBXY8Y&t=1329s) MIT Lecture 9, $A_{\text{TM}} \le E_{\text{TM}}$ (Theorem 5.2): tries the naive call, sees why a nonempty answer says nothing about $w$, and fixes it with a machine that rejects every input except $w$. ([[Sipser 18404 Lecture 09 - Reducibility|transcript]])
- [34:45](https://www.youtube.com/watch?v=N28g_YBXY8Y&t=2085s) MIT Lecture 9, mapping reducibility (Definitions 5.17, 5.20): defines computable functions and $\le_m$, then shows decidability and recognizability both carry back along a mapping reduction. ([[Sipser 18404 Lecture 09 - Reducibility|transcript]])
- [1:05:00](https://www.youtube.com/watch?v=N28g_YBXY8Y&t=3900s) MIT Lecture 9, $E_{\text{TM}}$ is not recognizable: reuses the machine that filters out every input except $w$, now as a mapping reduction from $\overline{A_{\text{TM}}}$, so a machine that rejects $w$ maps to an empty language. ([[Sipser 18404 Lecture 09 - Reducibility|transcript]])
- [1:07:29](https://www.youtube.com/watch?v=N28g_YBXY8Y&t=4049s) MIT Lecture 9, $EQ_{\text{TM}}$ is neither recognizable nor co-recognizable (Theorem 5.30): gives two mapping reductions from $\overline{A_{\text{TM}}}$, comparing a machine $T_w$ against one that rejects everything and one that accepts everything. ([[Sipser 18404 Lecture 09 - Reducibility|transcript]])

## Sources

- Turing, A. M. (1936). On Computable Numbers, with an Application to the Entscheidungsproblem. [link](https://doi.org/10.1112/plms/s2-42.1.230)
- Turing, A. M. (1937). On Computable Numbers … A Correction. [link](https://doi.org/10.1112/plms/s2-43.6.544)
- Church, A. (1936). An Unsolvable Problem of Elementary Number Theory. [link](https://doi.org/10.2307/2371045)
- Church, A. (1936). A Note on the Entscheidungsproblem. [link](https://doi.org/10.2307/2269326)
- Cantor, G. (1891). Ueber eine elementare Frage der Mannigfaltigkeitslehre. [link](http://eudml.org/doc/144383)
- Post, E. L. (1944). Recursively Enumerable Sets of Positive Integers and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9904-1944-08111-1)
- Rice, H. G. (1953). Classes of Recursively Enumerable Sets and Their Decision Problems. [link](https://doi.org/10.1090/S0002-9947-1953-0053041-6)
- De Mol, L. (2018). Turing Machines. *Stanford Encyclopedia of Philosophy*. [link](https://plato.stanford.edu/entries/turing-machine/)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §4.2, §5.1, §5.3. [link](https://www-math.mit.edu/~sipser/book.html)

## Related

- [[Diagonalization and the Halting Problem]]
- [[Reducibility]]
- [[Mapping Reducibility]]
- [[Decidable and Recognizable Languages]]
- [[Rice's Theorem]]
- [[L09 Church-Turing Thesis and Decidability]]
- [[L11 The Recursion Theorem]]
- [[L12 The Computation History Method]]
- [[PS3 Problem 5 Coaching]]
- [[PS4 Problem 1 Coaching]]
- [[Reduction Atlas]]
- [[Proof Techniques]]
- [[Misconception Catalog]]
- [[Final Review]]
