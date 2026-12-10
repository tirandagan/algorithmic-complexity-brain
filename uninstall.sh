#!/usr/bin/env bash
set -euo pipefail

target="claude"
custom_path=""
while [ "$#" -gt 0 ]; do
  case "$1" in
    --target) target="${2:?}"; shift 2 ;;
    --path) custom_path="${2:?}"; shift 2 ;;
    -h|--help) echo "Usage: ./uninstall.sh [--target claude|codex|agents|gemini|openclaw|portable|custom|all] [--path DIR] (default: claude)"; exit 0 ;;
    *) echo "ERROR: unknown argument: $1" >&2; exit 2 ;;
  esac
done

case "${target}" in codex|claude|agents|gemini|openclaw|portable|custom|all) ;; *) echo "ERROR: invalid target" >&2; exit 2 ;; esac
if [ "${target}" = "custom" ] && [ -z "${custom_path}" ]; then
  echo "ERROR: --target custom requires --path" >&2
  exit 2
fi
base_home="${ALGORITHMIC_COMPLEXITY_BRAIN_INSTALL_HOME:-${HOME}}"

find_python() {
  local candidate
  if [ -n "${PYTHON_BIN:-}" ]; then
    echo "${PYTHON_BIN}"
    return 0
  fi
  for candidate in python3 python; do
    if command -v "${candidate}" >/dev/null 2>&1; then
      echo "${candidate}"
      return 0
    fi
  done
  echo "ERROR: no python3 interpreter on PATH; set PYTHON_BIN" >&2
  return 1
}

target_dir() {
  case "$1" in
    codex) echo "${base_home}/.agents/skills/algorithmic-complexity-brain" ;;
    claude) echo "${base_home}/.claude/skills/algorithmic-complexity-brain" ;;
    agents) echo "${base_home}/.agents/skills/algorithmic-complexity-brain" ;;
    gemini) echo "${base_home}/.gemini/skills/algorithmic-complexity-brain" ;;
    openclaw) echo "${base_home}/.openclaw/skills/algorithmic-complexity-brain" ;;
    portable) echo "${base_home}/.agent-skills/algorithmic-complexity-brain" ;;
    custom) echo "${custom_path%/}/algorithmic-complexity-brain" ;;
  esac
}

remove_one() {
  local dir="$1"
  if [ -L "${dir}" ]; then
    echo "ERROR: refusing to remove symlink at ${dir}" >&2
    exit 1
  fi
  if [ -d "${dir}" ]; then
    if [ ! -f "${dir}/.brainstein-install" ]; then
      echo "ERROR: refusing to remove non-algorithmic-complexity-brain directory at ${dir} (missing .brainstein-install)" >&2
      exit 1
    fi
    rm -rf "${dir}"
    echo "Removed ${dir}"
  else
    printf '%s is not installed at %s
' 'Algorithmic Complexity Brain' "${dir}"
  fi
}

clean_legacy_gemini() {
  local dir="${base_home}/.gemini/algorithmic-complexity-brain"
  local loader="${base_home}/.gemini/GEMINI.md"
  if [ -L "${dir}" ]; then
    echo "ERROR: refusing to remove symlink at ${dir}" >&2
    exit 1
  fi
  if [ -d "${dir}" ] && [ -f "${dir}/.brainstein-install" ]; then
    rm -rf "${dir}"
    echo "Removed legacy ${dir}"
  fi
  if [ -f "${loader}" ]; then
    local python_bin
    python_bin="$(find_python)"
    "${python_bin}" - "${loader}" <<'PY'
from __future__ import annotations

import re
import sys
from pathlib import Path

path = Path(sys.argv[1])
if path.is_symlink() or not path.is_file():
    raise SystemExit(0)
start = "<!-- algorithmic-complexity-brain-install:start -->"
end = "<!-- algorithmic-complexity-brain-install:end -->"
text = path.read_text(encoding="utf-8")
if start not in text or end not in text:
    raise SystemExit(0)
pattern = f"\n*{re.escape(start)}.*?{re.escape(end)}\n*"
new_text, count = re.subn(pattern, "\n", text, flags=re.S)
if count == 0:
    raise SystemExit(0)
cleaned = new_text.strip()
if cleaned:
    path.write_text(cleaned + "\n", encoding="utf-8")
else:
    path.unlink()
PY
  fi
}

if [ "${target}" = "all" ]; then
  for name in claude codex gemini openclaw portable; do
    remove_one "$(target_dir "${name}")"
  done
  remove_one "${base_home}/.codex/skills/algorithmic-complexity-brain"
  clean_legacy_gemini
elif [ "${target}" = "codex" ]; then
  remove_one "$(target_dir codex)"
  remove_one "${base_home}/.codex/skills/algorithmic-complexity-brain"
elif [ "${target}" = "gemini" ]; then
  remove_one "$(target_dir gemini)"
  clean_legacy_gemini
else
  remove_one "$(target_dir "${target}")"
fi
