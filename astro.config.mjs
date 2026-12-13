import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://c0ba1t.is-a.dev",
  output: "static",
  trailingSlash: "always",
  compressHTML: true,
  build: { inlineStylesheets: "auto" },
  prefetch: false,
});
