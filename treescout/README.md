# TreeScout fork of Zulip

BorealTek's fork of [zulip/zulip](https://github.com/zulip/zulip), carrying TreeScout branding and (over time)
other changes. The `treescout` branch sits on a Zulip **release tag** (currently **13.3**) and is deployed to
the self-hosted server straight from git.

- **Deploying** (and rolling back): [`DEPLOY.md`](DEPLOY.md)
- **Staying current with upstream** each release: [`REBASE.md`](REBASE.md)

## Changes in this fork

| Change | Where | Status |
|---|---|---|
| Web-app accent recolour (Deep Forest green) | `web/styles/treescout.css` + import in `web/src/bundles/app.ts` | ✅ shipped |
| Login / portico page recolour (buttons + links) | `web/styles/portico/treescout_portico.css` + import in `web/src/bundles/legacy_portico_bundle.ts` | 🔶 first pass — verify on a built server, then consider a bolder backdrop |

Everything TreeScout lives in dedicated files (this `treescout/` directory and `web/styles/treescout.css`) so
rebasing onto new Zulip releases stays cheap. Custom emoji and the org logos are applied at runtime (see the
`treescout-zulip-brand` repo), not baked into this tree.
