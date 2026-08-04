export const siteContent = {
    hero: {
        eyebrow: "Claude Code Loop Engineering",
        title: "Build Developer Workflows That Verify Their Own Progress",
        summary: "A practical workspace for learning how Claude Code can plan, build, test, review, and repeat work safely.",
        actionLabel: "Explore the workflow",
        actionHref: "#workflow"
    },
    workflow: {
        eyebrow: "The Loop",
        title: "Context, Action, Verification, Repeat",
        cards: [{
            title: "Context",
            body: "Claude begins by reading project rules, relevant files, task scope, and verification requirements before changing code."
        }, {
            title: "Action",
            body: "Claude makes a focused change that matches the request and avoids unnecessary rewrites or dependencies."
        }, {
            title: "Verification",
            body: "The project check proves whether tests and builds still pass after the change."
        }, {
            title: "Repeat",
            body: "If verification fails, the result becomes feedback. Claude continues only when the next safe step is clear."
        }]
    },
    proof: {
        eyebrow: "Built for Practice",
        title: "A Small Project with Real Workflow Signals",
        items: ["Project memory explains how Claude should work.", "Git history shows every change before it is accepted.", "Tests and builds prove whether the project still works.", "Accessibility checks catch common user experience problems early."]
    },
    cta: {
        eyebrow: "Start the Loop",
        title: "Set the Goal, Then Let Verification Decide",
        summary: "Describe the outcome you want, keep the scope small, and let the project check confirm each step before the next one begins.",
        actionLabel: "Review the loop again",
        actionHref: "#workflow",
        note: "Nothing here is finished until npm run check:full passes."
    }
};