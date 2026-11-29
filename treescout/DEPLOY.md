# Deploying the TreeScout fork

This fork tracks a Zulip release tag on the `treescout` branch and adds the TreeScout rebrand
(`web/styles/treescout.css`, imported from `web/src/bundles/app.ts`). It currently sits on **13.3**, matching
the production server. Zulip supports deploying a fork in production directly from git, so this is a supported
path, not a hack.

## One-time: point the server at this fork

On the Zulip host, edit `/etc/zulip/zulip.conf` and add:

```ini
[deployment]
git_repo_url = https://github.com/BorealTek/zulip.git
```

(The fork is public, so no credentials are needed. If you ever make it **private**, add a read-only deploy key
for `BorealTek/zulip` to the `zulip` user's SSH and use the `git@github.com:BorealTek/zulip.git` URL instead.)

## Deploy the branch

As root on the host:

```bash
/home/zulip/deployments/current/scripts/upgrade-zulip-from-git treescout
```

This fetches `treescout`, **builds the frontend with webpack**, runs any DB migrations (none in this change),
and restarts services. The first deploy is low-risk: `treescout` is byte-for-byte 13.3 plus our one CSS file,
so nothing but the accent colors changes.

### Before the first run

- **RAM for webpack.** The build step runs on the host and is memory-hungry; a container with the bare minimum
  RAM can OOM on `tools/webpack`. Give the Zulip LXC ~4 GB+ (or add swap) before deploying.
- **Logs.** Watch `/var/log/zulip/` if a step fails; the upgrade is transactional and leaves the previous
  deployment in place on failure.

## Rolling back

Each deploy keeps the previous tree under `/home/zulip/deployments/`. To revert to stock Zulip, deploy the
release tag instead of our branch:

```bash
/home/zulip/deployments/current/scripts/upgrade-zulip-from-git 13.3
```

(That needs the `13.3` tag reachable from `git_repo_url`; it is, once the fork has upstream's tags — see
`REBASE.md` for adding the upstream remote and syncing tags.)

## What this fork does and does NOT change

- **Does:** recolour the web app's accent tokens to Deep Forest green (in the build, so it survives upgrades —
  the old nginx `sub_filter` injection from `treescout-zulip-brand` is now redundant; run its `--uninstall` if
  you had installed it).
- **Login page:** green buttons/links (token-based, safe) **plus** a bolder forest backdrop with a lime-accented
  white card, scoped to `.login-page`. The backdrop is **layout-touching and unverified** — on the first build,
  check the seam where the portico header meets the page, that `min-height: 100vh` adds no second scrollbar, and
  that the "Log in to Zulip" heading reads on the green. If it doesn't land, delete the "Bolder login backdrop"
  section of `web/styles/portico/treescout_portico.css` to fall back to the safe recolour.
- **Still runtime, not in the fork:** custom **emoji** (upload via the `treescout-zulip-brand` API sync) and the
  **org icon + wide logos** (one-time upload in Organization settings). Those don't belong in the source tree.
