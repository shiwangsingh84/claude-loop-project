import "./styles.css";
import {createHomePage} from "./components/homePage.js";

const app = document.querySelector("#app");
if (app) {
    app.innerHTML = createHomePage();
}
export {createHomePage};