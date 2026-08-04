import "./styles.css";
export function createHomePage() {
    return `      
       <section class="page-shell">         
       <p class="eyebrow">Claude Code Loop Engineering</p>         
       <h1>Build Developer Workflows That Verify Their Own Progress</h1>         
       <p class="lede">           
       This practice project is a safe place to explore Claude Code automation,
       building, testing, improving, and reviewing changes without touching production code.
       </p>         
       <a class="primary-link" href="#workflow">View the workflow</a>       
       </section> 
    
`;
}

const app = document.querySelector("#app");
if (app) {
    app.innerHTML = createHomePage();
}