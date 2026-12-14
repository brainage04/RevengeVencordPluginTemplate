# Plugin metadata

The built manifest carries the chosen plugin identity.

## Sub-features

- `identity-name` sets the install name.
- `identity-description` explains the plugin.

## How to get to it (user POV)

Edit `revenge/manifest.json` in a template copy.

## Driving it with the CLI

Preconditions: Use the scratch copy in Launch.

- **Build.** Run `npm run build` with name `Sample Plugin` and description `Local sample`. Require both values in `dist/manifest.json`.

## Gotchas

The plugin startup message uses a separate source string.
