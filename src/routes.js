// URL -> file in src/pages. To add a page, list it here and describe it in meta.js.
export const routes = {
  "/": "Home",
  "/internal-tools/": "InternalTools",
  "/custom-crm/": "CustomCrm",
  "/web-apps/": "WebApps",
  "/desktop-apps/": "DesktopApps",
  "/al-aliah-case-study/": "AlAliahCaseStudy",
  "/law-firm-case-study/": "LawFirmCaseStudy",
};

const pages = import.meta.glob("./pages/*.jsx");

export const loadPage = (pathname) => {
  const path = pathname.replace(/\/*(index\.html)?$/, "/");
  return pages[`./pages/${routes[path] ?? routes["/"]}.jsx`]();
};
