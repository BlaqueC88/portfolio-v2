import type { Config } from "@react-router/dev/config";

// Front-end only: no server, pages are prerendered to static files.
export default {
  ssr: false,
  prerender: true,
} satisfies Config;
