# Revenge packaging

Build one JavaScript file for the client.

## Sub-features

- `package-entry` selects the output file.
- `package-bundle` produces parseable JavaScript.

## How to get to it (user POV)

Run `npm ci` and `npm run build` from the plugin root.

## Driving it with the CLI

Preconditions: Keep the source entry point and common code together.

- **Inspect.** Check `main` equals `index.js` in the built manifest and require `node --check dist/index.js` to exit zero.

## Gotchas

The source manifest points to TypeScript. A Discord client is required to verify the startup message.
