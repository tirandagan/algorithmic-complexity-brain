#!/usr/bin/env python3
from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path


REPO = Path(__file__).resolve().parent.parent
PY = sys.executable
DEFAULT_DEMO_DATE = "2026-05-16"


def run(args: list[str], *, env: dict[str, str]) -> None:
    subprocess.run([PY, *args], cwd=REPO, env=env, check=True)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Rebuild the deterministic demo vault in examples/sample-vault from tests/fixtures. "
        "The folder is generated output: it is deleted and rebuilt on every run."
    )
    parser.add_argument(
        "--reference-date",
        default=os.environ.get("BRAINSTEIN_DATE_OVERRIDE") or DEFAULT_DEMO_DATE,
        help="ISO date pinned for deterministic rebuilds (default: BRAINSTEIN_DATE_OVERRIDE or 2026-05-16)",
    )
    args = parser.parse_args(argv)
    env = {**os.environ, "BRAINSTEIN_DATE_OVERRIDE": args.reference_date}
    demo_parent = REPO / "examples"
    demo = demo_parent / "sample-vault"
    if demo.exists():
        shutil.rmtree(demo)
    run(["scripts/scaffold_vault.py", "--client", "sample-vault", "--client-name", "Sample Client", "--owner", "Tiran Dagan", "--out-dir", str(demo_parent)], env=env)
    run(["scripts/ingest_source.py", "--vault", str(demo), "--file", "tests/fixtures/sample-source.md", "--source-type", "fixture"], env=env)
    run(["scripts/synthesize_brain.py", "--vault", str(demo)], env=env)
    run(["scripts/generate_vault_visuals.py", "--vault", str(demo)], env=env)
    run(["scripts/render_brain_report.py", "--vault", str(demo), "--html-only"], env=env)
    run(["scripts/lint_vault.py", "--vault", str(demo)], env=env)
    print(demo)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
