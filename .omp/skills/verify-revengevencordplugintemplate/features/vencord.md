# Desktop activation

The Vencord adapter displays a configurable message when it starts.

## Sub-features

- `vencord-start` shows the shared message.
- `vencord-setting` controls whether it appears.

## How to get to it (user POV)

Enable **RevengeVencordPluginTemplate** in a Vencord build containing the userplugin.

## Driving it with Vencord

Preconditions: Use an isolated Vencord build with the template in `src/userplugins/revengeVencordPluginTemplate.vesktop/` and a disposable profile.

- **Start.** Enable the plugin and capture the toast containing `Both platform adapters are using the shared core.`.
- **Customize.** Change the message to `Sample`. Restart the plugin and capture the toast ending in `: Sample`.

## Gotchas

The npm build produces the Revenge adapter only. Report desktop activation as blocked without the Vencord build and isolated client. Do not change a live Discord profile.
