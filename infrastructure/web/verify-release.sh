#!/usr/bin/env bash
# Run from the repository root on a Linux build host, never on the production server.
set -euo pipefail
umask 022

revision=${1:?Provide the exact release commit}
record=${2:?Provide a new verification record path}
[[ $revision =~ ^[0-9a-f]{40}$ && ! -e $record ]]
[[ $(node -p 'process.versions.node.split(".")[0]') == 24 ]]
[[ "pnpm@$(pnpm --version)" == "$(node -p 'require("./package.json").packageManager')" ]]

pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
node --test scripts/localization.test.mjs scripts/terminal.test.mjs
node --test scripts/lab-engines.test.mjs scripts/image-palette.test.mjs scripts/lattice.test.mjs scripts/photo-mosaic.test.mjs scripts/photo-waterfall.test.mjs scripts/texture-array.test.mjs scripts/texture-array-export.test.mjs scripts/texture-array-psd.test.mjs
node --test scripts/releases.test.mjs
pnpm build

web="kiochan-web:sha-$revision"
migrate="kiochan-web:migrate-$revision"
docker build -t "$web" .
docker build --target migrator -t "$migrate" .
web_id=$(docker image inspect -f '{{.Id}}' "$web")
migrate_id=$(docker image inspect -f '{{.Id}}' "$migrate")

# Override every fixed resource in the development Compose file, including its host port.
test_dir=$(mktemp -d "${RUNNER_TEMP:-/tmp}/kiochan-release.XXXXXXXX")
name="kiochan-test-$(node -p 'crypto.randomUUID()')"
export RUNNER_TEMP="$test_dir"
export RELEASES_ROOT="$test_dir/kiochan-releases"
mkdir -m 755 "$RELEASES_ROOT"
export KIOCHAN_POSTGRES_ADMIN_PASSWORD=ci-admin-password
export KIOCHAN_WEB_DATABASE_PASSWORD=ci-web-password
cat > "$test_dir/isolated.yaml" <<YAML
services:
  postgres:
    container_name: $name-db
    ports: !reset []
volumes:
  data:
    name: $name-data
networks:
  data:
    name: $name-network
YAML
db=(docker compose --env-file /dev/null -p "$name" -f infrastructure/postgres/compose.yaml -f "$test_dir/isolated.yaml")
cleanup() {
  local status=$?
  trap - EXIT
  if (( status != 0 )); then
    docker logs "$name-web" 2>/dev/null || true
    docker logs "$name-db" 2>/dev/null || true
  fi
  docker rm -f "$name-web" >/dev/null 2>&1 || true
  "${db[@]}" down || true
  docker volume rm "$name-data" >/dev/null 2>&1 || true
  rm -rf -- "$test_dir"
  exit "$status"
}
"${db[@]}" config --format json | node -e '
  const name = process.argv[1];
  const config = JSON.parse(require("node:fs").readFileSync(0, "utf8"));
  const db = config.services.postgres;
  if (db.container_name !== name + "-db" || db.ports?.length ||
      config.networks.data.name !== name + "-network" || config.volumes.data.name !== name + "-data") {
    throw new Error("The integration database is not isolated");
  }
' "$name"
trap cleanup EXIT
"${db[@]}" up -d --wait
query() {
  docker exec -e PGPASSWORD=ci-web-password "$name-db" psql -h 127.0.0.1 -U kiochan_web -d kiochan_web -Atc "$1"
}
test "$(query 'SELECT NOT (rolsuper OR rolcreatedb OR rolcreaterole) FROM pg_roles WHERE rolname = current_user')" = t
url=postgresql://kiochan_web:ci-web-password@postgres:5432/kiochan_web
docker run --rm --network "$name-network" -e DATABASE_URL="$url" "$migrate_id"
test "$(query 'SELECT COUNT(*) FROM "_prisma_migrations" WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL')" -ge 1

docker run -d --name "$name-web" --network "$name-network" -p 127.0.0.1::3000 \
  --mount "type=bind,src=$RELEASES_ROOT,dst=/releases,readonly" -e DATABASE_URL="$url" "$web_id"
address=$(docker port "$name-web" 3000/tcp)
[[ $address =~ ^127\.0\.0\.1:[0-9]+$ ]]
export BASE_URL="http://$address"
EXPECT_DATABASE=connected node scripts/smoke-test.mjs
node scripts/releases-smoke.mjs

# Only successful tests can produce this record. No image bytes leave the Docker daemon here.
printf '%s\n' "$revision" "$web_id" "$migrate_id" > "$record"
