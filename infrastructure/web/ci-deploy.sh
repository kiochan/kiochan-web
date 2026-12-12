#!/usr/bin/env bash
set -Eeuo pipefail
umask 077

revision=${1:?Provide a full commit SHA}
[[ $revision =~ ^[a-f0-9]{40}$ && $2 =~ ^sha256:[a-f0-9]{64}$ && $3 =~ ^sha256:[a-f0-9]{64}$ ]]
stage=$(dirname "$0")
cd /opt/kiochan-web
exec 8>.transfer.lock
flock -n 8 || { echo 'A release is already being transferred.'; exit 1; }

export KIOCHAN_WEB_IMAGE="kiochan-web:sha-$revision"
export KIOCHAN_MIGRATION_IMAGE="kiochan-web:migrate-$revision"
docker load
[[ $(docker image inspect -f '{{.Id}}' "$KIOCHAN_WEB_IMAGE") == "$2" ]]
[[ $(docker image inspect -f '{{.Id}}' "$KIOCHAN_MIGRATION_IMAGE") == "$3" ]]

install -m 644 "$stage/compose.yaml" .
install -m 755 "$stage/deploy.sh" .
install -d -m 755 releases releases-data
install -m 755 "$stage"/{publish.py,receive.py,setup.py} releases/
install -m 644 "$stage"/*.pub releases/
python3 releases/setup.py --key "$PWD/releases/photoshop-panel-tools.pub" --repository kiochan/photoshop-panel-tools
python3 releases/setup.py --key "$PWD/releases/kio-color-picker.pub" --repository kiochan/kio-color-picker-photoshop
python3 releases/setup.py --key "$PWD/releases/run-actions.pub" --repository kiochan/photoshop-run-actions

bash ./deploy.sh
