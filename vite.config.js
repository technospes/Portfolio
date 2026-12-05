import { defineConfig } from "vite";

function privacyRoute() {
  function rewrite(req, res, next) {
    if (
      req.url === "/privacy" ||
      req.url === "/privacy/" ||
      req.url.startsWith("/privacy?")
    ) {
      req.url = "/privacy/index.html";
    }
    next();
  }

  return {
    name: "privacy-route",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [privacyRoute()],
});
