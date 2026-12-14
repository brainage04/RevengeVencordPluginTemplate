# Install files

The plugin site supplies both files required for a Revenge installation.

## Sub-features

- `site-manifest` exposes the built metadata.
- `site-bundle` delivers the matching script.

## How to get to it (user POV)

Build the site from the template. Revenge users paste the site root under **Settings**, **Plugins**, **+**.

## Driving it with npm

Preconditions: Complete the local rebuild in Launch.

- **Generate.** Run `npm --prefix site ci` and `npm --prefix site run build`. Check that the build lists `/manifest.json` and `/index.js`.
- **Compare.** Require both `cmp` commands in Launch to exit zero. Check `site/dist/index.js: OK` for the hash from the site manifest.

## Gotchas

The site rebuilds the plugin. A root build alone does not verify these files. The check stops before hosting or installing in a live account.
