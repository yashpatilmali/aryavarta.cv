import type { Config } from "@react-router/dev/config";

import { allPaths } from "./src/content/routes";

export default {
  appDirectory: "src",
  // No server: every page is rendered to static HTML at build time.
  ssr: false,
  // Pre-render every public page plus the unlisted brand page and the SEO files.
  // Paths come from the content files, so a new service or product is picked up
  // automatically.
  prerender: () => [...allPaths(), "/brand", "/sitemap.xml", "/robots.txt"],
} satisfies Config;
