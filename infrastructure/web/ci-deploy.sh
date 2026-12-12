#!/usr/bin/env bash
set -Eeuo pipefail
umask 077

# Different Docker stores may identify the same image by its index or its config.
# Hash the ordered layer digests and the configuration used to run this platform.
image_fingerprint() {
  docker image inspect "$1" | python3 -c '
import hashlib, json, sys

image, = json.load(sys.stdin)
layers = image["RootFS"]["Layers"]
if not layers:
    sys.exit("Missing image layers")
fields = ("User", "WorkingDir", "Env", "Entrypoint", "Cmd", "ExposedPorts",
          "Volumes", "Healthcheck", "StopSignal", "Labels", "Shell", "OnBuild")
config = {key: image["Config"].get(key) or None for key in fields}
content = [image["Os"], image["Architecture"], layers, config]
payload = json.dumps(content, sort_keys=True, separators=(",", ":")).encode()
print("sha256:" + hashlib.sha256(payload).hexdigest())
'
}

if [[ ${1:-} == --fingerprint ]]; then
  image_fingerprint "${2:?Provide a local image}"
  exit 0
fi

revision=${1:?Provide a full commit SHA}
[[ $revision =~ ^[a-f0-9]{40}$ && $2 =~ ^sha256:[a-f0-9]{64}$ && $3 =~ ^sha256:[a-f0-9]{64}$ ]]
stage=$(dirname "$0")
cd /opt/kiochan-web
exec 8>.transfer.lock
flock -n 8 || { echo 'A release is already being transferred.'; exit 1; }

export KIOCHAN_WEB_IMAGE="kiochan-web:sha-$revision"
export KIOCHAN_MIGRATION_IMAGE="kiochan-web:migrate-$revision"
docker load || { echo 'Image import failed.' >&2; exit 1; }
[[ $(image_fingerprint "$KIOCHAN_WEB_IMAGE") == "$2" ]] ||
  { echo 'Website image content differs from the tested image.' >&2; exit 1; }
[[ $(image_fingerprint "$KIOCHAN_MIGRATION_IMAGE") == "$3" ]] ||
  { echo 'Migration image content differs from the tested image.' >&2; exit 1; }
echo 'Both imported images match the tested content.'

install -m 644 "$stage/compose.yaml" .
install -m 755 "$stage/deploy.sh" .
install -d -m 755 releases releases-data
install -m 755 "$stage"/{publish.py,receive.py,setup.py} releases/
install -m 644 "$stage"/*.pub releases/
python3 releases/setup.py --key "$PWD/releases/photoshop-panel-tools.pub" --repository kiochan/photoshop-panel-tools
python3 releases/setup.py --key "$PWD/releases/kio-color-picker.pub" --repository kiochan/kio-color-picker-photoshop
python3 releases/setup.py --key "$PWD/releases/run-actions.pub" --repository kiochan/photoshop-run-actions

bash ./deploy.sh </dev/null
