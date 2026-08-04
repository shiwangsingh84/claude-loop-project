import {describe, expect, it} from "vitest";
import {JSDOM} from "jsdom";
import axe from "axe-core";
import {createHomePage} from "../../src/main.js";

function runAxe(html) {
    const dom = new JSDOM(`<!doctype html><html lang="en"><head><title>Claude Loop Workspace</title></head><body><main id="app">${html}</main></body></html>`, {runScripts: "outside-only"});
    const {window} = dom;
    window.eval(axe.source);
    return window.axe.run(window.document, {runOnly: {type: "tag", values: ["wcag2a", "wcag2aa"]}});
}

describe("homepage accessibility", () => {
    it("has no automatically detectable WCAG A or AA violations", async () => {
        const results = await runAxe(createHomePage());
        expect(results.violations).toEqual([]);
    });
});