// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // TODO: set the production domain before launch (see docs/CONTENT-NEEDED.md).
  // While unset, canonical and Open Graph URLs are output as root-relative paths.
  site: process.env.SITE_URL || 'https://dunncreativestudio.netlify.app',
  output: "static",
  trailingSlash: "always",
});
