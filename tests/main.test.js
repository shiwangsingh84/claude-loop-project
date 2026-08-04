import {describe, expect, it} from "vitest";
import {createHomePage} from "../src/main.js";

describe("createHomePage", () => {
    it("renders the core page message", () => {
        const html = createHomePage();
        expect(html).toContain("Claude Code Loop Engineering");
        expect(html).toContain("Build Developer Workflows");
        expect(html).toContain("View the workflow");
    });

    it("renders the workflow section the CTA links to", () => {
        const html = createHomePage();
        expect(html).toContain('href="#workflow"');
        expect(html).toContain('id="workflow"');
    });
});