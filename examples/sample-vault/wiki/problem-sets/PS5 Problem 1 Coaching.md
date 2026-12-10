---
type: "coaching"
title: "PS5 Problem 1 Coaching"
domain: "Theory of computation and computational complexity (Stevens CS 601, Sipser 3rd ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
lecture: 15
sipser: "7.3, 7.4, 7.5"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/coaching"
  - "confidence/evidence-based"
confidence: "evidence-based"
related:
  - "[[L15 NP-Complete Problems]]"
  - "[[L14 NP and the Cook-Levin Theorem]]"
  - "[[NP-Complete Problems]]"
  - "[[Polynomial-Time Reductions]]"
source_urls:
  - "https://doi.org/10.1007/978-1-4684-2001-2_9"
  - "https://math.mit.edu/~sipser/book.html"
app_labs:
  - "https://computation-theory-app.vercel.app/learn?topic=np-complete"
  - "https://computation-theory-app.vercel.app/learn?topic=redmap-lab"
---

# PS5 Problem 1 Coaching

You are asked to show that the clustering problem $\mathrm{CLSTR}$ (can the indices $1,\dots,n$ of a symmetric nonnegative distance matrix $D$ be split into $k$ clusters with every within-cluster distance at most $b$?) is (a) in $\mathbf{NP}$ and (b) satisfies $\mathrm{3COLORING}\le_{\mathrm{P}}\mathrm{CLSTR}$.

> [!abstract] What this exercises
> - Certificates and verifiers: [[The Class NP]], [[L14 NP and the Cook-Levin Theorem#Core ideas]].
> - Graph 3-coloring as a source problem: [[L15 NP-Complete Problems]] (slides 15 to 20), [[NP-Complete Problems]].
> - Writing a reduction in the right direction and proving both halves of the "iff": [[Polynomial-Time Reductions]].

## Hint ladder

> [!hint]- Hint 1 (part a)
> What is the smallest piece of information that lets someone check a clustering? You do not need to send the clusters as lists if a label per index will do. Bound the certificate's length in terms of the input, and describe the loop that checks every relevant pair of indices against $b$. State its running time.

> [!hint]- Hint 2 (part b)
> Look at a proper 3-coloring as a partition: the color classes split the vertices into **3** groups, and two vertices are forbidden from sharing a group exactly when they are joined by an edge. A clustering also splits indices into groups, and two indices may share a group exactly when their distance is small. So the reduction should copy the vertex set, choose $k$, and let $D$ encode "edge" versus "non-edge".

> [!hint]- Hint 3 (part b)
> Which pairs of vertices must never share a cluster, and which pairs may? How can a single threshold $b$ and the entries of $D$ express exactly that distinction, and nothing more? Read the formal condition again: does "for all $i, j\in X_h$" include $i = j$, and what does that ask of the diagonal of $D$? Is your $D$ symmetric and nonnegative, and can it be built in polynomial time? Which two directions must you prove? Finally, may a cluster be empty, and what should happen when a 3-coloring uses fewer than 3 colors or the graph has fewer than 3 vertices?

## Parallel worked example

[[L15 NP-Complete Problems#Practice problems]], Problem 15.2 ($\mathrm{IS}\le_{\mathrm{P}}\mathrm{SET\text{-}PACKING}$). The skills match yours, though the problems differ. There, a graph instance is turned into a different kind of object: one set per vertex, with the graph's edges written into those sets so that "these vertices may be chosen together" becomes a property the new instance can test. The numeric parameter is chosen to match, and the iff is proved in both directions, each direction translating a solution of one problem into a solution of the other. The NP-membership half uses a short certificate checked pair by pair, like your part (a). The solution also ends with the degenerate cases (empty sets, $k$ larger than the number of objects), which is the kind of care your edge cases need. Your own construction, the numbers you choose and the two directions of your proof are yours to work out.

## Self-check before you submit

- [ ] (a) I named the certificate, bounded its length polynomially, and gave a polynomial-time verifier that checks **every** pair in every cluster, including $i = j$ if the definition requires it.
- [ ] (b) The reduction goes **from** $\mathrm{3COLORING}$ **to** $\mathrm{CLSTR}$ and maps an arbitrary graph.
- [ ] I specified $n$, $D$, $b$ and $k$ completely, and $D$ is symmetric with nonnegative entries.
- [ ] I proved: 3-colorable $\Rightarrow$ a valid clustering exists.
- [ ] I proved: a valid clustering $\Rightarrow$ a proper 3-coloring exists.
- [ ] I addressed empty clusters and graphs with fewer than 3 vertices.
- [ ] I stated the construction time, then concluded NP-completeness from (a) and (b) together.

## Related

- [[L15 NP-Complete Problems]]
- [[L14 NP and the Cook-Levin Theorem]]
- [[NP-Complete Problems]]
- [[Polynomial-Time Reductions]]
- [[The Class NP]]
- [[PS5 Problem 2 Coaching]]
- [[PS5 Problem 3 Coaching]]
- [[Reduction Atlas]]
