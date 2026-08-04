import {describe, expect, it} from "vitest";
import {createHomePage} from "../src/main.js";

describe("createHomePage", () => {
    it("renders the hero message", () => {
        const html = createHomePage();
        expect(html).toContain("Claude Code Loop Engineering");
        expect(html).toContain("Build Developer Workflows That Verify Their Own Progress");
        expect(html).toContain("Explore the workflow");
    });
    it("renders the workflow section", () => {
        const html = createHomePage();
        expect(html).toContain("Context, Action, Verification, Repeat");
        expect(html).toContain("Claude begins by reading project rules");
        expect(html).toContain("Claude makes a focused change");
        expect(html).toContain("The project check proves");
        expect(html).toContain("Claude continues only when the next safe step is clear");
    });
    it("renders the proof section", () => {
        const html = createHomePage();
        expect(html).toContain("A Small Project with Real Workflow Signals");
        expect(html).toContain("Project memory explains how Claude should work");
        expect(html).toContain("Accessibility checks catch common user experience problems early");
    });
    it("renders the call to action section", () => {
        const html = createHomePage();
        expect(html).toContain("Start the Loop");
        expect(html).toContain("Set the Goal, Then Let Verification Decide");
        expect(html).toContain("Describe the outcome you want");
        expect(html).toContain("Review the loop again");
        expect(html).toContain("Nothing here is finished until npm run check:full passes");
    });
    it("renders the four page sections in order", () => {
        const html = createHomePage();
        const order = ["hero-section", "workflow-section", "proof-section", "cta-section"];
        const positions = order.map((section) => html.indexOf(section));
        expect(positions.every((position) => position >= 0)).toBe(true);
        expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    });
});