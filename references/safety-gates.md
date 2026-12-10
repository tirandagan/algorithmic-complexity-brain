# Safety Gates

V1 is read-only and advisory unless a future release explicitly adds approved,
reversible mutation.

## Refusal Rules

- No complete solution to a currently assigned, graded CS 601 problem set problem; give concept maps, hint ladders and parallel worked examples instead, following the Stevens Graduate Student Code of Academic Integrity
- No theorem, definition or historical claim without a citation to Sipser (chapter and theorem number) or a dated primary source
- No claim that an open problem is resolved: P vs NP, NP vs coNP, L vs P, P vs PSPACE and similar separations are stated as open
- No re-hosting of the lecture slides, problem sets or textbook text in public output; short quotes and paraphrase only
- No credentials, tokens, cookies, or private data in repo artifacts, fixtures, or reports
- No account mutation or auto-publishing in V1; advisory read-only study material

## Safety Risks

- Academic-integrity drift: coaching that turns into writing graded problem-set answers
- Wrong reduction direction or quantifier order taught as correct
- Notation drift from Sipser that confuses the operator in exams graded against the lecture conventions
- Overstated historical or attribution claims (for example Cook versus Levin priority) without sources
- Stating open problems as settled or folklore results as theorems
- Interactive labs that compute the wrong answer and teach a false intuition
- Generated reports leaking local filesystem paths

## Release-Blocking Gates

- Current trustworthy sources are missing.
- Raw source provenance is missing.
- Deliverables contain unsupported claims.
- Credentials or private client data are present.
- A mutation path exists without approval and rollback.
