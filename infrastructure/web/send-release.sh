#!/usr/bin/env bash
# Called only after verify-release.sh in the same checkout and Docker daemon.
set -euo pipefail

revision=${1:?Provide a release commit}
record=${2:?Provide the verification record}
key=${3:?Provide a dedicated deployment key file}
[[ $revision =~ ^[0-9a-f]{40}$ && -f $key ]]
[[ ${PROD_HOST:?Set the pinned deployment host} =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ ]]
mapfile -t verified < "$record"
[[ ${#verified[@]} == 3 && ${verified[0]} == "$revision" ]]
[[ ${verified[1]} =~ ^sha256:[a-f0-9]{64}$ && ${verified[2]} =~ ^sha256:[a-f0-9]{64}$ ]]
web="kiochan-web:sha-$revision"
migrate="kiochan-web:migrate-$revision"
[[ $(docker image inspect -f '{{.Id}}' "$web") == "${verified[1]}" ]]
[[ $(docker image inspect -f '{{.Id}}' "$migrate") == "${verified[2]}" ]]
web_hash=$(bash infrastructure/web/ci-deploy.sh --fingerprint "${verified[1]}")
migrate_hash=$(bash infrastructure/web/ci-deploy.sh --fingerprint "${verified[2]}")
[[ $web_hash =~ ^sha256:[a-f0-9]{64}$ && $migrate_hash =~ ^sha256:[a-f0-9]{64}$ ]]

options=(-F /dev/null -i "$key" -o ConnectTimeout=20 -o GlobalKnownHostsFile=/dev/null -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes
         -o "UserKnownHostsFile=$PWD/infrastructure/web/known_hosts")
target="deploy@$PROD_HOST"
remote=(ssh -T "${options[@]}" "$target")
stage=$("${remote[@]}" 'mktemp -d /opt/kiochan-web/.incoming.XXXXXXXX')
[[ $stage =~ ^/opt/kiochan-web/\.incoming\.[A-Za-z0-9]{8}$ ]]
trap '"${remote[@]}" "rm -rf -- $stage" || true' EXIT

scp "${options[@]}" \
  infrastructure/web/{compose.yaml,deploy.sh,ci-deploy.sh} \
  infrastructure/releases/{publish.py,receive.py,setup.py} \
  infrastructure/releases/publishers/{photoshop-panel-tools,kio-color-picker,run-actions}.pub \
  "$target:$stage/"
docker save "$web" "$migrate" | gzip -1 | "${remote[@]}" \
  "bash $stage/ci-deploy.sh $revision $web_hash $migrate_hash"

BASE_URL=https://kiochan.one EXPECT_DATABASE=connected node scripts/smoke-test.mjs
