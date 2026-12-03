import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import imageWidths from "./lib/image-widths.json";

/** Image widths are shared with scripts/postbuild.mjs. */
const nextConfig: NextConfig = {
  output: "export",
  agentRules: false,
  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    ...imageWidths,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createNextIntlPlugin()(nextConfig);
