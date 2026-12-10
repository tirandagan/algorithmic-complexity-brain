---
type: "concept"
title: "Interactive Proofs"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
sipser: "10.4"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/concept"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L21 Hierarchy Theorems, BPP and Interactive Proofs]]"
  - "[[L22 Interactive Proofs and Sharp SAT]]"
  - "[[Probabilistic Computation and BPP]]"
  - "[[Arithmetization and Sum-Check]]"
  - "[[PSPACE-Completeness and TQBF]]"
source_urls:
  - "https://doi.org/10.1137/0218012"
  - "https://doi.org/10.1145/22145.22192"
  - "https://doi.org/10.1016/0022-0000(88)90028-1"
  - "https://doi.org/10.1145/12130.12137"
  - "https://doi.org/10.1145/116825.116852"
  - "https://doi.org/10.1145/146585.146605"
  - "https://doi.org/10.1145/146585.146609"
  - "https://doi.org/10.1016/0020-0190(87)90232-8"
  - "https://doi.org/10.1145/2897518.2897542"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=beyond"
---

# Interactive Proofs

**An interactive proof replaces a written certificate with a conversation: a probabilistic polynomial-time verifier questions an all-powerful prover and must accept true claims with probability $\ge 2/3$ and reject false ones with probability $\ge 2/3$, no matter how the prover cheats.** Randomness and interaction together verify more than NP certificates seem to: graph non-isomorphism has a two-round interactive proof, and in fact $\mathrm{IP} = \mathrm{PSPACE}$ ([Shamir 1992](https://doi.org/10.1145/146585.146609)). The model is due to [Goldwasser, Micali and Rackoff](https://doi.org/10.1137/0218012) and, with public coins, to [Babai](https://doi.org/10.1145/22145.22192).

> [!definition] Interactive proof system and IP (Sipser §10.4)
> Verifier $V$: probabilistic polynomial-time TM. Prover $P$: an arbitrary function from the conversation so far to the next message. Both see $w$; they exchange polynomially many messages of polynomial length; then $V$ accepts or rejects. $\Pr[(V \leftrightarrow P) \text{ accepts } w]$ is taken over $V$'s coins. $A \in \mathrm{IP}$ if some $V$ and an honest $P$ satisfy
> - **completeness:** $w \in A \Rightarrow \Pr[(V \leftrightarrow P) \text{ accepts } w] \ge 2/3$;
> - **soundness:** $w \notin A \Rightarrow \Pr[(V \leftrightarrow \tilde P) \text{ accepts } w] \le 1/3$ for **every** prover $\tilde P$.
>
> Repetition with a majority vote amplifies the gap to $1 - 2^{-p(n)}$ versus $2^{-p(n)}$.

## Intuition

In NP the prover writes a proof once and the verifier checks it alone. In IP the verifier can **ask questions the prover could not predict**. That helps whenever a claim is hard to certify but easy to *test*: "these graphs are not isomorphic" has no obvious short witness, but if they really differ, the prover can recognize a scrambled copy of either one, and if they do not, no prover can.

**The $\overline{ISO}$ protocol** ([Goldreich, Micali and Wigderson](https://doi.org/10.1145/116825.116852); Sipser §10.4). On $\langle G, H\rangle$, repeat twice: $V$ flips a secret coin to choose $X \in \{G, H\}$, sends $K = \pi(X)$ for a uniformly random permutation $\pi$, and the prover names $X$. Accept iff both answers are right.
- $G \not\cong H$: $K$ is isomorphic to exactly one of them, so the honest prover is always right. Acceptance $1$.
- $G \cong H$: $K$ is a uniformly random relabeling of the common isomorphism class, whatever the coin. $K$ is independent of the coin, so every prover is right with probability $1/2$ per round. Acceptance $1/4 \le 1/3$.

## Picture

![[L21-iso-protocol-anim.svg]]
*Case A (path versus star): the prover always knows. Case B (two drawings of the same path): the prover must guess and is caught with probability $3/4$ over two rounds.*

```mermaid
flowchart LR
  V1["V: secret coin picks X = G or H"] --> V2["V: K = random relabeling of X"]
  V2 -->|"sends K"| P1["P: which graph is K a copy of?"]
  P1 -->|"answers G or H"| V3["V: compare with the coin"]
  V3 -->|"next round"| V1
  V3 --> D["accept iff right in every round"]
```
*The coin never leaves the verifier. If it did, the protocol would prove nothing.*

## Example and non-example

- **Example:** $\mathrm{NP} \subseteq \mathrm{IP}$ (the prover sends a certificate; one message, no error) and $\mathrm{BPP} \subseteq \mathrm{IP}$ (the verifier ignores the prover).
- **Example:** $\overline{ISO} \in \mathrm{IP}$, although $\overline{ISO} \in \mathrm{NP}$ is not known.
- **Example:** $\mathrm{coNP} \subseteq \mathrm{IP}$ via #SAT and arithmetization ([Lund, Fortnow, Karloff and Nisan 1992](https://doi.org/10.1145/146585.146605)), extended to TQBF to give $\mathrm{IP} = \mathrm{PSPACE}$ ([Shamir 1992](https://doi.org/10.1145/146585.146609)). See [[Arithmetization and Sum-Check]].
- **Non-example:** the $\overline{ISO}$ protocol with the coin announced, or with $K = X$ unscrambled (when $G$ and $H$ differ as labeled graphs). Either way a cheating prover is always accepted: soundness fails.
- **Non-example:** a deterministic verifier. With no coins, the prover can predict every question, and interaction collapses to an NP certificate (the whole transcript).

## How it is used

1. **Designing a protocol.** State the claim; give the honest prover's strategy and show completeness; then fix an arbitrary $\tilde P$ and bound its success on false inputs (soundness), usually because some message the prover must answer is independent of what it would need to know.
2. **Upper bound.** $\mathrm{IP} \subseteq \mathrm{PSPACE}$: the optimal prover's acceptance probability can be computed by recursion over all message histories and coin strings in polynomial space.
3. **Private versus public coins.** In Babai's Arthur-Merlin games the verifier (Arthur) reveals its coins ([Babai and Moran 1988](https://doi.org/10.1016/0022-0000(88)90028-1)). [Goldwasser and Sipser 1986](https://doi.org/10.1145/12130.12137) showed that private coins add no power: a $k$-round private-coin protocol becomes a public-coin protocol with $k + 2$ rounds. Their public-coin protocol for $\overline{ISO}$ counts isomorphic copies instead of hiding a coin.
4. **Evidence about hardness.** Because $\overline{ISO}$ has a constant-round public-coin proof, ISO is not NP-complete unless the polynomial hierarchy collapses ([Boppana, Håstad and Zachos 1987](https://doi.org/10.1016/0020-0190(87)90232-8)). Graph isomorphism is in quasipolynomial time ([Babai 2016](https://doi.org/10.1145/2897518.2897542)); whether it is in P is open.
5. **Zero knowledge.** A proof is zero knowledge if everything the verifier sees could be simulated without the prover. For ISO itself the prover sends a random relabeling $K$ of $G$, the verifier asks for an isomorphism from $K$ to $G$ or from $K$ to $H$, and either answer is just a random permutation: soundness $1/2$ per round, and the verifier learns nothing about the isomorphism $G \to H$. GMW extended zero knowledge to all of NP (assuming one-way functions).

## Common mistakes

- Letting the verifier be all-powerful or the prover be bounded. In IP the verifier is polynomial-time and probabilistic; the prover is unbounded.
- Checking soundness only against the honest prover. Soundness must hold for every $\tilde P$.
- Forgetting that completeness and soundness are probabilities over the **verifier's** coins, for each fixed input.
- Concluding $\overline{ISO} \in \mathrm{NP}$, or that IP contains undecidable sets because the prover is unbounded ($\mathrm{IP} = \mathrm{PSPACE}$).
- Reading the $\overline{ISO}$ protocol as zero knowledge against any verifier. A dishonest verifier can send a graph it did not generate and learn whether it is isomorphic to $G$.

## Where it appears

- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]: the IP model, $\overline{ISO} \in \mathrm{IP}$, the statement $\mathrm{IP} = \mathrm{PSPACE}$, Practice problem 21.5.
- [[L22 Interactive Proofs and Sharp SAT]]: the #SAT protocol, $\mathrm{coNP} \subseteq \mathrm{IP}$, zero knowledge and the PCP theorem as outlook.
- [[L19 PSPACE-Completeness]] and [[PSPACE-Completeness and TQBF]]: TQBF is the PSPACE-complete problem Shamir's protocol verifies.
- [[Hardness of Approximation]]: PCPs, the non-interactive descendants of IP.
- Lab: [BPP and IP arena](../../labs/bpp-ip-arena.html), protocol tab; see [[Lab Hub]].

## Sources

- Goldwasser, S., Micali, S. and Rackoff, C. (1989). The knowledge complexity of interactive proof systems. *SIAM J. Comput.* 18(1). [link](https://doi.org/10.1137/0218012)
- Babai, L. (1985). Trading group theory for randomness. *STOC '85*. [link](https://doi.org/10.1145/22145.22192)
- Babai, L. and Moran, S. (1988). Arthur-Merlin games: a randomized proof system, and a hierarchy of complexity classes. *JCSS* 36(2). [link](https://doi.org/10.1016/0022-0000(88)90028-1)
- Goldwasser, S. and Sipser, M. (1986). Private coins versus public coins in interactive proof systems. *STOC '86*. [link](https://doi.org/10.1145/12130.12137)
- Goldreich, O., Micali, S. and Wigderson, A. (1991). Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems. *JACM* 38(3). [link](https://doi.org/10.1145/116825.116852)
- Lund, C., Fortnow, L., Karloff, H. and Nisan, N. (1992). Algebraic methods for interactive proof systems. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146605)
- Shamir, A. (1992). IP = PSPACE. *JACM* 39(4). [link](https://doi.org/10.1145/146585.146609)
- Boppana, R. B., Håstad, J. and Zachos, S. (1987). Does co-NP have short interactive proofs? *Information Processing Letters* 25(2). [link](https://doi.org/10.1016/0020-0190(87)90232-8)
- Babai, L. (2016). Graph isomorphism in quasipolynomial time. *STOC '16*. [link](https://doi.org/10.1145/2897518.2897542)
- Sipser, M. (2012). *Introduction to the Theory of Computation*, 3rd ed., §10.4. [link](https://math.mit.edu/~sipser/book.html)

## Related

- [[L21 Hierarchy Theorems, BPP and Interactive Proofs]]
- [[L22 Interactive Proofs and Sharp SAT]]
- [[Probabilistic Computation and BPP]]
- [[Arithmetization and Sum-Check]]
- [[Schwartz-Zippel Lemma]]
- [[The Class NP]]
- [[PSPACE-Completeness and TQBF]]
- [[Hardness of Approximation]]
- [[Complexity Class Zoo]]
