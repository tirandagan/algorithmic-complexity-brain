#!/usr/bin/env python3
"""Standalone zero-dependency deterministic release packager.

Imported by root ``scripts/package_release.py`` and copied verbatim into
generated brains as ``scripts/package_release.py``. Stamps fixed ZipInfo
timestamps and normalized permissions so identical trees produce byte-identical
ZIP archives across runs and hosts.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import stat
import subprocess
import sys
import zipfile
from datetime import datetime, timezone
from pathlib import Path


FIXED_ZIP_TIME = (2026, 1, 1, 0, 0, 0)
TEXT_SUFFIXES = {
    ".base", ".canvas", ".cfg", ".cjs", ".conf", ".css", ".csv", ".env",
    ".graphql", ".html", ".ini", ".js", ".json", ".jsx", ".md", ".mjs",
    ".py", ".sh", ".sql", ".svg", ".toml", ".ts", ".tsx", ".txt", ".xml",
    ".yaml", ".yml",
}
SKIP_PARTS = {".git", ".pytest_cache", ".mypy_cache", ".ruff_cache", ".venv", "__pycache__", "build", "dist", "venv"}
# Ephemeral local IDE / OS / Obsidian workspace files skipped cleanly during
# source collection, while still rejected if smuggled into a release ZIP.
EPHEMERAL_SKIP_NAMES = {
    ".brainstein-upgrade.json",
    ".DS_Store",
    "Thumbs.db",
    ".directory",
    "workspace.json",
    "workspace-mobile.json",
}
SKIP_SUFFIXES = {".pyc", ".pyo", ".log"}
FORBIDDEN_ENTRY_NAMES = {".env", ".env.local", ".env.production", ".DS_Store", "Thumbs.db", "workspace.json", "workspace-mobile.json"}
HARD_FORBIDDEN_SOURCE_NAMES = {".env", ".env.local", ".env.production"}
MAX_SCAN_BYTES = 25 * 1024 * 1024
FORBIDDEN_TEXT_PATTERNS = {
    # Exclude the three-dot documentation placeholder only; catch all real home paths.
    "local home path": re.compile(rb"/home/(?!\.\.\.)[A-Za-z0-9_.-]+"),
    "local macOS home path": re.compile(rb"/Users/(?!\.\.\.|Shared\b)[A-Za-z0-9_.-]+"),
    "local Windows home path": re.compile(rb"[A-Za-z]:\\\\?Users\\\\?(?!\.\.\.|Public\b)[A-Za-z0-9_.-]+"),
    "private key": re.compile(rb"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    "openai api key": re.compile(rb"sk-[A-Za-z0-9_-]{20,}"),
    "anthropic api key": re.compile(rb"sk-ant-[A-Za-z0-9_-]{20,}"),
    "github token": re.compile(rb"(ghp|github_pat)_[A-Za-z0-9_]{20,}"),
    "aws key": re.compile(rb"AKIA[0-9A-Z]{16}"),
    "google api key": re.compile(rb"AIza[0-9A-Za-z_-]{20,}"),
    "bearer literal": re.compile(rb"Bearer\s+[A-Za-z0-9._-]{24,}"),
}


def detect_slug(repo: Path) -> str:
    pyproject = repo / "pyproject.toml"
    if pyproject.is_file():
        m = re.search(r'(?m)^name\s*=\s*"([^"]+)"', pyproject.read_text(encoding="utf-8", errors="replace"))
        if m:
            return m.group(1).strip()
    specs = repo / "specs"
    if specs.is_dir():
        for path in sorted(specs.glob("*.yaml")):
            m = re.search(r'(?m)^slug\s*:\s*["\']?([A-Za-z0-9_-]+)["\']?', path.read_text(encoding="utf-8", errors="replace"))
            if m:
                return m.group(1).strip()
    return repo.name


def normalize_version(value: str) -> str:
    version = value.strip().removeprefix("v")
    if not re.fullmatch(r"\d+\.\d+\.\d+", version):
        raise SystemExit("ERROR: --version must look like 0.1.0")
    return version


def should_skip(path: Path) -> bool:
    if path.name in EPHEMERAL_SKIP_NAMES:
        return True
    if set(path.parts) & SKIP_PARTS:
        return True
    if any(part.endswith(".egg-info") for part in path.parts):
        return True
    return path.suffix in SKIP_SUFFIXES


def reject_forbidden_entry(path: Path, *, source_scan: bool = False) -> None:
    forbidden = HARD_FORBIDDEN_SOURCE_NAMES if source_scan else FORBIDDEN_ENTRY_NAMES
    if path.name in forbidden:
        raise SystemExit(f"ERROR: forbidden release entry: {path.as_posix()}")
    if path.is_absolute() or ".." in path.parts:
        raise SystemExit(f"ERROR: unsafe release entry: {path.as_posix()}")


def iter_tree(root: Path) -> list[Path]:
    files: list[Path] = []
    for path in root.rglob("*"):
        rel = path.relative_to(root)
        if should_skip(rel):
            continue
        reject_forbidden_entry(rel, source_scan=True)
        if path.is_symlink():
            raise SystemExit(f"ERROR: symlink not allowed: {rel.as_posix()}")
        if path.is_file():
            files.append(path)
    return sorted(files)


def reject_dirty_tracked_files(repo: Path, *, exclude_dir: Path | None = None) -> None:
    dirty: set[str] = set()
    for args in (["git", "diff", "--name-only", "-z"], ["git", "diff", "--name-only", "-z", "--cached"]):
        proc = subprocess.run(args, cwd=repo, capture_output=True, check=False)
        if proc.returncode != 0:
            raise SystemExit(proc.stderr.decode("utf-8", "replace"))
        dirty.update(raw.decode("utf-8", "replace") for raw in proc.stdout.split(b"\0") if raw)
    blocked = sorted(
        path for path in dirty
        if not should_skip(Path(path))
        and not (exclude_dir is not None and (repo / path).resolve().is_relative_to(exclude_dir))
    )
    if blocked:
        raise SystemExit("ERROR: dirty tracked files would make release non-reproducible: " + ", ".join(blocked[:10]))


def reject_untracked_files(repo: Path, *, exclude_dir: Path | None = None) -> None:
    proc = subprocess.run(["git", "ls-files", "-z", "--others", "--exclude-standard"], cwd=repo, capture_output=True, check=False)
    if proc.returncode != 0:
        raise SystemExit(proc.stderr.decode("utf-8", "replace"))
    untracked = sorted(raw.decode("utf-8", "replace") for raw in proc.stdout.split(b"\0") if raw)
    blocked = sorted(
        path for path in untracked
        if not should_skip(Path(path))
        and not (exclude_dir is not None and (repo / path).resolve().is_relative_to(exclude_dir))
    )
    if blocked:
        raise SystemExit("ERROR: untracked files would make release non-reproducible: " + ", ".join(blocked[:10]))


def source_files(repo: Path, *, exclude_dir: Path | None = None) -> list[Path]:
    if not (repo / ".git").exists():
        return [
            p for p in iter_tree(repo)
            if exclude_dir is None or not p.resolve().is_relative_to(exclude_dir)
        ]
    reject_dirty_tracked_files(repo, exclude_dir=exclude_dir)
    reject_untracked_files(repo, exclude_dir=exclude_dir)
    proc = subprocess.run(["git", "ls-files", "-z", "--cached"], cwd=repo, capture_output=True, check=False)
    if proc.returncode != 0:
        raise SystemExit(proc.stderr.decode("utf-8", "replace"))
    files: list[Path] = []
    for raw in proc.stdout.split(b"\0"):
        if not raw:
            continue
        rel = Path(raw.decode("utf-8", "replace"))
        if should_skip(rel):
            continue
        reject_forbidden_entry(rel)
        path = repo / rel
        if exclude_dir is not None and path.resolve().is_relative_to(exclude_dir):
            continue
        if path.is_symlink():
            raise SystemExit(f"ERROR: symlink not allowed: {rel.as_posix()}")
        if path.is_file():
            files.append(path)
    return sorted(files)


def scan_bytes(data: bytes, label: str, suffix: str) -> None:
    if suffix and suffix.lower() not in TEXT_SUFFIXES:
        return
    if b"\x00" in data[:8192]:
        return
    for name, pattern in FORBIDDEN_TEXT_PATTERNS.items():
        if pattern.search(data):
            raise SystemExit(f"ERROR: {name} found in {label}")


def scan_file(path: Path, label: str) -> None:
    size = path.stat().st_size
    if size > MAX_SCAN_BYTES:
        raise SystemExit(f"ERROR: file too large for release scan: {label}")
    scan_bytes(path.read_bytes(), label, path.suffix)


def scan_source_tree(repo: Path) -> None:
    for path in source_files(repo):
        scan_file(path, path.relative_to(repo).as_posix())


def _write_deterministic(zf: zipfile.ZipFile, src: Path, arcname: str) -> None:
    info = zipfile.ZipInfo(filename=arcname, date_time=FIXED_ZIP_TIME)
    info.compress_type = zipfile.ZIP_DEFLATED
    is_exec = src.suffix == ".sh" or bool(src.stat().st_mode & stat.S_IXUSR)
    mode = 0o100755 if is_exec else 0o100644
    info.external_attr = (mode & 0xFFFF) << 16
    zf.writestr(info, src.read_bytes())


def build_zip(out: Path, source: Path, root_name: str, *, files: list[Path] | None = None) -> dict[str, object]:
    entries = 0
    selected = sorted(files) if files is not None else iter_tree(source)
    with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for path in selected:
            rel = path.relative_to(source)
            _write_deterministic(zf, path, (Path(root_name) / rel).as_posix())
            entries += 1
    return {"path": out, "entries": entries}


def build_source_zip(
    repo: Path,
    out: Path,
    slug: str,
    version: str,
    *,
    files: list[Path] | None = None,
) -> dict[str, object]:
    entries = 0
    all_files = files if files is not None else source_files(repo)
    selected = [path for path in all_files if not path.resolve().is_relative_to(out.parent.resolve())]
    with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for path in selected:
            rel = path.relative_to(repo)
            _write_deterministic(zf, path, (Path(f"{slug}-v{version}") / rel).as_posix())
            entries += 1
    return {"path": out, "entries": entries}


def validate_zip(path: Path) -> None:
    with zipfile.ZipFile(path) as zf:
        names = zf.namelist()
        if not names:
            raise SystemExit(f"ERROR: empty artifact: {path.name}")
        for name in names:
            rel = Path(name)
            for part in rel.parts:
                reject_forbidden_entry(Path(part))
            if should_skip(rel) or any(part in SKIP_PARTS for part in rel.parts):
                raise SystemExit(f"ERROR: forbidden zip entry in {path.name}: {name}")
            mode = zf.getinfo(name).external_attr >> 16
            if stat.S_ISLNK(mode):
                raise SystemExit(f"ERROR: symlink entry in {path.name}: {name}")
            scan_bytes(zf.read(name), f"{path.name}:{name}", rel.suffix)


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def write_sha256s(path: Path, artifacts: list[Path]) -> None:
    path.write_text("\n".join(f"{sha256_file(artifact)}  {artifact.name}" for artifact in artifacts) + "\n", encoding="utf-8")


def validate_sha256s(path: Path) -> None:
    for line in path.read_text(encoding="utf-8").splitlines():
        expected, filename = line.split("  ", 1)
        actual = sha256_file(path.parent / filename)
        if expected != actual:
            raise SystemExit(f"ERROR: checksum mismatch for {filename}")


def git_commit(repo: Path) -> str | None:
    if not (repo / ".git").exists():
        return None
    proc = subprocess.run(["git", "rev-parse", "HEAD"], cwd=repo, capture_output=True, text=True, check=False)
    return proc.stdout.strip() if proc.returncode == 0 else None


def enforce_market_ready_gate(repo: Path) -> None:
    if os.environ.get("BRAINSTEIN_AUDIT_REFERENCE_DATE"):
        raise SystemExit(
            "ERROR: market-ready release blocked during historical audit replay; "
            "unset BRAINSTEIN_AUDIT_REFERENCE_DATE."
        )
    audit = repo / "scripts" / "audit_brain.py"
    if not audit.exists():
        raise SystemExit("ERROR: market-ready release blocked: missing scripts/audit_brain.py")
    cmd = [sys.executable, str(audit), "--require", "market-ready", "--json"]
    if (
        os.environ.get("BRAINSTEIN_IN_TEST_PIPELINE") != "1"
        and "--run-tests" in audit.read_text(encoding="utf-8", errors="replace")
    ):
        cmd.append("--run-tests")
    proc = subprocess.run(
        cmd,
        cwd=repo,
        text=True,
        capture_output=True,
        check=False,
    )
    if proc.returncode:
        detail = "\n".join(part for part in (proc.stdout.strip(), proc.stderr.strip()) if part)
        raise SystemExit("ERROR: market-ready release blocked by audit:\n" + detail)


def package_directory(
    repo: Path,
    *,
    version: str,
    dist_dir: str = "dist",
    release_type: str = "scaffold",
    source_only: bool = False,
) -> Path:
    repo = repo.expanduser().resolve()
    slug = detect_slug(repo)
    clean_version = normalize_version(version)
    dist = (repo / dist_dir).resolve()
    if dist == repo or not dist.is_relative_to(repo):
        raise SystemExit(f"ERROR: --dist-dir must be a folder inside the repo: {dist}")
    has_brain_vaults = (repo / "assets" / "template-brain").is_dir() and (repo / "examples" / "sample-vault").is_dir()
    if release_type == "market-ready" and (has_brain_vaults or (repo / "scripts" / "audit_brain.py").is_file()):
        enforce_market_ready_gate(repo)

    # Snapshot tracked/clean source files BEFORE creating dist_dir or writing ZIPs
    # so custom --dist-dir folders stay idempotent on repeat runs and gitignored
    # files inside vaults never leak into release ZIPs.
    tracked_files = source_files(repo, exclude_dir=dist)
    for path in tracked_files:
        scan_file(path, path.relative_to(repo).as_posix())

    dist.mkdir(parents=True, exist_ok=True)
    artifacts: list[dict[str, object]] = []
    if has_brain_vaults and not source_only:
        template_dir = (repo / "assets" / "template-brain").resolve()
        sample_dir = (repo / "examples" / "sample-vault").resolve()
        if (repo / ".git").exists():
            template_files = [p for p in tracked_files if p.resolve().is_relative_to(template_dir)]
            sample_files = [p for p in tracked_files if p.resolve().is_relative_to(sample_dir)]
        else:
            template_files = None
            sample_files = None
        artifacts.append(
            build_zip(dist / f"{slug}-template-v{clean_version}.zip", template_dir, f"{slug}-template", files=template_files)
        )
        artifacts.append(
            build_zip(dist / f"{slug}-sample-vault-v{clean_version}.zip", sample_dir, f"{slug}-sample-vault", files=sample_files)
        )
    artifacts.append(
        build_source_zip(repo, dist / f"{slug}-source-v{clean_version}.zip", slug, clean_version, files=tracked_files)
    )

    for artifact in artifacts:
        validate_zip(artifact["path"])  # type: ignore[arg-type]

    manifest = {
        "product": slug,
        "version": clean_version,
        "release_type": release_type,
        "generated_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat(),
        "git_commit": git_commit(repo),
        "artifacts": [
            {
                "file": a["path"].name,  # type: ignore[union-attr]
                "sha256": sha256_file(a["path"]),  # type: ignore[arg-type]
                "bytes": a["path"].stat().st_size,  # type: ignore[union-attr]
                "entries": a["entries"],
            }
            for a in artifacts
        ],
        "checks": [
            "tracked files clean",
            "untracked drift rejected",
            "source scan passed",
            "zip entry scan passed",
            "zip content secret scan passed",
            "zip content local-path scan passed",
            "deterministic zip metadata stamped",
            "checksums validated",
        ],
    }
    manifest_path = dist / "RELEASE_MANIFEST.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    sums = dist / "SHA256SUMS"
    write_sha256s(sums, [*(a["path"] for a in artifacts), manifest_path])  # type: ignore[misc]
    validate_sha256s(sums)
    return dist


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build verified, deterministic release ZIP artifacts.")
    parser.add_argument("--version", required=True)
    parser.add_argument("--dist-dir", default="dist")
    parser.add_argument("--release-type", default="scaffold", choices=["scaffold", "demo", "market-ready"])
    parser.add_argument("--source-only", action="store_true")
    args = parser.parse_args(argv)
    repo = Path(__file__).resolve().parent.parent
    dist = package_directory(
        repo,
        version=args.version,
        dist_dir=args.dist_dir,
        release_type=args.release_type,
        source_only=args.source_only,
    )
    print(f"Release package built in {dist}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
