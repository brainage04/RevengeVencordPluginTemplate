/*
 * RevengeVencordPluginTemplate
 * Copyright (c) 2026 brainage04
 * SPDX-License-Identifier: MIT
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

import { DEFAULT_CONFIG } from "./plugin";

test("the shipped settings screen edits repaired storage using Revenge's React", () => {
    const storage: Record<string, unknown> = { message: 5, showStartMessage: false };
    const toasts: string[] = [];
    const ReactNative = {
        ScrollView: "scroll",
        ToastAndroid: { show: (text: string) => toasts.push(text) }
    };
    const React = {
        createElement: (type: string, props: object, ...children: unknown[]) => ({ type, props, children })
    };
    const vendetta = {
        metro: { common: { React, ReactNative } },
        plugin: { storage },
        storage: { useProxy: () => {} },
        ui: { components: { Forms: { FormInput: "input", FormSwitchRow: "toggle", FormSection: "section", FormRow: "row" } } }
    };
    const bundle = readFileSync(new URL("../dist/index.js", import.meta.url), "utf8");
    const plugin = runInNewContext(bundle, { vendetta }).default;
    plugin.onLoad();
    assert.deepEqual(toasts, []);
    const [toggle, , input] = plugin.settings().children[0].children;
    assert.equal(input.props.value, DEFAULT_CONFIG.message);
    assert.equal(toggle.props.value, false);
    input.props.onChange("  ready ");
    toggle.props.onValueChange(true);
    plugin.onLoad();
    assert.deepEqual(toasts, ["RevengeVencordPluginTemplate: ready"]);
});
