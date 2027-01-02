/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 brainage04
 * SPDX-License-Identifier: MIT
 */

import assert from "node:assert/strict";
import test from "node:test";

import { buildStartMessage, DEFAULT_CONFIG } from "./plugin";

test("both adapters receive the same normalized start message", () => {
    assert.equal(buildStartMessage("Example", " ready "), "Example: ready");
    assert.equal(buildStartMessage("Example", "  "), `Example: ${DEFAULT_CONFIG.message}`);
});

test("invalid stored messages fall back instead of breaking startup", () => {
    for (const value of [null, 12, { text: "old" }])
        assert.equal(buildStartMessage("Example", value), `Example: ${DEFAULT_CONFIG.message}`);
});
