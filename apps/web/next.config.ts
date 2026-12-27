import type { NextConfig } from "next";

// BASE_PATH is set by CI when the export is served from a subdirectory,
// e.g. /ruang-deal/v2 on GitHub Pages. Locally the app runs at the root.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static export: no Node server at request time. Cache Components and
  // Partial Prefetching are not supported with `output: 'export'`, so they stay off
  // until the app moves to a Node deployment in front of the Go API.
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
