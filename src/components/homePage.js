import {siteContent} from "../content/siteContent.js";
import {escapeHtml} from "../utils/escapeHtml.js";

function renderPrimaryLink(href, label) {
    return `
          <a class="primary-link" href="${escapeHtml(href)}">
            ${escapeHtml(label)}
          </a>`;
}

function renderWorkflowCards(cards) {
    return cards.map((card) => `
            <article class="workflow-card">
              <h3>${escapeHtml(card.title)}</h3>
              <p>${escapeHtml(card.body)}</p>
            </article>
          `).join("");
}

function renderProofItems(items) {
    return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function renderHeroSection(hero) {
    return `
      <section class="hero-section">
        <p class="eyebrow">${escapeHtml(hero.eyebrow)}</p>
        <h1>${escapeHtml(hero.title)}</h1>
        <p class="lede">${escapeHtml(hero.summary)}</p>${renderPrimaryLink(hero.actionHref, hero.actionLabel)}
      </section>`;
}

function renderWorkflowSection(workflow) {
    return `
      <section class="workflow-section" id="workflow" aria-labelledby="workflow-title">
        <p class="eyebrow">${escapeHtml(workflow.eyebrow)}</p>
        <h2 id="workflow-title">${escapeHtml(workflow.title)}</h2>
        <div class="workflow-grid">
          ${renderWorkflowCards(workflow.cards)}
        </div>
      </section>`;
}

function renderProofSection(proof) {
    return `
      <section class="proof-section" aria-labelledby="proof-title">
        <p class="eyebrow">${escapeHtml(proof.eyebrow)}</p>
        <h2 id="proof-title">${escapeHtml(proof.title)}</h2>
        <ul class="proof-list">
          ${renderProofItems(proof.items)}
        </ul>
      </section>`;
}

function renderCtaSection(cta) {
    return `
      <section class="cta-section" id="start" aria-labelledby="cta-title">
        <div class="cta-panel">
          <p class="eyebrow">${escapeHtml(cta.eyebrow)}</p>
          <h2 id="cta-title">${escapeHtml(cta.title)}</h2>
          <p class="lede">${escapeHtml(cta.summary)}</p>${renderPrimaryLink(cta.actionHref, cta.actionLabel)}
          <p class="cta-note">${escapeHtml(cta.note)}</p>
        </div>
      </section>
    `;
}

export function createHomePage() {
    const {hero, workflow, proof, cta} = siteContent;
    return [
        renderHeroSection(hero),
        renderWorkflowSection(workflow),
        renderProofSection(proof),
        renderCtaSection(cta)
    ].join("");
}
