import {siteContent} from "../content/siteContent.js";
import {escapeHtml} from "../utils/escapeHtml.js";

function renderWorkflowCards(cards) {
    return cards.map((card) => `           <article class="workflow-card">             <h3>${escapeHtml(card.title)}</h3>             <p>${escapeHtml(card.body)}</p>           </article>         `).join("");
}

function renderProofItems(items) {
    return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

export function createHomePage() {
    const {hero, workflow, proof} = siteContent;
    return `       <section class="hero-section">         <p class="eyebrow">${escapeHtml(hero.eyebrow)}</p>         <h1>${escapeHtml(hero.title)}</h1>         <p class="lede">${escapeHtml(hero.summary)}</p>         <a class="primary-link" href="${escapeHtml(hero.actionHref)}">           ${escapeHtml(hero.actionLabel)}         </a>       </section>       <section class="workflow-section" id="workflow" aria-labelledby="workflow-title">         <p class="eyebrow">${escapeHtml(workflow.eyebrow)}</p>         <h2 id="workflow-title">${escapeHtml(workflow.title)}</h2>         <div class="workflow-grid">           ${renderWorkflowCards(workflow.cards)}         </div>       </section>       <section class="proof-section" aria-labelledby="proof-title">         <p class="eyebrow">${escapeHtml(proof.eyebrow)}</p>         <h2 id="proof-title">${escapeHtml(proof.title)}</h2>         <ul class="proof-list">           ${renderProofItems(proof.items)}         </ul>       </section>     `;
}