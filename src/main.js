import "./styles.css";

export function createHomePage() {
    return `       <section class="page-shell">         <p class="eyebrow">Claude Code Loop Engineering</p>         <h1>Build Developer Workflows That Verify Their Own Progress</h1>         <p class="lede">           This practice project gives Claude Code a safe place to build,           test, improve, and review changes without touching production code.         </p>         <a class="primary-link" href="#workflow">View the workflow</a>       </section>       <section class="workflow-section" id="workflow" aria-labelledby="workflow-title">         <p class="eyebrow">The Loop</p>         <h2 id="workflow-title">Context, Action, Verification, Repeat</h2>         <div class="workflow-grid">           <article class="workflow-card">             <h3>Context</h3>             <p>Claude starts by reading the project rules, relevant files, and task requirements before making changes.</p>           </article>           <article class="workflow-card"><h3>Action</h3>             <p>Claude makes a focused change that matches the requested scope and avoids unnecessary complexity.</p>           </article>           <article class="workflow-card">             <h3>Verification</h3>             <p>The project check confirms whether the work passes tests and builds successfully.</p>           </article>           <article class="workflow-card">             <h3>Repeat</h3>             <p>If verification fails, Claude uses the result as feedback and continues only when the next step is clear.</p>           </article>         </div>       </section>     `;
}

const app = document.querySelector("#app");
if (app) {
    app.innerHTML = createHomePage();
}