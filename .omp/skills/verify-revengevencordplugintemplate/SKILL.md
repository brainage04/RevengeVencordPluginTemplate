---
name: verify-revengevencordplugintemplate
description: Verify RevengeVencordPluginTemplate template customization, Revenge packaging and update hashes.
---

# RevengeVencordPluginTemplate verification

## Doctor

Run `command -v node npm jq sha256sum` and `test -f revenge/manifest.json` from the root. Require Node 24. Repeat after failure.

## Launch

```bash
root=~/agent-work/"${TASK:?set TASK to the task name}"/verify/RevengeVencordPluginTemplate
mkdir -p "$root"
proof=$(mktemp -d "$root/identity-package-update.XXXXXX")
.omp/skills/verify-revengevencordplugintemplate/drive >"$proof/run.log" 2>&1
```

Look for `Built Sample Plugin for Revenge`.

## Drive

The helper copies the build inputs to scratch and names the plugin Sample Plugin. It builds once, edits the displayed startup name in the fixture and builds again. Read `skill://verify-revengevencordplugintemplate/features/README.md` for individual checks.

## Evidence

Require exit zero, two `dist/index.js: OK` lines, `true` for the changed hash and `site/dist/index.js: OK` after the site build. This covers local packaging and the install files, not loading either Discord client.

## Cleanup

The helper removes the fixture and both bundles on exit. Confirm `test -s "$proof/run.log"`.
