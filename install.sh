#!/usr/bin/env bash
# User Sim Test installer
#
#   ./install.sh              install for every project (~/.claude/skills)
#   ./install.sh --project    install into the current folder's project (./.claude/skills)
#   ./install.sh --project /path/to/project
#
# Copies the user-sim-test skill and keeps a backup of any older copy.
# Works with macOS bash 3.2.
set -eu

here="$(cd "$(dirname "$0")" && pwd)"
target="$HOME/.claude/skills"
if [ "${1:-}" = "--project" ]; then
  target="${2:-$PWD}/.claude/skills"
fi

command -v curl >/dev/null 2>&1 || { echo "curl is required"; exit 1; }

mkdir -p "$target"
if [ -e "$target/user-sim-test" ]; then
  backup="$(dirname "$target")/skills-backup/$(date +%Y%m%d-%H%M%S)"
  mkdir -p "$backup"
  mv "$target/user-sim-test" "$backup/user-sim-test"
  echo "  kept your old user-sim-test in $backup"
fi

cp -R "$here/skills/user-sim-test" "$target/user-sim-test"
chmod +x "$target/user-sim-test/scripts/probe.sh"

echo ""
echo "● User Sim Test installed → $target/user-sim-test"
echo "  Start a new Claude Code session and type:  /user-sim-test <url>"
echo ""
