# Changelog

## 1.3.0 - 2026-12-28

Timestamped "Watch Sipser explain this" links in every lecture note:

- L01 to L22 each gain a `## Watch Sipser explain this` section before `## Sources`: 161 links in all, each opening Michael Sipser's MIT 18.404 Fall 2020 video at the second he starts teaching one of the note's ideas, with a label written in the note's own words and a link to the lecture's transcript source note.
- Ideas Sipser does not teach in the recorded lectures get no link. L16 links only its NP-completeness half, and L17 says no recorded lecture covers approximation algorithms.
- Each note's frontmatter now relates to `Sipser 18404 Lecture Transcripts` and is dated 2026-12-28.
- `tests/fixtures/sample-vault.sha256` re-pinned for the rebuilt sample vault.

## 1.2.0 - 2026-12-28

Michael Sipser's MIT 18.404J Fall 2020 lecture transcripts, ingested with his personal permission:

- 25 timestamped caption transcripts (Lectures 1 to 12 and 14 to 26; Lecture 13 was the midterm) stored unchanged as raw sources in `assets/template-brain/.raw/sources/` and hashed in `.raw/.manifest.json`. They record how Sipser teaches the material: his order of ideas, examples, intuitions and student questions.
- One source note per lecture with the video and OCW links and the matching brain lectures, plus an index note, `Sipser 18404 Lecture Transcripts`, that maps the 25 MIT lectures onto L01 to L22. The Sources Hub links to it.
- New source-ledger entry `sipser-2020-mit-ocw-18404j-transcripts` (permission and CC BY-NC-SA 4.0 recorded), a new raw input type in `adapter-manifest.json`, and a "Lecture transcripts" section in `THIRD_PARTY_NOTICES.md`.
- `tests/fixtures/sample-vault.sha256` re-pinned for the rebuilt sample vault.

## 1.1.2 - 2026-12-26

Coverage and audit fixes after checking the brain against the full CS 601 Fall 2026 course (all 22 lecture decks and 6 problem sets confirmed ingested and covered):

- Coverage statements now say L1 to L22 instead of L1 to L19: the secretary agent, `THIRD_PARTY_NOTICES.md`, the product spec, the source map, the adapter plan and manifest, current requirements and the brain spec.
- The domain description (skill, plugin, agents, note frontmatter) now lists the Act IV topics: log space, NL-completeness, NL = coNL, the space and time hierarchy theorems, BPP and interactive proofs.
- Two eval cases (`l21-iso-protocol`, `l22-sumcheck`) require the whole words "isomorphism" and "arithmetization" instead of the stems "isomorph" and "arithmetiz", which the Knows.md whole-word matcher rejected. The Knows.md audit now scores 100 (it was 74).
- `tests/fixtures/sample-vault.sha256` re-pinned for the updated sample vault.

## 1.1.1 - 2026-12-11

Security hardening from a full audit of the repository, the installed plugin and the git history (no secrets, course material or exploitable issues found):

- The 12 agents in `agents/` now declare `tools: Read, Grep, Glob`, so the read-only rule their instructions state is enforced. The secretary proposes maintenance edits and commands instead of making them.
- `SKILL.md` no longer pre-approves running `scripts/lint_vault.py`, `audit_brain.py` and `guide_next_action.py`; the paths were relative to the current folder, so another repo's scripts could have run without a prompt.
- `.gitignore` excludes `**/wiki/.obsidian/`, the config Obsidian writes (including recently opened files) when a vault's `wiki/` folder is opened directly.

## 1.1.0 - 2026-12-10

- New lectures from the instructor's L20 to L22 decks (kept outside the repository): L20 Sublinear Space and NL, L21 Hierarchy Theorems, BPP and Interactive Proofs, L22 Interactive Proofs and Sharp SAT.
- 7 new concept notes: Log Space and NL, Immerman-Szelepcsenyi Theorem, Hierarchy Theorems, Probabilistic Computation and BPP, Interactive Proofs, Arithmetization and Sum-Check, Schwartz-Zippel Lemma.
- 6 new infographics (3 animated) and 3 new labs with tested engines: NL inductive counting, BPP and IP arena, sum-check protocol (165 engine checks in all).
- Study layer: Act IV added to the Course Map, its infographic and the canvas; Complexity Class Zoo gains L, NL, coNL, BPP and IP (and its infographic BPP and IP); Reduction Atlas Part 4 (log-space reductions, #SAT); three new Proof Technique cards; Final Review gains an Act IV must-know list, drill rows and mock problems 11 to 16; new 24-question Act IV Quiz; Misconception Catalog regenerated (150 traps).
- Sources: 36 new ledger entries (193 in all; DOIs checked against Crossref), 5 new canon entries (37 in all), and an L20 to L22 section in the research pack.
- Quality: a fresh-eyes review of each new lecture by a different agent (26 fixes); 10 new eval cases (46 in all); 109 Mermaid diagrams validated.

## 1.0.0 - 2026-12-10

- Research: six Gemini 4 Neon researchers (Antigravity, orchestrated in Herdr panes) wrote cluster dossiers for L1 to L19 and PS1 to PS6; 157 dated sources in `references/source-ledger.json` (Crossref-verified DOIs, four corrected); 32 distilled canon entries folded into concept notes.
- Vault: 19 story-driven lecture notes, 42 concept notes, 24 problem-set coaching notes (hint ladders only), 8 study hubs (Course Map with canvas, Complexity Class Zoo, Reduction Atlas, Proof Techniques, Lab Hub, Misconception Catalog, Midterm Review, Final Review), research pack.
- Visuals: 41 SVG infographics, about half animated; 95 Mermaid diagrams validated with mermaid.parse.
- Labs: 13 browser labs with pure engines and Node tests (125 checks).
- Quality: fresh-eyes cross-review of every lecture (98 fixes); academic-integrity review against the Stevens Graduate Student Code of Academic Integrity; 36-case offline eval suite.

## 0.1.0 - 2026-12-09

- Initial Algorithmic Complexity Brain scaffold generated by Brainstein 3.0.1.
