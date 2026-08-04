import {describe, expect, it} from "vitest";
import {createHomePage} from "../src/main.js";

describe("createHomePage", () => {
    it("renders the core page message", () => {
        const html = createHomePage();
        expect(html).toContain("Claude Code Loop Engineering");
        expect(html).toContain("Build Developer Workflows");
        expect(html).toContain("View the workflow");
    });
    it("renders the workflow section", () => {
        const html = createHomePage();
        expect(html).toContain("Context, Action, Verification, Repeat");
        expect(html).toContain("Claude starts by reading the project rules");
        expect(html).toContain("The project check confirms");
        expect(html).toContain("continues only when the next step is clear");
    });
});