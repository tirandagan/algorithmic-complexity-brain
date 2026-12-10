#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'USAGE'
Usage: ./install.sh [--target claude|codex|agents|gemini|openclaw|portable|custom|all] [--path DIR]

Installs the Algorithmic Complexity Brain skill surface.
Default target: claude (~/.claude/skills/algorithmic-complexity-brain).
Use --target custom --path <agent-skill-root> for Hermes or another runtime
when its official skill root is known.
Set ALGORITHMIC_COMPLEXITY_BRAIN_INSTALL_HOME to test against a temporary home directory.
USAGE
}

target="claude"
custom_path=""
while [ "$#" -gt 0 ]; do
  case "$1" in
    --target) target="${2:?}"; shift 2 ;;
    --path) custom_path="${2:?}"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "ERROR: unknown argument: $1" >&2; usage >&2; exit 2 ;;
  esac
done

case "${target}" in codex|claude|agents|gemini|openclaw|portable|custom|all) ;; *) echo "ERROR: invalid target" >&2; exit 2 ;; esac
if [ "${target}" = "custom" ] && [ -z "${custom_path}" ]; then
  echo "ERROR: --target custom requires --path" >&2
  exit 2
fi

source_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
base_home="${ALGORITHMIC_COMPLEXITY_BRAIN_INSTALL_HOME:-${HOME}}"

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

copy_tree() {
  local src="$1" dest="$2"
  mkdir -p "${dest}"
  (cd "${src}" && find . -type f ! -path '*/__pycache__/*' ! -name '*.pyc' -print0 | while IFS= read -r -d '' file; do
    mkdir -p "${dest}/$(dirname "${file}")"
    cp "${file}" "${dest}/${file}"
  done)
}

install_one() {
  local dest="$1"
  if [ -L "${dest}" ]; then
    echo "ERROR: refusing to overwrite symlink at ${dest}" >&2
    exit 1
  fi
  if [ -e "${dest}" ] && [ ! -f "${dest}/.brainstein-install" ]; then
    echo "ERROR: refusing to overwrite non-algorithmic-complexity-brain directory at ${dest} (missing .brainstein-install)" >&2
    exit 1
  fi
  rm -rf "${dest}"
  mkdir -p "${dest}"
  for file in SKILL.md AGENTS.md CLAUDE.md GEMINI.md README.md LICENSE CHANGELOG.md RELEASE_CHECKLIST.md PUBLISHING_NOTICE.md; do
    if [ -f "${source_dir}/${file}" ]; then
      cp "${source_dir}/${file}" "${dest}/${file}"
    fi
  done
  if [ -d "${source_dir}/agents" ]; then
    copy_tree "${source_dir}/agents" "${dest}/agents"
  fi
  copy_tree "${source_dir}/scripts" "${dest}/scripts"
  copy_tree "${source_dir}/assets/template-brain" "${dest}/assets/template-brain"
  copy_tree "${source_dir}/references" "${dest}/references"
  copy_tree "${source_dir}/docs" "${dest}/docs"
  printf '%s
' "algorithmic-complexity-brain" > "${dest}/.brainstein-install"
  chmod -R go-rwx "${dest}"
  printf '%s installed to %s
' 'Algorithmic Complexity Brain' "${dest}"
}

if [ "${target}" = "all" ]; then
  for name in claude codex gemini openclaw portable; do
    install_one "$(target_dir "${name}")"
  done
else
  install_one "$(target_dir "${target}")"
fi
