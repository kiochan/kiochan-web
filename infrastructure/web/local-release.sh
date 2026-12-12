#!/usr/bin/env bash
# Emergency path for an approved prod commit when the hosted runner is unavailable.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
revision=${1:?Supply the approved 40-character prod commit}
key=$(realpath "${2:?Supply the path to the dedicated deployment key}")
[[ $revision =~ ^[a-f0-9]{40}$ && -f $key ]]
host=${PROD_HOST:?Supply the pinned production host}
unset PROD_SSH_KEY PROD_HOST
check_revision() {
  local prod dev
  prod=$(git rev-parse --verify refs/heads/prod 2>/dev/null || git rev-parse --verify refs/remotes/origin/prod)
  dev=$(git rev-parse --verify refs/heads/dev 2>/dev/null || git rev-parse --verify refs/remotes/origin/dev)
  if [[ $revision != "$prod" ]] || ! git merge-base --is-ancestor "$revision" "$dev"; then
    echo 'Only the approved prod tip from dev may be released.' >&2
    exit 1
  fi
}
check_revision
[[ -r $key && -s $key ]]
scratch=$(mktemp -d)
trap 'rm -rf -- "$scratch"' EXIT
mkdir "$scratch/source"
git archive "$revision" | tar -xf - -C "$scratch/source"
(
  cd "$scratch/source"
  bash infrastructure/web/verify-release.sh "$revision" "$scratch/images"
)
check_revision
cd "$scratch/source"
PROD_HOST="$host" bash infrastructure/web/send-release.sh "$revision" "$scratch/images" "$key"
