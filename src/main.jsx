import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { loadPage } from "./routes";

loadPage(window.location.pathname).then((module) => {
  const Page = module.default;
  const container = document.getElementById("root");
  const app = (
    <StrictMode>
      <App>
        <Page />
      </App>
    </StrictMode>
  );

  // Production HTML is pre-rendered (scripts/prerender.js); the dev server's is empty.
  if (container.firstElementChild) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
});
