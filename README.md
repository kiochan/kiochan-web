# Kiochan

A personal website built with Next.js, React, TypeScript, Prisma, PostgreSQL, and Biome in a pnpm monorepo. It includes public projects, engineering notes, an about page, and working GitHub contact paths.

## Website content

`/lab` is the collection of runnable small projects, each at `/lab/<slug>` in its own workspace package. The website hosts routes and navigation; experiments own their controls and scoped styling. See [LAB.md](LAB.md) for adding experiments and integrating independently built applications.

The collection now also includes Liquid, Lattice, Breakout, Quick Snake, and a resource-free Cubism Workbench. All lab routes share the website navbar and responsive project sidebar. Each experiment has an independent package and README. Liquid uses a new lightweight particle approximation; Lattice supports SVG/PNG export with upstream attribution. The games expose their running engine source in static HTML. Cubism provides local manifest inspection and an injectable basic viewer adapter; rendering needs separately authorized SDK/model assets and is not enabled by default. Run `node --test scripts/lab-engines.test.mjs` for deterministic engine and file-format checks.

The home page introduces Kiochan and leads to `/projects`, `/notes`, `/about`, and `/contact`. The projects page features Panel Tools at `/projects/panel-tools`, with its public repository, release notes, and downloads on one page. Notes are currently paused: drafts remain in the content file, while navigation, home-page cards, public routes, and sitemap entries are removed. About summarizes skills demonstrated by linked public source files; forks are attributed. Edit typed content in `apps/web/src/content/site.ts`; route generation and the sitemap use the same content. Only verified public repositories are featured. Project artwork is illustrative, not a claim about a hosted demo.

Public pages work without a database, account, or third-party API request. Contact links lead to GitHub profiles or the relevant repository issue tracker. The release includes responsive navigation, persistent theme selection, keyboard focus styles, a skip link, metadata, a sitemap, and a recovery page for unknown URLs. See [SITE_PLAN.md](SITE_PLAN.md) for scope and editorial boundaries.

The language selector shows EN, 中, あ, or DE and opens English, 中文, 日本語, and Deutsch choices. Site interface and editorial translations live in `apps/web/src/content/site.ts`. English is the static HTML and metadata default; the client restores the browser-local `kiochan-language` choice after hydration, updates the document language, and preserves selection during navigation. Project names, code, experiment-owned controls, and publisher-supplied release content retain their original language. No cookies, database access, or additional routes are needed.

## Requirements

- Node.js 24
- pnpm 10.34.9 (declared in `package.json`)
- Docker with Compose v2 for PostgreSQL and container development

## Quick start

```sh
corepack enable
corepack prepare pnpm@10.34.9 --activate
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. The home page works without PostgreSQL.

## Workspace

```text
apps/web/                  Next.js website
packages/database/         Prisma schema, migrations, and server-side client
packages/theme/            Framework-independent semantic CSS tokens
infrastructure/postgres/   Independent shared PostgreSQL service
infrastructure/web/        Website container configuration
```

Each package declares its own dependencies. Framework versions do not need to match across future applications. No Nx or generators are required.

## Theme and UI

The interface uses a soft lavender palette from packages/theme, desktop-style content windows, a small original pixel companion, and a working terminal navigation shortcut. The terminal accepts only a fixed set of local route commands (`projects`, `lab`, `about`, `contact`, `help`, and `clear`); it never executes shell commands. `cd` and `open` aliases are supported. All page content and regular links remain available without using the terminal. System reduced-motion preference disables decorative motion. The top BProgress bar follows App Router navigation without adding an artificial wait. Next.js loading boundaries and dynamically imported experiment runtimes provide real loading placeholders; headings, descriptions, canonical URLs, and source disclosures remain server-rendered.

The website uses Tailwind CSS and local shadcn/ui components. `packages/theme` is the source of truth for color and control-radius tokens. It ships only plain CSS and has no framework or UI-library dependencies.

```text
packages/theme/src/tokens.css       Kiochan palette and semantic --kio-* tokens
apps/web/src/styles/shadcn.css      Application-owned shadcn variable adapter
apps/web/src/styles/tailwind.css    Application-owned Tailwind utility mapping
apps/web/src/components/ui/         Local shadcn component source
```

Edit shared palette values in `packages/theme`, not in components or vendor configuration. The root follows system light/dark preference unless `data-theme="light"` or `data-theme="dark"` is set. A future Vue/Angular application can import `@kiochan/theme/tokens.css` without adopting shadcn or Tailwind.

The website's theme buttons use ☀️ for Light, 🌙 for Dark, and A for Auto (System). System is the default. The application uses `next-themes` to remember the selection in browser local storage (`kiochan-theme`), synchronize tabs, and react to operating-system changes when System is selected. Its pre-hydration script applies the saved choice before the page paints. Palette values and the CSS `color-scheme` remain exclusively in `packages/theme`; no user preference is stored in PostgreSQL.

`apps/web/components.json` supports adding shadcn components when needed; initial setup does not require a generator. Review any generated CSS and keep literal palettes out of the website. See [the theme package documentation](packages/theme/README.md) for the token contract.

## Quality checks

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm format
```

After building, `pnpm start` runs the standalone production server with its static assets. It also reads `apps/web/.env.local` when present.

Biome handles both linting and formatting. CI checks types, builds production and migration containers, applies Prisma migrations, and verifies the page, PostgreSQL connection, and restricted role in isolated runner containers. CI runs on non-production pushes and pull requests and is reused by the production workflow.

With the production server running locally, `node scripts/smoke-test.mjs` verifies the page and graceful database-unavailable response. Set `EXPECT_DATABASE=connected` when checking a configured database. `BASE_URL` defaults to `http://127.0.0.1:3000`.

## Website analytics

The first-party page counter sends the public page path to `kiochan.one` after the page becomes visible in a JavaScript-enabled browser. It sends no cookies or referrer and stores only the UTC date, page path, and aggregate view count. Query strings, fragments, IP addresses, and visitor identifiers are excluded from the counter. Counts include repeat visits and do not estimate unique visitors. The counter runs independently of the visitor's optional Google Analytics preference.

Run the private report with `psql -X --file scripts/page-view-report.sql` using a configured connection to `kiochan_web`. It lists daily totals and the 25 most-viewed pages for the last 30 UTC dates. Google Analytics reports cover visitors who enabled Google Analytics. Adding the two totals would count some visits twice.

## Kiochan PostgreSQL

The shared PostgreSQL cluster has its own lifecycle and persistent volume. The website gets a dedicated database and login role, both named `kiochan_web`. Future applications should receive their own databases and roles rather than reuse website credentials.

1. Copy `.env.example` to `.env` at the repository root.
2. Replace both placeholder passwords with different randomly generated values. Hex passwords make connection URL configuration straightforward.
3. Start the cluster:

```sh
pnpm db:up
```

4. Copy `apps/web/.env.example` to `apps/web/.env.local`, replace the website password with the matching value, and restart the development server.
5. Apply migrations with `pnpm db:migrate`. Set `DATABASE_URL` in your shell to the same local connection URL before running this command; Prisma CLI does not read Next.js environment files automatically.
6. Open http://localhost:3000/api/health/database to verify connectivity through Prisma.

`pnpm db:generate` generates Prisma Client without connecting to PostgreSQL. Development, type checking, and production builds run generation automatically. The initial migration creates no business tables. Add future models to `packages/database/prisma/schema.prisma` and create migrations with `pnpm --filter @kiochan/database migrate:dev` against a development database only.

Host tools connect to `127.0.0.1:5434`. Containers attached to `kiochan-data` connect to `kiochan-postgres:5432`. The administrator is `kiochan_admin`; the website never uses that role.

`pnpm db:stop` stops PostgreSQL without deleting its volume. Initialization runs only on an empty volume. Editing `.env` after initialization does not rotate existing PostgreSQL passwords. Apply later schema or credential changes explicitly; never delete shared data to rerun initialization.

## Production container preparation

The following commands build a local website image for container verification:

```sh
docker build -t kiochan-web:local .
```

Copy `infrastructure/web/.env.example` to `infrastructure/web/.env` and set the website database password in `DATABASE_URL`. The shared PostgreSQL service must be running first.

```sh
docker compose --env-file infrastructure/web/.env -f infrastructure/web/compose.yaml up -d --wait
```

The website listens on `127.0.0.1:4095`, ready for an Nginx reverse proxy. Verify this port is available before using it on a server. PostgreSQL remains a separate Compose project when the website is replaced or stopped.

- `/api/health` checks the web process without requiring the database.
- `/api/health/database` checks a real PostgreSQL query and returns 503 on failure without exposing credentials or internal errors.
- Keep environment files out of Git and Docker build contexts.
- Back up the cluster before adding production data. Define and test backup/restore procedures before relying on it for other applications.

See [AGENTS.md](AGENTS.md) for development and infrastructure conventions.

## Server deployment

Production uses the `deploy` account and follows the existing Sovia layout:

```text
/home/deploy/kiochan-web/       Source checkout or release snapshot
/opt/kiochan-web/              compose.yaml, deploy.sh, env/prod.env
/opt/kiochan-postgres/         compose.yaml, .env, init/, backup.sh, backups/
```

Build and tag an immutable website image before changing `KIOCHAN_WEB_IMAGE` in `/opt/kiochan-web/env/prod.env`. Database secrets are generated on the server; never reuse the SSH password. Keep secret files at mode 600 and their directories private.

Start the independent cluster with:

```sh
cd /opt/kiochan-postgres
docker compose --env-file .env -f compose.yaml up -d --wait
```

Deploy the already built website image with:

```sh
/opt/kiochan-web/deploy.sh
```

The script locks concurrent deployments, backs up the shared cluster, applies checked-in migrations when a migration image is selected, and then replaces the website. It checks both health endpoints and restores the previous website image on failure when one exists. Only a healthy release is saved in `env/prod.env`. Migrations are not rolled back automatically; changes must remain compatible with the previous image. The script never deletes database storage. The Nginx reference configuration is `infrastructure/web/nginx.conf`; validate with `nginx -t` before reloading.

For `www.kiochan.one`, use a proxied DNS record and a Cloudflare [Single Redirect](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/) scoped to `http.host eq "www.kiochan.one"`. Set the dynamic target to `concat("https://kiochan.one", http.request.uri.path)`, use status `301`, and enable query string preservation. Verify that both HTTP and HTTPS on `www.kiochan.one` redirect to the HTTPS apex with the same path and query string.

Run `/opt/kiochan-postgres/backup.sh` for a private full-cluster logical backup. A successful dump is not a restore test or an off-server backup. Scheduled off-server backups are not enabled by this repository.

## Production releases

Run checks on `dev` first. Promote only the verified commit to `prod`. A push to `prod` or a manual run on that branch starts the serialized production job. Both CI and production run `infrastructure/web/verify-release.sh`. Production uses the `production` environment and checks the current branch tip before sending anything.

The runner tests the website and migration images against an isolated PostgreSQL instance. It verifies both local image IDs and streams the same `kiochan-web:sha-<commit>` and `kiochan-web:migrate-<commit>` pair over SSH. Both ends compare SHA-256 fingerprints of the ordered filesystem layers and runtime configuration. No CI artifact, registry, package permission or registry credential is required. The server keeps its dedicated database, backup, rollback and health checks. The job also checks public pages and database availability over HTTPS.

Keep the dedicated deployment key in the `PROD_SSH_KEY` Actions secret. Configure `PROD_HOST` to match the verified entry in `infrastructure/web/known_hosts`. Verify host key changes independently. The deploy account must already have the required permissions and deployment directories.

### Release without GitHub Actions

Use a trusted Linux build host with Bash, Node 24, pnpm 10.34.9, Python 3, Docker with Compose 2.24.4 or newer, Git and OpenSSH. The host needs access to dependency sources and base images, or a prepared cache. Keep the key outside the checkout. Use a known, approved production commit already available locally. Check the local branch tips first. If a local branch is absent, its last fetched remote-tracking ref is used.

```sh
export PROD_HOST='<verified deployment hostname>'
bash infrastructure/web/local-release.sh <approved-40-character-prod-commit> /path/to/dedicated-key
```

The command exports the approved snapshot, repeats the full verification, checks the revision again and sends both images. It does not push a branch or contact GitHub Actions or GHCR. Coordinate with anyone running a hosted deployment to avoid releasing an older snapshot. When GitHub returns, reconcile the branch tips before another promotion.

## Runtime software releases

The website integrates runtime releases into `/projects` and `/projects/<slug>`, backed by a read-only Docker bind mount independent of PostgreSQL. Legacy `/releases` URLs redirect to the matching project routes. Both `dev` and `prod` have their own latest version. Markdown notes, screenshots and package downloads can be replaced without rebuilding or restarting the website; the initial feature deployment is needed once.

Production mounts `/opt/kiochan-web/releases-data` at `/releases`. The public page reads JSON front matter and Markdown from that mount on each request. Raw HTML and external screenshot loading are disabled. Fixed download addresses are `/downloads/<slug>/<channel>/windows-x64`; the metadata endpoint is `/api/releases/<slug>/<channel>`.

Publication validates package sizes and SHA256 digests, promotes complete version directories, atomically switches one channel catalogue and then removes older publisher-owned versions in that channel. No history is exposed or retained. In-flight downloads use already-open files; interrupted or invalid uploads leave the existing catalogue intact. Other products, the other channel, website images and database volumes are outside this cleanup scope.

The plugin repository's CI holds a dedicated `RELEASE_SSH_KEY` Secret. The matching public key is restricted on the server to `infrastructure/releases/receive.py`: it cannot open a shell, forward ports or deploy the website. Website production deployment installs the receiver, prepares the persistent directory and appends this restricted key without replacing existing deployment keys.

See [RELEASES.md](RELEASES.md) for the document format, publication contract, screenshots and verification. Never add runtime release data or secret keys to Git or the image build context.
