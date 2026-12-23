import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { renderHead, renderSitemap } from "./head";
import { loadPage, routes } from "./routes";

export { renderSitemap, routes };

export const render = async (path) => {
  const { default: Page } = await loadPage(path);
  return {
    head: renderHead(path),
    body: renderToString(
      <StrictMode>
        <App>
          <Page />
        </App>
      </StrictMode>,
    ),
  };
};
