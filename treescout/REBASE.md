# Keeping the fork current with upstream Zulip

The `treescout` branch is **built on a release tag** and moved forward by **rebasing onto the next release**,
exactly as Zulip's docs recommend for a fork. Do not `git pull` or merge `upstream/main`; that pulls in
unreleased, unstable code.

## One-time setup (per clone)

```bash
git remote add upstream https://github.com/zulip/zulip.git
```

## For each new Zulip release (say you're on 13.3 and X.Y ships)

```bash
# 1. Get the new release tag.
git fetch upstream --tags            # or, to stay shallow: git fetch --depth=1 upstream refs/tags/X.Y:refs/tags/X.Y

# 2. Move our commits from the old base onto the new one.
git rebase --onto X.Y 13.3 treescout
#                 ^new  ^current base (the tag treescout currently sits on)

# 3. Resolve conflicts. There should be few: our changes live only in
#    web/styles/treescout.css and a one-line import in web/src/bundles/app.ts.
#    The likely conflict is a renamed CSS token — re-check the names in
#    web/styles/treescout.css against web/styles/app_variables.css.

# 4. Sanity-check (needs a Zulip dev env; optional but recommended):
./tools/lint web/styles/treescout.css web/src/bundles/app.ts

# 5. Publish and redeploy.
git push --force-with-lease origin treescout
# then on the host:  upgrade-zulip-from-git treescout
```

After a successful rebase, update the base tag referenced in step 2 above (and in this file) to `X.Y`, so the
next rebase uses the right old-base.

## Why it stays cheap

All TreeScout changes are isolated in files upstream never touches (`web/styles/treescout.css`) plus a single
import line. The more the fork grows beyond CSS, the more conflict surface you add — keep new changes in their
own files and import/wire them with minimal edits to upstream files, for the same reason.

## Verifying a rebase didn't regress anything

- The deploy's webpack build will fail loudly if an import path or CSS file broke.
- For the recolor specifically, confirm after deploy that links, the send button, unread counts and the
  selected channel are green in **both** light and dark themes (the token names can drift between releases).
- If this fork grows backend changes later, run the relevant `./tools/test-backend` collections before pushing.
