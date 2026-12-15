#!/usr/bin/env bash
# Manage feature worktrees. See docs/workflow.md and docs/adr/0007-*.
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
WT_BASE="$(dirname "$ROOT")/$(basename "$ROOT")-worktrees"
cmd="${1:-}"; id="${2:-}"

usage() { echo "usage: $0 {new|merge|remove|list} [change-id]"; exit 1; }

case "$cmd" in
  new)
    [ -n "$id" ] || usage
    mkdir -p "$WT_BASE"
    git -C "$ROOT" worktree add -b "feature/$id" "$WT_BASE/$id" main
    echo "Worktree ready: $WT_BASE/$id (branch feature/$id)"
    ;;
  merge)
    [ -n "$id" ] || usage
    cd "$ROOT"
    [ "$(git branch --show-current)" = "main" ] || { echo "run from main checkout"; exit 1; }
    git merge --no-ff --no-edit "feature/$id"
    if ! npm run check; then
      echo "Checks failed on merge result; reverting merge."
      git reset --hard ORIG_HEAD
      exit 1
    fi
    if [ -d "openspec/changes/$id" ]; then
      OPENSPEC_TELEMETRY=0 npx openspec archive "$id" -y
      git add -A openspec
      git commit -m "chore(openspec): archive $id"
    fi
    git push origin main
    git push origin --delete "feature/$id" 2>/dev/null || true
    git worktree remove "$WT_BASE/$id" --force || true
    git branch -d "feature/$id"
    ;;
  remove)
    [ -n "$id" ] || usage
    git -C "$ROOT" worktree remove "$WT_BASE/$id" --force
    ;;
  list) git -C "$ROOT" worktree list ;;
  *) usage ;;
esac
