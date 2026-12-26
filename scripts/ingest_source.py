#!/usr/bin/env python3
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import sys
from datetime import date
from pathlib import Path


MAX_BYTES = 10 * 1024 * 1024


def _today() -> str:
    return os.environ.get("BRAINSTEIN_DATE_OVERRIDE") or date.today().isoformat()


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Ingest one raw source into a brain vault.")
    parser.add_argument("--vault", required=True)
    parser.add_argument("--file", required=True)
    parser.add_argument("--source-type", default="manual")
    args = parser.parse_args(argv)
    vault = Path(args.vault).expanduser().resolve()
    source = Path(args.file).expanduser().resolve()
    if not (vault / "CODEX.md").exists():
        print(f"ERROR: not a brain vault: {vault}", file=sys.stderr)
        return 2
    if not source.is_file():
        print(f"ERROR: source file not found: {source}", file=sys.stderr)
        return 2
    if source.stat().st_size > MAX_BYTES:
        print(f"ERROR: source file too large: {source}", file=sys.stderr)
        return 2
    raw_dir = vault / ".raw" / "sources"
    raw_dir.mkdir(parents=True, exist_ok=True)
    source_digest = sha256_file(source)
    existing = manifest_path_for_digest(vault, source_digest)
    if existing:
        print(json.dumps({"already_ingested": existing, "sha256": source_digest}, indent=2))
        return 0
    target = collision_safe_path(raw_dir, source.name, source_digest)
    shutil.copy2(source, target)
    digest = sha256_file(target)
    update_manifest(vault, target.relative_to(vault).as_posix(), digest, args.source_type)
    source_note = collision_safe_path(vault / "wiki" / "sources", f"{safe_title(source.stem)}.md", digest)
    source_note.parent.mkdir(parents=True, exist_ok=True)
    source_note.write_text(f"""---
type: "source"
title: {json.dumps(source.stem, ensure_ascii=False)}
domain: "Theory of computation and computational complexity at the PhD core-course level, following Stevens CS 601 Algorithmic Complexity (Fall 2026, instructor Sandeep Bhatt) and Michael Sipser's Introduction to the Theory of Computation (3rd edition): finite automata, nondeterminism, regular expressions and Kleene's theorem, the pumping lemma and DFA minimization; context-free grammars, Chomsky normal form, pushdown automata, the CFG-PDA equivalence and the CFL pumping lemma; Turing machines and their variants, the Church-Turing thesis, recognizable versus decidable languages, diagonalization and the halting problem; undecidability by reduction, mapping reducibility, Rice's theorem, the recursion theorem, the computation-history method, linear bounded automata and the Post Correspondence Problem; time complexity, P, NP, the Cook-Levin theorem and NP-completeness reductions; approximation algorithms for NP-hard optimization problems; space complexity, Savitch's theorem, PSPACE-completeness, TQBF, formula games and generalized geography; and log space, NL-completeness, NL = coNL, the space and time hierarchy theorems, BPP and interactive proofs; taught through story-driven notes, illustrations, animated infographics, visual concept maps and interactive labs, grounded in Sipser and the original primary-source papers"
status: "active"
created: "{_today()}"
updated: "{_today()}"
tags:
  - "domain/theory-of-computation-and-computational-complexity-at-the-phd-co"
  - "type/source"
  - "confidence/practitioner"
confidence: "practitioner"
related:
  - "[[Source Manifest Guide]]"
  - "[[wiki/sources/_index|Sources Hub]]"
  - "[[Source Intake Workflow]]"
source_urls: []
sources:
  - "{target.relative_to(vault).as_posix()}"
---

# {source.stem}

## Source

- Path: `{target.relative_to(vault).as_posix()}`
- Hash: `{digest}`
- Retrieved: {_today()}
- Type: {args.source_type}

## Compiled Truth

Summarize this source without copying it wholesale.

Related: [[Source Manifest Guide]] | [[wiki/sources/_index|Sources Hub]]
""", encoding="utf-8")
    append_log(vault, f"Ingested source [[{source_note.stem}]] from `{target.relative_to(vault).as_posix()}`.")
    print(json.dumps({"copied": str(target), "sha256": digest}, indent=2))
    return 0


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def collision_safe_path(directory: Path, filename: str, digest: str) -> Path:
    safe_name = safe_filename(filename)
    candidate = directory / safe_name
    if not candidate.exists():
        return candidate
    stem = candidate.stem or "source"
    suffix = candidate.suffix
    digest_name = directory / f"{stem}-{digest[:12]}{suffix}"
    if not digest_name.exists():
        return digest_name
    counter = 2
    while True:
        numbered = directory / f"{stem}-{digest[:12]}-{counter}{suffix}"
        if not numbered.exists():
            return numbered
        counter += 1


def safe_filename(value: str) -> str:
    # Keep letters in any script; drop characters that break paths or Obsidian links.
    name = Path(value).name
    cleaned = re.sub(r"[^\w. -]+", "", name).strip()
    stem, suffix = Path(cleaned).stem.strip(" ."), Path(cleaned).suffix
    return (stem[:110] or "source") + suffix


def update_manifest(vault: Path, rel: str, digest: str, source_type: str) -> None:
    path = vault / ".raw" / ".manifest.json"
    data = {"sources": []}
    if path.exists():
        data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise SystemExit(f"ERROR: raw manifest must be an object: {path}")
    sources = data.setdefault("sources", [])
    if not isinstance(sources, list):
        raise SystemExit(f"ERROR: raw manifest sources must be a list: {path}")
    data.setdefault("sources", []).append({
        "path": rel,
        "sha256": digest,
        "retrieved": _today(),
        "source_type": source_type,
    })
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    path.chmod(0o600)


def safe_title(value: str) -> str:
    cleaned = re.sub(r"[^\w -]+", "", value).strip() or "Source"
    return cleaned[:90]


def manifest_path_for_digest(vault: Path, digest: str) -> str | None:
    """Path of a source already captured with this content, so ingesting twice changes nothing."""
    path = vault / ".raw" / ".manifest.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    for entry in data.get("sources", []) if isinstance(data, dict) else []:
        if isinstance(entry, dict) and entry.get("sha256") == digest and (vault / str(entry.get("path", ""))).is_file():
            return str(entry["path"])
    return None


def append_log(vault: Path, message: str) -> None:
    log = vault / "wiki" / "log.md"
    if log.exists():
        text = log.read_text(encoding="utf-8").rstrip() + f"\n- {_today()} - {message}\n"
        log.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    raise SystemExit(main())
