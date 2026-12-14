# Plugin updates

A changed bundle has a new manifest hash.

## Sub-features

- `update-digest` matches the bundle.
- `update-change` distinguishes the rebuild.

## How to get to it (user POV)

Change the name in `revenge/src/index.ts` and rebuild.

## Driving it with the CLI

Preconditions: Record the first manifest hash.

- **Compare.** Run `npm run build`. Require the hash to differ and match the SHA-256 digest of the new `dist/index.js`.

## Gotchas

Changing only metadata need not affect the bundle. This check does not publish an update.
